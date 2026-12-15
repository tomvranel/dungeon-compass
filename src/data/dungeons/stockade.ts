import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "stockade",
  name: "The Stockade",
  abbr: "Stocks",
  isNew: false,
  levels: { min: 24, max: 32 },
  zone: "Stormwind City",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Prison cell blocks under Stormwind",
  estMinutes: [25, 40],
  newPlayerDifficulty: 2,
  questFaction: "alliance",
  summary:
    "Stormwind's city prison, taken over by rioting inmates, most of them Defias. A short, compact Alliance dungeon with six quests and the city right outside the door.",
  atAGlance: [
    "Alliance only: every quest is Alliance, and the portal is in the middle of Stormwind.",
    "Small and T-shaped: one hallway in, then a left and a right wing you can clear in either order.",
    "The cells sit close together, so fights pick up extra prisoners easily. Pull one cell at a time.",
    "Dextren Ward fears the whole group. Clear around him first, or bring a shaman's Tremor Totem.",
    "Bazil Thredd's Smoke Bomb stuns everyone near him, so ranged players and the healer stay back.",
    "The Stockade is the one dungeon that gives no Legacy credit.",
  ],
  tags: ["rare-spawn"],

  gettingThere: {
    entrance: {
      zone: "Stormwind City",
      subzone: "The Canals, by the Mage Quarter",
      coords: [42, 58],
      description:
        "The Stockade sits on the canal at the edge of the Mage Quarter. Look for Warden Thelwater standing by its door; the portal is just inside.",
    },
    flightPaths: {
      alliance: "Stormwind City",
      horde: "None nearby. Stormwind is the Alliance capital.",
    },
    routes: [
      {
        faction: "alliance",
        from: "Stormwind Trade District",
        steps: [
          "Cross into the Mage Quarter.",
          "Go down to the canal that runs along the edge of the Mage Quarter and follow it to the Stockade's door (42, 58).",
          "Talk to Warden Thelwater outside before you go in.",
        ],
      },
      {
        faction: "alliance",
        from: "Ironforge",
        steps: [
          "Take the Deeprun Tram to Stormwind's Dwarven District.",
          "Walk to the Mage Quarter and follow the Trade District directions above.",
        ],
      },
      {
        faction: "horde",
        from: "Anywhere",
        steps: [
          "There's no practical way in. The portal is inside Stormwind, and the city guards are elite and attack on sight.",
          "The Stockade has no Horde quests anyway, so pick another dungeon in this level range.",
        ],
      },
    ],
    warnings: ["Horde: Stormwind's guards are far above your level and will kill you on sight."],
  },

  requirements: [],

  mechanics: [
    {
      kind: "other",
      title: "Bosses can be in different cells",
      description:
        "Some bosses don't always spawn in the same cell. Targorr the Dread in particular can be in any of several cells along the first hallway. Look into each cell before you pull so you never open a boss by surprise.",
      stepId: "s2",
    },
  ],

  quests: [
    {
      id: 387,
      name: "Quell The Uprising",
      faction: "alliance",
      minLevel: 22,
      giver: "Warden Thelwater, right outside the Stockade",
      giverNpcId: 1719,
      shareable: true,
      objectives: ["Kill 10 Defias Prisoners", "Kill 8 Defias Convicts", "Kill 8 Defias Insurgents"],
      turnIn: "Warden Thelwater",
      xp: 5550,
    },
    {
      id: 388,
      name: "The Color of Blood",
      faction: "alliance",
      minLevel: 22,
      giver: "Nikova Raskol, Old Town, Stormwind",
      giverNpcId: 1721,
      shareable: true,
      objectives: ["Collect 10 Red Wool Bandanas from Defias inmates"],
      turnIn: "Nikova Raskol",
      xp: 5550,
      notes:
        "Defias Captives, Convicts, Inmates, Insurgents and Prisoners drop them, as do Bazil Thredd, Bruegal Ironknuckle and Dextren Ward.",
    },
    {
      id: 377,
      name: "Crime and Punishment",
      faction: "alliance",
      minLevel: 22,
      giver: "Councilman Millstipe, Darkshire, Duskwood",
      giverNpcId: 270,
      shareable: true,
      objectives: ["Bring back the Hand of Dextren Ward"],
      turnIn: "Councilman Millstipe",
      xp: 4400,
    },
    {
      id: 386,
      name: "What Comes Around...",
      faction: "alliance",
      minLevel: 22,
      giver: "Guard Berton, Lakeshire, Redridge Mountains",
      giverNpcId: 859,
      shareable: true,
      objectives: ["Bring back the Head of Targorr"],
      turnIn: "Guard Berton",
      xp: 4200,
    },
    {
      id: 378,
      name: "The Fury Runs Deep",
      faction: "alliance",
      minLevel: 25,
      giver: "Motley Garmason, Dun Modr, Wetlands",
      giverNpcId: 1074,
      shareable: false,
      prerequisite:
        "Finish 'The Dark Iron War' for Motley Garmason first. It's worth 2,450 XP and Ironforge reputation on its own.",
      objectives: ["Bring back the Head of Deepfury from Kam Deepfury"],
      turnIn: "Motley Garmason",
      xp: 5800,
    },
    {
      id: 391,
      name: "The Stockade Riots",
      faction: "alliance",
      minLevel: 16,
      giver: "Warden Thelwater, right outside the Stockade",
      giverNpcId: 1719,
      shareable: false,
      prerequisite:
        "Loot An Unsent Letter from Edwin VanCleef in The Deadmines. Its quest sends you to Baros Alexston in Cathedral Square, who sends you on to Warden Thelwater.",
      objectives: ["Bring back the Head of Bazil Thredd"],
      turnIn: "Warden Thelwater",
      xp: 4950,
      notes: "The chain carries on in Stormwind afterwards, for more Stormwind reputation.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Warden Thelwater",
      kind: "entrance",
      text:
        "Warden Thelwater stands at the Stockade's door. Take 'Quell The Uprising' from him, plus 'The Stockade Riots' if you've done the Deadmines letter chain. The other four quests come from Redridge, Duskwood, the Wetlands and Old Town, so bring them with you.",
      objectives: [
        { text: "Accept Quell The Uprising from Warden Thelwater", quest: "Quell The Uprising" },
        { text: "Accept The Stockade Riots from Warden Thelwater", quest: "The Stockade Riots", optional: true },
        { text: "Have What Comes Around... (Guard Berton, Lakeshire)", quest: "What Comes Around..." },
        { text: "Have Crime and Punishment (Councilman Millstipe, Darkshire)", quest: "Crime and Punishment" },
        { text: "Have The Fury Runs Deep (Motley Garmason, Dun Modr)", quest: "The Fury Runs Deep" },
        { text: "Have The Color of Blood (Nikova Raskol, Old Town)", quest: "The Color of Blood" },
      ],
    },
    {
      id: "s2",
      title: "First hallway",
      kind: "boss",
      text:
        "Go through the portal and straight down the first hallway. Cells line both sides, and the prisoners inside join fights easily, so pull one cell at a time. Targorr the Dread is in one of these cells, but which one changes, so look before you pull.",
      bossIds: ["targorr-the-dread"],
      objectives: [
        { text: "Loot the Head of Targorr", quest: "What Comes Around..." },
        { text: "Start killing Prisoners, Convicts and Insurgents", quest: "Quell The Uprising" },
        { text: "Start collecting Red Wool Bandanas", quest: "The Color of Blood" },
      ],
      warnings: ["Elite Defias in the cells next to a fight often join in. Clear around Targorr before you pull him."],
    },
    {
      id: "s3",
      title: "Left wing",
      kind: "trash",
      text:
        "At the end of the hallway, turn left and clear the cells down this wing. The rare Bruegal Ironknuckle often shows up here. He's easy, so kill him if he's around.",
      bossIds: ["bruegal-ironknuckle"],
    },
    {
      id: "s4",
      title: "Dextren Ward",
      kind: "boss",
      text:
        "Dextren Ward waits at the end of the left wing. Clear every cell around him first, because his fear sends people running into whatever is still standing.",
      bossIds: ["dextren-ward"],
      objectives: [{ text: "Loot the Hand of Dextren Ward", quest: "Crime and Punishment" }],
      warnings: ["Intimidating Shout fears the whole group. A shaman's Tremor Totem stops it."],
    },
    {
      id: "s5",
      title: "Right wing",
      kind: "boss",
      text:
        "Walk back to the junction and carry straight on into the right wing. Kam Deepfury sits in one of the cells along here.",
      bossIds: ["kam-deepfury"],
      objectives: [{ text: "Loot the Head of Deepfury", quest: "The Fury Runs Deep" }],
    },
    {
      id: "s6",
      title: "Hamhock",
      kind: "boss",
      text:
        "Hamhock, an ogre caster, guards the last cells of the right wing with two Defias. Kill the two Defias first, then him.",
      bossIds: ["hamhock"],
      warnings: ["Bloodlust speeds up Hamhock and the prisoners near him. Purge it or burn him down fast."],
    },
    {
      id: "s7",
      title: "Bazil Thredd",
      kind: "boss",
      text:
        "Bazil Thredd, the leader of the riot, is in one of the last cells of this wing. Clear the cells around him, then pull him.",
      bossIds: ["bazil-thredd"],
      objectives: [
        { text: "Loot the Head of Bazil Thredd", quest: "The Stockade Riots" },
        { text: "Finish the Prisoner, Convict and Insurgent kills", quest: "Quell The Uprising" },
        { text: "Finish the 10 Red Wool Bandanas", quest: "The Color of Blood" },
      ],
      warnings: ["Smoke Bomb stuns everyone near him for 4 seconds. Only the tank and melee should stand close."],
    },
    {
      id: "s8",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk back out the front door. Hand 'Quell The Uprising' and 'The Stockade Riots' to Warden Thelwater, and take the bandanas to Nikova Raskol in Old Town. The two heads and the hand go back to Redridge, Duskwood and the Wetlands.",
      objectives: [
        { text: "Turn in Quell The Uprising", quest: "Quell The Uprising" },
        { text: "Turn in The Stockade Riots", quest: "The Stockade Riots" },
        { text: "Turn in The Color of Blood in Old Town", quest: "The Color of Blood" },
        { text: "Turn in the Head of Targorr in Lakeshire", quest: "What Comes Around..." },
        { text: "Turn in the Hand of Dextren Ward in Darkshire", quest: "Crime and Punishment" },
        { text: "Turn in the Head of Deepfury at Dun Modr", quest: "The Fury Runs Deep" },
      ],
    },
  ],

  bosses: [
    {
      id: "targorr-the-dread",
      name: "Targorr the Dread",
      level: "24 Elite",
      creatureType: "Humanoid (Blackrock orc)",
      kind: "boss",
      location: "One of the cells along the first hallway (the cell changes)",
      summary: "A Blackrock orc who hits harder once he enrages near the end. The prisoners around him are the real threat.",
      abilities: [
        {
          name: "Thrash",
          description: "Now and then he gets extra quick swings on the tank.",
          danger: "low",
        },
        {
          name: "Enrage",
          description: "At 20% health he enrages and hits harder.",
          danger: "medium",
          counter: "Save a defensive cooldown or a big heal for the last 20%.",
        },
      ],
      adds: "Usually 1 to 3 prisoners in or near his cell.",
      strategy: [
        "Find which cell he's in, then clear the cells next to it.",
        "Kill the prisoners with him first.",
        "Tank and spank him: the tank holds him in place while everyone else attacks.",
        "Burn the last 20% quickly once he enrages.",
      ],
    },
    {
      id: "bruegal-ironknuckle",
      name: "Bruegal Ironknuckle",
      npcId: 1720,
      kind: "rare",
      location: "Usually in the left wing, on the way to Dextren Ward",
      summary: "A rare prisoner with no special tricks. Kill him for a shot at his loot.",
      abilities: [],
      strategy: [
        "Clear any prisoners near him first.",
        "Tank and spank. He has no abilities worth worrying about.",
      ],
    },
    {
      id: "dextren-ward",
      name: "Dextren Ward",
      npcId: 1663,
      level: "26 Elite",
      creatureType: "Humanoid (human)",
      kind: "boss",
      location: "End of the left wing",
      summary: "A hard-hitting prisoner whose fear can scatter the group into other cells.",
      abilities: [
        {
          name: "Intimidating Shout",
          description: "Fears the whole group, so everyone runs around out of control for a few seconds.",
          danger: "high",
          counter: "Clear every cell around him first. A shaman's Tremor Totem stops the fear.",
        },
      ],
      strategy: [
        "Clear all the nearby cells so there's nothing to run into.",
        "Pull him to a spot where fleeing players can't reach other prisoners.",
        "Tank uses defensive cooldowns; he hits hard.",
        "After a fear, everyone hurries back into the healer's range.",
      ],
      roles: {
        healer: "Watch where everyone ends up after a fear and move to keep them in range.",
      },
    },
    {
      id: "kam-deepfury",
      name: "Kam Deepfury",
      level: "27 Elite",
      creatureType: "Humanoid (Dark Iron dwarf)",
      kind: "boss",
      location: "One of the cells in the right wing",
      summary: "A Dark Iron dwarf with a shield who keeps stunning the tank and hits hard.",
      abilities: [
        {
          name: "Shield Slam",
          description: "Stuns the tank for 2 seconds. An early stun makes it hard to build threat.",
          danger: "medium",
          counter: "DPS wait a moment before attacking. Healer, expect damage spikes while the tank is stunned.",
        },
        {
          name: "Improved Blocking",
          description: "For 6 seconds he blocks 75% more often.",
          danger: "low",
        },
      ],
      strategy: [
        "Kill any prisoners near him first.",
        "Give the tank a few seconds to build threat before you go all-out.",
        "Healer watches mana: he does a lot of damage over the fight.",
      ],
    },
    {
      id: "hamhock",
      name: "Hamhock",
      level: "28 Elite",
      creatureType: "Humanoid (ogre magi)",
      kind: "boss",
      location: "The last cells of the right wing",
      summary: "An ogre caster who chains lightning and speeds himself and his friends up with Bloodlust.",
      abilities: [
        {
          name: "Chain Lightning",
          description: "Lightning that jumps between players. He casts it often.",
          danger: "medium",
          counter: "Interrupt it. Spread out a little.",
        },
        {
          name: "Bloodlust",
          description: "Raises his attack and cast speed by 30%, and the speed of the prisoners near him.",
          danger: "medium",
          counter: "Shamans Purge it and priests Dispel Magic it. Stuns and Thunder Clap also slow him down.",
        },
      ],
      adds: "Two Defias prisoners.",
      strategy: [
        "Kill the two Defias first.",
        "Interrupt Chain Lightning every time you can.",
        "Remove Bloodlust, or stun him while it's up.",
      ],
    },
    {
      id: "bazil-thredd",
      name: "Bazil Thredd",
      npcId: 1716,
      kind: "final",
      location: "One of the last cells of the right wing",
      summary: "The riot's leader. He swings two swords hard and stuns everyone near him with Smoke Bomb.",
      abilities: [
        {
          name: "Smoke Bomb",
          description: "Stuns every player around him for 4 seconds.",
          danger: "high",
          counter: "Ranged players and the healer stand well back.",
        },
        {
          name: "Dual-wield strikes",
          description: "Heavy hits from two swords. While the tank is stunned, he attacks whoever is next on threat.",
          danger: "medium",
          counter: "Don't sit right behind the tank on threat. Be ready to step back if he turns on you.",
        },
      ],
      adds: "Prisoners in the cells around him.",
      strategy: [
        "Clear every cell near him first.",
        "Tank holds him while ranged and the healer stay out of Smoke Bomb range.",
        "Melee watch their threat, since he hits the next person when the tank is stunned.",
      ],
    },
  ],

  dangers: [
    {
      name: "Defias Captive",
      npcId: 1707,
      threat: "Infected Wound makes the target take more physical damage for 5 minutes.",
      counter: "Kill it early. Remove the disease if you can.",
    },
    {
      name: "Defias Convict",
      npcId: 1711,
      threat: "Backhand stuns a player for a moment.",
      counter: "Healer, expect short spikes on whoever gets stunned.",
    },
    {
      name: "Defias Inmate",
      npcId: 1708,
      threat: "Rend makes the target bleed, and it hurts more on top of Infected Wound.",
      counter: "Kill Captives and Inmates before they stack both on the tank.",
    },
    {
      name: "Defias Insurgent",
      npcId: 1715,
      threat: "Battle Shout makes nearby Defias hit harder, and Demoralizing Shout weakens your attacks.",
      counter: "Kill Insurgents early in mixed packs.",
    },
  ],

  loot: [
    { itemId: 273805, name: "Blackrock Harness", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "targorr-the-dread" } },
    { itemId: 273806, name: "Dark Horde Band", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "targorr-the-dread" } },
    { itemId: 273804, name: "Executioner Mantle", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "targorr-the-dread" } },
    { itemId: 3630, name: "Head of Targorr", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "targorr-the-dread" }, note: "For What Comes Around..." },
    { itemId: 273808, name: "Bridgebreaker Bindings", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "kam-deepfury" } },
    { itemId: 273807, name: "Demolition Girdle", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "kam-deepfury" } },
    { itemId: 2280, name: "Kam's Walking Stick", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "kam-deepfury" } },
    { itemId: 3640, name: "Head of Deepfury", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "kam-deepfury" }, note: "For The Fury Runs Deep." },
    { itemId: 273809, name: "Hamhock's Cleaver", slot: "Main Hand", type: "Axe", source: { kind: "boss", bossId: "hamhock" } },
    { itemId: 273810, name: "Ogre Grips", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "hamhock" } },
    { itemId: 273811, name: "Repurposed Rack", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "hamhock" } },
    { itemId: 273829, name: "Concealed Hand Crossbow", slot: "Ranged", type: "Crossbow", source: { kind: "boss", bossId: "bazil-thredd" } },
    { itemId: 273827, name: "Debt Collector", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "bazil-thredd" } },
    { itemId: 273824, name: "Defias Jailbreakers", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "bazil-thredd" } },
    { itemId: 273825, name: "Red Wool Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "bazil-thredd" } },
    { itemId: 2926, name: "Head of Bazil Thredd", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "bazil-thredd" }, note: "For The Stockade Riots." },
    { itemId: 2909, name: "Red Wool Bandana", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "bazil-thredd" }, note: "For The Color of Blood." },
    { itemId: 273819, name: "Boneslicer", slot: "Two-Hand", type: "Polearm", source: { kind: "boss", bossId: "dextren-ward" } },
    { itemId: 273817, name: "Graverobber's Shovel", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "dextren-ward" } },
    { itemId: 273820, name: "Nightskulker Ring", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "dextren-ward" } },
    { itemId: 3628, name: "Hand of Dextren Ward", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "dextren-ward" }, note: "For Crime and Punishment." },
    { itemId: 2909, name: "Red Wool Bandana", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "dextren-ward" }, note: "For The Color of Blood. Defias prisoners drop it too." },
    { itemId: 2942, name: "Iron Knuckles", slot: "One-Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "bruegal-ironknuckle" } },
    { itemId: 3228, name: "Jimmied Handcuffs", slot: "Wrist", type: "Mail", source: { kind: "boss", bossId: "bruegal-ironknuckle" } },
    { itemId: 2941, name: "Prison Shank", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "bruegal-ironknuckle" } },
    { itemId: 1076, name: "Defias Renegade Ring", slot: "Finger", type: "Ring", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 274092, name: "Sharpened Cutlery", slot: "Thrown", type: "Thrown Weapon", source: { kind: "trash", label: "Trash (zone drop)" } },
  ],

  tips: [
    {
      role: "all",
      text: "Collect the out-of-town quests as you level: Lakeshire, Darkshire and Dun Modr. 'The Fury Runs Deep' needs 'The Dark Iron War' done first.",
    },
    {
      role: "tank",
      text: "Hurt prisoners tend to run away and come back with friends. Slow, stun or finish runners before they reach the next cell.",
      fromClassic: true,
    },
    {
      role: "healer",
      text: "Infected Wound plus Rend on the tank adds up fast. Kill Captives and Inmates first, and remove the disease if you can.",
    },
    { role: "dps", text: "Interrupt Hamhock's Chain Lightning. On Bazil Thredd, ranged stay back so Smoke Bomb only catches melee." },
  ],

  sources: [
    { label: "Warcraft Tavern: The Stockade guide", url: "https://www.warcrafttavern.com/forever/guides/the-stockade/" },
    { label: "Warcraft Tavern: The Stockade quests", url: "https://www.warcrafttavern.com/forever/guides/the-stockade-quests/" },
    { label: "Method: The Stockade guide", url: "https://www.method.gg/wow-forever/dungeons/the-stockade" },
    { label: "Warcraft Wiki: Stormwind Stockade (Classic)", url: "https://warcraft.wiki.gg/wiki/Stormwind_Stockade_(Classic)" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
