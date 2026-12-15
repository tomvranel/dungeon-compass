import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Scarlet Monastery: Library. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Mists of Pandaria (2012) merged the Library and Armory into the redesigned Scarlet Halls.
 *
 * The two entrance pictures are shared by all four wings (public/visuals/scarlet-monastery). Warcraft Wiki files that
 * only show their 2023 import date there are named with their original Wowpedia upload, checked by SHA-1.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Warcraft Tavern (Luxrah), uploaded November 2024 for their WoW Classic guides; it is the header picture of both the
    // Classic and the Forever Scarlet Monastery overview pages:
    // https://www.warcrafttavern.com/wp-content/uploads/2024/11/Scarlet-Monastery.jpg
    {
      src: "/visuals/scarlet-monastery/entrance.webp",
      width: 1400,
      height: 788,
      alt: "A tall red-stone church tower with spires and a pointed arched doorway between two torches, under a green sky.",
      caption: "The monastery's front door, in the far north-east corner of Tirisfal Glades.",
      marks: [{ x: 30, y: 82, label: "Door" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery/" },
    },
    // Revision uploaded to Wowpedia on 2007-12-14 (the current file is a newer picture):
    // https://warcraft.wiki.gg/images/archive/20260820233321%21Grand_Vestibule.jpg
    {
      src: "/visuals/scarlet-monastery/entry-hall.webp",
      width: 800,
      height: 600,
      alt: "A wide stone hall with hanging lanterns and arches, a white statue of a warrior on the left and Scarlet guards. A corridor on the right ends at a double door.",
      caption: "The entry hall inside. The Library is the open portal furthest to the right.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Grand_Vestibule.jpg" },
    },
  ],
  steps: {
    // Huntsman's Cloister. Warcraft Tavern (Luxrah), uploaded November 2024 for their WoW Classic guides; it is the header
    // picture of both the Classic and the Forever Library guides:
    // https://www.warcrafttavern.com/wp-content/uploads/2024/11/Scarlet-Monastery-Library-Dungeon-Guide.jpg
    s2: [
      {
        src: "/visuals/scarlet-monastery-library/s2-courtyard.webp",
        width: 1400,
        height: 788,
        alt: "A square courtyard with arched walkways on every side, a statue fountain and trees in the middle, and Scarlet Crusaders with red hounds on the grass.",
        caption: "The large courtyard. Clear it pack by pack; Loksey is off its south side.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-library/" },
      },
    ],
    // Season of Discovery screenshot (February 2024) from Warcraft Tavern's Scarlet Banner guide by Luxrah, which reuses the
    // pictures of the SoD priest-rune puzzle that the banner puzzle comes from:
    // https://www.warcrafttavern.com/wp-content/uploads/2024/02/Season-of-Discovery-Pain-Suppression-Priest-Rune-Priest-Warrior-Statues.jpg
    s4: [
      {
        src: "/visuals/scarlet-monastery-library/s4-statues.webp",
        width: 1400,
        height: 788,
        alt: "A dim library hall with portraits on the walls and a red carpet on the floor. Two small white busts stand on ledges below the paintings.",
        caption: "Scarlet Banner puzzle: the statues are small white busts like these, below the portraits.",
        marks: [
          { x: 27, y: 57, label: "Statue" },
          { x: 81, y: 57, label: "Statue" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scarlet-banner/" },
      },
    ],
    // Blizzard's official WoW Classic launch screenshot (2019; source given on the file page:
    // https://blizzard.gamespress.com/World-of-Warcraft-Classic-Launch). File:
    // https://warcraft.wiki.gg/images/Classic_-_Scarlet_Monastery.jpg
    s6: [
      {
        src: "/visuals/scarlet-monastery-library/s6-doan-room.webp",
        width: 1400,
        height: 788,
        alt: "A round library room with tall bookcases, red banners and a round red carpet, where three adventurers fight a bearded man in red robes holding a staff.",
        caption: "Doan's round room at the end of the halls. Agree where to hide from Detonation first.",
        credit: {
          by: "Blizzard Entertainment, via Warcraft Wiki",
          url: "https://warcraft.wiki.gg/wiki/File:Classic_-_Scarlet_Monastery.jpg",
        },
      },
    ],
    // Uploaded to Wowpedia on 2009-10-31 (its only revision); warcraft.wiki.gg lists it under its 2023
    // import date: https://warcraft.wiki.gg/images/Doan%27s_Strongbox.jpg
    s7: [
      {
        src: "/visuals/scarlet-monastery-library/s7-strongbox.webp",
        width: 372,
        height: 298,
        alt: "A close-up of a dark iron-plated chest with rows of studs, a wooden frame, and chains around a round emblem on the front.",
        caption: "Doan's Strongbox, behind where he stood. Loot the Scarlet Key from it.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Doan%27s_Strongbox.jpg" },
      },
    ],
  },
};

export default photos;
