"use client";

import { type CSSProperties, useState } from "react";
import {
  automate,
  barPos,
  commit,
  type Id,
  load,
  pct,
  setMode,
  setPayOut,
  slide,
  typeText,
  verdict,
} from "./calc";
import CallButton from "@/components/CallButton";
import s from "./calculator.module.css";

/** Net profit as a share of revenue on the squeezed bar; two pins once hours come off. */
function Bench({ today, after }: { today: number | null; after?: number | null }) {
  const two = after !== undefined;
  const [cls, txt] = verdict(two ? after : today);
  const seg = (c: string, a: number, b: number) => (
    <i className={c} style={{ left: `${barPos(a)}%`, width: `calc(${barPos(b) - barPos(a)}% - 2px)` }} />
  );
  const pin = (m: number | null, label: string, ghost: boolean) =>
    m === null ? null : (
      <span
        className={`${s.pin}${ghost ? ` ${s.ghost}` : ""}${barPos(m) > 70 ? ` ${s.flip}` : ""}`}
        style={{ left: `${barPos(m)}%` }}
      >
        <em>
          {label} {pct(m)}
        </em>
      </span>
    );
  const mid = (a: number, b: number) => (barPos(a) + barPos(b)) / 2;
  return (
    <div className={s.bench}>
      <div className={s.head}>
        <span>Net profit as a share of revenue</span>
        {txt ? <span className={`${s.verdict} ${s[cls]}`}>{txt}</span> : null}
      </div>
      <div className={`${s.track}${two ? ` ${s.two}` : ""}`} aria-hidden="true">
        {seg(s.sLoss, -1, 0)}
        {seg(s.sLow, 0, 0.08)}
        {seg(s.sOk, 0.08, 0.12)}
        <i className={s.sGood} style={{ left: `${barPos(0.12)}%`, right: 0 }} />
        {two ? (
          <>
            {pin(today, "Today", true)}
            {pin(after, "After", false)}
          </>
        ) : (
          pin(today, "You", false)
        )}
      </div>
      <div className={s.scale} aria-hidden="true">
        <span style={{ left: 0, transform: "none" }}>Loss</span>
        <span style={{ left: `${mid(0, 0.08)}%` }}>Under 8%</span>
        <span className={s.ok} style={{ left: `${mid(0.08, 0.12)}%` }}>
          8 to 12%
        </span>
        {/* Just right of the 12% line, as in the draft; on narrow screens it moves to the middle of the
            gold band so it cannot run into "8 to 12%" (see .plus in the CSS). */}
        <span
          className={s.plus}
          style={{ "--at": `${barPos(0.12) + 1}%`, "--mid": `${mid(0.12, 0.25)}%` } as CSSProperties}
        >
          12%+
        </span>
      </div>
      <div className={s.key}>
        <span>
          <i className={s.swBlue} />
          Blue band: 8 to 12% is a decent net profit margin for a well-run trades business
        </span>
        <span>
          <i className={s.swGold} />
          Over 12% is ideal
        </span>
      </div>
    </div>
  );
}

/**
 * The Hours Back Sale Calculator. Everything it shows comes from calc.ts; this file only lays
 * it out and passes each slider drag, keystroke and button press to the matching function.
 */
