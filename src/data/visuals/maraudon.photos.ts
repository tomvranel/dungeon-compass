import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Maraudon. Blizzard never redesigned it (Cataclysm only split it into three instances and
 * added portals), so the pictures below are WoW Classic shots from Warcraft Tavern and original WoW shots
 * from Warcraft Wiki, plus one 2019 picture of the outside gate. The comment above each entry names the
 * exact file and its first upload; Warcraft Wiki files were checked against the Wowpedia/WoWWiki history.
 */
const photos: DungeonPhotos = {
  entrance: [
    // Uploaded to Wowpedia by Ryon21 on 2019-11-09 (only revision; the wiki captions it "The entrance to
    // Maraudon in the Valley of Spears"). The client isn't stated, but the gate looks the same in WoW
    // Classic screenshots. https://warcraft.wiki.gg/images/Maraudon_entrance.jpg
    {
      src: "/visuals/maraudon/entrance.webp",
      width: 1400,
      height: 788,
      alt: "A huge stone figure with glowing red eyes carved into a grey mountain, holding a spear, with steps leading up to a double door between its arms.",
      caption: "The stone door on the west side of the Valley of Spears. Climb the steps.",
      marks: [{ x: 51, y: 71, label: "Door" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Maraudon_entrance.jpg" },
    },
  ],
  steps: {
    s2: [
      // WoW Classic screenshot from the Warcraft Tavern guide by Luxrah, uploaded December 2024:
      // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Maraudon-Entrances.jpg
      {
        src: "/visuals/maraudon/s2-fork.webp",
        width: 1400,
        height: 788,
        alt: "A dark cave hall with a tall purple crystal on the left, an arched gate between two centaur statues in the middle and a tall orange crystal on the right.",
        caption: "The fork: purple crystals go left, orange go right, the statue gate goes middle.",
        marks: [
          { x: 8.5, y: 52, label: "Purple" },
          { x: 40, y: 50, label: "Middle" },
          { x: 88, y: 53, label: "Orange" },
        ],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/maraudon/" },
      },
      // WoW Classic screenshot from the same guide (captioned "Earth Song Falls portal"). There is no portal
      // in the room: since Cataclysm retail has one between the two middle braziers.
      // https://www.warcrafttavern.com/wp-content/uploads/2024/12/Maraudon-Earth-Song-Falls-Portal.jpg
      {
        src: "/visuals/maraudon/s2-scepter-room.webp",
        width: 1400,
        height: 788,
        alt: "A small stone room lit by four braziers: one on each side wall and two in the middle on a glowing floor plate.",
        caption: "The room with four braziers behind the Spirit of Kolk. Use the Scepter here.",
        marks: [{ x: 49, y: 61, label: "Use scepter" }],
        credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/maraudon/" },
      },
    ],
    // Uploaded to WoWWiki by TherasTaneel on 2009-10-29 (only revision; same file hash):
    // https://warcraft.wiki.gg/images/Corrupted_Vylestem_Vine.jpg
    s3: [
      {
        src: "/visuals/maraudon/s3-vylestem-vine.webp",
        width: 567,
        height: 525,
        alt: "Close-up of a small plant with a round, reddish-brown hairy bud and broad green leaves, on a dark cave floor.",
        caption: "A Vylestem Vine. Use the filled vial beside it, then kill the Scion.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Corrupted_Vylestem_Vine.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-16 (only revision; same file hash):
    // https://warcraft.wiki.gg/images/Vyletongue_Seat.jpg
    s6: [
      {
        src: "/visuals/maraudon/s6-vyletongue-seat.webp",
        width: 800,
        height: 600,
        alt: "Wide stone stairs leading up to a pillared building hung with red banners, deep in a dim blue cave.",
        caption: "Vyletongue Seat: the hall with red banners where Lord Vyletongue waits.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Vyletongue_Seat.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-16 (only revision; same file hash):
    // https://warcraft.wiki.gg/images/Poison_Falls.jpg
    s7: [
      {
        src: "/visuals/maraudon/s7-poison-falls.webp",
        width: 800,
        height: 600,
        alt: "Thick, slime-green waterfalls pouring over dark rocks in a cave, with a gnarled tree on the right.",
        caption: "Poison Falls seen from below. Classic groups jump down from the top.",
        marks: [{ x: 42, y: 29, label: "Top" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Poison_Falls.jpg" },
      },
    ],
    // Uploaded to WoWWiki by Varghedin on 2007-12-16 (only revision; same file hash). The wiki captions it
    // "The falls, from where the portal drops the player". https://warcraft.wiki.gg/images/Earth_Song_Falls.jpg
    s9: [
      {
        src: "/visuals/maraudon/s9-earth-song-falls.webp",
        width: 800,
        height: 600,
        alt: "Several clear blue-green waterfalls pouring down a mossy cliff into a calm pool, under an open blue sky.",
        caption: "Earth Song Falls. Jump down the falls past Celebras and land in this pool.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Earth_Song_Falls.jpg" },
      },
    ],
    // Revision of 2007-12-16, uploaded to WoWWiki by Varghedin (the current file is a 2022 picture):
    // https://warcraft.wiki.gg/images/archive/20071216132154%21Zaetar%27s_Grave.jpg
    s13: [
      {
        src: "/visuals/maraudon/s13-zaetars-grave.webp",
        width: 800,
        height: 600,
        alt: "A grassy platform between two waterfalls under a beam of sunlight and a lone tree, with two rock giants standing on the path.",
        caption: "Zaetar's Grave, the sunlit platform where Princess Theradras roams. Giants guard the path.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Zaetar%27s_Grave.jpg" },
      },
    ],
  },
};

export default photos;
