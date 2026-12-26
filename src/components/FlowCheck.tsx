"use client";

import { useState } from "react";
import { monthlyEffort } from "./flow-estimate";

const tasks = [
  ["Quoting", "Ask who supplies each item before leaving site. Compare callbacks on the next five quotes."],
  ["Enquiries", "Give each new enquiry an owner and a reply time. Check the next five for missed replies."],
  ["Invoicing", "Capture variation approvals before closing a job. Check the next five invoices for missing evidence."],
  ["Staff questions", "Have the team record one recurring question and its approved answer. Count repeat calls over the next week."],
] as const;
const input = "mt-2 block min-h-12 w-full rounded-xl border border-hair bg-white px-3 text-base text-ink";

export default function FlowCheck() {
  const [task, select] = useState(0);
  const [jobs, setJobs] = useState("");
  const [minutes, setMinutes] = useState("");
  const time = monthlyEffort(jobs, minutes);
  return (
    <section id="flow-check" aria-labelledby="check-title" className="mt-12 scroll-mt-24 rounded-2xl bg-night p-6 text-white sm:p-9">
      <h3 id="check-title" className="text-2xl font-bold text-white">How much time goes into chasing details?</h3>
      <p className="mt-3 text-white/85">Count only the time someone spends doing the work. Leave out waiting overnight.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">Where does work get stuck?
          <select className={input} value={task} onChange={e => select(Number(e.target.value))}>
            {tasks.map(([name], i) => <option key={name} value={i}>{name}</option>)}
          </select>
        </label>
        <label>Affected jobs per month
          <input className={input} inputMode="numeric" maxLength={6} placeholder="e.g. 12" value={jobs} onChange={e => setJobs(e.target.value)} />
        </label>
        <label>Minutes chasing per job
          <input className={input} inputMode="numeric" maxLength={5} placeholder="e.g. 15" value={minutes} onChange={e => setMinutes(e.target.value)} />
        </label>
      </div>
      <div aria-live="polite" className="mt-6 border-t border-white/25 pt-5">
        <p className="text-xl font-bold text-sky">{time ? time.hours + " hr " + time.minutes + " min per month spent chasing" : "Enter two whole numbers to estimate time spent."}</p>
        <p className="mt-2 text-white/85">This estimates current effort. Actual savings depend on what changes.</p>
        <p className="mt-4 text-white"><strong>First test for {tasks[task][0].toLowerCase()}.</strong> {tasks[task][1]}</p>
      </div>
      <button type="button" className="mt-4 min-h-11 font-semibold text-sky underline underline-offset-4" onClick={() => {select(0); setJobs(""); setMinutes("");}}>Clear my answers</button>
    </section>
  );
}