export default function HoursBackCalculator() {
  const [st, setSt] = useState(load);
  const o = st.out;

  /** A labelled box plus its slider, as in the draft. */
  const renderField = ({
    id,
    label,
    small,
    unit = "$",
    text = true,
    min,
    max,
    step,
    sliderLabel,
    boxLabel,
  }: {
    id: Id;
    label: string;
    small?: string;
    unit?: "$" | "h";
    text?: boolean;
    min: number;
    max: number;
    step: number;
    sliderLabel: string;
    boxLabel: string;
  }) => (
    <>
      <div className={s.top}>
        <label htmlFor={id} className={s.lbl}>
          {label}
          {small ? <small>{small}</small> : null}
        </label>
        <span className={s.money}>
          {unit === "$" ? "$" : null}
          <input
            className={s.amt}
            id={`${id}n`}
            aria-label={boxLabel}
            autoComplete="off"
            {...(text
              ? { type: "text", inputMode: "decimal" as const }
              : { type: "number", min: id === "rate" ? 30 : 0, max: id === "hrs" ? 100 : undefined, step: id === "rate" ? 5 : 1 })}
            value={st.txt[id]}
            onChange={(e) => setSt((p) => typeText(p, id, e.target.value))}
            onBlur={() => setSt((p) => commit(p, id))}
          />
          {unit === "h" ? " h" : null}
        </span>
      </div>
      <input
        className={s.range}
        type="range"
        id={id}
        min={min}
        max={max}
        step={step}
        aria-label={sliderLabel}
        value={st.pos[id]}
        onChange={(e) => setSt((p) => slide(p, id, +e.target.value))}
      />
    </>
  );

  return (
    <>
      <section className={s.card} aria-labelledby="h-now">
        <h2 id="h-now" className={s.h2}>
          Your business today
        </h2>

        <div className={s.field}>
          {renderField({
            id: "rev",
            label: "Revenue a year",
            min: 0,
            max: 1000,
            step: 1,
            sliderLabel: "Revenue a year, $100K to $100M",
            boxLabel: "Revenue a year, dollars",
          })}
        </div>

        <div className={s.field}>
          {renderField({
            id: "np",
            label: "Net profit a year",
            small: "All remaining profit AFTER expenses",
            min: 0,
            max: 1000,
            step: 1,
            sliderLabel: "Net profit a year, up to half of revenue",
            boxLabel: "Net profit a year, dollars",
          })}
        </div>

        <div className={s.field}>
          <span className={s.lbl} id="payq">
            Has your own pay already come out of that net profit figure?
          </span>
          <div className={s.seg} role="group" aria-labelledby="payq">
            <button type="button" aria-pressed={st.payOut} onClick={() => setSt((p) => setPayOut(p, true))}>
              Yes
            </button>
            <button type="button" aria-pressed={!st.payOut} onClick={() => setSt((p) => setPayOut(p, false))}>
              No
            </button>
          </div>
          <div className={`${s.field} ${s.sub}`} hidden={!st.payOut}>
            {renderField({
              id: "pay",
              label: "How much do you pay yourself a year?",
              small: "We add this back, then cost your time properly below.",
              min: 0,
              max: 400000,
              step: 5000,
              sliderLabel: "Your pay a year",
              boxLabel: "Your pay a year, dollars",
            })}
          </div>
        </div>

        <div className={s.field}>
          {renderField({
            id: "hrs",
            label: "Hours a week you work in the business",
            unit: "h",
            text: false,
            min: 0,
            max: 80,
            step: 1,
            sliderLabel: "Hours a week you work in the business",
            boxLabel: "Hours a week",
          })}
        </div>

        <div className={s.field}>
          <span className={s.lbl} id="costq">
            What it would cost to pay someone else to do your job<small>Wage plus KiwiSaver, leave and the rest.</small>
          </span>
          <div className={s.seg} role="group" aria-labelledby="costq">
            <button type="button" aria-pressed={st.mode === "hour"} onClick={() => setSt((p) => setMode(p, "hour"))}>
              Per hour
            </button>
            <button type="button" aria-pressed={st.mode === "sal"} onClick={() => setSt((p) => setMode(p, "sal"))}>
              Salary
            </button>
          </div>
          <div className={`${s.field} ${s.boxed}`} hidden={st.mode !== "hour"}>
            {renderField({
              id: "rate",
              label: "Cost per hour",
              text: false,
              min: 30,
              max: 200,
              step: 5,
              sliderLabel: "Cost per hour",
              boxLabel: "Cost per hour, dollars",
            })}
          </div>
          <div className={`${s.field} ${s.boxed}`} hidden={st.mode !== "sal"}>
            {renderField({
              id: "sal",
              label: "Salary a year for your hours",
              min: 40000,
              max: 400000,
              step: 10000,
              sliderLabel: "Salary a year for your hours",
              boxLabel: "Salary a year, dollars",
            })}
          </div>
        </div>

        <dl className={s.calc} aria-label="How your true net profit is worked out">
          <dt>Profit before you pay yourself</dt>
          <dd>{o.p0}</dd>
          <dt>{o.costLabel}</dt>
          <dd>{o.cost}</dd>
          <dt className={s.tot}>Your true net profit</dt>
          <dd className={s.tot}>{o.tnp}</dd>
        </dl>

        <Bench today={o.m} />

        <div className={s.pair}>
          <div className={s.figure}>
            <span>True net profit</span>
            <b>{o.tnp}</b>
          </div>
          <div className={s.figure}>
            <span>What it&apos;s worth now</span>
            <b>{o.now}</b>
            <span>{o.multNow}</span>
          </div>
        </div>
        <p className={s.warn} hidden={!o.lossNow}>
          Once your time is paid for, the business makes a loss. Right now a buyer would be buying a job, not a business.
        </p>
      </section>

      <div className={s.line}>What if we could automate your hours?</div>

      <section className={s.card} aria-labelledby="h-auto">
        <h2 id="h-auto" className={s.h2}>
          Take hours off you
        </h2>
        <div className={s.field}>
          <div className={s.top}>
            <label htmlFor="aut" className={s.lbl}>
              Hours a week we automate
            </label>
            <span className={s.money}>{o.autLabel}</span>
          </div>
          <input
            className={s.range}
            type="range"
            id="aut"
            min={0}
            max={st.autMax}
            step={1}
            aria-label="Hours a week we automate"
            value={st.aut}
            onChange={(e) => setSt((p) => automate(p, parseFloat(e.target.value) || 0))}
          />
          <small className={s.hint}>
            Invoicing, quoting, scheduling, chasing, customer replies: the admin that keeps you at the desk.
          </small>
        </div>

        <Bench today={o.m} after={o.mA} />

        <div className={s.pair}>
          <div className={s.figure}>
            <span>New true net profit</span>
            <b>{o.tnpA}</b>
          </div>
          <div className={s.figure}>
            <span>Extra profit a year</span>
            <b>{o.extra}</b>
          </div>
        </div>
      </section>

      <section className={s.big} aria-live="polite" aria-labelledby="h-big">
        <span className={s.k} id="h-big">
          What it&apos;s actually worth to you at sale
        </span>
        <b>{o.after}</b>
        <span className={s.gain}>{o.gain}</span>
        <p>{o.perHour}</p>
      </section>

      {/* Jordan, 13 Dec 2026: the call goes straight under the result. Same destination as every
          other call button on the site (site.booking). */}
      <CallButton tone="gold" className="self-start">
        Book a free 30-minute call
      </CallButton>

      <button className={s.reset} type="button" onClick={() => setSt(load())}>
        Reset to the example figures
      </button>
    </>
  );
}
