"use client";

import { MapPin, Plane, TriangleAlert, Navigation, Copy, Check } from "lucide-react";
import { useState } from "react";
import type { GettingThere as GT } from "@/lib/types";
import type { Img } from "@/lib/visuals";
import { useFaction, useHydrated } from "@/lib/store";
import { FactionBadge } from "@/components/Badges";
import { PhotoStrip } from "@/components/visuals/Photos";

export function GettingThere({ data, name, photos }: { data: GT; name: string; photos?: Img[] }) {
  const [faction] = useFaction();
  const hydrated = useHydrated();
  const fac = hydrated ? faction : "any";
  const [copied, setCopied] = useState(false);
  const routes = data.routes.filter((r) => fac === "any" || r.faction === "both" || r.faction === fac);
  const coords = data.entrance.coords;
  const way = coords ? `/way ${data.entrance.zone} ${coords[0]} ${coords[1]} ${name} entrance` : null;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <div className="space-y-4">
        <div className="card p-5">
          <p className="kicker mb-2 flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Entrance
          </p>
          <p className="text-lg font-semibold text-parch">
            {data.entrance.subzone ? `${data.entrance.subzone}, ` : ""}
            {data.entrance.zone}
          </p>
          {coords && (
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-gold/40 bg-gold/10 px-2 py-1 font-mono text-sm font-bold text-gold-2">
                {coords[0].toFixed(1)}, {coords[1].toFixed(1)}
              </span>
              {way && (
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(way).then(() => {
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    });
                  }}
                  className="chip hover:text-parch"
                  title="Copy a /way command for map addons like TomTom"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-fel" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? "Copied" : "Copy /way"}
                </button>
              )}
            </div>
          )}
          <p className="mt-3 leading-relaxed text-parch-2">{data.entrance.description}</p>
          {!!photos?.length && <PhotoStrip images={photos} className="mt-4" />}
        </div>

        {data.flightPaths && (data.flightPaths.alliance || data.flightPaths.horde) && (
          <div className="card p-5">
            <p className="kicker mb-3 flex items-center gap-1.5">
              <Plane className="h-3.5 w-3.5" /> Nearest flight path
            </p>
            <ul className="space-y-2 text-sm">
              {data.flightPaths.alliance && (fac === "any" || fac === "alliance") && (
                <li className="flex gap-3">
                  <FactionBadge faction="alliance" className="w-20 shrink-0" />
                  <span className="text-parch-2">{data.flightPaths.alliance}</span>
                </li>
              )}
              {data.flightPaths.horde && (fac === "any" || fac === "horde") && (
                <li className="flex gap-3">
                  <FactionBadge faction="horde" className="w-20 shrink-0" />
                  <span className="text-parch-2">{data.flightPaths.horde}</span>
                </li>
              )}
            </ul>
          </div>
        )}

        {!!data.warnings?.length && (
          <div className="rounded-xl border border-blood/30 bg-blood/[0.06] p-5">
            <p className="kicker mb-2 flex items-center gap-1.5 text-blood">
              <TriangleAlert className="h-3.5 w-3.5" /> On the way
            </p>
            <ul className="space-y-2 text-sm text-parch-2">
              {data.warnings.map((w, i) => (
                <li key={i} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blood" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {routes.map((r, i) => (
          <div key={i} className="card p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-semibold text-parch">
                <Navigation className="h-4 w-4 text-gold" /> From {r.from}
              </p>
              <FactionBadge faction={r.faction} />
            </div>
            <ol className="space-y-2.5">
              {r.steps.map((s, si) => (
                <li key={si} className="flex gap-3 text-sm leading-relaxed text-parch-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-edge-2 text-[11px] font-bold text-gold">
                    {si + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
        {routes.length === 0 && <p className="card p-5 text-sm text-dim">No travel notes for your faction yet.</p>}
      </div>
    </div>
  );
}
