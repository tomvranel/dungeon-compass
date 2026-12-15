import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Alcaz Prison. The dungeon (and the keep it sits in) is new in WoW: Forever (2026), so only
 * Forever pictures exist; older pictures of Alcaz Island don't show the keep. Few were published: the
 * Warcraft Tavern and Method.gg guides only add maps beyond the keep's front door.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-alcaz-island-prison-building-1.webp
    {
      src: "/visuals/alcaz-prison/entrance-keep.webp",
      width: 1200,
      height: 675,
      alt: "Wide stone steps lead up to a dark doorway in a big stone keep overgrown with vines and jungle plants. A naga stands beside the door.",
      caption: "The keep at the island's north end. Go in and down to the basement portal.",
      marks: [{ x: 55, y: 62, label: "Door" }],
      credit: {
        by: "Warcraft Tavern (Luxrah)",
        url: "https://www.warcrafttavern.com/forever/guides/alcaz-island-prison/",
      },
    },
  ],
  steps: {
    // Official Blizzard screenshot from the WoW: Forever reveal press kit (blizzard.gamespress.com/wowforeverreveal),
    // uploaded to Warcraft Wiki by Surafbrov on 2026-09-12 and captioned there "Inside Alcaz Prison". The wiki's
    // 1600px rendition of https://warcraft.wiki.gg/images/Dungeon_AlcazPrison_066.jpg was used.
    s2: [
      {
        src: "/visuals/alcaz-prison/s2-naga-hall.webp",
        width: 1400,
        height: 788,
        alt: "A long, dim stone corridor with a wooden ceiling and hanging moss. Two spiny green naga stand in front, and more wait near a lit room at the far end.",
        caption: "Naga side: Strashaz Soldiers and Enchantresses guard these corridors.",
        credit: {
          by: "Blizzard Entertainment, via Warcraft Wiki",
          url: "https://warcraft.wiki.gg/wiki/File:Dungeon_AlcazPrison_066.jpg",
        },
      },
    ],
  },
};

export default photos;
