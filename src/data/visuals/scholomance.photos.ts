import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Scholomance. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Mists of Pandaria rebuilt the dungeon in 2012, so later screenshots show different rooms.
 *
 * Some Warcraft Wiki files have since been replaced by newer screenshots. The comment above each
 * entry names the exact file or revision that was used and who first uploaded it.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2008-08-18 ("An overview of Caer Darrow."), uploader not recorded:
    // https://warcraft.wiki.gg/images/archive/20080818201208%21Caer_Darrow.jpg
    {
      src: "/visuals/scholomance/entrance-caer-darrow.webp",
      width: 1280,
      height: 1024,
      alt: "Aerial view of Caer Darrow: a walled town with square towers and a castle keep at the far end.",
      caption: "Caer Darrow from above. Scholomance is the keep at the far end.",
      marks: [{ x: 56, y: 14, label: "Scholomance" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Caer_Darrow.jpg" },
    },
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Eva-Sarkhoff.jpg
    {
      src: "/visuals/scholomance/entrance-door.webp",
      width: 1400,
      height: 788,
      alt: "Stone steps up to a gateway with a raised portcullis and a Scourge banner; the ghost Eva Sarkhoff stands by the house next to it.",
      caption: "The Scholomance door is up these steps. Eva Sarkhoff waits just outside.",
      marks: [
        { x: 10, y: 48, label: "Door" },
        { x: 62, y: 64, label: "Eva Sarkhoff" },
      ],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
    },
  ],
  steps: {
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Deed-to-Southshore.jpg
    s2: [
      {
        src: "/visuals/scholomance/s2-deed-southshore.webp",
        width: 1400,
        height: 788,
        alt: "A dark hall with a long table at the back; a rolled scroll lies on it next to a robed student.",
        caption: "The Deed to Southshore is the scroll on this table in the Reliquary.",
        marks: [{ x: 54, y: 45, label: "Deed" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Kirtonos-the-Herald.jpg
    s3: [
      {
        src: "/visuals/scholomance/s3-brazier.webp",
        width: 1400,
        height: 788,
        alt: "A wooden balcony floor with an ornate iron railing; a small brazier stands on the floor by the railing.",
        caption: "The Brazier of the Herald by the balcony railing, where you summon Kirtonos.",
        marks: [{ x: 49, y: 59, label: "Brazier" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Deed-to-Tarren-Mill.jpg
    s4: [
      {
        src: "/visuals/scholomance/s4-deed-tarren-mill.webp",
        width: 1400,
        height: 788,
        alt: "A library corner with bookshelves and a table piled with books; a rolled scroll lies at the table's edge.",
        caption: "The Deed to Tarren Mill is the scroll on this corner table.",
        marks: [{ x: 45, y: 59, label: "Deed" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Plagued-Hatchlings.jpg
    s5: [
      {
        src: "/visuals/scholomance/s5-hatchlings.webp",
        width: 1400,
        height: 788,
        alt: "A large stone hall with two purple rugs and cobwebs, its floor covered in small undead whelps.",
        caption: "The whelp room with the purple rugs, full of Plagued Hatchlings.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2008-01-16 (the old room; File:Viewing Room 5.0.jpg is the 2012 one):
    // https://warcraft.wiki.gg/images/The_Viewing_Room.jpg
    s8: [
      {
        src: "/visuals/scholomance/s8-viewing-room.webp",
        width: 800,
        height: 600,
        alt: "A wide hall with stone pillars and beams, bones on the floor and robed students standing around.",
        caption: "The Viewing Room. The students here are neutral and leave you alone.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:The_Viewing_Room.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Deed-to-Brill.jpg
    s9: [
      {
        src: "/visuals/scholomance/s9-deed-brill.webp",
        width: 1400,
        height: 788,
        alt: "A stone ledge at the foot of a carved pillar with a rolled scroll on it; shelves with green candles behind.",
        caption: "The Deed to Brill sits on this ledge by the western wall.",
        marks: [{ x: 48, y: 64, label: "Deed" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Scholomance-Quests-Deed-to-Caer-Darrow.jpg
    s11: [
      {
        src: "/visuals/scholomance/s11-deed-caer-darrow.webp",
        width: 1400,
        height: 788,
        alt: "A stone slab with a rolled scroll on it in a dim, green-lit room, with two armored figures nearby.",
        caption: "The Deed to Caer Darrow lies on this slab in Lord Alexei's room.",
        marks: [{ x: 48, y: 63, label: "Deed" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scholomance-quests/" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2008-01-16 (only revision before the 2023 wiki move):
    // https://warcraft.wiki.gg/images/Headmaster%27s_Study.jpg
    s12: [
      {
        src: "/visuals/scholomance/s12-headmasters-study.webp",
        width: 800,
        height: 600,
        alt: "A tall stone hall with a purple rug and braziers, a closed door in the far wall and stairs rising on the right.",
        caption: "The last hall, where Gandling appears. Ranged can stand on the stairs.",
        marks: [
          { x: 44, y: 52, label: "Side room" },
          { x: 85, y: 64, label: "Stairs" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Headmaster%27s_Study.jpg" },
      },
    ],
  },
};

export default photos;
