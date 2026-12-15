"use client";

import { ScrollText, MapPin, CornerDownRight, Link2, Gift, Info } from "lucide-react";
import type { ItemMeta, Quest } from "@/lib/types";
import { useFaction, useHydrated } from "@/lib/store";
import { FactionBadge } from "@/components/Badges";
import { FactionToggle } from "@/components/FactionToggle";
import { ItemLink } from "@/components/ItemLink";
import { WhLink } from "@/components/WhLink";
import { cn } from "@/lib/cn";

function QuestCard({ q, metas }: { q: Quest; metas: Record<number, ItemMeta> }) {
  return (
    <li className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <h4 className="flex items-center gap-2 font-semibold text-parch">
          <ScrollText className="h-4 w-4 shrink-0 text-amber" aria-hidden />
          <WhLink kind="quest" id={q.id} className="text-amber">
            {q.name}
          </WhLink>
        </h4>
        <div className="flex items-center gap-3 text-xs text-dim">
          <FactionBadge faction={q.faction} />
          {q.minLevel && <span>Lvl {q.minLevel}+</span>}
          {q.xp && <span className="tabular-nums">{q.xp.toLocaleString("en-US")} XP</span>}
        </div>
      </div>

      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex gap-2">
          <dt className="sr-only">Start</dt>
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dim" aria-hidden />
          <dd className="text-parch-2">
            <span className="text-dim" aria-hidden="true">Start: </span>
            <WhLink kind="npc" id={q.giverNpcId}>
              {q.giver}
            </WhLink>
            {q.shareable === false && <span className="ml-1 text-xs text-dim">(can’t be shared)</span>}
          </dd>
        </div>
        {q.prerequisite && (
          <div className="flex gap-2 rounded-lg border border-amber/25 bg-amber/[0.06] px-3 py-2">
            <dt className="sr-only">Prerequisite</dt>
            <Link2 className="mt-0.5 h-4 w-4 shrink-0 text-amber" aria-hidden />
            <dd className="text-parch-2">
              <span className="font-semibold text-amber">Before this: </span>
              {q.prerequisite}
            </dd>
          </div>
        )}
        <div>
          <dt className="kicker mb-1">Objectives</dt>
          <dd>
            <ul className="space-y-1">
              {q.objectives.map((o, i) => (
                <li key={i} className="flex gap-2 text-parch">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />
                  {o}
                </li>
              ))}
            </ul>
          </dd>
        </div>
        {q.turnIn && (
          <div className="flex gap-2">
            <dt className="sr-only">Turn in</dt>
            <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-dim" aria-hidden />
            <dd className="text-parch-2">
              <span className="text-dim" aria-hidden="true">Turn in: </span>
              {q.turnIn}
            </dd>
          </div>
        )}
        {q.notes && (
          <div className="flex gap-2">
            <dt className="sr-only">Notes</dt>
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-dim" aria-hidden />
            <dd className="text-parch-2">{q.notes}</dd>
          </div>
        )}
        {!!q.rewards?.length && (
          <div>
            <dt className="kicker mb-1.5 flex items-center gap-1.5">
              <Gift className="h-3.5 w-3.5" /> Rewards (choose one)
            </dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-2">
              {q.rewards.map((r, i) => (
                <span key={`${r.itemId ?? r.name}-${i}`} className="flex items-center gap-1.5 text-sm">
                  <ItemLink id={r.itemId} name={r.name} meta={r.itemId ? metas[r.itemId] : undefined} size="sm" />
                  {(r.slot || r.type) && <span className="text-xs text-dim">{[r.slot, r.type].filter(Boolean).join(" · ")}</span>}
                </span>
              ))}
            </dd>
          </div>
        )}
      </dl>
    </li>
  );
}

export function QuestList({ quests, metas }: { quests: Quest[]; metas: Record<number, ItemMeta> }) {
  const [faction] = useFaction();
  const hydrated = useHydrated();
  const fac = hydrated ? faction : "any";
  const visible = quests.filter((q) => fac === "any" || q.faction === "both" || q.faction === fac);
  const before = visible.filter((q) => !q.startsInside);
  const inside = visible.filter((q) => q.startsInside);
  const hidden = quests.length - visible.length;
  const totalXp = visible.reduce((n, q) => n + (q.xp ?? 0), 0);

  if (quests.length === 0) return <p className="card p-5 text-sm text-dim">No quests are tied to this dungeon.</p>;

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <FactionToggle />
        <p className="text-sm text-dim">
          {visible.length} quest{visible.length === 1 ? "" : "s"}
          {totalXp > 0 && <> · about {totalXp.toLocaleString("en-US")} XP in total</>}
          {hidden > 0 && <> · {hidden} for the other faction hidden</>}
        </p>
      </div>
      {before.length > 0 && (
        <>
          <h3 className="mb-3 text-lg font-semibold text-parch">Pick up before you go in</h3>
          <ul className={cn("grid gap-4 lg:grid-cols-2", inside.length > 0 && "mb-8")}>
            {before.map((q, i) => (
              <QuestCard key={`${q.id ?? q.name}-${q.faction}-${i}`} q={q} metas={metas} />
            ))}
          </ul>
        </>
      )}
      {inside.length > 0 && (
        <>
          <h3 className="mb-3 text-lg font-semibold text-parch">Picked up inside the dungeon</h3>
          <ul className="grid gap-4 lg:grid-cols-2">
            {inside.map((q, i) => (
              <QuestCard key={`${q.id ?? q.name}-${q.faction}-${i}`} q={q} metas={metas} />
            ))}
          </ul>
        </>
      )}
      {visible.length === 0 && <p className="card p-5 text-sm text-dim">No quests here for your faction.</p>}
    </div>
  );
}
