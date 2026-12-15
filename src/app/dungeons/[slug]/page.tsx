import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Play,
  Users,
  Skull,
  ScrollText,
  Clock,
  MapPin,
  Trophy,
  KeyRound,
  BadgeCheck,
  Package,
  Footprints,
  Sparkles,
  Timer,
  Puzzle,
  Wand2,
  Mountain,
  CircleDot,
  TriangleAlert,
  ExternalLink,
  ChevronRight,
  Lightbulb,
  Info,
  type LucideIcon,
} from "lucide-react";
import { getAllDungeons, getDungeon, getWings, questCount, questFactionMap } from "@/lib/dungeons";
import { itemMeta } from "@/lib/items";
import type { ItemMeta, Mechanic, Requirement, Role } from "@/lib/types";
import { DifficultyPips, LevelPill, NewBadge, TagChip } from "@/components/Badges";
import { BossCard, ROLE_META } from "@/components/dungeon/BossCard";
import { RouteTimeline } from "@/components/dungeon/RouteTimeline";
import { LootTable } from "@/components/dungeon/LootTable";
import { QuestList } from "@/components/dungeon/QuestList";
import { GettingThere } from "@/components/dungeon/GettingThere";
import { getVisuals } from "@/data/visuals";
import { SectionNav, type NavItem } from "@/components/dungeon/SectionNav";
import { WhLink } from "@/components/WhLink";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return getAllDungeons().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dungeons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDungeon(slug);
  if (!d) return {};
  const title = `${d.name} guide (levels ${d.levels.min}–${d.levels.max})`;
  const description = `${d.summary} Route, shortcuts, quests, boss tactics and loot for ${d.name} in WoW: Forever.`;
  return { title, description, alternates: { canonical: `/dungeons/${d.slug}` }, openGraph: { title, description } };
}

const REQ_ICON: Record<Requirement["kind"], LucideIcon> = {
  key: KeyRound,
  attunement: BadgeCheck,
  item: Package,
  quest: ScrollText,
  level: Trophy,
  other: CircleDot,
};

