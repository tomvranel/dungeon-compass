import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for The Deadmines. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * the 2010 Cataclysm revamp looks different.
 *
 * Several Warcraft Wiki files have since been replaced by newer screenshots. The comment above each
 * entry names the exact file revision that was used and who first uploaded it.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2007-01-10, uploaded to WoWWiki by Varghedin:
    // https://warcraft.wiki.gg/images/archive/20070110110247%21Defias_Hideout.jpg
    {
      src: "/visuals/deadmines/entrance-hideout.webp",
      width: 600,
      height: 450,
      alt: "A large timber house in Moonbrook with an open door, barrels and a lamp post beside it.",
      caption: "Defias Hideout in Moonbrook: go through this door, then down into the mine.",
      marks: [{ x: 31, y: 56, label: "Door" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Defias_Hideout.jpg" },
    },
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/the-deadmines-dungeon-entrance-portal-wow-forever.webp
    {
      src: "/visuals/deadmines/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "A blue instance portal at the end of a timber-framed mine tunnel, lit by lanterns.",
      caption: "At the bottom of the mine, walk into this blue portal.",
      marks: [{ x: 60, y: 55, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/the-deadmines/" },
    },
  ],
  steps: {
    // Uploaded to WoWWiki by TeeSon5 on 2009-11-18 (only revision).
    s4: [
      {
        src: "/visuals/deadmines/s4-rhahkzor-door.webp",
        width: 1317,
        height: 1150,
        alt: "A large open arched door between big metal tanks and pipes in a mine cave.",
        caption: "Rhahk'zor guards this big arched door. Once he dies, it opens.",
        marks: [{ x: 51, y: 55, label: "Door" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Deadmines_Inside.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-01-10; the current file is the same picture.
    s6: [
      {
        src: "/visuals/deadmines/s6-lumber-camp.webp",
        width: 600,
        height: 450,
        alt: "A cavern full of huge logs and beams, with goblins at work and a Shredder in the back.",
        caption: "Goblin lumber camp: giant logs everywhere. The walking machine is Sneed's Shredder.",
        marks: [{ x: 38, y: 66, label: "Shredder" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Mast_Room.jpg" },
      },
    ],
    // Revision of 2007-01-10, uploaded to WoWWiki by Varghedin (the current file is a Cataclysm picture):
    // https://warcraft.wiki.gg/images/archive/20070110110251%21Goblin_Foundry.jpg
    s7: [
      {
        src: "/visuals/deadmines/s7-foundry.webp",
        width: 600,
        height: 450,
        alt: "A huge smelting pot hanging on chains, pouring molten metal in a round chamber.",
        caption: "Gilnid's foundry: molten metal pours from a huge pot hanging on chains.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Goblin_Foundry.jpg" },
      },
    ],
    s8: [
      // Revision of 2008-06-04, uploaded to WoWWiki by Rolandius:
      // https://warcraft.wiki.gg/images/archive/20080604115000%21Defias_Cannon.jpg
      {
        src: "/visuals/deadmines/s8-cannon-door.webp",
        width: 1024,
        height: 768,
        alt: "A large cannon on a wooden carriage, aimed at a gold-studded iron door on the left.",
        caption: "The cannon aims at the iron door. Use the gunpowder on the cannon.",
        marks: [
          { x: 45, y: 38, label: "Cannon" },
          { x: 8, y: 32, label: "Iron door" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Defias_Cannon.jpg" },
      },
      // Current revision, uploaded to WoWWiki by TherasTaneel on 2010-06-16 (before the object was removed in 4.0.3a).
      {
        src: "/visuals/deadmines/s8-gunpowder-keg.webp",
        width: 271,
        height: 344,
        alt: "A small wooden powder keg with a fuse sticking out of the top.",
        caption: "Loot the gunpowder from this small keg, in an alcove before the cannon.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Defias_Gunpowder.jpg" },
      },
    ],
    // Revision of 2007-01-10, uploaded to WoWWiki by Varghedin:
    // https://warcraft.wiki.gg/images/archive/20070110110236%21Ironclad_Cove.jpg
    s9: [
      {
        src: "/visuals/deadmines/s9-cove-docks.webp",
        width: 600,
        height: 450,
        alt: "A wooden dock leading across dark water to a large armored ship in a sea cave.",
        caption: "The pirate cove: cross the docks to the Defias ship. Mr. Smite guards it.",
        marks: [{ x: 52, y: 55, label: "Ship" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Ironclad_Cove.jpg" },
      },
    ],
    // Revision of 2007-01-10, uploaded to WoWWiki by Varghedin:
    // https://warcraft.wiki.gg/images/archive/20070110122357%21The_Deadmines_Exit.jpg
    s13: [
      {
        src: "/visuals/deadmines/s13-exit.webp",
        width: 600,
        height: 450,
        alt: "A small wooden shed built into a grassy hillside in the rain.",
        caption: "The exit tunnel brings you out at this small shed in the Westfall hills.",
        marks: [{ x: 52, y: 66, label: "Exit" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:The_Deadmines_Exit.jpg" },
      },
    ],
  },
};

export default photos;
