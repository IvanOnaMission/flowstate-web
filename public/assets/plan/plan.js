import { buildView, demoInput, planStorageKey, slugFromPath, validSlug } from "/assets/plan/model.js?v=2";

const ICONS = {
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 16 9 5 9-5"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"><circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="3"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2"/></svg>',
  people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="2.6"/><path d="M3.5 18.5c.5-2.7 2.6-4 5.5-4s5 .1 5.5 4"/><circle cx="16.5" cy="9" r="2"/><path d="M15.2 14.6c1.8.3 3.2 1.3 3.8 3.4"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 7.5v9l8-4.5-8-4.5Z"/></svg>',
};

const app = document.getElementById("app");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function icon(name) {
  const node = el("span", "icon");
  node.setAttribute("aria-hidden", "true");
  node.innerHTML = ICONS[name] || "";
  return node;
}

function link(href, className, text) {
  const node = el("a", className, text);
  node.href = href;
  return node;
}

function readCache(slug) {
  try {
    const raw = sessionStorage.getItem(planStorageKey(slug));
    if (!raw) return null;
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : null;
  } catch {
    return null;
  }
}

function brand() {
  const header = el("header", "brand");
  const home = link("/", "brandLink");
  home.setAttribute("aria-label", "Flow State home");
  const img = document.createElement("img");
  img.src = "/assets/live/flowstate-logo-light.svg";
  img.alt = "Flow State";
  img.width = 96;
  img.height = 40;
  home.append(img);
  header.append(home);
  return header;
}

function identity(view) {
  const block = el("div", "identity");
  if (view.logoUrl) {
    const slot = el("div", "logoSlot");
    const img = document.createElement("img");
    img.className = "logo";
    img.alt = "";
    img.src = view.logoUrl;
    img.addEventListener("error", () => slot.remove());
    slot.append(img);
    block.append(slot);
  }
  const copy = el("div", "identityCopy");
  copy.append(el("p", "eyebrow", view.sample ? "Sample plan" : "Your plan"));
  copy.append(el("h1", "", view.headline));
  if (view.company) copy.append(el("p", "company", view.company));
  block.append(copy);
  return block;
}

function chips(labels) {
  const row = el("ul", "chips");
  for (const label of labels) {
    row.append(el("li", "", label));
  }
  return row;
}

function roadmap(steps) {
  const nav = el("ol", "roadmap");
  nav.setAttribute("aria-label", "Three steps");
  steps.forEach((step, i) => {
    const item = el("li");
    const num = el("span", "roadmapNum", String(step.n));
    num.setAttribute("aria-hidden", "true");
    item.append(num, el("span", "roadmapLabel", step.strip));
    if (i < steps.length - 1) item.append(el("span", "roadmapLine"));
    nav.append(item);
  });
  return nav;
}

function foundation(step) {
  const row = el("ol", "nodes");
  row.setAttribute("aria-label", "Nail the foundation");
  for (const node of step.nodes) {
    const item = el("li");
    const card = node.href ? link(node.href, "node") : el("div", "node");
    const num = el("span", "nodeNum", node.n || "");
    num.setAttribute("aria-hidden", "true");
    card.append(num, el("span", "nodeTitle", node.title), el("span", "nodeText", node.text));
    item.append(card);
    row.append(item);
  }
  return row;
}

function copyButton(text) {
  const btn = el("button", "copy", "Copy");
  btn.type = "button";
  btn.addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch { /* Fall through to a selected field. */ }
    if (!copied) {
      try {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.left = "-9999px";
        document.body.append(area);
        area.select();
        copied = document.execCommand("copy");
        area.remove();
      } catch { copied = false; }
    }
    if (!copied) return;
    btn.textContent = "Copied";
    window.setTimeout(() => { btn.textContent = "Copy"; }, 2000);
  });
  return btn;
}

