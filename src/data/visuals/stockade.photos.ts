import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for The Stockade. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * the 2010 Cataclysm revamp filled the prison with new bosses (Hogger among them).
 *
 * The comment above each entry names the exact file. warcraft.wiki.gg lists its older files as uploaded
 * in October 2023, when it imported them; the original WoWWiki upload date comes from the same file's
 * history on Wowpedia (wowpedia.fandom.com).
 */
const photos: DungeonPhotos = {
  entrance: [
    // First uploaded to WoWWiki on 2007-05-09 (only revision): https://warcraft.wiki.gg/images/Stockades.jpg
    {
      src: "/visuals/stockade/entrance-keep.webp",
      width: 600,
      height: 450,
      alt: "A grey stone keep with a clock tower in Stormwind. A small arched door sits at its foot, next to a tall stone marked with a glowing yellow sign.",
      caption: "Look for this grey keep with a clock tower. The door is at its foot.",
      marks: [{ x: 44, y: 76, label: "Door" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Stockades.jpg" },
    },
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/the-stockade-dungeon-entrance-portal-wow-forever.webp
    {
      src: "/visuals/stockade/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "A guard hall with blue lion banners. Between armored guards, a short passage leads down to a swirling blue portal.",
      caption: "Inside, walk down past the guards into this blue portal.",
      marks: [{ x: 58, y: 62, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/the-stockade/" },
    },
  ],
};

export default photos;
