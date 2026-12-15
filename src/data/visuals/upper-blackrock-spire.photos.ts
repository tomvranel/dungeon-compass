import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Upper Blackrock Spire. Warlords of Draenor (2014) rebuilt this wing as a new dungeon, so only pictures
 * of the old layout are used:
 * - WoW Classic screenshots by Luxrah, uploaded to Warcraft Tavern in January and February 2025. Their WoW: Forever
 *   Blackrock Spire guides say they are based on WoW Classic because the instance wasn't open in the WoW: Forever beta.
 * - One original-WoW Warcraft Wiki screenshot. wiki.gg only shows its 2023-10-05 import, but Wowpedia's file history has
 *   the same file (same SHA-1) uploaded on 2008-01-17. The wiki keeps the Warlords of Draenor look in separate "_WoD" files.
 *
 * The entrance picture is shared with Lower Blackrock Spire (public/visuals/blackrock-spire). No usable picture was found
 * of the Seal of Ascension door, the Blackrock Altar or the Father Flame. The comment above each entry names the exact file.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Shared with Lower Blackrock Spire. The Lower Blackrock Spire picture on Warcraft Tavern's Blackrock Spire overview:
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
    // s1 ("The Seal door") is inside the instance. Without this empty list it would fall back to the entrance
    // picture of the outer door by the meeting stone, which readers could mistake for the Seal door.
    s1: [],
    s4: [
      // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Upper-Blackrock-Spire-Quests-Doomriggers-Coffer.jpg
      {
        src: "/visuals/upper-blackrock-spire/s4-doomriggers-coffer.webp",
        width: 1400,
        height: 788,
        alt: "A rubble-strewn room seen from above, with rows of spiky red dragon eggs on the floor. A small carved chest sits at the foot of a big stone pillar, behind a fallen pillar.",
        caption: "Doomrigger's Coffer, between a standing and a fallen pillar. Mind the eggs.",
        marks: [{ x: 52.5, y: 70, label: "Coffer" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/upper-blackrock-spire-quests/" },
      },
      // https://www.warcrafttavern.com/wp-content/uploads/2025/02/Upper-Blackrock-Spire-Quests-Darkstone-Tablet.jpg
      {
        src: "/visuals/upper-blackrock-spire/s4-darkstone-tablet.webp",
        width: 1400,
        height: 788,
        alt: "A dim room with fallen stone pillars and many spiky dragon eggs. A small, square grey tablet with a round carving leans against a fallen pillar.",
        caption: "The Darkstone Tablet leans against a fallen pillar among the eggs.",
        marks: [{ x: 51.5, y: 46.5, label: "Tablet" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/upper-blackrock-spire-quests/" },
      },
    ],
    // Original-WoW screenshot, first uploaded to Wowpedia on 2008-01-17 (same SHA-1 as the wiki.gg file):
    // https://warcraft.wiki.gg/images/Blackrock_Stadium.jpg
    // The wiki's Blackrock Stadium page: moving to the center starts the Rend event and shuts the southern gate.
    s7: [
      {
        src: "/visuals/upper-blackrock-spire/s7-arena.webp",
        width: 800,
        height: 600,
        alt: "A large, dim stone arena with bones scattered on a tiled floor, a barred gate in the far wall and a balcony along the right wall.",
        caption: "Moving to the middle starts the event and shuts the gate. Get everyone inside first.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Blackrock_Stadium.jpg" },
      },
    ],
  },
};

export default photos;
