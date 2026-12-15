import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Zul'Farrak. Blizzard never redesigned it, but original WoW pictures are used where they
 * exist. Most of the Warcraft Wiki files were moved over from Wowpedia/WoWWiki in October 2023 under the
 * "Curse1" account; the comment above each entry names the original upload, checked by file hash or by
 * the Fandom upload history.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Uploaded to WoWWiki by Varghedin on 2006-12-01 (only revision; the wiki captions it "The entrance to
    // Zul'Farrak"): https://warcraft.wiki.gg/images/Zul%27Farrak_entrance.jpg
    {
      src: "/visuals/zulfarrak/entrance.webp",
      width: 600,
      height: 450,
      alt: "Sandstone troll ruins in the desert sand: carved obelisks, a low wall and a broken arch below a steep rocky hill.",
      caption: "Look for these troll ruins at the city entrance in north-west Tanaris.",
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Zul%27Farrak_entrance.jpg" },
    },
  ],
  steps: {
    // Uploaded to Warcraft Wiki by Bru'tokus on 2025-07-18 (only revision); it carries a Wowhead watermark.
    // The graveyard was never changed. https://warcraft.wiki.gg/images/Shallow_Grave_ZF.jpg
    s3: [
      {
        src: "/visuals/zulfarrak/s3-graves.webp",
        width: 1400,
        height: 875,
        alt: "A walled sandstone courtyard whose sandy floor is covered in rows of low, rounded mounds.",
        caption: "The low sand mounds are graves. Theka the Martyr patrols between them.",
        credit: { by: "Wowhead, via Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Shallow_Grave_ZF.jpg" },
      },
    ],
    // Current revision, uploaded to WoWWiki by Shandris on 2007-06-29 (same file hash). The wiki captions it
    // "The pyramid of Zul'Farrak, part of the troll rush event": https://warcraft.wiki.gg/images/Zul%27Farrak.jpg
    s6: [
      {
        src: "/visuals/zulfarrak/s6-pyramid.webp",
        width: 640,
        height: 512,
        alt: "A stepped sandstone pyramid with a wide central staircase at the end of a sandy courtyard, with troll huts on the right, at night.",
        caption: "Bly's crew is caged on top. Later the trolls charge up these stairs.",
        marks: [
          { x: 49, y: 33, label: "Top" },
          { x: 50, y: 49, label: "Stairs" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Zul%27Farrak.jpg" },
      },
    ],
    // First uploaded to Wowpedia on 2007-11-16 (only revision; the uploader isn't recorded):
    // https://warcraft.wiki.gg/images/Gong_of_Zul%27Farrak.jpg
    s12: [
      {
        src: "/visuals/zulfarrak/s12-gong.webp",
        width: 400,
        height: 320,
        alt: "A large round metal gong hanging between two carved stone pillars, with piles of skulls and burning torches beside them.",
        caption: "Ring this gong by the pool with the Mallet of Zul'Farrak to summon Gahz'rilla.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Gong_of_Zul%27Farrak.jpg" },
      },
    ],
  },
};

export default photos;
