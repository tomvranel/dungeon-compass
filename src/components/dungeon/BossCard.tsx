import { Shield, HeartPulse, Crosshair, Users, Zap, MapPin } from "lucide-react";
import type { Boss, ItemMeta, LootItem, Role } from "@/lib/types";
import { ItemLink } from "@/components/ItemLink";
import { WhLink } from "@/components/WhLink";
import { cn } from "@/lib/cn";

const KIND_BADGE: Record<Boss["kind"], { label: string; cls: string } | null> = {
  boss: null,
  final: { label: "Final boss", cls: "border-blood/50 bg-blood/10 text-blood" },
  optional: { label: "Optional", cls: "border-edge-2 border-dashed text-parch-2" },
  rare: { label: "Rare spawn", cls: "border-q4/50 bg-q4/10 text-q4" },
  event: { label: "Event boss", cls: "border-amber/50 bg-amber/10 text-amber" },
};

const DANGER = {
  high: { label: "High", cls: "bg-blood text-ink" },
  medium: { label: "Medium", cls: "bg-amber text-ink" },
  low: { label: "Low", cls: "bg-stone-3 text-parch-2" },
} as const;

export const ROLE_META: Record<Role, { label: string; Icon: typeof Shield; cls: string }> = {
  tank: { label: "Tank", Icon: Shield, cls: "text-alliance" },
  healer: { label: "Healer", Icon: HeartPulse, cls: "text-fel" },
  dps: { label: "Damage", Icon: Crosshair, cls: "text-blood" },
};

export function BossCard({
  boss,
  index,
  loot,
  metas,
}: {
  boss: Boss;
  index: number;
  loot: LootItem[];
  metas: Record<number, ItemMeta>;
}) {
  const badge = KIND_BADGE[boss.kind];
  const abilities = [...boss.abilities].sort(
    (a, b) => ["high", "medium", "low"].indexOf(a.danger) - ["high", "medium", "low"].indexOf(b.danger),
  );
  return (
    <article id={`boss-${boss.id}`} className="card scroll-mt-40 overflow-hidden lg:scroll-mt-24">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-edge bg-stone-2/50 px-5 py-4">
        <div className="min-w-0">
          <p className="kicker">Boss {index + 1}</p>
          <h3 className="h-display mt-0.5 text-xl font-semibold text-parch">
            <WhLink kind="npc" id={boss.npcId}>
              {boss.name}
            </WhLink>
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-dim">
            {boss.level && <span>Level {boss.level}</span>}
            {boss.creatureType && <span>{boss.creatureType}</span>}
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3" /> {boss.location}
            </span>
          </p>
        </div>
        {badge && <span className={cn("rounded-md border px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider", badge.cls)}>{badge.label}</span>}
      </header>

      <div className="space-y-5 p-5">
        <p className="text-parch-2">{boss.summary}</p>
        {boss.trigger && (
          <p className="rounded-lg border border-amber/30 bg-amber/[0.07] px-3 py-2 text-sm text-parch-2">
            <span className="font-semibold text-amber">How it starts: </span>
            {boss.trigger}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          {abilities.length > 0 && (
            <div>
              <h4 className="kicker mb-2 flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5" /> Abilities
              </h4>
              <ul className="space-y-3">
                {abilities.map((a, ai) => (
                  <li key={`${a.name}-${ai}`} className="rounded-lg border border-edge bg-night/50 p-3">
                    <div className="flex items-center gap-2">
                      <span className={cn("rounded px-1.5 py-0.5 text-[10px] font-bold uppercase", DANGER[a.danger].cls)}>
                        {DANGER[a.danger].label}
                      </span>
                      <span className="font-semibold text-parch">
                        <WhLink kind="spell" id={a.spellId}>
                          {a.name}
                        </WhLink>
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-parch-2">{a.description}</p>
                    {a.counter && (
                      <p className="mt-1.5 text-sm leading-relaxed text-fel">
                        <span className="font-semibold">Do this: </span>
                        <span className="text-parch-2">{a.counter}</span>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-5">
            {boss.strategy.length > 0 && (
              <div>
                <h4 className="kicker mb-2">How to win</h4>
                <ol className="space-y-2">
                  {boss.strategy.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-parch-2">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/15 text-[11px] font-bold text-gold">
                        {i + 1}
                      </span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {boss.adds && (
              <p className="flex gap-2 text-sm text-parch-2">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-amber" />
                <span>
                  <span className="font-semibold text-amber">Adds: </span>
                  {boss.adds}
                </span>
              </p>
            )}
            {boss.roles && Object.keys(boss.roles).length > 0 && (
              <div>
                <h4 className="kicker mb-2">By role</h4>
                <ul className="space-y-2">
                  {(Object.entries(boss.roles) as [Role, string][]).map(([role, text]) => {
                    const m = ROLE_META[role];
                    return (
                      <li key={role} className="flex gap-2 text-sm leading-relaxed text-parch-2">
                        <m.Icon className={cn("mt-0.5 h-4 w-4 shrink-0", m.cls)} aria-hidden />
                        <span>
                          <span className={cn("font-semibold", m.cls)}>{m.label}: </span>
                          {text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>

        {loot.length > 0 && (
          <div>
            <h4 className="kicker mb-2">Drops</h4>
            <ul className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
              {loot.map((l, li) => (
                <li key={`${l.itemId}-${li}`} className="flex items-center gap-2 rounded-lg border border-edge/70 bg-night/40 px-2.5 py-2">
                  <ItemLink id={l.itemId} name={l.name} meta={metas[l.itemId]} className="min-w-0 text-sm" />
                  <span className="ml-auto shrink-0 text-right text-[11px] leading-tight text-dim">
                    {l.slot}
                    <br />
                    {l.type}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </article>
  );
}
