import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Razorfen Downs. Only original WoW (2004-2010) pictures: Cataclysm moved the way in to
 * Thousand Needles, and Mists of Pandaria reworked the bosses inside.
 *
 * The comment above each entry names the exact file revision that was used. Warcraft Wiki lists the
 * older uploads under a placeholder account; the uploader names and dates come from the same files'
 * history on the WoWWiki archive (wowwiki-archive.fandom.com), whose checksums match these files.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2006-09-15, uploaded to WoWWiki by Varghedin (the current file is a 2025 picture). The wiki
    // captions it "The entrance to Razorfen Downs is thought to be Agamaggan's skull":
    // https://warcraft.wiki.gg/images/archive/20250830171326%21Razorfen_Downs.jpg
    {
      src: "/visuals/razorfen-downs/entrance.webp",
      width: 600,
      height: 450,
      alt: "A huge boar skull lying under a canopy of thorny branches in a dim, blue-lit hollow, with small candles burning at its base.",
      caption: "The giant boar skull deep in the bramble maze marks the way in.",
      marks: [{ x: 40, y: 45, label: "Skull" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Razorfen_Downs.jpg" },
    },
  ],
  steps: {
    s3: [
      // Uploaded to WoWWiki by Varghedin on 2007-12-14 (only revision):
      // https://warcraft.wiki.gg/images/Caller%27s_Chamber.jpg
      {
        src: "/visuals/razorfen-downs/s3-callers-chamber.webp",
        width: 800,
        height: 600,
        alt: "A dim cavern under thorny branches with a round gong hanging from a rope in the middle, and armored undead and a spiky-haired quilboar standing around it.",
        caption: "The Caller's Chamber. The gong hangs from a rope in the middle of the room.",
        marks: [{ x: 52, y: 40, label: "Gong" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Caller%27s_Chamber.jpg" },
      },
      // Uploaded to WoWWiki by Coobra on 2008-05-29 (only revision):
      // https://warcraft.wiki.gg/images/Gong.jpg
      {
        src: "/visuals/razorfen-downs/s3-gong.webp",
        width: 679,
        height: 737,
        alt: "A round, battered bronze gong with a red rune painted on it, hanging from thick ropes.",
        caption: "The gong up close. Ring it three times: two spider waves, then Tuten'kash.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Gong.jpg" },
      },
    ],
    // Current revision, uploaded to WoWWiki by TherasTaneel on 2009-10-10:
    // https://warcraft.wiki.gg/images/Belnistrasz%27s_Brazier.jpg
    s5: [
      {
        src: "/visuals/razorfen-downs/s5-brazier.webp",
        width: 484,
        height: 383,
        alt: "A wide, eight-sided stone brazier with a log fire burning in it, on a dusty cave floor.",
        caption: "Belnistrasz's brazier. When his ritual ends, click it to finish the quest.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Belnistrasz%27s_Brazier.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-14 (only revision):
    // https://warcraft.wiki.gg/images/Bone_Pile.jpg
    s6: [
      {
        src: "/visuals/razorfen-downs/s6-bone-pile.webp",
        width: 800,
        height: 600,
        alt: "A huge heap of bones in a cavern under thorny branches, with a lone figure standing on top and dozens of small skeletons around its foot.",
        caption: "The Bone Pile. Mordresh stands on top; weak skeletons swarm around it.",
        marks: [{ x: 57, y: 33, label: "Mordresh" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Bone_Pile.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-14 (only revision):
    // https://warcraft.wiki.gg/images/Spiral_of_Thorns.jpg
    s8: [
      {
        src: "/visuals/razorfen-downs/s8-spiral.webp",
        width: 800,
        height: 600,
        alt: "A large rocky mound under a canopy of thorny branches, with undead walking a path along its side and a rope bridge on the right.",
        caption: "The Spiral of Thorns. Clear the packs on its path as you climb to Amnennar.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Spiral_of_Thorns.jpg" },
      },
    ],
  },
};

export default photos;
