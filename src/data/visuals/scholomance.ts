import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of the original (pre-2012) Scholomance, as Wowhead serves them for Cataclysm Classic
// (zone 2057, floors 1-4). The site joins two maps through one link only, so Jandice's library is cut out of
// floor 3 and floor 4 is cut into the Laboratory and the lower study.
// Positions: recorded spawn points (Wrath-era database) for the bosses, deeds, brazier, Viewing Room door and
// Sarkhoff remains. Points the database files under the wrong floor (the Viewing Room, the remains) were moved to
// the floor that draws them. The six side bosses stand in stacked pairs; the upper/lower split follows the guide.
// Placed by hand: Gandling (no recorded spawn; foot of the stairs in the lower hall), the Viewing Room pin (by the
// Dawn's Gambit focus) and the way to Jandice (no door is drawn; the stairs west of the Tarren Mill deed room).
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2057" };

const maps: DungeonMaps = {
  maps: [
    { id: "reliquary", label: "The Reliquary", src: "/visuals/scholomance/map-reliquary.webp", width: 1024, height: 683, credit },
    { id: "summoning", label: "Chamber of Summoning", src: "/visuals/scholomance/map-summoning.webp", width: 1024, height: 683, credit },
    { id: "jandice", label: "Jandice's chamber", src: "/visuals/scholomance/map-jandice.webp", width: 512, height: 222, credit },
    { id: "upper-study", label: "The Upper Study", src: "/visuals/scholomance/map-upper-study.webp", width: 1024, height: 683, credit },
    { id: "laboratory", label: "The Laboratory", src: "/visuals/scholomance/map-laboratory.webp", width: 553, height: 369, credit },
    { id: "study", label: "Headmaster's Study", src: "/visuals/scholomance/map-headmasters-study.webp", width: 502, height: 423, credit },
  ],
  portal: { map: "reliquary", x: 38.8, y: 65.3 },
  pins: {
    s2: { map: "reliquary", x: 85.2, y: 44.1, via: [{ x: 39, y: 58 }, { x: 39.5, y: 55.2 }, { x: 62.8, y: 55 }, { x: 62.8, y: 42 }, { x: 67, y: 40.5 }, { x: 78, y: 42 }, { x: 81.5, y: 46 }, { x: 84.3, y: 46 }] },
    s3: { map: "summoning", x: 49.5, y: 5.2, via: [{ x: 58.5, y: 26.3 }, { x: 55, y: 26.3 }, { x: 49.8, y: 19 }, { x: 49.7, y: 13 }] },
    s4: { map: "summoning", x: 32.8, y: 55.4, via: [{ x: 58.5, y: 26.3 }, { x: 40, y: 26.4 }, { x: 36.5, y: 28.5 }, { x: 35.8, y: 37 }, { x: 33.6, y: 52 }] },
    s5: { map: "summoning", x: 32.5, y: 70.5, via: [{ x: 35.6, y: 56.6 }, { x: 36.2, y: 59.5 }, { x: 35, y: 64 }] },
    s6: { map: "jandice", x: 76.6, y: 44.3, via: [{ x: 30, y: 89.2 }, { x: 66.4, y: 89.2 }, { x: 66.8, y: 47.7 }, { x: 72, y: 44.3 }] },
    s7: { map: "upper-study", x: 30.4, y: 62.4, via: [{ x: 35.5, y: 86 }, { x: 32, y: 91.2 }, { x: 28.2, y: 86 }, { x: 28.2, y: 79 }, { x: 29.5, y: 72 }] },
    s8: { map: "summoning", x: 51, y: 69.5, via: [{ x: 36.2, y: 84 }, { x: 36, y: 59 }, { x: 39, y: 53 }, { x: 42.5, y: 47.7 }, { x: 46.5, y: 47.7 }, { x: 52.5, y: 51.5 }, { x: 54, y: 55.5 }, { x: 54, y: 61.5 }] },
    s9: { map: "laboratory", x: 60.4, y: 78.5, via: [{ x: 75.2, y: 25.6 }, { x: 59.8, y: 25.6 }, { x: 59.8, y: 37.1 }, { x: 60.2, y: 59.3 }] },
    s10: { map: "upper-study", x: 88, y: 45, via: [{ x: 61.5, y: 47 }, { x: 66.5, y: 47 }, { x: 66.5, y: 37.3 }, { x: 72, y: 37.3 }, { x: 72, y: 16 }, { x: 72, y: 37.3 }, { x: 78.5, y: 37.3 }, { x: 78.5, y: 47 }, { x: 81, y: 47 }] },
    s11: { map: "study", x: 68, y: 46.7, via: [{ x: 29.6, y: 42.8 }, { x: 33.1, y: 36.3 }, { x: 33.1, y: 13.7 }, { x: 33.1, y: 36.3 }, { x: 39.8, y: 42.8 }, { x: 45.9, y: 45.2 }, { x: 57.2, y: 46 }] },
    s12: { map: "study", x: 34.3, y: 52.6, via: [{ x: 57.2, y: 49.7 }, { x: 45.9, y: 49.7 }, { x: 39.8, y: 54.9 }, { x: 33.7, y: 61.4 }, { x: 33.7, y: 80.7 }, { x: 33.7, y: 61.4 }] },
  },
  links: [
    { map: "reliquary", x: 66.8, y: 34.3, to: "summoning", label: "On to Chamber of Summoning", via: [{ x: 84.3, y: 46 }, { x: 81.5, y: 46 }, { x: 78, y: 42 }, { x: 67, y: 40.5 }] },
    { map: "summoning", x: 62, y: 26.3, to: "reliquary", label: "Back to The Reliquary" },
    { map: "summoning", x: 26.2, y: 41, to: "jandice", label: "On to Jandice's chamber", via: [{ x: 35, y: 64 }, { x: 36.2, y: 59.5 }, { x: 34, y: 53 }, { x: 30.5, y: 48 }, { x: 27.5, y: 48 }] },
    { map: "jandice", x: 25.2, y: 84.6, to: "summoning", label: "Back to Chamber of Summoning" },
    { map: "summoning", x: 36.3, y: 90, to: "upper-study", label: "On to The Upper Study", via: [{ x: 35.8, y: 78 }, { x: 36.2, y: 83.5 }] },
    { map: "upper-study", x: 35.5, y: 81.8, to: "summoning", label: "Back to Chamber of Summoning", via: [{ x: 29.5, y: 72 }, { x: 28.2, y: 79 }, { x: 28.2, y: 86 }, { x: 32, y: 91.2 }, { x: 35.5, y: 86 }] },
    { map: "summoning", x: 48, y: 83, to: "laboratory", label: "On to The Laboratory", via: [{ x: 48.5, y: 80 }] },
    { map: "laboratory", x: 75.2, y: 19.3, to: "summoning", label: "Back to Chamber of Summoning" },
    { map: "laboratory", x: 75.9, y: 28.8, to: "upper-study", label: "On to The Upper Study", via: [{ x: 60.2, y: 59.3 }, { x: 59.8, y: 37.1 }, { x: 59.8, y: 25.6 }] },
    { map: "upper-study", x: 61.5, y: 64.5, to: "laboratory", label: "Back to The Laboratory" },
    { map: "upper-study", x: 66.6, y: 52.4, to: "study", label: "On to Headmaster's Study", via: [{ x: 81, y: 47 }, { x: 78.5, y: 47 }, { x: 78.5, y: 55.7 }, { x: 72.5, y: 55.7 }, { x: 72.5, y: 76 }, { x: 72.5, y: 55.7 }, { x: 66.6, y: 55.7 }] },
    { map: "study", x: 26.4, y: 47.6, to: "upper-study", label: "Back to The Upper Study" },
  ],
  pois: [
    { map: "summoning", x: 54.7, y: 54.8, label: "Door" },
    { map: "upper-study", x: 90.7, y: 40.1, label: "Eva's remains" },
    { map: "upper-study", x: 92.5, y: 52, label: "Lucien's remains" },
    { map: "laboratory", x: 54.2, y: 73.9, label: "Deed" },
  ],
};

export default maps;
