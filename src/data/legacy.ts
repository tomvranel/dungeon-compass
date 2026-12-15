/** WoW: Forever Legacy dungeon challenges: kill the named boss in every dungeon of a group. */
export type LegacyEntry = { options: { slug: string; name: string; boss: string }[] };
export type LegacyGroup = { id: string; name: string; blurb: string; entries: LegacyEntry[] };

const one = (slug: string, name: string, boss: string): LegacyEntry => ({ options: [{ slug, name, boss }] });

export const LEGACY_GROUPS: LegacyGroup[] = [
  {
    id: "novice",
    name: "Novice Spelunker",
    blurb: "The low-level dungeons, roughly levels 13–33.",
    entries: [
      {
        options: [
          { slug: "ragefire-chasm", name: "Ragefire Chasm", boss: "Bazzalan" },
          { slug: "hall-of-thanes", name: "Hall of Thanes", boss: "Durgen Dirgehammer" },
        ],
      },
      one("ruins-of-lordaeron", "Ruins of Lordaeron", "Rath'mael"),
      one("wailing-caverns", "Wailing Caverns", "Mutanus the Devourer"),
      one("deadmines", "The Deadmines", "Edwin VanCleef"),
      one("shadowfang-keep", "Shadowfang Keep", "Archmage Arugal"),
      one("excavation-site-wetlands", "Excavation Site: Wetlands", "Relic Guardian"),
    ],
  },
  {
    id: "experienced",
    name: "Experienced Spelunker",
    blurb: "The mid-level dungeons, roughly levels 24–47.",
    entries: [
      one("city-of-dalaran", "City of Dalaran", "Shade of the Archmage"),
      one("blackfathom-deeps", "Blackfathom Deeps", "Aku'mai"),
      one("gnomeregan", "Gnomeregan", "Mekgineer Thermaplugg"),
      one("drowned-city", "The Drowned City", "Min'loth the Serpent"),
      one("scarlet-monastery-graveyard", "Scarlet Monastery: Graveyard", "Bloodmage Thalnos"),
      one("scarlet-monastery-library", "Scarlet Monastery: Library", "Arcanist Doan"),
      one("scarlet-monastery-armory", "Scarlet Monastery: Armory", "Herod"),
      one("scarlet-monastery-cathedral", "Scarlet Monastery: Cathedral", "Scarlet Commander Mograine"),
      one("razorfen-kraul", "Razorfen Kraul", "Charlga Razorflank"),
      one("kroldok-stronghold", "Krol'dok Stronghold", "Overlord Mugg"),
    ],
  },
  {
    id: "master",
    name: "Master Spelunker",
    blurb: "Everything from Razorfen Downs to level 60.",
    entries: [
      one("razorfen-downs", "Razorfen Downs", "Amnennar the Coldbringer"),
      one("uldaman", "Uldaman", "Archaedas"),
      one("zulfarrak", "Zul'Farrak", "Chief Ukorz Sandscalp"),
      one("maraudon", "Maraudon", "Princess Theradras"),
      one("alcaz-prison", "Alcaz Prison", "Blazeroar"),
      one("sunken-temple", "Sunken Temple", "Shade of Eranikus"),
      one("blackrock-depths", "Blackrock Depths", "Emperor Dagran Thaurissan"),
      one("blackmaw-hold", "Blackmaw Hold", "Varrox Bleakhoof"),
      one("lower-blackrock-spire", "Lower Blackrock Spire", "Overlord Wyrmthalak"),
      one("upper-blackrock-spire", "Upper Blackrock Spire", "General Drakkisath"),
      one("scholomance", "Scholomance", "Darkmaster Gandling"),
      one("stratholme-main-gate", "Stratholme: Main Gate", "Balnazzar"),
      one("stratholme-service-gate", "Stratholme: Service Gate", "Baron Rivendare"),
      one("dire-maul-east", "Dire Maul: East", "Alzzin the Wildshaper"),
      one("dire-maul-north", "Dire Maul: North", "King Gordok"),
      one("dire-maul-west", "Dire Maul: West", "Immol'thar"),
      one("shapers-terrace", "Shaper's Terrace", "Nanaya"),
    ],
  },
];
