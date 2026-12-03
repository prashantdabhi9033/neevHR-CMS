"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { menuLinks, moduleGroups } from "@/lib/module-nav";
import { solutionColumns } from "@/lib/menu-nav";

export function MobileNav({
  secondaryNav,
}: {
  secondaryNav: { label: string; href: string }[];
}) {
  const [open, setOpen] = useState(false);
  const [modulesOpen, setModulesOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the menu and returns focus to the menu button (audit A11Y-04).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="grid h-10 w-10 place-items-center rounded-lg border border-line text-ink group-data-[hero=true]:border-white/50 group-data-[hero=true]:text-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-white px-5 py-5 shadow-lg">
          <button
            type="button"
            aria-expanded={modulesOpen}
            aria-controls="mobile-menu-features"
            onClick={() => setModulesOpen((v) => !v)}
            className="flex w-full items-center justify-between py-2 text-sm font-semibold text-ink"
          >
            Features
            <span aria-hidden="true" className={`transition-transform ${modulesOpen ? "rotate-45" : ""}`}>+</span>
          </button>
          {modulesOpen && (
            <div id="mobile-menu-features" className="space-y-4 pb-3 pl-1">
              {moduleGroups.map((grp) => (
                <div key={grp.group}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
                    {grp.group}
                  </p>
                  <div className="mt-1 grid grid-cols-2 gap-x-3">
                    {menuLinks(grp.group).map((it) => (
                      <Link
                        key={it.key}
                        href={it.href}
                        onClick={() => setOpen(false)}
                        className="py-1.5 text-[13px] text-body"
                      >
                        {it.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex gap-4">
                <Link
                  href="/hrms"
                  onClick={() => setOpen(false)}
                  className="inline-block text-xs font-semibold text-brand"
                >
                  HRMS overview →
                </Link>
                <Link
                  href="/features"
                  onClick={() => setOpen(false)}
                  className="inline-block text-xs font-semibold text-brand"
                >
                  See all features →
                </Link>
              </div>
            </div>
          )}

          <button
            type="button"
            aria-expanded={solutionsOpen}
            aria-controls="mobile-menu-solutions"
            onClick={() => setSolutionsOpen((v) => !v)}
            className="mt-1 flex w-full items-center justify-between border-t border-line py-2 text-sm font-semibold text-ink"
          >
            Solutions
            <span aria-hidden="true" className={`transition-transform ${solutionsOpen ? "rotate-45" : ""}`}>+</span>
          </button>
          {solutionsOpen && (
            <div id="mobile-menu-solutions" className="space-y-4 pb-3 pl-1">
              {solutionColumns.map((col) => (
                <div key={col.heading}>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">{col.heading}</p>
                  <div className="mt-1 grid grid-cols-2 gap-x-3">
                    {col.items.map((it) => (
                      <Link
                        key={it.key}
                        href={it.href}
                        onClick={() => setOpen(false)}
                        className="py-1.5 text-[13px] text-body"
                      >
                        {it.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-1 divide-y divide-line border-t border-line">
            {secondaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-medium text-body"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="mt-5">
            <Button href="/demo" variant="cta" className="w-full" size="lg">
              Book a demo
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
