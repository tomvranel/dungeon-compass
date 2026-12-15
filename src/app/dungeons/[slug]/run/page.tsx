import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDungeons, getDungeon, questFactionMap } from "@/lib/dungeons";
import { RunMode } from "@/components/run/RunMode";
import { getVisuals } from "@/data/visuals";

export function generateStaticParams() {
  return getAllDungeons().map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/dungeons/[slug]/run">): Promise<Metadata> {
  const { slug } = await params;
  const d = getDungeon(slug);
  if (!d) return {};
  return {
    title: `${d.name}: run mode`,
    description: `Step-by-step, one screen at a time: ${d.name} route, objectives and boss tactics.`,
    robots: { index: false },
  };
}

// Prerendered per dungeon; see the note on the guide page.
export const instant = false;

export default async function RunPage({ params }: PageProps<"/dungeons/[slug]/run">) {
  const { slug } = await params;
  const d = getDungeon(slug);
  if (!d) notFound();
  const questFactions = questFactionMap(d);
  return <RunMode slug={d.slug} name={d.name} steps={d.route} bosses={d.bosses} questFactions={questFactions} visuals={getVisuals(d.slug)} />;
}
