import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Dire Maul: North. Dire Maul was never redesigned, but only original WoW (2004-2010) and
 * WoW Classic pictures are used here.
 *
 * The Warcraft Wiki files came over from WoWWiki; their original upload dates are taken from the Wowpedia
 * file history (which no longer records the uploaders). The Warcraft Tavern pictures are WoW Classic
 * screenshots: the guide says it is based on WoW Classic because the instance was not in the WoW Forever beta,
 * and the pictures were uploaded in January 2025, before WoW: Forever launched.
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
      caption: "The courtyard around The Maul arena. The North door is on its north wall.",
      marks: [{ x: 74, y: 58, label: "The Maul" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Broken_Commons.jpg" },
    },
  ],
  steps: {
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-North-Quests-Broken-Trap.jpg
    s4: [
      {
        src: "/visuals/dire-maul-north/s4-broken-trap.webp",
        width: 1400,
        height: 788,
        alt: "A spiked metal trap lying on the floor of a dim hall with meat hooks hanging from the ceiling. Ogres and imps stand around a campfire in the back.",
        caption: "Tribute Run: repair this Broken Trap in Slip'kik's path to freeze him.",
        marks: [{ x: 52, y: 74, label: "Trap" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-north-quests/",
        },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-North-Quests-Knot-Thimblejack.jpg
    s5: [
      {
        src: "/visuals/dire-maul-north/s5-knot.webp",
        width: 1400,
        height: 788,
        alt: "A small green goblin in a blue vest, chained to an iron ball, stands by a low stone wall with his name, Knot Thimblejack, above him.",
        caption: "Knot Thimblejack, chained to an iron ball. Take his Gordok Ogre Suit quest.",
        marks: [{ x: 52, y: 70, label: "Knot" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-north-quests/",
        },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-North-Quests-Ogre-Tannin-Basket.jpg
    s6: [
      {
        src: "/visuals/dire-maul-north/s6-tannin-basket.webp",
        width: 1400,
        height: 788,
        alt: "A small woven basket with a lid on the stone floor, tucked into a corner beside a dark pillar.",
        caption: "The Ogre Tannin Basket is small and sits low in the corner. Loot a tannin.",
        marks: [{ x: 55, y: 68, label: "Basket" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-north-quests/",
        },
      },
    ],
    // Uploaded to WoWWiki on 2009-11-05 (only revision):
    // https://warcraft.wiki.gg/images/Gordok_Tribute.jpg
    s11: [
      {
        src: "/visuals/dire-maul-north/s11-gordok-tribute.webp",
        width: 1125,
        height: 910,
        alt: "A carved stone chest on a round stone floor between big curved tusks and boulders, with columns and a balcony behind.",
        caption: "The Gordok Tribute chest appears when King Gordok dies. More living guards, better loot.",
        marks: [{ x: 50, y: 56, label: "Chest" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Gordok_Tribute.jpg" },
      },
    ],
  },
};

export default photos;
