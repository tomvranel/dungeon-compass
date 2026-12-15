import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Scarlet Monastery: Cathedral. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Mists of Pandaria (2012) rebuilt the Graveyard and Cathedral as a new Scarlet Monastery dungeon.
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
      caption: "The entry hall inside. The Cathedral is behind the locked door second from the left.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Grand_Vestibule.jpg" },
    },
  ],
  steps: {
    s2: [
      // Chapel Gardens. Warcraft Tavern (Luxrah), uploaded November 2024 for their WoW Classic guides; it is the header
      // picture of both the Classic and the Forever Cathedral guides:
      // https://www.warcrafttavern.com/wp-content/uploads/2024/11/Scarlet-Monastery-Cathedral-Dungeon-Guide.jpg
      {
        src: "/visuals/scarlet-monastery-cathedral/s2-courtyard.webp",
        width: 1400,
        height: 788,
        alt: "A fountain topped by a statue in front of the cathedral's three spires, with wide steps up to the building behind it and pine trees on both sides.",
        caption: "The courtyard. Fight along one side to the cathedral doors at the far end.",
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-cathedral/",
        },
      },
      // Uploaded to Wowpedia on 2007-12-14; warcraft.wiki.gg lists it under its 2023 import date:
      // https://warcraft.wiki.gg/images/Crusader%27s_Chapel.jpg
      {
        src: "/visuals/scarlet-monastery-cathedral/s2-doors.webp",
        width: 1024,
        height: 768,
        alt: "The dark cathedral front with three tall spiky spires under a green sky, pine trees in front, and a pointed arched door at the top of wide stairs.",
        caption: "The cathedral doors, up the stairs at the far end of the courtyard.",
        marks: [{ x: 60, y: 85, label: "Doors" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Crusader%27s_Chapel.jpg" },
      },
    ],
  },
};

export default photos;
