import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Blackrock Depths. Blizzard never redesigned this dungeon, so the layout below matches WoW: Forever.
 *
 * The Warcraft Tavern pictures are WoW Classic screenshots (uploaded 2020-2025) that the site reuses in its
 * WoW: Forever guides. The 800x600 Warcraft Wiki pictures are original-WoW screenshots: wiki.gg only shows its
 * 2023-10-05 import, but Wowpedia's file history has the same files (same SHA-1) uploaded in January 2008.
 * The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Blackrock-Mountain-Forgewrights-Tomb.jpg
    {
      src: "/visuals/blackrock-depths/entrance-tomb.webp",
      width: 1400,
      height: 788,
      alt: "A stone walkway over lava leading to a square, stepped stone building that hangs on huge chains inside a red-lit mountain.",
      caption: "The chain leads to this hanging building, Forgewright's Tomb. Go in and down through it.",
      marks: [{ x: 49, y: 46, label: "Tomb door" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths/" },
    },
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Blackrock-Mountain-Blackrock-Depths-Entrance.jpg
    {
      src: "/visuals/blackrock-depths/entrance-doorway.webp",
      width: 1400,
      height: 788,
      alt: "A small stone building on a platform in a lava lake. A giant chain is fixed to the platform, and a lamp glows inside an upper doorway.",
      caption: "The second chain ends at this building. Go through the doorway into the Grinding Quarry.",
      marks: [{ x: 34.4, y: 45.7, label: "Doorway" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths/" },
    },
    // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Blackrock-Depths-Dungeon-Portal.jpg
    {
      src: "/visuals/blackrock-depths/entrance-portal.webp",
      width: 1400,
      height: 788,
      alt: "A dark rocky cave with a wooden cart on the left and a glowing blue instance portal in an opening at the back.",
      caption: "Walk into this portal in the far corner of the Masonry.",
      marks: [{ x: 63, y: 52, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths/" },
    },
  ],
  steps: {
    // Original-WoW screenshot, first uploaded to Wowpedia on 2008-01-03 (same SHA-1 as the wiki.gg file):
    // https://warcraft.wiki.gg/images/Ring_of_the_Law.jpg
    s4: [
      {
        src: "/visuals/blackrock-depths/s4-ring-of-law.webp",
        width: 800,
        height: 600,
        alt: "A round, dim arena floor with a metal grate in the middle, two barred gates in the wall and empty stands above.",
        caption: "Stepping onto the center grate starts the fight and shuts the gate. Go in together.",
        marks: [{ x: 59, y: 82, label: "Grate" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Ring_of_the_Law.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Blackrock-Depths-Quests-Monument-of-Franclorn-Forgewright.jpg
    s5: [
      {
        src: "/visuals/blackrock-depths/s5-monument.webp",
        width: 1400,
        height: 788,
        alt: "A dwarf in red robes kneels with a staff before a large stone statue of a dwarf, flanked by two robed figures and two fire braziers.",
        caption: "Loregrain kneels before the Monument. Ironfel goes here for the Shadowforge Key.",
        marks: [
          { x: 50, y: 42, label: "Monument" },
          { x: 50, y: 66, label: "Loregrain" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths-quests/" },
      },
    ],
    // Original-WoW screenshot, first uploaded to Wowpedia on 2008-01-03 (same SHA-1 as the wiki.gg file):
    // https://warcraft.wiki.gg/images/The_Black_Vault.jpg
    // The grey doors at the back match the wiki's Relic Coffer Door picture (uploaded 2008-08-20).
    s7: [
      {
        src: "/visuals/blackrock-depths/s7-black-vault.webp",
        width: 800,
        height: 600,
        alt: "A stone vault seen from its doorway: a dwarf and a red hound stand between two dormant stone golems, with grey metal doors on the walls behind.",
        caption: "The Black Vault. Open the coffer doors; the stone constructs wake after the last one.",
        marks: [
          { x: 54.5, y: 53, label: "Coffer door" },
          { x: 29, y: 52, label: "Construct" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:The_Black_Vault.jpg" },
      },
    ],
    // Original-WoW screenshot of the East Garrison, first uploaded to Wowpedia on 2008-01-03 (same SHA-1):
    // https://warcraft.wiki.gg/images/East_Garrison.jpg
    // The wiki's Shadowforge Lock page describes the lock as the mechanism under this large overhead wheel.
    s10: [
      {
        src: "/visuals/blackrock-depths/s10-shadowforge-lock.webp",
        width: 800,
        height: 600,
        alt: "A dark garrison hall with a giant cog wheel bearing an anvil emblem hanging on a frame, fire elementals in front and stairs on the right.",
        caption: "The Shadowforge Lock sits under this big cog wheel, at the foot of the stairs.",
        marks: [{ x: 65, y: 57, label: "Lock" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:East_Garrison.jpg" },
      },
    ],
    // Original-WoW screenshot, first uploaded to Wowpedia on 2008-01-03 (same SHA-1 as the wiki.gg file):
    // https://warcraft.wiki.gg/images/The_Grim_Guzzler.jpg
    s12: [
      {
        src: "/visuals/blackrock-depths/s12-grim-guzzler.webp",
        width: 800,
        height: 600,
        alt: "A large stone tavern with a counter in front, tables with mugs and many Dark Iron dwarves drinking in the back.",
        caption: "The Grim Guzzler. The drinkers are neutral: keep area attacks away from them.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:The_Grim_Guzzler.jpg" },
      },
    ],
    // WoW Classic screenshot (uploaded February 2020), used in the Warcraft Tavern quest guide by Luxrah:
    // https://www.warcrafttavern.com/wp-content/uploads/2020/02/WoW-Classic-Molten-Core-Fragment.jpg
    s16: [
      {
        src: "/visuals/blackrock-depths/s16-core-fragment.webp",
        width: 1400,
        height: 788,
        alt: "A tall jagged rock standing in a dark cave next to a glowing green portal.",
        caption: "The Core Fragment stands beside the Molten Core portal. Click it for the attunement.",
        marks: [
          { x: 50, y: 55, label: "Core Fragment" },
          { x: 78, y: 40, label: "Portal" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths-quests/" },
      },
    ],
    // Warcraft Wiki, uploaded by Surafbrov (single revision; a newer client, but the brazier is the same model):
    // https://warcraft.wiki.gg/images/Shadowforged_Brazier.jpg
    s17: [
      {
        src: "/visuals/blackrock-depths/s17-brazier.webp",
        width: 1400,
        height: 788,
        alt: "A large unlit eight-sided bronze brazier with a gold zigzag pattern, standing on a stone platform.",
        caption: "Shadowforge Brazier, unlit. Light both of them with the torches to open the Iron Hall.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Shadowforged_Brazier.jpg" },
      },
    ],
    // WoW Classic screenshot from the Warcraft Tavern quest guide by Luxrah, uploaded January 2025:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Blackrock-Depths-Quests-Princess-Moira-Bronzebeard.jpg
    s19: [
      {
        src: "/visuals/blackrock-depths/s19-throne.webp",
        width: 1400,
        height: 788,
        alt: "A throne on a high stone dais under a huge carved dwarf face. A dwarf sits on it, and a woman in a light dress stands to the left.",
        caption: "Emperor Thaurissan on his throne with Moira beside him. Decide first whether to save her.",
        marks: [
          { x: 30.6, y: 50, label: "Moira" },
          { x: 49.7, y: 50, label: "Emperor" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-depths-quests/" },
      },
    ],
  },
};

export default photos;
