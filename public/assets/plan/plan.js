import { buildView, demoInput, planStorageKey, slugFromPath, validSlug } from "/assets/plan/model.js?v=7";

const app = document.getElementById("app");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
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
    card.append(num, el("span", "nodeTitle", node.title));
    if (node.text) card.append(el("span", "nodeText", node.text));
    if (node.points) {
      const points = el("ul", "points");
      for (const point of node.points) points.append(el("li", "", point));
      card.append(points);
    }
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

function filmPlayer(film) {
  const wrap = el("div", "film");
  wrap.append(el("p", "filmLabel", film.label));
  const video = document.createElement("video");
  video.className = "stageFilm";
  video.controls = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.poster = film.poster;
  video.src = film.src;
  video.style.aspectRatio = film.aspect || "16 / 9";
  video.setAttribute("aria-label", film.label);
  video.addEventListener("play", () => {
    document.querySelectorAll("video").forEach((other) => {
      if (other !== video) other.pause();
    });
  });
  wrap.append(video);
  return wrap;
}

function stageList(stages) {
  const list = el("ol", "tipStages");
  for (const stage of stages) {
    const item = el("li", "tipStage");
    const num = el("span", "nodeNum", stage.n);
    num.setAttribute("aria-hidden", "true");
    const copy = el("div");
    copy.append(el("h3", "", `Stage ${stage.n}. ${stage.title}`));
    if (stage.note) copy.append(el("p", "tipNote", stage.note));
    copy.append(el("p", "", stage.body));
    if (stage.film) copy.append(filmPlayer(stage.film));
    if (stage.prompt) {
      const prompt = el("pre", "prompt");
      prompt.textContent = stage.prompt;
      copy.append(prompt, copyButton(stage.prompt));
    }
    item.append(num, copy);
    list.append(item);
  }
  return list;
}

function weekBar(days) {
  const row = el("div", "week");
  row.setAttribute("aria-hidden", "true");
  days.forEach((day, i) => row.append(el("span", i === 2 ? "on" : "", day)));
  return row;
}

function stepCard(step) {
  const card = el("article", step.kind === "foundation" ? "step stepFoundation" : "step");
  const head = el("div", "stepHead");
  const num = el("span", "stepNum", String(step.n));
  num.setAttribute("aria-hidden", "true");
  const titles = el("div");
  const kicker = el("p", "stepKicker", step.quoting ? "Step 2 · Tips & Tricks" : step.kind === "foundation" ? "Step 1" : step.kind === "sink" ? "Step 2" : "Step 3");
  titles.append(kicker, el("h2", "", step.title));
  head.append(num, titles);
  if (step.quoting) card.classList.add("stepQuote");
  if (step.kind === "foundation") {
    const hero = el("div", "stepHero");
    const intro = el("div", "stepIntro");
    intro.append(head, el("p", "stepBody", step.body));
    hero.append(intro);
    const img = document.createElement("img");
    img.src = "/images/ai-brain.jpg";
    img.alt = "White and blue model of a brain";
    img.width = 862;
    img.height = 748;
    hero.append(img);
    card.append(hero, foundation(step));
    return card;
  }
  card.append(head);
  if (step.body) card.append(el("p", "stepBody", step.body));
  if (step.stages) card.append(stageList(step.stages));
  if (step.week) {
    card.append(el("p", "weekLabel", "One block, the same time each week"));
    card.append(weekBar(step.week));
  }
  return card;
}

function homeNav() {
  const nav = el("nav", "home");
  nav.setAttribute("aria-label", "On this page");
  const items = [
    ["#game-plan", "1. Your Game Plan"],
    ["#workbook", "2. Workbook & Videos"],
    ["#reviews", "3. Google Reviews"],
  ];
  for (const [href, label] of items) {
    const a = link(href, "homeLink", label);
    nav.append(a);
  }
  return nav;
}

function lessonList(view) {
  const section = el("section", "section");
  section.id = "workbook";
  section.append(el("h2", "sectionTitle", "Workbook and videos"));
  section.append(el("p", "sectionLead", view.workbook.line));
  const links = el("div", "workbookLinks");
  links.append(link(view.workbook.course.href, "quiet", view.workbook.course.label));
  links.append(link(view.workbook.pdf.href, "quiet", "Download PDF"));
  section.append(links);

  const player = el("div", "player");
  const list = el("div", "lessonList");
  list.setAttribute("role", "tablist");
  list.setAttribute("aria-label", "Workbook videos");
  const screen = el("div", "screen");
  const video = document.createElement("video");
  video.controls = true;
  video.playsInline = true;
  video.preload = "auto";
  video.className = "stageFilm";
  const caption = el("p", "lessonGets");
  const buttons = [];

  function show(stage, btn) {
    video.pause();
    video.poster = stage.poster || "";
    video.src = stage.video || "";
    video.style.aspectRatio = stage.aspect || "16 / 9";
    video.setAttribute("aria-label", `${stage.kicker}: ${stage.title}`);
    caption.textContent = stage.gets || "";
    for (const other of buttons) other.setAttribute("aria-selected", other === btn ? "true" : "false");
    video.load();
  }

  for (const stage of view.stages) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "lessonBtn";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    const num = el("span", "nodeNum", stage.n === 0 ? "•" : String(stage.n));
    num.setAttribute("aria-hidden", "true");
    const text = el("span", "lessonText");
    text.append(el("span", "lessonKicker", stage.kicker), el("span", "lessonTitle", stage.title));
    btn.append(num, text, el("span", "lessonTime", stage.duration));
    btn.addEventListener("click", () => show(stage, btn));
    buttons.push(btn);
    list.append(btn);
  }

  const intro = view.stages.find((stage) => stage.n === 0) || view.stages[0];
  const introBtn = buttons[view.stages.indexOf(intro)] || buttons[0];
  if (intro && introBtn) show(intro, introBtn);

  screen.append(video, caption);
  player.append(list, screen);
  section.append(player);
  return section;
}

function reviewCard(view) {
  const section = el("section", "section review");
  section.id = "reviews";
  section.append(el("h2", "", view.review.title));
  const prompt = el("pre", "prompt");
  prompt.textContent = view.review.script;
  section.append(prompt, copyButton(view.review.script));
  return section;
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
  const bar = el("div", "topbar");
  bar.append(brand(), homeNav());
  page.append(bar);
  const game = el("section", "section");
  game.id = "game-plan";
  if (view.sample) {
    const note = el("p", "sample");
    note.append(
      el("strong", "", "Sample, for review. "),
      document.createTextNode("The logo is ours, so you can see the layout. A real lead sees their own company logo when the email is a work address and we can find a clean one. If we can't, that slot is left out."),
    );
    game.append(note);
  }
  game.append(identity(view), el("p", "opener", view.opener), chips(view.chips), roadmap(view.steps));
  const steps = el("div", "steps");
  for (const step of view.steps) steps.append(stepCard(step));
  game.append(steps);
  page.append(game, lessonList(view), reviewCard(view), cta(view));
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
    { href: "/playbook/", label: "Open the workbook" },
  ]);
} else if (!validSlug(slug)) {
  missing();
} else {
  load(slug);
}
