// Server-only: reads the file system to leave out any image that isn't on disk. The image files are
// git-ignored until their use is cleared, so a build from git shows the guides without them.
// When you add a guide's maps (<slug>.ts) or screenshots (<slug>.photos.ts), import them and add the guide to `all`.
import { existsSync } from "node:fs";
import { join } from "node:path";
import type { DungeonPhotos, DungeonVisuals, Img } from "@/lib/visuals";
import alcazPrison from "./alcaz-prison";
import alcazPrisonPhotos from "./alcaz-prison.photos";
import blackfathomDeeps from "./blackfathom-deeps";
import blackfathomDeepsPhotos from "./blackfathom-deeps.photos";
import blackmawHold from "./blackmaw-hold";
import blackmawHoldPhotos from "./blackmaw-hold.photos";
import blackrockDepths from "./blackrock-depths";
import blackrockDepthsPhotos from "./blackrock-depths.photos";
import cityOfDalaran from "./city-of-dalaran";
import cityOfDalaranPhotos from "./city-of-dalaran.photos";
import deadmines from "./deadmines";
import deadminesPhotos from "./deadmines.photos";
import direMaulEast from "./dire-maul-east";
import direMaulEastPhotos from "./dire-maul-east.photos";
import direMaulNorth from "./dire-maul-north";
import direMaulNorthPhotos from "./dire-maul-north.photos";
import direMaulWest from "./dire-maul-west";
import direMaulWestPhotos from "./dire-maul-west.photos";
import drownedCity from "./drowned-city";
import drownedCityPhotos from "./drowned-city.photos";
import excavationSiteWetlands from "./excavation-site-wetlands";
import excavationSiteWetlandsPhotos from "./excavation-site-wetlands.photos";
import gnomeregan from "./gnomeregan";
import gnomereganPhotos from "./gnomeregan.photos";
import hallOfThanes from "./hall-of-thanes";
import hallOfThanesPhotos from "./hall-of-thanes.photos";
import kroldokStronghold from "./kroldok-stronghold";
import kroldokStrongholdPhotos from "./kroldok-stronghold.photos";
import lowerBlackrockSpire from "./lower-blackrock-spire";
import lowerBlackrockSpirePhotos from "./lower-blackrock-spire.photos";
import maraudon from "./maraudon";
import maraudonPhotos from "./maraudon.photos";
import ragefireChasm from "./ragefire-chasm";
import ragefireChasmPhotos from "./ragefire-chasm.photos";
import razorfenDowns from "./razorfen-downs";
import razorfenDownsPhotos from "./razorfen-downs.photos";
import razorfenKraul from "./razorfen-kraul";
import razorfenKraulPhotos from "./razorfen-kraul.photos";
import ruinsOfLordaeron from "./ruins-of-lordaeron";
import ruinsOfLordaeronPhotos from "./ruins-of-lordaeron.photos";
import scarletMonasteryArmory from "./scarlet-monastery-armory";
import scarletMonasteryArmoryPhotos from "./scarlet-monastery-armory.photos";
import scarletMonasteryCathedral from "./scarlet-monastery-cathedral";
import scarletMonasteryCathedralPhotos from "./scarlet-monastery-cathedral.photos";
import scarletMonasteryGraveyard from "./scarlet-monastery-graveyard";
import scarletMonasteryGraveyardPhotos from "./scarlet-monastery-graveyard.photos";
import scarletMonasteryLibrary from "./scarlet-monastery-library";
import scarletMonasteryLibraryPhotos from "./scarlet-monastery-library.photos";
import scholomance from "./scholomance";
import scholomancePhotos from "./scholomance.photos";
import shadowfangKeep from "./shadowfang-keep";
import shadowfangKeepPhotos from "./shadowfang-keep.photos";
import shapersTerrace from "./shapers-terrace";
import shapersTerracePhotos from "./shapers-terrace.photos";
import stockade from "./stockade";
import stockadePhotos from "./stockade.photos";
import stratholmeMainGate from "./stratholme-main-gate";
import stratholmeMainGatePhotos from "./stratholme-main-gate.photos";
import stratholmeServiceGate from "./stratholme-service-gate";
import stratholmeServiceGatePhotos from "./stratholme-service-gate.photos";
import sunkenTemple from "./sunken-temple";
import sunkenTemplePhotos from "./sunken-temple.photos";
import uldaman from "./uldaman";
import uldamanPhotos from "./uldaman.photos";
import upperBlackrockSpire from "./upper-blackrock-spire";
import upperBlackrockSpirePhotos from "./upper-blackrock-spire.photos";
import wailingCaverns from "./wailing-caverns";
import wailingCavernsPhotos from "./wailing-caverns.photos";
import zulfarrak from "./zulfarrak";
import zulfarrakPhotos from "./zulfarrak.photos";

