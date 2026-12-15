import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Scarlet Monastery: Armory. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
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
      caption: "The entry hall inside. The Armory is behind the locked door second from the right.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Grand_Vestibule.jpg" },
    },
  ],
  steps: {
    // Training Grounds. Warcraft Tavern (Luxrah), uploaded November 2024 for their WoW Classic guides; it is the header
    // picture of both the Classic and the Forever Armory guides:
    // https://www.warcrafttavern.com/wp-content/uploads/2024/11/Scarlet-Monastery-Armory-Dungeon-Guide.jpg
    s2: [
      {
        src: "/visuals/scarlet-monastery-armory/s2-training-yard.webp",
        width: 1400,
        height: 788,
        alt: "A courtyard of cobblestones set in grass, with wooden training dummies on the left and archery targets in front of plank walls on the right, inside arched walkways.",
        caption: "The open training yard past the first hallway. Clear it one pack at a time.",
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-armory/" },
      },
    ],
    // Revision uploaded to Wowpedia on 2007-12-14 (the current file is a Mists of Pandaria picture of the rebuilt room):
    // https://warcraft.wiki.gg/images/archive/20071214180136%21Hall_of_Champions.jpg
    s4: [
      {
        src: "/visuals/scarlet-monastery-armory/s4-herod-hall.webp",
        width: 800,
        height: 600,
        alt: "A round hall seen from a balcony, with huge white statues of heroes on a ledge above, curved stairs down both sides, and a warrior in red armor on the red floor below.",
        caption: "Herod's round chamber. You come in up top; he waits on the floor below.",
        marks: [{ x: 53, y: 80, label: "Herod" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Hall_of_Champions.jpg" },
      },
    ],
  },
};

export default photos;
