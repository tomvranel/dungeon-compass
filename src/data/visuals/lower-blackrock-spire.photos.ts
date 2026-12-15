import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Lower Blackrock Spire. All pictures are WoW Classic screenshots by Luxrah, uploaded to Warcraft Tavern
 * in January and February 2025. Their WoW: Forever Blackrock Spire guides say they are based on WoW Classic because the
 * instance wasn't open in the WoW: Forever beta.
 *
 * The entrance picture is shared with Upper Blackrock Spire (public/visuals/blackrock-spire). No usable picture of the
 * portal itself or of Bodley's balcony was found. The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Shared with Upper Blackrock Spire. The Lower Blackrock Spire picture on Warcraft Tavern's Blackrock Spire overview:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/01/Lower-Blackrock-Spire-Entrance.jpg
    {
      src: "/visuals/blackrock-spire/entrance-meeting-stone-door.webp",
      width: 1400,
      height: 788,
      alt: "A red-lit stone wall with an arched doorway, half blocked by a broken wooden grate. A dark obelisk with a glowing rune stands to the right of the door.",
      caption: "This door by the Spire meeting stone leads up to the portal, past elite orcs.",
      marks: [
        { x: 49, y: 62, label: "Door" },
        { x: 70.5, y: 82, label: "Meeting stone" },
      ],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/blackrock-spire/" },
    },
  ],
  steps: {
    // Captioned "The rubble ramp leading to Vaelan" in the quest guide:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Scarshield-Infiltrator-Path.jpg
    s2: [
      {
        src: "/visuals/lower-blackrock-spire/s2-rubble-ramp.webp",
        width: 1400,
        height: 788,
        alt: "A dark hall with a wide slope of rubble rising to the upper left under a carved stone overhang. A brazier on tall legs burns at the bottom right, with a few enemies beside it.",
        caption: "Climb this rubble ramp to the ledge above the door, where Vaelan waits.",
        marks: [{ x: 40, y: 70, label: "Ramp" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Roughshod-Pike.jpg
    s3: [
      {
        src: "/visuals/lower-blackrock-spire/s3-roughshod-pikes.webp",
        width: 1400,
        height: 788,
        alt: "Two armored orcs stand in front of a stone wall. Between them, a row of long spears leans against the wall above a sack and some rugs.",
        caption: "Roughshod Pikes lean against the wall behind these orcs. Take one for Urok.",
        marks: [{ x: 52, y: 55, label: "Pikes" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Fifth-Mosharu-Tablet.jpg
    s6: [
      {
        src: "/visuals/lower-blackrock-spire/s6-fifth-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A purple-lit room with candles and bowls on the floor and a big wooden troll mask on the wall. A carved stone tablet stands on a low altar behind a troll.",
        caption: "The Fifth Mosh'aru Tablet sits on the altar behind Vosh'gajin. Loot it after the fight.",
        marks: [{ x: 56.5, y: 62, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Sixth-Mosharu-Tablet.jpg
    s7: [
      {
        src: "/visuals/lower-blackrock-spire/s7-sixth-tablet.webp",
        width: 1400,
        height: 788,
        alt: "An orange-lit stone room with spears and shields on the left and a troll holding two axes. A carved tablet hangs on the back wall next to a wall torch, beside a barred gate.",
        caption: "The Sixth Mosh'aru Tablet hangs on the wall behind Voone, beside a torch.",
        marks: [{ x: 54.3, y: 53, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // The quest guide says the box can spawn in a few different corners of Hordemar City:
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Bijous-Belongings.jpg
    s8: [
      {
        src: "/visuals/lower-blackrock-spire/s8-bijous-belongings.webp",
        width: 1400,
        height: 788,
        alt: "A dim tent corner with a big bone tent pole on the left and an orc in red armor sitting on the right. A small wooden chest sits against the back wall.",
        caption: "Bijou's Belongings: a small box tucked into a corner. It can spawn in several spots.",
        marks: [{ x: 52.5, y: 52, label: "Chest" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Spire-Spider-Eggs.jpg
    s9: [
      {
        src: "/visuals/lower-blackrock-spire/s9-spider-egg-sacs.webp",
        width: 1400,
        height: 788,
        alt: "Three pale, rounded egg sacs wrapped in webbing sit on a purple ledge in a dark tunnel.",
        caption: "Spire Spider egg sacs line the tunnels. Each one gives one to three eggs.",
        marks: [{ x: 50, y: 62, label: "Egg sacs" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Lower-Blackrock-Spire-Quests-Uroks-Tribute-Pile.jpg
    s10: [
      {
        src: "/visuals/lower-blackrock-spire/s10-tribute-pile.webp",
        width: 1400,
        height: 788,
        alt: "A heap of yellowed skulls inside a ring of dark stones on a landing. Banners and a lit brazier stand on a ledge in the background.",
        caption: "Urok's Tribute Pile. Use Omokk's Head next to it once the area is clear.",
        marks: [{ x: 51, y: 63, label: "Skull pile" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/lower-blackrock-spire-quests/" },
      },
    ],
  },
};

export default photos;
