import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Uldaman. Blizzard never redesigned this dungeon (Uldaman: Legacy of Tyr is a separate,
 * newer dungeon), and most pictures here are original WoW uploads from 2007-2008. Two are 2023 pictures of
 * spots that still look exactly as they did then. Cataclysm reshaped the Badlands outside, so there is no
 * outdoor picture.
 *
 * The comment above each entry names the exact file revision that was used. Warcraft Wiki lists the
 * older uploads under a placeholder account; the uploader names and dates come from the same files'
 * history on the WoWWiki archive (wowwiki-archive.fandom.com) or Wowpedia, whose checksums match these files.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2008-04-01, uploaded to WoWWiki by Gourra with the summary "Screenshot of the entrance to
    // Uldaman" (the current file is a newer retail picture):
    // https://warcraft.wiki.gg/images/archive/20080401173224%21Uldaman_entrance.jpg
    {
      src: "/visuals/uldaman/entrance.webp",
      width: 659,
      height: 427,
      alt: "A dusty dig site in a huge cavern: wooden scaffolding and tents in front of a stone temple front with giant statues, and a glowing doorway between its columns.",
      caption: "The end of the dig tunnels. The portal glows in the temple front.",
      marks: [{ x: 59, y: 60, label: "Portal" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Uldaman_entrance.jpg" },
    },
    // Shown as "Uldaman Dungeon Entrance" in Warcraft Tavern's Forever guide. The file was first uploaded in
    // October 2023 as the header image of a Wrath Classic news post, so it is most likely a Wrath Classic screenshot:
    // https://www.warcrafttavern.com/wp-content/uploads/2023/10/Wrath-October-Hotfix-Roundup-Featured-Image.jpg
    {
      src: "/visuals/uldaman/entrance-portal.webp",
      width: 1400,
      height: 788,
      alt: "An arched doorway filled with orange mist and rimmed in blue light, at the top of a few steps, between dark green columns and two purple stone giants holding up the roof.",
      caption: "The portal up close, at the top of a short flight of steps.",
      marks: [{ x: 60, y: 44, label: "Portal" }],
      credit: { by: "Warcraft Tavern", url: "https://www.warcrafttavern.com/forever/guides/uldaman/" },
    },
  ],
  steps: {
    // Uploaded to WoWWiki by Coobra on 2008-04-29 (only revision):
    // https://warcraft.wiki.gg/images/Baelog%27s_Chest.jpg
    s3: [
      {
        src: "/visuals/uldaman/s3-chest.webp",
        width: 509,
        height: 469,
        alt: "A small wooden chest with a rounded lid and red metal bands, standing on a low red table.",
        caption: "Baelog's Chest, behind the Lost Dwarves. The Gni'kiv Medallion is inside.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Baelog%27s_Chest.jpg" },
      },
    ],
    s5: [
      // Revision of 2007-12-15, uploaded to WoWWiki by Varghedin (the current file is a 2023 picture):
      // https://warcraft.wiki.gg/images/archive/20231119142143%21Map_Chamber.jpg
      {
        src: "/visuals/uldaman/s5-map-room.webp",
        width: 1024,
        height: 768,
        alt: "A sandy cavern with tents and wooden posts. A miniature town of green-roofed houses sits in a hollow, with a small stone pedestal at its edge and a large carved stone door in the far wall.",
        caption: "The Map Room. Use the staff on the keystone by the model town.",
        marks: [
          { x: 42, y: 72, label: "Keystone" },
          { x: 70, y: 50, label: "Sealed door" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Map_Chamber.jpg" },
      },
      // Uploaded by DeludedTroll on 2023-11-19 (only revision). Era unknown (Wrath Classic or retail; retail still
      // shows the staff when the door opens). The keystone and the door look the same as in the 2007 picture above:
      // https://warcraft.wiki.gg/images/Staff_of_Prehistoria.jpg
      {
        src: "/visuals/uldaman/s5-staff.webp",
        width: 1400,
        height: 985,
        alt: "A golden staff with a curled head standing upright in a stone pedestal, shooting a blue beam at a tall carved double door.",
        caption: "The staff in the keystone shoots a beam at the door, and Ironaya comes out.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Staff_of_Prehistoria.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Coobra on 2008-04-29 (only revision). The object was removed from retail in Cataclysm:
    // https://warcraft.wiki.gg/images/Tablet_of_Will.jpg
    s9: [
      {
        src: "/visuals/uldaman/s9-tablet.webp",
        width: 496,
        height: 618,
        alt: "An upright reddish stone slab carved with rows of runes around a figure in the middle.",
        caption: "The Tablet of Will, the carved stone you take after Galgann.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Tablet_of_Will.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-15 (only revision). The wiki calls the room the Hall of the Crafters:
    // https://warcraft.wiki.gg/images/Hall_of_the_Crafters.jpg
    s11: [
      {
        src: "/visuals/uldaman/s11-stonekeepers.webp",
        width: 800,
        height: 600,
        alt: "A round hall with tall dark columns under a domed ceiling. Dark stone golems stand around a raised floor with a small green altar in the middle, and a bright doorway glows at the back.",
        caption: "The round room above Archaedas. The altar in the middle wakes the Stonekeepers.",
        marks: [{ x: 51, y: 70, label: "Altar" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Hall_of_the_Crafters.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-15 (only revision). The wiki calls the room Khaz'goroth's Seat:
    // https://warcraft.wiki.gg/images/Khaz%27goroth%27s_Seat.jpg
    s12: [
      {
        src: "/visuals/uldaman/s12-archaedas.webp",
        width: 800,
        height: 600,
        alt: "A huge hooded stone giant holding a hammer stands on a round platform in a domed hall, with a small green altar at his feet and dark dwarf statues around the room.",
        caption: "Archaedas starts as a statue. In Classic, the altar at his feet wakes him.",
        marks: [{ x: 49, y: 65, label: "Altar" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Khaz%27goroth%27s_Seat.jpg" },
      },
    ],
    // Dated 2007-11-04 in Wowpedia's file history (only revision; the uploader shows as a placeholder account):
    // https://warcraft.wiki.gg/images/Discs_of_Norgannon.jpg
    s13: [
      {
        src: "/visuals/uldaman/s13-discs.webp",
        width: 768,
        height: 480,
        alt: "Several large engraved stone discs standing on edge on a round pedestal, surrounded by heaps of gold coins on a green tiled floor.",
        caption: "The Discs of Norgannon in the vault. Click them for The Platinum Discs.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Discs_of_Norgannon.jpg" },
      },
    ],
  },
};

export default photos;
