import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "wailing-caverns",
  name: "Wailing Caverns",
  abbr: "WC",
  isNew: false,
  levels: { min: 15, max: 24, minEntry: 10, mobs: "17-21", bosses: "20-22" },
  zone: "The Barrens",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Twisting caves with streams, pools and waterfalls",
  estMinutes: [70, 110],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "A maze of caves under the Barrens, where the corrupted Druids of the Fang have turned the wildlife into mutants. You kill their four leaders, then help a druid wake the sleeping Naralex, which brings out Mutanus the Devourer.",
  atAGlance: [
    "The caves branch and loop, and groups get lost all the time. Follow the route below and let one person lead.",
    "Mutanus, the last boss and the Legacy kill, only appears after you kill all four Lords of the Fang and then escort the Disciple of Naralex from the entrance.",
    "Druids of the Fang, and the four lords, put random players to sleep and heal themselves. Interrupt the sleeps and heals, or fights drag on and healers drop.",
    "Get your quests first. They're spread over the Crossroads, Thunder Bluff, Ratchet and a hidden alcove above the cave mouth.",
    "Deviate Hides and Wailing Essence drop slowly. Plan on two runs, or farm the outer cave for a while.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement:
      "Kill Mutanus the Devourer. He only shows up after the four Lords of the Fang are dead and the Disciple of Naralex finishes his ritual.",
  },
  tags: ["escort", "event", "optional-bosses", "rare-spawn", "jump", "shortcut", "long", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "The Barrens",
      subzone: "Lushwater Oasis",
      coords: [46.0, 36.3],
      description:
        "The cave mouth is in the hills at the Lushwater Oasis, south-west of the Crossroads. Inside, the outer cave winds down to a large cavern with a pool of water, and the portal is there.",
    },
    flightPaths: {
      horde: "The Crossroads, The Barrens",
      alliance: "Ratchet, The Barrens. Its flight master serves both factions, but you have to find it first.",
    },
    routes: [
      {
        faction: "horde",
        from: "The Crossroads",
        steps: [
          "Fly to the Crossroads (from Orgrimmar or Thunder Bluff).",
          "Head south-west across the plains to the Lushwater Oasis.",
          "Find the big cave mouth at 46.0, 36.3.",
          "Before you go in, climb the hill near the Meeting Stone, cross the top of the cave and drop onto the small ledge. A hole there leads to Ebru and Nalpak, who give two quests.",
          "Walk down through the outer cave to the portal by the pool.",
        ],
      },
      {
        faction: "alliance",
        from: "Menethil Harbor, Wetlands",
        steps: [
          "Take the boat from Menethil Harbor to Theramore Isle in Dustwallow Marsh.",
          "Swim north along the coast to Ratchet. The water keeps you off the Horde roads.",
          "Grab the Ratchet flight path, then head west across the Barrens to the Lushwater Oasis. Stay well south of the Crossroads.",
          "Enter the cave mouth at 46.0, 36.3 and follow it down to the portal.",
        ],
      },
      {
        faction: "alliance",
        from: "Westfall",
        steps: [
          "Swim south along the coast from Westfall to Booty Bay. This avoids Stranglethorn's high-level jungle.",
          "Take the boat from Booty Bay to Ratchet.",
          "From Ratchet, head west to the Lushwater Oasis, staying well south of the Crossroads.",
          "Enter the cave mouth at 46.0, 36.3 and follow it down to the portal.",
        ],
      },
    ],
    warnings: [
      "Elite mobs patrol the outer cave before the portal. Walk through it as a group.",
      "Alliance: the Barrens is Horde land. The Crossroads guards will kill you, so give the town a wide berth.",
    ],
  },

  requirements: [
    {
      kind: "other",
      name: "Kill the four Lords of the Fang",
      mandatory: true,
      unlocks: "The Disciple of Naralex event and the final boss, Mutanus the Devourer",
      howToGet:
        "Kill Lady Anacondra, Lord Cobrahn, Lord Pythas and Lord Serpentis in the same run. Only then will the Disciple offer to wake Naralex.",
    },
  ],

  mechanics: [
    {
      kind: "escort",
      title: "Disciple of Naralex escort",
      description:
        "Once all four Lords of the Fang are dead, talk to the Disciple of Naralex near the entrance. He walks through the caves to the spot where Naralex sleeps. Keep him alive or the event fails. Clearing the dungeon first makes the walk much safer.",
      stepId: "s10",
    },
    {
      kind: "summon",
      title: "Waking Naralex brings Mutanus",
      description:
        "At Naralex, the Disciple starts a ritual. Waves of adds come at him first (7 oozes and 3 snakes in all). Then Mutanus the Devourer climbs out of the nearby water.",
      stepId: "s11",
    },
    {
      kind: "environment",
      title: "One gap you must jump",
      description:
        "Somewhere along the route, the path breaks at a gap in the rock. There's no way around it: take a running jump across to the next part of the cave.",
    },
  ],

  quests: [
    {
      id: 962,
      name: "Serpentbloom",
      faction: "horde",
      minLevel: 14,
      giver: "Apothecary Zamah, in the Pools of Vision cave under the Spirit Rise, Thunder Bluff",
      giverNpcId: 3419,
      shareable: true,
      objectives: ["Collect 10 Serpentbloom inside or outside the dungeon"],
      turnIn: "Apothecary Zamah",
      xp: 3300,
      rewards: [
        { itemId: 10919, name: "Apothecary Gloves" },
        { itemId: 270008, name: "Heat Resistant Mitts" },
        { itemId: 270009, name: "Safety Boots" },
      ],
      notes:
        "Serpentbloom grows at random spots in the outer cave and the dungeon. Anyone can pick it, and herbalists see it on the minimap. Each flower releases a harmless snake.",
    },
    {
      id: 914,
      name: "Leaders of the Fang",
      faction: "horde",
      minLevel: 10,
      giver: "Nara Wildmane, Elder Rise, Thunder Bluff",
      giverNpcId: 5770,
      shareable: false,
      prerequisite:
        "A six-quest chain comes first. Start with 'The Barrens Oases' from Arch Druid Hamuul Runetotem on the Elder Rise. Tonga Runetotem at the Crossroads then gives 'The Forgotten Pools', 'The Stagnant Oasis' and 'Altered Beings'. Finish with 'Hamuul Runetotem' and 'Nara Wildmane' back in Thunder Bluff.",
      objectives: [
        "Loot the Gem of Anacondra from Lady Anacondra",
        "Loot the Gem of Cobrahn from Lord Cobrahn",
        "Loot the Gem of Pythas from Lord Pythas",
        "Loot the Gem of Serpentis from Lord Serpentis",
      ],
      turnIn: "Nara Wildmane",
      xp: 4300,
      rewards: [
        { itemId: 6505, name: "Crescent Staff" },
        { itemId: 270018, name: "Hammerbone" },
        { itemId: 6504, name: "Wingblade" },
      ],
      notes: "Each lord drops a gem for everyone on the quest. Don't forget to loot them.",
    },
    {
      id: 1487,
      name: "Deviate Eradication",
      faction: "both",
      minLevel: 15,
      giver: "Ebru, in the hidden alcove above the cave mouth",
      giverNpcId: 5768,
      shareable: true,
      objectives: [
        "Kill 7 Deviate Ravagers",
        "Kill 7 Deviate Vipers",
        "Kill 7 Deviate Shamblers",
        "Kill 7 Deviate Dreadfangs",
      ],
      turnIn: "Ebru",
      xp: 3100,
      rewards: [
        { itemId: 6476, name: "Pattern: Deviate Scale Belt" },
        { itemId: 6481, name: "Dagmire Gauntlets" },
        { itemId: 8071, name: "Sizzle Stick" },
      ],
      notes:
        "To reach Ebru, climb the hill by the Meeting Stone, walk over the top of the cave and drop onto a small ledge with a hole in it.",
    },
    {
      id: 1486,
      name: "Deviate Hides",
      faction: "both",
      minLevel: 13,
      giver: "Nalpak, in the hidden alcove above the cave mouth",
      giverNpcId: 5767,
      shareable: true,
      objectives: ["Collect 20 Deviate Hides from elite beasts"],
      turnIn: "Nalpak",
      xp: 4000,
      rewards: [
        { itemId: 918, name: "Deviate Hide Pack" },
        { itemId: 6480, name: "Slick Deviate Leggings" },
      ],
      notes:
        "Any beast inside or in the outer cave can drop a hide, including Kresh and Skum. It's hard to finish in one run, especially when several people need hides.",
    },
    {
      id: 959,
      name: "Trouble at the Docks",
      faction: "both",
      minLevel: 14,
      giver: "Crane Operator Bigglefuzz, Ratchet",
      giverNpcId: 3665,
      shareable: true,
      objectives: ["Kill Mad Magglish in the outer cave and take the 99-Year-Old Port"],
      turnIn: "Crane Operator Bigglefuzz",
      xp: 2650,
      notes:
        "Magglish is stealthed and spawns in one of a few narrow spots near where you come into the outer cave. He is not inside the instance.",
    },
    {
      id: 1491,
      name: "Smart Drinks",
      faction: "both",
      minLevel: 13,
      giver: "Mebok Mizzyrix, Ratchet",
      giverNpcId: 3446,
      shareable: false,
      prerequisite: "Finish 'Raptor Horns' for Mebok first: 5 Intact Raptor Horns from Sunscale Scytheclaws around Ratchet.",
      objectives: ["Collect 6 Wailing Essence from Evolving Ectoplasms"],
      turnIn: "Mebok Mizzyrix",
      xp: 2650,
      notes: "Ectoplasms live both in the outer cave and inside the dungeon.",
    },
    {
      id: 6981,
      name: "The Glowing Shard",
      faction: "both",
      minLevel: 15,
      giver: "The Glowing Shard, looted from Mutanus the Devourer",
      startsInside: true,
      shareable: false,
      objectives: [
        "Talk to Sputtervalve in Ratchet (a chat option, not a turn-in)",
        "Bring the shard to Falla Sagewind in the hut on the mountain above the caves",
      ],
      turnIn: "Falla Sagewind, in a hut on top of the mountain above the Wailing Caverns",
      xp: 7150,
      notes:
        "You must be level 15 to use the shard. Sputtervalve stands between the flight master and the dock. Falla then sends you on with 'In Nightmares': Horde to Arch Druid Hamuul Runetotem in Thunder Bluff, Alliance to Mathrengyl Bearwalker in Darnassus.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "The outer cave",
      kind: "entrance",
      text:
        "Bring your Thunder Bluff and Ratchet quests. At the cave, get Ebru and Nalpak's quests from the hidden alcove above the entrance first. Then walk down through the outer cave to the portal by the pool, looking for Mad Magglish in the narrow parts near the cave mouth.",
      objectives: [
        { text: "Horde: have Serpentbloom from Apothecary Zamah (Thunder Bluff)", quest: "Serpentbloom" },
        { text: "Horde: have Leaders of the Fang from Nara Wildmane (Thunder Bluff)", quest: "Leaders of the Fang" },
        { text: "Have Trouble at the Docks from Crane Operator Bigglefuzz (Ratchet)", quest: "Trouble at the Docks" },
        { text: "Have Smart Drinks from Mebok Mizzyrix (Ratchet)", quest: "Smart Drinks" },
        { text: "Accept Deviate Eradication from Ebru in the hidden alcove", quest: "Deviate Eradication" },
        { text: "Accept Deviate Hides from Nalpak in the hidden alcove", quest: "Deviate Hides" },
        { text: "Find and kill the stealthed Mad Magglish for the 99-Year-Old Port", quest: "Trouble at the Docks" },
      ],
      warnings: ["Elites patrol the outer cave. Pull them one at a time and don't split up."],
    },
    {
      id: "s2",
      title: "Disciple of Naralex",
      kind: "travel",
      text:
        "Just inside the portal stands the Disciple of Naralex. He can't help you yet: come back to him once the four Lords of the Fang are dead. Head down into the big central cavern.",
    },
    {
      id: "s3",
      title: "Central cavern: Lady Anacondra",
      kind: "boss",
      text:
        "A stream runs along the bottom of this cavern, with ritual circles on the ledges above. Lady Anacondra spawns at one of those circles, so check the upper ledges to find her. A Druid of the Fang and a Deviate Guardian often stand close by.",
      bossIds: ["lady-anacondra"],
      objectives: [
        { text: "Kill Lady Anacondra and loot the Gem of Anacondra", quest: "Leaders of the Fang" },
        { text: "Start the Deviate kills: 7 each of Ravagers, Vipers, Shamblers and Dreadfangs", quest: "Deviate Eradication" },
        { text: "Loot Deviate Hides from beasts as you go", quest: "Deviate Hides" },
        { text: "Pick Serpentbloom whenever you see it", quest: "Serpentbloom" },
        { text: "Kill Evolving Ectoplasms for Wailing Essence", quest: "Smart Drinks" },
      ],
      warnings: [
        "Druids of the Fang put a random player to sleep, often the healer. Interrupt the cast.",
        "Deviate Dreadfangs fear players. Fight them where a fear can't send someone into another pack.",
      ],
    },
    {
      id: "s4",
      title: "Pit of Fangs: Lord Cobrahn",
      kind: "boss",
      text:
        "Take the path on the left out of the central cavern into the first wing. It winds upward to Lord Cobrahn, who has three Deviate Pythons with him. Clear any packs that wander near him before you pull.",
      bossIds: ["lord-cobrahn"],
      objectives: [{ text: "Kill Lord Cobrahn and loot the Gem of Cobrahn", quest: "Leaders of the Fang" }],
      shortcuts: [
        {
          kind: "jump",
          text: "After Cobrahn, jump down from his ledge to the bottom instead of walking back down the winding path. Then head back to the central cavern.",
          toStep: "s5",
        },
      ],
    },
    {
      id: "s5",
      title: "The stream: Kresh",
      kind: "boss",
      text:
        "From the central cavern, follow the stream toward the other, much bigger wing. Kresh, a giant turtle, swims up and down this stream. Kill him when he comes close, or let him swim past.",
      bossIds: ["kresh"],
      objectives: [{ text: "Kresh can drop a Deviate Hide", quest: "Deviate Hides", optional: true }],
    },
    {
      id: "s6",
      title: "Lord Pythas",
      kind: "boss",
      text:
        "Follow the path into the big wing. Lord Pythas stands with a Druid of the Fang and a Deviate Shambler, and all three fight together. Clear nearby patrols first so nothing joins.",
      bossIds: ["lord-pythas"],
      objectives: [{ text: "Kill Lord Pythas and loot the Gem of Pythas", quest: "Leaders of the Fang" }],
      warnings: ["Deviate Shamblers heal themselves and their friends. Interrupt Wild Regeneration."],
    },
    {
      id: "s7",
      title: "Winding Chasm: Skum",
      kind: "boss",
      text:
        "Skum, a big thunder lizard, sits in his pen in the Winding Chasm. Two Druids of the Fang guard it: pull them away and kill them one at a time first. If the rare Deviate Faerie Dragon spawned, it's just past Skum.",
      bossIds: ["skum", "deviate-faerie-dragon"],
    },
    {
      id: "s8",
      title: "Lord Serpentis",
      kind: "boss",
      text:
        "Keep following the path through the wing to Lord Serpentis, the last of the four lords. A Deviate Venomwing fights with him, and Druids of the Fang stand close by. Pull the druids away first, or they join in.",
      bossIds: ["lord-serpentis"],
      objectives: [{ text: "Kill Lord Serpentis and loot the Gem of Serpentis", quest: "Leaders of the Fang" }],
    },
    {
      id: "s9",
      title: "Verdan's waterfall",
      kind: "boss",
      text:
        "Past Serpentis, follow the path to the waterfall where Verdan the Everliving, a huge plant elemental, waits. He hits the tank very hard. Finish your Deviate kills on the way.",
      bossIds: ["verdan-the-everliving"],
      objectives: [{ text: "Finish the Deviate kills before you leave the wing", quest: "Deviate Eradication" }],
      shortcuts: [
        {
          kind: "jump",
          text: "After Verdan, jump into the pool of water behind him. It brings you back near the entrance, where the Disciple of Naralex waits.",
          toStep: "s10",
        },
      ],
    },
    {
      id: "s10",
      title: "Escort the Disciple",
      kind: "event",
      text:
        "Talk to the Disciple of Naralex near the entrance. With all four lords dead, he offers to wake Naralex. Follow him and keep him alive on the walk to the central cavern, where Naralex sleeps.",
      objectives: [{ text: "Talk to the Disciple of Naralex to start the escort" }],
      warnings: ["If the Disciple dies, the event fails. Kill anything that attacks him first."],
    },
    {
      id: "s11",
      title: "Naralex's awakening: Mutanus",
      kind: "boss",
      text:
        "The Disciple stops at Naralex and starts his ritual. Waves of oozes and snakes attack him, so kill them fast. Then Mutanus climbs out of the nearby water. Tank him away from the Disciple.",
      bossIds: ["mutanus-the-devourer"],
      objectives: [
        { text: "Kill Mutanus the Devourer and loot the Glowing Shard", quest: "The Glowing Shard" },
        { text: "Right-click the Glowing Shard to start its quest", quest: "The Glowing Shard" },
      ],
    },
    {
      id: "s12",
      title: "Walk out and turn in",
      kind: "exit",
      text:
        "Walk back out of the caves. Hand in Ebru's and Nalpak's quests in the alcove above the cave mouth. In Ratchet, talk to Sputtervalve and turn in Bigglefuzz's and Mebok's quests, then visit Falla Sagewind on the mountain above the caves. Horde, finish up in Thunder Bluff.",
      objectives: [
        { text: "Turn in Deviate Eradication to Ebru", quest: "Deviate Eradication" },
        { text: "Turn in Deviate Hides to Nalpak", quest: "Deviate Hides" },
        { text: "Turn in Trouble at the Docks in Ratchet", quest: "Trouble at the Docks" },
        { text: "Turn in Smart Drinks in Ratchet", quest: "Smart Drinks" },
        { text: "Talk to Sputtervalve in Ratchet, then bring the shard to Falla Sagewind", quest: "The Glowing Shard" },
        { text: "Horde: turn in Leaders of the Fang to Nara Wildmane", quest: "Leaders of the Fang" },
        { text: "Horde: turn in Serpentbloom to Apothecary Zamah", quest: "Serpentbloom" },
      ],
    },
  ],

  bosses: [
    {
      id: "lady-anacondra",
      name: "Lady Anacondra",
      npcId: 3671,
      level: "20 Elite",
      creatureType: "Humanoid",
      kind: "boss",
      location: "One of the ritual circles on the upper ledges of the central cavern (she can spawn at any of them)",
      summary: "A Druid of the Fang leader who sleeps players, heals herself and hurts anyone who hits her in melee.",
      abilities: [
        {
          name: "Sleep",
          description: "Puts one party member to sleep. She can't use it on the tank.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Healing Touch",
          description: "A big heal on herself or an ally.",
          danger: "medium",
          counter: "Interrupt it, or the fight drags on.",
        },
        {
          name: "Lightning Bolt",
          description: "A nature bolt.",
          danger: "low",
          counter: "Interrupt it if you have a spare interrupt.",
        },
        {
          name: "Thorns Aura",
          description: "Melee attackers take nature damage when they hit her. It can't be purged.",
          danger: "low",
          counter: "Healers, keep an eye on the melee.",
        },
      ],
      strategy: [
        "Look along the upper ledges to find which circle she's at.",
        "If the nearby Druid of the Fang and Deviate Guardian stand apart from her, pull them first.",
        "Spend your interrupts on Sleep and Healing Touch.",
      ],
    },
    {
      id: "lord-cobrahn",
      name: "Lord Cobrahn",
      npcId: 3669,
      level: "20 Elite",
      creatureType: "Humanoid",
      kind: "boss",
      location: "Top of the winding path in the Pit of Fangs, the left-hand wing",
      summary: "A druid lord with three snake pets. He can sleep your healer and turns into a snake at half health.",
      abilities: [
        {
          name: "Druid's Slumber",
          description: "Sleeps a random player for 8 seconds. It can and will hit the healer.",
          danger: "high",
          counter: "Interrupt this before anything else.",
        },
        {
          name: "Healing Touch",
          description: "A big self-heal.",
          danger: "medium",
          counter: "Interrupt it when Slumber isn't being cast.",
        },
        {
          name: "Lightning Bolt",
          description: "A nature bolt.",
          danger: "low",
        },
        {
          name: "Cobrahn Serpent Form",
          description: "At 50% health he becomes a giant snake and starts casting Poison.",
          danger: "medium",
          counter: "Cure the poison if you can and burn him down.",
        },
      ],
      adds: "Three Deviate Pythons. They aren't elite and die quickly.",
      strategy: [
        "Clear any packs that wander close to his ledge.",
        "Kill the three Deviate Pythons first.",
        "Interrupt Druid's Slumber first, Healing Touch second.",
        "After he turns into a snake, cure Poison and finish him.",
      ],
      roles: {
        healer: "Keep heals over time on the tank, so they survive if you get slept.",
        tank: "If the healer falls asleep, use a defensive cooldown until they wake up.",
      },
    },
    {
      id: "kresh",
      name: "Kresh",
      level: "20 Elite",
      creatureType: "Beast (turtle)",
      kind: "optional",
      location: "Swims up and down the stream in the central cavern",
      summary: "A giant turtle with very high armor and a hard bite. A simple fight, but physical damage barely scratches him.",
      abilities: [
        {
          name: "Bite",
          description: "A powerful bite on the tank.",
          danger: "medium",
          counter: "Tanks, use a defensive cooldown if the healer falls behind.",
        },
      ],
      strategy: [
        "Wait for him to swim close, then pull, so you don't chase him down the stream.",
        "The tank faces him away from the group.",
        "Casters do most of the damage, since his armor soaks up physical hits.",
      ],
    },
    {
      id: "lord-pythas",
      name: "Lord Pythas",
      npcId: 3670,
      level: "21 Elite",
      creatureType: "Humanoid",
      kind: "boss",
      location: "In the big wing, with a Druid of the Fang and a Deviate Shambler",
      summary: "Another druid lord, with two adds that heal. He also slows everyone near him with Thunderclap.",
      abilities: [
        {
          name: "Druid's Slumber",
          description: "Sleeps a random player.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Healing Touch",
          description: "A big heal on himself or an ally.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Lightning Bolt",
          description: "A nature bolt.",
          danger: "low",
        },
        {
          name: "Thunderclap",
          description: "Damages everyone around him and slows their movement and attack speed.",
          danger: "medium",
          counter: "Ranged players stay out of melee range.",
        },
      ],
      adds: "A Druid of the Fang and a Deviate Shambler, which both come with him.",
      strategy: [
        "Clear nearby patrols first.",
        "Kill the Druid of the Fang and the Deviate Shambler first. Stun them so they can't heal.",
        "Interrupt Pythas's Slumber and Healing Touch, then kill him.",
      ],
      roles: {
        tank: "Grab all three at once so the DPS can kill the adds one by one.",
        healer: "The tank takes hits from three enemies at the start. Focus on them.",
      },
    },
    {
      id: "skum",
      name: "Skum",
      level: "21 Elite",
      creatureType: "Beast (thunder lizard)",
      kind: "boss",
      location: "His pen in the Winding Chasm, guarded by two Druids of the Fang",
      summary: "A thunder lizard whose lightning jumps between players who stand close together.",
      abilities: [
        {
          name: "Chained Bolt",
          description: "Lightning that jumps from player to player. It does moderate damage.",
          danger: "medium",
          counter: "Spread out and interrupt it when you can.",
        },
        {
          name: "Nature immunity",
          description: "Skum takes no Nature damage.",
          danger: "low",
          counter: "Nature casters, use other spells on him.",
        },
      ],
      strategy: [
        "Pull the two Druids of the Fang at his pen one at a time first.",
        "The tank faces Skum away from the group.",
        "Everyone else spreads out so Chained Bolt can't jump.",
      ],
    },
    {
      id: "deviate-faerie-dragon",
      name: "Deviate Faerie Dragon",
      level: "20 Elite",
      creatureType: "Dragonkin",
      kind: "rare",
      location: "Just past Skum, when it spawns",
      summary: "A rare dragon that is harmless by itself. The Druids of the Fang near it are the real threat.",
      abilities: [],
      adds: "A couple of Druids of the Fang.",
      strategy: [
        "Kill the Druids of the Fang first, interrupting their Slumber.",
        "Then tank and kill the dragon. DPS just mind your threat.",
      ],
    },
    {
      id: "lord-serpentis",
      name: "Lord Serpentis",
      npcId: 3673,
      level: "21 Elite",
      creatureType: "Humanoid",
      kind: "boss",
      location: "Further along the big wing, after Skum",
      summary: "The last of the four druid lords, with the same sleep and heal tricks as the others.",
      abilities: [
        {
          name: "Druid's Slumber",
          description: "Sleeps a random player.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Healing Touch",
          description: "A big self-heal.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Lightning Bolt",
          description: "A nature bolt.",
          danger: "low",
        },
      ],
      adds: "A Deviate Venomwing fights with him. Druids of the Fang stand close by and join if you get near them.",
      strategy: [
        "Pull the nearby Druids of the Fang away and kill them first.",
        "Interrupt Slumber and Healing Touch.",
        "Kill him and loot his gem.",
      ],
    },
    {
      id: "verdan-the-everliving",
      name: "Verdan the Everliving",
      level: "21 Elite",
      creatureType: "Elemental",
      kind: "boss",
      location: "By the waterfall past Lord Serpentis",
      summary: "A huge plant elemental that hits very hard and roots everyone near him.",
      abilities: [
        {
          name: "Grasping Vines",
          description:
            "Damages everyone within 10 yards, stuns them for 2 seconds and roots them for 10 seconds. It can't be interrupted.",
          danger: "high",
          counter: "Ranged and healers stand more than 10 yards away.",
        },
      ],
      strategy: [
        "Ranged and the healer stand more than 10 yards from him.",
        "Healers, keep shields and heals over time on the tank before the vines land.",
        "Burn him fast. He hits the tank very hard.",
      ],
      roles: {
        healer: "Heal non-stop. The tank can't defend themselves while stunned.",
      },
    },
    {
      id: "mutanus-the-devourer",
      name: "Mutanus the Devourer",
      level: "22 Elite",
      creatureType: "Humanoid",
      kind: "final",
      location: "Climbs out of the water near Naralex in the central cavern",
      summary: "The nightmare beast that comes for the Disciple at the end of the ritual. He stuns, fears and sleeps players.",
      trigger:
        "Kill the four Lords of the Fang, talk to the Disciple of Naralex at the entrance, escort him to Naralex and survive the waves of adds.",
      abilities: [
        {
          name: "Thundercrack",
          description: "Hits everyone near him and stuns them for 2 seconds.",
          danger: "medium",
          counter: "Melee, expect it. Healers, top people up after each one.",
        },
        {
          name: "Terrify",
          description: "Fears someone other than the tank for 4 seconds.",
          danger: "medium",
          counter: "Clear the area first, so a fear can't run anyone into new enemies.",
        },
        {
          name: "Naralex's Nightmare",
          description: "Sleeps or mind-controls a player.",
          danger: "high",
          counter: "Interrupt it.",
        },
      ],
      adds: "Before he appears, waves of adds attack the Disciple: 7 oozes and 3 snakes in total.",
      strategy: [
        "Clear the dungeon before you start the escort.",
        "Stay with the Disciple and kill each wave of adds quickly.",
        "When Mutanus comes out of the water, tank him away from the Disciple.",
        "Interrupt Naralex's Nightmare. Loot the Glowing Shard when he dies.",
      ],
      roles: {
        tank: "Keep him away from the Disciple and use a defensive cooldown after Thundercrack.",
        healer: "Stand at max range and heal the melee after each Thundercrack.",
      },
    },
  ],

  dangers: [
    {
      name: "Druid of the Fang",
      where: "All over the dungeon, and with most bosses",
      threat:
        "Casts Lightning Bolt, heals with Healing Touch and puts random players to sleep with Druid's Slumber, often the healer. Near death it turns into a snake that hits hard.",
      counter: "Interrupt Slumber first and Healing Touch second. Burst them down so the snake form doesn't last long.",
    },
    {
      name: "Deviate Dreadfang",
      npcId: 5056,
      where: "Throughout the caves",
      threat: "Fears players with Terrify, bites hard and breathes lightning.",
      counter: "Fight it in a cleared area so fears don't drag in more packs. A Tremor Totem helps.",
    },
    {
      name: "Deviate Viper",
      npcId: 5755,
      where: "Throughout the caves",
      threat: "Spits Localized Toxin, a poison, on its main target.",
      counter: "Cleanse or cure the poison.",
    },
    {
      name: "Deviate Shambler",
      npcId: 5761,
      where: "Throughout the caves, and with Lord Pythas",
      threat: "Heals itself and its friends with Wild Regeneration.",
      counter: "Interrupt the heal.",
    },
  ],

  loot: [
    { itemId: 273084, name: "Cloak of Hermitic Bliss", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "kresh" } },
    { itemId: 13245, name: "Kresh's Back", slot: "Off Hand", type: "Shield", source: { kind: "boss", bossId: "kresh" } },
    { itemId: 6447, name: "Worn Turtle Shell Shield", slot: "Off Hand", type: "Shield", source: { kind: "boss", bossId: "kresh" } },
    { itemId: 10412, name: "Belt of the Fang", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "lady-anacondra" } },
    {
      itemId: 273098,
      name: "Blueprint: Field Guide",
      slot: "Recipe",
      type: "Skinning",
      source: { kind: "boss", bossId: "lady-anacondra" },
      note: "A camping blueprint.",
    },
    { itemId: 5404, name: "Serpent's Shoulders", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "lady-anacondra" } },
    { itemId: 273088, name: "Snake Eye Kaleidoscope", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "lady-anacondra" } },
    { itemId: 6446, name: "Snakeskin Bag", slot: "Bag", type: "Bag", source: { kind: "boss", bossId: "lady-anacondra" }, note: "A 10-slot bag." },
    { itemId: 6460, name: "Cobrahn's Grasp", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "lord-cobrahn" } },
    { itemId: 10410, name: "Leggings of the Fang", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "lord-cobrahn" } },
    { itemId: 6465, name: "Robe of the Moccasin", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "lord-cobrahn" } },
    { itemId: 6473, name: "Armor of the Fang", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "lord-pythas" } },
    { itemId: 273089, name: "Slither Cord", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "lord-pythas" } },
    { itemId: 6472, name: "Stinging Viper", slot: "One-Hand", type: "Mace", source: { kind: "boss", bossId: "lord-pythas" } },
    { itemId: 6449, name: "Glowing Lizardscale Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "skum" } },
    { itemId: 273137, name: "Skum's Bucket", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "skum" } },
    { itemId: 6448, name: "Tail Spike", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "skum" } },
    { itemId: 6632, name: "Feyscale Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "deviate-faerie-dragon" } },
    { itemId: 5243, name: "Firebelcher", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "deviate-faerie-dragon" } },
    {
      itemId: 273087,
      name: "Blueprint: Journeyman Campfire",
      slot: "Recipe",
      type: "Cooking",
      source: { kind: "boss", bossId: "lord-serpentis" },
      note: "A camping blueprint.",
    },
    { itemId: 10411, name: "Footpads of the Fang", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "lord-serpentis" } },
    { itemId: 6459, name: "Savage Trodders", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "lord-serpentis" } },
    { itemId: 5970, name: "Serpent Gloves", slot: "Hands", type: "Cloth", source: { kind: "boss", bossId: "lord-serpentis" } },
    { itemId: 6469, name: "Venomstrike", slot: "Ranged", type: "Bow", source: { kind: "boss", bossId: "lord-serpentis" } },
    { itemId: 6631, name: "Living Root", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "verdan-the-everliving" } },
    { itemId: 6630, name: "Seedcloud Buckler", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "verdan-the-everliving" } },
    { itemId: 6629, name: "Sporid Cape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "verdan-the-everliving" } },
    { itemId: 6463, name: "Deep Fathom Ring", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "mutanus-the-devourer" } },
    { itemId: 6627, name: "Mutant Scale Breastplate", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "mutanus-the-devourer" } },
    { itemId: 6461, name: "Slime-encrusted Pads", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "mutanus-the-devourer" } },
    { itemId: 10413, name: "Gloves of the Fang", slot: "Hands", type: "Leather", source: { kind: "trash", label: "Druid of the Fang" } },
  ],

  tips: [
    {
      role: "all",
      text: "Horde: start the Leaders of the Fang chain early. It's six quests long and sends you between Thunder Bluff and the Crossroads.",
    },
    { role: "all", text: "Leave the escort for last. Clear the dungeon, then go back to the Disciple, so nothing interrupts the walk." },
    {
      role: "all",
      text: "During the escort, a couple of packs ambush you on the way. Stay close to the Disciple and kill them fast.",
      fromClassic: true,
    },
    { role: "healer", text: "Druids of the Fang love to sleep the healer. Keep a heal over time on the tank before every druid pull." },
    { role: "dps", text: "Casters shine on Kresh's high armor. Nature casters, switch spells on Skum, who is immune to Nature." },
    {
      role: "all",
      text: "Druids: the Embrace of the Viper set drops here. In Forever its set bonus can turn your Cat Form into a serpent.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Wailing Caverns guide", url: "https://www.warcrafttavern.com/forever/guides/wailing-caverns/" },
    { label: "Warcraft Tavern: Wailing Caverns quests", url: "https://www.warcrafttavern.com/forever/guides/wailing-caverns-quests/" },
    { label: "Method: Wailing Caverns guide", url: "https://www.method.gg/wow-forever/dungeons/wailing-caverns" },
    { label: "warcraft.wiki.gg: Leaders of the Fang", url: "https://warcraft.wiki.gg/wiki/Leaders_of_the_Fang" },
    { label: "warcraft.wiki.gg: Bragok (Ratchet flight master)", url: "https://warcraft.wiki.gg/wiki/Bragok" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
