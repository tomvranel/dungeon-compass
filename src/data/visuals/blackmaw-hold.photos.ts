import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Blackmaw Hold. The dungeon is new in WoW: Forever (2026), so only Forever pictures exist.
 * Few were published: the Warcraft Tavern guide has the entrance tunnel, its Barrow Deeps raid guide has the
 * raid portal behind Varrox, and Blizzard's reveal press kit has one shot inside the dungeon.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/wow-forever-blackmaw-hold-tunnel-entrance.webp
    {
      src: "/visuals/blackmaw-hold/entrance-tunnel.webp",
      width: 1200,
      height: 675,
      alt: "A tunnel mouth under a huge fallen log propped up on thick roots, in a forest of red and orange autumn trees.",
      caption: "The furbolg tunnel under a giant log. The portal is a long way in.",
      marks: [{ x: 56, y: 64, label: "Tunnel" }],
      credit: {
        by: "Warcraft Tavern (Luxrah)",
        url: "https://www.warcrafttavern.com/forever/guides/blackmaw-hold/",
      },
    },
  ],
  steps: {
    // Official Blizzard screenshot from the WoW: Forever reveal press kit (blizzard.gamespress.com/wowforeverreveal),
    // filed as "TimbermawHold"; uploaded to Warcraft Wiki by Surafbrov on 2026-09-12 and captioned there "Inside the
    // dungeon". The lake with a dock matches Blackmaw Stillwater beside Blackmaw Grove on Method.gg's map of the
    // outdoor part. The wiki's 1600px rendition of https://warcraft.wiki.gg/images/Dungeon_TimbermawHold_057.jpg
    // was used.
    s1: [
      {
        src: "/visuals/blackmaw-hold/s1-grove.webp",
        width: 1400,
        height: 788,
        alt: "A still lake at dusk with a wooden dock and furbolg huts on the shore, under tall red-leaved trees. A furbolg stands on the dock.",
        caption: "Blackmaw Grove is outdoors: furbolg huts by a lake. Mounts work here.",
        credit: {
          by: "Blizzard Entertainment, via Warcraft Wiki",
          url: "https://warcraft.wiki.gg/wiki/File:Dungeon_TimbermawHold_057.jpg",
        },
      },
    ],
    // Warcraft Tavern Barrow Deeps raid guide by Luxrah, uploaded December 2026 ("The Barrow Deeps raid entrance
    // in Blackmaw Hold"):
    // https://www.warcrafttavern.com/wp-content/uploads/2026/12/barrow-deeps-blackmaw-hold-raid-portal-entrance-wow-forever.webp
    s11: [
      {
        src: "/visuals/blackmaw-hold/s11-raid-portal.webp",
        width: 1200,
        height: 675,
        alt: "A green swirling portal under a huge jaw-shaped wooden arch with tusks, in a dark cave.",
        caption: "Right behind Varrox, this green portal leads into the Barrow Deeps raid.",
        marks: [{ x: 50, y: 68, label: "Raid portal" }],
        credit: {
          by: "Warcraft Tavern (Luxrah)",
          url: "https://www.warcrafttavern.com/forever/guides/barrow-deeps/",
        },
      },
    ],
  },
};

export default photos;
