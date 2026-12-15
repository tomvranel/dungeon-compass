"use client";

import Link from "next/link";
import { useRef, useState, useSyncExternalStore } from "react";
import {
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  Info,
  ListChecks,
  MapPin,
  Play,
  RotateCcw,
  ScrollText,
  TriangleAlert,
} from "lucide-react";
import type { FactionScope, RouteStep, StepObjective } from "@/lib/types";
import { stepPhotos, type DungeonVisuals } from "@/lib/visuals";
import { useFaction, useHydrated, useStore } from "@/lib/store";
import { cn } from "@/lib/cn";
import { RouteMap } from "@/components/visuals/RouteMap";
import { PhotoStrip } from "@/components/visuals/Photos";
import { SHORTCUT_META, STEP_ICON, STEP_LABEL } from "./icons";

export type RouteProgress = { steps: string[]; obj: string[] };
export const routeKey = (slug: string) => `dc:route:${slug}`;
export const EMPTY_PROGRESS: RouteProgress = { steps: [], obj: [] };

export function visibleForFaction(questFaction: FactionScope | undefined, pref: string) {
  if (!questFaction || pref === "any" || questFaction === "both") return true;
  return questFaction === pref;
}

/**
 * Which faction an objective is for. An explicit "Alliance…" / "Horde…" at the start of its text wins:
 * quests that exist for both factions under one name map to "both", but their pick-up and turn-in
 * lines still name one side's quest giver.
 */
export function objectiveFaction(o: StepObjective, questFactions: Record<string, FactionScope>): FactionScope | undefined {
  const m = /^(Alliance|Horde)\b/.exec(o.text);
  if (m) return m[1] === "Alliance" ? "alliance" : "horde";
  return o.quest ? questFactions[o.quest] : undefined;
}

const subscribeHash = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};
/** The URL hash, so a link to #step-… opens that step. */
function useHash() {
  return useSyncExternalStore(subscribeHash, () => window.location.hash, () => "");
}

