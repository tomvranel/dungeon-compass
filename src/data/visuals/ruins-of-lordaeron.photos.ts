import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Ruins of Lordaeron. The dungeon is new in WoW: Forever (2026), so every picture here is a
 * WoW: Forever screenshot: one from the Method.gg guide by Jurdi, the rest from the Warcraft Tavern guides
 * by Val Hull (uploaded September 2026). The comment above each entry names the exact file.
 *
 * The Crest of Lordaeron spawns in one of five random spots; the crest pictures are close-up crops from the
 * Warcraft Tavern quest guide's crest gallery, one per spot, shown at the step where the guide says to check.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Method.gg screenshot dated 2026-10-04 in its file name:
    // https://www.method.gg/images/uploads/guides/0410195-screenshot-2026-10-04-154933-1-1-1-1-1.png
    {
      src: "/visuals/ruins-of-lordaeron/entrance.webp",
      width: 1400,
      height: 784,
      alt: "A ruined stone hall in the courtyard of Lordaeron under a green sky, with a stone staircase up to a dark doorway; a meeting stone glows blue on the right.",
      caption: "Inside the city gate, look left: climb these stairs to the portal at the top.",
      marks: [{ x: 47, y: 56, label: "Portal" }],
      credit: { by: "Method.gg (Jurdi)", url: "https://www.method.gg/wow-forever/dungeons/ruins-of-lordaeron" },
    },
  ],
  steps: {
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-first-window.jpg
    s2: [
      {
        src: "/visuals/ruins-of-lordaeron/s2-window.webp",
        width: 1400,
        height: 788,
        alt: "Stone stairs lead down into a dark courtyard; ahead, a ruined building with a cobweb-covered door and a dark window opening to its right.",
        caption: "Skip the webbed door. Jump through the window opening on its right.",
        marks: [{ x: 54, y: 8, label: "Window" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
    ],
    // Crest spot "tower left of the spiders" (crest location 4 on Warcraft Tavern):
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ruins-of-lordaeron-crest-location-4-2-1.png
    s3: [
      {
        src: "/visuals/ruins-of-lordaeron/s3-crest-tower.webp",
        width: 1400,
        height: 513,
        alt: "The round top of a stone tower at night, with a small shield bearing two crossed swords hanging on its outside wall.",
        caption: "Crest spot: top of the tower left of the spiders, on its outside wall.",
        marks: [{ x: 57.5, y: 58, label: "Crest" }],
        credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
    ],
    s4: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-ghostly-citizen-turn.jpg
      {
        src: "/visuals/ruins-of-lordaeron/s4-passage-west.webp",
        width: 1400,
        height: 788,
        alt: "A dark grassy street with a broken wooden fence in front; ahead, a dark gateway in a stone wall, and ghost nameplates on the far left.",
        caption: "At the three Ghostly Citizens, turn right through this gateway to reach the Baron.",
        marks: [{ x: 54, y: 14, label: "Passage" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
      // Crest spot "crypt by the fountain" (crest location 1 on Warcraft Tavern):
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ruins-of-lordaeron-crest-location-1-2.png
      {
        src: "/visuals/ruins-of-lordaeron/s4-crest-crypt.webp",
        width: 1400,
        height: 747,
        alt: "Inside a cobwebbed crypt, a shield with crossed swords hangs on the back wall above a pale wailing banshee.",
        caption: "Crest spot: open the crypt door by the fountain. Check the wall behind the Banshee.",
        marks: [{ x: 40, y: 34, label: "Crest" }],
        credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-baron-jump.jpg
    s6: [
      {
        src: "/visuals/ruins-of-lordaeron/s6-pillar-jump.webp",
        width: 1400,
        height: 788,
        alt: "Players climb a broken stone pillar in front of a low wall at night, with the dead Baron in the foreground.",
        caption: "Behind the Baron: hop onto this broken pillar, then over the wall.",
        marks: [{ x: 48, y: 33, label: "Pillar" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-viktor-fireplace.jpg
    s8: [
      {
        src: "/visuals/ruins-of-lordaeron/s8-fireplace.webp",
        width: 1400,
        height: 788,
        alt: "The stone floor of a burned-down house in the fog, with a brick fireplace still glowing with embers at the back.",
        caption: "The burned house: click this fireplace to start Viktor the Vile's waves.",
        marks: [{ x: 31, y: 27, label: "Fireplace" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-the-abandoned.jpg
    s9: [
      {
        src: "/visuals/ruins-of-lordaeron/s9-statue.webp",
        width: 1400,
        height: 788,
        alt: "A square at night with a tall hooded statue on a pedestal whose eyes glow green; a group fights skeletons in front of it.",
        caption: "Market Square: the statue with glowing green eyes starts The Abandoned's event.",
        marks: [{ x: 71, y: 27, label: "Statue" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
    ],
    s10: [
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-guide-window-to-bjork.jpg
      {
        src: "/visuals/ruins-of-lordaeron/s10-window.webp",
        width: 1400,
        height: 788,
        alt: "A dark room with stairs going up on the right and a large window opening in the wall, with skeletons standing outside.",
        caption: "Past the stairs, jump through this big window into Bjork's area.",
        marks: [{ x: 44, y: 22, label: "Window" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/" },
      },
      // Crest spot "tower after The Abandoned" (crest location 5 on Warcraft Tavern):
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ruins-of-lordaeron-crest-location-5-2.png
      {
        src: "/visuals/ruins-of-lordaeron/s10-crest-tower.webp",
        width: 1400,
        height: 464,
        alt: "A misty rooftop walkway leading to a round tower, with a small crossed-swords shield hanging on the tower's outside wall.",
        caption: "Crest spot: climb the tower after The Abandoned. Check its outside wall.",
        marks: [{ x: 77, y: 44, label: "Crest" }],
        credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
    ],
    s11: [
      // Crest spot "tower right of Bjork's patrol" (crest location 2 on Warcraft Tavern):
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ruins-of-lordaeron-crest-location-2-2.png
      {
        src: "/visuals/ruins-of-lordaeron/s11-crest-stairs.webp",
        width: 1400,
        height: 490,
        alt: "Through a tower doorway, a torch-lit staircase; a crossed-swords shield lies on the floor below the stairs.",
        caption: "Crest spot: on the floor under the stairs, in the tower right of Bjork.",
        marks: [{ x: 54.5, y: 61, label: "Crest" }],
        credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
      // Crest spot "behind Bjork's patrol" (crest location 3 on Warcraft Tavern):
      // https://www.warcrafttavern.com/wp-content/uploads/2026/09/ruins-of-lordaeron-crest-location-3-2.png
      {
        src: "/visuals/ruins-of-lordaeron/s11-crest-wall.webp",
        width: 1400,
        height: 452,
        alt: "Bjork, a big hunched undead, stands on the left; behind him a roofed stone shelter, with a crossed-swords shield on its back wall.",
        caption: "Crest spot: on the wall behind Bjork's patrol path.",
        marks: [{ x: 88, y: 32, label: "Crest" }],
        credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
    ],
    // https://www.warcrafttavern.com/wp-content/uploads/2026/09/wow-forever-ruins-of-lordaeron-quests-crumpled-paper.jpg
    s13: [
      {
        src: "/visuals/ruins-of-lordaeron/s13-edward.webp",
        width: 1400,
        height: 788,
        alt: "A dark graveyard by an iron fence: a body lies in the grass next to a gravestone, with a crumpled paper beside it marked by a yellow exclamation mark.",
        caption: "Edward's body lies by this gravestone. Alliance: click the paper next to him.",
        marks: [{ x: 48, y: 45.5, label: "Edward" }],
        credit: { by: "Warcraft Tavern (Val Hull)", url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/" },
      },
    ],
  },
};

export default photos;
