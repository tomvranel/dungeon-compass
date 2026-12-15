import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDungeons, getDungeon } from "@/lib/dungeons";
import { RunMode } from "@/components/run/RunMode";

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
  const questFactions = Object.fromEntries(d.quests.map((q) => [q.name, q.faction]));
  return <RunMode slug={d.slug} name={d.name} steps={d.route} bosses={d.bosses} questFactions={questFactions} />;
}
