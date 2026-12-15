"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, X, TriangleAlert, ScrollText, Sun, RotateCcw, Skull } from "lucide-react";
import type { Boss, FactionScope, RouteStep } from "@/lib/types";
import { useFaction, useHydrated, useStore } from "@/lib/store";
import { EMPTY_PROGRESS, objectiveFaction, routeKey, visibleForFaction, type RouteProgress } from "@/components/dungeon/RouteTimeline";
import { SHORTCUT_META, STEP_ICON, STEP_LABEL } from "@/components/dungeon/icons";
import { cn } from "@/lib/cn";
import { stepPhotos, type DungeonVisuals } from "@/lib/visuals";
import { RouteMap } from "@/components/visuals/RouteMap";
import { PhotoStrip } from "@/components/visuals/Photos";

type WakeLockLike = { release: () => Promise<void> };

const DANGER_CLS = { high: "bg-blood text-ink", medium: "bg-amber text-ink", low: "bg-stone-3 text-parch-2" } as const;

export function RunMode({
  slug,
  name,
  steps,
  bosses,
  questFactions,
  visuals,
}: {
  slug: string;
  name: string;
  steps: RouteStep[];
  bosses: Boss[];
  questFactions: Record<string, FactionScope>;
  visuals?: DungeonVisuals;
}) {
  const [progress, setProgress] = useStore<RouteProgress>(routeKey(slug), EMPTY_PROGRESS);
  const [pos, setPos] = useStore<number>(`dc:run:${slug}`, 0);
  const [faction] = useFaction();
  const hydrated = useHydrated();
  const p = hydrated ? progress : EMPTY_PROGRESS;
  const i = hydrated ? Math.min(Math.max(pos, 0), steps.length - 1) : 0;
  const fac = hydrated ? faction : "any";
  const step = steps[i];
  const done = p.steps.includes(step.id);
  const top = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (n: number) => {
      setPos(Math.min(Math.max(n, 0), steps.length - 1));
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [setPos, steps.length],
  );
  const toggleDone = useCallback(
    (id: string, value?: boolean) =>
      setProgress((prev) => {
        const has = prev.steps.includes(id);
        const want = value ?? !has;
        return { ...prev, steps: want ? (has ? prev.steps : [...prev.steps, id]) : prev.steps.filter((x) => x !== id) };
      }),
    [setProgress],
  );
  const toggleObj = (key: string) =>
    setProgress((prev) => ({ ...prev, obj: prev.obj.includes(key) ? prev.obj.filter((x) => x !== key) : [...prev.obj, key] }));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowRight") go(i + 1);
      if (e.key === "ArrowLeft") go(i - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  // Keep the screen awake (handy on a phone propped next to the keyboard).
  const [awake, setAwake] = useState(false);
  const lock = useRef<WakeLockLike | null>(null);
  const supportsWake = hydrated && typeof navigator !== "undefined" && "wakeLock" in navigator;
  const toggleAwake = async () => {
    if (lock.current) {
      await lock.current.release().catch(() => {});
      lock.current = null;
      setAwake(false);
      return;
    }
    try {
      lock.current = await (navigator as unknown as { wakeLock: { request: (t: "screen") => Promise<WakeLockLike> } }).wakeLock.request("screen");
      setAwake(true);
    } catch {
      setAwake(false);
    }
  };
  useEffect(() => () => void lock.current?.release().catch(() => {}), []);

  const Icon = STEP_ICON[step.kind];
  const doneCount = steps.filter((s) => p.steps.includes(s.id)).length;
  const objectives = (step.objectives ?? [])
    .map((o, oi) => ({ o, key: `${step.id}:${oi}` }))
    .filter(({ o }) => visibleForFaction(objectiveFaction(o, questFactions), fac));
  const stepBosses = (step.bossIds ?? []).map((id) => bosses.find((b) => b.id === id)).filter(Boolean) as Boss[];
  const photos = stepPhotos(visuals, step);
  const hasMap = !!visuals?.maps.length;

  return (
    <div ref={top} className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-32 pt-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="kicker">Run mode</p>
          <h1 className="h-display truncate text-2xl font-bold text-parch">{name}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {supportsWake && (
            <button onClick={toggleAwake} className={cn("btn-ghost px-3 py-2 text-xs", awake && "border-gold/60 text-gold-2")} aria-pressed={awake}>
              <Sun className="h-3.5 w-3.5" /> {awake ? "Screen stays on" : "Keep screen on"}
            </button>
          )}
          <button
            onClick={() => {
              setProgress(EMPTY_PROGRESS);
              go(0);
            }}
            className="btn-ghost px-3 py-2 text-xs"
          >
            <RotateCcw className="h-3.5 w-3.5" /> New run
          </button>
          <Link href={`/dungeons/${slug}`} className="btn-ghost px-3 py-2 text-xs">
            <X className="h-3.5 w-3.5" /> Exit
          </Link>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex h-2 flex-1 gap-0.5 overflow-hidden rounded-full">
          {steps.map((s, si) => (
            <button
              key={s.id}
              onClick={() => go(si)}
              className={cn(
                "h-full flex-1 transition-colors",
                si === i ? "bg-gold" : p.steps.includes(s.id) ? "bg-fel/70" : s.kind === "boss" ? "bg-blood/40" : "bg-stone-3",
              )}
              aria-label={`Go to step ${si + 1}: ${s.title}`}
            />
          ))}
        </div>
        <span className="text-xs tabular-nums text-dim">
          {doneCount}/{steps.length} done
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0 space-y-5">
          <article className="card animate-fade-in p-5 sm:p-7" key={step.id}>
            <div className="flex items-start gap-4">
              <span
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2",
                  step.kind === "boss" ? "border-blood/70 bg-blood/10 text-blood" : "border-edge-2 bg-stone-2 text-gold",
                )}
              >
                <Icon className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <p className="kicker">
                  Step {i + 1} of {steps.length} · {STEP_LABEL[step.kind]}
                  {step.optional && " · Optional"}
                </p>
                <h2 className="h-display mt-1 text-2xl font-bold text-parch sm:text-3xl">{step.title}</h2>
              </div>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-parch sm:text-xl">{step.text}</p>

            {(photos.length > 0 || hasMap) && (
              <div className={cn("mt-5 grid grid-cols-1 gap-4", photos.length > 0 && hasMap && "md:grid-cols-2")}>
                {photos.length > 0 && <PhotoStrip images={photos} large />}
                {hasMap && visuals && (
                  <RouteMap
                    visuals={visuals}
                    steps={steps}
                    doneIds={p.steps}
                    current={step.id}
                    onSelect={(id) => go(steps.findIndex((s) => s.id === id))}
                    size="sm"
                    className={cn(!photos.length && "max-w-2xl")}
                  />
                )}
              </div>
            )}

            {step.warnings?.map((w, wi) => (
              <div key={wi} className="mt-4 flex gap-3 rounded-lg border border-blood/40 bg-blood/10 p-4">
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-blood" />
                <p className="leading-relaxed text-parch">{w}</p>
              </div>
            ))}

            {step.shortcuts?.map((sc, si) => {
              const m = SHORTCUT_META[sc.kind];
              const t = sc.toStep ? steps.findIndex((s) => s.id === sc.toStep) : -1;
              return (
                <div key={si} className="mt-4 flex gap-3 rounded-lg border border-arcane/40 bg-arcane/10 p-4">
                  <m.Icon className="mt-0.5 h-5 w-5 shrink-0 text-arcane" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-arcane">
                      Shortcut: {m.label}
                      {sc.fromClassic && <span className="ml-2 font-semibold normal-case tracking-normal text-arcane/70">(Classic tip)</span>}
                    </p>
                    <p className="mt-1 leading-relaxed text-parch">{sc.text}</p>
                    {t > -1 && (
                      <button onClick={() => go(t)} className="mt-2 text-sm font-semibold text-arcane hover:underline">
                        Jump to step {t + 1}: {steps[t].title} →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}

            {objectives.length > 0 && (
              <ul className="mt-5 space-y-2">
                {objectives.map(({ o, key }) => {
                  const checked = p.obj.includes(key);
                  return (
                    <li key={key}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-edge bg-night/50 p-3 hover:border-edge-2">
                        <input type="checkbox" checked={checked} onChange={() => toggleObj(key)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#e3b45c]" />
                        <span className={cn("leading-relaxed", checked ? "text-dim line-through" : "text-parch")}>
                          {o.quest && (
                            <span className="mr-1.5 inline-flex items-center gap-1 font-semibold text-amber">
                              <ScrollText className="h-4 w-4" /> {o.quest}:
                            </span>
                          )}
                          {o.text}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}
          </article>

          {stepBosses.map((b) => (
            <section key={b.id} className="card overflow-hidden">
              <header className="flex items-center gap-2 border-b border-edge bg-blood/[0.07] px-5 py-3">
                <Skull className="h-5 w-5 text-blood" />
                <h3 className="text-lg font-bold text-parch">{b.name}</h3>
                {b.kind !== "boss" && <span className="text-[10px] font-bold uppercase tracking-wider text-dim">{b.kind}</span>}
              </header>
              <div className="grid gap-5 p-5 md:grid-cols-2">
                <div>
                  <p className="kicker mb-2">Watch for</p>
                  <ul className="space-y-2.5">
                    {[...b.abilities]
                      .sort((a, z) => ["high", "medium", "low"].indexOf(a.danger) - ["high", "medium", "low"].indexOf(z.danger))
                      .map((a, ai) => (
                        <li key={`${a.name}-${ai}`} className="text-sm leading-relaxed">
                          <span className={cn("mr-2 rounded px-1.5 py-0.5 text-[10px] font-bold uppercase", DANGER_CLS[a.danger])}>{a.danger}</span>
                          <span className="font-semibold text-parch">{a.name}</span>
                          {a.counter ? <span className="text-parch-2">: {a.counter}</span> : <span className="text-parch-2">: {a.description}</span>}
                        </li>
                      ))}
                  </ul>
                </div>
                <div>
                  <p className="kicker mb-2">Plan</p>
                  <ol className="space-y-2">
                    {b.strategy.map((s, si) => (
                      <li key={si} className="flex gap-2.5 text-sm leading-relaxed text-parch-2">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] font-bold text-gold">
                          {si + 1}
                        </span>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>
          ))}
        </div>

        <aside className="hidden lg:block">
          <ol className="sticky top-24 max-h-[calc(100vh-8rem)] space-y-1 overflow-y-auto pr-1">
            {steps.map((s, si) => {
              const SIcon = STEP_ICON[s.kind];
              const isDone = p.steps.includes(s.id);
              return (
                <li key={s.id}>
                  <button
                    onClick={() => go(si)}
                    className={cn(
                      "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition-colors",
                      si === i ? "bg-stone-3 text-parch" : "text-parch-2 hover:bg-stone-2",
                      isDone && si !== i && "text-dim",
                    )}
                  >
                    {isDone ? <Check className="h-4 w-4 shrink-0 text-fel" /> : <SIcon className={cn("h-4 w-4 shrink-0", s.kind === "boss" ? "text-blood" : "text-gold/80")} />}
                    <span className="truncate">
                      {si + 1}. {s.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-edge bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-6">
          <button onClick={() => go(i - 1)} disabled={i === 0} className="btn-ghost h-12 px-4" aria-label="Previous step">
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <button
            onClick={() => toggleDone(step.id)}
            className={cn("btn-ghost h-12 flex-1", done && "border-fel/60 text-fel")}
            aria-pressed={done}
          >
            <Check className="h-5 w-5" /> {done ? "Done" : "Mark done"}
          </button>
          <button
            onClick={() => {
              toggleDone(step.id, true);
              go(i + 1);
            }}
            disabled={i === steps.length - 1 && done}
            className="btn-primary h-12 flex-[1.4]"
          >
            {i === steps.length - 1 ? "Finish" : "Done, next"} <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
