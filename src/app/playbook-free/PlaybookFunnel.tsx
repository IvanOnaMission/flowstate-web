"use client";

/*
 * /playbook-free/ : one page, three steps, no navigation between them.
 * 1. Name, email, mobile. That submission ("playbook-free") is the lead: Meta Lead
 *    fires on it, and netlify/functions/submission-created.mjs sends it to Kit, the CRM
 *    and the held Telegram alert. Same path as /live/ and /essentials/.
 * 2. Eight one-tap questions. The look is the Duolingo-style quiz from /live/ and /pack/
 *    (quiz.module.css, duo.module.css, MorphSubmit, SoundButton, useQuizSound). Those
 *    pages keep the quiz inside their own components, so this page reuses the pieces
 *    rather than editing them. Answers post as "playbook-free-answers", matched on email.
 * 3. The VSL. play() is called inside the last answer's click, so it can start with sound.
 * Email and phone never reach the pixel or browser storage. The name and quiz answers
 * are kept in sessionStorage on this device so /plan/yours/ can open straight away.
 * The emailed plan has its own address, made on the server with a secret: this page
 * can't know it, so nobody can open a lead's plan by knowing their email.
 *
 * The workbook email is started in Kit by the KIT_TAG_WORKBOOK_LEAD tag.
 */
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import styles from "../essentials/quiz.module.css";
import live from "../live/live.module.css";
import duo from "../essentials/duo.module.css";
import { useQuizSound } from "../essentials/duo";
import SoundButton from "../essentials/SoundButton";
import MorphSubmit from "../essentials/MorphSubmit";
import { questions } from "./questions";
import { fitLabel, hidesVsl, isMetaQualified, isQualified } from "./qualify";
import { ANSWERS_FORM, CALENDLY, CAMPAIGN, COURSE_PATH, FORM_NAME, OFFER, VIDEO, VIDEO_POSTER, WORKBOOK_PDF } from "./playbook";
import { DEVICE_SLUG, buildView, planPath, planStorageKey } from "../../../public/assets/plan/model.js";
import page from "./playbook.module.css";

type Screen = "signup" | "vsl" | `q${number}`;
type Details = { name: string; email: string; phone: string };
type Errors = Partial<Record<keyof Details, string>>;
type MetaClick = { fbclid?: string; fbc?: string; fbp?: string };

const TRACKED = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const EMPTY: Details = { name: "", email: "", phone: "" };
/** How long the button's confirmation stays before the questions (D64). */
const HOLD = 900;
/** Same voice as CHEERS in duo.ts, counted for these 8 questions (that list is sized for 7). */
const CHEERS = ["", "Nice one!", "Good stuff!", "Halfway there!", "Keep going!", "Nearly there!", "Almost there!", "Last one!"];

const production = () => ["flowstate.net.nz", "www.flowstate.net.nz"].includes(location.hostname);

function fbq(...args: unknown[]) {
  const f = (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq;
  if (typeof f === "function") f(...args);
}

function metaClick(): MetaClick {
  const f = (window as unknown as { flowstateMetaClick?: () => MetaClick }).flowstateMetaClick;
  if (typeof f !== "function") return {};
  try {
    return f() || {};
  } catch {
    return {};
  }
}

/** UTMs from the ad URL, with the campaign pinned to this page. */
function tracking() {
  const params = new URLSearchParams(location.search);
  const out: Record<string, string> = { utm_source: "flowstate", utm_medium: "playbook" };
  for (const key of TRACKED) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 200);
  }
  out.utm_campaign = CAMPAIGN;
  const content = out.utm_content || "";
  const adId = params.get("ad_id") || (/^\d{8,30}$/.test(content) ? content : "");
  if (adId) out.ad_id = adId.slice(0, 200);
  return out;
}

function validate(v: Details): Errors {
  const digits = v.phone.replace(/\D/g, "");
  const phoneOk = /^\+?[\d\s().-]+$/.test(v.phone) && digits.length >= 7 && digits.length <= 15;
  return {
    name: v.name ? "" : "Add your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email) ? "" : "Check your email address, it looks incomplete.",
    phone: phoneOk ? "" : "Add your mobile, including the 02 prefix.",
  };
}

