import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game maps of Gordok Commons and of the Prison of Immol'thar, which also shows the Athenaeum
// (Cataclysm Classic copies served by Wowhead, zone 2557 floors 1 and 4). The files live in public/visuals/dire-maul,
// shared by the three wings.
// Positions: Guard Mol'dar, Stomper Kreeg, Fengus's Chest, the Broken Trap, Knot Thimblejack, the Ogre Tannin Basket,
// the Gordok Inner Door, Captain Kromcrush, King Gordok, Mizzle the Crafty, the Gordok Courtyard Door, the door to the
// Athenaeum and Lorekeeper Lydros are recorded spawn points (Wrath-era database, same map bounds). Fengus and Slip'kik
// patrol; their pins sit on their patrol paths at the chest and the trap, where the map draws their skulls. The lines
// between the levels of the ramp room follow Kromcrush's recorded walk from his hall down to Fengus's room. Blizzard's
// maps don't draw the passage from the door near Mol'dar to the Athenaeum; it arrives at the Athenaeum's east end
// (placed from Wowhead's render of the Classic zone).
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2557" };

const maps: DungeonMaps = {
  maps: [
    { id: "commons", label: "Gordok Commons", src: "/visuals/dire-maul/map-gordok-commons.webp", width: 1024, height: 683, credit },
    { id: "athenaeum", label: "The Athenaeum", src: "/visuals/dire-maul/map-prison-of-immolthar.webp", width: 1024, height: 683, credit },
  ],
  // The portal in the alcove under the big hall's south wall; you step out on its upper walkway.
  portal: { map: "commons", x: 71.9, y: 92.6 },
  pins: {
    // Through the south wall onto the walkway, then down the steps into the sunken floor where Mol'dar stands.
    s2: {
      map: "commons",
      x: 70.5,
      y: 76.5,
      via: [{ x: 71.9, y: 89.2 }, { x: 69.3, y: 87.8 }, { x: 69.3, y: 84.5 }, { x: 69.8, y: 80.5 }],
    },
    // Up the north steps, past Kreeg's corner, and between the two pillars into Fengus's room.
    s3: {
      map: "commons",
      x: 49.2,
      y: 78.2,
      via: [
        { x: 69.3, y: 72.5 }, { x: 68.8, y: 68.8 }, { x: 61.2, y: 68.8 }, { x: 60.8, y: 77.5 }, { x: 58.3, y: 78.2 },
        { x: 55.5, y: 78.2 },
      ],
    },
    // Out through the Gordok Courtyard Door and along the corridor that bends north into Slip'kik's walkway.
    s4: {
      map: "commons",
      x: 26.5,
      y: 57.8,
      via: [
        { x: 44, y: 78.3 }, { x: 40.3, y: 78.4 }, { x: 34, y: 78.5 }, { x: 30.3, y: 78.2 }, { x: 28.2, y: 76.5 },
        { x: 27.4, y: 73 }, { x: 27.1, y: 69 }, { x: 26.9, y: 62 },
      ],
    },
    s5: { map: "commons", x: 22.6, y: 53.9, via: [{ x: 24.2, y: 56.2 }] },
    // The basket stands one level up, right above Knot: south along the walkway, then up the ramp.
    s6: {
      map: "commons",
      x: 22.6,
      y: 53.9,
      via: [
        { x: 23.6, y: 57.8 }, { x: 24.3, y: 63 }, { x: 24.3, y: 67.3 }, { x: 23.3, y: 67.3 }, { x: 23.3, y: 60 },
        { x: 23.3, y: 55 },
      ],
    },
    s7: { map: "commons", x: 22.6, y: 53.9 },
    // Up the ramp again, across the upper room and south to the door.
    s8: {
      map: "commons",
      x: 29.2,
      y: 65.7,
      via: [
        { x: 23.6, y: 57.8 }, { x: 24.3, y: 63 }, { x: 24.3, y: 67.3 }, { x: 23.3, y: 67.3 }, { x: 23.3, y: 60 },
        { x: 23.3, y: 54.5 }, { x: 27.6, y: 54.6 }, { x: 27.6, y: 60 }, { x: 27.6, y: 65.7 },
      ],
    },
    s9: { map: "commons", x: 31.8, y: 51.4, via: [{ x: 31.7, y: 65.6 }, { x: 31.8, y: 60 }] },
    s10: { map: "commons", x: 32, y: 27.7, via: [{ x: 31.6, y: 43.1 }] },
    // Mizzle appears in the throne room's entrance.
    s11: { map: "commons", x: 31.6, y: 43.1 },
    // Lorekeeper Lydros; the route back through the wing to the door is on the floor link.
    s12: { map: "athenaeum", x: 73.6, y: 17.3, via: [{ x: 80, y: 15.2 }] },
  },
  links: [
    {
      map: "commons",
      to: "athenaeum",
      x: 62.7,
      y: 82.2,
      label: "On to the Athenaeum",
      // From the throne room back down through the wing, past Mol'dar to the door in the sunken floor's west wall.
      via: [
        { x: 31.8, y: 51.4 }, { x: 31.8, y: 60 }, { x: 31.7, y: 65.6 }, { x: 29.2, y: 65.7 }, { x: 27.6, y: 65.7 },
        { x: 27.6, y: 60 }, { x: 27.6, y: 54.6 }, { x: 23.3, y: 54.5 }, { x: 23.3, y: 60 }, { x: 23.3, y: 67.3 },
        { x: 24.3, y: 67.3 }, { x: 24.3, y: 63 }, { x: 23.6, y: 57.8 }, { x: 22.6, y: 53.9 }, { x: 24.2, y: 56.2 },
        { x: 26.5, y: 57.8 }, { x: 26.9, y: 62 },
        { x: 27.1, y: 69 }, { x: 27.4, y: 73 }, { x: 28.2, y: 76.5 }, { x: 30.3, y: 78.2 }, { x: 34, y: 78.5 },
        { x: 40.3, y: 78.4 }, { x: 44, y: 78.3 }, { x: 49.2, y: 78.2 }, { x: 55.5, y: 78.2 }, { x: 58.3, y: 78.2 },
        { x: 60.8, y: 77.5 }, { x: 61.2, y: 68.8 }, { x: 68.8, y: 68.8 }, { x: 69.3, y: 72.5 }, { x: 70.5, y: 76.5 },
        { x: 66.5, y: 80.3 }, { x: 64.3, y: 82 },
      ],
    },
    { map: "athenaeum", to: "commons", x: 86, y: 11.3, label: "Back to Gordok Commons" },
  ],
  pois: [
    { map: "commons", x: 62.5, y: 67.3, label: "Kreeg" },
    { map: "commons", x: 40.3, y: 78.2, label: "Courtyard Door" },
  ],
};

export default maps;
