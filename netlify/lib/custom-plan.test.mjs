import {test} from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../../src/content/playbook.ts';
import {GROWTH_GROW, GROWTH_HAPPY, GROWTH_STRESSED, ROLE_MANAGER, ROLE_OWNER} from '../../src/app/playbook-free/questions.ts';
import {FLOW, PAGE, PLAYS} from '../../src/app/playbook/more-customers/plays.ts';
import {
  STAGES,
  TIME_SINKS,
  PROMPTS_LINE,
  API_NOTE,
  QUOTE_PROMPT,
  QUOTE_TIP,
  buildView,
  calendlyLink,
  demoInput,
  mailLink,
  emailDomain,
  firstName,
  isFreeEmailDomain,
  planPath,
  planUrl,
  publicDomain,
  safeLogoUrl,
  slugFromPath,
  staffBucket,
  validSlug,
  visibleText,
} from '../../public/assets/plan/model.js';
import * as model from '../../public/assets/plan/model.js';
import {lookupCompany, planResponse, planSlug, publicPlan, saveCustomPlan} from './custom-plan-store.mjs';

const headers = map => ({get: key => map[String(key).toLowerCase()] ?? null});
const body = () => ({cancel() {}});
const SECRET = 'test-secret-that-is-long-enough-to-use';
const banned = /[$%]|Jordan|Conduction|Terry|Leck|Dry Electrical|SEO/i;

function memory() {
  const m = new Map();
  return {
    async setJSON(key, value) { m.set(key, JSON.parse(JSON.stringify(value))); },
    async get(key) { return m.get(key) ?? null; },
    m,
  };
}

const lead = (extra = {}) => ({
  email: 'Sam@Northwind.co.nz',
  name: 'Sam Ngata',
  trade: 'Electrical',
  time_sink: 'Quoting',
  admin_staff: '2',
  turnover: '$2-3M',
  growth: GROWTH_GROW,
  role: ROLE_OWNER,
  ...extra,
});

test('the slug needs the server secret, and the browser code cannot make one', () => {
  const a = planSlug(' Sam@Northwind.co.nz ', SECRET);
  assert.equal(a, planSlug('sam@northwind.co.nz', SECRET));
  assert.match(a, /^[a-f0-9]{32}$/);
  assert.notEqual(a, planSlug('other@northwind.co.nz', SECRET));
  assert.notEqual(a, planSlug('sam@northwind.co.nz', `${SECRET}-2`));
  assert.equal(model.planSlug, undefined);
  for (const weak of [undefined, '', 'short']) assert.throws(() => planSlug('sam@northwind.co.nz', weak), /PLAN_LINK_SECRET/);
  assert.equal(planPath(a), `/plan/${a}/`);
  assert.equal(planUrl('demo'), 'https://flowstate.net.nz/plan/demo/');
  assert.equal(slugFromPath('/plan/demo/'), 'demo');
  assert.equal(slugFromPath('/plan/'), '');
  assert.equal(validSlug('demo'), true);
  assert.equal(validSlug('yours'), true);
  assert.equal(validSlug(a), true);
  assert.equal(validSlug('0123456789ab'), false);
  assert.equal(validSlug('../admin'), false);
});

test('without the secret nothing is stored and Kit gets no link', async () => {
  const store = memory();
  let calls = 0;
  await assert.rejects(saveCustomPlan(lead(), {store, secret: '', fetch: async () => { calls++; throw new Error('no'); }}), /PLAN_LINK_SECRET/);
  assert.equal(store.m.size, 0);
  assert.equal(calls, 0);
});

test('the lookup never returns the email or the turnover, and the plan reads the same without them', async () => {
  const store = memory();
  const saved = await saveCustomPlan(lead({email: 'sam@gmail.com', turnover: '$10M+'}), {store, secret: SECRET});
  const res = await planResponse(new Request(`https://flowstate.net.nz/.netlify/functions/custom-plan?slug=${saved.slug}`), {store});
  const text = await res.text();
  assert.equal(/gmail|10M|"email"|"turnover"/.test(text), false, text);
  const {sample, ...rest} = JSON.parse(text);
  assert.equal(sample, false);
  const {calendly, ...page} = buildView(rest);
  const full = buildView({...rest, email: saved.email, turnover: saved.turnover});
  delete full.calendly; // it carries the email, so it differs by design
  assert.deepEqual(page, full);
  assert.equal(new URL(calendly).searchParams.get('name'), 'Sam Ngata');
  // The page address for the thank-you screen is on the phone only, never on the server.
  const yours = await planResponse(new Request('https://flowstate.net.nz/.netlify/functions/custom-plan?slug=yours'), {store});
  assert.equal(yours.status, 404);
});

