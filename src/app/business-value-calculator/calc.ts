/**
 * Hours Back Sale Calculator: the maths and the input handling, ported line for line from
 * Jordan's approved draft (Draft 18, 13 Dec 2026). Kept free of React so the tests in
 * calc.test.ts can run it in Node. Change a number here only with Jordan's say-so: every
 * figure below is a decision he made, and the page's notes describe this exact behaviour.
 */

export const WEEKS = 52;
export const FULL = 40;
export const LO = 1.5;
export const HI = 4;

/**
 * Times-profit a buyer pays: 1.5 when the owner works 40+ hours a week, 4 at 0 hours,
 * straight line between. Dan Pollard, Unleashed (2017): trades businesses sell for 1 to 4
 * times net profit with the owner's salary excluded; 1 to 1.5 times when the owner works
 * 40 hours a week.
 */
export const mult = (h: number) => LO + (HI - LO) * (1 - Math.min(Math.max(h, 0), FULL) / FULL);
export const xf = (m: number) => m.toFixed(1).replace(/\.0$/, "") + " times";

/** The example figures the page opens with. Made up, not a client. */
export const D = { rev: 2000000, np: 320000, pay: 120000, hrs: 50, rate: 75, sal: 200000, aut: 25 };

/** 950 stays 950; 14,040 becomes 14K; 23,400 becomes 23.4K; 1,250,000 becomes 1.250M */
export const short = (n: number) => {
  const a = Math.abs(n);
  if (a >= 1e6) return (a / 1e6).toFixed(3) + "M";
  if (a >= 1000) {
    const k = a / 1000;
    return (k >= 100 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, "")) + "K";
  }
  return String(Math.round(a));
};
export const money = (n: number) => (n < 0 ? "-" : "") + "$" + short(n);

/** Reads "2M", "1.25m", "250k", "$2,000,000" or "2000000". */
export const parse = (t: string | number) => {
  const m = String(t).toLowerCase().replace(/[$,\s]/g, "").match(/^(-?\d*\.?\d+)([km])?$/);
  if (!m) return NaN;
  return parseFloat(m[1]) * (m[2] === "m" ? 1e6 : m[2] === "k" ? 1e3 : 1);
};

export const pct = (x: number) => (x * 100).toFixed(1) + "%";

export type Id = "rev" | "np" | "pay" | "hrs" | "rate" | "sal";
export const sliders: Id[] = ["rev", "np", "pay", "hrs", "rate", "sal"];
const AMT = new Set<Id>(["rev", "np", "pay", "sal"]);
const show = (id: Id, v: number) => (AMT.has(id) ? (v < 0 ? "-" : "") + short(v) : String(v));

/** Everything on screen that the draft kept in the page: each box's text, each slider's position. */
export type UiState = {
  txt: Record<Id, string>;
  pos: Record<Id, number>;
  aut: number;
  autMax: number;
  payOut: boolean;
  mode: "hour" | "sal";
  out: Out;
};

/** What the draft's draw() wrote to the page. */
export type Out = {
  p0: string;
  costLabel: string;
  cost: string;
  tnp: string;
  now: string;
  multNow: string;
  lossNow: boolean;
  m: number | null;
  autLabel: string;
  tnpA: string;
  extra: string;
  mA: number | null;
  after: string;
  gain: string;
  perHour: string;
  /** Raw figures, for the tests. */
  raw: { tnp: number; tnpA: number; now: number; after: number; mNow: number; mAfter: number };
};

const num = (s: UiState, id: Id) => {
  const v = parse(s.txt[id]);
  return isFinite(v) ? v : 0;
};

// Revenue slider is stretched (logarithmic) so $100K to $100M fits and a $2M business still sits mid-track
const SCALED: Partial<Record<Id, { min: number; max: number }>> = { rev: { min: 1e5, max: 1e8 } };
// Net profit is capped at half of revenue ($50M at $100M revenue); its slider runs 0 to that cap
const npMax = (s: UiState) => Math.max(1e4, num(s, "rev") / 2);
const npStep = (m: number) => (m <= 5e5 ? 5e3 : m <= 5e6 ? 1e4 : 1e5);

