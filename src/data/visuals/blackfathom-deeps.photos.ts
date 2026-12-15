import type { DungeonPhotos, Img } from "@/lib/visuals";

/**
 * Screenshots for Blackfathom Deeps. Blizzard never redesigned it, but these are all WoW: Forever
 * pictures or screenshots from original WoW (2005-2008).
 *
 * warcraft.wiki.gg lists its older files as uploaded in October 2023, when it imported them. The original
 * WoWWiki upload dates given below come from the same files' history on Wowpedia (wowpedia.fandom.com).
 */

// From the WoW: Forever guide on Method.gg (its "how to get there" section, next to a portal screenshot
// dated 2026-10-15). Image: https://www.method.gg/images/uploads/guides/1510181-bfd-entrance.jpg
const ruins: Img = {
  src: "/visuals/blackfathom-deeps/entrance-ruins.webp",
  width: 900,
  height: 506,
  alt: "Looking down from a ruined stone temple: lit steps lead down a shaft to dark water at the bottom.",
  caption: "In the sunken ruins, take these stairs down and dive into the water.",
  marks: [{ x: 64, y: 62, label: "Dive in" }],
  credit: { by: "Method.gg", url: "https://www.method.gg/wow-forever/dungeons/blackfathom-deeps" },
};

// WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded October 2026:
// https://www.warcrafttavern.com/wp-content/uploads/2026/10/blackfathom-deeps-dungeon-entrance-portal-wow-forever.webp
const portal: Img = {
  src: "/visuals/blackfathom-deeps/entrance-portal.webp",
  width: 1200,
  height: 675,
  alt: "A dark cave lit in blue. At the back, between twisted roots, a misty blue portal glows.",
  caption: "The portal: a blue mist at the far end of the naga cave.",
  marks: [{ x: 33, y: 40, label: "Portal" }],
  credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackfathom-deeps/" },
};

const photos: DungeonPhotos = {
  entrance: [ruins, portal],
  steps: {
    s1: [
      ruins,
      // Object screenshot first uploaded to WoWWiki on 2008-04-28:
      // https://warcraft.wiki.gg/images/Sapphire_of_Aku%27Mai.jpg
      {
        src: "/visuals/blackfathom-deeps/s1-sapphire.webp",
        width: 553,
        height: 618,
        alt: "A cluster of glowing pale blue crystals growing out of a dark rock wall.",
        caption: "Sapphires of Aku'mai: blue crystals on the cave walls. Click them to collect.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Sapphire_of_Aku%27Mai.jpg" },
      },
      portal,
    ],
    // Revision of 2005-10-09 (the current file is a crop of it):
    // https://warcraft.wiki.gg/images/archive/20051009104405%21Thaelrid.jpg
    s3: [
      {
        src: "/visuals/blackfathom-deeps/s3-thaelrid.webp",
        width: 750,
        height: 563,
        alt: "A night elf in silver armor lying on the sandy floor of a cave alcove, beside a small campfire, rocks and mushrooms.",
        caption: "Argent Guard Thaelrid lies by a small campfire in an alcove off the lake.",
        marks: [{ x: 55, y: 58, label: "Thaelrid" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Thaelrid.jpg" },
      },
    ],
    // Object screenshot first uploaded to WoWWiki on 2008-04-28 (the stone was removed in patch 6.0.2):
    // https://warcraft.wiki.gg/images/Fathom_Stone.jpg
    s7: [
      {
        src: "/visuals/blackfathom-deeps/s7-fathom-stone.webp",
        width: 280,
        height: 518,
        alt: "A tall weathered standing stone carved with dark runes, in purple-lit water.",
        caption: "The Fathom Stone: a rune-carved standing stone under the water, just before Kelris's room.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Fathom_Stone.jpg" },
      },
    ],
    // First uploaded to WoWWiki on 2007-12-13: https://warcraft.wiki.gg/images/Moonshrine_Sanctum_2.jpg
    s10: [
      {
        src: "/visuals/blackfathom-deeps/s10-kelris-room.webp",
        width: 800,
        height: 600,
        alt: "A wide, dim stone hall with thick pillars and wall lamps. A golden naga statue stands on a raised platform in the middle, with robed cultists around the room.",
        caption: "Kelris's room. The four braziers stand around this naga statue in the middle.",
        marks: [{ x: 47, y: 52, label: "Statue" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Moonshrine_Sanctum_2.jpg" },
      },
    ],
  },
};

export default photos;
