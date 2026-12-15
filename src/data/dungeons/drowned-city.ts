import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "drowned-city",
  name: "The Drowned City",
  abbr: "DC",
  isNew: true,
  levels: { min: 35, max: 42, bosses: "37-40" },
  zone: "Stranglethorn Vale",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Sunken troll ruins on a hidden island, reached through an underwater cave",
  estMinutes: [45, 70],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The lost Gurubashi troll city of I'lalai, hidden on an island off Stranglethorn Vale and reached through an underwater cave. Undead trolls, naga, murlocs and Saltseer pirates live here, and the last two bosses sit behind a magic barrier.",
  atAGlance: [
    "The portal is in an underwater cave off Stranglethorn's west coast, due west of Grom'gol (21.4, 27.9). Fill your breath bar at the surface before you dive.",
    "A barrier blocks the last two bosses. Click the Glowing Pearl behind Var'Taka (south) and the one under Captain Dreadrise's ship (north) to bring it down.",
    "Expect fears and runners. Brinescale Sorceresses fear, and many mobs flee at low health to fetch friends. Bring interrupts and, if you can, a Shaman's Tremor Totem.",
    "Deathless Marrow is the hardest fight. Kill some of its adds to build a damage buff, then burn it before the waves pile up.",
    "The Primeval Elemental is an optional underwater boss. Only go if someone can give the group water breathing.",
    "After Min'loth dies, check the nearby ship wreckage for a treasure chest.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Min'loth the Serpent, the last boss.",
  },
  tags: ["swim", "jump", "shortcut", "event", "optional-bosses", "rare-spawn"],

  gettingThere: {
    entrance: {
      zone: "Stranglethorn Vale",
      subzone: "The Sunken Hollow (underwater)",
      coords: [21.4, 27.9],
      description:
        "The portal is deep under the sea off Stranglethorn's west coast, past The Vile Reef and just south of the Haunted Isle. Dive at the coordinates and look on the sea floor for a cave mouth with a large stone tablet beside it. Swim into the cave to reach the portal.",
    },
    flightPaths: {
      alliance: "Sentinel Hill, Westfall (Booty Bay also works, but it's a longer trip)",
      horde: "Grom'gol Base Camp, Stranglethorn Vale",
    },
    routes: [
      {
        faction: "horde",
        from: "Grom'gol Base Camp",
        steps: [
          "Fly to Grom'gol Base Camp, or take the zeppelin from Durotar or Tirisfal Glades.",
          "Leave the camp heading west and go down to the shore.",
          "Run along the shore, then swim straight west past The Vile Reef to 21.4, 27.9.",
          "Fill your breath bar at the surface, then dive down to the cave with the big tablet and swim in.",
        ],
      },
      {
        faction: "alliance",
        from: "Sentinel Hill, Westfall",
        steps: [
          "Fly to Sentinel Hill in Westfall.",
          "Head south-west past Moonbrook, where the Deadmines are, until you reach the coast.",
          "Swim south along the coast, around the mountains, to Yojamba Isle off north-west Stranglethorn.",
          "From the island's southern tip, swim to 21.4, 27.9 and dive. The cave with the big tablet is on the sea floor.",
        ],
      },
    ],
    warnings: [
      "The portal is deep underwater. Start the dive with a full breath bar, and use Water Breathing or Unending Breath if anyone in the group has it.",
      "Alliance: Grom'gol Base Camp, a Horde town, sits on the shore due east of the entrance. Stay in the water and away from its guards.",
    ],
  },

  requirements: [
    {
      kind: "other",
      name: "Water breathing (recommended)",
      mandatory: false,
      unlocks: "A safe dive to the portal, and the optional Primeval Elemental in the fully flooded area",
      howToGet:
        "A Shaman can cast Water Breathing and a Warlock can cast Unending Breath on the group. Without either, watch your breath bar closely.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Glowing Pearls and the barrier",
      description:
        "A magic barrier seals off the western area with the last two bosses. Click the Glowing Pearl behind Var'Taka and the one under Captain Dreadrise's beached ship. Each pearl weakens the barrier, and once both are clicked it drops.",
      stepId: "s12",
    },
    {
      kind: "summon",
      title: "Undying Offerings",
      description:
        "Floating troll Undying Offerings fill the round chamber in the flooded area. Kill every one of them and the Primeval Elemental appears.",
      stepId: "s7",
      optional: true,
    },
    {
      kind: "event",
      title: "Deathless Marrow's naga waves",
      description:
        "Deathless Marrow keeps summoning level 39 elite naga, three at a time. Every add you kill makes your damage against the boss 20% stronger, so you have to kill some adds before it can go down. The waves never stop, so don't let the fight drag on.",
      stepId: "s13",
    },
    {
      kind: "item",
      title: "Tablets of I'lalai",
      description:
        "Four clickable tablets for the rubbing quests ('Take Two With Water' and 'The Drowned City'): at the giant troll skull on the way down, behind Var'Taka, inside a big snake's mouth in the pirate area, and behind Min'loth.",
      stepId: "s4",
      optional: true,
    },
    {
      kind: "environment",
      title: "Shark pool",
      description:
        "Past the first tablet, a big pool with a named shark lies to the right of the path. If you fall in, the shark eats you. It isn't a boss, so stay on the walkway and leave it alone.",
      stepId: "s5",
    },
    {
      kind: "environment",
      title: "Unstable Crystals",
      description:
        "Crystals around the pirate area explode when attacked, hurting and knocking back anyone close. Don't hit them, and don't fight right next to them.",
      stepId: "s10",
    },
    {
      kind: "other",
      title: "Shipwreck treasure",
      description: "After Min'loth dies, a treasure chest with extra loot waits at the nearby ship wreckage.",
      stepId: "s15",
    },
  ],

  quests: [
    {
      id: 97130,
      name: "Ancient Gurubashi Secrets",
      faction: "alliance",
      minLevel: 34,
      giver: "Archmage Timear, Dalaran, Alterac Mountains (15.4, 73.9)",
      giverNpcId: 31439,
      shareable: true,
      objectives: ["Loot the Ancient Gurubashi Idol from Deathless Marrow"],
      turnIn: "Archmage Timear",
      xp: 10450,
    },
    {
      id: 95788,
      name: "Magics of the Drowned City",
      faction: "alliance",
      minLevel: 30,
      giver: "Loremaster Dibbs, Southshore, Hillsbrad Foothills (50.5, 57.1)",
      giverNpcId: 2277,
      shareable: true,
      prerequisite:
        "Unlocked at the Rebel Camp in Stranglethorn. Do 'The Second Rebellion' and 'Bad Medicine' for Sergeant Yohwa (38.0, 3.2), then 'Troll Witchery' for Brother Nimetz (37.9, 3.5). Nimetz then sends you to Dibbs with 'An Acquaintance in Southshore'.",
      objectives: ["Collect 5 I'lalai Fetishes from the trolls in the dungeon"],
      turnIn: "Loremaster Dibbs",
      xp: 8450,
      notes:
        "One run is enough. Dibbs then gives 'The Web of Magic': take it to Abra Cadabra in the Militant Mystic shop in Dalaran (12.2, 70.3) for the item rewards and 2,350 more XP.",
    },
    {
      id: 95787,
      name: "Take Two With Water",
      faction: "alliance",
      minLevel: 30,
      giver: "Loremaster Dibbs, Southshore, Hillsbrad Foothills (50.5, 57.1)",
      giverNpcId: 2277,
      shareable: true,
      prerequisite:
        "Same Rebel Camp chain as 'Magics of the Drowned City': 'The Second Rebellion', 'Bad Medicine', then 'Troll Witchery'.",
      objectives: ["Click the four Tablets of I'lalai to make rubbings"],
      turnIn: "Loremaster Dibbs",
      xp: 8450,
      notes:
        "The quest text mentions hide and charcoal, but you only have to click the tablets. Turning it in leads to 'Findings for the Explorer's League' for Historian Karnik in Ironforge (77.1, 11.8), who has the item rewards and 2,350 more XP.",
    },
    {
      id: 96774,
      name: "Ancient Gurubashi Idol",
      faction: "horde",
      minLevel: 30,
      giver: "Mazu'kon, Skywatcher Plateau, Mulgore (32.5, 20.6)",
      giverNpcId: 264074,
      shareable: true,
      objectives: ["Loot the Ancient Gurubashi Idol from Deathless Marrow"],
      turnIn: "Mazu'kon",
      xp: 8800,
    },
    {
      id: 95775,
      name: "The Drowned City",
      faction: "horde",
      minLevel: 30,
      giver: "Kin'weelay, Grom'gol Base Camp, Stranglethorn Vale (32.2, 27.7)",
      giverNpcId: 2519,
      shareable: true,
      prerequisite: "Do 'The Vile Reef', 'The Gurubashi Legends of Old' and 'Locating the Lost City' for Kin'weelay first.",
      objectives: ["Click the four Tablets of I'lalai to make rubbings"],
      turnIn: "Kin'weelay",
      xp: 8450,
      notes:
        "The Horde version of 'Take Two With Water'. The hide and charcoal are just flavor, so click the tablets. The follow-up 'A Tale Spun Around the Fire' sends you to Master Gadrin in Sen'jin Village, Durotar (56.0, 74.7) for the item rewards and 2,350 more XP.",
    },
    {
      id: 95776,
      name: "The Only Good Brinescale...",
      faction: "horde",
      minLevel: 30,
      giver: "Commander Aggro'gosh, Grom'gol Base Camp, Stranglethorn Vale (32.2, 29.0)",
      giverNpcId: 2464,
      shareable: true,
      prerequisite: "Finish 'The Vile Reef' for Kin'weelay, then 'Enemies in the Water' for Aggro'gosh.",
      objectives: ["Kill Var'Taka"],
      turnIn: "Commander Aggro'gosh",
      xp: 9500,
    },
    {
      id: 95789,
      name: "Shady Saltseers",
      faction: "both",
      minLevel: 34,
      giver: "Krazek, Booty Bay, Stranglethorn Vale (27.0, 77.2)",
      giverNpcId: 773,
      shareable: true,
      objectives: ["Collect 10 Voodoo Infused Artifacts from Saltseer pirates"],
      turnIn: "Krazek",
      xp: 10450,
      notes:
        "The pirates live in the north of the dungeon. The artifacts drop slowly, so if the whole group has the quest, expect to need more than one run.",
    },
    {
      id: 95791,
      name: "The Saltseer Captain",
      faction: "both",
      minLevel: 34,
      giver: "Krazek, Booty Bay, Stranglethorn Vale (27.0, 77.2)",
      giverNpcId: 773,
      shareable: true,
      objectives: ["Kill 3 Saltseer Coroners", "Kill Captain Dreadrise"],
      turnIn: "Krazek",
      xp: 10450,
      notes: "The Coroners stand around the beached ship where Captain Dreadrise patrols.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "The Sunken Hollow",
      kind: "entrance",
      text:
        "No quests start inside, so collect yours before you travel. Swim to 21.4, 27.9 off the west coast, dive to the cave with the big stone tablet beside it, and swim in to the portal.",
      objectives: [
        { text: "Alliance: pick up Ancient Gurubashi Secrets from Archmage Timear in Dalaran", quest: "Ancient Gurubashi Secrets" },
        { text: "Alliance: pick up Magics of the Drowned City from Loremaster Dibbs in Southshore", quest: "Magics of the Drowned City" },
        { text: "Alliance: pick up Take Two With Water from Loremaster Dibbs", quest: "Take Two With Water" },
        { text: "Horde: pick up Ancient Gurubashi Idol from Mazu'kon in Mulgore", quest: "Ancient Gurubashi Idol" },
        { text: "Horde: pick up The Drowned City from Kin'weelay in Grom'gol", quest: "The Drowned City" },
        { text: "Horde: pick up The Only Good Brinescale... from Commander Aggro'gosh in Grom'gol", quest: "The Only Good Brinescale..." },
        { text: "Pick up Shady Saltseers from Krazek in Booty Bay", quest: "Shady Saltseers" },
        { text: "Pick up The Saltseer Captain from Krazek in Booty Bay", quest: "The Saltseer Captain" },
      ],
      warnings: ["The portal is deep. Fill your breath bar at the surface before you start the dive."],
    },
    {
      id: "s2",
      title: "Entrance cavern",
      kind: "trash",
      text:
        "Follow the cave from the portal and clear the sea creatures living in it. Take one pack at a time. The path climbs a hill toward the first boss.",
    },
    {
      id: "s3",
      title: "Zul'Alai",
      kind: "boss",
      text:
        "Zul'Alai, an undead troll, waits at the top of the hill. Make sure the cave behind you is clear, then pull him. Once he's dead you step out into the city itself.",
      bossIds: ["zul-alai"],
    },
    {
      id: "s4",
      title: "Troll skull stairs",
      kind: "trash",
      text:
        "From the first platform you can see the barrier across a big pool. You'll open it later. Go down the stairs, turn left, and keep heading down the same way. Just before the last flight, a giant troll skull statue holds the first tablet.",
      objectives: [
        { text: "Click the First Tablet of I'lalai at the troll skull", quest: "Take Two With Water" },
        { text: "Click the First Tablet of I'lalai at the troll skull", quest: "The Drowned City" },
        { text: "Loot I'lalai Fetishes from the trolls you kill", quest: "Magics of the Drowned City" },
      ],
    },
    {
      id: "s5",
      title: "Shark pool",
      kind: "travel",
      text:
        "Take the last stairs down. A big pool lies on your right with a named shark in it. Stay out of the water and don't bother fighting it. Turn left at the first opening to enter the naga area. If the rare goblin Gill is up, he stands around here on the way in.",
      bossIds: ["gill"],
      warnings: ["Fall into the pool on your right and the shark eats you."],
    },
    {
      id: "s6",
      title: "Naga corridor",
      kind: "trash",
      text:
        "Fight down the first corridor of the naga area. At its end you'll see a pool on your left (the optional underwater boss) and stairs up on your right (Var'Taka). The rare murloc Umbra sometimes waits near those stairs with a pack of murlocs.",
      bossIds: ["umbra"],
      warnings: [
        "Brinescale Sorceresses cast Fear. Interrupt or stun it, or someone runs into the next pack.",
        "Brinescale Explorers put Poisonous Stab on the tank. Remove it fast, because it slows hard and keeps ticking.",
      ],
    },
    {
      id: "s7",
      title: "Primeval Elemental",
      kind: "boss",
      optional: true,
      text:
        "Dive into the pool on the left and swim through the flooded halls to a round chamber full of floating Undying Offerings. Kill all of them to summon the Primeval Elemental. Swim back to the corridor when you're done.",
      bossIds: ["primeval-elemental"],
      warnings: [
        "This whole area is underwater. Get Water Breathing or Unending Breath first. If your breath runs low, swim straight up: there's an air opening above the boss room.",
      ],
    },
    {
      id: "s8",
      title: "Var'Taka",
      kind: "boss",
      text:
        "Climb the stairs on the right to a platform full of naga. Var'Taka stands there with two Brinescale Priestesses, and more packs wait on both sides. Behind him are the second tablet and a Glowing Pearl.",
      bossIds: ["var-taka"],
      objectives: [
        { text: "Kill Var'Taka", quest: "The Only Good Brinescale..." },
        { text: "Click the Glowing Pearl behind Var'Taka" },
        { text: "Click the Second Tablet of I'lalai behind Var'Taka", quest: "Take Two With Water" },
        { text: "Click the Second Tablet of I'lalai behind Var'Taka", quest: "The Drowned City" },
      ],
      shortcuts: [
        {
          kind: "jump",
          text: "Don't walk back down. To the right of where you fought Var'Taka there's a spot where you can jump down into the central pool area.",
          toStep: "s9",
        },
      ],
      warnings: [
        "The packs to the left and right of the boss are easy to pull by accident. Clear them first.",
      ],
    },
    {
      id: "s9",
      title: "Central pool",
      kind: "travel",
      text:
        "From where you land, work clockwise around the central pool. Ignore the western passage for now, because the barrier still blocks it. Keep going until you reach the north side.",
    },
    {
      id: "s10",
      title: "Saltseer beach",
      kind: "trash",
      text:
        "The north side belongs to Saltseer pirates camped around a beached ship. Kill the Saltseer Coroners first. Captain Dreadrise walks around this area, so pull each pack while he's far away. The rare \"Pyromancer\" Braxton sometimes shows up with the pirates.",
      bossIds: ["pyromancer-braxton"],
      objectives: [
        { text: "Kill 3 Saltseer Coroners around the beached ship", quest: "The Saltseer Captain" },
        { text: "Loot Voodoo Infused Artifacts from the pirates", quest: "Shady Saltseers" },
      ],
      warnings: [
        "Saltseer Coroners cast Chain Lightning and Healing Wave. Interrupt both.",
        "Unstable Crystals here explode when hit and knock back anyone close. Don't attack them or fight next to them.",
      ],
    },
    {
      id: "s11",
      title: "Captain Dreadrise",
      kind: "boss",
      text:
        "Pull Captain Dreadrise into a cleared spot when no pack is near him. After he dies, click the Glowing Pearl under his beached ship. The third tablet sits inside a big snake's mouth by the wall across from the ship.",
      bossIds: ["captain-dreadrise"],
      objectives: [
        { text: "Kill Captain Dreadrise", quest: "The Saltseer Captain" },
        { text: "Click the Glowing Pearl under the beached ship" },
        { text: "Click the Third Tablet of I'lalai in the snake's mouth", quest: "Take Two With Water" },
        { text: "Click the Third Tablet of I'lalai in the snake's mouth", quest: "The Drowned City" },
      ],
    },
    {
      id: "s12",
      title: "The barrier",
      kind: "travel",
      text:
        "With both pearls clicked, the barrier is gone. Head back to the central pool and take the western passage you skipped earlier.",
      warnings: [
        "Barrier still up? Someone missed a pearl. Check behind Var'Taka and under Dreadrise's ship.",
      ],
    },
    {
      id: "s13",
      title: "Deathless Marrow",
      kind: "boss",
      text:
        "In the western area, Deathless Marrow appears at the altar and starts calling waves of naga. Get everyone to full health and mana before you start, because this is the toughest fight in the dungeon.",
      bossIds: ["deathless-marrow"],
      objectives: [
        { text: "Loot the Ancient Gurubashi Idol from Deathless Marrow", quest: "Ancient Gurubashi Secrets" },
        { text: "Loot the Ancient Gurubashi Idol from Deathless Marrow", quest: "Ancient Gurubashi Idol" },
      ],
    },
    {
      id: "s14",
      title: "Min'loth the Serpent",
      kind: "boss",
      text:
        "Right after the Marrow, Min'loth waits at the far west end. When his troll form is beaten he turns into a serpent at full health. The fourth tablet sits right behind him.",
      bossIds: ["minloth-the-serpent"],
      objectives: [
        { text: "Click the Fourth Tablet of I'lalai behind Min'loth", quest: "Take Two With Water" },
        { text: "Click the Fourth Tablet of I'lalai behind Min'loth", quest: "The Drowned City" },
      ],
    },
    {
      id: "s15",
      title: "Shipwreck chest",
      kind: "loot",
      text: "Before you leave, go to the ship wreckage near Min'loth. A treasure chest with extra loot waits there.",
      objectives: [{ text: "Open the treasure chest at the ship wreckage" }],
    },
    {
      id: "s16",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Every quest is handed in outside, often far away. Hearthstone out, then work through the list: Booty Bay and Grom'gol are close, while Southshore, Dalaran and Mulgore are long trips.",
      objectives: [
        { text: "Turn in Shady Saltseers to Krazek in Booty Bay", quest: "Shady Saltseers" },
        { text: "Turn in The Saltseer Captain to Krazek in Booty Bay", quest: "The Saltseer Captain" },
        { text: "Horde: turn in The Drowned City to Kin'weelay in Grom'gol", quest: "The Drowned City" },
        { text: "Horde: turn in The Only Good Brinescale... to Commander Aggro'gosh in Grom'gol", quest: "The Only Good Brinescale..." },
        { text: "Horde: turn in Ancient Gurubashi Idol to Mazu'kon in Mulgore", quest: "Ancient Gurubashi Idol" },
        { text: "Alliance: turn in Magics of the Drowned City to Loremaster Dibbs in Southshore", quest: "Magics of the Drowned City" },
        { text: "Alliance: turn in Take Two With Water to Loremaster Dibbs", quest: "Take Two With Water" },
        { text: "Alliance: turn in Ancient Gurubashi Secrets to Archmage Timear in Dalaran", quest: "Ancient Gurubashi Secrets" },
      ],
    },
  ],

  bosses: [
    {
      id: "zul-alai",
      name: "Zul'Alai",
      level: "37 Elite",
      creatureType: "Undead (troll)",
      kind: "boss",
      location: "Top of the hill at the end of the entrance cavern",
      summary: "An undead troll who hits the tank very hard and gets much more dangerous at 30% health.",
      abilities: [
        {
          name: "Monstrous Slam",
          spellId: 1282504,
          description: "Stuns everyone near him for 3 seconds. He stands still while he casts it.",
          danger: "medium",
          counter: "Step away when you see the cast. Ranged and the healer should stay out of melee range the whole fight.",
        },
        {
          name: "Rotted Strike",
          spellId: 1282519,
          description: "An instant hit on the tank that also hits others close by and slows movement and attack speed.",
          danger: "medium",
          counter: "Priests can dispel the slow, and Paladins can use Blessing of Freedom.",
        },
        {
          name: "Undying Oath",
          spellId: 1282511,
          description: "At 30% health he attacks 30% faster and heals himself over time until he dies.",
          danger: "high",
          counter: "Save your damage cooldowns (strong abilities with long recharge times) for 30% and burn him. Tank defensives and attack-speed slows like Thunder Clap help.",
        },
      ],
      strategy: [
        "Clear the cave trash first so nothing joins.",
        "Tank him away from the group. Everyone except the tank stays out of melee range for Monstrous Slam.",
        "Dispel or Freedom the Rotted Strike slow.",
        "At 30% he speeds up and starts healing. Use your cooldowns and finish him fast.",
      ],
      roles: {
        tank: "Save a defensive cooldown for 30%, when he hits fastest.",
        healer: "Stay at range. Tank damage spikes hard at the end.",
      },
    },
    {
      id: "var-taka",
      name: "Var'Taka",
      npcId: 258924,
      level: "38 Elite",
      creatureType: "Humanoid (naga)",
      kind: "boss",
      location: "Naga platform at the top of the stairs in the south",
      summary: "A naga with a cleave and a harpoon, kept alive by two healing Brinescale Priestesses.",
      abilities: [
        {
          name: "Cleave",
          spellId: 15284,
          description: "Hits everyone standing in front of him.",
          danger: "medium",
          counter: "The tank turns him away from the group. Only the tank stands in front.",
        },
        {
          name: "Harpoon",
          spellId: 1282615,
          description: "Hits a random player and drags them to him.",
          danger: "medium",
          counter: "If you get pulled in, move out of his front right away.",
        },
      ],
      adds: "Two Brinescale Priestesses (level 37 elites) that heal him and themselves.",
      strategy: [
        "Clear the packs on the left and right of the platform first.",
        "Pull, then step back behind the pillars by the staircase so the Priestesses have to come to you. This line-of-sight (LoS) pull keeps the fight away from other packs.",
        "Crowd-control (CC) the Priestesses or kill them first, interrupting their heals.",
        "Then kill Var'Taka with his back to the group.",
        "Click the Glowing Pearl and the tablet behind him.",
      ],
      roles: {
        dps: "Interrupts go on the Priestesses' heals, not on the boss.",
      },
    },
    {
      id: "primeval-elemental",
      name: "Primeval Elemental",
      level: "38 Elite",
      creatureType: "Elemental",
      kind: "event",
      location: "Round underwater chamber below the naga area, reached through the pool at the end of the naga corridor (optional)",
      summary: "An easy, optional water elemental. The real danger is running out of breath.",
      trigger: "Kill all the floating Undying Offerings in the round underwater chamber.",
      abilities: [
        {
          name: "Waterbolt",
          spellId: 1290978,
          description: "A water bolt on the tank.",
          danger: "low",
          counter: "Interrupt it.",
        },
        {
          name: "Freeze Water",
          spellId: 1290983,
          description: "Damages everyone and slows their attacks, casting and movement.",
          danger: "low",
          counter: "Heal through it.",
        },
      ],
      strategy: [
        "Get Water Breathing or Unending Breath on everyone before you dive.",
        "Kill every Undying Offering in the chamber to make him appear.",
        "Interrupt Waterbolt and heal through Freeze Water.",
        "Running out of air? Swim straight up to the opening above the room.",
      ],
    },
    {
      id: "captain-dreadrise",
      name: "Captain Dreadrise",
      npcId: 260042,
      level: "38 Elite",
      creatureType: "Humanoid (orc)",
      kind: "boss",
      location: "Patrols around the beached ship on the north side of the central pool",
      summary: "The Saltseer pirate captain. He traps players in drowning bubbles and casts a group-wide water volley.",
      abilities: [
        {
          name: "Embrine",
          spellId: 1282842,
          description: "Traps a random player in an Abyssal Bubble that drowns them.",
          danger: "high",
          counter: "Everyone switches to the bubble and breaks it before the player drowns.",
        },
        {
          name: "Waterbolt Volley",
          spellId: 1282860,
          description: "Water damage to the whole group.",
          danger: "medium",
          counter: "Interrupt it every time.",
        },
      ],
      strategy: [
        "Clear the pirates around the ship while he patrols away.",
        "Pull him into a cleared spot when no other pack is near.",
        "When someone gets bubbled, kill the Abyssal Bubble right away.",
        "Interrupt every Waterbolt Volley.",
        "Afterwards, click the Glowing Pearl under the ship.",
      ],
    },
    {
      id: "deathless-marrow",
      name: "Deathless Marrow",
      level: "39 Elite",
      creatureType: "Elemental",
      kind: "boss",
      location: "Appears at the altar in the western area, past the barrier",
      summary: "A huge health pool that you can only wear down by killing its endless naga adds, which buff your damage.",
      abilities: [
        {
          name: "Bloodbolt",
          spellId: 1283034,
          description: "Damage on the whole group, cast again and again.",
          danger: "medium",
          counter: "Healers keep the group topped up. The longer the fight, the more mana this costs.",
        },
        {
          name: "Endless naga waves",
          description:
            "Summons level 39 elite naga three at a time: Deathless Guardians, Sorcerers and Watchers. Each add killed gives you a stacking 20% damage bonus against the boss.",
          danger: "high",
          counter: "Kill a few adds to build stacks, then switch everything to the boss.",
        },
        {
          name: "Shield Slam (Deathless Guardian)",
          spellId: 1283081,
          description: "The Guardian adds stun players with a strong Shield Slam.",
          danger: "medium",
          counter: "Kill Guardians first whenever they appear.",
        },
      ],
      adds: "Endless waves of three level 39 elite naga: Deathless Guardians, Deathless Sorcerers and Deathless Watchers.",
      strategy: [
        "Kill the first wave fast, Guardians first. Cleave the boss while you do it if you can.",
        "Once you have a few damage stacks, put everything on the boss and mostly ignore later waves.",
        "If the adds start to pile up, fear them (Intimidating Shout, Psychic Scream) or Polymorph some.",
        "Don't stall. The waves never stop, so the fight only gets harder.",
      ],
      roles: {
        tank: "Grab each new wave as it spawns. Guardians first, since their Shield Slam stuns.",
        healer: "Bloodbolt hits everyone constantly. Watch your mana and call out when you're running low.",
        dps: "Kill adds until you have stacks, then switch to the boss together.",
      },
    },
    {
      id: "minloth-the-serpent",
      name: "Min'loth the Serpent",
      level: "40 Elite",
      creatureType: "Humanoid (troll), then serpent",
      kind: "final",
      location: "Far west end of the dungeon, right after Deathless Marrow",
      summary: "A two-phase fight: a troll who smashes the tank, then a serpent with full health that poisons and fears the group.",
      abilities: [
        {
          name: "Drench",
          spellId: 1283250,
          description: "Troll form: a powerful instant hit on the tank.",
          danger: "medium",
          counter: "Keep the tank topped up between Drenches.",
        },
        {
          name: "Deluge",
          spellId: 1283233,
          description: "Troll form: when he gets low he channels damage on the whole group.",
          danger: "medium",
          counter: "Group heals, Health Potions and Healthstones.",
        },
        {
          name: "Poison Bolt Volley",
          spellId: 1283313,
          description: "Serpent form: poisons the whole group with heavy damage over time.",
          danger: "high",
          counter: "Anyone who can remove poison does it right away. Otherwise heal through it with group heals.",
        },
        {
          name: "Fear",
          spellId: 1313471,
          description: "Serpent form: fears a random player.",
          danger: "medium",
          counter: "A Shaman's Tremor Totem stops it.",
        },
      ],
      strategy: [
        "Phase 1 (troll): keep the tank healed through Drench and use potions when Deluge goes out.",
        "When his troll form is nearly dead, he becomes a serpent with full health. That's phase 2, not a bug.",
        "Phase 2: cleanse Poison Bolt Volley or heal through it, and drop a Tremor Totem for the fear.",
        "Afterwards, click the fourth tablet behind him and check the ship wreckage for a treasure chest.",
      ],
      roles: {
        healer: "Phase 1 is about the tank. Phase 2 is about the whole group's poison damage.",
      },
    },
    {
      id: "umbra",
      name: "Umbra",
      level: "38 Rare Elite",
      creatureType: "Humanoid (murloc)",
      kind: "rare",
      location: "Naga area, near the stairs up to Var'Taka (not always there)",
      summary: "A rare murloc with a pack of bleeding murloc adds. Easy if no other pack joins.",
      abilities: [
        {
          name: "Rend",
          spellId: 1283423,
          description: "A bleed on the tank. His murlocs use bleeds too.",
          danger: "low",
          counter: "Heal through it.",
        },
      ],
      adds: "Five or six level 38 Saltscale murlocs (Saltscale Muckdwellers) that also cause bleeds.",
      strategy: [
        "Make sure no other pack is close before you pull.",
        "Kill the murlocs first with area-of-effect (AoE) attacks that hit them all at once, then kill Umbra.",
      ],
    },
    {
      id: "gill",
      name: "Gill",
      creatureType: "Humanoid (goblin)",
      kind: "rare",
      level: "Rare Elite",
      location: "Central area, on the way into the naga area near the path to the Primeval Elemental (not always there)",
      summary: "A rare goblin whose only trick is throwing dynamite.",
      abilities: [
        {
          name: "Throw Dynamite",
          spellId: 1291692,
          description: "Thrown at the tank, it damages everyone around them.",
          danger: "low",
          counter: "Spread out so only the tank gets hit, or move away from where it lands.",
        },
      ],
      strategy: ["Spread out around him so the dynamite only hits the tank.", "Heal through it and kill him."],
    },
    {
      id: "pyromancer-braxton",
      name: "\"Pyromancer\" Braxton",
      creatureType: "Humanoid (human)",
      kind: "rare",
      level: "Rare Elite",
      location: "Pirate area in the north (not always there)",
      summary: "A rare human elite who sometimes joins the Saltseer pirates. His abilities haven't been documented yet.",
      abilities: [],
      strategy: [
        "Clear the pirates near him first so he fights alone.",
        "Tank him like any strong elite, and interrupt anything he casts.",
      ],
    },
  ],

  dangers: [
    {
      name: "Brinescale Sorceress",
      where: "Naga area in the south",
      threat: "Casts Fear, which can send a player running into the next pack. Also Frostbolts the tank.",
      counter: "Interrupt or stun the Fear. A Shaman's Tremor Totem helps too.",
    },
    {
      name: "Brinescale Explorer",
      where: "Naga area in the south",
      threat: "Poisonous Stab on the tank deals damage over time and badly slows attack and movement speed.",
      counter: "Remove the poison as soon as it lands.",
    },
    {
      name: "Saltseer Coroner",
      npcId: 260353,
      where: "Around the beached ship in the north",
      threat: "The strongest pirates. They cast a hard-hitting Chain Lightning and heal themselves and their friends with Healing Wave.",
      counter: "Kill them first. If you're short on interrupts, use them on Healing Wave and Chain Lightning.",
    },
    {
      name: "Profane Necromancer",
      threat: "Tries to cast Conjure Spirit, and also uses Curse of Tongues and Shadow Bolt.",
      counter: "Never let Conjure Spirit finish. Interrupt or stun it every time.",
    },
    {
      name: "Risen Sentry",
      threat: "Comes in packs of 3-4 and Shield Charges anyone 8 or more yards away, knocking them back, maybe into another pack.",
      counter: "Everyone stacks close to the pack so nobody is far enough away to be charged.",
    },
    {
      name: "Chasm Crawler",
      threat: "Very strong physical hits, in packs of 2-3. Muscle Tear on the tank lowers Strength and deals instant damage.",
      counter: "Never pull them while the tank still has Sunder Armor stacks. Use tank cooldowns if a pack goes badly.",
    },
    {
      name: "Makrura Snapper",
      threat: "Stacks Sunder Armor on the tank, which makes the next pull much more dangerous.",
      counter: "Let the stacks fall off before you pull again, especially before Chasm Crawlers.",
    },
  ],

  loot: [
    { itemId: 274600, name: "Berserker Shackles", slot: "Wrist", type: "Mail", source: { kind: "boss", bossId: "zul-alai" } },
    { itemId: 274598, name: "Bloodslash Axe", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "zul-alai" } },
    { itemId: 274599, name: "Oathbound Bracers", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "zul-alai" } },
    { itemId: 274602, name: "Brinebelly Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "var-taka" } },
    { itemId: 274601, name: "Harpoon of Command", slot: "Two-Hand", type: "Polearm", source: { kind: "boss", bossId: "var-taka" } },
    { itemId: 274613, name: "Priestess Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "var-taka" } },
    { itemId: 274605, name: "Briny Sash", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "captain-dreadrise" } },
    { itemId: 274603, name: "Dreadfrost Saber", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "captain-dreadrise" } },
    { itemId: 274604, name: "Frosty Blunderbuss", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "captain-dreadrise" } },
    { itemId: 274606, name: "Bloodspine Staff", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "deathless-marrow" } },
    { itemId: 274614, name: "Knucklebone Ring", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "deathless-marrow" } },
    { itemId: 274607, name: "Viscera Spaulders", slot: "Shoulder", type: "Mail", source: { kind: "boss", bossId: "deathless-marrow" } },
    { itemId: 274615, name: "Heart of the Primeval", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "primeval-elemental" } },
    { itemId: 274611, name: "Robe of the Drowned", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "primeval-elemental" } },
    { itemId: 274612, name: "Waterlogged Burial Shroud", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "primeval-elemental" } },
    { itemId: 274608, name: "Maw of Min'loth", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "minloth-the-serpent" } },
    { itemId: 274610, name: "Ritual-Binder's Gloves", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "minloth-the-serpent" } },
    { itemId: 274609, name: "Serpentbane Crown", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "minloth-the-serpent" } },
    { itemId: 286662, name: "Deep-Dweller's Grips", slot: "Hands", type: "Cloth", source: { kind: "boss", bossId: "umbra" } },
    { itemId: 286658, name: "Umbral Scaled Belt", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "umbra" } },
    { itemId: 286646, name: "Gill's Gills", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "gill" } },
    { itemId: 286649, name: "Tidebound Dagger", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "gill" } },
    { itemId: 286651, name: "Flamestarter's Signet", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "pyromancer-braxton" } },
    { itemId: 286650, name: "Pyromancer's Baton", slot: "One-Hand", type: "Mace", source: { kind: "boss", bossId: "pyromancer-braxton" } },
    { itemId: 287002, name: "Risen Sentry's Links", slot: "Legs", type: "Mail", source: { kind: "trash", label: "Risen Sentry" } },
    { itemId: 287003, name: "Corroded Handguards", slot: "Hands", type: "Mail", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 286999, name: "Deathcrawler's Chest", slot: "Chest", type: "Leather", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 286998, name: "Deep Flora Bindings", slot: "Wrist", type: "Cloth", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 286997, name: "Depth-Risen Leggings", slot: "Legs", type: "Cloth", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 271718, name: "Linken's Boots of Iron", slot: "Feet", type: "Mail", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 287006, name: "Resurged Axe", slot: "One-Hand", type: "Axe", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 287000, name: "Skin-Flayed Footguards", slot: "Feet", type: "Leather", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 287005, name: "Sword of Dismemberment", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 287004, name: "Touch of the Depths", slot: "Ranged", type: "Wand", source: { kind: "trash", label: "Dungeon-wide drop" } },
    { itemId: 287001, name: "Waterlogged Shoulderpads", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Dungeon-wide drop" } },
  ],

  tips: [
    { role: "all", text: "A Shaman (Tremor Totem, Water Breathing) or a Warlock (Unending Breath) is worth more here than in most dungeons." },
    { role: "all", text: "Many mobs run away at low health. Stun, slow or finish them before they reach another pack and bring it back with them." },
    { role: "tank", text: "Pull one pack at a time and watch for patrols, Captain Dreadrise most of all. Big pulls plus fears and runners are what wipe groups here." },
    { role: "healer", text: "Bring a way to remove poison if you can. Brinescale Explorers poison the tank, and Min'loth's serpent form poisons everyone." },
    { role: "dps", text: "Save interrupts for Brinescale Sorceress fears, Profane Necromancer summons and Saltseer Coroner heals." },
  ],

  sources: [
    { label: "Warcraft Tavern: The Drowned City guide", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city/" },
    { label: "Warcraft Tavern: The Drowned City quests", url: "https://www.warcrafttavern.com/forever/guides/the-drowned-city-quests/" },
    { label: "Method: The Drowned City guide", url: "https://www.method.gg/wow-forever/dungeons/the-drowned-city" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