function quoteTip(view, hot) {
  const card = el("section", hot ? "tip tipHot" : "tip");
  card.append(el("p", "eyebrow", view.quoteTip.kicker));
  card.append(el("h2", "", view.quoteTip.title));
  card.append(el("p", "", view.quoteTip.body));
  const prompt = el("pre", "prompt");
  prompt.textContent = view.quoteTip.prompt;
  card.append(prompt, copyButton(view.quoteTip.prompt));
  return card;
}

function workbook(view) {
  const card = el("section", "workbook");
  card.append(el("p", "eyebrow", "Workbook"));
  card.append(el("h2", "", "The workbook is included"));
  card.append(el("p", "", view.workbook.line));
  const links = el("div", "workbookLinks");
  links.append(link(view.workbook.course.href, "quiet", view.workbook.course.label));
  links.append(link(view.workbook.pdf.href, "quiet", view.workbook.pdf.label));
  card.append(links);
  return card;
}

function compare(step) {
  const row = el("div", "compare");
  const before = el("div", "compareCard");
  before.append(el("p", "compareLabel", "Before"), el("p", "compareText", step.before));
  const after = el("div", "compareCard compareAfter");
  after.append(el("p", "compareLabel", "After"), el("p", "compareText", step.after));
  const arrow = el("span", "compareArrow", "→");
  arrow.setAttribute("aria-hidden", "true");
  row.append(before, arrow, after);
  return row;
}

function sizes(step) {
  const row = el("ul", "sizes");
  for (const size of step.sizes) {
    const item = el("li", size.on ? "size sizeOn" : "size");
    if (size.on) item.setAttribute("aria-current", "true");
    item.append(el("span", "sizeLabel", size.label), el("span", "sizeLine", size.line));
    row.append(item);
  }
  return row;
}

function stepCard(step) {
  const card = el("article", "step");
  const head = el("div", "stepHead");
  const num = el("span", "stepNum", String(step.n));
  num.setAttribute("aria-hidden", "true");
  const titles = el("div");
  const kicker = el("p", "stepKicker", step.kind === "foundation" ? "Step 1" : step.kind === "sink" ? "Step 2" : "Step 3");
  titles.append(kicker, el("h2", "", step.title));
  const glyph = step.kind === "foundation" ? "layers" : step.kind === "sink" ? "target" : "people";
  head.append(num, titles, icon(glyph));
  card.append(head, el("p", "stepBody", step.body));
  if (step.kind === "foundation") card.append(foundation(step));
  if (step.kind === "sink") card.append(compare(step));
  if (step.kind === "rollout") {
    card.append(sizes(step));
    if (step.note) card.append(el("p", "stepNote", step.note));
  }
  return card;
}

function episodes(stages) {
  const section = el("section", "episodesBlock");
  section.append(el("h2", "sectionTitle", "Watch the playbook"));
  section.append(el("p", "sectionLead", "Each stage opens the video, so you can watch it on your phone."));
  const row = el("div", "episodes");
  for (const stage of stages) {
    const a = link(stage.href, stage.foundation ? "episode foundation" : "episode");
    const still = el("span", "still");
    const img = document.createElement("img");
    img.src = stage.poster;
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", () => img.remove());
    still.append(img, icon("play"));
    a.append(still, el("span", "episodeKicker", stage.kicker), el("span", "episodeTitle", stage.title), el("span", "episodeTime", stage.duration));
    row.append(a);
  }
  section.append(row);
  return section;
}

function bonus(view) {
  const a = link(view.bonus.href, "bonus");
  a.append(el("p", "eyebrow", "Bonus playbook"));
  a.append(el("h2", "", view.bonus.title));
  a.append(el("p", "bonusLine", view.bonus.line));
  const flow = el("ol", "miniFlow");
  flow.setAttribute("aria-label", "The bonus, in order");
  view.bonus.flow.forEach((label, i) => {
    const item = el("li");
    item.append(el("span", "miniNum", String(i + 1)), el("span", "", label));
    flow.append(item);
  });
  a.append(flow, el("span", "bonusGo", "Open the bonus"));
  return a;
}

