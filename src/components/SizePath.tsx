import Link from "next/link";
import { businessSizes } from "@/lib/business-sizes";

/** The five sizes in order. The current page is marked so the path reads as one progression. */
export default function SizePath({ current }: { current?: string }) {
  return (
    <ol className="mt-8 grid gap-3 md:grid-cols-5">
      {businessSizes.map((stage, i) => {
        const here = stage.href === current;
        return (
          <li key={stage.href}>
            <Link
              href={stage.href}
              aria-current={here ? "page" : undefined}
              className={`flex h-full flex-col rounded-2xl border px-4 py-4 ${here ? "border-atlantic bg-sky-50" : "border-hair bg-white hover:border-atlantic"}`}
            >
              <span className="text-sm font-extrabold tracking-[-0.04em] text-atlantic">{String(i + 1).padStart(2, "0")}</span>
              <span className="mt-2 text-[1.02rem] font-bold leading-snug text-ink">{stage.name}</span>
              <span className="mt-1 text-sm leading-snug text-mute">{stage.staff}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
