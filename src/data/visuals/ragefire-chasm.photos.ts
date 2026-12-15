import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Ragefire Chasm. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Cataclysm reshaped Orgrimmar around the entrance in 2010, and Mists of Pandaria rebuilt the caves in 2012.
 *
 * The comment above each entry names the exact file, or the archived revision when the current file is
 * a newer picture.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2006-05-29; the wiki's file history lists it under the account Curse1 (the current file is
    // a 2023 picture): https://warcraft.wiki.gg/images/archive/20060529235443%21Cleft_Shadow.jpg
    {
      src: "/visuals/ragefire-chasm/entrance-cleft.webp",
      width: 600,
      height: 450,
      alt: "A ravine lit in purple, with spiked wooden fences, round tents and banners strung high overhead.",
      caption: "The Cleft of Shadow: the purple ravine through the middle of Orgrimmar.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Cleft_Shadow.jpg" },
    },
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded September 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ragefire-chasm-dungeon-entrance-wow-forever.webp
    {
      src: "/visuals/ragefire-chasm/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "A dark cave mouth in purple rock with a swirling blue portal inside. A wooden fence and a glowing rune stand on the left.",
      caption: "The portal is the blue swirl inside this cave mouth in the Cleft.",
      marks: [{ x: 67, y: 48, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm/" },
    },
  ],
  steps: {
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded September 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ragefire-chasm-route-4.webp (brightened 6x: the original is almost black)
    s4: [
      {
        src: "/visuals/ragefire-chasm/s4-satchel-corpse.webp",
        width: 1200,
        height: 675,
        alt: "A dark cave room where Oggleflint and two troggs stand behind a dead tauren lying on the floor, labelled Maur Grimtotem.",
        caption: "Oggleflint's den. Click the tauren body on the floor for the satchel quest.",
        marks: [{ x: 60, y: 69, label: "Corpse" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm/" },
      },
    ],
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded September 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ragefire-chasm-route-8.webp (brightened 2.5x)
    s7: [
      {
        src: "/visuals/ragefire-chasm/s7-taragaman-platform.webp",
        width: 1200,
        height: 675,
        alt: "A big cavern with a glowing lava pool under a rock arch. Searing Blade orcs stand on the dark walkway in front, and Taragaman stands on a ledge beyond the lava.",
        caption: "Taragaman stands on this platform beyond the lava. Tank him away from the edge.",
        marks: [
          { x: 68, y: 38, label: "Taragaman" },
          { x: 54, y: 54, label: "Lava" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm/" },
      },
    ],
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded September 2026, shown right after the
    // guide's paragraph on the low-wall shortcut behind Jergosh (brightened 3.5x):
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ragefire-chasm-route-12.webp
    s8: [
      {
        src: "/visuals/ragefire-chasm/s8-low-wall.webp",
        width: 1200,
        height: 675,
        alt: "A low rock wall rising toward the upper level, with a lava glow behind it.",
        caption: "Behind Jergosh, hop onto this low wall and follow it up to Bazzalan.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm/" },
      },
    ],
  },
};

export default photos;
