import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "scarlet-monastery-library",
  name: "Scarlet Monastery: Library",
  abbr: "SM Lib",
  isNew: false,
  complex: { slug: "scarlet-monastery", name: "Scarlet Monastery", wing: "Library" },
  levels: { min: 33, max: 41, bosses: "34-37" },
  zone: "Tirisfal Glades",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Cloister courtyards and long red-carpeted library halls",
  estMinutes: [35, 55],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The Scarlet Crusade's library: a courtyard with Houndmaster Loksey, then long halls of books leading to Arcanist Doan. It has more quests than any other wing, and the Scarlet Key that opens the Armory and Cathedral.",
  atAGlance: [
    "Take the right-most portal in the monastery's entry hall. No key needed.",
    "Loot the Scarlet Key from the strongbox behind Arcanist Doan. It opens the doors to the Armory and Cathedral wings.",
    "Most quests of any wing. Several just ask you to pick up a book lying in the halls, so watch for them as you go.",
    "Arcanist Doan's Detonation hits everyone who can see him when the cast ends. Plan where you'll hide before you pull.",
    "Houndmaster Loksey comes with three elite hounds, and his Bloodlust makes them all hit much harder. Purge it if you can.",
    "The Scarlet Banner statue puzzle is in this wing. Collect the four Echoes before you come.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Arcanist Doan.",
  },
  tags: ["multi-wing", "key"],

  gettingThere: {
    entrance: {
      zone: "Tirisfal Glades",
      subzone: "Scarlet Monastery",
      description:
        "The monastery stands in the far north-east corner of Tirisfal Glades. Walk into the main building. Four portals line the entry hall, and from left to right they are Graveyard, Cathedral, Armory and Library. The Library is the open one furthest to the right.",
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
          "Inside the main building, take the right-most portal.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Get to the Undercity. From Orgrimmar, take the zeppelin to Tirisfal Glades.",
          "Leave the Undercity (or the zeppelin tower) and head north-east through Tirisfal Glades.",
          "The monastery is in the far north-east corner of the zone. Inside the main building, take the right-most portal.",
        ],
      },
    ],
    warnings: [
      "Alliance: Tirisfal Glades is Forsaken land. Keep away from the Undercity and the town of Brill, where the guards will attack you.",
    ],
  },

  requirements: [
    {
      kind: "item",
      name: "Four Echoes (Scarlet Banner puzzle)",
      mandatory: false,
      unlocks: "The Scarlet Banner, a cosmetic camping object, from the statue puzzle in this wing.",
      howToGet:
        "Click a grave in four places: Swamp of Sorrows by a tree at Splinterspear Junction (16.8, 53.6); Arathi Highlands behind the barn at Go'shek Farm (62.2, 54.5); Theramore Graveyard in Dustwallow Marsh (63.7, 42.4); and a fenced grave near the south mausoleum in the Scarlet Monastery Graveyard wing.",
    },
  ],

  mechanics: [
    {
      kind: "item",
      title: "The Scarlet Key",
      description:
        "Doan's Strongbox stands behind Arcanist Doan and holds the Scarlet Key. The key opens the locked doors in front of the Armory and Cathedral portals. It also opens three doors in the Scarlet Bastion in Stratholme: the Bastion Door, the Hoard Door and the door to the Hall of High Command. One key per group is enough to open a door, so make sure someone loots it.",
      stepId: "s7",
    },
    {
      kind: "puzzle",
      title: "Scarlet Banner statues",
      description:
        "Four statues stand side by side in one of the Library hallways. Stand next to one and a buff tells you who it is. Use your Echoes in this order: Swamp Echo on the Warrior statue (Blake Godwyn), Arathi Echo on the Mage (Primwell Skye), Theramore Echo on the Paladin (Janet Kaitway), and Graveyard Echo on the Priest (Brother Paxwell). Get it right and the Scarlet Banner goes into your bags. Get one wrong and you have to leave and reset the instance to try again. The Echoes are not used up.",
      stepId: "s4",
      optional: true,
    },
  ],

  quests: [
    {
      id: 1050,
      name: "Mythology of the Titans",
      faction: "alliance",
      minLevel: 28,
      giver: "Librarian Mae Paledust, Hall of Explorers, Ironforge",
      giverNpcId: 3979,
      shareable: true,
      objectives: ["Pick up the book Mythology of the Titans in the Library"],
      turnIn: "Librarian Mae Paledust",
      xp: 8900,
      notes:
        "The book lies on the floor under a window in one of the hallways. It vanishes when someone takes it and comes back after a short wait.",
    },
    {
      id: 96800,
      name: "Past Due",
      faction: "alliance",
      minLevel: 30,
      giver: "Magus Olvek, Silver Enclave, Dalaran",
      giverNpcId: 264265,
      shareable: true,
      objectives: ["Loot The Lost Magic of the Runemasters from Arcanist Doan"],
      turnIn: "Magus Olvek",
      xp: 6750,
    },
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
      notes: "Spans three wings. In the Library you only need Loksey.",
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
      notes: "Spans three wings. In the Library you only need Loksey.",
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
      notes: "Hearts drop from the Scarlet humans in every wing and outside the monastery.",
    },
    {
      id: 1049,
      name: "Compendium of the Fallen",
      faction: "horde",
      minLevel: 28,
      giver: "Sage Truthseeker, Thunder Bluff",
      giverNpcId: 3978,
      shareable: true,
      objectives: ["Take the Compendium of the Fallen from a bookshelf in the Library"],
      turnIn: "Sage Truthseeker",
      xp: 8450,
      notes:
        "Orcs, trolls and tauren only. Undead can't get it. The book is on a shelf in the corner room between the last two hallways, and it respawns shortly after someone takes it.",
    },
    {
      id: 1160,
      name: "Test of Lore",
      faction: "horde",
      minLevel: 25,
      giver: "Parqual Fintallas, The Apothecarium, Undercity",
      giverNpcId: 4488,
      shareable: false,
      prerequisite:
        "A long chain that starts with 'Test of Faith' from Dorn Plainstalker in a cave in Thousand Needles. It takes you to Braug Dimspirit at Windshear Crag in Stonetalon Mountains and to the Dor'Danil Barrow in Ashenvale. When Braug asks his question, answer 'Neltharion is my answer'. A wrong answer teleports you to the Barrens.",
      objectives: ["Take the book Beginnings of the Undead Threat from the Library"],
      turnIn: "Parqual Fintallas",
      xp: 5000,
      notes: "The book sits on a table in a small side room off one of the red-carpeted hallways past the courtyard.",
    },
    {
      id: 1951,
      name: "Rituals of Power",
      faction: "both",
      minLevel: 30,
      giver: "Magus Tirth, Shimmering Flats, Thousand Needles",
      giverNpcId: 6548,
      shareable: false,
      prerequisite:
        "Mages only. A mage trainer starts the chain with 'Journey to the Marsh', which sends you to Tabetha in Dustwallow Marsh and then on to Magus Tirth. He wants a password: target the chicken 'Plucky' Johnson, type /beckon, talk to him once he turns human, then go back to Magus Tirth.",
      objectives: ["Take the book Rituals of Power from the Library"],
      turnIn: "Tabetha, The Quagmire, Dustwallow Marsh",
      xp: 6300,
      notes: "The book is just inside the last stretch of hallway, close to the Compendium of the Fallen.",
    },
    {
      name: "The Eye of Bhossca",
      faction: "both",
      minLevel: 25,
      giver: "A Dead Drop in Silverpine Forest (rogue class quest)",
      shareable: false,
      prerequisite: "Rogues only. Finish The Horn of Xelthos, the first job in the rogue weapon chain.",
      objectives: [
        "Sneak into Scarlet Monastery alone and steal the Eye of Bhossca from the Padlocked Reliquary in the Library wing",
        "Bring it back to the Dead Drop in Silverpine Forest",
      ],
      turnIn: "The Dead Drop in Silverpine Forest",
      xp: 3450,
      notes:
        "A solo infiltration in a Scarlet disguise that also passes through the Graveyard wing. It fails if you enter as a group, so do it on your own and not during a group run.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Monastery entry hall",
      kind: "entrance",
      text:
        "Walk into the monastery's main building and take the open portal furthest to the right. No key is needed. Nearly every quest here is picked up in a city, so collect yours before you come.",
      objectives: [
        { text: "(Alliance) Accept Mythology of the Titans from Librarian Mae Paledust in Ironforge", quest: "Mythology of the Titans" },
        { text: "(Alliance) Accept Past Due from Magus Olvek in Dalaran", quest: "Past Due" },
        { text: "(Alliance) Accept In the Name of the Light from Raleigh the Devout in Southshore", quest: "In the Name of the Light" },
        { text: "(Horde) Accept Into The Scarlet Monastery from Varimathras in the Undercity", quest: "Into The Scarlet Monastery" },
        { text: "(Horde) Accept Hearts of Zeal from Master Apothecary Faranell in the Undercity", quest: "Hearts of Zeal" },
        { text: "(Orc, troll, tauren) Accept Compendium of the Fallen from Sage Truthseeker in Thunder Bluff", quest: "Compendium of the Fallen" },
        { text: "(Horde) Accept Test of Lore from Parqual Fintallas in the Undercity", quest: "Test of Lore" },
        { text: "(Mage) Accept Rituals of Power from Magus Tirth in Thousand Needles", quest: "Rituals of Power" },
      ],
    },
    {
      id: "s2",
      title: "The courtyard",
      kind: "trash",
      text:
        "A narrow hallway opens into a large courtyard. Clear it one pack at a time. Houndmaster Loksey waits in a smaller courtyard off its south side.",
      objectives: [{ text: "Loot Hearts of Zeal from the Crusaders", quest: "Hearts of Zeal" }],
      warnings: [
        "Scarlet Adepts and Chaplains heal their friends. Interrupt them or kill them first.",
        "Crusaders flee at low health and can bring another pack back with them. Stun or kill them before they get away.",
      ],
    },
    {
      id: "s3",
      title: "Houndmaster Loksey",
      kind: "boss",
      text:
        "Head into the small south courtyard. Loksey stands there with three elite Scarlet Tracking Hounds, and they all come at once.",
      bossIds: ["houndmaster-loksey"],
      objectives: [
        { text: "(Alliance) Kill Houndmaster Loksey", quest: "In the Name of the Light" },
        { text: "(Horde) Kill Houndmaster Loksey", quest: "Into The Scarlet Monastery" },
      ],
      warnings: ["Under Bloodlust, Loksey and his hounds hit very hard. Purge it, or use defensive cooldowns and potions."],
    },
    {
      id: "s4",
      title: "Red-carpeted hallways",
      kind: "trash",
      text:
        "Leave the courtyards and follow the long red-carpeted hallways. Check the small side rooms as you pass, since some hold extra enemies and chests. One has a table with Beginnings of the Undead Threat. Mythology of the Titans lies on the floor under a window in one of the halls.",
      objectives: [
        { text: "(Horde) Take Beginnings of the Undead Threat from the table in a side room", quest: "Test of Lore" },
        { text: "(Alliance) Pick up Mythology of the Titans from the floor under a window", quest: "Mythology of the Titans" },
        { text: "Scarlet Banner hunters: use your four Echoes on the four statues in this order", optional: true },
      ],
    },
    {
      id: "s5",
      title: "Corner room and last hallway",
      kind: "trash",
      text:
        "Where the last two hallways meet, check the corner room: the Compendium of the Fallen is on a bookshelf there. Rituals of Power lies just inside the last stretch of hallway, nearby.",
      objectives: [
        { text: "(Orc, troll, tauren) Take the Compendium of the Fallen from the bookshelf", quest: "Compendium of the Fallen" },
        { text: "(Mage) Take Rituals of Power", quest: "Rituals of Power" },
      ],
    },
    {
      id: "s6",
      title: "Arcanist Doan",
      kind: "boss",
      text:
        "The last hallway ends at Doan's large round room. Agree on your Detonation plan before you pull. The simplest is to tank him by the door and step out behind the door frame when he casts it.",
      bossIds: ["arcanist-doan"],
      objectives: [{ text: "(Alliance) Loot The Lost Magic of the Runemasters from Doan", quest: "Past Due" }],
      warnings: [
        "Detonation kills anyone who can still see Doan when the cast ends. Break line of sight or get out of range.",
      ],
    },
    {
      id: "s7",
      title: "Doan's Strongbox",
      kind: "loot",
      text:
        "Behind the spot where Doan stood is a strongbox holding the Scarlet Key. Loot it before you leave. Without it, you'll need someone else to open the Armory and Cathedral doors for you.",
      objectives: [{ text: "Loot the Scarlet Key from Doan's Strongbox" }],
    },
    {
      id: "s8",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk out or use your Hearthstone, then hand in the books around the world. In the Name of the Light and Into The Scarlet Monastery stay in your log until you've also done the Armory and Cathedral.",
      objectives: [
        { text: "Turn in Mythology of the Titans in Ironforge", quest: "Mythology of the Titans" },
        { text: "Turn in Past Due in Dalaran", quest: "Past Due" },
        { text: "Turn in Compendium of the Fallen in Thunder Bluff", quest: "Compendium of the Fallen" },
        { text: "Turn in Test of Lore in the Undercity", quest: "Test of Lore" },
        { text: "Turn in Rituals of Power to Tabetha in Dustwallow Marsh", quest: "Rituals of Power" },
      ],
    },
  ],

  bosses: [
    {
      id: "houndmaster-loksey",
      name: "Houndmaster Loksey",
      level: "34 Elite",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "boss",
      location: "A small courtyard off the south side of the main courtyard",
      summary: "A melee boss with three elite hounds. His Bloodlust makes the whole pack hit much harder.",
      abilities: [
        {
          name: "Battle Shout",
          description: "Raises the attack power of Loksey and his hounds.",
          danger: "low",
        },
        {
          name: "Bloodlust",
          description: "Makes Loksey and his hounds attack faster and harder.",
          danger: "high",
          counter: "Shamans Purge it and priests use Dispel Magic. Without that, the tank uses cooldowns and potions.",
        },
      ],
      adds: "Three elite Scarlet Tracking Hounds. They can be crowd-controlled.",
      strategy: [
        "Crowd-control (CC) one or two hounds if you can. Otherwise cleave them down next to Loksey.",
        "The tank grabs Loksey and every hound with area threat.",
        "Remove Bloodlust from the boss and the hounds whenever it goes up.",
        "Kill the hounds first, then Loksey.",
      ],
      roles: {
        tank: "Mark the hounds and keep threat on all of them. Save a defensive cooldown for Bloodlust.",
        healer: "A long fight with heavy damage on the tank. Watch your mana.",
        dps: "Give the tank a moment before you use area attacks on the hounds.",
      },
    },
    {
      id: "arcanist-doan",
      name: "Arcanist Doan",
      level: "37",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "final",
      location: "The large round room at the end of the hallways",
      summary:
        "A mage who can wipe the group with one big blast, unless everyone breaks line of sight or gets out of range in time.",
      abilities: [
        {
          name: "Detonation",
          description: "When the cast finishes, it deals huge damage to everyone in range who can see him.",
          danger: "high",
          counter:
            "Hide behind the door frame, a pillar or the room's walls, or run to the far edge of the room when he starts casting.",
        },
        {
          name: "Arcane Bubble",
          description: "Shields him completely for 8 seconds.",
          danger: "medium",
          counter: "Stop attacking and save your cooldowns until it fades.",
        },
        {
          name: "Silence",
          description: "Silences players for 10 seconds, so healers and casters can't cast.",
          danger: "medium",
          counter: "Keep everyone topped up so a silence on the healer isn't deadly.",
        },
        {
          name: "Arcane Explosion",
          description: "Arcane damage to everyone close to him.",
          danger: "medium",
          counter: "Ranged stay back. Melee heal through it.",
        },
        {
          name: "Polymorph",
          description: "Turns a player into a sheep.",
          danger: "low",
          counter: "Stand 30 yards away from him if you're not a melee player.",
        },
      ],
      strategy: [
        "Pick a Detonation plan before the pull: tank him by the door and hide behind the door frame, tank him in the middle and run to the edge, or tank him in the hallway and hide behind a pillar.",
        "When he casts Detonation, everyone breaks line of sight at once, then goes straight back to fighting.",
        "Stop attacking while Arcane Bubble is up.",
        "His spells can't be interrupted, but hunters, warlocks and priests can drain his mana so he casts less.",
      ],
      roles: {
        tank: "Hold threat firmly. He kills cloth-wearers fast if he gets loose.",
        healer: "Stay at range and keep everyone high, since you can't heal while silenced.",
      },
    },
  ],

  dangers: [
    {
      name: "Scarlet Diviner",
      where: "Throughout the wing",
      threat: "Casts Fireball from range and can pull extra packs while you chase it.",
      counter: "Interrupt it, or line-of-sight (LoS) pull: hide behind a corner so it walks to you.",
    },
    {
      name: "Scarlet Chaplain",
      where: "Throughout the wing",
      threat: "Shields its friends with Power Word: Shield and heals with Renew.",
      counter: "Interrupt its heals and kill it early, before it keeps the whole pack alive.",
    },
    {
      name: "Scarlet Adept",
      where: "Throughout the wing",
      threat: "Heals other enemies and hits with Holy Smite.",
      counter: "Interrupt Heal and focus it down. Line-of-sight pull it into melee.",
    },
    {
      name: "Fleeing Crusaders",
      where: "Every Scarlet pack",
      threat: "Almost every Scarlet enemy runs away at low health and can bring another pack back with it.",
      counter: "Stun, slow or burst down anyone who starts to run.",
    },
  ],

  loot: [
    { itemId: 7756, name: "Dog Training Gloves", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "houndmaster-loksey" } },
    { itemId: 3456, name: "Dog Whistle", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "houndmaster-loksey" } },
    { itemId: 274292, name: "Houndmaster Boomerang", slot: "Thrown", type: "Thrown Weapon", source: { kind: "boss", bossId: "houndmaster-loksey" } },
    { itemId: 7710, name: "Loksey's Training Stick", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "houndmaster-loksey" } },
    {
      itemId: 273109,
      name: "Blueprint: Trapper's Workbench",
      slot: "Recipe",
      type: "Book",
      source: { kind: "boss", bossId: "houndmaster-loksey" },
      note: "Teaches a Skinning (300) camping item, the Trapper's Workbench.",
    },
    { itemId: 7714, name: "Hypnotic Blade", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "arcanist-doan" } },
    { itemId: 7713, name: "Illusionary Rod", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "arcanist-doan" } },
    { itemId: 274294, name: "Library Walkers", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "arcanist-doan" } },
    { itemId: 7712, name: "Mantle of Doan", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "arcanist-doan" } },
    { itemId: 7711, name: "Robe of Doan", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "arcanist-doan" } },
    { itemId: 274293, name: "Spellsever Crossbow", slot: "Ranged", type: "Crossbow", source: { kind: "boss", bossId: "arcanist-doan" } },
    {
      itemId: 7146,
      name: "The Scarlet Key",
      slot: "Key",
      type: "Key",
      source: { kind: "chest", label: "Doan's Strongbox, behind Arcanist Doan" },
      note: "Opens the Armory and Cathedral doors, plus three doors in Stratholme's Scarlet Bastion.",
    },
    {
      itemId: 278030,
      name: "Scarlet Banner",
      slot: "Camping Object",
      type: "Miscellaneous Item",
      source: { kind: "event", label: "Scarlet Banner statue puzzle" },
      note: "Cosmetic. You need all four Echoes to solve the puzzle.",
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
    { itemId: 10330, name: "Scarlet Leggings", slot: "Legs", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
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
      text: "Mythology of the Titans and the Compendium of the Fallen vanish when someone takes them and respawn shortly after. If yours is gone, wait a moment.",
    },
    {
      role: "all",
      text: "In Classic, Doan put up Arcane Bubble right before he cast Detonation. If he bubbles, get ready to hide.",
      fromClassic: true,
    },
    {
      role: "dps",
      text: "Interrupt Scarlet Adept heals and kill Chaplains early, or packs take forever to die.",
    },
    {
      role: "healer",
      text: "Start Loksey with full mana. Under Bloodlust the tank takes a beating for a long time.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Scarlet Monastery overview", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery/" },
    { label: "Warcraft Tavern: Scarlet Monastery quests", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-quests/" },
    { label: "Warcraft Tavern: Scarlet Monastery Library guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-library/" },
    { label: "Method: Scarlet Monastery Library guide", url: "https://www.method.gg/wow-forever/dungeons/scarlet-monastery-library" },
    { label: "Warcraft Tavern: Scarlet Banner guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-banner/" },
    {
      label: "Method: How to get the Scarlet Banner",
      url: "https://www.method.gg/wow-forever/how-to-get-the-scarlet-banner-in-wow-forever-and-what-it-does",
    },
    { label: "Warcraft Tavern: Stratholme Living guide (Scarlet Key doors)", url: "https://www.warcrafttavern.com/forever/guides/stratholme-living/" },
    { label: "Warcraft Wiki: Blueprint: Trapper's Workbench", url: "https://warcraft.wiki.gg/wiki/Blueprint:_Trapper%27s_Workbench" },
    { label: "LFCarry: WoW Forever rogue weapon quest", url: "https://lfcarry.com/guides/wow-forever-rogue-weapon-quest" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
