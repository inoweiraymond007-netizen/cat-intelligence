import Link from "next/link";
import { sections, dataStatuses } from "@/lib/sections";
import StatusChip from "@/components/StatusChip";

export default function Overview() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Overview</h1>
        <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-muted">
          Foundation build. No market data is connected yet, so nothing here is a reading or a forecast.
          Every figure you add or connect later will show its source, timestamp and status.
        </p>
      </div>

      <section aria-labelledby="status-h" className="rounded-lg border border-line bg-surface p-4">
        <h2 id="status-h" className="text-sm font-medium">How data will be labelled</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {dataStatuses.map((s) => (
            <li key={s.label} className="flex items-center gap-3">
              <StatusChip label={s.label} tone={s.tone} />
              <span className="text-sm text-muted">{s.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="mod-h">
        <h2 id="mod-h" className="mb-3 text-sm font-medium">Sections</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                className="block h-full rounded-lg border border-line bg-surface p-4 transition-colors hover:bg-raised"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium">{s.title}</span>
                  <span className="text-xs text-muted">Phase {s.phase}</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.blurb}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