test('free inboxes are skipped and only public hostnames are requested', () => {
  assert.equal(emailDomain('A@Gmail.com'), 'gmail.com');
  assert.equal(isFreeEmailDomain('xtra.co.nz'), true);
  assert.equal(isFreeEmailDomain('proton.me'), true);
  assert.equal(isFreeEmailDomain('northwind.co.nz'), false);
  assert.equal(publicDomain('localhost'), '');
  assert.equal(publicDomain('127.0.0.1'), '');
  assert.equal(publicDomain('169.254.169.254'), '');
  assert.equal(publicDomain('northwind.co.nz'), 'northwind.co.nz');
  assert.equal(safeLogoUrl('javascript:alert(1)'), '');
  assert.equal(safeLogoUrl('http://northwind.co.nz/logo.png'), '');
  assert.equal(safeLogoUrl('https://user:pass@northwind.co.nz/a.png'), '');
  assert.equal(safeLogoUrl('https://northwind.co.nz/apple-touch-icon.png'), 'https://northwind.co.nz/apple-touch-icon.png');
  assert.equal(safeLogoUrl('/assets/live/flowstate-logo-light.svg'), '/assets/live/flowstate-logo-light.svg');
});

test('every time sink, growth line and team size renders without a price or a client', () => {
  const staff = ["None, it's just me", '2', '12', '20+'];
  const growths = [GROWTH_GROW, GROWTH_HAPPY, GROWTH_STRESSED, ''];
  const roles = [ROLE_OWNER, ROLE_MANAGER, 'Other'];
  for (const timeSink of TIME_SINKS) {
    for (const adminStaff of staff) {
      for (const growth of growths) {
        for (const role of roles) {
          const view = buildView({name: 'Sam Ngata', trade: 'Plumbing', timeSink, adminStaff, turnover: '$10M+', growth, role});
          assert.ok(view);
          const text = visibleText(view);
          assert.equal(banned.test(text), false, text);
          assert.equal(text.includes('$10M+'), false);
          assert.equal(text.includes('10M'), false);
        }
      }
    }
  }
  const stressed = buildView({name: 'Sam', trade: 'Electrical', timeSink: 'Quoting', adminStaff: "None, it's just me", growth: GROWTH_STRESSED, role: ROLE_OWNER});
  assert.match(stressed.opener, /evenings back/);
  const grow = buildView({name: 'Sam', trade: 'Electrical', timeSink: 'Emails', adminStaff: '8', growth: GROWTH_GROW, role: ROLE_MANAGER});
  assert.match(grow.opener, /room to grow/);
  assert.match(grow.steps[2].body, /champion/);
  assert.equal(staffBucket("None, it's just me"), 'solo');
  assert.equal(staffBucket('1'), 'small');
  assert.equal(staffBucket('4'), 'small');
  assert.equal(staffBucket('5'), 'large');
  assert.equal(firstName('Sam Ngata'), 'Sam');
});

