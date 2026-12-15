import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Dire Maul: West. Dire Maul was never redesigned, but only original WoW (2004-2010) and
 * WoW Classic pictures are used here.
 *
 * The Warcraft Wiki files came over from WoWWiki; their original upload dates are taken from the Wowpedia
 * file history (which no longer records the uploaders). The Warcraft Tavern pictures are WoW Classic
 * screenshots: the guides say they are based on WoW Classic because the instance was not in the WoW Forever
 * beta, and the pictures were uploaded in January 2025, before WoW: Forever launched.
 *
 * The two entrance pictures are shared by the three wings and live in /visuals/dire-maul/.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Uploaded to WoWWiki on 2006-12-01 (only revision). The wiki captions it "The main entrance to Dire Maul.":
    // https://warcraft.wiki.gg/images/Dire_Maul.jpg
    {
      src: "/visuals/dire-maul/entrance-gate.webp",
      width: 600,
      height: 450,
      alt: "A misty green forest with a ruined stone gateway between two crumbling buildings. A path with two blue-lit lamp posts leads to it.",
      caption: "The main gate of the Dire Maul ruins. Go through, then up Eldreth Row.",
      marks: [{ x: 51, y: 54, label: "Gate" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Dire_Maul.jpg" },
    },
    // Broken Commons, the courtyard where all three wings start. Uploaded to WoWWiki on 2008-01-08 (only revision):
    // https://warcraft.wiki.gg/images/Broken_Commons.jpg
    {
      src: "/visuals/dire-maul/entrance-courtyard.webp",
      width: 800,
      height: 600,
      alt: "A wide paved courtyard of ruined elven buildings with purple banners on tall poles. A round arena with two rows of arches stands on the right.",
      caption: "The courtyard around The Maul arena. The West door is on its west wall.",
      marks: [{ x: 74, y: 58, label: "The Maul" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Broken_Commons.jpg" },
    },
  ],
  steps: {
    // Uploaded to WoWWiki on 2007-01-01 (only revision), described there as the pylon in the Capital Gardens:
    // https://warcraft.wiki.gg/images/Capital_Gardens_Pylon.jpg
    s2: [
      {
        src: "/visuals/dire-maul-west/s2-pylon.webp",
        width: 640,
        height: 480,
        alt: "A tall glowing blue crystal on a stone stand among bare trees, in a courtyard lined with arches. Small purple elementals stand around its base.",
        caption: "The first pylon, in the Capital Gardens. Kill all its elementals and it goes dark.",
        marks: [
          { x: 51, y: 35, label: "Pylon" },
          { x: 64, y: 71, label: "Elementals" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Capital_Gardens_Pylon.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-West-Quests-Shendralar-Ancient.jpg
    s5: [
      {
        src: "/visuals/dire-maul-west/s5-shendralar-ancient.webp",
        width: 1400,
        height: 788,
        alt: "A robed elf stands on a stone bridge with his name, Shen'dralar Ancient, above him. A blue beam of light rises on the left, and a golden archer statue stands on the right.",
        caption: "The Shen'dralar Ancient, a friendly ghost on the upper bridge. Take his quest here.",
        marks: [
          { x: 55, y: 73, label: "Ancient" },
          { x: 33, y: 44, label: "Pylon" },
        ],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-west-quests/",
        },
      },
    ],
    // Uploaded to WoWWiki on 2007-01-01 (only revision), described there as the north pylon in Immol'thar's Prison:
    // https://warcraft.wiki.gg/images/Immol%27thar%27s_Prison_North_Pylon.jpg
    s8: [
      {
        src: "/visuals/dire-maul-west/s8-prison-pylon.webp",
        width: 640,
        height: 480,
        alt: "A tall glowing crystal on a dark stand in a hall lit blue, with four small purple elementals in a row in front of it.",
        caption: "One of the two pylons in the prison ring. Kill all its elementals and it goes dark.",
        marks: [
          { x: 50, y: 31, label: "Pylon" },
          { x: 34, y: 64, label: "Elementals" },
        ],
        credit: {
          by: "Warcraft Wiki",
          url: "https://warcraft.wiki.gg/wiki/File:Immol%27thar%27s_Prison_North_Pylon.jpg",
        },
      },
    ],
    // Uploaded to WoWWiki on 2008-01-08 (only revision):
    // https://warcraft.wiki.gg/images/Prison_of_Immol%27thar.jpg
    s9: [
      {
        src: "/visuals/dire-maul-west/s9-prison.webp",
        width: 800,
        height: 600,
        alt: "A huge round stone building wrapped in blue magical light, with a tall glowing doorway. Immol'thar, a dark two-headed beast with orange eyes, stands in the doorway.",
        caption: "The Prison of Immol'thar. You can only reach him once all five pylons are dark.",
        marks: [{ x: 74, y: 85, label: "Immol'thar" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Prison_of_Immol%27thar.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah (the Dire Maul North quest page,
    // for Unfinished Gordok Business):
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-North-Quests-Princes-Chest.jpg
    s10: [
      {
        src: "/visuals/dire-maul-west/s10-princes-chest.webp",
        width: 1400,
        height: 788,
        alt: "A small chest glowing red on the floor of a library, beside a stone plinth, with bookshelves on the left.",
        caption: "The Prince's Chest, behind Prince Tortheldrin. Open it after he dies.",
        marks: [{ x: 51, y: 74, label: "Chest" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-north-quests/",
        },
      },
    ],
    s12: [
      // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-West-Quests-Treasure-of-the-Shendralar.jpg
      {
        src: "/visuals/dire-maul-west/s12-treasure-chest.webp",
        width: 1400,
        height: 788,
        alt: "A library hall with bookshelves on both sides. A carved stone chest sits on the floor in the middle, below the dark underside of a ramp.",
        caption: "The Treasure of the Shen'dralar chest sits under the ramp in the Athenaeum.",
        marks: [{ x: 53, y: 73, label: "Chest" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-west-quests/",
        },
      },
      // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah (the Dire Maul East quest page,
      // for Arcane Refreshment):
      // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-Lorekeeper-Lydros.jpg
      {
        src: "/visuals/dire-maul-west/s12-kariel-remains.webp",
        width: 1400,
        height: 787,
        alt: "A library corner with two bookshelves. An elf in a purple robe, named Lorekeeper Lydros, stands by them, and a skeleton lies on the floor next to a stone bench.",
        caption: "Kariel Winthalus's remains lie on the floor near Lorekeeper Lydros. Click them to mourn.",
        marks: [{ x: 72, y: 84, label: "Remains" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east-quests/",
        },
      },
    ],
  },
};

export default photos;
