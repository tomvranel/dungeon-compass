/**
 * Canonical origin used for metadata, the sitemap and robots.txt (server-side only).
 * NEXT_PUBLIC_SITE_URL wins if set; on Vercel it falls back to the project's production domain,
 * which becomes the custom domain automatically once one is connected (after the next deploy).
 */
function siteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const SITE = {
  name: "Dungeon Compass",
  tagline: "Know the dungeon before you pull",
  description:
    "Routes, shortcuts, quest objectives, boss mechanics and loot for every WoW: Forever dungeon, written for players running them for the first time.",
  url: siteUrl(),
  repo: "https://github.com/tomvranel/dungeon-compass",
};
