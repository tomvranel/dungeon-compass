"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type NavItem = { id: string; label: string; count?: number };

/** Scroll-spy section navigation: sidebar list on desktop, sticky chip row on mobile. */
export function SectionNav({ items, variant }: { items: NavItem[]; variant: "sidebar" | "bar" }) {
  const [active, setActive] = useState(items[0]?.id);
  const barRef = useRef<HTMLElement>(null);

  // The active section is the last one whose top has passed a line ~30% down the viewport.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = Math.min(window.innerHeight * 0.3, 220);
        let current = items[0]?.id;
        for (const i of items) {
          const el = document.getElementById(i.id);
          if (el && el.getBoundingClientRect().top <= line) current = i.id;
        }
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom && items.length) current = items[items.length - 1].id;
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  // Keep the active chip visible in the horizontal mobile bar.
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (bar && chip) bar.scrollTo({ left: chip.offsetLeft - bar.clientWidth / 2 + chip.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  if (variant === "bar")
    return (
      <nav ref={barRef} aria-label="Sections" className="no-scrollbar sticky top-[6.5rem] z-30 -mx-4 flex gap-1.5 overflow-x-auto border-b border-edge/60 bg-ink/90 px-4 py-2 backdrop-blur lg:hidden">
        {items.map((i) => (
          <a
            key={i.id}
            href={`#${i.id}`}
            data-id={i.id}
            className={cn("chip whitespace-nowrap", active === i.id ? "border-gold/60 text-gold-2" : "hover:text-parch")}
          >
            {i.label}
          </a>
        ))}
      </nav>
    );

  return (
    <nav aria-label="Sections">
      <ul className="space-y-0.5 border-l border-edge">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              className={cn(
                "-ml-px flex items-center justify-between border-l-2 py-1.5 pl-4 pr-2 text-sm transition-colors",
                active === i.id ? "border-gold font-semibold text-gold-2" : "border-transparent text-parch-2 hover:text-parch",
              )}
            >
              {i.label}
              {i.count !== undefined && <span className="text-xs tabular-nums text-dim">{i.count}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
