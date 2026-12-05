"use client";

import { useMemo, useState } from "react";
import { isAlreadyRunning, useCases, type Audience, type Priority, type UseCase } from "@/lib/use-cases";

const priorityLabel: Record<Priority, string> = {
  high: "Do first",
  medium: "Medium",
  low: "Lower",
};

const priorityClass: Record<Priority, string> = {
  high: "bg-red-50 text-red-800",
  medium: "bg-amber-50 text-amber-950",
  low: "bg-emerald-50 text-emerald-900",
};

function Card({ item }: { item: UseCase }) {
  return (
    <article className="rounded-2xl border border-hair bg-white p-[clamp(1.15rem,2vw,1.5rem)]">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${priorityClass[item.priority]}`}>
          {priorityLabel[item.priority]}
        </span>
        {item.audience === "electrical" ? (
          <span className="rounded-full bg-sky-50 px-2.5 py-1 text-xs font-bold text-ink">Electrical</span>
        ) : null}
        {isAlreadyRunning(item.title) ? (
          <span className="rounded-full border border-hair bg-white px-2.5 py-1 text-xs font-bold text-ink">Already running</span>
        ) : null}
      </div>
      <h2 className="mt-3 text-lg font-bold leading-snug text-ink">{item.title}</h2>
      <p className="mt-3 text-[1.02rem] leading-relaxed text-mute">{item.does}</p>
      <p className="mt-3 text-[1.02rem] leading-relaxed text-mute">
        <span className="font-bold text-ink">How effective. </span>
        {item.impact} impact. {item.impactNote}
      </p>
      <p className="mt-2 text-[1.02rem] leading-relaxed text-mute">
        <span className="font-bold text-ink">How difficult. </span>
        {item.difficulty}. {item.difficultyNote}
      </p>
    </article>
  );
}

export default function UseCaseBrowser() {
  const [audience, setAudience] = useState<Audience>("all");
  const shown = useMemo(
    () => useCases.filter((item) => item.audience === audience),
    [audience],
  );

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter use cases">
        {([
          ["all", "All trades"],
          ["electrical", "Electrical"],
        ] as const).map(([value, label]) => {
          const on = audience === value;
          const count = useCases.filter((item) => item.audience === value).length;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={on}
              onClick={() => setAudience(value)}
              className={`inline-flex min-h-11 items-center rounded-full border px-4 text-sm font-bold ${on ? "border-ink bg-ink text-white" : "border-hair bg-white text-ink"}`}
            >
              {label}
              <span className={`ml-2 font-semibold ${on ? "text-white/80" : "text-mute"}`}>{count}</span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-mute">
        {audience === "all"
          ? "These apply to any trade. Switch to Electrical for the certificate, solar and regulations work. An electrical business still uses this list."
          : "Electrical extras only. The all-trades list still applies to an electrical business."}
      </p>
      <div className="mt-6 grid gap-4">
        {shown.map((item) => (
          <Card key={item.title} item={item} />
        ))}
      </div>
    </div>
  );
}
