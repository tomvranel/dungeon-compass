import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "maraudon",
  name: "Maraudon",
  abbr: "Mara",
  isNew: false,
  levels: { min: 46, max: 55, bosses: "47-50+" },
  zone: "Desolace",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Crystal caves, toxic waterfalls and a huge underground lake",
  estMinutes: [120, 180],
  newPlayerDifficulty: 4,
  questFaction: "both",
  summary:
    "A huge cave system under Desolace that holds the grave of Zaetar, guarded by Princess Theradras and her corrupted elementals. You clear two side wings and Poison Falls before reaching the great lake cavern of Earth Song Falls. The Scepter of Celebras lets later runs skip straight there.",
  atAGlance: [
    "The outer caves split three ways: orange crystals on the right lead to the orange portal, purple on the left to the purple portal, and the middle path to the Scepter of Celebras teleport.",
    "On your first run, do both side wings. Noxxion (orange) drops the Celebrian Rod and Lord Vyletongue (purple) the Celebrian Diamond, and together they lead to the Scepter of Celebras.",
    "With the Scepter, later runs teleport straight into Earth Song Falls and skip everything before it.",
    "Fill your Coated Cerulean Vial at a pool with orange crystals before you go in. Cavindra's blue pool doesn't work.",
    "Bring fear protection for Princess Theradras (Fear Ward, Tremor Totem or Berserker Rage), and water breathing for Rotgrip.",
    "It's enormous. A full clear takes a couple of hours, so set aside the time.",
  ],
  legacy: { challenge: "Master Spelunker", requirement: "Kill Princess Theradras." },
  tags: ["key", "shortcut", "jump", "swim", "optional-bosses", "rare-spawn", "long", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "Desolace",
      subzone: "Valley of Spears",
      coords: [38, 58],
      description:
        "Look for a big stone door on the west side of the Valley of Spears. It opens into the outer caves, a maze of tunnels. Follow the path down to a fork by two statues, where the routes to the three portals split.",
    },
    flightPaths: { alliance: "Nijel's Point, Desolace", horde: "Shadowprey Village, Desolace" },
    routes: [
      {
        faction: "alliance",
        from: "Nijel's Point",
        steps: [
          "Fly to Nijel's Point in the north of Desolace.",
          "Ride south down the road through the middle of the zone.",
          "Turn west into the Valley of Spears and find the stone door on the valley's west side (38, 58).",
        ],
      },
      {
        faction: "horde",
        from: "Shadowprey Village",
        steps: [
          "Fly to Shadowprey Village on the south-west coast of Desolace.",
          "Ride north-east into the Valley of Spears.",
          "Find the stone door on the valley's west side (38, 58).",
        ],
      },
    ],
    warnings: [
      "The outer caves are full of level 40+ elites, and you have to get past them to reach any portal.",
      "On the purple path, stay on the upper level. Dropping down takes you away from the portal and into more elites.",
    ],
  },

  requirements: [
    {
      kind: "key",
      name: "Scepter of Celebras",
      itemId: 17191,
      mandatory: false,
      unlocks:
        "A teleport from the outer caves straight into Earth Song Falls, skipping both side wings and Poison Falls.",
      howToGet:
        "Do 'Legends of Maraudon': loot the Celebrian Rod from Noxxion and the Celebrian Diamond from Lord Vyletongue, then kill Celebras the Cursed. Celebras the Redeemed then gives you 'The Scepter of Celebras', and the scepter is the reward.",
    },
    {
      kind: "item",
      name: "Filled Cerulean Vial",
      itemId: 17696,
      mandatory: false,
      unlocks: "Healing the Vylestem Vines inside for 'Vyletongue Corruption'.",
      howToGet:
        "Fill the Coated Cerulean Vial from the quest at a pool with orange crystals along the orange (right-hand) path, before you enter.",
    },
  ],

  mechanics: [
    {
      kind: "other",
      title: "Three paths, three ways in",
      description:
        "At the fork in the outer caves, the right-hand path (orange crystals) leads to the orange portal and the left-hand path (purple crystals) to the purple portal. The middle path between the statues leads past the Spirit of Kolk to the room where the Scepter of Celebras works.",
      stepId: "s2",
    },
    {
      kind: "unlock",
      title: "Scepter of Celebras teleport",
      description:
        "Take the middle path at the fork and follow it to the Spirit of Kolk. Right behind him is a small room with four braziers. Use the scepter there to teleport to Earth Song Falls. It only works in that room.",
      stepId: "s2",
      optional: true,
    },
    {
      kind: "item",
      title: "Healing the Vylestem Vines",
      description:
        "Vylestem Vines are small flowers on the orange side. Use the filled vial next to one and a Noxxious Scion (level 46) appears. Kill it to heal the plant, eight times in all. The Scions are immune to Nature damage.",
      stepId: "s3",
      optional: true,
    },
    {
      kind: "event",
      title: "Celebras the Redeemed's ritual",
      description:
        "When Celebras the Cursed dies, his redeemed spirit appears. If you have the Celebrian Rod and Diamond, hand in 'Legends of Maraudon', then follow him and wait while he performs his ritual. That finishes 'The Scepter of Celebras' and gives you the scepter.",
      stepId: "s9",
      optional: true,
    },
    {
      kind: "environment",
      title: "Underwater fight with Rotgrip",
      description:
        "Rotgrip lives in the water under the Princess's platform. Pull him to the surface if you can, or have a warlock or shaman cast Unending Breath or Water Breathing so nobody runs out of air.",
      stepId: "s14",
      optional: true,
    },
  ],

  quests: [
    {
      id: 7070,
      name: "Shadowshard Fragments",
      faction: "alliance",
      minLevel: 38,
      giver: "Archmage Tervosh, Theramore, Dustwallow Marsh",
      giverNpcId: 4967,
      shareable: true,
      objectives: ["Collect 10 Shadowshard Fragments from Shadowshard Rumblers and Smashers outside the portals"],
      turnIn: "Archmage Tervosh",
    },
    {
      id: 7065,
      name: "Corruption of Earth and Seed",
      faction: "alliance",
      minLevel: 45,
      giver: "Keeper Marandis, Nijel's Point, Desolace",
      giverNpcId: 13698,
      shareable: true,
      objectives: ["Kill Princess Theradras"],
      turnIn: "Keeper Marandis",
    },
    {
      id: 7041,
      name: "Vyletongue Corruption",
      faction: "alliance",
      minLevel: 41,
      giver: "Talendria, Nijel's Point, Desolace",
      giverNpcId: 11715,
      shareable: false,
      objectives: [
        "Fill the Coated Cerulean Vial at a pool with orange crystals, outside the orange portal",
        "Use the Filled Cerulean Vial at 8 Vylestem Vines on the orange side and kill the Noxxious Scions that appear",
      ],
      turnIn: "Talendria",
      notes: "Cavindra's blue pool doesn't count. The Scions are immune to Nature damage.",
    },
    {
      id: 96776,
      name: "An'she's Radiance",
      faction: "horde",
      minLevel: 43,
      giver: "Olana Brighthoof, Skywatcher Plateau, Mulgore",
      giverNpcId: 268557,
      shareable: true,
      objectives: ["Take An'she's Radiance from the Shard of Pure Light behind Landslide"],
      turnIn: "Olana Brighthoof",
      notes: "A new quest in WoW: Forever.",
    },
    {
      id: 7068,
      name: "Shadowshard Fragments",
      faction: "horde",
      minLevel: 38,
      giver: "Uthel'nay, Valley of Spirits, Orgrimmar",
      giverNpcId: 7311,
      shareable: true,
      objectives: ["Collect 10 Shadowshard Fragments from Shadowshard Rumblers and Smashers outside the portals"],
      turnIn: "Uthel'nay",
    },
    {
      id: 7029,
      name: "Vyletongue Corruption",
      faction: "horde",
      minLevel: 41,
      giver: "Vark Battlescar, Shadowprey Village, Desolace",
      giverNpcId: 11823,
      shareable: false,
      objectives: [
        "Fill the Coated Cerulean Vial at a pool with orange crystals, outside the orange portal",
        "Use the Filled Cerulean Vial at 8 Vylestem Vines on the orange side and kill the Noxxious Scions that appear",
      ],
      turnIn: "Vark Battlescar",
      notes: "The Scions are immune to Nature damage.",
    },
    {
      id: 7064,
      name: "Corruption of Earth and Seed",
      faction: "horde",
      minLevel: 45,
      giver: "Selendra, Shadowprey Village, Desolace",
      giverNpcId: 13699,
      shareable: true,
      objectives: ["Kill Princess Theradras"],
      turnIn: "Selendra",
    },
    {
      id: 7028,
      name: "Twisted Evils",
      faction: "both",
      minLevel: 41,
      giver: "Willow, Kormek's Hut near Thunderaxe Fortress, Desolace",
      giverNpcId: 13656,
      shareable: true,
      objectives: ["Collect 25 Theradric Crystal Carvings from enemies in Maraudon"],
      turnIn: "Willow",
      notes: "The Nameless Prophet in the outer caves always drops one and respawns right away, so you can top up there.",
    },
    {
      id: 7044,
      name: "Legends of Maraudon",
      faction: "both",
      minLevel: 41,
      giver: "Cavindra, in the outer caves before the portals",
      giverNpcId: 13697,
      shareable: true,
      objectives: [
        "Loot the Celebrian Rod from Noxxion",
        "Loot the Celebrian Diamond from Lord Vyletongue",
        "Kill Celebras the Cursed and talk to Celebras the Redeemed",
      ],
      turnIn: "Celebras the Redeemed, who appears after Celebras the Cursed dies",
    },
    {
      id: 7046,
      name: "The Scepter of Celebras",
      faction: "both",
      minLevel: 41,
      giver: "Celebras the Redeemed, after you defeat Celebras the Cursed",
      giverNpcId: 13716,
      startsInside: true,
      shareable: false,
      prerequisite: "Finish 'Legends of Maraudon'.",
      objectives: ["Follow Celebras the Redeemed and wait for him to finish his ritual"],
      turnIn: "Celebras the Redeemed",
      rewards: [{ itemId: 17191, name: "Scepter of Celebras" }],
    },
    {
      id: 7067,
      name: "The Pariah's Instructions",
      faction: "both",
      minLevel: 39,
      giver: "Centaur Pariah, who walks the road south of Mannoroc Coven, Desolace",
      giverNpcId: 13717,
      shareable: false,
      objectives: [
        "Kill The Nameless Prophet and take the Amulet of Spirits",
        "Use the amulet on the five Khans to fight them, and loot their gems",
        "Combine the five gems into the Amulet of Union",
      ],
      turnIn: "Centaur Pariah",
      notes: "The Khans are Kolk (first gem), Gelk (second), Magra (third), Maraudos (fourth) and Veng (fifth).",
    },
    {
      id: 93404,
      name: "Rot and Regret",
      faction: "both",
      minLevel: 35,
      giver: "Woodwyrd, in the eastern part of Shen'dralas",
      giverNpcId: 254674,
      shareable: true,
      prerequisite: "Finish 'Word of the Woods' for Mithera in Shen'dralas first.",
      objectives: [
        "Fill Woodwyrd's vial at a geyser near Rotgrip to get the Vial of Earth Song Water",
        "Take it back and use it to put out Woodwyrd's burning body, the big Ancient next to him",
      ],
      turnIn: "Woodwyrd",
      notes: "A new quest in WoW: Forever.",
    },
    {
      id: 7066,
      name: "Seed of Life",
      faction: "both",
      minLevel: 39,
      giver: "Zaetar's Spirit, who appears after Princess Theradras dies",
      giverNpcId: 12238,
      startsInside: true,
      shareable: false,
      objectives: ["Deliver the Seed of Life to Keeper Remulos in Moonglade"],
      turnIn: "Keeper Remulos, Shrine of Remulos, Moonglade",
      notes:
        "Moonglade is hard to reach at this level unless you're a druid. It's easiest once you've built some Timbermaw Hold reputation in Felwood.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Valley of Spears",
      kind: "entrance",
      text:
        "Ride to the Valley of Spears in Desolace and go through the big stone door on the west side of the valley (38, 58). Pick up your quests on the way. Most come from Nijel's Point or Shadowprey Village, and Cavindra is waiting in the caves ahead.",
    },
    {
      id: "s2",
      title: "Outer caves and the fork",
      kind: "travel",
      text:
        "Follow the tunnels down past elite elementals until the path splits by two statues. Right, with orange crystals, leads to the orange portal. Left, with purple crystals, leads to the purple portal. The middle path leads to the Scepter teleport room. On a first run, go right.",
      objectives: [
        { text: "Accept Legends of Maraudon from Cavindra", quest: "Legends of Maraudon" },
        { text: "Collect 10 Shadowshard Fragments from Shadowshard Rumblers and Smashers", quest: "Shadowshard Fragments" },
        {
          text: "Fill your Coated Cerulean Vial at a pool with orange crystals on the right-hand path (not Cavindra's blue pool)",
          quest: "Vyletongue Corruption",
        },
        { text: "Kill The Nameless Prophet for the Amulet of Spirits", quest: "The Pariah's Instructions" },
        {
          text: "Loot a Theradric Crystal Carving from The Nameless Prophet. He always drops one and respawns at once",
          quest: "Twisted Evils",
        },
        {
          text: "Use the Amulet of Spirits on each Khan you find (Kolk, Gelk, Magra, Maraudos, Veng) and loot their gems",
          quest: "The Pariah's Instructions",
          optional: true,
        },
      ],
      shortcuts: [
        {
          kind: "path",
          text: "Have the Scepter of Celebras? Take the middle path between the statues, go past the Spirit of Kolk, and use the scepter in the small room with four braziers behind him. It teleports you into Earth Song Falls.",
          toStep: "s10",
        },
      ],
      warnings: ["The outer caves are full of level 40+ elites. Pull with care, even before the portals."],
    },
    {
      id: "s3",
      title: "Orange side: Noxxion",
      kind: "boss",
      text:
        "Take the right-hand path with the orange crystals to the orange portal. Noxxion is the first boss inside. He sits in the water, so pull him out onto dry land. Along the way, use your filled vial at the Vylestem Vines (small flowers) and kill the Noxxious Scions that pop out.",
      bossIds: ["noxxion"],
      objectives: [
        { text: "Loot the Celebrian Rod from Noxxion", quest: "Legends of Maraudon" },
        { text: "Use the filled vial at 8 Vylestem Vines and kill the Noxxious Scions", quest: "Vyletongue Corruption" },
        { text: "Loot Theradric Crystal Carvings from enemies as you go (25 in total)", quest: "Twisted Evils" },
      ],
      warnings: ["Noxxious Scions are immune to Nature damage. Druids and shamans, use other spells."],
    },
    {
      id: "s4",
      title: "Orange side: Razorlash",
      kind: "boss",
      text:
        "Keep following the orange tunnels past Noxxion to Razorlash, the second boss of this side. When he's dead, head back out through the orange portal.",
      bossIds: ["razorlash"],
    },
    {
      id: "s5",
      title: "Purple path",
      kind: "travel",
      text:
        "Back at the fork in the outer caves, take the left-hand path with the purple crystals. Stay on the upper level the whole way: don't jump down and don't take any ramp that goes down. The upper path ends at the purple portal.",
      warnings: ["Dropping off the upper level here takes you away from the portal and into more elites."],
    },
    {
      id: "s6",
      title: "Purple side: Lord Vyletongue",
      kind: "boss",
      text: "Fight through the purple side to Lord Vyletongue, a demon who guards it with two elite helpers.",
      bossIds: ["lord-vyletongue"],
      objectives: [{ text: "Loot the Celebrian Diamond from Lord Vyletongue", quest: "Legends of Maraudon" }],
    },
    {
      id: "s7",
      title: "Top of Poison Falls",
      kind: "trash",
      text:
        "Past Vyletongue, the tunnels come out at the top of Poison Falls, which you can reach from either side. The rare Meshlok the Harvester sometimes walks a small loop up here. He looks a lot like the mobs around him, so check names before you pull.",
      bossIds: ["meshlok-the-harvester"],
      shortcuts: [
        {
          kind: "jump",
          text: "Don't hunt for a way around. Classic groups simply jump down from here and carry on to Celebras.",
          toStep: "s8",
          fromClassic: true,
        },
      ],
    },
    {
      id: "s8",
      title: "Celebras the Cursed",
      kind: "boss",
      text:
        "Below the falls waits Celebras the Cursed, the last boss of the front half. Put all your damage on him: killing his adds only makes him summon new ones.",
      bossIds: ["celebras-the-cursed"],
      objectives: [{ text: "Kill Celebras the Cursed", quest: "Legends of Maraudon" }],
    },
    {
      id: "s9",
      title: "Celebras the Redeemed",
      kind: "event",
      text:
        "His redeemed spirit appears after the fight. Hand in Legends of Maraudon if you have the Rod and the Diamond, then take The Scepter of Celebras. Follow him and wait while he performs his ritual. The scepter is your reward.",
      objectives: [
        { text: "Talk to Celebras the Redeemed and hand in Legends of Maraudon", quest: "Legends of Maraudon" },
        { text: "Follow Celebras the Redeemed and wait for the ritual to finish", quest: "The Scepter of Celebras" },
      ],
    },
    {
      id: "s10",
      title: "Earth Song Falls",
      kind: "travel",
      text:
        "Carry on past Celebras into Earth Song Falls, a huge cavern around a lake. Groups using the Scepter arrive here directly. Big earth elementals and behemoths roam the paths, so clear a safe spot before each pull.",
      shortcuts: [
        {
          kind: "jump",
          text: "Past Celebras, jump down the waterfalls into Earth Song Falls. Classic guides use this as the way in, and you land in the lake below.",
          fromClassic: true,
        },
      ],
    },
    {
      id: "s11",
      title: "Landslide",
      kind: "boss",
      text:
        "Where the path splits, turn right and climb the spiral ramp to Landslide (left leads toward the Princess). Horde: An'she's Radiance waits behind him, in the Shard of Pure Light.",
      bossIds: ["landslide"],
      objectives: [{ text: "Take An'she's Radiance from the Shard of Pure Light behind Landslide", quest: "An'she's Radiance" }],
    },
    {
      id: "s12",
      title: "Tinkerer Gizlock",
      kind: "boss",
      optional: true,
      text:
        "Tinkerer Gizlock has a chamber at the bottom of Landslide's ramp, before the Princess. If you skip him now, you can still reach him from the lake later: swim to the side of the pool opposite the Princess and follow the ramp up onto the ledge into his chamber.",
      bossIds: ["tinkerer-gizlock"],
    },
    {
      id: "s13",
      title: "Princess Theradras",
      kind: "boss",
      text:
        "Go back to the split and take the left-hand way to the Princess's platform. Tank her at the back of the platform so everyone has room to spread out. When she dies, Zaetar's Spirit appears and offers Seed of Life.",
      bossIds: ["princess-theradras"],
      objectives: [
        { text: "Kill Princess Theradras", quest: "Corruption of Earth and Seed" },
        { text: "Accept Seed of Life from Zaetar's Spirit", quest: "Seed of Life" },
      ],
      warnings: ["Dust Field pushes you back. Keep your back away from the platform's edge, or you can be knocked off."],
    },
    {
      id: "s14",
      title: "Rotgrip",
      kind: "boss",
      optional: true,
      text:
        "Rotgrip, an albino crocolisk, lives in the water under the Princess's platform, along with several hydras. Get down into the lake, clear the hydras first, then pull Rotgrip up toward the surface. Fill Woodwyrd's vial at the geyser near his spot.",
      bossIds: ["rotgrip"],
      objectives: [{ text: "Fill Woodwyrd's vial at a geyser near Rotgrip", quest: "Rot and Regret" }],
      shortcuts: [
        {
          kind: "jump",
          text: "From the Princess's platform, jump straight down into the water instead of walking around.",
          fromClassic: true,
        },
        {
          kind: "swim",
          text: "Skipped Gizlock? From here, swim to the far side of the pool, away from the Princess, and walk up the ramp to his chamber.",
        },
      ],
    },
    {
      id: "s15",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Hearth out. Most turn-ins are at Nijel's Point or Shadowprey Village. Seed of Life goes to Moonglade and can wait until you have an easy way there.",
      objectives: [
        {
          text: "Turn in Corruption of Earth and Seed (Keeper Marandis at Nijel's Point, or Selendra at Shadowprey Village)",
          quest: "Corruption of Earth and Seed",
        },
        {
          text: "Turn in Vyletongue Corruption (Talendria at Nijel's Point, or Vark Battlescar at Shadowprey Village)",
          quest: "Vyletongue Corruption",
        },
        {
          text: "Turn in Shadowshard Fragments (Archmage Tervosh in Theramore, or Uthel'nay in Orgrimmar)",
          quest: "Shadowshard Fragments",
        },
        { text: "Turn in Twisted Evils to Willow at Kormek's Hut", quest: "Twisted Evils" },
        {
          text: "Combine the gems into the Amulet of Union and turn in to the Centaur Pariah",
          quest: "The Pariah's Instructions",
        },
        { text: "Turn in An'she's Radiance to Olana Brighthoof (Mulgore)", quest: "An'she's Radiance" },
        { text: "Put out Woodwyrd's burning body and turn in Rot and Regret (Shen'dralas)", quest: "Rot and Regret" },
        { text: "Deliver the Seed of Life to Keeper Remulos in Moonglade", quest: "Seed of Life" },
      ],
    },
  ],

  bosses: [
    {
      id: "noxxion",
      name: "Noxxion",
      level: "48 Elite",
      creatureType: "Elemental",
      kind: "boss",
      location: "The first boss on the orange side, in the water",
      summary:
        "A toxic elemental that splits into several smaller copies of itself. It drops the Celebrian Rod and the nature resistance trinket Heart of Noxxion.",
      abilities: [
        {
          name: "Split",
          description: "Breaks into several smaller versions of himself that all attack.",
          danger: "medium",
          counter: "Kill the small copies one at a time, then go back to Noxxion.",
        },
      ],
      strategy: [
        "Pull him out of the water onto dry land so area spells reach everything.",
        "When he splits, kill the copies one by one and keep them off the healer.",
        "Then finish Noxxion. The rest you just heal through.",
        "Loot the Celebrian Rod for 'Legends of Maraudon'.",
      ],
    },
    {
      id: "razorlash",
      name: "Razorlash",
      kind: "boss",
      location: "Further along the orange side, past Noxxion",
      summary: "A simple melee fight. Watch out for the bleed and the cleave.",
      abilities: [
        {
          name: "Puncture",
          spellId: 15976,
          description: "A 10-second bleed on his target.",
          danger: "medium",
          counter: "If it lands on someone other than the tank, the healer focuses them until it ends.",
        },
        {
          name: "Cleave",
          spellId: 15284,
          description: "Hits everyone in front of him.",
          danger: "medium",
          counter: "Melee stand behind him. Ranged stay at max range.",
        },
      ],
      strategy: [
        "Tank him facing away from the group.",
        "Melee stand behind him. Ranged and healer stay at max range.",
        "Heal through Puncture and burn him down.",
      ],
    },
    {
      id: "lord-vyletongue",
      name: "Lord Vyletongue",
      level: "47 Elite",
      creatureType: "Demon",
      kind: "boss",
      location: "The purple side",
      summary: "A demon lord with two elite helpers who prefers to fight from range: he stuns the group, blinks away and shoots.",
      abilities: [
        { name: "Smoke Bomb", description: "Stuns the group for a few seconds.", danger: "medium" },
        {
          name: "Blink",
          spellId: 21655,
          description: "Teleports away from the group so he can use ranged attacks.",
          danger: "medium",
          counter: "Everyone runs back and stacks on him again.",
        },
        {
          name: "Multi-Shot",
          spellId: 21390,
          description: "Hits several players at once from range.",
          danger: "medium",
          counter: "Stay stacked on the tank so he has no reason to shoot.",
        },
      ],
      adds: "Two elite helpers.",
      strategy: [
        "Everyone stacks on the tank, right next to Vyletongue.",
        "Crowd-control (CC) the two helpers if you can. Hunters and warlocks are good at this.",
        "Kill Vyletongue first, then the helpers.",
        "When he blinks away, stack back up on him.",
        "Loot the Celebrian Diamond for 'Legends of Maraudon'.",
      ],
    },
    {
      id: "meshlok-the-harvester",
      name: "Meshlok the Harvester",
      level: "48 Elite",
      kind: "rare",
      location: "Walks a small loop at the top of Poison Falls, reachable from both the orange and purple sides",
      summary: "A rare elite that looks a lot like the mobs around it. A simple fight with one stomp to watch for.",
      abilities: [
        {
          name: "War Stomp",
          spellId: 24375,
          description: "Hits everyone close to him.",
          danger: "low",
          counter: "Ranged and healer spread out at max range.",
        },
      ],
      strategy: ["Tank him facing away from the group.", "Ranged and healer stay spread out at max range.", "Burn him down."],
    },
    {
      id: "celebras-the-cursed",
      name: "Celebras the Cursed",
      level: "49 Elite",
      kind: "boss",
      location: "Below Poison Falls, the last boss of the front half",
      summary:
        "A cursed keeper who roots players, channels damage on the group and keeps adds around him. Defeat him to free Celebras the Redeemed.",
      abilities: [
        {
          name: "Twisted Tranquility",
          spellId: 21793,
          description: "A channeled spell that hurts the group while it lasts.",
          danger: "medium",
          counter: "Interrupt it. Healers, use group heals and spread your healing while it runs.",
        },
        {
          name: "Entangling Roots",
          spellId: 12747,
          description: "Roots a player in place.",
          danger: "low",
          counter: "Keep an eye on rooted players and heal them if they're in trouble.",
        },
        {
          name: "Summoned adds",
          description: "Adds join him during the fight. Kill one and he summons another.",
          danger: "medium",
          counter: "Leave the adds alone and focus Celebras.",
        },
      ],
      strategy: [
        "Tank Celebras and his adds where they stand.",
        "All DPS on Celebras. Killing adds only brings in new ones.",
        "Line up interrupts on his casts.",
        "Afterwards, talk to Celebras the Redeemed.",
      ],
    },
    {
      id: "landslide",
      name: "Landslide",
      level: "50 Elite",
      kind: "boss",
      location: "Top of the spiral ramp in Earth Song Falls, the right turn where the Princess is to the left",
      summary: "A huge, hard-hitting rock behemoth with high armor who calls in small shardling adds.",
      abilities: [
        {
          name: "Summon Theradrim Shardlings",
          description: "Calls in small rock adds during the fight. They vanish when he dies.",
          danger: "medium",
          counter: "Ignore them and kill Landslide. The tank grabs any that go for the healer.",
        },
        {
          name: "Knockback and stun",
          description: "Throws back and stuns players near him.",
          danger: "medium",
          counter: "Ranged and healer stay at max range. The tank keeps their back to a wall.",
        },
      ],
      strategy: [
        "The tank fights him where he stands, back to a wall.",
        "Everyone else stays at max range.",
        "All damage on Landslide. His shardlings disappear when he dies.",
      ],
      roles: { healer: "Heal from max range, and don't let the shardlings swarm you." },
    },
    {
      id: "tinkerer-gizlock",
      name: "Tinkerer Gizlock",
      level: "50 Elite",
      kind: "optional",
      location:
        "A chamber at the bottom of Landslide's ramp, before the Princess. Also reachable from the far side of the lake below her platform",
      summary: "An engineer with a gun, bombs and a flamethrower. Stand behind him and it's an easy fight.",
      abilities: [
        {
          name: "Goblin Dragon Gun",
          spellId: 21833,
          description: "Breathes fire at everything in front of him.",
          danger: "medium",
          counter: "Only the tank stands in front.",
        },
        {
          name: "Shoot",
          spellId: 16100,
          description: "Shoots players who stand away from him.",
          danger: "low",
          counter: "Everyone, healer and ranged included, stands behind him in melee range.",
        },
        {
          name: "Bomb",
          spellId: 9143,
          description: "Throws a bomb that hurts the rest of the group.",
          danger: "medium",
          counter: "Healer: watch the whole group's health, not just the tank's.",
        },
      ],
      strategy: [
        "The tank faces him away from the group.",
        "Everyone else stacks behind him in melee range, ranged and healer too, so he can't shoot or burn you.",
        "Burn him down without pulling threat off the tank.",
      ],
    },
    {
      id: "princess-theradras",
      name: "Princess Theradras",
      kind: "final",
      location: "Her platform in Earth Song Falls, at the end of the left-hand path",
      summary:
        "The earth princess fears, throws boulders and pushes melee away with Dust Field. Fear protection makes the fight much easier.",
      abilities: [
        {
          name: "Repulsive Gaze",
          spellId: 21869,
          description: "A fear that sends players running.",
          danger: "high",
          counter: "Priests cast Fear Ward on the tank, shamans drop Tremor Totem, and warriors can use Berserker Rage.",
        },
        {
          name: "Dust Field",
          spellId: 21909,
          description: "Damages and pushes back everyone close to her.",
          danger: "medium",
          counter: "Ranged and healer stay at max range. Melee, use speed boosts to get back in fast.",
        },
        {
          name: "Boulder",
          spellId: 21832,
          description: "Throws a boulder at a player somewhere on the platform.",
          danger: "medium",
          counter: "Healers, expect sudden damage on players away from the tank.",
        },
      ],
      strategy: [
        "Tank her at the back of her platform so everyone has room.",
        "Use Fear Ward, Tremor Totem or Berserker Rage against Repulsive Gaze.",
        "Ranged and healer stay at max range, out of Dust Field.",
        "Melee get pushed back by Dust Field. Run back in and keep hitting.",
      ],
      roles: {
        tank: "Warriors: Berserker Rage breaks her fear.",
        healer: "Stand at max range but close enough to reach the whole group, and watch for boulders.",
      },
    },
    {
      id: "rotgrip",
      name: "Rotgrip",
      creatureType: "Beast (crocolisk)",
      kind: "optional",
      location: "In the water under Princess Theradras's platform",
      summary: "An albino crocolisk that hits much harder than anything else here and puts a bleed on the tank.",
      abilities: [
        {
          name: "Fatal Bite",
          spellId: 16495,
          description: "A bleed on the tank, on top of heavy melee hits.",
          danger: "high",
          counter: "The tank uses defensive cooldowns when the bite lands and near the end of the fight.",
        },
      ],
      adds: "Several hydras share the water with him. Clear them first.",
      strategy: [
        "Clear the hydras around him first.",
        "Pull him from range and bring him up to the surface if you can.",
        "Face him away from the group. DPS, don't pull threat: he kills cloth wearers fast.",
        "Warlocks and shamans: buff everyone with Unending Breath or Water Breathing.",
      ],
      roles: { healer: "Big hits plus the bleed mean the tank needs strong heals the whole time." },
    },
  ],

  dangers: [
    {
      name: "Shadowshard Rumbler and Shadowshard Smasher",
      npcId: 11777,
      where: "The outer caves, before the portals",
      threat: "Elite elementals you have to pass to reach any portal.",
      counter: "Pull them one at a time. They also drop the Shadowshard Fragments for your quest.",
    },
    {
      name: "The Nameless Prophet",
      npcId: 13718,
      where: "The outer caves",
      threat: "An elite centaur who comes straight back after you kill him.",
      counter: "Kill him for the Amulet of Spirits and carvings, then move on before he respawns on top of you.",
    },
    {
      name: "Noxxious Scion",
      npcId: 13696,
      where: "Vylestem Vines on the orange side",
      threat: "Pops out when you use the vial at a vine, and Nature damage doesn't hurt it.",
      counter: "Druids and shamans switch to other spells. Everyone else fights it as normal.",
    },
    {
      name: "Hydras in Rotgrip's lake",
      where: "The water under the Princess's platform",
      threat: "They join the Rotgrip fight if you don't clear them first.",
      counter: "Kill them before you pull Rotgrip.",
    },
  ],

  loot: [
    { itemId: 17718, name: "Gizlock's Hypertech Buckler", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "tinkerer-gizlock" } },
    { itemId: 17719, name: "Inventor's Focal Sword", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "tinkerer-gizlock" } },
    { itemId: 17717, name: "Megashot Rifle", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "tinkerer-gizlock" } },
    { itemId: 17754, name: "Infernal Trickster Leggings", slot: "Legs", type: "Mail", source: { kind: "boss", bossId: "lord-vyletongue" } },
    { itemId: 275864, name: "Putridus Wall", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "lord-vyletongue" } },
    { itemId: 17752, name: "Satyr's Lash", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "lord-vyletongue" } },
    { itemId: 17755, name: "Satyrmane Sash", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "lord-vyletongue" } },
    { itemId: 17744, name: "Heart of Noxxion", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "noxxion" } },
    { itemId: 17745, name: "Noxious Shooter", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "noxxion" } },
    { itemId: 17746, name: "Noxxion's Shackles", slot: "Wrist", type: "Plate", source: { kind: "boss", bossId: "noxxion" } },
    { itemId: 17751, name: "Brusslehide Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "razorlash" } },
    { itemId: 17750, name: "Chloromesh Girdle", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "razorlash" } },
    { itemId: 17749, name: "Phytoskin Spaulders", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "razorlash" } },
    { itemId: 17748, name: "Vinerot Sandals", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "razorlash" } },
    { itemId: 17738, name: "Claw of Celebras", slot: "Off Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "celebras-the-cursed" } },
    { itemId: 17739, name: "Grovekeeper's Drape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "celebras-the-cursed" } },
    { itemId: 17740, name: "Soothsayer's Headdress", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "celebras-the-cursed" } },
    { itemId: 17767, name: "Bloomsprout Headpiece", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "meshlok-the-harvester" } },
    { itemId: 17742, name: "Fungus Shroud Armor", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "meshlok-the-harvester" } },
    { itemId: 17741, name: "Nature's Embrace", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "meshlok-the-harvester" } },
    { itemId: 17737, name: "Cloud Stone", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "landslide" } },
    { itemId: 17943, name: "Fist of Stone", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "landslide" } },
    { itemId: 17734, name: "Helm of the Mountain", slot: "Head", type: "Plate", source: { kind: "boss", bossId: "landslide" } },
    { itemId: 17736, name: "Rockgrip Gauntlets", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "landslide" } },
    { itemId: 17728, name: "Albino Crocscale Boots", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "rotgrip" } },
    { itemId: 17730, name: "Gatorbite Axe", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "rotgrip" } },
    { itemId: 17732, name: "Rotgrip Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "rotgrip" } },
    { itemId: 17713, name: "Blackstone Ring", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17780, name: "Blade of Eternal Darkness", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17714, name: "Bracers of the Stone Princess", slot: "Wrist", type: "Mail", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17710, name: "Charstone Dirk", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17711, name: "Elemental Rockridge Leggings", slot: "Legs", type: "Plate", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17715, name: "Eye of Theradras", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17707, name: "Gemshard Heart", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "princess-theradras" } },
    { itemId: 17766, name: "Princess Theradras' Scepter", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "princess-theradras" } },
  ],

  tips: [
    {
      role: "all",
      text: "Get the Scepter of Celebras on your first full run. After that, a run for the Princess can start right in Earth Song Falls.",
    },
    {
      role: "all",
      text: "Short on Theradric Crystal Carvings? The Nameless Prophet in the outer caves always drops one and respawns right away.",
    },
    {
      role: "all",
      text: "Warlocks and shamans: Unending Breath or Water Breathing makes the Rotgrip fight much easier.",
    },
    {
      role: "tank",
      text: "Warriors can break the Princess's fear with Berserker Rage. Tank her at the back of her platform.",
    },
    {
      role: "healer",
      text: "Princess Theradras fears with Repulsive Gaze. Priests, keep Fear Ward on the tank. Shamans, drop Tremor Totem.",
    },
    {
      role: "dps",
      text: "Don't waste damage on adds at Landslide or Celebras. Landslide's shardlings vanish when he dies, and Celebras replaces any add you kill.",
    },
    {
      role: "dps",
      text: "Stand behind Tinkerer Gizlock in melee range, even as a ranged player. From there he can't shoot or flame you.",
    },
    {
      role: "all",
      text: "Past Celebras, the quick way into Earth Song Falls is to jump down the waterfalls into the lake.",
      fromClassic: true,
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Maraudon guide", url: "https://www.warcrafttavern.com/forever/guides/maraudon/" },
    { label: "Warcraft Tavern: Maraudon quests", url: "https://www.warcrafttavern.com/forever/guides/maraudon-quests/" },
    { label: "Warcraft Wiki: Maraudon (original), Classic layout", url: "https://warcraft.wiki.gg/wiki/Maraudon_(original)" },
    {
      label: "Ten Ton Hammer: Maraudon guide (Classic route)",
      url: "https://www.tentonhammer.com/guides/maraudon-guide-8620ca79-48af-4039-aaa0-c9fb154bd45b",
    },
  ],
  updated: "2026-12-15",
};

export default dungeon;
