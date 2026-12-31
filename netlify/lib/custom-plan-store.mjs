// Saves a /playbook-free/ lead's plan when the quiz answers arrive, and reads it
// back for /plan/<slug>/. The copy lives in public/assets/plan/model.js.
// Logo lookup only requests the work-email domain (https, no redirects off that
// host). A free inbox, a failed lookup, or a broken image leaves the logo off.
import {createHmac} from 'node:crypto';
import {getStore} from '@netlify/blobs';
import {clean} from './messages.mjs';
import {
  KIT_PLAN_FIELD,
  KIT_PLAN_LABEL,
  TIME_SINKS,
  cleanCompany,
  demoInput,
  emailDomain,
  isFreeEmailDomain,
  planUrl,
  publicDomain,
  safeLogoUrl,
} from '../../public/assets/plan/model.js';

const STORE = 'custom-plans';
const cleanEmail = value => {
  const email = clean(value);
  return email.length <= 200 && /^[^\s@"\\]+@[^\s@"\\]+\.[^\s@"\\]+$/.test(email) ? email.toLowerCase() : '';
};

/**
 * The page address for a lead. Keyed with a secret only the server has, so knowing
 * someone's email isn't enough to open their plan. Throws without a proper secret:
 * no plan is better than a guessable one.
 */
export function planSlug(email, secret = process.env.PLAN_LINK_SECRET) {
  if (!secret || secret.length < 32) throw new Error('PLAN_LINK_SECRET is missing or under 32 characters');
  const norm = String(email || '').trim().toLowerCase();
  return createHmac('sha256', secret).update(`flowstate-plan-v2:${norm}`).digest('hex').slice(0, 32);
}

export function planStore() {
  return getStore({name: STORE, consistency: 'strong'});
}

async function cancelBody(res) {
  try { await res.body?.cancel?.(); } catch { /* The body may already be closed. */ }
}

function sameSite(host, domain) {
  const h = String(host || '').toLowerCase();
  return h === domain || h === `www.${domain}` || domain === `www.${h}`;
}

function attrs(tag) {
  const out = {};
  const re = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)')/g;
  let match;
  while ((match = re.exec(tag))) out[match[1].toLowerCase()] = match[3] ?? match[4] ?? '';
  return out;
}

