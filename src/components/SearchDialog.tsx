"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Skull, ScrollText, Gem, Castle, X } from "lucide-react";
import type { SearchEntry } from "@/app/search-index.json/route";
import { cn } from "@/lib/cn";

const TYPE_META = {
  dungeon: { label: "Dungeon", Icon: Castle, color: "text-gold" },
  boss: { label: "Boss", Icon: Skull, color: "text-blood" },
  quest: { label: "Quest", Icon: ScrollText, color: "text-amber" },
  item: { label: "Item", Icon: Gem, color: "text-q3" },
} as const;

function score(e: SearchEntry, q: string): number {
  const t = e.title.toLowerCase();
  if (t === q) return 100;
  if (t.startsWith(q)) return 80;
  if (t.split(/[\s'-]+/).some((w) => w.startsWith(q))) return 60;
  if (t.includes(q)) return 40;
  if (e.sub.toLowerCase().includes(q)) return 10;
  return 0;
}

export function SearchDialog() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [data, setData] = useState<SearchEntry[] | null>(null);
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const load = useCallback(() => {
    if (data) return;
    fetch("/search-index.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData([]));
  }, [data]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
        load();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [load]);

  useEffect(() => {
    if (open) setTimeout(() => input.current?.focus(), 10);
  }, [open]);

  const results = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!data) return [];
    if (!query) return data.filter((e) => e.t === "dungeon").slice(0, 12);
    return data
      .map((e) => ({ e, s: score(e, query) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.e.title.localeCompare(b.e.title))
      .slice(0, 40)
      .map((x) => x.e);
  }, [data, q]);

  const go = (e: SearchEntry) => {
    setOpen(false);
    setQ("");
    const [path, hash] = e.href.split("#");
    if (hash && path === window.location.pathname) {
      // Same page: the router doesn't scroll for hash-only changes here, so do it ourselves.
      window.history.pushState(null, "", e.href);
      requestAnimationFrame(() => document.getElementById(hash)?.scrollIntoView({ block: "start" }));
      return;
    }
    router.push(e.href);
  };

  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
          load();
        }}
        className="flex items-center gap-2 rounded-lg border border-edge bg-stone px-2.5 py-1.5 text-sm text-dim transition-colors hover:border-edge-2 hover:text-parch-2"
        aria-label="Search dungeons, bosses, quests and items"
      >
        <Search className="h-4 w-4" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="hidden rounded border border-edge px-1.5 text-[10px] font-semibold xl:inline">Ctrl K</kbd>
      </button>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-3 pt-[10vh] backdrop-blur-sm"
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search"
        >
          <div className="card w-full max-w-xl animate-fade-in overflow-hidden bg-night">
            <div className="flex items-center gap-2 border-b border-edge px-3">
              <Search className="h-4 w-4 text-dim" />
              <input
                ref={input}
                autoFocus
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setOpen(false);
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((a) => Math.min(a + 1, results.length - 1));
                  }
                  if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((a) => Math.max(a - 1, 0));
                  }
                  if (e.key === "Enter" && results[active]) go(results[active]);
                }}
                placeholder="Search dungeons, bosses, quests, items…"
                className="h-12 w-full bg-transparent text-parch placeholder:text-dim focus:outline-none"
                aria-label="Search query"
              />
              <button onClick={() => setOpen(false)} className="rounded p-1 text-dim hover:text-parch" aria-label="Close search">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="max-h-[60vh] overflow-y-auto p-1.5" role="listbox">
              {!data && <li className="px-3 py-6 text-center text-sm text-dim">Loading…</li>}
              {data && results.length === 0 && <li className="px-3 py-6 text-center text-sm text-dim">Nothing found for “{q}”.</li>}
              {results.map((e, i) => {
                const m = TYPE_META[e.t];
                return (
                  <li key={`${e.t}-${e.href}-${e.title}-${i}`} role="option" aria-selected={i === active}>
                    <button
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(e)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left",
                        i === active ? "bg-stone-3" : "hover:bg-stone-2",
                      )}
                    >
                      <m.Icon className={cn("h-4 w-4 shrink-0", m.color)} />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-parch">{e.title}</span>
                        <span className="block truncate text-xs text-dim">{e.sub}</span>
                      </span>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">{m.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