test('lesson cards match the playbook, and the sample is labelled as a sample', () => {
  for (const stage of STAGES) {
    const lesson = lessons.find(item => item.slug === stage.slug);
    assert.ok(lesson, stage.slug);
    assert.equal(lesson.title, stage.title);
    assert.equal(lesson.duration, stage.duration);
  }
  const demo = buildView(demoInput());
  assert.deepEqual(demo.steps[0].nodes.map(node => node.title), ['Organisation', 'Connecting the AI brain', 'Connecting your software']);
  assert.deepEqual(demo.steps[0].nodes[0].points, ['Organisation instructions', 'Personal instructions', 'Project instructions']);
  assert.equal(demo.steps[1].title, 'Reverse-engineering your quoting');
  assert.match(demo.steps[0].body, /every job you get the AI to do is a guess/);
  assert.equal(demo.steps[1].before, undefined);
  assert.equal(demo.steps[2].title, 'Pick your AI champion');
  assert.equal(demo.review.title, 'This messaging works really well for Google reviews.');
  assert.equal(demo.quoting, true);
  assert.equal(demo.workbook.line, PROMPTS_LINE);
  assert.equal(demo.workbook.pdf.href, '/playbook/Flowstate-AI-Setup-Workbook.pdf');
  assert.equal(demo.workbook.course.href, '/playbook/');
  assert.match(QUOTE_PROMPT, /past quotes/);
  assert.match(QUOTE_PROMPT, /CHECK/);
  assert.equal(banned.test(QUOTE_PROMPT), false);
  assert.equal(QUOTE_TIP.stages[0].body, API_NOTE);
  assert.equal(QUOTE_TIP.stages[1].prompt, QUOTE_PROMPT);
  assert.equal(demo.stages.filter(stage => stage.n > 0).length, 8);
  assert.equal(demo.stages[1].video, '/playbook/videos/stage-1.mp4');
  assert.equal(demo.stages[0].slug, 'intro');
  assert.equal(demo.stages[4].slug, 'connect-jms-mcp');
  assert.equal(demo.stages[4].title, 'Connect your JMS (Custom MCP)');
  assert.equal(demo.stages[4].duration, '5:35');
  assert.equal(demo.steps[1].stages[0].film.src, '/playbook/videos/connect-jms-mcp.mp4');
  assert.equal(demo.steps[1].stages[0].film.aspect, '1280 / 828');
  const mail = new URL(mailLink('My Flow State plan', 'Sam Ngata'));
  assert.equal(mail.protocol, 'mailto:');
  assert.equal(mail.pathname, 'ivan@flowstate.net.nz');
  assert.match(mail.searchParams.get('subject'), /My Flow State plan/);
  assert.match(mail.searchParams.get('subject'), /Sam/);
  const emails = buildView({...demoInput(), timeSink: 'Emails', sample: false});
  assert.equal(emails.quoting, false);
  assert.equal(demo.sample, true);
  assert.match(demo.headline, /^Sam,/);
  assert.equal(demo.company, 'Sample Electrical');
  assert.equal(demo.logoUrl, '');
  assert.equal(banned.test(visibleText(demo)), false);
  const link = new URL(calendlyLink({name: 'Sam Ngata', email: 'sam@northwind.co.nz'}));
  assert.equal(link.hostname, 'calendly.com');
  assert.equal(link.searchParams.get('name'), 'Sam Ngata');
  assert.equal(link.searchParams.get('email'), 'sam@northwind.co.nz');
  assert.equal(link.searchParams.get('a1'), null);
});

test('the bonus playbook is five plays and a six-step flow, with no prices or clients', () => {
  assert.equal(PLAYS.length, 5);
  assert.deepEqual(FLOW, ['Enquiry', 'Same-day quote', 'Auto follow-up', 'Tidy handover', 'Google review', 'Next referral']);
  const text = JSON.stringify({PAGE, PLAYS, FLOW});
  assert.equal(banned.test(text), false, text);
  assert.match(text, /3 days/);
  assert.match(text, /within minutes/);
  assert.match(text, /own phone/);
  assert.match(text, /last year/);
  assert.equal(PAGE.calendly, 'https://calendly.com/ivan-flowstate/30min');
});

test('a work domain can yield a same-host logo, and a redirect off-site is not followed', async () => {
  const calls = [];
  const html = '<html><head><link rel="apple-touch-icon" href="/apple-touch-icon.png"><meta property="og:site_name" content="Northwind Electrical"></head></html>';
  const fetchImpl = async url => {
    calls.push(String(url));
    if (String(url) === 'https://northwind.co.nz/') {
      return {ok: true, status: 200, headers: headers({'content-type': 'text/html'}), text: async () => html, body: body()};
    }
    if (String(url) === 'https://northwind.co.nz/apple-touch-icon.png') {
      return {ok: true, status: 200, headers: headers({'content-type': 'image/png', 'content-length': '1200'}), text: async () => '', body: body()};
    }
    throw new Error(`unexpected ${url}`);
  };
  const found = await lookupCompany('northwind.co.nz', fetchImpl);
  assert.equal(found.company, 'Northwind Electrical');
  assert.equal(found.logoUrl, 'https://northwind.co.nz/apple-touch-icon.png');
  assert.deepEqual(calls, ['https://northwind.co.nz/', 'https://northwind.co.nz/apple-touch-icon.png']);

  const redirected = [];
  await lookupCompany('evil.test', async url => {
    redirected.push(String(url));
    if (String(url) === 'https://evil.test/') {
      return {ok: false, status: 302, headers: headers({location: 'http://127.0.0.1/'}), text: async () => '', body: body()};
    }
    return {ok: false, status: 404, headers: headers({'content-type': 'text/plain'}), text: async () => '', body: body()};
  });
  assert.equal(redirected.some(url => url.includes('127.0.0.1')), false);
  assert.deepEqual(await lookupCompany('gmail.com', async () => { throw new Error('should not fetch'); }), {company: '', logoUrl: ''});
});

