import type { DungeonPhotos } from "@/lib/visuals";

/**
 * Screenshots for Wailing Caverns. Only original WoW (2004-2010), WoW Classic or WoW: Forever pictures:
 * Cataclysm reshaped the Barrens around the cave, and patch 4.1 changed the caves inside.
 *
 * Several Warcraft Wiki files have since been replaced by newer screenshots. The comment above each
 * entry names the exact file revision that was used and who first uploaded it. The wiki's file pages
 * mark these images "copyrighted to Blizzard Entertainment Inc." (used there as fair use).
 */

const photos: DungeonPhotos = {
  entrance: [
    // Revision of 2006-10-24, uploaded to WoWWiki by Saranus (the current file is a patch 4.0.3a picture):
    // https://warcraft.wiki.gg/images/archive/20061024055933%21WC_entrance.jpg
    {
      src: "/visuals/wailing-caverns/entrance.webp",
      width: 1024,
      height: 768,
      alt: "A dark, pointed cave opening at the foot of large grey rocks, with ferns and palms around it at dusk.",
      caption: "The cave mouth in the rocks at Lushwater Oasis, south-west of the Crossroads.",
      marks: [{ x: 37, y: 66, label: "Cave mouth" }],
      credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:WC_entrance.jpg" },
    },
    // From Almar's Wailing Caverns guide (Classic to Wrath of the Lich King; its Disciple screenshot still
    // shows the pre-Cataclysm name). The red and blue route lines are drawn by the guide. Image:
    // https://almarsguides.com/AlmarsImages/Computer/Games/WoW/Instances/Wailing%20Caverns/to%20quest%20area.jpg
    {
      src: "/visuals/wailing-caverns/entrance-alcove.webp",
      width: 595,
      height: 173,
      alt: "A wide view of the rocky hills above the cave. A drawn red and blue line runs over them and ends in a red arrow pointing into a small hole on the left.",
      caption: "Follow the drawn line over the hill and down into Ebru and Nalpak's alcove.",
      marks: [{ x: 12.5, y: 80, label: "Alcove" }],
      credit: { by: "Almar's Guides", url: "https://almarsguides.com/wow/instances/classic/WailingCaverns/" },
    },
  ],
  steps: {
    s1: [
      // Blizzard screenshot from the 2004 official game guide (wiki category "Game Guide 2004 images"),
      // uploaded to WoWWiki by Eithris on 2020-02-29. It shows the Cavern of Mists, outside the portal.
      {
        src: "/visuals/wailing-caverns/s1-pool.webp",
        width: 800,
        height: 600,
        alt: "A misty green cavern where a geyser shoots up out of a pool, with a two-headed hydra standing in the water.",
        caption: "The outer cave ends at this misty pool with geysers. The portal is close by.",
        credit: {
          by: "Blizzard Entertainment, via Warcraft Wiki",
          url: "https://warcraft.wiki.gg/wiki/File:Wailing_Caverns_-_Official_Site.jpg",
        },
      },
      // From the WoW: Forever guide on Method.gg. Image:
      // https://www.method.gg/images/uploads/guides/1510464-wailing-caverns-2.jpg
      {
        src: "/visuals/wailing-caverns/s1-portal.webp",
        width: 900,
        height: 503,
        alt: "A swirling blue instance portal set into a dark rock wall at the back of a cave.",
        caption: "Walk into this blue swirl to enter the dungeon.",
        marks: [{ x: 48, y: 46, label: "Portal" }],
        credit: { by: "Method.gg", url: "https://www.method.gg/wow-forever/dungeons/wailing-caverns" },
      },
    ],
    // Revision of 2008-11-22; the wiki doesn't record who uploaded it (the current file shows the newer model):
    // https://warcraft.wiki.gg/images/archive/20081122192722%21Disciple_of_Naralex.jpg
    s2: [
      {
        src: "/visuals/wailing-caverns/s2-disciple.webp",
        width: 550,
        height: 765,
        alt: "A tauren in pale robes with a braided beard, standing in a dark cave beside a torch and blue water.",
        caption: "This tauren is the Disciple of Naralex. Return once all four lords are dead.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Disciple_of_Naralex.jpg" },
      },
    ],
    // The Screaming Gully, the first big chamber past the portal. Uploaded to WoWWiki by Saranus on
    // 2006-10-24; the current file is the same picture.
    s3: [
      {
        src: "/visuals/wailing-caverns/s3-central-cavern.webp",
        width: 1024,
        height: 768,
        alt: "A long, dim cave gully with a stream at the bottom and rock ledges on both sides. Small figures and torches stand on the upper left ledge.",
        caption: "Check the upper ledges for Lady Anacondra. The stream runs along the bottom.",
        marks: [
          { x: 37, y: 29, label: "Upper ledge" },
          { x: 48, y: 64, label: "Stream" },
        ],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Screaming_Gully.jpg" },
      },
    ],
    // Revision of 2006-10-24, uploaded to WoWWiki by Saranus (the current file is a newer picture):
    // https://warcraft.wiki.gg/images/archive/20061024054717%21Crag_of_the_Everliving.jpg
    s9: [
      {
        src: "/visuals/wailing-caverns/s9-waterfall.webp",
        width: 1024,
        height: 768,
        alt: "Thin waterfalls running down a dark, mossy cliff into a pool, with ferns around the edge.",
        caption: "Waterfalls in the Crag of the Everliving, the green corner where Verdan waits.",
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Crag_of_the_Everliving.jpg" },
      },
    ],
    // Revision of 2006-10-24, uploaded to WoWWiki by Saranus (the current file is a 2023 picture):
    // https://warcraft.wiki.gg/images/archive/20061024054143%21Dreamer%27s_Rock.jpg
    s11: [
      {
        src: "/visuals/wailing-caverns/s11-dreamers-rock.webp",
        width: 1024,
        height: 768,
        alt: "A dim cavern with tall lit candles in front of a low stone platform and two red-flamed braziers, where Naralex lies asleep.",
        caption: "Dreamer's Rock: Naralex sleeps on this platform by the braziers. The escort ends here.",
        marks: [{ x: 63, y: 63, label: "Naralex" }],
        credit: { by: "Warcraft Wiki", url: "https://warcraft.wiki.gg/wiki/File:Dreamer%27s_Rock.jpg" },
      },
    ],
  },
};

export default photos;
