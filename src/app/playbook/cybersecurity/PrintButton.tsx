"use client";

import styles from "./cyber.module.css";

export default function PrintButton() {
  return (
    <button
      type="button"
      className={`${styles.printBtn} press`}
      onClick={() => window.print()}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.printIcon}>
        <path d="M7 8V3.75h10V8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M6 16.25H4.75A1.75 1.75 0 0 1 3 14.5v-4A1.75 1.75 0 0 1 4.75 8.75h14.5A1.75 1.75 0 0 1 21 10.5v4a1.75 1.75 0 0 1-1.75 1.75H18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M7 13.25h10V20.25H7z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      Print / Save as PDF
    </button>
  );
}
