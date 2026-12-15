"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, DoorOpen, Maximize2, X } from "lucide-react";
import type { RouteStep } from "@/lib/types";
import type { DungeonMaps, MapImage, Point } from "@/lib/visuals";
import { cn } from "@/lib/cn";

export type MapStep = Pick<RouteStep, "id" | "title" | "kind" | "optional" | "shortcuts">;

type SegStyle = "main" | "shortcut" | "optional";
type Seg = { map: string; pts: Point[]; style: SegStyle; done: boolean };
type Marker = { key: string; map: string; x: number; y: number; items: { id: string; n: number; step: MapStep }[] };

const STROKE: Record<SegStyle | "done", string> = { main: "#e3b45c", shortcut: "#5fc9bf", optional: "#cdbfa8", done: "#8ccf4d" };
const DASH: Record<SegStyle, string | undefined> = { main: undefined, shortcut: "7 6", optional: "2 6" };

/** Route lines: each step joins the previous main step (optional side trips branch off it), across floors via links.
 * A line is a shortcut only when it starts where that shortcut is described: a shortcut that skips several steps
 * is not drawn, and the normal walk into its target stays a main line. "Skip" shortcuts only skip optional steps,
 * which are drawn as side trips already, so their line is the main route and stays gold. */
function buildSegments(v: DungeonMaps, steps: MapStep[], done: ReadonlySet<string>): Seg[] {
  const link = (from: string, to: string, id?: string) => v.links?.find((l) => l.map === from && l.to === to && (id === undefined || l.id === id));
  const segs: Seg[] = [];
  let prev: (Point & { map: string }) | undefined = v.portal;
  // The steps the line's start point stands for: the last pinned main step, plus any unpinned main steps after it.
  let from: MapStep[] = [];
  for (const s of steps) {
    const pin = v.pins[s.id];
    if (!pin) {
      if (!s.optional) from.push(s);
      continue;
    }
    const isShortcut = from.some((f) => f.shortcuts?.some((sc) => sc.toStep === s.id && sc.kind !== "skip"));
    const style: SegStyle = s.optional ? "optional" : isShortcut ? "shortcut" : "main";
    const isDone = done.has(s.id);
    if (prev && prev.map === pin.map) {
      segs.push({ map: pin.map, pts: [prev, ...(pin.via ?? []), pin], style, done: isDone });
    } else if (prev) {
      const out = link(prev.map, pin.map, pin.link);
      const back = link(pin.map, prev.map, pin.link);
      if (out) segs.push({ map: prev.map, pts: [prev, ...(out.via ?? []), out], style, done: isDone });
      if (back) segs.push({ map: pin.map, pts: [back, ...(pin.via ?? []), pin], style, done: isDone });
    }
    if (!s.optional) {
      prev = pin;
      from = [s];
    }
  }
  const order = (sg: Seg) => (sg.style === "optional" ? 0 : sg.done ? 1 : sg.style === "main" ? 2 : 3);
  return segs.sort((a, b) => order(a) - order(b));
}

/** One marker per spot; steps that happen at the same spot share it ("2·10"). */
function buildMarkers(v: DungeonMaps, steps: MapStep[]): Marker[] {
  const byKey = new Map<string, Marker>();
  steps.forEach((s, i) => {
    const pin = v.pins[s.id];
    if (!pin) return;
    const key = `${pin.map}:${pin.x}:${pin.y}`;
    const m = byKey.get(key) ?? { key, map: pin.map, x: pin.x, y: pin.y, items: [] };
    m.items.push({ id: s.id, n: i + 1, step: s });
    byKey.set(key, m);
  });
  return [...byKey.values()];
}

type CanvasProps = {
  map: MapImage;
  v: DungeonMaps;
  segs: Seg[];
  markers: Marker[];
  done: ReadonlySet<string>;
  current?: string;
  portalCurrent: boolean;
  size: "sm" | "md" | "lg";
  onSelect?: (id: string) => void;
  onSwitch: (map: string) => void;
};

