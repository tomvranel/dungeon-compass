import type { DungeonMaps } from "@/lib/visuals";

// Blizzard's in-game map of Stratholme's living side, Crusaders' Square (Cataclysm Classic copy served by Wowhead,
// zone 2017 floor 1). The file lives in public/visuals/stratholme, shared with the Service Gate wing, whose route
// stays on floor 2.
// Positions: recorded spawn points (Wrath-era database) for The Unforgiven, Malor, Willey, Galford and Dathrohan,
// Ezra Grimm's shop sign and the Festival Lane and Crusaders' Square postboxes. The Bastion line passes the recorded
// Bastion Door, Hoard Door, Hoard portcullis and Hall of the High Command door. Placed from the guide text: King's
// Square (inside the gate), Balzaphon (past the Market Row postbox), Timmy (the map's skull in Crusaders' Square)
// and Malown (at the Crusaders' Square postbox; he comes to whichever box is opened third).
const credit = { by: "Blizzard Entertainment, via Wowhead", url: "https://www.wowhead.com/cata/zone=2017" };

const maps: DungeonMaps = {
  maps: [
    { id: "crusaders-square", label: "Crusaders' Square", src: "/visuals/stratholme/map-crusaders-square.webp", width: 1024, height: 683, credit },
  ],
  portal: { map: "crusaders-square", x: 66.2, y: 88.3 },
  pins: {
    // Just inside the gate, in the south road of King's Square.
    s2: { map: "crusaders-square", x: 66, y: 56 },
    // Left along the road to its dead end, where the shop sign hangs.
    s3: {
      map: "crusaders-square",
      x: 54.8,
      y: 70.2,
      via: [
        { x: 61, y: 57.5 }, { x: 57.6, y: 61.5 }, { x: 56.2, y: 66 },
      ],
    },
    // North up the west road, then the cul-de-sac on the north side of the street.
    s4: {
      map: "crusaders-square",
      x: 49.6,
      y: 16.5,
      via: [
        { x: 60, y: 55.5 }, { x: 60, y: 31.5 }, { x: 56, y: 28 }, { x: 52.5, y: 26 }, { x: 50, y: 22.5 },
      ],
    },
    // East along Market Row, past its postbox.
    s5: {
      map: "crusaders-square",
      x: 79,
      y: 16.6,
      via: [
        { x: 50, y: 22.5 }, { x: 52.5, y: 26 }, { x: 56, y: 28 }, { x: 58.6, y: 30.6 }, { x: 61.5, y: 29.5 },
        { x: 64, y: 26.5 }, { x: 67, y: 23.5 }, { x: 71, y: 20.9 }, { x: 74.5, y: 20.4 }, { x: 77, y: 18.6 },
      ],
    },
    // On round the corner and south into Festival Lane; the postbox is on the west side of the square.
    s6: {
      map: "crusaders-square",
      x: 81.6,
      y: 31.8,
      via: [
        { x: 50, y: 22.5 }, { x: 52.5, y: 26 }, { x: 56, y: 28 }, { x: 58.6, y: 30.6 }, { x: 61.5, y: 29.5 },
        { x: 64, y: 26.5 }, { x: 67, y: 23.5 }, { x: 71, y: 20.9 }, { x: 74.5, y: 20.4 }, { x: 78, y: 20.3 },
        { x: 81, y: 20.8 }, { x: 82.3, y: 24.5 }, { x: 82.2, y: 29 },
      ],
    },
    // West down the street with two portcullises into Crusaders' Square.
    s7: {
      map: "crusaders-square",
      x: 34.5,
      y: 25.5,
      via: [
        { x: 50, y: 22.5 }, { x: 47.1, y: 24.8 }, { x: 42.6, y: 28.1 }, { x: 39, y: 27.5 },
      ],
    },
    // The Crusaders' Square postbox, at the foot of the Bastion stairs.
    s8: { map: "crusaders-square", x: 36.6, y: 33.2 },
    // Up the stairs through the Bastion Door to Malor's room.
    s9: {
      map: "crusaders-square",
      x: 30.4,
      y: 40,
      via: [
        { x: 34.6, y: 29.5 }, { x: 33.6, y: 32.6 }, { x: 31.9, y: 34.8 }, { x: 31, y: 37.5 },
      ],
    },
    // Through the pillared room into the first hall, the Hoard Door, the Hoard and its portcullis, to the armory.
    s10: {
      map: "crusaders-square",
      x: 3.6,
      y: 50.1,
      via: [
        { x: 28.5, y: 43.5 }, { x: 25, y: 47 }, { x: 22.2, y: 49.3 }, { x: 20.5, y: 51.2 }, { x: 19.7, y: 51.5 },
        { x: 18.2, y: 53 }, { x: 16.6, y: 54.6 }, { x: 14.3, y: 52 }, { x: 12.4, y: 48.8 }, { x: 10.2, y: 49.8 },
        { x: 8.4, y: 52.2 }, { x: 6.3, y: 53.9 }, { x: 4.6, y: 52.8 },
      ],
    },
    // Back out of the Hoard, down the first hall, through the Hall of the High Command door and down the long hall.
    s11: {
      map: "crusaders-square",
      x: 27.1,
      y: 75.1,
      via: [
        { x: 4.6, y: 52.8 }, { x: 6.3, y: 53.9 }, { x: 8.4, y: 52.2 }, { x: 10.2, y: 49.8 }, { x: 12.4, y: 48.8 },
        { x: 14.3, y: 52 }, { x: 16.6, y: 54.6 }, { x: 18.2, y: 53 }, { x: 19.7, y: 51.5 }, { x: 21.3, y: 52.1 },
        { x: 22.9, y: 55.4 }, { x: 22.2, y: 56.9 }, { x: 20.4, y: 57.2 }, { x: 19.6, y: 58.6 }, { x: 24, y: 68.3 },
        { x: 25.2, y: 71.3 }, { x: 26, y: 73.6 },
      ],
    },
    // Across the way into the Crimson Throne.
    s12: { map: "crusaders-square", x: 18.8, y: 83.7, via: [{ x: 24.6, y: 77.6 }, { x: 22.9, y: 79.3 }] },
    // The brazier stands in Balnazzar's room.
    s13: { map: "crusaders-square", x: 18.8, y: 83.7 },
  },
};

export default maps;
