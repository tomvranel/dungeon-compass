import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "scarlet-monastery-armory",
  name: "Scarlet Monastery: Armory",
  abbr: "SM Arm",
  isNew: false,
  complex: { slug: "scarlet-monastery", name: "Scarlet Monastery", wing: "Armory" },
  levels: { min: 36, max: 44, bosses: "40" },
  zone: "Tirisfal Glades",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "A training yard and weapon halls",
  estMinutes: [35, 50],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The Scarlet Crusade's armory and training halls. There's only one boss, Herod, at the end of long halls packed with Crusaders, and you need the Scarlet Key from the Library to open the door.",
  atAGlance: [
    "The Armory is behind the locked door on the right side of the entry hall. One player in your group needs the Scarlet Key from the Library.",
    "Only one boss, Herod, but the halls on the way are packed with Scarlet Crusaders.",
    "When Herod yells 'Blades of Light!' he starts spinning. Melee get away from him, and casters wait, since spells don't hurt him while he spins.",
    "When Herod dies, a wave of Scarlet Trainees rushes in through the entrance. Don't sit down to drink or loot yet.",
    "Herod counts for In the Name of the Light (Alliance) and Into The Scarlet Monastery (Horde).",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Herod.",
  },
  tags: ["multi-wing", "key", "event"],

  gettingThere: {
    entrance: {
      zone: "Tirisfal Glades",
      subzone: "Scarlet Monastery",
      description:
        "The monastery stands in the far north-east corner of Tirisfal Glades. Walk into the main building. Four portals line the entry hall, and from left to right they are Graveyard, Cathedral, Armory and Library. The Armory is second from the right, behind a locked door that only the Scarlet Key opens.",
    },
    flightPaths: {
      alliance: "Southshore, Hillsbrad Foothills (or Dalaran, if you've unlocked it)",
      horde: "Undercity",
    },
    routes: [
      {
        faction: "alliance",
        from: "Southshore, Hillsbrad Foothills",
        steps: [
          "Head north from Southshore to Dalaran. If you already have Dalaran unlocked, start there instead.",
          "Go around the outside of Dalaran to the shore of Lordamere Lake.",
          "Swim or follow the shore around the lake until you reach the border between Silverpine Forest and Tirisfal Glades, then climb out.",
          "Use the road to get past the Undercity, keeping well away from the city itself.",
          "Keep going north-east through Tirisfal Glades to the monastery in the far corner of the zone.",
          "Inside the main building, open the locked door second from the right with the Scarlet Key.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Get to the Undercity. From Orgrimmar, take the zeppelin to Tirisfal Glades.",
          "Leave the Undercity (or the zeppelin tower) and head north-east through Tirisfal Glades.",
          "The monastery is in the far north-east corner of the zone. Inside the main building, open the locked door second from the right with the Scarlet Key.",
        ],
      },
    ],
    warnings: [
      "Alliance: Tirisfal Glades is Forsaken land. Keep away from the Undercity and the town of Brill, where the guards will attack you.",
    ],
  },

  requirements: [
    {
      kind: "key",
      name: "The Scarlet Key",
      itemId: 7146,
      mandatory: true,
      unlocks: "The locked door in front of the Armory portal. One key in the group is enough.",
      howToGet:
        "Loot it from Doan's Strongbox, behind Arcanist Doan at the end of the Library wing. If nobody has it, you need someone who does to open the door for you.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Locked Armory door",
      description:
        "The Armory portal sits behind a closed door on the right side of the monastery's entry hall. A player carrying the Scarlet Key clicks the door to open it for everyone.",
      stepId: "s1",
    },
    {
      kind: "event",
      title: "Scarlet Trainee rush",
      description:
        "When Herod dies, a crowd of Scarlet Trainees runs into his room through the door you came in by. They're not elite and only melee, but there are lots of them. Stay together, let the tank grab them, then finish them with area-of-effect (AoE) attacks.",
      stepId: "s5",
    },
  ],

  quests: [
    {
      id: 1053,
      name: "In the Name of the Light",
      faction: "alliance",
      minLevel: 34,
      giver: "Raleigh the Devout, Southshore inn, Hillsbrad Foothills",
      giverNpcId: 3980,
      shareable: false,
      prerequisite:
        "The chain starts with 'Brother Anton' from Brother Crowley in Stormwind's Cathedral of Light. Brother Anton in Desolace has you kill 30 Undead Ravagers, then sends you to Raleigh.",
      objectives: [
        "Kill Houndmaster Loksey (Library)",
        "Kill Herod (Armory)",
        "Kill Scarlet Commander Mograine and High Inquisitor Whitemane (Cathedral)",
      ],
      turnIn: "Raleigh the Devout",
      xp: 15300,
      notes: "Spans three wings. In the Armory you need Herod.",
    },
    {
      id: 1048,
      name: "Into The Scarlet Monastery",
      faction: "horde",
      minLevel: 33,
      giver: "Varimathras, Royal Quarter (Sylvanas's chamber), Undercity",
      giverNpcId: 2425,
      shareable: true,
      objectives: [
        "Kill Houndmaster Loksey (Library)",
        "Kill Herod (Armory)",
        "Kill Scarlet Commander Mograine and High Inquisitor Whitemane (Cathedral)",
      ],
      turnIn: "Varimathras",
      xp: 12250,
      notes: "Spans three wings. In the Armory you need Herod.",
    },
    {
      id: 1113,
      name: "Hearts of Zeal",
      faction: "horde",
      minLevel: 30,
      giver: "Master Apothecary Faranell, The Apothecarium, Undercity",
      giverNpcId: 2055,
      shareable: false,
      prerequisite: "Finish 'Going, Going, Guano!' (a Razorfen Kraul quest) for the same NPC first.",
      objectives: ["Collect 20 Hearts of Zeal from Scarlet Crusaders"],
      turnIn: "Master Apothecary Faranell",
      xp: 7850,
      notes: "Hearts drop from the Scarlet humans in every wing and outside the monastery. The busy Armory halls are a good place to finish it.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Locked Armory door",
      kind: "entrance",
      text:
        "In the entry hall, the Armory is behind the closed door on the right, second portal from the right. Whoever has the Scarlet Key clicks it to open the door. Pick up your quests in town first.",
      objectives: [
        { text: "Open the Armory door with the Scarlet Key" },
        { text: "(Alliance) Accept In the Name of the Light from Raleigh the Devout in Southshore", quest: "In the Name of the Light" },
        { text: "(Horde) Accept Into The Scarlet Monastery from Varimathras in the Undercity", quest: "Into The Scarlet Monastery" },
        { text: "(Horde) Accept Hearts of Zeal from Master Apothecary Faranell in the Undercity", quest: "Hearts of Zeal" },
      ],
    },
    {
      id: "s2",
      title: "Training yard",
      kind: "trash",
      text:
        "A small hallway leads into a large open training yard full of Scarlet Crusaders. Clear it one pack at a time.",
      objectives: [{ text: "Loot Hearts of Zeal from the Crusaders", quest: "Hearts of Zeal" }],
      warnings: [
        "Crusaders flee at low health and can bring another pack back with them. Stun or kill them before they get away.",
      ],
    },
    {
      id: "s3",
      title: "Armory halls",
      kind: "trash",
      text:
        "From the yard, follow the winding path through a series of halls. Every hall is packed with Crusaders, so pull one pack at a time and rest between pulls.",
      objectives: [{ text: "Keep looting Hearts of Zeal", quest: "Hearts of Zeal" }],
      warnings: [
        "Scarlet Myrmidons enrage at about 30% health and hit the tank very hard. Burn them down fast once they're low.",
        "Scarlet Guardsmen disarm the tank for 10 seconds. Kill them early.",
        "Scarlet Protectors' Devotion Aura makes the whole pack tougher, and they heal with Holy Light. Kill them first and interrupt the heal.",
      ],
    },
    {
      id: "s4",
      title: "Herod's chamber",
      kind: "boss",
      text:
        "The halls end at a large round chamber. You come in at the top of the stairs, and Herod waits on the floor below. Casters and the healer stay up by the entrance while the tank takes him to the middle of the bottom floor.",
      bossIds: ["herod"],
      objectives: [
        { text: "(Alliance) Kill Herod", quest: "In the Name of the Light" },
        { text: "(Horde) Kill Herod", quest: "Into The Scarlet Monastery" },
      ],
    },
    {
      id: "s5",
      title: "Trainee rush",
      kind: "event",
      text:
        "As soon as Herod dies, a crowd of Scarlet Trainees pours in through the door you came in by. Stay together, let the tank grab them, and finish them with area attacks. Loot Herod afterwards.",
    },
    {
      id: "s6",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk out or use your Hearthstone. Your Herod kill stays on your quest log. If you've also done Loksey and the Cathedral, turn in your quest.",
      objectives: [
        { text: "Turn in In the Name of the Light in Southshore once all three wings are done", quest: "In the Name of the Light" },
        { text: "Turn in Into The Scarlet Monastery in the Undercity once all three wings are done", quest: "Into The Scarlet Monastery" },
      ],
    },
  ],

  bosses: [
    {
      id: "herod",
      name: "Herod",
      level: "40 Elite",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "final",
      location: "The bottom floor of the large round chamber at the end of the wing",
      summary:
        "A big fighter whose Whirlwind shreds anyone close to him. The crowd that rushes in when he dies is part of the fight.",
      abilities: [
        {
          name: "Whirlwind",
          description:
            "After he yells 'Blades of Light!', he spins and deals very high damage to everyone in melee range. He takes no magic damage while spinning.",
          danger: "high",
          counter: "Melee and the tank back off until he stops. Casters hold their spells until the spin ends.",
        },
        {
          name: "Cleave",
          description: "Hits his target and the closest other player in melee range.",
          danger: "medium",
          counter: "Melee stand as far from the tank as they can, behind him.",
        },
      ],
      adds: "None during the fight. A wave of Scarlet Trainees rushes in after he dies.",
      strategy: [
        "Clear every pack on the way. His room has no other enemies.",
        "Tank him in the middle of the bottom floor. Casters and the healer stay at the top of the stairs.",
        "When he yells 'Blades of Light!', melee and the tank step away until he stops spinning.",
        "When he dies, regroup near the entrance and get ready for the Scarlet Trainees.",
      ],
      roles: {
        tank: "When Herod dies, move toward the entrance and grab the trainees with area threat.",
        healer: "Give the tank a few seconds to grab the trainees before you heal.",
        dps: "Melee, run on the yell. Everyone waits for the tank before using area attacks on the trainees.",
      },
    },
  ],

  dangers: [
    {
      name: "Scarlet Protector",
      where: "Throughout the wing",
      threat: "Very tanky. Devotion Aura raises the armor of every nearby enemy, and it heals with Holy Light.",
      counter: "Kill it first so the rest of the pack dies faster. Interrupt Holy Light.",
    },
    {
      name: "Scarlet Myrmidon",
      where: "Throughout the wing",
      threat: "Hits very hard and enrages at about 30% health, attacking faster and harder.",
      counter: "Make it a priority and burn it through the enrage. Tanks, use a cooldown if you need to.",
    },
    {
      name: "Scarlet Guardsman",
      where: "Throughout the wing",
      threat: "Disarms the tank for 10 seconds.",
      counter: "Kill it quickly so the tank keeps doing damage and holding threat.",
    },
    {
      name: "Scarlet Conjuror",
      where: "Throughout the wing",
      threat: "Casts Fireball and brings a fire elemental pet.",
      counter: "Interrupt it or line-of-sight (LoS) pull it: hide behind a corner so it walks to you. Treat the pet as one more enemy.",
    },
    {
      name: "Scarlet Evoker",
      where: "Throughout the wing",
      threat: "Casts Fireball and puts up a Fire Shield that burns attackers.",
      counter: "Interrupt or line-of-sight pull it, and heal through the shield damage.",
    },
    {
      name: "Fleeing Crusaders",
      where: "Every Scarlet pack",
      threat: "Almost every Scarlet enemy runs away at low health and can bring another pack back with it.",
      counter: "Stun, slow or burst down anyone who starts to run.",
    },
  ],

  loot: [
    { itemId: 274295, name: "Band of Crimson Light", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "herod" } },
    { itemId: 7718, name: "Herod's Shoulder", slot: "Shoulder", type: "Mail", source: { kind: "boss", bossId: "herod" } },
    { itemId: 7719, name: "Raging Berserker's Helm", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "herod" } },
    { itemId: 7717, name: "Ravager", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "herod" } },
    {
      itemId: 10330,
      name: "Scarlet Leggings",
      slot: "Legs",
      type: "Mail",
      source: { kind: "boss", bossId: "herod" },
      note: "Also a zone drop from trash in every Scarlet Monastery wing.",
    },
    {
      itemId: 255730,
      name: "Manual: Surgical Tourniquet",
      slot: "Recipe",
      type: "First Aid",
      source: { kind: "trash", label: "Scarlet Trainee" },
      note: "Scarlet Trainees are the enemies that rush in after Herod dies.",
    },
    { itemId: 7759, name: "Archon Chestpiece", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7728, name: "Beguiler Robes", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7729, name: "Chesterfall Musket", slot: "Ranged", type: "Gun", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7730, name: "Cobalt Crusher", slot: "Two-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7736, name: "Fight Club", slot: "One-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7755, name: "Flintrock Shoulders", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 2262, name: "Mark of Kern", slot: "Finger", type: "Ring", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7758, name: "Ruthless Shiv", slot: "Two-Hand", type: "Polearm", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10329, name: "Scarlet Belt", slot: "Waist", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10332, name: "Scarlet Boots", slot: "Feet", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10333, name: "Scarlet Wristguards", slot: "Wrist", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 23169, name: "Scorn's Icy Choker", slot: "Neck", type: "Amulet", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 5756, name: "Sliverblade", slot: "One-Hand", type: "Dagger", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7761, name: "Steelclaw Reaver", slot: "Main Hand", type: "Axe", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 5819, name: "Sunblaze Coif", slot: "Head", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 1992, name: "Swampchill Fetish", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 8225, name: "Tainted Pierce", slot: "One-Hand", type: "Sword", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7760, name: "Warchief Kilt", slot: "Legs", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7727, name: "Watchman Pauldrons", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7757, name: "Windweaver Staff", slot: "Two-Hand", type: "Staff", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
  ],

  tips: [
    {
      role: "all",
      text: "The halls are packed with Crusaders. Drink between pulls instead of chaining packs together.",
    },
    {
      role: "tank",
      text: "Kill Scarlet Protectors first. Their aura makes everything near them tankier, and they heal.",
    },
    {
      role: "dps",
      text: "Casters: when Herod spins, stop casting at him. Your spells do nothing until he stops.",
    },
    {
      role: "healer",
      text: "Keep some mana for the end. The Scarlet Trainee rush starts the moment Herod dies.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Scarlet Monastery overview", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery/" },
    { label: "Warcraft Tavern: Scarlet Monastery quests", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-quests/" },
    { label: "Warcraft Tavern: Scarlet Monastery Armory guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-armory/" },
    { label: "Method: Scarlet Monastery Armory guide", url: "https://www.method.gg/wow-forever/dungeons/scarlet-monastery-armory" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