function decode(value) {
  return String(value || '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
}

function candidates(html, pageUrl, domain) {
  const found = [];
  const links = String(html || '').match(/<link\b[^>]*>/gi) || [];
  for (const tag of links) {
    const a = attrs(tag);
    const rel = (a.rel || '').toLowerCase();
    const href = a.href || '';
    if (!href) continue;
    let score = 0;
    if (rel.includes('apple-touch-icon')) score = 180;
    else if (/\bicon\b/.test(rel) && !/favicon\.ico($|\?)/i.test(href)) score = 48;
    else continue;
    const sizes = Number((a.sizes || '').split('x')[0]);
    if (Number.isFinite(sizes) && sizes > 0) score = Math.max(score, sizes);
    if (score < 48) continue;
    let absolute;
    try { absolute = new URL(href, pageUrl); } catch { continue; }
    if (absolute.protocol !== 'https:' || !sameSite(absolute.hostname, domain)) continue;
    found.push({url: absolute.href, score});
  }
  found.sort((a, b) => b.score - a.score);
  return found.map(item => item.url);
}

function siteName(html) {
  const metas = String(html || '').match(/<meta\b[^>]*>/gi) || [];
  for (const tag of metas) {
    const a = attrs(tag);
    const key = (a.property || a.name || '').toLowerCase();
    if (key === 'og:site_name' && a.content) return cleanCompany(decode(a.content));
  }
  return '';
}

async function readHtml(res) {
  const type = (res.headers.get('content-type') || '').toLowerCase();
  if (type && !type.includes('html') && !type.includes('text/plain')) return '';
  const len = Number(res.headers.get('content-length') || 0);
  if (len > 500_000) return '';
  const text = await res.text();
  return text.slice(0, 200_000);
}

async function isImage(url, fetchImpl, signal) {
  let res;
  try {
    res = await fetchImpl(url, {method: 'GET', redirect: 'manual', signal, headers: {accept: 'image/*'}});
  } catch {
    return false;
  }
  const type = (res.headers.get('content-type') || '').toLowerCase();
  const len = Number(res.headers.get('content-length') || 0);
  await cancelBody(res);
  if (res.status < 200 || res.status >= 300) return false;
  if (!type.startsWith('image/')) return false;
  if (len > 1_500_000) return false;
  return true;
}

/**
 * Company name and a same-host logo for a work domain. Empty strings on any miss.
 * `fetchImpl` is injectable for tests.
 */
export async function lookupCompany(domain, fetchImpl = fetch) {
  const host = publicDomain(domain);
  if (!host || isFreeEmailDomain(host)) return {company: '', logoUrl: ''};
  const signal = AbortSignal.timeout(4000);
  let pageUrl = `https://${host}/`;
  let html = '';
  try {
    for (let hop = 0; hop < 2; hop++) {
      const res = await fetchImpl(pageUrl, {
        redirect: 'manual',
        signal,
        headers: {accept: 'text/html', 'user-agent': 'FlowStatePlan/1.0'},
      });
      if (res.status >= 300 && res.status < 400) {
        const next = new URL(res.headers.get('location') || '', pageUrl);
        await cancelBody(res);
        if (next.protocol !== 'https:' || !sameSite(next.hostname, host)) break;
        pageUrl = next.toString();
        continue;
      }
      if (!res.ok) {
        await cancelBody(res);
        break;
      }
      html = await readHtml(res);
      break;
    }
  } catch {
    html = '';
  }
  const company = siteName(html);
  const urls = [...new Set([...candidates(html, pageUrl, host), `https://${host}/apple-touch-icon.png`])];
  for (const url of urls) {
    if (await isImage(url, fetchImpl, signal)) return {company, logoUrl: safeLogoUrl(url)};
  }
  return {company, logoUrl: ''};
}

async function kit(path, body, fetchImpl) {
  const key = process.env.KIT_API_KEY;
  if (!key) return {ok: false, status: 0, text: ''};
  const res = await fetchImpl(`https://api.kit.com/v4${path}`, {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-kit-api-key': key},
    body: JSON.stringify(body),
    redirect: 'error',
  });
  const text = await res.text();
  return {ok: res.ok, status: res.status, text};
}

function fieldMissing(text) {
  return /custom field|custom_plan_url|unknown field/i.test(text || '') && !/email_address is invalid/i.test(text || '');
}

/** Sets the Kit custom field. Creates the field once if the account doesn't have it yet. */
export async function setPlanField(email, url, fetchImpl = fetch) {
  if (!process.env.KIT_API_KEY || !email || !url) return false;
  let res = await kit('/subscribers', {email_address: email, fields: {[KIT_PLAN_FIELD]: url}}, fetchImpl);
  if (res.ok) return true;
  if (res.status !== 422 || !fieldMissing(res.text)) {
    console.error('kit plan url:', res.status);
    return false;
  }
  const created = await kit('/custom_fields', {label: KIT_PLAN_LABEL}, fetchImpl);
  let key = KIT_PLAN_FIELD;
  if (created.ok) {
    try { key = JSON.parse(created.text).custom_field?.key || key; } catch { /* keep the default key */ }
  }
  res = await kit('/subscribers', {email_address: email, fields: {[key]: url}}, fetchImpl);
  if (!res.ok) console.error('kit plan url retry:', res.status);
  return res.ok;
}

export function planInput(data = {}) {
  return {
    email: cleanEmail(data.email),
    name: clean(data.name, 80),
    trade: clean(data.trade),
    timeSink: clean(data.time_sink),
    adminStaff: clean(data.admin_staff),
    turnover: clean(data.turnover),
    growth: clean(data.growth),
    role: clean(data.role),
  };
}

export function planReady(input) {
  return Boolean(input.email && input.name && input.trade && TIME_SINKS.includes(input.timeSink) && input.adminStaff && input.growth && input.role);
}

/**
 * Stores the plan and tells Kit the URL. Returns the stored row, or null when
 * the quiz isn't complete enough to build a page. Logo and Kit failures still
 * leave a stored plan when the quiz itself is complete.
 */
export async function saveCustomPlan(data, deps = {}) {
  const input = planInput(data);
  if (!planReady(input)) return null;
  const slug = planSlug(input.email, deps.secret);
  const domain = publicDomain(emailDomain(input.email));
  let company = '';
  let logoUrl = '';
  if (domain && !isFreeEmailDomain(domain)) {
    try {
      const found = await lookupCompany(domain, deps.fetch || fetch);
      company = found.company || '';
      logoUrl = found.logoUrl || '';
    } catch (err) {
      console.error('plan logo:', err.message);
    }
  }
  const row = {...input, slug, company, logoUrl, sample: false};
  const store = deps.store || planStore();
  await store.setJSON(slug, row);
  try {
    await setPlanField(input.email, planUrl(slug), deps.fetch || fetch);
  } catch (err) {
    console.error('kit plan url:', err.message);
  }
  return row;
}

/** What the page needs and nothing more: the email and turnover stay on the server. */
export function publicPlan(row) {
  if (!row?.slug) return null;
  return {
    slug: row.slug,
    sample: Boolean(row.sample),
    name: row.name || '',
    company: row.company || '',
    logoUrl: safeLogoUrl(row.logoUrl),
    trade: row.trade || '',
    timeSink: row.timeSink || '',
    adminStaff: row.adminStaff || '',
    growth: row.growth || '',
    role: row.role || '',
  };
}

const json = (status, body) => new Response(JSON.stringify(body), {
  status,
  headers: {'content-type': 'application/json', 'cache-control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow'},
});

export async function planResponse(req, deps = {}) {
  let slug = '';
  try { slug = new URL(req.url).searchParams.get('slug') || ''; } catch { return json(400, {error: 'bad url'}); }
  if (slug === 'demo') return json(200, publicPlan(demoInput()));
  if (!/^[a-f0-9]{32}$/.test(slug)) return json(404, {error: 'not_found'});
  try {
    const store = deps.store || planStore();
    const row = await store.get(slug, {type: 'json'});
    const plan = publicPlan(row);
    if (!plan) return json(404, {error: 'not_found'});
    return json(200, plan);
  } catch (err) {
    console.error('plan read:', err.message);
    return json(503, {error: 'unavailable'});
  }
}
