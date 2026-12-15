import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for the Sunken Temple (Temple of Atal'Hakkar). Retail changed it in Cataclysm (4.0.3a): the
 * portal moved, and the Pit of Refuse, its altar, statues and idol and the tablets were removed. So the
 * pictures are WoW Classic shots from Warcraft Tavern (December 2024) or original WoW shots from Warcraft
 * Wiki. Warcraft Wiki files were moved over from Wowpedia/WoWWiki in October 2023; the comment above each
 * entry names the exact file and its first upload, checked by file hash.
 */
const photos: DungeonPhotos = {
  entrance: [
    // First uploaded to Wowpedia on 2005-09-18 (only revision; the uploader isn't recorded; same file hash):
    // https://warcraft.wiki.gg/images/Temple_of_Atal%27Hakkar.jpg
    {
      src: "/visuals/sunken-temple/entrance.webp",
      width: 1280,
      height: 960,
      alt: "A vine-covered stone temple rising out of a murky lake under a hazy orange sky, with wide stairs on its right side.",
      caption: "Swim to the temple in the Pool of Tears and climb to the top.",
      marks: [{ x: 72, y: 55, label: "Stairs" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Temple_of_Atal%27Hakkar.jpg" },
    },
  ],
  steps: {
    s1: [
      // Uploaded to WoWWiki by Varghedin on 2007-12-16 (only revision; same file hash). Before Cataclysm the
      // portal was in this hall, as it is in Classic. https://warcraft.wiki.gg/images/Hall_of_Bones.jpg
      {
        src: "/visuals/sunken-temple/s1-hall-of-bones.webp",
        width: 800,
        height: 600,
        alt: "A dim temple hall on three levels, with rows of big round lidded urns between the pillars of the middle and lower levels.",
        caption: "The Hall of Bones, lined with urns. The portal is on the middle level.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Hall_of_Bones.jpg" },
      },
      // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah, uploaded December 2024 (the
      // tablets were removed from retail in Cataclysm):
      // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Sunken-Temple-Quests-Atalai-Tablets.jpg
      {
        src: "/visuals/sunken-temple/s1-atalai-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A small square stone tablet carved with a round pattern of runes, standing on a stone ledge in a corner.",
        caption: "An Atal'ai Tablet. Three spawn in the Broken Hall, one of them underwater.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/sunken-temple-quests/" },
      },
    ],
    // WoW Classic screenshot from the same guide (captioned "Altar of Hakkar"; the altar was removed from
    // retail in Cataclysm):
    // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Sunken-Temple-Quest-Altar-of-Hakkar.jpg
    s2: [
      {
        src: "/visuals/sunken-temple/s2-altar.webp",
        width: 1400,
        height: 788,
        alt: "An eight-sided stone altar between two stone snake statues, looking out over a round flooded pit with another snake statue in the middle.",
        caption: "The Altar of Hakkar, at the top of the steps down into the pit.",
        marks: [{ x: 50, y: 72, label: "Altar" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/sunken-temple-quests/" },
      },
    ],
    s3: [
      // WoW Classic screenshot from the same guide (captioned "Atal'ai Statues"; removed from retail in
      // Cataclysm). The green light comes from statues already clicked.
      // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Sunken-Temple-Quests-Atalai-Statues.jpg
      {
        src: "/visuals/sunken-temple/s3-statues.webp",
        width: 1400,
        height: 788,
        alt: "A dim temple hall seen from a balcony: a stone snake statue in front, more snake statues on candle-lit balconies across the pit, and beams of green light.",
        caption: "Click the snake statues on the balconies in order: S, N, SW, SE, NW, NE.",
        marks: [
          { x: 79, y: 72, label: "Statue" },
          { x: 37, y: 44 },
          { x: 69, y: 45 },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/sunken-temple-quests/" },
      },
      // WoW Classic screenshot from the same guide (captioned "Idol of Hakkar"; removed from retail in
      // Cataclysm): https://www.warcrafttavern.com/wp-content/uploads/2024/12/Sunken-Temple-Quests-Idol-of-Hakkar.jpg
      {
        src: "/visuals/sunken-temple/s3-idol.webp",
        width: 1400,
        height: 788,
        alt: "A tall stone snake statue standing in a shallow flooded pit, with a tauren lying in the water in front of it and barred gates behind.",
        caption: "After Atal'alarion dies, click this snake in the water: the Idol of Hakkar.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/sunken-temple-quests/" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-16 (only revision; same file hash):
    // https://warcraft.wiki.gg/images/Pit_of_Sacrifice.jpg
    s6: [
      {
        src: "/visuals/sunken-temple/s6-pit-hole.webp",
        width: 800,
        height: 600,
        alt: "A big round temple hall with small green dragonkin around its edges and a dark round hole in the middle of the floor.",
        caption: "The Pit of Sacrifice. Stay away from the hole: falling through can kill you.",
        marks: [{ x: 57, y: 70, label: "Hole" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Pit_of_Sacrifice.jpg" },
      },
    ],
    // WoW Classic screenshot from the same guide (captioned "The Essence Font is in the back corner of Shade of
    // Eranikus's room"; the quest was removed from retail in Cataclysm):
    // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Sunken-Temple-Quests-Essence-Font.jpg
    s11: [
      {
        src: "/visuals/sunken-temple/s11-essence-font.webp",
        width: 1400,
        height: 788,
        alt: "The corner of a dark stone room with a small spiked bowl on the floor, and the body of a green dragon beside a tall candle.",
        caption: "The Essence Font: the small brazier in the corner behind the Shade of Eranikus.",
        marks: [{ x: 43, y: 71, label: "Essence Font" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/sunken-temple-quests/" },
      },
    ],
  },
};

export default photos;
