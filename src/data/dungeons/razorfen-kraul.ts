import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "razorfen-kraul",
  name: "Razorfen Kraul",
  abbr: "RFK",
  isNew: false,
  levels: { min: 29, max: 38 },
  zone: "The Barrens",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Giant thorn-vine warren",
  estMinutes: [50, 75],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "A warren of giant thorn vines at the south end of the Barrens, home to the quilboar of the Razorfen and Death's Head tribes. Both factions have quests here, and an escort waits at the end.",
  atAGlance: [
    "Taking 'Blueleaf Tubers' in Ratchet? Grab the crate, command stick and manual next to Mebok Mizzyrix too, or you can't do it.",
    "The dungeon is a maze of thorn tunnels that pass over and under each other. Follow your tank and don't wander.",
    "Razorfen Groundshakers stun everyone near them. Kill them first in any pack.",
    "Kraul Bats near the end silence everyone close by for 10 seconds. Casters and healers keep their distance.",
    "Charlga Razorflank's Chain Bolt jumps between players, so spread out. Don't waste DoTs on her: her Purity wipes them.",
    "After Charlga, escort Willix the Importer out for easy XP.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Charlga Razorflank, the last boss.",
  },
  tags: ["escort", "rare-spawn", "optional-bosses"],

  gettingThere: {
    entrance: {
      zone: "The Barrens",
      subzone: "Razorfen Kraul thicket, near the Great Lift",
      coords: [43, 90],
      description:
        "Razorfen Kraul is the huge thicket of thorn vines at the very south of the Barrens, near the Great Lift down to Thousand Needles. Walk into the brambles and follow the path to the portal.",
    },
    flightPaths: {
      alliance: "Theramore Isle, Dustwallow Marsh (then a long ride)",
      horde: "Camp Taurajo, The Barrens",
    },
    routes: [
      {
        faction: "horde",
        from: "Orgrimmar",
        steps: [
          "Fly to Camp Taurajo in the southern Barrens. If you don't have it yet, fly to the Crossroads and ride south.",
          "From Camp Taurajo, follow the road south toward the Great Lift.",
          "Razorfen Kraul is the giant thorn thicket at the very south of the Barrens (43, 90). Follow the path into the brambles to the portal.",
        ],
      },
      {
        faction: "alliance",
        from: "Stormwind",
        steps: [
          "Take the boat from Stormwind Harbor to Auberdine.",
          "Take the boat from Auberdine to Menethil Harbor.",
          "Take the boat from Menethil Harbor to Theramore Isle.",
          "Ride west out of Dustwallow Marsh into the Barrens, then south-west to the thorn thicket at the bottom of the zone (43, 90). Keep well away from Camp Taurajo.",
        ],
      },
    ],
    warnings: [
      "Alliance: the Barrens is Horde land. Camp Taurajo's guards attack on sight, so ride around it.",
    ],
  },

  requirements: [
    {
      kind: "item",
      name: "Crate with Holes, Snufflenose Command Stick and Snufflenose Owner's Manual",
      itemId: 5880,
      mandatory: false,
      unlocks: "Lets you summon a Snufflenose Gopher inside the dungeon to dig up Blueleaf Tubers.",
      howToGet: "Pick up all three next to Mebok Mizzyrix in Ratchet when you take 'Blueleaf Tubers'.",
    },
  ],

  mechanics: [
    {
      kind: "item",
      title: "Snufflenose Gopher (Blueleaf Tubers)",
      description:
        "Inside the dungeon, use the Crate with Holes to call a Snufflenose Gopher. Then use the Snufflenose Command Stick on it and it sniffs out Blueleaf Tubers for you. You need 6.",
      stepId: "s2",
      optional: true,
    },
    {
      kind: "unlock",
      title: "Agathelos's seal",
      description:
        "Agathelos the Raging is sealed in by a Death's Head Seer and two Ward Guardians. Kill all three to free him, then fight him.",
      stepId: "s8",
    },
    {
      kind: "escort",
      title: "Willix the Importer",
      description:
        "Willix waits in a tent near Charlga Razorflank. Talk to him to start the escort, then stay close while he walks out through the dungeon. If you get too far from him, the quest fails. Check that it shows complete before you leave, then turn it in just outside the portal.",
      stepId: "s11",
      optional: true,
    },
    {
      kind: "environment",
      title: "Bramble maze",
      description:
        "The dungeon is a maze of thorn tunnels, and some paths pass over or under others. It's easy to take a wrong turn, so stay with your group.",
    },
  ],

  quests: [
    {
      id: 1142,
      name: "Mortality Wanes",
      faction: "alliance",
      minLevel: 25,
      giver: "Heralath Fallowbrook, lying on the ground near Charlga Razorflank",
      giverNpcId: 4510,
      startsInside: true,
      shareable: true,
      objectives: ["Find Treshala's Pendant"],
      turnIn: "Treshala Fallowbrook, Tradesmen's Terrace, Darnassus",
      xp: 7250,
      notes:
        "Any quilboar in the dungeon can drop the pendant. Heralath is near the end, so kill the quilboar around Charlga's camp after you talk to him.",
    },
    {
      id: 1101,
      name: "The Crone of the Kraul",
      faction: "alliance",
      minLevel: 29,
      giver: "Falfindel Waywarder, Thalanaar (Feralas, on the Thousand Needles border)",
      giverNpcId: 4048,
      shareable: false,
      prerequisite:
        "First do 'Lonebrow's Journal': click Henrig Lonebrow's Journal beside a dead dwarf at the bottom of the Great Lift in Thousand Needles, and bring it to Falfindel.",
      objectives: ["Loot Razorflank's Medallion from Charlga Razorflank"],
      turnIn: "Falfindel Waywarder",
      xp: 7950,
    },
    {
      id: 1701,
      name: "Fire Hardened Mail",
      faction: "alliance",
      minLevel: 20,
      giver: "Furen Longbeard, Dwarven District, Stormwind",
      giverNpcId: 5413,
      shareable: false,
      prerequisite:
        "Warrior chain from Wu Shen in Stormwind: talk to Yorus Barleybrew in Lakeshire, then bring the Cask of Scalder from Rethban Caverns within an hour. Furen then offers this quest.",
      objectives: [
        "Loot the Vial of Phlogiston from Roogug",
        "Also collect a Galvanized Horn (Chimaera Matriarch, Stonetalon), 12 Charred Horns (young chimaeras, Stonetalon) and 50 Scorched Spider Fangs (cave spiders, Wetlands)",
      ],
      turnIn: "Furen Longbeard",
      notes: "Warrior only. It leads on to the Fire Hardened armor pieces.",
    },
    {
      id: 1109,
      name: "Going, Going, Guano!",
      faction: "horde",
      minLevel: 30,
      giver: "Master Apothecary Faranell, The Apothecarium, Undercity",
      giverNpcId: 2055,
      shareable: true,
      objectives: ["Loot 1 Kraul Guano from a Kraul Bat or Greater Kraul Bat"],
      turnIn: "Master Apothecary Faranell",
      xp: 6950,
      notes: "Finishing it unlocks 'Hearts of Zeal' for Scarlet Monastery. The bats live in the caves past Overlord Ramtusk.",
    },
    {
      id: 1102,
      name: "A Vengeful Fate",
      faction: "horde",
      minLevel: 29,
      giver: "Auld Stonespire, Lower Rise, Thunder Bluff",
      giverNpcId: 4451,
      shareable: true,
      objectives: ["Loot Razorflank's Heart from Charlga Razorflank"],
      turnIn: "Auld Stonespire",
      xp: 8500,
    },
    {
      id: 6522,
      name: "An Unholy Alliance",
      faction: "horde",
      minLevel: 28,
      giver: "Small Scroll, dropped by Charlga Razorflank",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Small Scroll to Varimathras in Undercity"],
      turnIn: "Varimathras, beside Sylvanas in Undercity",
      xp: 5900,
    },
    {
      id: 1838,
      name: "Brutal Armor",
      faction: "horde",
      minLevel: 20,
      giver: "Thun'grim Firegaze, in the hills east of the Crossroads",
      giverNpcId: 5878,
      shareable: false,
      prerequisite:
        "Warrior chain from Sorek in Orgrimmar: talk to Ruga Ragetotem at Camp Taurajo and bring her 5 Twitching Antennae from the silithids south of town. Then talk to Thun'grim.",
      objectives: [
        "Loot the Vial of Phlogiston from Roogug",
        "Also collect 10 Iron Bars, 10 Powdered Azurite (Hillsbrad Miners, Azurelode Mine) and 15 Smoky Iron Ingots (Windshear kobolds, Stonetalon)",
      ],
      turnIn: "Thun'grim Firegaze",
      notes: "Warrior only. It leads on to more armor quests.",
    },
    {
      id: 1221,
      name: "Blueleaf Tubers",
      faction: "both",
      minLevel: 20,
      giver: "Mebok Mizzyrix, Ratchet",
      giverNpcId: 3446,
      shareable: false,
      objectives: ["Collect 6 Blueleaf Tubers with the help of a Snufflenose Gopher"],
      turnIn: "Mebok Mizzyrix",
      xp: 5000,
      notes:
        "Pick up the Crate with Holes, Snufflenose Command Stick and Snufflenose Owner's Manual next to Mebok before you leave Ratchet.",
    },
    {
      id: 1144,
      name: "Willix the Importer",
      faction: "both",
      minLevel: 22,
      giver: "Willix the Importer, in a tent near Charlga Razorflank",
      giverNpcId: 4508,
      startsInside: true,
      shareable: false,
      objectives: ["Escort Willix the Importer out of Razorfen Kraul"],
      turnIn: "Willix the Importer, just outside the portal",
      xp: 7250,
    },
  ],

  route: [
    {
      id: "s1",
      title: "Thorn thicket",
      kind: "entrance",
      text:
        "Sort out your quests before you come: Ratchet for 'Blueleaf Tubers' and its three items, Thunder Bluff and Undercity for Horde, Thalanaar for Alliance, and the warrior chains. Then walk into the thorn thicket and follow the path to the portal.",
      objectives: [
        {
          text: "Have Blueleaf Tubers plus the crate, command stick and manual (Mebok Mizzyrix, Ratchet)",
          quest: "Blueleaf Tubers",
        },
        { text: "Have A Vengeful Fate (Auld Stonespire, Thunder Bluff)", quest: "A Vengeful Fate" },
        { text: "Have Going, Going, Guano! (Master Apothecary Faranell, Undercity)", quest: "Going, Going, Guano!" },
        { text: "Have The Crone of the Kraul (Falfindel Waywarder, Thalanaar)", quest: "The Crone of the Kraul" },
        { text: "Warriors: have Fire Hardened Mail (Furen Longbeard, Stormwind)", quest: "Fire Hardened Mail", optional: true },
        { text: "Warriors: have Brutal Armor (Thun'grim Firegaze, near the Crossroads)", quest: "Brutal Armor", optional: true },
      ],
    },
    {
      id: "s2",
      title: "Roogug",
      kind: "boss",
      text:
        "Follow the bramble tunnel in from the portal. Roogug, the first boss, stands with a Death's Head Seer and calls up an Earth Rumbler. Mark targets before the pull (raid icons over their heads) so everyone knows the kill order. Once you're inside, summon your gopher and dig up tubers as you go.",
      bossIds: ["roogug"],
      objectives: [
        { text: "Loot the Vial of Phlogiston from Roogug", quest: "Fire Hardened Mail" },
        { text: "Loot the Vial of Phlogiston from Roogug", quest: "Brutal Armor" },
        { text: "Summon the Snufflenose Gopher and start finding Blueleaf Tubers", quest: "Blueleaf Tubers" },
      ],
      warnings: [
        "Razorfen Geomancers also summon Earth Rumblers and cast Lightning Bolt. Stun or kill them before the summon finishes.",
      ],
    },
    {
      id: "s3",
      title: "Aggem Thorncurse",
      kind: "boss",
      text:
        "Carry on deeper into the brambles. Aggem Thorncurse, a quilboar beastmaster, keeps calling boar spirits to help him. Clear the packs around him first so you fight him alone.",
      bossIds: ["aggem-thorncurse"],
    },
    {
      id: "s4",
      title: "Death Speaker Jargba",
      kind: "boss",
      text:
        "Next is Death Speaker Jargba, with a Death's Head Acolyte and a Razorfen Groundshaker beside him. He can take over a player's mind, so the healer and casters should stay back from him.",
      bossIds: ["death-speaker-jargba"],
      warnings: ["The Groundshaker's Ground Tremor stuns everyone around it for 2 seconds. Kill it early."],
    },
    {
      id: "s5",
      title: "Overlord Ramtusk",
      kind: "boss",
      text:
        "Overlord Ramtusk hits hard and fights with two Razorfen Spearhides. Crowd-control (CC) the Spearhides if you can, so they sit out the fight; if not, kill them one at a time.",
      bossIds: ["overlord-ramtusk"],
      warnings: [
        "Spearhides spin up before Whirling Barrage. Melee step away when you see the spin, and keep them away from the healer.",
      ],
    },
    {
      id: "s6",
      title: "Plateaus",
      kind: "boss",
      text:
        "Past Ramtusk, check the plateaus ahead. The rare Earthcaller Halmgar stands on one of them in some runs. If he's up, kill him for his loot.",
      bossIds: ["earthcaller-halmgar"],
      optional: true,
    },
    {
      id: "s7",
      title: "Bat caves",
      kind: "trash",
      text:
        "The route carries on into a cave complex. Kraul Bats and Greater Kraul Bats live here, and they drop the Kraul Guano for the Horde quest.",
      objectives: [{ text: "Loot 1 Kraul Guano from a bat", quest: "Going, Going, Guano!" }],
      warnings: [
        "Bats silence everyone within about 10 yards for 10 seconds. Casters and healers stay back. Paladin tanks may struggle to hold them, so DPS watch your threat.",
      ],
    },
    {
      id: "s8",
      title: "Agathelos the Raging",
      kind: "boss",
      text:
        "Agathelos is sealed in by a Death's Head Seer and two Ward Guardians. Kill those three to free him, then fight the boar. He hits very hard, so the tank should have a potion or healthstone ready.",
      bossIds: ["agathelos-the-raging"],
      objectives: [{ text: "Kill the Death's Head Seer and both Ward Guardians to break the seal" }],
    },
    {
      id: "s9",
      title: "Blind Hunter",
      kind: "boss",
      text:
        "If the rare Blind Hunter is up, it waits at the far end of the cave complex. Clear the bats around it first so you don't pull extras during the fight.",
      bossIds: ["blind-hunter"],
      optional: true,
    },
    {
      id: "s10",
      title: "Charlga's camp",
      kind: "boss",
      text:
        "Charlga Razorflank lives in a hut at the top of a ramp. Clear her camp first. Then have someone pull her and step out of her sight (a line-of-sight pull) so she follows them down, and tank her on the ramp. Heralath Fallowbrook lies on the ground nearby with an Alliance quest.",
      bossIds: ["charlga-razorflank"],
      objectives: [
        { text: "Accept Mortality Wanes from Heralath Fallowbrook", quest: "Mortality Wanes" },
        { text: "Kill quilboar until Treshala's Pendant drops", quest: "Mortality Wanes" },
        { text: "Loot Razorflank's Medallion", quest: "The Crone of the Kraul" },
        { text: "Loot Razorflank's Heart", quest: "A Vengeful Fate" },
        { text: "Loot the Small Scroll to start the quest", quest: "An Unholy Alliance" },
      ],
      warnings: ["Chain Bolt jumps from player to player. Spread out, and don't bother with DoTs: she cleanses them."],
    },
    {
      id: "s11",
      title: "Escort Willix out",
      kind: "exit",
      text:
        "Willix the Importer waits in a tent near Charlga. Talk to him to start the escort, then stay close as he walks out of the dungeon. Make sure the quest shows complete before you step through the portal, then turn it in just outside.",
      objectives: [
        { text: "Accept Willix the Importer", quest: "Willix the Importer" },
        { text: "Escort Willix out and turn him in outside the portal", quest: "Willix the Importer" },
        { text: "Turn in Blueleaf Tubers in Ratchet", quest: "Blueleaf Tubers" },
        { text: "Turn in A Vengeful Fate in Thunder Bluff", quest: "A Vengeful Fate" },
        { text: "Take the Small Scroll to Varimathras in Undercity", quest: "An Unholy Alliance" },
        { text: "Turn in Going, Going, Guano! in Undercity", quest: "Going, Going, Guano!" },
        { text: "Turn in The Crone of the Kraul at Thalanaar", quest: "The Crone of the Kraul" },
        { text: "Turn in Mortality Wanes in Darnassus", quest: "Mortality Wanes" },
      ],
    },
  ],

  bosses: [
    {
      id: "roogug",
      name: "Roogug",
      level: "28 Elite",
      creatureType: "Humanoid (quilboar shaman)",
      kind: "boss",
      location: "The first area past the portal",
      summary: "A quilboar shaman with a Death's Head Seer and a summoned Earth Rumbler. Three targets at once is the hard part.",
      abilities: [
        {
          name: "Lightning Bolt",
          description: "A Nature bolt at his current target.",
          danger: "low",
          counter: "Interrupt it when you can.",
        },
        {
          name: "Summon Earth Rumbler",
          description: "Calls an earth elemental to fight for him.",
          danger: "medium",
          counter: "Kill or CC it, so the tank isn't holding three enemies at once.",
        },
      ],
      adds: "A Death's Head Seer, plus the Earth Rumbler he summons.",
      strategy: [
        "Mark the targets. The Death's Head Seer is the most dangerous, so it dies first.",
        "CC adds if you can (for example Polymorph) and focus Roogug. Without CC, kill the Seer, then the Rumbler, then Roogug.",
        "Healer waits a moment before healing, so the adds don't run at you.",
      ],
      roles: {
        tank: "Use your area threat moves to keep all three on you.",
      },
    },
    {
      id: "aggem-thorncurse",
      name: "Aggem Thorncurse",
      level: "30 Elite",
      creatureType: "Humanoid (quilboar beastmaster)",
      kind: "boss",
      location: "Deeper in the bramble tunnels",
      summary: "A quilboar beastmaster who keeps summoning weak boar spirits and heals with Chain Heal.",
      abilities: [
        {
          name: "Summon Boar Spirit",
          description: "Calls a boar spirit again and again. Spirits have very little health.",
          danger: "low",
          counter: "DPS kill each spirit right away. The tank taunts any that run at the healer.",
        },
        {
          name: "Chain Heal",
          description: "Heals himself and his allies.",
          danger: "medium",
          counter: "Interrupt it.",
        },
      ],
      strategy: [
        "Clear the packs around him so you fight him alone.",
        "Tank builds threat on Aggem himself, not the spirits.",
        "DPS switch to each boar spirit, then back to Aggem.",
        "Healer: if a spirit comes for you, run to the tank so melee can kill it.",
      ],
    },
    {
      id: "death-speaker-jargba",
      name: "Death Speaker Jargba",
      level: "30 Elite",
      creatureType: "Humanoid (quilboar shadow caster)",
      kind: "boss",
      location: "Past Aggem Thorncurse",
      summary: "A shadow caster who mind controls players, with two dangerous adds.",
      abilities: [
        {
          name: "Dominate Mind",
          description: "Takes control of a random player and makes them attack the group.",
          danger: "high",
          counter: "Priests Dispel Magic it and shamans Purge it. Otherwise CC or stun the player, and don't use area attacks.",
        },
        {
          name: "Shadow Bolt",
          description: "Bolts at his target. If nobody stands in melee range, he casts it nonstop.",
          danger: "medium",
          counter: "Keep the tank and melee right on him.",
        },
      ],
      adds: "A Death's Head Acolyte and a Razorfen Groundshaker.",
      strategy: [
        "Kill the adds before Jargba. The Groundshaker's group stun makes it the top priority.",
        "Interrupt the Acolyte's Mana Burn while you work on the adds.",
        "Stun Jargba as often as you can to stop Dominate Mind.",
        "Healer and casters stay away from the Groundshaker and Jargba.",
      ],
    },
    {
      id: "overlord-ramtusk",
      name: "Overlord Ramtusk",
      level: "32 Elite",
      creatureType: "Humanoid (quilboar warrior)",
      kind: "boss",
      location: "Further along the route, before the plateaus",
      summary: "A hard-hitting quilboar warrior with two Spearhides whose spinning attack hurts everyone near them.",
      abilities: [
        {
          name: "Thunderclap",
          description: "Damages everyone in melee range and slows their movement and attacks.",
          danger: "medium",
        },
        {
          name: "Whirling Barrage (Spearhides)",
          description: "His two Spearhides spin and hit everyone around them. It can kill a healer quickly.",
          danger: "high",
          counter: "Melee step away when a Spearhide starts spinning. Keep them away from the healer and casters.",
        },
      ],
      adds: "Two Razorfen Spearhides.",
      strategy: [
        "Mark targets before the pull.",
        "CC the Spearhides and kill Ramtusk, or, without CC, kill the Spearhides one by one first.",
        "Tank pulls everything away from the healer and casters.",
        "Healer waits a moment before healing, then keeps an eye on anyone caught by a spin.",
      ],
    },
    {
      id: "earthcaller-halmgar",
      name: "Earthcaller Halmgar",
      level: "32 Elite",
      creatureType: "Humanoid (quilboar shaman)",
      kind: "rare",
      location: "On one of the plateaus after Overlord Ramtusk",
      summary: "A rare quilboar shaman with an Earth Rumbler and totems. Not a hard fight.",
      abilities: [
        {
          name: "Lightning Bolt",
          description: "Bolts at the main threat target.",
          danger: "low",
          counter: "Interrupt as many as you can.",
        },
        {
          name: "Earthbind Totem",
          description: "A totem that slows everyone nearby.",
          danger: "low",
          counter: "Kill totems right away; they have very little health.",
        },
        {
          name: "Summon Earth Rumbler",
          description: "Calls an earth elemental to help.",
          danger: "medium",
          counter: "A warlock can Banish it. Otherwise let the tank grab it, then kill it fast.",
        },
      ],
      strategy: [
        "Banish or kill the Rumbler first.",
        "Smash the totems as they drop.",
        "Interrupt Lightning Bolt and burn Halmgar down. The healer can help with damage here.",
      ],
    },
    {
      id: "agathelos-the-raging",
      name: "Agathelos the Raging",
      level: "33 Elite",
      creatureType: "Beast (boar)",
      kind: "boss",
      location: "Sealed in a pen in the cave complex",
      summary: "A huge boar that hits extremely hard. Keep the tank alive and keep hitting him if he seems to die early.",
      trigger: "Kill the Death's Head Seer and the two Ward Guardians that keep him sealed.",
      abilities: [
        {
          name: "Rushing Charge",
          description: "Charges a player. He opens the fight with it and uses it on people who stand away from him.",
          danger: "medium",
          counter: "Let the tank pull. Everyone, casters included, stays fairly close to him.",
        },
        {
          name: "Heavy melee",
          description: "His hits are big, and an unlucky crit can kill a tank who isn't at full health.",
          danger: "high",
          counter: "Tank keeps a potion or healthstone ready. Healer focuses the tank.",
        },
        {
          name: "Feign Death",
          description: "He may drop as if dead before his health reaches zero.",
          danger: "medium",
          counter: "Keep attacking, or he gets back up stronger.",
        },
        {
          name: "Enrage",
          description: "He enrages when he's close to death.",
          danger: "medium",
          counter: "Save cooldowns for the end.",
        },
      ],
      strategy: [
        "Kill the Seer and both Ward Guardians to break the seal.",
        "Tank pulls so the opening charge hits the tank.",
        "Healer heals the tank first and only tops off others when the tank is safe.",
        "If he falls over early, keep hitting him.",
      ],
    },
    {
      id: "blind-hunter",
      name: "Blind Hunter",
      level: "32 Elite",
      creatureType: "Beast (bat)",
      kind: "rare",
      location: "At the far end of the cave complex, past Agathelos",
      summary: "A rare giant bat that silences casters and stuns the tank.",
      abilities: [
        {
          name: "Sonic Burst",
          description: "Silences everyone near it for 10 seconds.",
          danger: "high",
          counter: "Casters and the healer stand well back. Dispel the silence if someone gets caught.",
        },
        {
          name: "Ravage",
          description: "Hits the tank and stuns them for 2 seconds.",
          danger: "medium",
          counter: "DPS ease off for a moment. Tank taunts it back after the stun.",
        },
      ],
      strategy: [
        "Kill the bats around it first.",
        "Tank moves it away from the casters and healer.",
        "Casters stay out of silence range, but not so far back that you pull more bats.",
      ],
    },
    {
      id: "charlga-razorflank",
      name: "Charlga Razorflank",
      level: "33 Elite",
      creatureType: "Humanoid (quilboar priestess)",
      kind: "final",
      location: "Her hut at the top of a ramp, at the end of the dungeon",
      summary: "The quilboar crone. Her Chain Bolt keeps hitting several people, and her Purity makes her briefly immune.",
      abilities: [
        {
          name: "Chain Bolt",
          description: "A bolt that hits her target and jumps to two more players. She casts it constantly.",
          danger: "high",
          counter: "Spread out. Hybrids help heal the extra damage.",
        },
        {
          name: "Purity",
          description: "For about 2 seconds she takes no damage, and it removes debuffs and DoTs from her. She keeps casting during it.",
          danger: "medium",
          counter: "Don't waste mana on DoTs or magic debuffs.",
        },
        {
          name: "Renew",
          description: "A heal over time on herself.",
          danger: "low",
        },
        {
          name: "Return to her hut",
          description: "Now and then she teleports back into her hut.",
          danger: "low",
          counter: "Tank grabs her again quickly.",
        },
      ],
      strategy: [
        "Clear her camp first.",
        "Pull her, then step out of sight so she comes down from the hut.",
        "Tank her in the middle of the ramp. Everyone else spreads out.",
        "Melee will take Chain Bolt hits, so the healer and any hybrids keep them up.",
      ],
      roles: {
        healer: "Stand away from everyone else so the bolt can't chain to you.",
        dps: "Ranged spread out. Skip DoTs and burn her with direct damage.",
      },
    },
  ],

  dangers: [
    {
      name: "Razorfen Groundshaker",
      threat: "Ground Tremor stuns everyone around it for 2 seconds, and its Earth Shock hits hard and interrupts casts.",
      counter: "Kill it first in every pack.",
    },
    {
      name: "Kraul Bat",
      npcId: 4538,
      where: "The caves past Overlord Ramtusk (Greater Kraul Bats too)",
      threat: "Sonic Burst silences everyone nearby for 10 seconds.",
      counter: "Casters and healers stay at least 10 yards away.",
    },
    {
      name: "Death's Head Priest",
      threat: "Shadow Bolts the tank and heals itself and its friends.",
      counter: "Interrupt or stun the heals. Line-of-sight pull it so it comes to you.",
    },
    {
      name: "Razorfen Geomancer",
      threat: "Casts Lightning Bolt and summons an Earth Rumbler.",
      counter: "Stun or kill it before the summon finishes. Pull it around a corner.",
    },
    {
      name: "Razorfen Defender",
      threat: "Shield Bash silences casters standing next to it.",
      counter: "Casters keep their distance.",
    },
    {
      name: "Razorfen Beastmaster",
      threat: "Poisoned Shot poisons a random player, and it summons a Tamed Hyena.",
      counter: "Shamans, paladins and priests remove the poison. Kill the hyena quickly.",
    },
  ],

  loot: [
    { itemId: 274155, name: "Geomancer Headdress", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "roogug" } },
    { itemId: 274152, name: "Roogug's Severed Head", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "roogug" } },
    { itemId: 274149, name: "Thornweaver Drape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "roogug" } },
    { itemId: 274158, name: "Death Prophet Spine", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "aggem-thorncurse" } },
    { itemId: 274159, name: "Thorncursed Grips", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "aggem-thorncurse" } },
    { itemId: 6681, name: "Thornspike", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "aggem-thorncurse" } },
    { itemId: 6685, name: "Death Speaker Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "death-speaker-jargba" } },
    { itemId: 6682, name: "Death Speaker Robes", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "death-speaker-jargba" } },
    { itemId: 2816, name: "Death Speaker Scepter", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "death-speaker-jargba" } },
    { itemId: 6687, name: "Corpsemaker", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "overlord-ramtusk" } },
    { itemId: 274161, name: "Quillord Mail Leggings", slot: "Legs", type: "Mail", source: { kind: "boss", bossId: "overlord-ramtusk" } },
    { itemId: 6686, name: "Tusken Helm", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "overlord-ramtusk" } },
    { itemId: 6688, name: "Whisperwind Headdress", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "earthcaller-halmgar" } },
    { itemId: 6689, name: "Wind Spirit Staff", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "earthcaller-halmgar" } },
    { itemId: 6690, name: "Ferine Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "agathelos-the-raging" } },
    { itemId: 274160, name: "Quilrager Throwing Axe", slot: "Thrown", type: "Thrown Weapon", source: { kind: "boss", bossId: "agathelos-the-raging" } },
    { itemId: 6691, name: "Swinetusk Shank", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "agathelos-the-raging" } },
    { itemId: 6697, name: "Batwing Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "blind-hunter" } },
    { itemId: 6696, name: "Nightstalker Bow", slot: "Ranged", type: "Bow", source: { kind: "boss", bossId: "blind-hunter" } },
    { itemId: 6695, name: "Stygian Bone Amulet", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "blind-hunter" } },
    { itemId: 6693, name: "Agamaggan's Clutch", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "charlga-razorflank" } },
    { itemId: 6694, name: "Heart of Agamaggan", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "charlga-razorflank" } },
    { itemId: 6692, name: "Pronged Reaver", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "charlga-razorflank" } },
    { itemId: 3569, name: "Vicar's Robe", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Death's Head Priest" } },
    { itemId: 6679, name: "Armor Piercer", slot: "Two-Hand", type: "Polearm", source: { kind: "trash", label: "Razorfen Spearhide" } },
    { itemId: 1488, name: "Avenger's Armor", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 2264, name: "Mantle of Thieves", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 2039, name: "Plains Ring", slot: "Finger", type: "Ring", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 4438, name: "Pugilist Bracers", slot: "Wrist", type: "Mail", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 1975, name: "Pysan's Old Greatsword", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 1976, name: "Slaghammer", slot: "Two-Hand", type: "Mace", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 2549, name: "Staff of the Shade", slot: "Two-Hand", type: "Staff", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 1727, name: "Sword of Decay", slot: "Main Hand", type: "Sword", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 776, name: "Vendetta", slot: "One-Hand", type: "Dagger", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 1978, name: "Wolfclaw Gloves", slot: "Hands", type: "Leather", source: { kind: "trash", label: "Trash (zone drop)" } },
  ],

  tips: [
    {
      role: "all",
      text: "Loot Charlga carefully. Besides her gear she drops Razorflank's Medallion, Razorflank's Heart, the Small Scroll, and a Tattered Note that's new in Forever.",
    },
    {
      role: "tank",
      text: "Pull Geomancers and Death's Head Priests around a corner (a line-of-sight pull) so they walk to you instead of casting from range.",
    },
    {
      role: "healer",
      text: "Bring poison and disease removal if your class has it. Beastmasters' Poisoned Shot needs cleansing.",
    },
    { role: "dps", text: "Interrupt Death's Head heals, the Acolyte's Mana Burn and Halmgar's Lightning Bolt." },
  ],

  sources: [
    { label: "Warcraft Tavern: Razorfen Kraul guide", url: "https://www.warcrafttavern.com/forever/guides/razorfen-kraul/" },
    { label: "Warcraft Tavern: Razorfen Kraul quests", url: "https://www.warcrafttavern.com/forever/guides/razorfen-kraul-quests/" },
    { label: "Method: Razorfen Kraul guide", url: "https://www.method.gg/wow-forever/dungeons/razorfen-kraul" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
