/**
 * Maps and screenshots for a guide. They live apart from the guide text because most of them are
 * third-party images: the files under public/visuals stay out of git until their use is cleared.
 */

/** Where an image came from. */
export interface Credit {
  /** Who made or hosts it, e.g. "Blizzard Entertainment, via Wowhead". */
  by: string;
  /** The page it was found on. */
  url: string;
  /** Licence, when the source states one. */
  license?: string;
}

/** A spot to circle on a picture, in percent of the picture's width and height. */
export interface Mark {
  x: number;
  y: number;
  /** Very short label next to the circle, e.g. "Door". */
  label?: string;
}

export interface Img {
  /** Path under /public, e.g. "/visuals/deadmines/entrance.webp". */
  src: string;
  width: number;
  height: number;
  /** What the picture shows, for screen readers. */
  alt: string;
  /** One short line under the picture: what to look for. */
  caption?: string;
  marks?: Mark[];
  credit: Credit;
}

export interface MapImage {
  /** Referenced by pins, e.g. "mine". */
  id: string;
  /** Name on the floor switcher when a dungeon has more than one map, e.g. "Ironclad Cove". */
  label: string;
  src: string;
  width: number;
  height: number;
  credit: Credit;
}

export interface Point {
  x: number;
  y: number;
}

/** A spot on one of the maps, in percent of the map image. */
export interface MapPoint extends Point {
  map: string;
}

/** Where a route step happens. */
export interface Pin extends MapPoint {
  /**
   * Points the route passes on its way here from the previous main step (or from the floor link when
   * that step is on another map), so the line follows the corridors.
   */
  via?: Point[];
  /**
   * When this step is on another map than the previous main step and there is more than one way between
   * the two maps: the id of the link the route takes. Without it the first link between them is used.
   */
  link?: string;
}

/** Where one map continues on another, e.g. the tunnel from the mine down to the cove. */
export interface MapLink extends MapPoint {
  to: string;
  label: string;
  /** Names one of several ways between the same two maps; both directions of that way share the id. */
  id?: string;
  /** Points the route passes from the last step on this map to the link. */
  via?: Point[];
  /** "left": the button ends at the link point instead of starting there, for when the space to its right is taken. */
  side?: "left";
}

/** A small marker for an object the route text mentions, e.g. "Cannon". */
export interface Poi extends MapPoint {
  label: string;
}

/** A place name printed on the map, for maps that have none of their own. */
export interface MapLabel extends MapPoint {
  text: string;
}

/** Screenshots found for a guide. */
export interface DungeonPhotos {
  /** For "Getting there": the way in from the outside world. */
  entrance?: Img[];
  /** By route step id. */
  steps?: Record<string, Img[]>;
}

export interface DungeonMaps {
  maps: MapImage[];
  /** The instance portal, where the route starts. */
  portal?: MapPoint;
  /** By route step id. Steps outside the instance have no pin; two steps at one spot share a marker. */
  pins: Record<string, Pin>;
  links?: MapLink[];
  pois?: Poi[];
  labels?: MapLabel[];
}

export type DungeonVisuals = DungeonMaps & DungeonPhotos;

/** A step's screenshots. The entrance step falls back to the entrance pictures (the door and the portal). */
export function stepPhotos(v: DungeonPhotos | undefined, step: { id: string; kind: string }): Img[] {
  return v?.steps?.[step.id] ?? (step.kind === "entrance" ? (v?.entrance ?? []) : []);
}
