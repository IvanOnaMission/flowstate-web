"use client";

import { useRef, useState } from "react";
import { questions } from "./content";
import styles from "./cyber.module.css";

function noteFor(gaps: number, total: number) {
  const done = total - gaps;
  if (gaps === 0) {
    return "No gaps on these seven. All of them are in place. The next level up is the step after the basics.";
  }
  const gapWord = gaps === 1 ? "1 gap" : `${gaps} gaps`;
  if (done === 0) {
    return `${gapWord}. Nothing ticked yet. Tick each one that is already true.`;
  }
  return `${gapWord}. ${done} of ${total} already in place.`;
}

export default function SelfCheck() {
  const listRef = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState<boolean[]>(() => questions.map(() => false));
  const done = on.filter(Boolean).length;
  const gaps = questions.length - done;
  const note = noteFor(gaps, questions.length);

  function sync(index: number, checked: boolean) {
    setOn((prev) => prev.map((value, i) => (i === index ? checked : value)));
  }

  function clear() {
    listRef.current?.querySelectorAll("input").forEach((input) => {
      input.checked = false;
    });
    setOn(questions.map(() => false));
  }

  return (
    <div className={styles.checkLayout}>
      <p className={styles.noJsNote}>
        Tick what is already true, then count the blanks. That number is how many gaps you have.
        The running total on screen needs JavaScript.
      </p>
      <ol ref={listRef} className={`${styles.sheet} ${styles.card}`}>
        {questions.map((question, index) => (
          <li key={question}>
            <label className={styles.row} data-on={on[index] ? "true" : "false"}>
              <span className={styles.idx} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <input
                type="checkbox"
                defaultChecked={false}
                onChange={(event) => sync(index, event.target.checked)}
              />
              <span className={styles.question}>{question}</span>
            </label>
          </li>
        ))}
      </ol>

      <div className={`${styles.scoreCard} ${styles.card}`}>
        <p className={styles.scoreNum} aria-hidden="true">
          {gaps}
        </p>
        <div className={styles.scoreCopy}>
          <p className={styles.scoreLabel} aria-hidden="true">
            {gaps === 1 ? "Gap" : "Gaps"}
          </p>
          <p className={styles.scoreNote} aria-live="polite" aria-atomic="true">
            {note}
          </p>
        </div>
        <div className={styles.segments} aria-hidden="true">
          {on.map((ticked, index) => (
            <span key={questions[index]} className={styles.segment} data-on={ticked ? "true" : "false"} />
          ))}
        </div>
        <button type="button" className={`${styles.clear} press`} onClick={clear} disabled={done === 0}>
          Clear ticks
        </button>
      </div>
    </div>
  );
}