function cta(view) {
  const section = el("section", "cta");
  section.append(el("h2", "", "Want this set up in the business?"));
  section.append(el("p", "", "Free 30-minute call. We'll look at the one job that's eating the week, and whether this is the way to take it on."));
  const actions = el("div", "actions");
  const button = link(view.calendly, "call");
  button.textContent = "Book a free 30-minute call";
  button.target = "_blank";
  button.rel = "noopener noreferrer";
  const mail = link(view.mail, "mail", "Send me an email");
  actions.append(button, mail);
  section.append(actions);
  return section;
}

function paint(view) {
  document.title = `${view.name ? `${view.name.split(" ")[0]}, your plan` : "Your plan"} | Flow State`;
  app.replaceChildren();
  const page = el("div", "wrap");
  page.append(brand());
  if (view.sample) {
    const note = el("p", "sample");
    note.append(
      el("strong", "", "Sample, for review. "),
      document.createTextNode("The logo is ours, so you can see the layout. A real lead sees their own company logo when the email is a work address and we can find a clean one. If we can't, that slot is left out."),
    );
    page.append(note);
  }
  page.append(identity(view), el("p", "opener", view.opener), chips(view.chips), roadmap(view.steps));
  const steps = el("div", "steps");
  for (const step of view.steps) {
    steps.append(stepCard(step));
    if (view.quoting && step.kind === "sink") steps.append(quoteTip(view, true));
  }
  page.append(steps, workbook(view));
  if (!view.quoting) page.append(quoteTip(view, false));
  page.append(episodes(view.stages), bonus(view), cta(view));
  const foot = el("footer", "foot");
  foot.append(el("p", "", "Flow State · Auckland"));
  const privacy = link("/quoting-privacy/", "", "Privacy notice");
  foot.append(privacy);
  page.append(foot);
  app.append(page);
}

function paintMessage(title, body, links) {
  document.title = "Your plan | Flow State";
  app.replaceChildren();
  const page = el("div", "wrap");
  page.append(brand(), el("h1", "plainTitle", title), el("p", "opener", body));
  const row = el("div", "messageLinks");
  for (const item of links) row.append(link(item.href, "quiet", item.label));
  page.append(row);
  app.append(page);
}

function missing() {
  paintMessage(
    "That plan link isn't ready",
    "If you just finished the quiz, open the link from the thank-you screen on this phone. The email link works once the plan has been saved.",
    [
      { href: "/playbook/intro/", label: "Start the playbook" },
      { href: "/playbook-free/", label: "Back to the quiz" },
    ],
  );
}

async function load(slug) {
  if (slug === "demo") {
    paint(buildView(demoInput()));
    return;
  }
  const cached = readCache(slug);
  const cachedView = cached ? buildView(cached) : null;
  if (cachedView) paint(cachedView);
  else app.replaceChildren(el("p", "loading", "Putting your plan together…"));
  try {
    const res = await fetch(`/.netlify/functions/custom-plan?slug=${encodeURIComponent(slug)}`, { headers: { accept: "application/json" } });
    if (res.ok) {
      const data = await res.json();
      const view = buildView(data);
      if (view) {
        paint(view);
        return;
      }
    }
  } catch {
    /* The saved copy on this phone still shows. */
  }
  if (!cachedView) missing();
}

const slug = slugFromPath(location.pathname);
if (!slug) {
  paintMessage("Your plan", "Every lead who finishes the quiz gets a page like the sample. Open that to review the layout.", [
    { href: "/plan/demo/", label: "Open the sample plan" },
    { href: "/playbook/more-customers/", label: "Open the bonus playbook" },
  ]);
} else if (!validSlug(slug)) {
  missing();
} else {
  load(slug);
}
