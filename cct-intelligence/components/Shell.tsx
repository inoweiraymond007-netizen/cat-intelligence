"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { sections } from "@/lib/sections";

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const items = [{ slug: "", title: "Overview" }, ...sections];
  return (
    <nav aria-label="Main">
      <ul className="space-y-0.5">
        {items.map((s) => {
          const href = s.slug ? `/${s.slug}` : "/";
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] transition-colors " +
                  (active ? "bg-raised text-ink" : "text-muted hover:text-ink hover:bg-surface")
                }
              >
                <span className={"h-1.5 w-1.5 rounded-full " + (active ? "bg-accent" : "bg-line")} />
                {s.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Shell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen md:flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex md:w-60 md:shrink-0 md:flex-col md:border-r md:border-line md:bg-surface md:px-3 md:py-5 md:sticky md:top-0 md:h-screen">
        <div className="px-3 pb-5">
          <div className="text-lg font-semibold tracking-tight">CCT MI</div>
          <div className="text-xs text-muted">Macroeconomic Intelligence</div>
        </div>
        <NavLinks />
      </aside>

      {/* Mobile top bar */}
      <header className="md:hidden sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <div className="text-base font-semibold tracking-tight">CCT MI</div>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="rounded-md border border-line px-3 py-2 text-sm text-ink"
          >
            {open ? "Close" : "Sections"}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="border-t border-line px-3 pb-3 pt-2">
            <NavLinks onNavigate={() => setOpen(false)} />
          </div>
        )}
      </header>

      <main className="min-w-0 flex-1 px-4 py-6 md:px-10 md:py-9">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