/** Ivan's 30-minute call, prefilled. Calendly reads name, email, and a1 for the phone. */
function bookingLink(d: Details) {
  const url = new URL(CALENDLY);
  if (typeof window !== "undefined") {
    const t = tracking();
    for (const key of TRACKED) if (t[key]) url.searchParams.set(key, t[key]);
  }
  url.searchParams.set("utm_source", url.searchParams.get("utm_source") || "flowstate");
  url.searchParams.set("utm_medium", "direct-booking");
  url.searchParams.set("utm_campaign", CAMPAIGN);
  if (d.name) {
    const [first, ...rest] = d.name.split(/\s+/);
    url.searchParams.set("name", d.name);
    url.searchParams.set("first_name", first);
    if (rest.length) url.searchParams.set("last_name", rest.join(" "));
  }
  if (d.email) url.searchParams.set("email", d.email);
  const digits = d.phone.replace(/\D/g, "");
  const phone = d.phone.trim().startsWith("+") ? `+${digits}` : digits.startsWith("0") ? `+64${digits.slice(1)}` : digits.startsWith("64") ? `+${digits}` : "";
  if (phone) url.searchParams.set("a1", phone);
  return url.toString();
}

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PlaybookFunnel() {
  const [screen, setScreen] = useState<Screen>("signup");
  const [fromLeft, setFromLeft] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [justChose, setJustChose] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [doneText, setDoneText] = useState<string | null>(null);
  const [needsSound, setNeedsSound] = useState(false);
  const [planHref, setPlanHref] = useState("");

  const { soundOn: quizSound, toggle: toggleQuizSound, ding } = useQuizSound();
  const vsl = useRef<HTMLVideoElement>(null);
  const vslBlock = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const sent = useRef(false);
  const answersSent = useRef(false);
  const qualifiedEventId = useRef("");
  const answersRef = useRef<Record<string, string>>({});
  const detailsRef = useRef<Details>(EMPTY);
  const navigated = useRef(false);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Prefill from the ad or a Kit link, e.g. /playbook-free/?name=Jane%20Smith&email=jane@x.co.nz&phone=0211234567
  useEffect(() => {
    const p = new URLSearchParams(location.search);
    const get = (...keys: string[]) => keys.map((k) => p.get(k)?.trim() || "").find(Boolean)?.slice(0, 200) || "";
    const joined = [get("first_name"), get("last_name")].filter(Boolean).join(" ");
    const from = { name: get("name", "full_name") || joined, email: get("email"), phone: get("phone", "mobile") };
    if (!from.name && !from.email && !from.phone) return;
    queueMicrotask(() =>
      setDetails((d) => ({ name: d.name || from.name, email: d.email || from.email, phone: d.phone || from.phone })),
    );
  }, []);

  // Buffer the video once they're in, so the last tap can start it. Not before: it's a large file.
  useEffect(() => {
    if (screen === "signup") return;
    const v = vsl.current;
    if (!v || v.dataset.warm === "1") return;
    v.dataset.warm = "1";
    v.preload = "auto";
    try {
      v.load();
    } catch {
      /* A failed preload still leaves play() for the last tap. */
    }
  }, [screen]);

  const go = useCallback((next: Screen, back = false) => {
    const swap = () => {
      busy.current = false;
      navigated.current = true;
      setFromLeft(back);
      setLeaving(false);
      setJustChose(null);
      setDoneText(null);
      setScreen(next);
      root.current?.scrollIntoView({ block: "start" });
    };
    if (reduce.current) swap();
    else {
      setLeaving(true);
      window.setTimeout(swap, 170);
    }
  }, []);

  const sendAnswers = useCallback((beacon = false) => {
    const given = answersRef.current;
    if (answersSent.current || !sent.current || !Object.keys(given).length) return;
    answersSent.current = true;
    if (!production()) return;
    const d = detailsRef.current;
    const complete = questions.every((q) => given[q.field]);
    const click = metaClick();
    const body = new URLSearchParams({
      "form-name": ANSWERS_FORM,
      "bot-field": "",
      ...d,
      ...given,
      fit: fitLabel(given, complete),
      fbclid: click.fbclid || "",
      fbc: click.fbc || "",
      fbp: click.fbp || "",
      qualified_event_id: qualifiedEventId.current,
    });
    if (beacon && navigator.sendBeacon) {
      navigator.sendBeacon(location.pathname, body);
      return;
    }
    fetch(location.pathname, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
      keepalive: true,
    }).catch(() => {
      answersSent.current = false;
    });
  }, []);

  useEffect(() => {
    const leave = () => sendAnswers(true);
    window.addEventListener("pagehide", leave);
    return () => window.removeEventListener("pagehide", leave);
  }, [sendAnswers]);

  const confirmThen = useCallback(
    (text: string, next: Screen) => {
      setDoneText(text);
      window.setTimeout(() => go(next), HOLD);
    },
    [go],
  );

  /**
   * Must run inside the last answer's click, before any await, so the browser
   * treats it as the user's gesture and allows sound. If that play() rejects,
   * start muted and show the tap overlay.
   */
  const startVideo = useCallback(() => {
    const v = vsl.current;
    if (!v) {
      setNeedsSound(true);
      return;
    }
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("webkit-playsinline", "");
    v.muted = false;
    const attempt = v.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        v.muted = true;
        const again = v.play();
        if (again && typeof again.catch === "function") again.catch(() => {});
        setNeedsSound(true);
      });
    }
  }, []);

  const storePlan = useCallback((given: Record<string, string>, d: Details) => {
    try {
      const input = {
        slug: DEVICE_SLUG,
        name: d.name,
        trade: given.trade || "",
        timeSink: given.time_sink || "",
        adminStaff: given.admin_staff || "",
        growth: given.growth || "",
        role: given.role || "",
      };
      if (!buildView(input)) return;
      sessionStorage.setItem(planStorageKey(DEVICE_SLUG), JSON.stringify(input));
      setPlanHref(planPath(DEVICE_SLUG));
    } catch {
      /* The email link is saved when the form reaches Netlify. */
    }
  }, []);

  function enableSound() {
    const v = vsl.current;
    if (!v) return;
    v.muted = false;
    const attempt = v.play();
    if (attempt && typeof attempt.then === "function") {
      attempt.then(() => setNeedsSound(false)).catch(() => setNeedsSound(true));
    } else {
      setNeedsSound(false);
    }
  }

  useEffect(() => {
    if (!navigated.current) return;
    heading.current?.focus({ preventScroll: true });
  }, [screen]);

  const choose = useCallback(
    (i: number, label: string) => {
      if (busy.current) return;
      busy.current = true;
      const q = questions[i];
      const next = { ...answersRef.current, [q.field]: label };
      answersRef.current = next;
      setAnswers(next);
      setJustChose(q.field);
      try {
        navigator.vibrate?.(10);
      } catch {
        /* Not every phone allows it. */
      }
      ding();
      fbq("trackCustom", "PlaybookQuizAnswer", { content_name: OFFER, question: q.field });
      const last = i + 1 >= questions.length;
      if (last) {
        // In this click, before the screen swap: the tap is the user gesture.
        // Drop inert first so the off-screen player can start with sound.
        // Under $5,000 is playbook only, so the video stays parked and silent.
        vslBlock.current?.removeAttribute("inert");
        if (!hidesVsl(next.invest)) startVideo();
        // Owner with 3+ admin staff, once the quiz is complete. The id is posted
        // with the answers so the Conversions API can send the same QualifiedLead.
        if (isMetaQualified(next) && !qualifiedEventId.current) {
          const id = typeof window.crypto?.randomUUID === "function" ? window.crypto.randomUUID() : String(Date.now());
          qualifiedEventId.current = `qualified-${id}`;
          fbq("trackCustom", "QualifiedLead", { content_name: OFFER }, { eventID: qualifiedEventId.current });
        }
        sendAnswers();
        storePlan(next, detailsRef.current);
        busy.current = false;
        navigated.current = true;
        setFromLeft(false);
        setLeaving(false);
        setJustChose(null);
        setScreen("vsl");
        root.current?.scrollIntoView({ block: "start" });
        return;
      }
      window.setTimeout(() => go(`q${i + 1}` as Screen), reduce.current ? 150 : 440);
    },
    [ding, go, sendAnswers, startVideo, storePlan],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!screen.startsWith("q")) return;
      const i = Number(screen.slice(1));
      const option = questions[i]?.options[Number.parseInt(e.key, 10) - 1];
      if (option) {
        e.preventDefault();
        choose(i, option.label);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, choose]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending || doneText) return;
    const v: Details = { name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim() };
    const errs = validate(v);
    setErrors(errs);
    setDetails(v);
    detailsRef.current = v;
    const firstBad = (Object.keys(errs) as (keyof Details)[]).find((k) => errs[k]);
    if (firstBad) {
      document.getElementById(`playbook-${firstBad}`)?.focus();
      return;
    }
    if (sent.current) return go("q0");
    if (!production()) {
      sent.current = true;
      return confirmThen("Preview only. Your details haven't been sent.", "q0");
    }

    setSending(true);
    setStatus("");
    const click = metaClick();
    const body = new URLSearchParams({
      "form-name": FORM_NAME,
      "bot-field": "",
      ...v,
      ...tracking(),
      landing_path: location.pathname,
      fbclid: click.fbclid || "",
      fbc: click.fbc || "",
      fbp: click.fbp || "",
    });
    try {
      const res = await fetch(location.pathname, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      sent.current = true;
      const id = typeof window.crypto?.randomUUID === "function" ? crypto.randomUUID() : String(Date.now());
      fbq("track", "Lead", { content_name: OFFER }, { eventID: `lead-${id}` });
      confirmThen("Saved. Eight quick questions next.", "q0");
    } catch {
      setStatus(`That didn't go through. Try again, or text Ivan on ${site.phone}.`);
    } finally {
      setSending(false);
    }
  }

  function renderScreen() {
    if (screen === "signup") {
      const field = (key: keyof Details, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
        <div className={`${styles.field} ${errors[key] ? styles.bad : ""}`}>
          <label htmlFor={`playbook-${key}`}>{label}</label>
          <input
            id={`playbook-${key}`}
            name={key}
            value={details[key]}
            onChange={(ev) => setDetails((d) => ({ ...d, [key]: ev.target.value }))}
            aria-invalid={errors[key] ? true : undefined}
            aria-describedby={errors[key] ? `playbook-${key}-error` : undefined}
            {...props}
          />
          {errors[key] ? <p className={styles.err} id={`playbook-${key}-error`}>{errors[key]}</p> : null}
        </div>
      );
      return (
        <div className={page.landing}>
          <div className={page.hero}>
          <p className={page.eyebrow}>Free eight-step playbook</p>
          <h1 ref={heading} tabIndex={-1} className={live.title}>Electricians, stop using AI like an advisor.</h1>
          <picture className={page.preview}>
            <source srcSet="/playbook/workbook-preview.webp" type="image/webp" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/playbook/workbook-preview.png"
              alt="Cover of the free eight-step AI playbook"
              width={1200}
              height={1484}
              loading="eager"
              decoding="async"
            />
          </picture>
          <p className={live.sub}>
            For electrical business owners. It takes you from setting up the foundation to building real automations, with a video at each stage. Answer a few questions and it lands in your inbox.
          </p>
          <form onSubmit={submit} noValidate className={live.form}>
            <h2 className={live.formTitle}>Get the playbook</h2>
            <div className={styles.fields}>
              {field("name", "Your name", { autoComplete: "name", maxLength: 120 })}
              {field("email", "Email", { type: "email", inputMode: "email", autoComplete: "email", maxLength: 200, placeholder: "you@yourbusiness.co.nz" })}
              {field("phone", "Mobile", { type: "tel", inputMode: "tel", autoComplete: "tel", maxLength: 40, placeholder: "021 123 4567" })}
            </div>
            <MorphSubmit
              state={doneText ? "done" : sending ? "sending" : "idle"}
              label="Send it to my inbox"
              sendingLabel="Sending…"
              done={doneText}
              wide
              buttonClass={duo.chunky}
              doneClass={duo.done}
            />
            <p className={styles.status} role="status">{status}</p>
            <p className={styles.small}>
              We&apos;ll email the playbook to this address. <a href="/quoting-privacy/">Privacy notice</a>.
            </p>
          </form>
          </div>
          <div className={live.faq}>
            <h2 className={live.faqTitle}>Questions</h2>
            <details>
              <summary>Is the playbook free?</summary>
              <p>Yes. So is the discovery call, when it&apos;s the right next step.</p>
            </details>
            <details>
              <summary>Who is it for?</summary>
              <p>Electrical business owners. You don&apos;t need to be technical.</p>
            </details>
          </div>
        </div>
      );
    }

    if (screen.startsWith("q")) {
      const i = Number(screen.slice(1));
      const q = questions[i];
      const chosen = answers[q.field];
      const numbers = q.layout === "numbers";
      return (
        <>
          <div className={live.qTop}>
            {i > 0 ? (
              <button type="button" className={styles.back} onClick={() => !busy.current && go(`q${i - 1}` as Screen, true)}>
                <span aria-hidden="true">←</span> Back
              </button>
            ) : (
              <span className={`${styles.back} ${styles.spacer}`} aria-hidden="true">←</span>
            )}
          </div>
          {i === 0 ? <p className={page.intro}>Got it. Eight quick questions, so Ivan can see your admin. Then the video.</p> : null}
          {CHEERS[i] ? <p className={duo.cheer}>{CHEERS[i]}</p> : null}
          <h2 ref={heading} tabIndex={-1}>{q.question}</h2>
          {q.note ? <p className={styles.lede}>{q.note}</p> : null}
          <div className={`${styles.opts} ${numbers ? page.numbers : ""} ${justChose === q.field ? styles.locked : ""}`} role="group" aria-label={q.question}>
            {q.options.map((o, j) => {
              const on = chosen === o.label;
              const cls = [styles.opt, duo.opt, on ? `${styles.chosen} ${duo.chosen}` : "", on && justChose !== q.field ? styles.instant : ""].join(" ");
              return (
                <button
                  key={o.label}
                  type="button"
                  className={cls}
                  style={{ "--i": j } as React.CSSProperties}
                  aria-pressed={on}
                  onClick={() => choose(i, o.label)}
                >
                  {numbers ? null : <span className={`${styles.key} ${duo.key}`} aria-hidden="true">{j + 1}</span>}
                  <span className={`${styles.label} ${duo.label}`}>{o.label}</span>
                  {numbers ? null : <span className={`${styles.tick} ${duo.tick}`}><Check /></span>}
                </button>
              );
            })}
          </div>
        </>
      );
    }

    return null;
  }

  const asking = screen.startsWith("q");
  const qi = asking ? Number(screen.slice(1)) : 0;
  const answered = asking ? qi + (justChose ? 1 : 0) : 0;
  const left = questions.length - answered;
  const countText = asking ? (left === 1 ? "1 question left" : `${left} questions left`) : "";
  const onThanks = screen === "vsl";
  const pct = onThanks ? 100 : asking ? Math.max(3, (answered / questions.length) * 100) : 0;
  const qualified = isQualified(answers);
  const showVsl = !hidesVsl(answers.invest);
  const screenClass = [styles.screen, fromLeft ? styles.fromLeft : "", leaving ? styles.leaving : ""].join(" ");

  return (
    <section ref={root} className={`${styles.quiz} ${live.page} ${page.funnel} ${duo.duo}`} aria-label="Free eight-step AI playbook for electrical business owners">
      <div className={`${styles.inner} ${live.inner} ${screen === "signup" ? `${live.wide} ${page.signup}` : ""}`}>
        <header className={styles.top}>
          <div className={styles.topRow}>
            <Link href="/" className={live.logo} aria-label="Flow State home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/live/flowstate-logo-light.svg" alt="Flow State" width={96} height={40} />
            </Link>
            <span className={duo.topRight}>
              <span className={styles.count} aria-live="polite">{countText}</span>
              {asking ? <SoundButton on={quizSound} onToggle={toggleQuizSound} /> : null}
            </span>
          </div>
          <div className={`${styles.bar} ${duo.bar} ${asking || onThanks ? "" : styles.barHide}`} aria-hidden="true">
            <i className={`${styles.fill} ${duo.fill} ${onThanks ? page.full : ""}`} style={{ width: `${pct}%` }} />
          </div>
        </header>
        <div className={`${styles.stage} ${duo.stage}`}>
          {screen !== "vsl" ? (
            <div key={screen} className={screenClass}>
              {renderScreen()}
            </div>
          ) : null}
          <div
            ref={vslBlock}
            className={screen === "vsl" ? page.vsl : page.parked}
            aria-hidden={screen !== "vsl"}
            inert={screen !== "vsl"}
            data-fit={qualified ? "qualified" : "nurture"}
            data-vsl={showVsl ? "shown" : "hidden"}
          >
            {showVsl ? (
              <p className={page.sentNote}>The playbook is on its way to your inbox.</p>
            ) : (
              <h2 ref={screen === "vsl" ? heading : undefined} tabIndex={-1} className={page.sentNote}>
                The playbook is on its way to your inbox.
              </h2>
            )}
            {planHref ? (
              <a className={page.planCard} href={planHref}>
                <strong>Your plan is ready</strong>
                <span>Where I&apos;d focus your time, from the answers you just gave.</span>
              </a>
            ) : null}
            <Link className={page.course} href={COURSE_PATH}>Start the playbook</Link>
            <a className={page.download} href={WORKBOOK_PDF} download>Download the playbook (PDF)</a>
            {showVsl ? (
              <>
                <h2 ref={screen === "vsl" ? heading : undefined} tabIndex={-1}>Before you go, watch this.</h2>
                <div className={page.frame}>
                  <video
                    ref={vsl}
                    className="vsl"
                    aria-label="Walkthrough of the Building Your Best Employee Playbook"
                    data-name="Best Employee Playbook"
                    data-marks="25,50,75,100"
                    data-progress="sound-on"
                    src={VIDEO}
                    poster={VIDEO_POSTER}
                    playsInline
                    preload="metadata"
                    controls={screen === "vsl"}
                  />
                  {screen === "vsl" && needsSound ? (
                    <button type="button" className={page.tap} onClick={enableSound}>
                      <span>Tap for sound</span>
                    </button>
                  ) : null}
                </div>
              </>
            ) : null}
            {qualified ? (
              <a
                className={page.book}
                href={bookingLink(details)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => fbq("trackCustom", "PlaybookBookAudit", { content_name: OFFER })}
              >
                Book your free discovery call
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