export const toPos = (s: UiState, id: Id, v: number) => {
  if (id === "np") return Math.round(1000 * Math.min(1, Math.max(0, v / npMax(s))));
  const sc = SCALED[id];
  if (!sc) return v;
  const c = Math.min(sc.max, Math.max(sc.min, v));
  return Math.round((1000 * Math.log(c / sc.min)) / Math.log(sc.max / sc.min));
};

export const fromPos = (s: UiState, id: Id, p: number) => {
  if (id === "np") {
    const m = npMax(s);
    return Math.min(m, Math.round(((p / 1000) * m) / npStep(m)) * npStep(m));
  }
  const sc = SCALED[id];
  if (!sc) return +p;
  const v = sc.min * Math.pow(sc.max / sc.min, p / 1000);
  const step = v < 1e6 ? 1e4 : v < 1e7 ? 5e4 : 5e5;
  return Math.round(v / step) * step;
};

function setVal(s: UiState, id: Id, v: number) {
  s.pos[id] = toPos(s, id, v);
  s.txt[id] = show(id, +v);
}

function draw(s: UiState) {
  const rev = num(s, "rev"),
    np = num(s, "np"),
    pay = s.payOut ? num(s, "pay") : 0,
    h = Math.max(0, num(s, "hrs"));
  const aut = Math.min(s.aut || 0, h);
  const costFull = s.mode === "hour" ? h * WEEKS * num(s, "rate") : num(s, "sal");
  const perHour = h > 0 ? costFull / h : 0; // yearly cost of one weekly hour
  const p0 = np + pay;
  const tnp = p0 - costFull,
    tnpA = p0 - perHour * (h - aut);
  const mNow = mult(h),
    mAfter = mult(h - aut);
  const now = Math.max(0, tnp) * mNow,
    after = Math.max(0, tnpA) * mAfter;
  const g = after - now;
  s.out = {
    p0: money(p0),
    costLabel: `Cost to pay someone for your ${h} hours a week`,
    cost: money(-costFull),
    tnp: money(tnp),
    now: money(now),
    multNow: `${xf(mNow)} true net profit, at ${h} hours a week from you`,
    lossNow: tnp < 0,
    m: rev > 0 ? tnp / rev : null,
    autLabel: `${aut} of ${h} h`,
    tnpA: money(tnpA),
    extra: "+" + money(tnpA - tnp),
    mA: rev > 0 ? tnpA / rev : null,
    after: money(after),
    gain: aut === 0 ? "Move the slider above to take hours off you" : `${g >= 0 ? "+" : ""}${money(g)} more than it's worth today`,
    perHour:
      h <= 0
        ? "Put in the hours you work to see what each one is worth."
        : aut === 0
          ? `The fewer hours a business needs from its owner, the more buyers pay for each dollar of profit: from ${xf(mult(FULL))} at ${FULL}+ hours a week up to ${xf(mult(0))} at none.`
          : `You would work ${h - aut} hours a week instead of ${h}, so a buyer pays about ${xf(mAfter)} profit instead of ${xf(mNow)}. Each hour a week we take off you is worth about ${money(g / aut)} on average.`,
    raw: { tnp, tnpA, now, after, mNow, mAfter },
  };
}

function onChange(s: UiState, id: Id) {
  if (id === "rev") {
    const m = npMax(s);
    if (num(s, "np") > m) setVal(s, "np", m);
    else s.pos.np = toPos(s, "np", num(s, "np"));
  }
  if (id === "hrs") {
    const h = Math.max(0, num(s, "hrs"));
    s.autMax = h;
    if (s.aut > h) s.aut = h;
  }
  draw(s);
}

const clone = (s: UiState): UiState => ({ ...s, txt: { ...s.txt }, pos: { ...s.pos } });

