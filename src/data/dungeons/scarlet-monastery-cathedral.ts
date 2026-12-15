import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "scarlet-monastery-cathedral",
  name: "Scarlet Monastery: Cathedral",
  abbr: "SM Cath",
  isNew: false,
  complex: { slug: "scarlet-monastery", name: "Scarlet Monastery", wing: "Cathedral" },
  levels: { min: 38, max: 46 },
  zone: "Tirisfal Glades",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "A walled courtyard and a grand cathedral",
  estMinutes: [45, 70],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The heart of the Scarlet Monastery: a crowded courtyard, then the cathedral where Scarlet Commander Mograine and High Inquisitor Whitemane wait at the altar. It's the highest-level wing, and you need the Scarlet Key to get in.",
  atAGlance: [
    "The Cathedral is behind the locked door on the left side of the entry hall. One player in your group needs the Scarlet Key from the Library.",
    "The courtyard is full of Scarlet packs. Clear a path up one side to the cathedral doors instead of fighting all of it.",
    "Pulling Mograine pulls every enemy still alive inside the cathedral. Clear the whole cathedral first.",
    "You kill Mograine twice. Whitemane comes in, puts the whole party to sleep, raises him and heals them both. Save mana and cooldowns for that last phase.",
    "High Inquisitor Fairbanks hides in a side room on the right of the cathedral. He's optional and much easier than the altar fight.",
    "Mograine and Whitemane are the last kills for In the Name of the Light (Alliance) and Into The Scarlet Monastery (Horde).",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Scarlet Commander Mograine.",
  },
  tags: ["multi-wing", "key", "optional-bosses"],

  gettingThere: {
    entrance: {
      zone: "Tirisfal Glades",
      subzone: "Scarlet Monastery",
      description:
        "The monastery stands in the far north-east corner of Tirisfal Glades. Walk into the main building. Four portals line the entry hall, and from left to right they are Graveyard, Cathedral, Armory and Library. The Cathedral is second from the left, behind a locked door that only the Scarlet Key opens.",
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
          "Inside the main building, open the locked door second from the left with the Scarlet Key.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Get to the Undercity. From Orgrimmar, take the zeppelin to Tirisfal Glades.",
          "Leave the Undercity (or the zeppelin tower) and head north-east through Tirisfal Glades.",
          "The monastery is in the far north-east corner of the zone. Inside the main building, open the locked door second from the left with the Scarlet Key.",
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
      unlocks: "The locked door in front of the Cathedral portal. One key in the group is enough.",
      howToGet:
        "Loot it from Doan's Strongbox, behind Arcanist Doan at the end of the Library wing. If nobody has it, you need someone who does to open the door for you.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Locked Cathedral door",
      description:
        "The Cathedral portal sits behind a closed door on the left side of the monastery's entry hall. A player carrying the Scarlet Key clicks the door to open it for everyone.",
      stepId: "s1",
    },
    {
      kind: "other",
      title: "Mograine pulls the whole cathedral",
      description:
        "When you pull Scarlet Commander Mograine, every enemy still alive inside the cathedral joins the fight, however far away it stands. Kill all of them before you touch him.",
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
      notes: "Spans three wings. In the Cathedral you need Mograine and Whitemane.",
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
      notes: "Spans three wings. In the Cathedral you need Mograine and Whitemane.",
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
      name: "A Brother in Need",
      faction: "alliance",
      minLevel: 35,
      giver: "Katherine the Pure, Cathedral of Light, Stormwind",
      prerequisite: "Paladins only. The chain starts with 'A Strange Artifact' from a Strange Orb in Darkshore.",
      objectives: [
        "Finish the quest's task in the Cathedral wing. The guides don't spell it out yet, so follow the quest text.",
      ],
      xp: 3750,
      notes: "An Alliance paladin class quest. The guides list it for this wing but don't say what you do here.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Locked Cathedral door",
      kind: "entrance",
      text:
        "In the entry hall, the Cathedral is behind the closed door on the left, second portal from the left. Whoever has the Scarlet Key clicks it to open the door. Pick up your quests in town first.",
      objectives: [
        { text: "Open the Cathedral door with the Scarlet Key" },
        { text: "(Alliance) Accept In the Name of the Light from Raleigh the Devout in Southshore", quest: "In the Name of the Light" },
        { text: "(Horde) Accept Into The Scarlet Monastery from Varimathras in the Undercity", quest: "Into The Scarlet Monastery" },
        { text: "(Horde) Accept Hearts of Zeal from Master Apothecary Faranell in the Undercity", quest: "Hearts of Zeal" },
        { text: "(Alliance paladin) Have A Brother in Need from Katherine the Pure in Stormwind", quest: "A Brother in Need" },
      ],
    },
    {
      id: "s2",
      title: "The courtyard",
      kind: "trash",
      text:
        "A short hallway opens into a large courtyard full of Scarlet Crusaders. Pick the left or right side and fight your way along it to the cathedral doors at the far end. Watch the outer walkways, where extra packs stand.",
      objectives: [{ text: "Loot Hearts of Zeal from the Crusaders", quest: "Hearts of Zeal" }],
      shortcuts: [
        {
          kind: "skip",
          text: "You don't need to clear the whole courtyard. Clear one side up to the cathedral doors and leave the other side alone.",
          toStep: "s3",
        },
      ],
      warnings: [
        "Scarlet Wizards cast Arcane Explosion, which hits the whole group. Kill them first and keep ranged players away from them.",
        "Crusaders flee at low health and can bring another pack back with them. Stun or kill them before they get away.",
      ],
    },
    {
      id: "s3",
      title: "Inside the cathedral",
      kind: "trash",
      text:
        "More packs are clustered inside the cathedral. Clear every single one, because pulling Mograine later brings everything that's still alive in here.",
      objectives: [{ text: "Keep looting Hearts of Zeal", quest: "Hearts of Zeal" }],
      warnings: [
        "Don't pull Mograine until the cathedral is empty, or the leftover packs join the boss fight.",
      ],
    },
    {
      id: "s4",
      title: "Fairbanks' hidden room",
      kind: "boss",
      text:
        "With the cathedral clear, find the hidden room on the right side of the cathedral. High Inquisitor Fairbanks waits inside alone. He's optional but quick.",
      bossIds: ["high-inquisitor-fairbanks"],
      optional: true,
    },
    {
      id: "s5",
      title: "The altar",
      kind: "boss",
      text:
        "Scarlet Commander Mograine waits at the altar. Pull him once everything else inside is dead. When he falls, High Inquisitor Whitemane comes in. When she's low, she puts everyone to sleep, raises Mograine, and you fight both at once.",
      bossIds: ["scarlet-commander-mograine", "high-inquisitor-whitemane"],
      objectives: [
        { text: "(Alliance) Kill Scarlet Commander Mograine and High Inquisitor Whitemane", quest: "In the Name of the Light" },
        { text: "(Horde) Kill Scarlet Commander Mograine and High Inquisitor Whitemane", quest: "Into The Scarlet Monastery" },
      ],
      warnings: [
        "The last phase is both bosses at once, with Mograine at full health. Kill Whitemane first.",
      ],
    },
    {
      id: "s6",
      title: "Back hallway",
      kind: "loot",
      text:
        "A hallway at the back of the cathedral has a couple of small side rooms with a few more enemies and some chests. Check them if you have time.",
      optional: true,
    },
    {
      id: "s7",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk out or use your Hearthstone. If you've also killed Loksey and Herod, your Scarlet Monastery quest is ready to turn in.",
      objectives: [
        { text: "Turn in In the Name of the Light to Raleigh the Devout in Southshore", quest: "In the Name of the Light" },
        { text: "Turn in Into The Scarlet Monastery to Varimathras in the Undercity", quest: "Into The Scarlet Monastery" },
        { text: "Turn in Hearts of Zeal in the Undercity once you have 20", quest: "Hearts of Zeal" },
      ],
    },
  ],

  bosses: [
    {
      id: "high-inquisitor-fairbanks",
      name: "High Inquisitor Fairbanks",
      level: "40 Elite",
      creatureType: "Undead",
      kind: "optional",
      location: "A hidden room on the right side of the cathedral",
      summary:
        "An undead inquisitor who heals himself, strips the tank's buffs and puts people to sleep. Much easier than the altar fight.",
      abilities: [
        {
          name: "Heal",
          description: "Heals himself, mostly when he's low on health.",
          danger: "medium",
          counter: "Interrupt it every time.",
        },
        {
          name: "Dispel Magic",
          description: "Removes helpful spells from the tank, often.",
          danger: "low",
          counter: "Re-buff the tank after the fight, not during it.",
        },
        {
          name: "Curse of Blood",
          description: "A curse on a player.",
          danger: "low",
          counter: "Mages and druids remove it.",
        },
        {
          name: "Power Word: Shield",
          description: "Puts a damage-absorbing shield on himself.",
          danger: "low",
          counter: "Keep attacking and break through it.",
        },
        {
          name: "Sleep",
          description: "Puts a party member to sleep.",
          danger: "medium",
          counter: "Keep everyone topped up, so a sleeping healer isn't a disaster.",
        },
      ],
      strategy: [
        "Clear the cathedral before you go into his room.",
        "Interrupt every Heal, especially when he's low.",
        "Break his shield and remove Curse of Blood.",
        "Keep everyone's health high in case someone gets slept.",
      ],
    },
    {
      id: "scarlet-commander-mograine",
      name: "Scarlet Commander Mograine",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "final",
      location: "The altar at the far end of the cathedral",
      summary: "A paladin commander you kill twice: once alone, then again after Whitemane brings him back.",
      abilities: [
        {
          name: "Hammer of Justice",
          description: "A long stun on his target, usually the tank.",
          danger: "medium",
          counter: "Healers keep the tank's health high so a stun is never deadly.",
        },
        {
          name: "Divine Shield",
          description: "Makes him immune to damage for 10 seconds, though he only deals half damage while it's up.",
          danger: "low",
          counter: "Stop attacking and save your cooldowns until it fades.",
        },
        {
          name: "Damage aura",
          description: "Hurts everyone who attacks him, and now and then he buffs his own melee hits for a short time.",
          danger: "low",
          counter: "Heal through it.",
        },
      ],
      adds: "High Inquisitor Whitemane joins after his first death.",
      strategy: [
        "Clear every pack inside the cathedral first. Pulling him pulls all of them.",
        "Kill Mograine. Don't waste cooldowns into Divine Shield.",
        "Whitemane comes in when he dies. Tank her and bring her down.",
        "When she's low, she sleeps the party and raises Mograine. Kill Whitemane first, then Mograine again.",
      ],
      roles: {
        tank: "Be ready to grab Whitemane the moment she arrives, and both bosses in the last phase.",
        healer: "A long fight in three parts. Save mana for the end.",
        dps: "Watch your threat when Whitemane arrives. In the last phase, switch to her first.",
      },
    },
    {
      id: "high-inquisitor-whitemane",
      name: "High Inquisitor Whitemane",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "event",
      location: "Joins the fight at the altar after Mograine's first death",
      trigger: "Kill Scarlet Commander Mograine once.",
      summary: "A priest who hits hard with Holy Smite, then puts your party to sleep and brings Mograine back.",
      abilities: [
        {
          name: "Holy Smite",
          description: "Her main attack. It hurts more than you'd expect.",
          danger: "medium",
          counter: "Keep the tank topped up.",
        },
        {
          name: "Power Word: Shield",
          description: "A damage-absorbing shield on herself.",
          danger: "low",
          counter: "Keep attacking and break through it.",
        },
        {
          name: "Sleep (whole party)",
          description: "When she gets low, she puts the whole party to sleep for 10 seconds. You can't break it.",
          danger: "high",
          counter: "Top everyone up as she gets low, so you wake up healthy.",
        },
        {
          name: "Resurrect Mograine",
          description: "While you sleep, she raises Mograine and heals them both to full.",
          danger: "high",
          counter: "Save cooldowns for this phase, then kill Whitemane first.",
        },
      ],
      strategy: [
        "Tank her as soon as she arrives.",
        "Top everyone up as she gets low, before the sleep.",
        "After she raises Mograine, kill Whitemane first, then Mograine again.",
      ],
    },
  ],

  dangers: [
    {
      name: "Scarlet Wizard",
      where: "Throughout the wing",
      threat: "Arcane Explosion deals heavy damage to everyone near it, and Fire Shield burns attackers.",
      counter: "Kill it first. Ranged players stay well away from it, and healers heal through the shield.",
    },
    {
      name: "Scarlet Abbot",
      where: "Throughout the wing",
      threat: "Heals hurt allies and puts Renew on them.",
      counter: "Interrupt Heal and kill it before it stacks up too many heals.",
    },
    {
      name: "Scarlet Centurion",
      where: "Throughout the wing",
      threat: "Battle Shout raises the attack power of every enemy near it.",
      counter: "Kill it before the plain melee enemies, but after any healers.",
    },
    {
      name: "Scarlet Myrmidon",
      where: "Throughout the wing",
      threat: "Hits very hard and enrages at about 30% health.",
      counter: "Make it a priority and burn it down fast once it's low.",
    },
    {
      name: "Scarlet Champion",
      where: "Throughout the wing",
      threat: "Holy Strike deals big damage to the tank. Several in one pull can overwhelm the tank.",
      counter: "Don't pull more than you can handle. Crowd-control (CC) extras if you can.",
    },
    {
      name: "Fleeing Crusaders",
      where: "Every Scarlet pack",
      threat: "Almost every Scarlet enemy runs away at low health and can bring another pack back with it.",
      counter: "Stun, slow or burst down anyone who starts to run.",
    },
  ],

  loot: [
    { itemId: 19508, name: "Branded Leather Bracers", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "high-inquisitor-fairbanks" } },
    { itemId: 19509, name: "Dusty Mail Boots", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "high-inquisitor-fairbanks" } },
    { itemId: 19507, name: "Inquisitor's Shawl", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "high-inquisitor-fairbanks" } },
    { itemId: 7726, name: "Aegis of the Scarlet Commander", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "scarlet-commander-mograine" } },
    { itemId: 7724, name: "Gauntlets of Divinity", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "scarlet-commander-mograine" } },
    { itemId: 7723, name: "Mograine's Might", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "scarlet-commander-mograine" } },
    {
      itemId: 10330,
      name: "Scarlet Leggings",
      slot: "Legs",
      type: "Mail",
      source: { kind: "boss", bossId: "scarlet-commander-mograine" },
      note: "Also a zone drop from trash in every Scarlet Monastery wing.",
    },
    { itemId: 7721, name: "Hand of Righteousness", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "high-inquisitor-whitemane" } },
    { itemId: 7722, name: "Triune Amulet", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "high-inquisitor-whitemane" } },
    { itemId: 7720, name: "Whitemane's Chapeau", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "high-inquisitor-whitemane" } },
    { itemId: 10331, name: "Scarlet Gauntlets", slot: "Hands", type: "Mail", source: { kind: "trash", label: "Scarlet Centurion" } },
    { itemId: 10328, name: "Scarlet Chestpiece", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Scarlet Champion" } },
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
      text: "Clear the cathedral completely before Mograine. Every enemy you leave alive inside joins him.",
    },
    {
      role: "dps",
      text: "Kill Scarlet Wizards and Abbots first in every pack. One blows up the group, the other heals its friends.",
    },
    {
      role: "healer",
      text: "Drink to full before the altar. The final fight has three parts and drains a lot of mana.",
    },
    {
      role: "tank",
      text: "Whitemane joins the moment Mograine dies. Have a threat move ready so you grab her before the healer's heals pull her away.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Scarlet Monastery overview", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery/" },
    { label: "Warcraft Tavern: Scarlet Monastery quests", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-quests/" },
    { label: "Warcraft Tavern: Scarlet Monastery Cathedral guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-cathedral/" },
    { label: "Method: Scarlet Monastery Cathedral guide", url: "https://www.method.gg/wow-forever/dungeons/scarlet-monastery-cathedral" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
