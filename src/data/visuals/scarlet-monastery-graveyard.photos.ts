import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Scarlet Monastery: Graveyard. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Mists of Pandaria (2012) rebuilt the monastery and removed this wing.
 *
 * The two entrance pictures are shared by all four wings (public/visuals/scarlet-monastery). Several Warcraft Wiki
 * files only show their 2023 import date there; the comments name the original Wowpedia upload, checked by SHA-1.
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
      caption: "The entry hall inside. The Graveyard is the open portal furthest to the left.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Grand_Vestibule.jpg" },
    },
  ],
  steps: {
    // Uploaded to Wowpedia on 2007-12-14; warcraft.wiki.gg lists it under its 2023 import date:
    // https://warcraft.wiki.gg/images/Chamber_of_Atonement.jpg
    s3: [
      {
        src: "/visuals/scarlet-monastery-graveyard/s3-torture-rack.webp",
        width: 800,
        height: 600,
        alt: "A dim stone chamber with iron cages hanging from the ceiling, wooden stocks and racks, and two hooded Scarlet torturers beside a prisoner lying on a rack.",
        caption: "Vishas' torture chamber. Horde: Vorrel Sengutz is strapped to one of the torture racks.",
        marks: [{ x: 74, y: 64, label: "Rack" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Chamber_of_Atonement.jpg" },
      },
    ],
    s4: [
      // Uploaded to Wowpedia on 2007-12-14; warcraft.wiki.gg lists it under its 2023 import date:
      // https://warcraft.wiki.gg/images/Forlorn_Cloister.jpg
      {
        src: "/visuals/scarlet-monastery-graveyard/s4-graveyard.webp",
        width: 800,
        height: 600,
        alt: "A wide cobbled path through an open graveyard at dusk, with glowing blue ghosts on it, gravestones and small trees on the sides, and church spires behind.",
        caption: "The open graveyard. Clear the undead along the path to the crypt at the far end.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Forlorn_Cloister.jpg" },
      },
      // WoW: Forever screenshot from Method.gg's Scarlet Banner guide (November 2026):
      // https://www.method.gg/images/uploads/guides/11112699-scarlet-monastery-graveyard-echo.jpg
      {
        src: "/visuals/scarlet-monastery-graveyard/s4-echo-grave.webp",
        width: 1200,
        height: 800,
        alt: "A fresh mound of earth in front of two small headstones, in a plot with wooden grave markers, enclosed by a low wall with an iron fence.",
        caption: "Scarlet Banner hunters: click this grave in the fenced plot by the south mausoleum.",
        marks: [{ x: 50, y: 48, label: "Grave" }],
        credit: {
          by: "Method.gg",
          url: "https://www.method.gg/wow-forever/how-to-get-the-scarlet-banner-in-wow-forever-and-what-it-does",
        },
      },
    ],
    // Uploaded to Wowpedia on 2007-12-14; warcraft.wiki.gg lists it under its 2023 import date:
    // https://warcraft.wiki.gg/images/Honor%27s_Tomb.jpg
    s6: [
      {
        src: "/visuals/scarlet-monastery-graveyard/s6-crypt.webp",
        width: 800,
        height: 600,
        alt: "A grey stone mausoleum with spiky corners at the top of a short stone staircase, with a large tree to its left.",
        caption: "Honor's Tomb, the crypt at the end of the graveyard. Go in and work down.",
        marks: [{ x: 49, y: 54, label: "Crypt" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Honor%27s_Tomb.jpg" },
      },
    ],
  },
};

export default photos;