export function RouteTimeline({
  slug,
  steps,
  bosses,
  questFactions,
  visuals,
}: {
  slug: string;
  steps: RouteStep[];
  bosses: { id: string; name: string; kind: string }[];
  questFactions: Record<string, FactionScope>;
  visuals?: DungeonVisuals;
}) {
  const [progress, setProgress] = useStore<RouteProgress>(routeKey(slug), EMPTY_PROGRESS);
  const [faction] = useFaction();
  const hydrated = useHydrated();
  const p = hydrated ? progress : EMPTY_PROGRESS;
  const fac = hydrated ? faction : "any";

  // Steps show as one-line headlines. Open: the next step to do, a step linked from the URL, or any the reader opened.
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [allOpen, setAllOpen] = useState(false);
  const [focus, setFocus] = useState<string>();
  const hash = useHash();
  const hashStep = hash.startsWith("#step-") ? hash.slice(6) : undefined;
  const nextId = steps.find((s) => !p.steps.includes(s.id))?.id;
  const isOpen = (id: string) => open[id] ?? (allOpen || id === nextId || id === hashStep);
  const mapBox = useRef<HTMLDivElement>(null);
  const hasMap = !!visuals?.maps.length;

  const bossName = (id: string) => bosses.find((b) => b.id === id)?.name ?? id;
  const stepIndex = (id: string) => steps.findIndex((s) => s.id === id);
  const doneCount = steps.filter((s) => p.steps.includes(s.id)).length;

  const toggleStep = (id: string) =>
    setProgress((prev) => ({
      ...prev,
      steps: prev.steps.includes(id) ? prev.steps.filter((x) => x !== id) : [...prev.steps, id],
    }));
  const toggleObj = (key: string) =>
    setProgress((prev) => ({
      ...prev,
      obj: prev.obj.includes(key) ? prev.obj.filter((x) => x !== key) : [...prev.obj, key],
    }));
  const toggleOpen = (id: string) => {
    const next = !isOpen(id);
    setOpen((o) => ({ ...o, [id]: next }));
    if (next) setFocus(id);
  };
  /** Open a step and bring it into view (from a map pin). */
  const reveal = (id: string) => {
    setOpen((o) => ({ ...o, [id]: true }));
    setFocus(id);
    requestAnimationFrame(() => document.getElementById(`step-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  /** Highlight a step on the map, scrolling to the map if it's out of view. */
  const showOnMap = (id: string) => {
    setFocus(id);
    const el = mapBox.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  /** Links to a step: forget a "closed" choice so the link opens it. */
  const unclose = (id: string) =>
    setOpen((o) => {
      if (o[id] !== false) return o;
      const n = { ...o };
      delete n[id];
      return n;
    });

  const bossStops = steps.flatMap((s) => (s.bossIds ?? []).map((b) => ({ step: s, boss: b })));

  return (
    <div>
      {/* Boss strip */}
      <div className="card mb-6 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="kicker">Boss order</p>
          <div className="flex items-center gap-2">
            {doneCount > 0 && (
              <button onClick={() => setProgress(EMPTY_PROGRESS)} className="btn-ghost px-3 py-1.5 text-xs" title="Clear all ticks">
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            )}
            <Link href={`/dungeons/${slug}/run`} className="btn-primary px-3 py-1.5 text-xs">
              <Play className="h-3.5 w-3.5" /> Run mode
            </Link>
          </div>
        </div>
        <ol className="mt-3 flex flex-wrap items-center gap-y-2 text-sm">
          {bossStops.map(({ step, boss }, i) => {
            const b = bosses.find((x) => x.id === boss);
            const done = p.steps.includes(step.id);
            return (
              <li key={`${step.id}-${boss}`} className="flex items-center">
                {i > 0 && <ChevronRight className="mx-1 h-4 w-4 text-edge-2" aria-hidden />}
                <a
                  href={`#step-${step.id}`}
                  onClick={() => {
                    unclose(step.id);
                    setFocus(step.id);
                  }}
                  className={cn(
                    "rounded-md border px-2 py-1 font-medium transition-colors",
                    done ? "border-fel/40 bg-fel/10 text-fel line-through decoration-fel/60" : "border-edge bg-stone-2 text-parch hover:border-gold/60",
                    (step.optional || b?.kind === "optional" || b?.kind === "rare") && "border-dashed",
                    b?.kind === "final" && !done && "border-blood/50 text-blood",
                  )}
                  title={step.optional || b?.kind === "optional" ? "Optional" : b?.kind === "rare" ? "Rare spawn" : undefined}
                >
                  {bossName(boss)}
                </a>
              </li>
            );
          })}
        </ol>
        <div className="mt-4 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-3">
            <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${(doneCount / steps.length) * 100}%` }} />
          </div>
          <span className="text-xs tabular-nums text-dim">
            {doneCount}/{steps.length} steps
          </span>
        </div>
      </div>

      <div className={cn(hasMap && "xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] xl:items-start xl:gap-6")}>
        {hasMap && visuals && (
          <div ref={mapBox} className="mb-6 scroll-mt-24 xl:sticky xl:top-24 xl:order-2 xl:mb-0">
            <RouteMap visuals={visuals} steps={steps} doneIds={p.steps} current={focus ?? hashStep ?? nextId} onSelect={reveal} />
          </div>
        )}

        <div className="min-w-0 xl:order-1">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs text-dim">Tap a step to open it. Tick the circle when it&apos;s done.</p>
            <button
              type="button"
              onClick={() => {
                setOpen({});
                setAllOpen((a) => !a);
              }}
              className="btn-ghost shrink-0 px-2.5 py-1 text-xs"
            >
              {allOpen ? <ChevronsDownUp className="h-3.5 w-3.5" /> : <ChevronsUpDown className="h-3.5 w-3.5" />}
              {allOpen ? "Collapse all" : "Expand all"}
            </button>
          </div>

          <ol className="relative">
            {steps.map((s, i) => {
              const Icon = STEP_ICON[s.kind] ?? ChevronRight;
              const done = p.steps.includes(s.id);
              const opened = isOpen(s.id);
              const isLast = i === steps.length - 1;
              const objectives = (s.objectives ?? []).map((o, oi) => ({ o, key: `${s.id}:${oi}` }));
              const shownObjectives = objectives.filter(({ o }) => visibleForFaction(objectiveFaction(o, questFactions), fac));
              const hidden = objectives.length - shownObjectives.length;
              const ticked = shownObjectives.filter(({ key }) => p.obj.includes(key)).length;
              const photos = stepPhotos(visuals, s);
              const pinned = hasMap && !!visuals?.pins[s.id];
              const focused = hasMap && focus === s.id;
              return (
                <li key={s.id} id={`step-${s.id}`} className="relative scroll-mt-40 pb-4 pl-12 sm:pl-16 lg:scroll-mt-24">
                  {!isLast && (
                    <span
                      aria-hidden
                      className={cn(
                        "absolute left-[1.15rem] top-11 bottom-0 w-0.5 sm:left-[1.4rem]",
                        steps[i + 1]?.optional || s.optional ? "border-l-2 border-dashed border-edge-2 bg-transparent" : done ? "bg-fel/50" : "bg-edge",
                      )}
                    />
                  )}
                  <button
                    onClick={() => toggleStep(s.id)}
                    className={cn(
                      "absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors sm:h-12 sm:w-12",
                      done
                        ? "border-fel bg-fel/15 text-fel"
                        : s.kind === "boss"
                          ? "border-blood/70 bg-blood/10 text-blood hover:bg-blood/20"
                          : "border-edge-2 bg-stone-2 text-gold hover:border-gold/70",
                      s.optional && !done && "border-dashed",
                    )}
                    aria-pressed={done}
                    aria-label={`${done ? "Unmark" : "Mark"} step ${i + 1} (${s.title}) as done`}
                    title={done ? "Done. Click to undo" : "Mark as done"}
                  >
                    {done ? <Check className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                    <span className="absolute -bottom-1 -right-1 rounded-full border border-edge bg-night px-1.5 text-[10px] font-bold tabular-nums text-parch-2">
                      {i + 1}
                    </span>
                  </button>

                  <div className={cn("card transition-[opacity,border-color]", done && !opened && "opacity-60", focused && "border-gold/50")}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleOpen(s.id)}
                        aria-expanded={opened}
                        aria-controls={`step-body-${s.id}`}
                        className="flex w-full items-start gap-3 px-4 py-3 text-left sm:px-5 sm:py-3.5"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <span className="text-base font-semibold text-parch sm:text-lg">{s.title}</span>
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">{STEP_LABEL[s.kind]}</span>
                            {s.optional && (
                              <span className="rounded border border-dashed border-edge-2 px-1.5 text-[10px] font-semibold uppercase tracking-wider text-parch-2">
                                Optional
                              </span>
                            )}
                          </span>
                          {!opened && (
                            <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-normal text-dim">
                              {s.bossIds?.map((b) => (
                                <span key={b} className="text-blood/90">
                                  <span aria-hidden>☠</span> {bossName(b)}
                                </span>
                              ))}
                              {shownObjectives.length > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <ListChecks className="h-3.5 w-3.5" aria-hidden /> {ticked}/{shownObjectives.length}
                                  <span className="sr-only">objectives done</span>
                                </span>
                              )}
                              {s.shortcuts?.map((sc, si) => {
                                const m = SHORTCUT_META[sc.kind];
                                return (
                                  <span key={si} className="inline-flex items-center gap-1 text-arcane">
                                    <m.Icon className="h-3.5 w-3.5" aria-hidden /> {m.label}
                                  </span>
                                );
                              })}
                              {!!s.warnings?.length && (
                                <span className="inline-flex items-center gap-1 text-blood">
                                  <TriangleAlert className="h-3.5 w-3.5" aria-hidden /> Careful
                                </span>
                              )}
                              {photos.length > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <Camera className="h-3.5 w-3.5" aria-hidden /> {photos.length}
                                  <span className="sr-only">screenshots</span>
                                </span>
                              )}
                            </span>
                          )}
                        </span>
                        <ChevronDown className={cn("mt-1.5 h-4 w-4 shrink-0 text-dim transition-transform", opened && "rotate-180")} aria-hidden />
                      </button>
                    </h3>

                    {opened && (
                      <div id={`step-body-${s.id}`} className="px-4 pb-4 sm:px-5 sm:pb-5">
                        <p className="leading-relaxed text-parch-2">{s.text}</p>

                        {photos.length > 0 && <PhotoStrip images={photos} className="mt-3" />}

                        {!!s.bossIds?.length && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {s.bossIds.map((b) => (
                              <a key={b} href={`#boss-${b}`} className="chip border-blood/40 text-blood hover:bg-blood/10">
                                <span aria-hidden>☠</span> {bossName(b)}: see tactics
                              </a>
                            ))}
                          </div>
                        )}

                        {shownObjectives.length > 0 && (
                          <ul className="mt-3 space-y-1.5">
                            {shownObjectives.map(({ o, key }) => {
                              const checked = p.obj.includes(key);
                              return (
                                <li key={key}>
                                  <label className="flex cursor-pointer items-start gap-2.5 rounded-md px-1 py-0.5 hover:bg-stone-2/60">
                                    <input
                                      type="checkbox"
                                      checked={checked}
                                      onChange={() => toggleObj(key)}
                                      className="mt-1 h-4 w-4 shrink-0 accent-[#e3b45c]"
                                    />
                                    <span className={cn("text-sm leading-relaxed", checked ? "text-dim line-through" : "text-parch")}>
                                      {o.quest && (
                                        <span className="mr-1.5 inline-flex items-center gap-1 text-amber">
                                          <ScrollText className="inline h-3.5 w-3.5" aria-hidden />
                                          <span className="font-semibold">{o.quest}:</span>
                                        </span>
                                      )}
                                      {o.text}
                                      {o.optional && <span className="ml-1 text-xs text-dim">(optional)</span>}
                                    </span>
                                  </label>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                        {hidden > 0 && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-dim">
                            <Info className="h-3 w-3" /> {hidden} objective{hidden > 1 ? "s" : ""} for the other faction hidden
                          </p>
                        )}

                        {s.shortcuts?.map((sc, si) => {
                          const m = SHORTCUT_META[sc.kind];
                          const target = sc.toStep ? stepIndex(sc.toStep) : -1;
                          return (
                            <div key={si} className="mt-3 flex gap-3 rounded-lg border border-arcane/30 bg-arcane/[0.07] p-3">
                              <m.Icon className="mt-0.5 h-4 w-4 shrink-0 text-arcane" aria-hidden />
                              <div className="text-sm leading-relaxed">
                                <p className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-arcane">
                                  Shortcut: {m.label}
                                  {sc.fromClassic && (
                                    <span
                                      className="rounded border border-arcane/30 px-1 text-[9px] font-semibold normal-case tracking-normal text-arcane/80"
                                      title="Known from original Classic. Not yet confirmed in Forever."
                                    >
                                      Classic tip
                                    </span>
                                  )}
                                </p>
                                <p className="mt-1 text-parch-2">{sc.text}</p>
                                {target > -1 && (
                                  <a
                                    href={`#step-${sc.toStep}`}
                                    onClick={() => unclose(sc.toStep!)}
                                    className="mt-1 inline-block text-xs font-semibold text-arcane hover:underline"
                                  >
                                    Skips ahead to step {target + 1}: {steps[target].title} →
                                  </a>
                                )}
                              </div>
                            </div>
                          );
                        })}

                        {s.warnings?.map((w, wi) => (
                          <div key={wi} className="mt-3 flex gap-3 rounded-lg border border-blood/30 bg-blood/[0.07] p-3">
                            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-blood" aria-hidden />
                            <p className="text-sm leading-relaxed text-parch-2">{w}</p>
                          </div>
                        ))}

                        {pinned && (
                          <button type="button" onClick={() => showOnMap(s.id)} className="btn-ghost mt-3 px-2.5 py-1 text-xs">
                            <MapPin className="h-3.5 w-3.5" /> Show on map
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
