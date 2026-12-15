import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Gnomeregan. Only original WoW (2004-2010) pictures: Blizzard never redesigned the
 * dungeon, but several Warcraft Wiki files have since been replaced by newer retail screenshots.
 *
 * The comment above each entry names the exact file revision that was used. Warcraft Wiki lists the
 * older uploads under a placeholder account; the uploader names and dates come from the same files'
 * history on the WoWWiki archive (wowwiki-archive.fandom.com).
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2006-07-31, uploaded to WoWWiki by Varghedin (the current file is a newer retail picture):
    // https://warcraft.wiki.gg/images/archive/20060731192725%21Gnomeregan_Entrance.jpg
    {
      src: "/visuals/gnomeregan/entrance.webp",
      width: 600,
      height: 450,
      alt: "A large round gnomish gate built into a snowy mountainside, with green fumes rising from vents above it and pine trees around.",
      caption: "Gnomeregan's gate in north-west Dun Morogh. The elevator down is just inside.",
      marks: [{ x: 51, y: 65, label: "Door" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Gnomeregan_Entrance.jpg" },
    },
  ],
  steps: {
    s2: [
      // Wowhead screenshot 82194, uploaded to WoWWiki by Rolandius on 2008-06-04; the current file is that upload:
      // https://warcraft.wiki.gg/images/Workshop_Door.jpg
      {
        src: "/visuals/gnomeregan/s2-back-door.webp",
        width: 1143,
        height: 712,
        alt: "A player in a dark tunnel in front of a wide gate that has been raised. Behind it, a swirling blue-green instance portal fills the doorway.",
        caption: "The back door, opened with the Workshop Key. The portal is right behind it.",
        marks: [{ x: 72, y: 66, label: "Portal" }],
        credit: { by: "Warcraft Wiki (Wowhead screenshot)", url: "https://warcraft.wiki.gg/wiki/File:Workshop_Door.jpg" },
      },
      // Revision of 2005-03-12, uploaded to WoWWiki by OwlBoy (a model picture of the object):
      // https://warcraft.wiki.gg/images/archive/20050312212655%21Punchcard_machine.png
      {
        src: "/visuals/gnomeregan/s2-punchograph.webp",
        width: 230,
        height: 230,
        alt: "A boxy grey machine with a slanted top holding a sheet of punched paper, a bent pipe on one side and switches on the front.",
        caption: "A Matrix Punchograph. The first one, 3005-A, is out here in the tunnels.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Punchcard_machine.png" },
      },
    ],
    s5: [
      // Uploaded to WoWWiki by Varghedin on 2007-12-13 (only revision):
      // https://warcraft.wiki.gg/images/Clean_Zone.jpg
      {
        src: "/visuals/gnomeregan/s5-clean-room.webp",
        width: 800,
        height: 600,
        alt: "A large dim hall seen from the top of a ramp, lit by ceiling spotlights, with an arched doorway at the far end and small blue machines on the floor.",
        caption: "The Clean Zone. The blue machine on the right is the Sparklematic 5200.",
        marks: [{ x: 90, y: 74, label: "Sparklematic" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Clean_Zone.jpg" },
      },
      // Revision of 2008-04-24, uploaded to WoWWiki by Coobra (the current file is a newer picture):
      // https://warcraft.wiki.gg/images/archive/20080424053348%21Sparklematic_5200.jpg
      {
        src: "/visuals/gnomeregan/s5-sparklematic.webp",
        width: 448,
        height: 537,
        alt: "A small blue machine on four short legs, with a glass dome on top and a coin slot and buttons on its front panel.",
        caption: "The Sparklematic 5200: put Grime-Encrusted Objects in, get wrapped boxes out.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Sparklematic_5200.jpg" },
      },
    ],
    // Revision of 2007-06-02, uploaded to WoWWiki by Adys (the current file shows the newer model):
    // https://warcraft.wiki.gg/images/archive/20070602082113%21Kernobee.jpg
    s6: [
      {
        src: "/visuals/gnomeregan/s6-kernobee.webp",
        width: 493,
        height: 233,
        alt: "A green-skinned leper gnome in torn, bandaged clothes lying face down on a dark floor.",
        caption: "Kernobee lies on the Dormitory floor like this. Talk to him to start.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Kernobee.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-13 (only revision):
    // https://warcraft.wiki.gg/images/Launch_Bay.jpg
    s7: [
      {
        src: "/visuals/gnomeregan/s7-launch-bay.webp",
        width: 800,
        height: 600,
        alt: "A huge round machine hall with a giant mechanical claw hanging from the ceiling over orange metal walkways, and two gnomes on the floor below.",
        caption: "The Launch Bay, a huge round hall. Electrocutioner 6000 waits on the central platform.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Launch_Bay.jpg" },
      },
    ],
    s10: [
      // Revision of 2007-12-13, uploaded to WoWWiki by Varghedin (the current file is a newer retail picture):
      // https://warcraft.wiki.gg/images/archive/20071213165623%21Tinkers%27_Court.jpg
      {
        src: "/visuals/gnomeregan/s10-tinkers-court.webp",
        width: 800,
        height: 600,
        alt: "A round chamber with a big spider-like machine hanging from the ceiling, ringed by golden pillars with gnome faces. A red button sits at the foot of the nearest pillar.",
        caption: "Thermaplugg's room. The red button at each pillar's foot stops its bombs.",
        marks: [{ x: 83, y: 69, label: "Button" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Tinkers%27_Court.jpg" },
      },
      // Uploaded to WoWWiki by TherasTaneel on 2009-10-31 (only revision; a close-up of the object):
      // https://warcraft.wiki.gg/images/Thermaplugg%27s_Safe.jpg
      {
        src: "/visuals/gnomeregan/s10-safe.webp",
        width: 352,
        height: 267,
        alt: "A small dark blue metal chest with rivets and a chained gear emblem on the front.",
        caption: "Thermaplugg's Safe, behind him. His Safe Combination opens it.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Thermaplugg%27s_Safe.jpg" },
      },
    ],
  },
};

export default photos;
