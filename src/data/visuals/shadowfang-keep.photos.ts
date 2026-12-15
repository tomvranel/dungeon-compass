import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Shadowfang Keep. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * the 2010 Cataclysm revamp rebuilt the keep with new bosses (Ashbury, Walden, Godfrey), so later
 * pictures show the wrong rooms.
 *
 * All of these are WoW: Forever screenshots from the Warcraft Tavern guides by Luxrah. The comment above
 * each entry names the exact file.
 */
const guide = "https://www.warcrafttavern.com/forever/guides/shadowfang-keep/";
const quests = "https://www.warcrafttavern.com/forever/guides/shadowfang-keep-quests/";

const photos: DungeonPhotos = {
  entrance: [
    // Uploaded October 2026 (Method.gg's Forever guide shows the same picture):
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/shadowfang-keep-dungeon-entrance-portal-wow-forever.webp
    {
      src: "/visuals/shadowfang-keep/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "A stone castle gate between towers, with banners on the wall. A wooden bridge leads to an arched doorway filled with a blue portal.",
      caption: "Cross the wooden bridge to the keep gate. The portal fills the archway.",
      marks: [{ x: 70, y: 74, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: guide },
    },
  ],
  steps: {
    // Uploaded December 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/deathstalker-adamant-shadowfang-keep-wow-forever.webp
    s3: [
      {
        src: "/visuals/shadowfang-keep/s3-prisoner-cell.webp",
        width: 1200,
        height: 675,
        alt: "A cell behind a gate of spiked wooden bars. An undead prisoner, Deathstalker Adamant, stands on straw inside.",
        caption: "Behind Rethilgore: Deathstalker Adamant's cell. Alliance players talk to Sorcerer Ashcrombe instead.",
        marks: [{ x: 41, y: 58, label: "Adamant" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: quests },
      },
    ],
    // Uploaded December 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/deathstalker-vincent-shadowfang-keep-wow-forever.webp
    s4: [
      {
        src: "/visuals/shadowfang-keep/s4-vincent-body.webp",
        width: 1200,
        height: 675,
        alt: "A dead undead man lying on the stone floor of the courtyard, next to a chest, crates and a barrel.",
        caption: "Deathstalker Vincent lies here, right of the stairs into the courtyard. Click his body.",
        marks: [{ x: 53, y: 70, label: "Vincent" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: quests },
      },
      // Uploaded December 2026:
      // https://www.warcrafttavern.com/wp-content/uploads/2026/12/jordans-smithing-hammer-shadowfang-keep-wow-forever.webp
      {
        src: "/visuals/shadowfang-keep/s2-hammer-crate.webp",
        width: 1200,
        height: 675,
        alt: "A stable with dark horses standing on straw. A silver hammer lies on top of a wooden crate in front.",
        caption: "Paladins: Jordan's Smithing Hammer lies on top of this crate in the stables, on the courtyard's west side.",
        marks: [{ x: 47, y: 60, label: "Hammer" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: quests },
      },
    ],
    // Uploaded December 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/book-of-ur-shadowfang-keep-wow-forever.webp
    s10: [
      {
        src: "/visuals/shadowfang-keep/s10-book-of-ur.webp",
        width: 1200,
        height: 675,
        alt: "Dark library shelves with skulls, bottles and stacked books. A large pale book stands upright on the bottom shelf.",
        caption: "The Book of Ur: the big pale book on a low shelf in Fenrus' library.",
        marks: [{ x: 49, y: 54, label: "Book" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: quests },
      },
    ],
    // Uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wolf-master-nandos-shadowfang-keep-wow-forever.webp
    s11: [
      {
        src: "/visuals/shadowfang-keep/s11-nandos-door.webp",
        width: 1200,
        height: 675,
        alt: "A large arched wooden door between two torn red banners. Wolf Master Nandos stands in front of it, with a wolf on each side.",
        caption: "Nandos guards Arugal's door. Pull the wolves on each side one at a time.",
        marks: [
          { x: 20, y: 71, label: "Wolf" },
          { x: 79, y: 70, label: "Wolf" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: guide },
      },
    ],
    // Uploaded December 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/enchanted-silver-ingot-shadowfang-keep-wow-forever.webp
    s12: [
      {
        src: "/visuals/shadowfang-keep/s12-arugal-table.webp",
        width: 1200,
        height: 675,
        alt: "A wooden table covered with skulls, books, green bottles and silver ingots. Arugal stands behind it near tall windows.",
        caption: "Arugal's table. Loot the Black Tome here; Forsaken paladins take the silver ingot.",
        marks: [{ x: 48, y: 24, label: "Arugal" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: quests },
      },
    ],
  },
};

export default photos;
