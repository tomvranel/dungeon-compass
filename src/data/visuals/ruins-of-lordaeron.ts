import type { DungeonMaps } from "@/lib/visuals";

// Santiago Reyes's parchment recreation of the ruined city (Atlas de Azeroth: Forever), the 3000x2000 original
// from his site; Method's guide embeds the same drawing. The dungeon is new in Forever, so there are no
// database positions. Pins were placed from the guide text, Warcraft Tavern's overhead render (boss portraits)
// and the minimaps in WT's screenshots, measured against the render and carried over to this drawing:
// arrival next to the swirl, the window skip, the Baron's wall jump, the window into Bjork's area, Bjork's
// fight and Edward's body. The drawing is stylised, so spots are good to a couple of percent.
const credit = {
  by: "Santiago Reyes (Atlas de Azeroth: Forever), via sreyesmaps.com",
  url: "https://sreyesmaps.com/mapas/las-ruinas-de-lordaeron",
};

const maps: DungeonMaps = {
  maps: [{ id: "ruins", label: "Ruins of Lordaeron", src: "/visuals/ruins-of-lordaeron/map-ruins.webp", width: 1400, height: 933, credit }],
  portal: { map: "ruins", x: 61.2, y: 21.6 },
  pins: {
    // Down the stairs on the east side of the entrance hall; the webbed gate and the window are at the wall.
    s2: { map: "ruins", x: 65.9, y: 30, via: [{ x: 62.6, y: 25.9 }, { x: 64.6, y: 26 }, { x: 64.9, y: 28 }] },
    // Through the window into King's Alley, the street between the two long halls.
    s3: { map: "ruins", x: 70.3, y: 37.8, via: [{ x: 68.4, y: 31 }, { x: 70.3, y: 31.4 }] },
    // South down the alley, keeping to the left (east) wall, to the gap in the curved hall where the Ghostly Citizens stand.
    s4: { map: "ruins", x: 68.6, y: 68.6, via: [{ x: 70.1, y: 44 }, { x: 70.4, y: 50 }, { x: 72.3, y: 53.3 }, { x: 72.3, y: 56.8 }, { x: 70.7, y: 61 }, { x: 70.2, y: 66 }] },
    // West through the broken middle of the curved hall into the Baron's arena.
    s5: { map: "ruins", x: 61, y: 69.5, via: [{ x: 65.2, y: 69.6 }, { x: 63, y: 69.8 }] },
    // The wall behind him (drawn here as the fenced wall-walk).
    s6: { map: "ruins", x: 57.4, y: 70.7 },
    s7: {
      map: "ruins",
      x: 48.6,
      y: 69.4,
      via: [{ x: 55.9, y: 69.4 }, { x: 54, y: 68.5 }, { x: 52.4, y: 68 }, { x: 50.4, y: 68.5 }],
    },
    // The burned house with the fireplace.
    s8: { map: "ruins", x: 38.2, y: 67, via: [{ x: 45.6, y: 68.3 }, { x: 42.6, y: 66.4 }, { x: 41.6, y: 64.2 }, { x: 39.3, y: 64.3 }] },
    // Market Square: the courtyard inside the L-shaped hall, entered through the gatehouse on its corner.
    s9: { map: "ruins", x: 41, y: 53.8, via: [{ x: 45.6, y: 68.3 }, { x: 42.6, y: 66.4 }, { x: 42, y: 63.8 }, { x: 42.2, y: 61.4 }, { x: 42.2, y: 57.5 }] },
    // Out past the stair tower in the north-west corner of the square; the window is just beyond it.
    s10: { map: "ruins", x: 38.9, y: 47.2, via: [{ x: 38.8, y: 51 }, { x: 37.8, y: 49.6 }] },
    s11: { map: "ruins", x: 44.4, y: 39.7, via: [{ x: 41.3, y: 44.6 }, { x: 42.2, y: 41.5 }] },
    // Straight south, past the east side of Market Square, to the fenced graveyard (round the well and the crypt).
    s12: {
      map: "ruins",
      x: 48.2,
      y: 60.2,
      via: [
        { x: 43.95, y: 42.8 }, { x: 44.6, y: 46 }, { x: 44.6, y: 52 }, { x: 44.8, y: 56.5 }, { x: 46.2, y: 59.5 },
        { x: 46.3, y: 60.6 }, { x: 46.9, y: 61.15 },
      ],
    },
    s13: { map: "ruins", x: 46.6, y: 64.6 },
  },
};

export default maps;