const all: Record<string, DungeonVisuals> = {
  "alcaz-prison": { ...alcazPrison, ...alcazPrisonPhotos },
  "blackfathom-deeps": { ...blackfathomDeeps, ...blackfathomDeepsPhotos },
  "blackmaw-hold": { ...blackmawHold, ...blackmawHoldPhotos },
  "blackrock-depths": { ...blackrockDepths, ...blackrockDepthsPhotos },
  "city-of-dalaran": { ...cityOfDalaran, ...cityOfDalaranPhotos },
  "deadmines": { ...deadmines, ...deadminesPhotos },
  "dire-maul-east": { ...direMaulEast, ...direMaulEastPhotos },
  "dire-maul-north": { ...direMaulNorth, ...direMaulNorthPhotos },
  "dire-maul-west": { ...direMaulWest, ...direMaulWestPhotos },
  "drowned-city": { ...drownedCity, ...drownedCityPhotos },
  "excavation-site-wetlands": { ...excavationSiteWetlands, ...excavationSiteWetlandsPhotos },
  "gnomeregan": { ...gnomeregan, ...gnomereganPhotos },
  "hall-of-thanes": { ...hallOfThanes, ...hallOfThanesPhotos },
  "kroldok-stronghold": { ...kroldokStronghold, ...kroldokStrongholdPhotos },
  "lower-blackrock-spire": { ...lowerBlackrockSpire, ...lowerBlackrockSpirePhotos },
  "maraudon": { ...maraudon, ...maraudonPhotos },
  "ragefire-chasm": { ...ragefireChasm, ...ragefireChasmPhotos },
  "razorfen-downs": { ...razorfenDowns, ...razorfenDownsPhotos },
  "razorfen-kraul": { ...razorfenKraul, ...razorfenKraulPhotos },
  "ruins-of-lordaeron": { ...ruinsOfLordaeron, ...ruinsOfLordaeronPhotos },
  "scarlet-monastery-armory": { ...scarletMonasteryArmory, ...scarletMonasteryArmoryPhotos },
  "scarlet-monastery-cathedral": { ...scarletMonasteryCathedral, ...scarletMonasteryCathedralPhotos },
  "scarlet-monastery-graveyard": { ...scarletMonasteryGraveyard, ...scarletMonasteryGraveyardPhotos },
  "scarlet-monastery-library": { ...scarletMonasteryLibrary, ...scarletMonasteryLibraryPhotos },
  "scholomance": { ...scholomance, ...scholomancePhotos },
  "shadowfang-keep": { ...shadowfangKeep, ...shadowfangKeepPhotos },
  "shapers-terrace": { ...shapersTerrace, ...shapersTerracePhotos },
  "stockade": { ...stockade, ...stockadePhotos },
  "stratholme-main-gate": { ...stratholmeMainGate, ...stratholmeMainGatePhotos },
  "stratholme-service-gate": { ...stratholmeServiceGate, ...stratholmeServiceGatePhotos },
  "sunken-temple": { ...sunkenTemple, ...sunkenTemplePhotos },
  "uldaman": { ...uldaman, ...uldamanPhotos },
  "upper-blackrock-spire": { ...upperBlackrockSpire, ...upperBlackrockSpirePhotos },
  "wailing-caverns": { ...wailingCaverns, ...wailingCavernsPhotos },
  "zulfarrak": { ...zulfarrak, ...zulfarrakPhotos },
};

const onDisk = (src: string) => existsSync(join(process.cwd(), "public", src));
const keep = (imgs: Img[] | undefined) => imgs?.filter((i) => onDisk(i.src)) ?? [];

/** The maps and screenshots for a guide, limited to the images that exist. */
export function getVisuals(slug: string): DungeonVisuals | undefined {
  const v = all[slug];
  if (!v) return undefined;
  const maps = v.maps.filter((m) => onDisk(m.src));
  const ids = new Set(maps.map((m) => m.id));
  const steps: NonNullable<DungeonPhotos["steps"]> = {};
  for (const [id, imgs] of Object.entries(v.steps ?? {})) {
    const k = keep(imgs);
    // An explicit empty list stays: it means "no screenshots here", not "fall back to the entrance's".
    if (k.length || !imgs.length) steps[id] = k;
  }
  const entrance = keep(v.entrance);
  if (!maps.length && !entrance.length && !Object.keys(steps).length) return undefined;
  return {
    maps,
    portal: v.portal && ids.has(v.portal.map) ? v.portal : undefined,
    pins: Object.fromEntries(Object.entries(v.pins).filter(([, p]) => ids.has(p.map))),
    links: v.links?.filter((l) => ids.has(l.map) && ids.has(l.to)),
    pois: v.pois?.filter((p) => ids.has(p.map)),
    labels: v.labels?.filter((l) => ids.has(l.map)),
    entrance,
    steps,
  };
}
