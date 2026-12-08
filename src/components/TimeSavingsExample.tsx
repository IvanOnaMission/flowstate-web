"use client";

import { useState } from "react";

const weeks = 48;

function money(n: number) {
  return new Intl.NumberFormat("en-NZ", { style: "currency", currency: "NZD", maximumFractionDigits: 0 }).format(n);
}

/** A sum the reader fills in. The numbers are assumptions, not a Flow State result. */
export default function TimeSavingsExample() {
  const [staff, setStaff] = useState("10");
  const [hours, setHours] = useState("5");
  const [rate, setRate] = useState("");

  const staffN = Number(staff);
  const hoursN = Number(hours);
  const rateN = Number(rate);
  const ready = staffN > 0 && hoursN > 0 && rateN > 0;
  const total = ready ? staffN * hoursN * rateN * weeks : 0;

  return (
    <form className="mt-6 rounded-2xl border border-hair bg-sky-50 p-5" onSubmit={(e) => e.preventDefault()}>
      <p className="text-sm font-bold text-atlantic">Worked example</p>
      <p className="mt-2 text-[1.0625rem] leading-relaxed text-ink">
        Not a client result. Change the assumptions and the total changes. 5 hours is the example the cost page uses when one task keeps coming back. The hourly cost starts empty, because Flow State has not published one.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <label className="block text-sm font-bold text-ink">
          Admin staff
          <input className="mt-1 w-full rounded-xl border border-hair bg-white px-3 py-3 text-base text-ink" inputMode="decimal" min={0} type="number" value={staff} onChange={(e) => setStaff(e.target.value)} />
        </label>
        <label className="block text-sm font-bold text-ink">
          Hours saved a week, each
          <input className="mt-1 w-full rounded-xl border border-hair bg-white px-3 py-3 text-base text-ink" inputMode="decimal" min={0} type="number" value={hours} onChange={(e) => setHours(e.target.value)} />
        </label>
        <label className="block text-sm font-bold text-ink">
          Hourly cost, NZD
          <input className="mt-1 w-full rounded-xl border border-hair bg-white px-3 py-3 text-base text-ink" inputMode="decimal" min={0} placeholder="Your figure" type="number" value={rate} onChange={(e) => setRate(e.target.value)} />
        </label>
      </div>
      <p className="mt-5 text-[1.0625rem] leading-relaxed text-mute">
        {ready
          ? `${staffN} staff × ${hoursN} hours a week × ${money(rateN)} an hour × ${weeks} weeks`
          : `Staff × hours a week × your hourly cost × ${weeks} weeks`}
      </p>
      <p className="mt-2 text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold tracking-[-0.04em] text-ink">
        {ready ? money(total) : "Add an hourly cost"}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-mute">
        48 weeks leaves out public holidays and leave. The cost page uses 52 weeks for the same kind of sum. Neither figure is time a client got back.
      </p>
    </form>
  );
}
