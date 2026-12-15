import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Stratholme, Main Gate (the Living side). Stratholme was never redesigned; these are
 * original WoW (2004-2010) or WoW Classic pictures. Pictures used by both halves of the city live in
 * /visuals/stratholme/.
 *
 * Some Warcraft Wiki files have since been replaced by newer screenshots. The comment above each
 * entry names the exact file or revision that was used and who first uploaded it.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2009-06-25, uploaded to WoWWiki by DivineShadow218:
    // https://warcraft.wiki.gg/images/archive/20090625083332%21Stratholme_gates.jpg
    {
      src: "/visuals/stratholme-main-gate/entrance-bridge.webp",
      width: 1400,
      height: 875,
      alt: "A cobbled bridge leading to Stratholme's walled gate between two round towers, under an orange sky.",
      caption: "Cross the bridge to the Main Gate between the two towers.",
      marks: [{ x: 50, y: 46, label: "Main Gate" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Stratholme_gates.jpg" },
    },
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Dungeon-Entrance.jpg
    {
      src: "/visuals/stratholme-main-gate/entrance-portal.webp",
      width: 1400,
      height: 788,
      alt: "A blue swirling instance portal inside a dark stone archway in the city wall.",
      caption: "The instance portal sits inside the gate archway.",
      marks: [{ x: 55, y: 70, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living/" },
    },
  ],
  steps: {
    s6: [
      // Uploaded to WoWWiki by Varghedin on 2008-01-16 (only revision before the 2023 wiki move):
      // https://warcraft.wiki.gg/images/Festival_Lane.jpg
      {
        src: "/visuals/stratholme-main-gate/s6-festival-lane.webp",
        width: 800,
        height: 600,
        alt: "A burning city square with a stone fountain in the middle and undead citizens wandering around it.",
        caption: "Festival Lane's fountain square. The postbox stands across from the fountain.",
        marks: [{ x: 47, y: 57, label: "Fountain" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Festival_Lane.jpg" },
      },
      // Shared with the Service Gate side. Revision of 2007-08-28, uploaded to WoWWiki by Joshmaul:
      // https://warcraft.wiki.gg/images/archive/20070828083108%21Alonsus_Chapel.jpg
      {
        src: "/visuals/stratholme/alonsus-chapel.webp",
        width: 566,
        height: 465,
        alt: "A dark chapel with a tall steeple and glowing arched windows, with undead standing in front of it.",
        caption: "Alonsus Chapel on the Undead side. Aurius waits inside.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Alonsus_Chapel.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2008-01-16 (only revision before the 2023 wiki move):
    // https://warcraft.wiki.gg/images/Crusaders%27_Square.jpg
    s7: [
      {
        src: "/visuals/stratholme-main-gate/s7-crusaders-square.webp",
        width: 1024,
        height: 768,
        alt: "Stone stairs rising to the arched door of the Scarlet Bastion, Scarlet soldiers on the steps and a postbox at their foot.",
        caption: "Crusaders' Square: the Bastion door at the top of the stairs, postbox below.",
        marks: [
          { x: 27, y: 42, label: "Bastion door" },
          { x: 20, y: 55, label: "Postbox" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Crusaders%27_Square.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Postbox-Parcel.jpg
    s8: [
      {
        src: "/visuals/stratholme-main-gate/s8-postbox.webp",
        width: 1400,
        height: 788,
        alt: "A dark iron postbox on a stone base in a ruined courtyard, with a lamp post behind it.",
        caption: "A Stratholme postbox. Open three of them to bring out Postmaster Malown.",
        marks: [{ x: 48, y: 61, label: "Postbox" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Malors-Strongbox.jpg
    s9: [
      {
        src: "/visuals/stratholme-main-gate/s9-malors-strongbox.webp",
        width: 1400,
        height: 788,
        alt: "A small banded chest on the floor of a red-lit stone room, beside a wooden bench, with a fighter in red armor nearby.",
        caption: "Malor's Strongbox on the floor of his room. Loot the Medallion of Faith.",
        marks: [{ x: 56.5, y: 58, label: "Strongbox" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living-quests/" },
      },
    ],
    s11: [
      // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Scarlet-Archive.jpg
      {
        src: "/visuals/stratholme-main-gate/s11-scarlet-archive.webp",
        width: 1400,
        height: 788,
        alt: "A long wooden table in a red-lit library, with a candle, a globe, books and papers on it.",
        caption: "The Scarlet Archive lies on this table. Click it to burn the library.",
        marks: [{ x: 36, y: 57, label: "Scarlet Archive" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living-quests/" },
      },
      // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Stratholme-Quests-Unfinished-Painting.jpg
      {
        src: "/visuals/stratholme-main-gate/s11-unfinished-painting.webp",
        width: 1400,
        height: 788,
        alt: "A small framed painting on a red-lit stone wall, next to a tall wall sconce and a table with a globe.",
        caption: "The Unfinished Painting hangs on this wall in the same room.",
        marks: [{ x: 68.5, y: 53, label: "Painting" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living-quests/" },
      },
    ],
  },
};

export default photos;