function MapCanvas({ map, v, segs, markers, done, current, portalCurrent, size, onSelect, onSwitch }: CanvasProps) {
  const at = (p: Point) => `${((p.x / 100) * map.width).toFixed(1)},${((p.y / 100) * map.height).toFixed(1)}`;
  const pinSize = { sm: "h-6 min-w-6 px-1 text-[11px]", md: "h-6 min-w-6 px-1 text-[11px] sm:h-7 sm:min-w-7 sm:text-xs", lg: "h-8 min-w-8 px-1.5 text-sm" }[size];
  const lineW = size === "lg" ? 4 : 3;
  const portal = v.portal?.map === map.id ? v.portal : undefined;

  return (
    <div className="@container relative w-full select-none overflow-hidden rounded-lg border border-edge bg-ink" style={{ aspectRatio: `${map.width} / ${map.height}` }}>
      <img src={map.src} alt={`Map: ${map.label}`} width={map.width} height={map.height} className="absolute inset-0 h-full w-full" draggable={false} />
      <svg viewBox={`0 0 ${map.width} ${map.height}`} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
        {segs
          .filter((sg) => sg.map === map.id)
          .map((sg, i) => {
            const pts = sg.pts.map(at).join(" ");
            const color = sg.done && sg.style !== "optional" ? STROKE.done : STROKE[sg.style];
            const w = sg.style === "optional" ? lineW - 1 : lineW;
            return (
              <g key={i} opacity={sg.done ? 0.75 : 1}>
                <polyline points={pts} fill="none" stroke="#0e0c0a" strokeOpacity={0.7} strokeWidth={w + 3} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                <polyline
                  points={pts}
                  fill="none"
                  stroke={color}
                  strokeWidth={w}
                  strokeDasharray={DASH[sg.style]}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            );
          })}
      </svg>

      {v.labels
        ?.filter((l) => l.map === map.id)
        .map((l) => (
          <span
            key={l.text}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.14em] text-parch/85 [text-shadow:0_1px_3px_#000,0_0_2px_#000] sm:text-[11px]"
            style={{ left: `${l.x}%`, top: `${l.y}%` }}
          >
            {l.text}
          </span>
        ))}

      {v.pois
        ?.filter((p) => p.map === map.id)
        .map((p) => (
          <span key={p.label} className="pointer-events-none absolute" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            <span className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-ink bg-amber" />
            <span className="absolute bottom-2 left-0 -translate-x-1/2 whitespace-nowrap rounded bg-ink/85 px-1 text-[10px] font-semibold text-amber sm:text-[11px]">{p.label}</span>
          </span>
        ))}

      {portal && (
        <span className="pointer-events-none absolute z-[5]" style={{ left: `${portal.x}%`, top: `${portal.y}%` }}>
          <span
            className={cn(
              "absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 bg-ink/90",
              portalCurrent ? "border-gold text-gold-2" : "border-arcane/80 text-arcane",
            )}
          >
            {portalCurrent && <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-gold/50" />}
            <DoorOpen className="h-3.5 w-3.5" />
          </span>
          <span className="absolute left-4 top-0 -translate-y-1/2 whitespace-nowrap rounded bg-ink/85 px-1 text-[10px] font-semibold text-arcane sm:text-[11px]">Entrance</span>
        </span>
      )}

      {v.links
        ?.filter((l) => l.map === map.id)
        .map((l) => {
          const left = l.side === "left";
          return (
            // A row across the map at the link's height. The pill starts at the link point (or ends there, with side
            // "left"), and stops at the map's edge when it would run off it (its box is the rest of the row, but never
            // narrower than the pill). On a map narrower than 36rem (a phone, or the desktop side column) labels don't fit beside each other: the
            // button shrinks to a round arrow centred on the link point; the floor's name shows on hover or keyboard
            // focus (raised above the step markers), and stays in its label and the tabs.
            <div
              key={`${l.to}:${l.id ?? ""}`}
              className={cn(
                "pointer-events-none absolute inset-x-0 z-10 flex -translate-y-1/2 focus-within:z-30 hover:z-30",
                left ? "justify-start" : "justify-end",
              )}
              style={{ top: `${l.y}%` }}
            >
              <div className={cn("flex min-w-max", left && "justify-end")} style={{ width: `${left ? l.x : 100 - l.x}%` }}>
                <button
                  type="button"
                  onClick={() => onSwitch(l.to)}
                  aria-label={l.label}
                  title={l.label}
                  className={cn(
                    "group pointer-events-auto flex items-center gap-1 whitespace-nowrap rounded-full border border-arcane/70 bg-ink/90 p-1 font-semibold text-arcane transition-colors hover:bg-stone-2 hover:px-2 hover:py-0.5 focus-visible:px-2 focus-visible:py-0.5 @xl:translate-x-0 @xl:py-0.5",
                    left ? "translate-x-1/2" : "-translate-x-1/2",
                    size === "sm" ? "text-[10px] @xl:px-1.5" : "text-[11px] @xl:px-2",
                  )}
                >
                  <span className="hidden group-hover:inline group-focus-visible:inline @xl:inline">{l.label}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}

      {markers
        .filter((m) => m.map === map.id)
        .map((m) => {
          const isCurrent = m.items.some((it) => it.id === current);
          const allDone = m.items.every((it) => done.has(it.id));
          const boss = m.items.some((it) => it.step.kind === "boss");
          const optional = m.items.every((it) => it.step.optional);
          const target = m.items.find((it) => !done.has(it.id)) ?? m.items[0];
          const label = m.items.map((it) => `Step ${it.n}: ${it.step.title}${done.has(it.id) ? " (done)" : ""}`).join(" · ");
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => onSelect?.(target.id)}
              className={cn(
                "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 font-bold tabular-nums shadow-[0_0_0_2px_rgba(14,12,10,0.7)] transition-transform hover:z-30 hover:scale-110",
                pinSize,
                isCurrent ? "z-20 border-gold bg-gold text-ink" : "z-10 bg-ink/90",
                !isCurrent && (allDone ? "border-fel text-fel" : boss ? "border-blood text-parch" : "border-gold text-gold-2"),
                optional && !isCurrent && "border-dashed",
              )}
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
              aria-label={label}
              title={label}
            >
              {isCurrent && <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-gold/60" aria-hidden />}
              {m.items.map((it) => it.n).join("·")}
            </button>
          );
        })}
    </div>
  );
}

/**
 * The route drawn on the dungeon map: numbered pins in route order, lines between them (dashed for
 * shortcuts and side trips), floor tabs, and a full-screen view. `current` gets the "you are here" pin.
 */
export function RouteMap({
  visuals: v,
  steps,
  doneIds,
  current,
  onSelect,
  size = "md",
  className,
}: {
  visuals: DungeonMaps;
  steps: MapStep[];
  doneIds: string[];
  current?: string;
  onSelect?: (id: string) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const done = useMemo(() => new Set(doneIds), [doneIds]);
  const segs = useMemo(() => buildSegments(v, steps, done), [v, steps, done]);
  const markers = useMemo(() => buildMarkers(v, steps), [v, steps]);
  const [chosen, setChosen] = useState<{ map: string; current?: string } | null>(null);
  const [big, setBig] = useState(false);

  const currentMap = current ? v.pins[current]?.map : undefined;
  const active = (chosen && chosen.current === current ? chosen.map : undefined) ?? currentMap ?? v.maps[0]?.id;
  const map = v.maps.find((m) => m.id === active) ?? v.maps[0];
  const firstPinned = steps.findIndex((s) => v.pins[s.id]);
  const ci = current ? steps.findIndex((s) => s.id === current) : -1;
  const portalCurrent = ci > -1 && ci < firstPinned;
  const hasOptional = steps.some((s) => s.optional && v.pins[s.id]);
  const hasShortcut = segs.some((sg) => sg.style === "shortcut");
  const hasLinks = (v.links?.length ?? 0) > 0;
  const pick = (id: string) => setChosen({ map: id, current });

  useEffect(() => {
    if (!big) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setBig(false);
    };
    window.addEventListener("keydown", onKey, true);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = overflow;
    };
  }, [big]);

  if (!map) return null;

  const tabs = v.maps.length > 1 && (
    <div role="tablist" aria-label="Map floor" className="grid grid-cols-2 gap-1 rounded-lg border border-edge bg-stone-2 p-1 text-xs sm:flex sm:flex-wrap">
      {v.maps.map((m) => {
        const nums = steps.flatMap((s, i) => (v.pins[s.id]?.map === m.id ? [i + 1] : []));
        return (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === map.id}
            onClick={() => pick(m.id)}
            className={cn(
              "rounded-md px-2.5 py-1.5 font-semibold leading-snug transition-colors odd:last:col-span-2 sm:flex-auto sm:whitespace-nowrap",
              m.id === map.id ? "bg-stone-3 text-parch" : "text-parch-2 hover:text-parch",
            )}
          >
            {m.label}
            {nums.length > 0 && (
              <span className="block font-normal text-dim sm:ml-1.5 sm:inline">
                {nums[0] === nums[nums.length - 1] ? `step ${nums[0]}` : `steps ${nums[0]}–${nums[nums.length - 1]}`}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  const canvas = (s: CanvasProps["size"]) => (
    <MapCanvas
      map={map}
      v={v}
      segs={segs}
      markers={markers}
      done={done}
      current={current}
      portalCurrent={portalCurrent}
      size={s}
      onSelect={(id) => {
        setBig(false);
        onSelect?.(id);
      }}
      onSwitch={pick}
    />
  );

  return (
    <div className={className}>
      {tabs && <div className="mb-2">{tabs}</div>}
      <div className="relative">
        {canvas(size)}
        <button
          type="button"
          onClick={() => setBig(true)}
          className="absolute right-2 top-2 z-30 rounded-md border border-edge bg-ink/85 p-1.5 text-parch-2 transition-colors hover:text-parch"
          aria-label="Open the map full screen"
          title="Full screen"
        >
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-dim">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-[3px] w-5 rounded bg-gold" /> Route
        </span>
        {hasShortcut && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 border-t-[3px] border-dashed border-arcane" /> Shortcut
          </span>
        )}
        {hasOptional && (
          <span className="inline-flex items-center gap-1.5">
            <span className="w-5 border-t-2 border-dotted border-parch-2" /> Optional
          </span>
        )}
        <span>Tap a number to open that step{hasLinks && ", an arrow to change floor"}.</span>
        <span className="ml-auto">
          Map:{" "}
          <a href={map.credit.url} target="_blank" rel="noreferrer" className="underline-offset-2 hover:text-parch-2 hover:underline">
            {map.credit.by}
          </a>
        </span>
      </div>

      {big &&
        createPortal(
          <div role="dialog" aria-modal="true" aria-label={`Map: ${map.label}`} className="fixed inset-0 z-[100] flex flex-col bg-ink/95">
            <div className="flex items-center gap-3 border-b border-edge px-3 py-2 sm:px-6">
              <div className="min-w-0 flex-1">{tabs || <p className="text-sm font-semibold text-parch">{map.label}</p>}</div>
              <button type="button" onClick={() => setBig(false)} className="btn-ghost p-2" aria-label="Close the map">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-auto p-3 sm:p-6">
              <div className="mx-auto" style={{ width: `max(52rem, min(100%, calc((100vh - 8rem) * ${map.width / map.height})))` }}>
                {canvas("lg")}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