const MECH_ICON: Record<Mechanic["kind"], LucideIcon> = {
  escort: Footprints,
  unlock: KeyRound,
  event: Sparkles,
  item: Package,
  timed: Timer,
  puzzle: Puzzle,
  summon: Wand2,
  environment: Mountain,
  other: CircleDot,
};

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 pt-12 first:pt-2 lg:scroll-mt-16">
      <h2 className="section-title">{title}</h2>
      {intro && <p className="mt-1 max-w-3xl text-sm text-dim">{intro}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

// Every guide is prerendered at build time and depends entirely on the URL. Rendering it directly
// (instead of behind Suspense) keeps the full guide inline in the static HTML, which is better for
// search engines and slow connections; client navigations just fetch the prerendered payload.
export const instant = false;

export default async function DungeonPage({ params }: PageProps<"/dungeons/[slug]">) {
  const { slug } = await params;
  const d = getDungeon(slug);
  if (!d) notFound();

  const wings = getWings(d);
  const all = getAllDungeons();
  const idx = all.findIndex((x) => x.slug === d.slug);
  const prev = all[idx - 1];
  const next = all[idx + 1];

  // Item metadata for this page only (keeps the client payload small).
  const ids = new Set<number>();
  d.loot.forEach((l) => ids.add(l.itemId));
  d.quests.forEach((q) => q.rewards?.forEach((r) => r.itemId && ids.add(r.itemId)));
  const metas: Record<number, ItemMeta> = {};
  ids.forEach((id) => {
    const m = itemMeta(id);
    if (m) metas[id] = m;
  });

  const questFactions = questFactionMap(d);
  const visuals = getVisuals(d.slug);
  const bossLite = d.bosses.map((b) => ({ id: b.id, name: b.name, kind: b.kind }));
  const routeOrder = d.route.flatMap((s) => s.bossIds ?? []);
  const bossesInOrder = [...d.bosses].sort((a, b) => {
    const ia = routeOrder.indexOf(a.id);
    const ib = routeOrder.indexOf(b.id);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });
  const qa = questCount(d, "alliance");
  const qh = questCount(d, "horde");
  const tipsByRole = (["all", "tank", "healer", "dps"] as const)
    .map((r) => ({ role: r, tips: d.tips.filter((t) => t.role === r) }))
    .filter((g) => g.tips.length);

  const nav: NavItem[] = [
    { id: "overview", label: "Overview" },
    { id: "getting-there", label: "Getting there" },
    { id: "before-you-go", label: "Before you go" },
    { id: "route", label: "Route", count: d.route.length },
    { id: "bosses", label: "Bosses", count: d.bosses.length },
    { id: "loot", label: "Loot", count: d.loot.length },
    { id: "quests", label: "Quests", count: d.quests.length },
    { id: "watch-out", label: "Watch out & tips" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${d.name}: WoW: Forever dungeon guide`,
    description: d.summary,
    dateModified: d.updated,
    url: `${SITE.url}/dungeons/${d.slug}`,
    publisher: { "@type": "Organization", name: SITE.name },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Header */}
      <header className="pb-6 pt-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-xs text-dim">
          <Link href="/" className="hover:text-parch">
            Dungeons
          </Link>
          <ChevronRight className="h-3 w-3" />
          {d.complex && (
            <>
              <span>{d.complex.name}</span>
              <ChevronRight className="h-3 w-3" />
            </>
          )}
          <span className="text-parch-2">{d.complex ? d.complex.wing : d.name}</span>
        </nav>

        {wings.length > 1 && (
          <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto">
            {wings.map((w) => (
              <Link
                key={w.slug}
                href={`/dungeons/${w.slug}`}
                className={cn("chip whitespace-nowrap", w.slug === d.slug ? "border-gold/60 text-gold-2" : "hover:text-parch")}
                aria-current={w.slug === d.slug ? "page" : undefined}
              >
                {w.complex?.wing} <span className="tabular-nums text-dim">{w.levels.min}–{w.levels.max}</span>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <LevelPill min={d.levels.min} max={d.levels.max} className="text-sm" />
              {d.isNew && <NewBadge />}
              <span className="text-sm text-dim">{d.abbr}</span>
            </div>
            <h1 className="h-display mt-3 text-4xl font-bold leading-tight text-parch sm:text-5xl">{d.name}</h1>
            <p className="mt-4 text-lg leading-relaxed text-parch-2">{d.summary}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/dungeons/${d.slug}/run`} className="btn-primary">
              <Play className="h-4 w-4" /> Start run mode
            </Link>
            <a href="#route" className="btn-ghost">
              See the route
            </a>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-3 lg:grid-cols-6">
          {[
            { Icon: MapPin, k: "Where", v: d.zone },
            { Icon: Users, k: "Group", v: `${d.groupSize} players` },
            { Icon: Skull, k: "Bosses", v: String(d.bosses.length) },
            {
              Icon: ScrollText,
              k: "Quests",
              v: qa === qh ? String(qa) : `${qa} Alliance · ${qh} Horde`,
            },
            { Icon: Clock, k: "Run time", v: d.estMinutes ? `${d.estMinutes[0]}–${d.estMinutes[1]} min` : "—" },
            { Icon: TriangleAlert, k: "For new players", v: <DifficultyPips value={d.newPlayerDifficulty} showLabel /> },
          ].map((f) => (
            <div key={f.k} className="bg-stone px-4 py-3">
              <dt className="kicker flex items-center gap-1.5">
                <f.Icon className="h-3.5 w-3.5" /> {f.k}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-parch">{f.v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <SectionNav items={nav} variant="bar" />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-w-0">
          <Section id="overview" title="Overview">
            {d.classicSources && (
              <div className="card mb-4 flex gap-3 border-arcane/30 bg-arcane/[0.06] p-4 text-sm leading-relaxed text-parch-2">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-arcane" aria-hidden />
                <p>
                  <span className="font-semibold text-parch">Built from Classic-era guides.</span> {d.name} wasn’t open
                  in the WoW: Forever beta, so this guide follows guides written for original Classic. Expect some
                  differences in Forever, and treat anything marked Classic tip as unconfirmed.
                </p>
              </div>
            )}
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
              <div className="card p-5">
                <p className="kicker mb-3">What to know</p>
                <ul className="space-y-3">
                  {d.atAGlance.map((t, i) => (
                    <li key={i} className="flex gap-3 leading-relaxed text-parch-2">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-gold" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-4">
                {d.legacy && (
                  <div className="card border-q4/30 bg-q4/[0.05] p-5">
                    <p className="kicker mb-2 flex items-center gap-1.5 text-q4">
                      <Trophy className="h-3.5 w-3.5" /> Legacy: {d.legacy.challenge}
                    </p>
                    <p className="text-sm leading-relaxed text-parch-2">{d.legacy.requirement}</p>
                    <Link href="/legacy" className="mt-2 inline-block text-xs font-semibold text-q4 hover:underline">
                      Track your Spelunker progress →
                    </Link>
                  </div>
                )}
                <div className="card p-5">
                  <p className="kicker mb-2">Levels</p>
                  <ul className="space-y-1 text-sm text-parch-2">
                    <li>Looking for Group range: <span className="font-semibold text-parch">{d.levels.min}–{d.levels.max}</span></li>
                    {d.levels.minEntry && <li>Minimum level to enter: <span className="font-semibold text-parch">{d.levels.minEntry}</span></li>}
                    {d.levels.mobs && <li>Regular enemies: <span className="font-semibold text-parch">{d.levels.mobs}</span></li>}
                    {d.levels.bosses && <li>Bosses: <span className="font-semibold text-parch">{d.levels.bosses}</span></li>}
                  </ul>
                  {d.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {d.tags.map((t) => (
                        <TagChip key={t} tag={t} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {d.mechanics.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 text-lg font-semibold text-parch">Special mechanics in this dungeon</h3>
                <ul className="grid gap-3 md:grid-cols-2">
                  {d.mechanics.map((m, i) => {
                    const Icon = MECH_ICON[m.kind] ?? CircleDot;
                    const stepNo = m.stepId ? d.route.findIndex((s) => s.id === m.stepId) + 1 : 0;
                    return (
                      <li key={i} className="card flex gap-3 p-4">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10">
                          <Icon className="h-4 w-4 text-gold" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-2 font-semibold text-parch">
                            {m.title}
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">{m.kind}</span>
                            {m.optional && <span className="text-[10px] font-semibold uppercase tracking-wider text-dim">· optional</span>}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-parch-2">{m.description}</p>
                          {stepNo > 0 && (
                            <a href={`#step-${m.stepId}`} className="mt-1.5 inline-block text-xs font-semibold text-gold hover:underline">
                              Happens at step {stepNo} →
                            </a>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </Section>

          <Section id="getting-there" title="Getting there">
            <GettingThere data={d.gettingThere} name={d.name} photos={visuals?.entrance} />
          </Section>

          <Section
            id="before-you-go"
            title="Before you go"
            intro="Keys, attunements and items to sort out first. Quest pickups are listed under Quests and pinned on the route."
          >
            {d.requirements.length === 0 ? (
              <p className="card p-5 text-parch-2">No keys, attunements or special items needed. Just bring a group.</p>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {d.requirements.map((r, i) => {
                  const Icon = REQ_ICON[r.kind] ?? CircleDot;
                  return (
                    <li key={i} className="card p-4">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/30 bg-gold/10">
                          <Icon className="h-4 w-4 text-gold" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-2 font-semibold text-parch">
                            {r.itemId ? (
                              <a href={`https://www.wowhead.com/forever/item=${r.itemId}`} target="_blank" rel="noreferrer" className="hover:underline">
                                {r.name}
                              </a>
                            ) : (
                              r.name
                            )}
                            <span
                              className={cn(
                                "rounded px-1.5 py-0.5 text-[10px] font-bold uppercase",
                                r.mandatory ? "bg-blood/90 text-ink" : "bg-stone-3 text-parch-2",
                              )}
                            >
                              {r.mandatory ? "Required" : "Optional"}
                            </span>
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-parch-2">
                            <span className="font-semibold text-parch">Opens: </span>
                            {r.unlocks}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-parch-2">
                            <span className="font-semibold text-parch">How to get it: </span>
                            {r.howToGet}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </Section>

          <Section
            id="route"
            title="The route"
            intro="Follow the steps in order. Tick a step's circle when it's done and tick objectives as you finish them. Your progress is saved in this browser."
          >
            <RouteTimeline slug={d.slug} steps={d.route} bosses={bossLite} questFactions={questFactions} visuals={visuals} />
          </Section>

          <Section id="bosses" title="Bosses" intro="Abilities are sorted by how likely they are to wipe your group.">
            <div className="space-y-5">
              {bossesInOrder.map((b, i) => (
                <BossCard key={b.id} boss={b} index={i} loot={d.loot.filter((l) => l.source.bossId === b.id)} metas={metas} />
              ))}
            </div>
          </Section>

          <Section id="loot" title="Loot">
            {d.loot.length ? (
              <LootTable loot={d.loot} bosses={bossLite} metas={metas} maxLevel={d.levels.max} />
            ) : (
              <p className="card p-5 text-sm text-dim">No loot table yet.</p>
            )}
          </Section>

          <Section id="quests" title="Quests">
            <QuestList quests={d.quests} metas={metas} />
          </Section>

          <Section id="watch-out" title="Watch out for">
            {d.dangers.length > 0 && (
              <ul className="grid gap-3 md:grid-cols-2">
                {d.dangers.map((x, i) => (
                  <li key={i} className="card p-4">
                    <p className="flex items-center gap-2 font-semibold text-parch">
                      <TriangleAlert className="h-4 w-4 text-blood" aria-hidden />
                      <WhLink kind="npc" id={x.npcId}>
                        {x.name}
                      </WhLink>
                    </p>
                    {x.where && <p className="mt-0.5 text-xs text-dim">{x.where}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-parch-2">{x.threat}</p>
                    <p className="mt-1.5 text-sm leading-relaxed">
                      <span className="font-semibold text-fel">Do this: </span>
                      <span className="text-parch-2">{x.counter}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}

            {tipsByRole.length > 0 && (
              <div className="mt-8">
                <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-parch">
                  <Lightbulb className="h-5 w-5 text-gold" /> Tips
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {tipsByRole.map(({ role, tips }) => {
                    const m = role === "all" ? null : ROLE_META[role as Role];
                    return (
                      <div key={role} className="card p-4">
                        <p className={cn("kicker mb-2 flex items-center gap-1.5", m?.cls)}>
                          {m ? <m.Icon className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
                          {m ? m.label : "Everyone"}
                        </p>
                        <ul className="space-y-2">
                          {tips.map((t, i) => (
                            <li key={i} className="text-sm leading-relaxed text-parch-2">
                              {t.text}
                              {t.fromClassic && (
                                <span className="ml-1.5 rounded border border-edge-2 px-1 text-[10px] text-dim" title="Known from original Classic. Not yet confirmed in Forever.">
                                  Classic tip
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </Section>

          <section className="mt-12 rounded-xl border border-edge/70 bg-night/50 p-5 text-sm text-dim">
            <p>
              <span className="font-semibold text-parch-2">Sources.</span> Compiled from community guides and checked
              against each other on {d.updated}. Details can change with hotfixes.
            </p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {d.sources.map((s, si) => (
                <li key={`${s.url}-${si}`}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-parch">
                    {s.label} <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              Found something wrong or out of date?{" "}
              <a
                className="link"
                href={`${SITE.repo}/issues/new?title=${encodeURIComponent(`[${d.name}] `)}`}
                target="_blank"
                rel="noreferrer"
              >
                Report it on GitHub
              </a>
              .
            </p>
          </section>

          <nav aria-label="Other dungeons" className="mt-8 grid gap-3 sm:grid-cols-2">
            {prev ? (
              <Link href={`/dungeons/${prev.slug}`} className="card card-hover p-4">
                <span className="kicker">← Lower level</span>
                <span className="mt-1 block font-semibold text-parch">{prev.name}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/dungeons/${next.slug}`} className="card card-hover p-4 text-right">
                <span className="kicker">Higher level →</span>
                <span className="mt-1 block font-semibold text-parch">{next.name}</span>
              </Link>
            )}
          </nav>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <SectionNav items={nav} variant="sidebar" />
            <Link href={`/dungeons/${d.slug}/run`} className="btn-primary w-full">
              <Play className="h-4 w-4" /> Run mode
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
