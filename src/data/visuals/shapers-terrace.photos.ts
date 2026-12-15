import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Shaper's Terrace. The dungeon is new in WoW: Forever (2026), so only Forever pictures exist.
 * (Warcraft Wiki's older "Shaper's Terrace" pictures show a different place, the outdoor titan site in
 * Un'Goro, and aren't used.)
 *
 * The four Archival Panel pictures are Wowhead user screenshots, embedded in BuyBoost's Shaper's Terrace guide
 * (published 2026-12-04), which captions each one with its panel. They were taken from Wowhead's image server
 * as linked there; Wowhead's own pages weren't opened, so the uploaders aren't known. The small fish in a
 * corner is Wowhead's watermark.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-shapers-terrace-entrance.webp
    {
      src: "/visuals/shapers-terrace/entrance.webp",
      width: 1200,
      height: 675,
      alt: "A titan-style stone building with fluted pillars and hanging vines on a jungle hilltop. A purple-red portal glows inside its doorway.",
      caption: "The titan building on the hill above Marshal's Refuge. The portal glows inside.",
      marks: [{ x: 55, y: 66, label: "Portal" }],
      credit: {
        by: "Warcraft Tavern (Luxrah)",
        url: "https://www.warcrafttavern.com/forever/guides/shapers-terrace/",
      },
    },
  ],
  steps: {
    // Wowhead user screenshot 1310114, captioned by BuyBoost as Cinder's panel beside the red crystals:
    // https://wow.zamimg.com/uploads/screenshots/normal/1310114.jpg
    s2: [
      {
        src: "/visuals/shapers-terrace/s2-red-panel.webp",
        width: 1400,
        height: 534,
        alt: "A long carved console with glowing golden orbs lying on a rocky slope, next to three clusters of red crystals.",
        caption: "The Red Archival Panel, by the red crystals. 15 Red Power Crystals summon Cinder.",
        marks: [{ x: 62, y: 47, label: "Panel" }],
        credit: {
          by: "Wowhead (user screenshot), via BuyBoost",
          url: "https://buyboost.com/news/wow-forever/wow-forever-shapers-terrace",
        },
      },
    ],
    // Wowhead user screenshot 1310120, captioned by BuyBoost as Snowtalon's panel in the cave:
    // https://wow.zamimg.com/uploads/screenshots/normal/1310120.png
    s4: [
      {
        src: "/visuals/shapers-terrace/s4-blue-panel.webp",
        width: 1400,
        height: 662,
        alt: "A carved console with a small crystal on top, in a dark cave between glowing blue crystals.",
        caption: "The Blue Archival Panel, in the cave behind the left waterfall. It summons Snowtalon.",
        marks: [{ x: 50, y: 62, label: "Panel" }],
        credit: {
          by: "Wowhead (user screenshot), via BuyBoost",
          url: "https://buyboost.com/news/wow-forever/wow-forever-shapers-terrace",
        },
      },
    ],
    // Wowhead user screenshot 1310106, captioned by BuyBoost as Vitrix's panel in the Regrowth Vestibule:
    // https://wow.zamimg.com/uploads/screenshots/normal/1310106.jpg
    s6: [
      {
        src: "/visuals/shapers-terrace/s6-green-panel.webp",
        width: 934,
        height: 552,
        alt: "A carved console under a large green crystal on a stone pedestal, inside a dim titan hall with ferns on the floor.",
        caption: "The Green Archival Panel sits under the big green crystal in the Regrowth Vestibule.",
        marks: [{ x: 50, y: 72, label: "Panel" }],
        credit: {
          by: "Wowhead (user screenshot), via BuyBoost",
          url: "https://buyboost.com/news/wow-forever/wow-forever-shapers-terrace",
        },
      },
    ],
    // Wowhead user screenshot 1310112, captioned by BuyBoost as Bolt's panel near Venomridge's patrol; the right
    // edge was trimmed to drop a sliver of game interface:
    // https://wow.zamimg.com/uploads/screenshots/normal/1310112.jpg
    s11: [
      {
        src: "/visuals/shapers-terrace/s11-yellow-panel.webp",
        width: 1093,
        height: 496,
        alt: "A carved console tilted on the grass between bright glowing clusters of yellow crystals, with ivy hanging above.",
        caption: "The Yellow Archival Panel, between yellow crystals just past Venomridge. It summons Bolt.",
        marks: [{ x: 58, y: 57, label: "Panel" }],
        credit: {
          by: "Wowhead (user screenshot), via BuyBoost",
          url: "https://buyboost.com/news/wow-forever/wow-forever-shapers-terrace",
        },
      },
    ],
  },
};

export default photos;
