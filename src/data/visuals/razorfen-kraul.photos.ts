import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Razorfen Kraul. Only original WoW (2004-2010) and WoW: Forever pictures.
 *
 * The comment above each entry names the exact file that was used. Warcraft Wiki lists the older
 * uploads under a placeholder account; the uploader names and dates come from the same files' history
 * on the WoWWiki archive (wowwiki-archive.fandom.com).
 */
const photos: DungeonPhotos = {
  entrance: [
    // Uploaded to WoWWiki by Varghedin on 2006-09-15 (only revision):
    // https://warcraft.wiki.gg/images/Razorfen_Kraul.jpg
    {
      src: "/visuals/razorfen-kraul/entrance.webp",
      width: 600,
      height: 450,
      alt: "Huge thorny vines arching over a dusty path in the Barrens, coiling into a tunnel whose mouth is lit by small torches.",
      caption: "The thorn thicket at the south end of the Barrens. Follow the path into the vines.",
      marks: [{ x: 47, y: 67, label: "Way in" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Razorfen_Kraul.jpg" },
    },
    // WoW: Forever screenshot from the Warcraft Tavern guide by Luxrah, uploaded October 2026:
    // https://www.warcrafttavern.com/wp-content/uploads/2026/10/razorfen-kraul-dungeon-portal-entrance-wow-forever.webp
    {
      src: "/visuals/razorfen-kraul/entrance-portal.webp",
      width: 1200,
      height: 675,
      alt: "A sunken dirt path under giant spiked vine arches, leading into a vine tunnel with a blue instance portal at its end.",
      caption: "Walk under the vine arches. The blue portal waits at the end of the tunnel.",
      marks: [{ x: 56, y: 63, label: "Portal" }],
      credit: { by: "Warcraft Tavern (Luxrah)", url: "https://www.warcrafttavern.com/forever/guides/razorfen-kraul/" },
    },
  ],
  steps: {
    // Uploaded to WoWWiki by Varghedin on 2006-09-03 (only revision):
    // https://warcraft.wiki.gg/images/Heralath_Fallowbrook.jpg
    s10: [
      {
        src: "/visuals/razorfen-kraul/s10-heralath.webp",
        width: 410,
        height: 198,
        alt: "A blue-haired night elf in a pale shirt and brown trousers lying face down on a dirt floor.",
        caption: "Heralath Fallowbrook lies on the ground near Charlga. Alliance: he gives Mortality Wanes.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Heralath_Fallowbrook.jpg" },
      },
    ],
  },
};

export default photos;