/** The page as it opens, and after "Reset to the example figures". */
export function load(): UiState {
  const s = {
    txt: {} as Record<Id, string>,
    pos: {} as Record<Id, number>,
    aut: D.aut,
    autMax: D.hrs,
    payOut: false,
    mode: "hour",
  } as UiState;
  // Order matters: the profit slider's position depends on revenue being set first.
  sliders.forEach((id) => setVal(s, id, D[id]));
  draw(s);
  return s;
}

/** A slider was dragged. */
export function slide(prev: UiState, id: Id, p: number): UiState {
  const s = clone(prev);
  s.pos[id] = p;
  s.txt[id] = show(id, fromPos(s, id, p));
  onChange(s, id);
  return s;
}

/** A box was typed in. Text that does not read as a number changes nothing else. */
export function typeText(prev: UiState, id: Id, text: string): UiState {
  const s = clone(prev);
  s.txt[id] = text;
  const v = parse(text);
  if (isFinite(v)) {
    s.pos[id] = toPos(s, id, v);
    onChange(s, id);
  }
  return s;
}

/** A box lost focus: tidy its text, and bring profit back to the cap if it is over. */
export function commit(prev: UiState, id: Id): UiState {
  const s = clone(prev);
  let v = num(s, id);
  if (id === "np" && v > npMax(s)) {
    v = npMax(s);
    setVal(s, "np", v);
    draw(s);
  }
  s.txt[id] = show(id, v);
  return s;
}

export function automate(prev: UiState, a: number): UiState {
  const s = clone(prev);
  s.aut = Math.min(Math.max(0, a), s.autMax);
  draw(s);
  return s;
}

export function setPayOut(prev: UiState, payOut: boolean): UiState {
  const s = clone(prev);
  s.payOut = payOut;
  draw(s);
  return s;
}

/** Per hour / Salary switch: carries the current cost across, rounded to the other slider's steps. */
export function setMode(prev: UiState, mode: "hour" | "sal"): UiState {
  if (prev.mode === mode) return prev;
  const s = clone(prev);
  if (mode === "hour") {
    const h = num(s, "hrs");
    if (h > 0) {
      const r = Math.min(200, Math.max(30, Math.round(num(s, "sal") / (h * WEEKS) / 5) * 5));
      setVal(s, "rate", r);
    }
  } else {
    const v = Math.min(400000, Math.max(40000, Math.round((num(s, "hrs") * WEEKS * num(s, "rate")) / 10000) * 10000));
    setVal(s, "sal", v);
  }
  s.mode = mode;
  draw(s);
  return s;
}

/**
 * Benchmark bar positions: losses squeezed into the left 12% (log), 0% to 25% spread evenly
 * across the middle, 25% to 60% squeezed into the right 12% (log), so extreme figures still
 * land on the bar.
 */
const L0 = 0.12,
  R0 = 0.88,
  K = 50;
export const barPos = (m: number) => {
  if (m < 0) {
    const a = Math.min(-m, 1);
    return 100 * L0 * (1 - Math.log(1 + a * K) / Math.log(1 + K));
  }
  if (m <= 0.25) return 100 * (L0 + ((R0 - L0) * m) / 0.25);
  const a = Math.min(m, 0.6) - 0.25;
  return 100 * (R0 + ((1 - R0) * Math.log(1 + a * K)) / Math.log(1 + 0.35 * K));
};

export type VerdictClass = "" | "loss" | "low" | "ok" | "good";
export const verdict = (m: number | null): [VerdictClass, string] =>
  m === null
    ? ["", ""]
    : m < 0
      ? ["loss", "Losing money"]
      : m < 0.08
        ? ["low", "Below normal for tradies"]
        : m <= 0.12
          ? ["ok", "Normal for tradies"]
          : m < 0.15
            ? ["good", "Nice"]
            : m < 0.18
              ? ["good", "Real Nice"]
              : m < 0.21
                ? ["good", "Killing it"]
                : ["good", "Ultimate"];
