import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Dire Maul: East. Dire Maul was never redesigned, but only original WoW (2004-2010) and
 * WoW Classic pictures are used here.
 *
 * The Warcraft Wiki files came over from WoWWiki; their original upload dates are taken from the Wowpedia
 * file history (which no longer records the uploaders). The Warcraft Tavern pictures are WoW Classic
 * screenshots: the guide says it is based on WoW Classic because the instance was not in the WoW Forever beta,
 * and they were uploaded in January 2025, before WoW: Forever launched.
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
      caption: "The courtyard around The Maul arena. The East portal is on its east side.",
      marks: [{ x: 74, y: 58, label: "The Maul" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Broken_Commons.jpg" },
    },
  ],
  steps: {
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-East-Quests-Pusillin.jpg
    s2: [
      {
        src: "/visuals/dire-maul-east/s2-pusillin.webp",
        width: 1400,
        height: 787,
        alt: "A tiny green imp with a red tail on the stone floor of an overgrown elven hall, with the green name Pusillin above it.",
        caption: "Pusillin is this tiny imp. Talk to him, then follow him and talk again.",
        marks: [{ x: 50, y: 71, label: "Pusillin" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east-quests/",
        },
      },
    ],
    // Uploaded to WoWWiki on 2006-12-01 (only revision):
    // https://warcraft.wiki.gg/images/Lariss_Pavilion.jpg
    s3: [
      {
        src: "/visuals/dire-maul-east/s3-lariss-pavilion.webp",
        width: 600,
        height: 450,
        alt: "A round stone pavilion with white columns on a raised base, with a wide stone ramp leading up to it, in a misty green forest.",
        caption: "Lariss Pavilion near Camp Mojache. The back door brings you out here, by Azj'Tordin.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Lariss_Pavilion.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-East-Quests-Hydrospawn.jpg
    s5: [
      {
        src: "/visuals/dire-maul-east/s5-pool.webp",
        width: 1400,
        height: 787,
        alt: "A bright turquoise pool in a dark hall with a waterfall fountain and statues. A water elemental stands in the water, and satyrs wait by tents on the right.",
        caption: "The fountain pool. Clear the satyr camps at the edge before pulling Hydrospawn.",
        marks: [
          { x: 53, y: 68, label: "Hydrospawn" },
          { x: 83, y: 61, label: "Satyrs" },
        ],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east-quests/",
        },
      },
    ],
    // WoW Classic screenshot, the header picture of the Warcraft Tavern guide by Luxrah. Same spot and model as
    // the wiki's 2009 picture of Old Ironbark:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-East-Dungeon-Guide.jpg
    s7: [
      {
        src: "/visuals/dire-maul-east/s7-old-ironbark.webp",
        width: 1400,
        height: 787,
        alt: "A huge treant with two stone blocks on its head, standing under a tree in a walled garden lit by rays of light.",
        caption: "Old Ironbark, the friendly treant. With Zevrim dead, talk to him to open the door.",
        marks: [{ x: 52, y: 64, label: "Old Ironbark" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east/" },
      },
    ],
    // Shrine of Eldretharr, Alzzin's area past the door Old Ironbark breaks. Uploaded to WoWWiki on 2008-01-08
    // (only revision): https://warcraft.wiki.gg/images/Shrine_of_Eldretharr.jpg
    s8: [
      {
        src: "/visuals/dire-maul-east/s8-lasher-garden.webp",
        width: 800,
        height: 600,
        alt: "A round walled courtyard with broken columns. Two big treants and several small plant creatures stand around it, and a satyr waits at the back by a dark boulder.",
        caption: "The open area below the ramp: treants and lashers. Alzzin waits by the far wall.",
        marks: [
          { x: 54, y: 79, label: "Alzzin" },
          { x: 7, y: 90, label: "Lashers" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Shrine_of_Eldretharr.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Dire-Maul-East-Quests-Alzzin-the-Wildshaper.jpg
    s9: [
      {
        src: "/visuals/dire-maul-east/s9-felvine.webp",
        width: 1400,
        height: 787,
        alt: "A green-glowing satyr standing next to a thorny dark plant with a glowing red core, in front of a dark boulder between two columns.",
        caption: "Alzzin stands by the Felvine. After he dies, loot a red shard beside it.",
        marks: [{ x: 61, y: 62, label: "Felvine" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east-quests/",
        },
      },
    ],
  },
};

export default photos;
