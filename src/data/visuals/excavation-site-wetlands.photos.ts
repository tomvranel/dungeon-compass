import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Excavation Site: Wetlands. The dungeon is new in WoW: Forever (2026), so every picture here
 * is a WoW: Forever screenshot: one from the Method.gg guide by Jurdi, the rest from the Warcraft Tavern
 * guides by Val Hull (uploaded October 2026). The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-excavation-site-guide-path.jpg
    {
      src: "/visuals/excavation-site-wetlands/entrance-path.webp",
      width: 1400,
      height: 788,
      alt: "A grassy hillside at dusk with a tall grey meeting stone marked with a blue swirl; a path climbs between the hills behind it.",
      caption: "The meeting stone near Dun Algaz. The path up the hill to the portal starts here.",
      marks: [
        { x: 28, y: 32, label: "Meeting stone" },
        { x: 57, y: 18, label: "Path" },
      ],
      credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands/" },
    },
    // Method.gg screenshot dated 2026-10-06 in its file name:
    // https://www.method.gg/images/uploads/guides/0610077-screenshot-2026-10-06-120130-1.jpg
    {
      src: "/visuals/excavation-site-wetlands/entrance-portal.webp",
      width: 900,
      height: 505,
      alt: "A swirling blue portal in a gap between two grassy hills, under trees at dusk.",
      caption: "At the top of the path, the portal sits in a gap between two hills.",
      marks: [{ x: 48, y: 47, label: "Portal" }],
      credit: { by: "Method.gg (Jurdi)", url: "https://www.method.gg/wow-forever/dungeons/excavation-site-wetlands" },
    },
  ],
  steps: {
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-excavation-site-quests-deathstalker-agent.jpg
    s1: [
      {
        src: "/visuals/excavation-site-wetlands/s1-deathstalker-agent.webp",
        width: 1400,
        height: 788,
        alt: "A hooded undead Deathstalker Agent with a yellow exclamation mark crouches in the shadow of a rocky hill, next to a tauren player.",
        caption: "Horde: the Deathstalker Agent hides in the shadow of this hill (51.4, 59.2).",
        marks: [{ x: 46, y: 47, label: "Agent" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-excavation-site-quests-daewyn.jpg
    s6: [
      {
        src: "/visuals/excavation-site-wetlands/s6-daewyn-tent.webp",
        width: 1400,
        height: 788,
        alt: "A canvas tent by a campfire at night in the Dragonmaw camp; a dwarf's body lies in the tent's entrance.",
        caption: "Daewyn's body lies in this tent, a short way past Shadetooth.",
        marks: [{ x: 51, y: 40, label: "Daewyn" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-excavation-site-quests-ardin.jpg
    s9: [
      {
        src: "/visuals/excavation-site-wetlands/s9-ardin.webp",
        width: 1400,
        height: 788,
        alt: "A wooden lookout platform with a ramp up to it, in tall grass at night; a man with a yellow exclamation mark stands on top.",
        caption: "Ardin waits on top of this wooden lookout. Walk up the ramp.",
        marks: [{ x: 52, y: 40, label: "Ardin" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands-quests/" },
      },
    ],
    // Cropped from https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-excavation-site-guide-boss-activate.jpg
    // (pixels 60-1086 x 0-640 of 1920x1080), leaving out the large "Titan device" label the guide drew on the right.
    s10: [
      {
        src: "/visuals/excavation-site-wetlands/s10-archival-panel.webp",
        width: 1026,
        height: 640,
        alt: "A huge stone titan golem standing dormant in wooden scaffolding at night; on the right, a small glowing device at the foot of a stone pillar.",
        caption: "The sleeping Relic Guardian. Click the small device at the pillar's foot to wake him.",
        marks: [{ x: 96, y: 52, label: "Panel" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands/" },
      },
    ],
  },
};

export default photos;