test('a finished quiz stores the plan and a free inbox stores no logo', async () => {
  const store = memory();
  const fetches = [];
  const saved = await saveCustomPlan(lead(), {
    store,
    secret: SECRET,
    fetch: async url => {
      fetches.push(String(url));
      if (String(url) === 'https://northwind.co.nz/') {
        return {ok: true, status: 200, headers: headers({'content-type': 'text/html'}), text: async () => '<meta property="og:site_name" content="Northwind Electrical">', body: body()};
      }
      return {ok: false, status: 404, headers: headers({}), text: async () => '', body: body()};
    },
  });
  assert.ok(saved.slug);
  assert.equal(saved.company, 'Northwind Electrical');
  assert.equal(saved.logoUrl, '');
  assert.equal(fetches[0], 'https://northwind.co.nz/');
  const res = await planResponse(new Request(`https://flowstate.net.nz/.netlify/functions/custom-plan?slug=${saved.slug}`), {store});
  assert.equal(res.status, 200);
  const json = await res.json();
  assert.equal(json.name, 'Sam Ngata');
  assert.equal(publicPlan(json).timeSink, 'Quoting');

  const gmail = memory();
  const gmailFetches = [];
  const free = await saveCustomPlan(lead({email: 'sam@gmail.com'}), {store: gmail, secret: SECRET, fetch: async () => { gmailFetches.push('x'); return {ok: false, status: 500, headers: headers({}), body: body()}; }});
  assert.equal(free.logoUrl, '');
  assert.equal(free.company, '');
  assert.equal(gmailFetches.length, 0);
  assert.equal(await saveCustomPlan(lead({time_sink: ''}), {store: memory()}), null);
});

test('the demo endpoint needs no stored lead, and Kit gets the plan URL', async () => {
  const demo = await planResponse(new Request('https://flowstate.net.nz/.netlify/functions/custom-plan?slug=demo'));
  assert.equal(demo.status, 200);
  const demoJson = await demo.json();
  assert.equal(demoJson.sample, true);
  assert.equal('email' in demoJson, false);
  assert.equal((await planResponse(new Request('https://flowstate.net.nz/.netlify/functions/custom-plan?slug=nope'))).status, 404);

  const previous = process.env.KIT_API_KEY;
  process.env.KIT_API_KEY = 'test-key';
  const calls = [];
  try {
    const store = memory();
    await saveCustomPlan(lead({email: 'sam@gmail.com'}), {
      store,
      secret: SECRET,
      fetch: async (url, options) => {
        calls.push({url: String(url), body: JSON.parse(options.body)});
        if (calls.length === 1) return {ok: false, status: 422, text: async () => '{"errors":["Custom field custom_plan_url does not exist"]}', headers: headers({})};
        if (String(url).endsWith('/custom_fields')) return {ok: true, status: 201, text: async () => '{"custom_field":{"key":"custom_plan_url"}}', headers: headers({})};
        return {ok: true, status: 200, text: async () => '{}', headers: headers({})};
      },
    });
  } finally {
    if (previous === undefined) delete process.env.KIT_API_KEY;
    else process.env.KIT_API_KEY = previous;
  }
  assert.equal(calls.length, 3);
  assert.match(calls[0].url, /\/subscribers$/);
  assert.match(calls[1].url, /\/custom_fields$/);
  assert.equal(calls[1].body.label, 'Custom plan URL');
  assert.match(calls[2].body.fields.custom_plan_url, /^https:\/\/flowstate\.net\.nz\/plan\/[a-f0-9]{32}\/$/);
  assert.equal(calls[2].body.email_address, 'sam@gmail.com');
});
