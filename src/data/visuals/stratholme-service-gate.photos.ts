import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Stratholme, Service Gate (the Undead side). Stratholme was never redesigned; these are
 * original WoW (2004-2010) or WoW Classic pictures, plus one recent wiki screenshot of a ziggurat that
 * looks the same as in the old ones. Pictures used by both halves of the city live in /visuals/stratholme/.
 *
 * Some Warcraft Wiki files have since been replaced by newer screenshots. The comment above each
 * entry names the exact file or revision that was used and who first uploaded it.
 */
const photos: DungeonPhotos = {
  entrance: [
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Eastwall-Gate-Entrance.jpg
    {
      src: "/visuals/stratholme-service-gate/entrance-eastwall-gate.webp",
      width: 1400,
      height: 788,
      alt: "A square stone gatehouse in the city wall with a dark arched opening, among dead grass and hills.",
      caption: "Stratholme's back gate, the way into the Undead side.",
      marks: [{ x: 47, y: 69, label: "Gate" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-undead/" },
    },
  ],
  steps: {
    s2: [
      // Shared with the Main Gate side. Revision of 2007-08-28, uploaded to WoWWiki by Joshmaul:
      // https://warcraft.wiki.gg/images/archive/20070828083108%21Alonsus_Chapel.jpg
      {
        src: "/visuals/stratholme/alonsus-chapel.webp",
        width: 566,
        height: 465,
        alt: "A dark chapel with a tall steeple and glowing arched windows, with undead standing in front of it.",
        caption: "Alonsus Chapel, just past the entrance. Aurius waits inside.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Alonsus_Chapel.jpg" },
      },
      // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Aurius.jpg
      {
        src: "/visuals/stratholme-service-gate/s2-aurius.webp",
        width: 1400,
        height: 788,
        alt: "A kneeling man in a candle-lit chapel with tall stained-glass windows glowing orange.",
        caption: "Aurius kneels inside the chapel. Give him the Medallion of Faith here.",
        marks: [{ x: 55, y: 61, label: "Aurius" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-undead-quests/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Supply-Crate.jpg
    s3: [
      {
        src: "/visuals/stratholme-service-gate/s3-supply-crate.webp",
        width: 1400,
        height: 788,
        alt: "A wooden crate marked with a red cross, standing against a dark brick wall by the road.",
        caption: "A Stratholme Supply Crate by the road. Loot these for holy water.",
        marks: [{ x: 53, y: 57, label: "Supply Crate" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-undead-quests/" },
      },
    ],
    s4: [
      // Uploaded by Wards on 2026-10-04 (only revision), probably a recent retail screenshot. Stratholme was
      // never redesigned, and the ziggurat matches the 2008 WoWWiki screenshots of The Gauntlet.
      // https://warcraft.wiki.gg/images/Stratholme_ziggurat.jpg
      {
        src: "/visuals/stratholme-service-gate/s4-ziggurat.webp",
        width: 1400,
        height: 1130,
        alt: "A dark ziggurat with spiked arms around a purple orb; stairs lead up to a skull-marked door, under a red sky.",
        caption: "One of the three ziggurats. The stairs lead up to its door.",
        marks: [{ x: 63, y: 67, label: "Door" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Stratholme_ziggurat.jpg" },
      },
      // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Scourge-Data.jpg
      {
        src: "/visuals/stratholme-service-gate/s4-scourge-data.webp",
        width: 1400,
        height: 788,
        alt: "A small box on the green stone floor inside a ziggurat, with robed acolytes casting nearby.",
        caption: "The Scourge Data box. It can be inside any of the three ziggurats.",
        marks: [{ x: 49.5, y: 56.5, label: "Scourge Data" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-undead-quests/" },
      },
    ],
    // Uploaded to WoWWiki by OwlBoy on 2005-08-28 (only revision before the 2023 wiki move):
    // https://warcraft.wiki.gg/images/The_slaughterhouse.jpg
    s11: [
      {
        src: "/visuals/stratholme-service-gate/s11-slaughterhouse.webp",
        width: 480,
        height: 360,
        alt: "A hulking dark building with spiked beams and a tall green-framed door at the top of a few steps, under a fiery sky.",
        caption: "The Slaughter House. Its doors open after the Mindless Undead wave.",
        marks: [{ x: 37.5, y: 74, label: "Door" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:The_slaughterhouse.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Menethils-Gift.jpg
    s12: [
      {
        src: "/visuals/stratholme-service-gate/s12-menethils-gift.webp",
        width: 1400,
        height: 788,
        alt: "A glowing red rune on the stone floor of a hall with giant skull pillars and a mounted figure behind it.",
        caption: "Menethil's Gift is the red rune on the floor. Click it after the fight.",
        marks: [{ x: 50, y: 76, label: "Menethil's Gift" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-undead-quests/" },
      },
    ],
  },
};

export default photos;
