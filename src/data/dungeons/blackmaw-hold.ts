import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "blackmaw-hold",
  name: "Blackmaw Hold",
  abbr: "BMH",
  isNew: true,
  levels: { min: 55, max: 60 },
  zone: "Azshara",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Corrupted furbolg grove and a maze of caves",
  estMinutes: [90, 140],
  newPlayerDifficulty: 4,
  questFaction: "both",
  summary:
    "A sprawling furbolg stronghold in northern Azshara, overrun by the corrupted Blackmaw clan and Legashi satyrs. You start in an open forest grove with three bosses, then cross into a cave town of twisting tunnels with four more.",
  atAGlance: [
    "It's huge, even bigger than Blackrock Depths, and has no fixed route. Follow the route below, because the tunnels inside the Hold are easy to get lost in.",
    "Bring fear protection if you can (Tremor Totem, Fear Ward). Champions, Summoners, Withermaw and Varrox all fear, and getting feared into the next pack is how most groups wipe here.",
    "Bring poison and disease removal too. Headhunters, rat swarms, Bloated Grizzlies and Withermaw all stack damage-over-time effects (DoTs) on you.",
    "Big shortcut: from the ledge just inside the Hold, jump down with Slow Fall or a similar effect. You land at the Blackmaw Behemoth and skip most of the caves.",
    "Most quests come from Timbermaw furbolgs in Azshara, and some need Neutral reputation with Timbermaw Hold. Sort that out before the run.",
  ],
  legacy: {
    challenge: "Master Spelunker",
    requirement: "Kill Varrox Bleakhoof, the final boss.",
  },
  tags: ["long", "shortcut", "jump", "optional-bosses", "rare-spawn", "event"],

  gettingThere: {
    entrance: {
      zone: "Azshara",
      subzone: "Furbolg tunnel in northern Azshara",
      coords: [38.7, 33.4],
      description:
        "Find the furbolg tunnel that opens into the hills of northern Azshara at 38.7, 33.4, just west of Timbermaw Hold. Follow it a long way in. The portal is so deep that your map flips to Winterspring (66.6, 84.4), so don't turn back.",
    },
    flightPaths: {
      alliance: "Talrendis Point, Azshara (or Astranaar, Ashenvale)",
      horde: "Valormok, Azshara (or Splintertree Post, Ashenvale)",
    },
    routes: [
      {
        faction: "alliance",
        from: "Talrendis Point",
        steps: [
          "Fly to Talrendis Point in south-western Azshara. If you don't have that flight path yet, fly to Astranaar in Ashenvale and ride east into Azshara.",
          "From Talrendis Point, ride north-east to the furbolg tunnel at 38.7, 33.4.",
          "Follow the tunnel all the way to the portal.",
        ],
      },
      {
        faction: "horde",
        from: "Valormok",
        steps: [
          "Fly to Valormok in western Azshara. If you don't have that flight path yet, fly to Splintertree Post in Ashenvale and ride east into Azshara.",
          "From Valormok, ride north-east to the furbolg tunnel at 38.7, 33.4.",
          "Follow the tunnel all the way to the portal.",
        ],
      },
    ],
  },

  requirements: [
    {
      kind: "other",
      name: "Neutral reputation with Timbermaw Hold",
      mandatory: false,
      unlocks: "The Twin Bears, A Lost Memento and the quest chain that leads to Blackmaw Reclamation.",
      howToGet:
        "Raise your Timbermaw Hold standing before the run. Once you've turned in Blackmaw Pouches once, it becomes a repeatable quest that gives Timbermaw reputation.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Bonesnout's Profane Bulwark",
      description:
        "Bonesnout starts with four stacks of Profane Bulwark, which block 100% of the damage you deal to him. Four Legashi Ritualists stand around the thicket. Each one you kill removes a stack (25%).",
      stepId: "s4",
    },
    {
      kind: "event",
      title: "Elder Bramblesnap's ritual",
      description:
        "The Unbound Spirit and its three Profane Totems start out immune. Talk to Elder Bramblesnap to begin. He channels on one totem at a time, and only that totem can be damaged. Ethereal spiders, wolves and bears keep spawning and go after him. When all three totems break, the spirit attacks.",
      stepId: "s6",
      optional: true,
    },
    {
      kind: "item",
      title: "Flesh-Eating Lasher",
      description:
        "A Flesh-Eating Lasher sits by a pond north of Bloodmane's chamber. Trade it Fel-Tainted Flesh, which drops all over the dungeon, for Regurgitated Seed Pods. Pods mostly hold high-level herbs, and sometimes a Wilted Lashling Bud that gives you the Wilted Lashling pet.",
      stepId: "s8",
      optional: true,
    },
    {
      kind: "environment",
      title: "The drop to Varrox and the air current out",
      description:
        "South of the Behemoth arena, a sparkling hole drops you into a pool right in front of Varrox Bleakhoof. To get back out, swim to the glittering spot in the pool and jump, and a rising air current carries you up to the arena.",
      stepId: "s11",
    },
  ],

  quests: [
    {
      id: 92065,
      name: "Blackmaw Reclamation",
      faction: "both",
      minLevel: 47,
      giver: "Gatekeeper Rageroar, Ursolan, Azshara (42.1, 20.2)",
      giverNpcId: 236573,
      shareable: true,
      prerequisite:
        "Needs Neutral reputation with Timbermaw Hold and a long chain across Azshara and Felwood. It starts with Ekkal near the Ruins of Eldarath (41.9, 38.9) and runs through Report to Rageroar, Missing Blackmaw Scouts, Thinning Their Forces, Master Feardred, Return to Rageroar, Timbermaw Reinforcements, Chieftain Bloodmaw and Blackmaw Counter-Offensive.",
      objectives: ["Kill Varrox Bleakhoof and bring his head to Gatekeeper Rageroar"],
      xp: 13200,
    },
    {
      id: 92069,
      name: "Claws That Rend, Tusks that Gore",
      faction: "both",
      minLevel: 45,
      giver: "Ogtinc, near the Ruins of Eldarath, Azshara (42.4, 42.7)",
      giverNpcId: 8405,
      shareable: true,
      objectives: [
        "Loot the Claws of the Great Bear from Withermaw",
        "Loot the Tusks of the Unbroken from Bonesnout the Unbroken",
      ],
      xp: 12400,
    },
    {
      id: 92066,
      name: "The Twin Bears",
      faction: "both",
      minLevel: 47,
      giver: "Lorekeeper Nok, Ursolan, Azshara (41.4, 20.0)",
      giverNpcId: 249853,
      shareable: true,
      prerequisite: "Needs Neutral reputation with Timbermaw Hold.",
      objectives: [
        "Find the Totem of Ursol in Elder Shaman Bloodmane's chamber",
        "Find the Totem of Ursoc just outside the Blackmaw Behemoth and Clawbert arena",
      ],
      xp: 11300,
    },
    {
      id: 96246,
      name: "Blackmaw Pouches",
      faction: "both",
      minLevel: 55,
      giver: "Ekkal, near the Ruins of Eldarath, Azshara (41.9, 38.9)",
      giverNpcId: 235903,
      shareable: false,
      objectives: ["Collect 5 Blackmaw Pouches"],
      xp: 13200,
      notes:
        "Any enemy in the dungeon can drop a pouch. Pouches can be traded to party members or bought on the Auction House. After your first turn-in, the quest becomes repeatable for Timbermaw Hold reputation.",
    },
    {
      id: 92070,
      name: "A Lost Memento",
      faction: "both",
      minLevel: 47,
      giver: "Feathered Charm Necklace, a drop from satyrs and imps inside the dungeon",
      startsInside: true,
      shareable: false,
      prerequisite: "Needs Neutral reputation with Timbermaw Hold.",
      objectives: ["Return the Feathered Charm Necklace to its owner"],
      turnIn: "Unele, Azshara (43.2, 18.1)",
      xp: 11300,
      notes: "Impaan the Imprisoner and Varrox Bleakhoof can drop the necklace too.",
    },
    {
      id: 92067,
      name: "Feeding Time!",
      faction: "both",
      minLevel: 45,
      giver: "Flesh-Eating Lasher, by a pond between Bloodmane's chamber and the Behemoth arena",
      giverNpcId: 249717,
      startsInside: true,
      shareable: false,
      objectives: ["Bring Fel-Tainted Flesh to the Flesh-Eating Lasher"],
      rewards: [{ itemId: 249900, name: "Regurgitated Seed Pod" }],
      notes:
        "Repeatable. Fel-Tainted Flesh drops from enemies all through the dungeon. The pods give herbs and have a small chance to hold a Wilted Lashling Bud (a pet).",
    },
    {
      name: "Get to the Roots of It",
      faction: "both",
      minLevel: 45,
      giver:
        "Alliance: Mathrengyl Bearwalker, Cenarion Enclave, Darnassus (35.3, 8.4). Horde: Nara Wildmane, Elder Rise, Thunder Bluff (75.7, 31.0).",
      shareable: true,
      prerequisite:
        "Start with Beneath Nordrassil in Azshara. Alliance get it from Commander Truesong (11.8, 78.3), who sends you to Mathrengyl. Horde get it from Jediga (22.5, 51.5), who sends you to Nara.",
      objectives: ["Gather 10 Nordrassil Root Caps in the cave town of Blackmaw Hold"],
      xp: 11300,
      notes: "Each faction has its own copy of this quest with its own giver (quest ID 92344 for Alliance, 92343 for Horde).",
    },
    {
      name: "Blackmaw Magic",
      faction: "both",
      minLevel: 52,
      giver:
        "Alliance: Archmage Timear, Dalaran, Alterac Mountains (15.4, 73.9). Horde: Muln Earthfury, Skywatcher Plateau, Mulgore (33.4, 22.5).",
      shareable: true,
      objectives: ["Loot the Blackmaw Ritual Totem from Elder Shaman Bloodmane"],
      notes:
        "Each faction has its own copy of this quest (quest ID 97173 for Alliance, 97198 for Horde). The Alliance one is worth 12,800 XP and the Horde one 16,100 XP.",
    },
    {
      name: "The Reliquary of Tyr",
      faction: "horde",
      minLevel: 50,
      giver: "Knight of Mourning, Tirisfal Glades",
      prerequisite: "Paladins only. It follows The Knight of Mourning, which the same NPC gives you.",
      objectives: ["Loot the Reliquary of Tyr from Elder Shaman Bloodmane"],
      xp: 13550,
    },
  ],

  route: [
    {
      id: "s1",
      title: "Blackmaw Grove",
      kind: "entrance",
      text:
        "You start in Blackmaw Grove, an open furbolg village where you can ride your mount. Almost every quest here starts outside the dungeon, so pick them up before you come. Loot every enemy on the way: anything can drop Blackmaw Pouches and Fel-Tainted Flesh.",
      objectives: [
        { text: "Have Blackmaw Reclamation from Gatekeeper Rageroar (Ursolan)", quest: "Blackmaw Reclamation" },
        { text: "Have The Twin Bears from Lorekeeper Nok (Ursolan)", quest: "The Twin Bears" },
        { text: "Have Claws That Rend, Tusks that Gore from Ogtinc", quest: "Claws That Rend, Tusks that Gore" },
        { text: "Have Blackmaw Pouches from Ekkal", quest: "Blackmaw Pouches" },
        { text: "Have Get to the Roots of It (Darnassus or Thunder Bluff)", quest: "Get to the Roots of It" },
        { text: "Have Blackmaw Magic (Dalaran or Mulgore)", quest: "Blackmaw Magic" },
        { text: "Horde paladins: have The Reliquary of Tyr", quest: "The Reliquary of Tyr", optional: true },
        { text: "Collect 5 Blackmaw Pouches from any enemies as you go", quest: "Blackmaw Pouches" },
      ],
    },
    {
      id: "s2",
      title: "Defiled Peak",
      kind: "boss",
      text:
        "Right after the entrance, head east and climb the spiral path up to the Defiled Peak. Impaan the Imprisoner, a satyr, waits at the top. After he dies, look around for Mopes, a rare imp that sometimes appears. Then go back down to the main path.",
      bossIds: ["impaan-the-imprisoner", "mopes"],
      objectives: [
        {
          text: "Satyrs and imps can drop the Feathered Charm Necklace. Click it to start the quest",
          quest: "A Lost Memento",
          optional: true,
        },
      ],
      optional: true,
    },
    {
      id: "s3",
      title: "Festering Grotto",
      kind: "boss",
      text:
        "Back on the main path, keep going east to the Festering Grotto. This cave is full of rats, satyrs and Bloated Grizzlies, and Withermaw, a giant rotting bear, patrols inside. Clear the cave before you pull him. The Tunnelweb Matriarch, a stealthed rare, may be hiding in here too.",
      bossIds: ["withermaw", "tunnelweb-matriarch"],
      objectives: [{ text: "Loot the Claws of the Great Bear from Withermaw", quest: "Claws That Rend, Tusks that Gore" }],
      warnings: [
        "Bloated Grizzlies explode when they die. Everyone except the tank backs out of melee range as one gets low.",
        "Legashi Plaguebringers summon rat swarms, and you can't interrupt the cast. Kill them first or crowd-control (CC) them.",
      ],
    },
    {
      id: "s4",
      title: "Bonesnout's Thicket",
      kind: "boss",
      text:
        "Leave the grotto and take the path down to the south-east into Bonesnout's Thicket. Bonesnout the Unbroken, a huge boar, patrols here behind a shield. Hunt down the four Legashi Ritualists around the thicket first, then fight him. The Moontouched Wanderer, a rare owlbeast, sometimes spawns in the far south-east corner.",
      bossIds: ["bonesnout-the-unbroken", "moontouched-wanderer"],
      objectives: [
        { text: "Kill the 4 Legashi Ritualists to strip Bonesnout's shield" },
        { text: "Loot the Tusks of the Unbroken from Bonesnout", quest: "Claws That Rend, Tusks that Gore" },
      ],
      warnings: [
        "Watch Bonesnout's patrol while you hunt the Ritualists. If he walks into you with his shield still up, you can't hurt him.",
      ],
    },
    {
      id: "s5",
      title: "Into the Hold",
      kind: "travel",
      text:
        "Cross the hanging bridge on the thicket's east edge into Blackmaw Hold itself: a cave town of narrow, winding tunnels stacked on several levels. Nordrassil Root Caps grow in here. Sabella No-Eyes, a blind rare, can also turn up in the dungeon, but nobody has pinned down where yet.",
      bossIds: ["sabella-no-eyes"],
      objectives: [{ text: "Gather 10 Nordrassil Root Caps in the cave town", quest: "Get to the Roots of It" }],
      shortcuts: [
        {
          kind: "jump",
          text: "Walk to the ledge straight ahead of the Hold's entrance and jump down with Slow Fall or a similar effect (the Skyborne racial Walk on Air works too) so you land safely. You land at the Blackmaw Behemoth and skip most of the Hold. You can still kill the skipped bosses on your way back out.",
          toStep: "s10",
        },
      ],
    },
    {
      id: "s6",
      title: "Unbound Spirit's clearing",
      kind: "boss",
      text:
        "From the Hold's entrance, go left along the winding tunnel and cross the bridge made from a hollow tree trunk. Keep going until a side passage leads south into a clearing. The Unbound Spirit is here with a friendly furbolg, Elder Bramblesnap. Talk to him when your group is ready.",
      bossIds: ["unbound-spirit"],
      warnings: [
        "Ethereal spiders, wolves and bears keep spawning during the ritual. The tank has to grab them fast, before they hurt the Elder or the healer.",
      ],
      optional: true,
    },
    {
      id: "s7",
      title: "Bloodmane's chamber",
      kind: "boss",
      text:
        "Go back to the main tunnel and keep heading east and downhill with the wall on your right. You come out in a wide chamber full of Blackmaw Devotees. Clear them, then pull Elder Shaman Bloodmane. The Totem of Ursol is in this room.",
      bossIds: ["elder-shaman-bloodmane"],
      objectives: [
        { text: "Loot the Blackmaw Ritual Totem from Bloodmane", quest: "Blackmaw Magic" },
        { text: "Pick up the Totem of Ursol in this chamber", quest: "The Twin Bears" },
        { text: "Horde paladins: loot the Reliquary of Tyr from Bloodmane", quest: "The Reliquary of Tyr", optional: true },
      ],
    },
    {
      id: "s8",
      title: "Lasher's pond",
      kind: "travel",
      text:
        "Leave the chamber through the far side and head north. A Flesh-Eating Lasher waits by a pond, marked with a blue \"?\" because its quest is repeatable. Hand it the Fel-Tainted Flesh you've collected.",
      objectives: [
        { text: "Trade Fel-Tainted Flesh for Regurgitated Seed Pods (repeatable)", quest: "Feeding Time!", optional: true },
      ],
    },
    {
      id: "s9",
      title: "The ramp",
      kind: "trash",
      text:
        "Keep going north and down a ramp. A rare wolvar shaman, Gortek the Apprentice, sometimes shows up near it. At the bottom of the ramp, turn right.",
      bossIds: ["gortek-the-apprentice"],
    },
    {
      id: "s10",
      title: "Behemoth's arena",
      kind: "boss",
      text:
        "Turn right into the arena. Before you pull, grab the Totem of Ursoc just outside it. Blackmaw Behemoth and Clawbert fight as a pair: a hulking brute and a small furbolg shaman. If you took the ledge jump, this is where you land.",
      bossIds: ["blackmaw-behemoth-and-clawbert"],
      objectives: [{ text: "Pick up the Totem of Ursoc just outside the arena", quest: "The Twin Bears" }],
    },
    {
      id: "s11",
      title: "Varrox's pool",
      kind: "boss",
      text:
        "Behind the arena, to the south, there's a sparkling hole in the floor. Jump in and you splash down in a large pool, face to face with Varrox Bleakhoof, the final boss. Behind him lies one of the ways into The Barrow Deeps raid.",
      bossIds: ["varrox-bleakhoof"],
      objectives: [{ text: "Loot the Head of Varrox Bleakhoof", quest: "Blackmaw Reclamation" }],
      warnings: [
        "Tank Varrox near the edge of the room, so the pools left by his explosions end up out of everyone's way.",
      ],
    },
    {
      id: "s12",
      title: "Ride the air current out",
      kind: "exit",
      text:
        "To leave, swim to the glittering spot in the pool and jump: a rising air current lifts you back up to the Behemoth arena. Then walk out the way you came. If you used the ledge jump, kill Bloodmane and the Unbound Spirit on the way. Then turn in your quests around Azshara and in your capital cities.",
      objectives: [
        { text: "Turn in Blackmaw Reclamation to Gatekeeper Rageroar at Ursolan", quest: "Blackmaw Reclamation" },
        { text: "Turn in The Twin Bears to Lorekeeper Nok at Ursolan", quest: "The Twin Bears" },
        { text: "Bring the necklace to Unele (43.2, 18.1)", quest: "A Lost Memento" },
        { text: "Turn in Claws That Rend, Tusks that Gore to Ogtinc", quest: "Claws That Rend, Tusks that Gore" },
        { text: "Turn in Blackmaw Pouches to Ekkal", quest: "Blackmaw Pouches" },
        { text: "Turn in Get to the Roots of It in Darnassus or Thunder Bluff", quest: "Get to the Roots of It" },
        { text: "Turn in Blackmaw Magic in Dalaran or Mulgore", quest: "Blackmaw Magic" },
        { text: "Horde paladins: take the Reliquary of Tyr back to Tirisfal Glades", quest: "The Reliquary of Tyr", optional: true },
      ],
    },
  ],

  bosses: [
    {
      id: "impaan-the-imprisoner",
      name: "Impaan the Imprisoner",
      creatureType: "Satyr",
      kind: "optional",
      location: "Top of the Defiled Peak, up the spiral path east of the entrance",
      summary: "A satyr who hides behind imps. While they live he barely takes damage, so the fight is all about killing them fast.",
      abilities: [
        {
          name: "Imps!!",
          description: "He yells it and instantly summons 3 imps. While they're alive, Impaan takes 99% less damage.",
          danger: "high",
          counter: "Switch to the imps the moment they appear, then go back to Impaan.",
        },
        {
          name: "Imp-named Shadow Bolts",
          description:
            "A stream of interruptible shadow bolts on the tank, with joke names like Impalpable Shadowbolt. They all do the same thing.",
          danger: "medium",
          counter: "Interrupt as many as you can.",
        },
      ],
      adds: "3 imps each time he yells \"Imps!!\".",
      strategy: [
        "Pull him at the top of the peak.",
        "Every time he yells \"Imps!!\", kill all 3 imps before you go back to him.",
        "Interrupt his shadow bolts between imp waves to save the healer's mana.",
      ],
    },
    {
      id: "mopes",
      name: "Mopes",
      creatureType: "Imp",
      kind: "rare",
      location: "Sometimes appears around the Defiled Peak after Impaan dies",
      summary: "A rare imp, barely tougher than normal trash, with two nice drops.",
      abilities: [
        {
          name: "Shadow Bolt",
          description: "An interruptible shadow nuke on his target.",
          danger: "low",
          counter: "Interrupt it.",
        },
      ],
      strategy: ["If he shows up, tank him and interrupt his Shadow Bolts. No special tactics needed."],
    },
    {
      id: "withermaw",
      name: "Withermaw",
      creatureType: "Bear",
      kind: "boss",
      location: "Patrols the Festering Grotto cave",
      summary:
        "A huge diseased bear that fears the whole group and keeps spawning maggots. Dangerous if the cave isn't cleared first.",
      abilities: [
        {
          name: "Intimidating Roar",
          description: "Fears every party member for 8 seconds.",
          danger: "high",
          counter:
            "Use Tremor Totem, Fear Ward or Ice Block if you have them. Otherwise top everyone up and make sure no packs are left nearby.",
        },
        {
          name: "Writhing Mass",
          description: "Keeps spawning Flesh Maggots: weak melee adds that add up fast if you ignore them.",
          danger: "medium",
          counter: "The tank grabs them and the group kills them with AoE as they arrive.",
        },
        {
          name: "Maul",
          description: "A heavy physical hit on the tank.",
          danger: "medium",
          counter: "Tank: use a defensive cooldown. Healer: keep the tank topped up.",
        },
        {
          name: "Diseases",
          description: "He also puts diseases on the group.",
          danger: "low",
          counter: "Cure them if your group can.",
        },
      ],
      adds: "A steady stream of Flesh Maggots.",
      strategy: [
        "Clear the rats, satyrs and grizzlies in the grotto before you pull.",
        "Tank him in place and AoE the Flesh Maggots as they spawn.",
        "Keep everyone healthy before each Roar, and use any fear protection you have.",
        "Loot the Claws of the Great Bear for Ogtinc's quest.",
      ],
      roles: {
        tank: "Pick up the maggots as well as the boss, and save a cooldown for Maul.",
        healer: "If anyone has fear protection, it goes on you first, so you can keep healing the tank through the Roar.",
      },
    },
    {
      id: "tunnelweb-matriarch",
      name: "Tunnelweb Matriarch",
      kind: "rare",
      location: "Stealthed somewhere in the Festering Grotto, when she spawns",
      summary: "A stealthed rare. Finding her is the hard part, and the fight itself is simple.",
      abilities: [
        {
          name: "Web",
          description: "Roots players in place for 10 seconds.",
          danger: "low",
        },
        {
          name: "Poison",
          description: "A 30-second poison DoT.",
          danger: "low",
          counter: "Cure it if you can.",
        },
      ],
      strategy: [
        "Use stealth detection (potions, racials or class skills) to spot her.",
        "Tank her and kill her, curing the poison as you go.",
      ],
    },
    {
      id: "bonesnout-the-unbroken",
      name: "Bonesnout the Unbroken",
      creatureType: "Boar",
      kind: "boss",
      location: "Patrols Bonesnout's Thicket, south-east of the Festering Grotto",
      summary:
        "A giant boar protected by four satyr ritualists. Once his shield is gone, he only hurts people standing in melee range.",
      abilities: [
        {
          name: "Profane Bulwark",
          description: "Four stacks of 25% damage reduction (100% in total). Each Legashi Ritualist you kill removes one stack.",
          danger: "high",
          counter: "Kill all four Ritualists before you pull. A strong group can start with one stack left.",
        },
        {
          name: "Trample",
          description: "Heavy damage to everyone in melee range.",
          danger: "medium",
          counter: "Only the tank and melee should stand next to him.",
        },
        {
          name: "Stomp",
          description: "Stuns everyone near him for 2 seconds.",
          danger: "medium",
          counter: "Healer and ranged stay well out of melee range.",
        },
      ],
      strategy: [
        "Hunt down the four Legashi Ritualists around the thicket while staying out of his patrol path.",
        "Pull him once his shield is gone. Strong groups can go in with 25% left.",
        "Healer and ranged stand far back: both of his attacks only reach melee range.",
        "Loot the Tusks of the Unbroken for Ogtinc's quest.",
      ],
    },
    {
      id: "moontouched-wanderer",
      name: "Moontouched Wanderer",
      creatureType: "Owlbeast",
      kind: "rare",
      location: "Far south-east corner of Bonesnout's Thicket, when it spawns",
      summary: "A rare owlbeast with a painful Moonfire.",
      abilities: [
        {
          name: "Moonfire",
          description: "A big hit that also leaves a magic DoT.",
          danger: "medium",
          counter: "Keep everyone's health up and dispel the DoT.",
        },
        {
          name: "Enrage",
          description: "Makes it hit harder and faster for a while.",
          danger: "medium",
          counter: "Healer: watch the tank closely while it's enraged.",
        },
      ],
      strategy: ["Tank it and kill it. Dispel Moonfire and heal the tank through Enrage."],
    },
    {
      id: "sabella-no-eyes",
      name: "Sabella No-Eyes",
      kind: "rare",
      location: "Unknown. No guide has pinned down her spawn point yet, so keep an eye out anywhere in the dungeon.",
      summary: "A blind rare who only uses melee attacks. If you find her, she's the easiest fight in the dungeon.",
      abilities: [
        {
          name: "Blind",
          description: "She's blinded for good, so her attacks only land about 20% of the time.",
          danger: "low",
        },
      ],
      strategy: ["Tank her and kill her. She barely lands a hit."],
    },
    {
      id: "unbound-spirit",
      name: "Unbound Spirit",
      kind: "event",
      location: "Clearing at the end of a southern side passage, past the tree-trunk bridge",
      summary:
        "A two-phase ritual fight. Phase 1 is the hard part: breaking three totems while adds pour in. The spirit itself is easy.",
      trigger: "Talk to Elder Bramblesnap in the clearing to start the ritual.",
      abilities: [
        {
          name: "Profane Totems",
          description:
            "Three totems keep the spirit immune. Only the totem Elder Bramblesnap is channeling on can be damaged.",
          danger: "medium",
          counter: "Follow the Elder and put all damage on the totem he's working on.",
        },
        {
          name: "Fire Nova",
          description: "Pulses fire damage on the whole party during phase 1.",
          danger: "medium",
          counter: "The healer keeps everyone topped up, not just the tank.",
        },
        {
          name: "Fireball",
          description: "Phase 2: a basic, interruptible fire nuke.",
          danger: "low",
          counter: "Interrupt it.",
        },
      ],
      adds: "Ethereal spiders, wolves and bears keep spawning in phase 1. They go for Elder Bramblesnap first.",
      strategy: [
        "Clear the area, then talk to Elder Bramblesnap.",
        "Kill whichever totem he's channeling on. The other two stay immune until it's their turn.",
        "The tank gathers the Ethereal adds. DPS only help with them if the tank is about to die.",
        "When the third totem breaks, the spirit attacks. Interrupt its Fireballs and burn it down.",
      ],
      roles: {
        tank: "Phase 1 is your job: pick up every Ethereal add before it reaches the Elder or the healer.",
        healer: "Fire Nova hits everyone for the whole of phase 1. Expect to heal the group, not just the tank.",
      },
    },
    {
      id: "elder-shaman-bloodmane",
      name: "Elder Shaman Bloodmane",
      kind: "boss",
      location: "Wide chamber near the bottom of Blackmaw Hold",
      summary: "A shaman boss with two summoned spirits. One of the easier fights here once his Devotees are dead.",
      abilities: [
        {
          name: "Feral Spirit",
          description: "Summons two Feral Spirits at the start of the fight. They're melee adds that hit hard.",
          danger: "medium",
          counter: "Give the tank a few seconds to grab them before anyone uses AoE.",
        },
        {
          name: "Chain Lightning",
          description: "Interruptible lightning that jumps between players standing close together.",
          danger: "medium",
          counter: "Interrupt it and stand spread out.",
        },
        {
          name: "Purge",
          description: "Stuns one player and strips one of their buffs. It can't be interrupted.",
          danger: "low",
          counter: "Heal through it and rebuff afterwards.",
        },
      ],
      adds: "Two Feral Spirits. The room is also full of non-elite Blackmaw Devotees.",
      strategy: [
        "Clear every Blackmaw Devotee in the room first. They're not elite, but there are a lot of them.",
        "Pull Bloodmane and let the tank grab both Feral Spirits before you AoE.",
        "Spread out and interrupt Chain Lightning.",
        "Loot the Blackmaw Ritual Totem for Blackmaw Magic.",
      ],
    },
    {
      id: "gortek-the-apprentice",
      name: "Gortek the Apprentice",
      creatureType: "Wolvar",
      kind: "rare",
      location: "Around the ramp north of the Flesh-Eating Lasher, when he spawns",
      summary: "A rare wolvar shaman with two simple spells.",
      abilities: [
        {
          name: "Lightning Bolt",
          description: "An interruptible nuke on his target.",
          danger: "low",
          counter: "Interrupt it.",
        },
        {
          name: "Earth Shock",
          description: "Instant damage that also stops the target from casting for 2 seconds. He uses it on the tank.",
          danger: "low",
        },
      ],
      strategy: ["Tank him and interrupt every Lightning Bolt."],
    },
    {
      id: "blackmaw-behemoth-and-clawbert",
      name: "Blackmaw Behemoth and Clawbert",
      kind: "boss",
      location: "Arena to the right at the bottom of the ramp, above Varrox's pool",
      summary:
        "A two-phase fight against a hulking brute and the little furbolg shaman who keeps healing him. Kill the little one first.",
      abilities: [
        {
          name: "Restore",
          description: "Clawbert's heal. It can't be interrupted and puts the Behemoth back to full health.",
          danger: "high",
          counter: "Ignore the Behemoth and kill Clawbert first.",
        },
        {
          name: "Lightning Bolt",
          description: "Clawbert's main attack. In phase 2 the Behemoth casts it too.",
          danger: "low",
        },
        {
          name: "Bestial Roar",
          description: "Phase 1: an interruptible roar that lowers the damage your whole party deals.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Whirlwind",
          description:
            "The Behemoth swings Clawbert around as an Improvised Weapon and spins, hitting everyone in melee range. It hits harder in phase 2.",
          danger: "medium",
          counter: "Melee step out while he spins.",
        },
        {
          name: "Thunder Roar",
          description: "Phase 2: replaces Bestial Roar and stuns everyone nearby for 3 seconds. Still interruptible.",
          danger: "high",
          counter: "Always keep an interrupt ready for it.",
        },
      ],
      strategy: [
        "Put all your damage on Clawbert. Anything you do to the Behemoth gets healed away by Restore.",
        "Interrupt every Bestial Roar, and step out of melee range when the Behemoth starts spinning.",
        "When Clawbert goes down, the Behemoth eats him, heals to full and gains lightning powers.",
        "Now kill the Behemoth. Interrupt Thunder Roar, or the whole group is stunned for 3 seconds.",
      ],
      roles: {
        dps: "Agree on interrupts before the pull: Bestial Roar in phase 1, Thunder Roar in phase 2.",
      },
    },
    {
      id: "varrox-bleakhoof",
      name: "Varrox Bleakhoof",
      level: "57",
      kind: "final",
      location: "Cave below the sparkling hole south of the Behemoth arena, guarding a Barrow Deeps raid entrance",
      summary:
        "The final boss. Most of his kit is simple, but one combo can blow up half the group if people don't move.",
      abilities: [
        {
          name: "Nightmare Detonation",
          description:
            "Marks a random player. When it runs out, they explode, badly hurting everyone near them, and leave a pool that keeps burning anyone standing in it.",
          danger: "high",
          counter: "Get away from the marked player, and never stand in the pools.",
        },
        {
          name: "Crimson Wrest",
          description:
            "Right after the mark, drags the marked player toward Varrox. When the pull ends, they have about 1.5 seconds to get clear before they explode.",
          danger: "high",
          counter: "Marked player: run out the instant the pull ends. Everyone else: move away while it's happening.",
        },
        {
          name: "Fear",
          description: "Makes one player run in fear for 4 seconds. Interruptible.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Shadow Bolt Volley",
          description: "Shadow damage on everyone. Interruptible.",
          danger: "medium",
          counter: "Interrupt it. Healer: keep the group topped up in case one gets through.",
        },
      ],
      strategy: [
        "Tank him near the edge of the room, so the explosion pools end up out of the way.",
        "When someone is marked and dragged in, everyone else moves away. The marked player runs out the moment the pull stops.",
        "Interrupt Fear and Shadow Bolt Volley as often as you can.",
        "Loot his head for Blackmaw Reclamation.",
      ],
      roles: {
        tank: "Shift him along the wall as pools build up, so the group always has clean floor to stand on.",
      },
    },
  ],

  dangers: [
    {
      name: "Bloated Grizzly",
      where: "Festering Grotto",
      threat: "Explodes with Corpse Explosion when it dies. It hits everyone nearby very hard and leaves a 30-second disease.",
      counter: "Everyone except the tank gets out of melee range just before it dies.",
    },
    {
      name: "Legashi Plaguebringer",
      where: "Festering Grotto",
      threat:
        "Conjure Swarm calls Festering Swarmers (rats) whose bites stack Dark Plague, a 90-second disease. You can't interrupt the summon. It also casts interruptible Shadow Bolts that hit hard.",
      counter: "Kill it fast or CC it before the pull. DPS wait for the tank to grab new rats before attacking them.",
    },
    {
      name: "Blackmaw Champion",
      threat: "Terrifying Roar fears the whole group for 5 seconds, and Slam stuns the tank for 2 seconds.",
      counter: "Kill it first. Use Tremor Totem or Fear Ward, and pull it away from other packs.",
    },
    {
      name: "Legashi Summoner",
      threat: "Casts a 6-second Fear and Shadow Word: Pain.",
      counter: "Interrupt the Fear and kill it early. Pull it away from other packs.",
    },
    {
      name: "Blackmaw Headhunter",
      threat: "A ranged enemy whose Poisoned Shot puts a deadly poison on you.",
      counter: "Cure the poison. Line-of-sight (LoS) pull it: hide behind a corner so it has to come into melee instead of shooting.",
    },
    {
      name: "Depraved Owlbeast",
      threat: "Moonfire hits extremely hard and leaves a 12-second magic DoT.",
      counter: "Keep everyone near full health and dispel the DoT.",
    },
    {
      name: "Swarming Imp",
      threat: "Comes in big packs. Each one bursts with Soulburst when it dies, hurting everyone within 30 yards.",
      counter: "Don't AoE a whole pack down at once. Kill them a few at a time so the bursts don't stack.",
    },
  ],

  loot: [
    { itemId: 280056, name: "Flameslash Crescent", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "impaan-the-imprisoner" } },
    { itemId: 280058, name: "Impish Chain Hood", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "impaan-the-imprisoner" } },
    { itemId: 280057, name: "Robes of Dark Summons", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "impaan-the-imprisoner" } },
    { itemId: 249698, name: "Feathered Charm Necklace", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "impaan-the-imprisoner" }, note: "Click it to start A Lost Memento. Satyrs and imps can drop it too." },
    { itemId: 280063, name: "Bloodfur Bulwark", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "withermaw" } },
    { itemId: 280062, name: "Cloak of the Fleshborer", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "withermaw" } },
    { itemId: 280064, name: "Withering Grips", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "withermaw" } },
    { itemId: 249697, name: "Claws of the Great Bear", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "withermaw" }, note: "For Claws That Rend, Tusks that Gore." },
    { itemId: 280060, name: "Lucky Shovelnose Tuft", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "bonesnout-the-unbroken" } },
    { itemId: 280061, name: "Spike Crested Bracers", slot: "Wrist", type: "Plate", source: { kind: "boss", bossId: "bonesnout-the-unbroken" } },
    { itemId: 280059, name: "Tuskblade Halberd", slot: "Two-Hand", type: "Polearm", source: { kind: "boss", bossId: "bonesnout-the-unbroken" } },
    { itemId: 249696, name: "Tusks of the Unbroken", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "bonesnout-the-unbroken" }, note: "For Claws That Rend, Tusks that Gore." },
    { itemId: 280073, name: "Burnished Pridescales", slot: "Chest", type: "Plate", source: { kind: "boss", bossId: "unbound-spirit" } },
    { itemId: 280072, name: "Cowl of Dark Ambition", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "unbound-spirit" } },
    { itemId: 280071, name: "Flamebreak Talisman", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "unbound-spirit" } },
    { itemId: 280068, name: "Bloody Claws of Attack", slot: "One-Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "elder-shaman-bloodmane" } },
    { itemId: 280069, name: "Shamanic Wristguards", slot: "Wrist", type: "Mail", source: { kind: "boss", bossId: "elder-shaman-bloodmane" } },
    { itemId: 280070, name: "Veilpiercer Girdle", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "elder-shaman-bloodmane" } },
    { itemId: 276893, name: "Blackmaw Ritual Totem", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "elder-shaman-bloodmane" }, note: "For Blackmaw Magic." },
    { itemId: 286415, name: "Reliquary of Tyr", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "elder-shaman-bloodmane" }, note: "For The Reliquary of Tyr (Horde paladins only)." },
    { itemId: 280065, name: "Behemoth Bones", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "blackmaw-behemoth-and-clawbert" } },
    { itemId: 280066, name: "Trousers of the Ebon Giant", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "blackmaw-behemoth-and-clawbert" } },
    { itemId: 280067, name: "Blackmaw Chain Belt", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "blackmaw-behemoth-and-clawbert" } },
    { itemId: 280075, name: "Bleak Eye Shoulderplates", slot: "Shoulder", type: "Plate", source: { kind: "boss", bossId: "varrox-bleakhoof" } },
    { itemId: 280076, name: "Horns of Varrox", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "varrox-bleakhoof" } },
    { itemId: 280074, name: "Scalding Flamehoof", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "varrox-bleakhoof" } },
    { itemId: 249692, name: "Head of Varrox Bleakhoof", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "varrox-bleakhoof" }, note: "For Blackmaw Reclamation." },
    { itemId: 249698, name: "Feathered Charm Necklace", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "varrox-bleakhoof" }, note: "Click it to start A Lost Memento." },
    { itemId: 272027, name: "Mark of Xavius", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "varrox-bleakhoof" }, note: "A quest item. No guide says yet which quest it's for." },
    { itemId: 280081, name: "Sad-Sack Sandals", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "mopes" } },
    { itemId: 280082, name: "Staff of Sorrow", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "mopes" } },
    { itemId: 280086, name: "Octofinger Gauntlets", slot: "Hands", type: "Plate", source: { kind: "boss", bossId: "tunnelweb-matriarch" } },
    { itemId: 280085, name: "Tunnelweb Pincer", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "tunnelweb-matriarch" } },
    { itemId: 280080, name: "Claymore of Two Moons", slot: "Two-Hand", type: "Sword", source: { kind: "boss", bossId: "moontouched-wanderer" } },
    { itemId: 280079, name: "Lunarlight Robe", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "moontouched-wanderer" } },
    { itemId: 280083, name: "Truesight Rifle", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "sabella-no-eyes" } },
    { itemId: 280084, name: "Furbolg Rib Protector", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "sabella-no-eyes" } },
    { itemId: 280078, name: "Apprentice's Protective Treads", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "gortek-the-apprentice" } },
    { itemId: 280077, name: "Fist of Revelation", slot: "One-Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "gortek-the-apprentice" } },
    { itemId: 252893, name: "Pattern: Timbermaw Tunic", slot: "Recipe", type: "Leatherworking", source: { kind: "trash", label: "Blackmaw Druid" } },
    { itemId: 251453, name: "Plans: Breastplate of Salvation", slot: "Recipe", type: "Blacksmithing", source: { kind: "trash", label: "Legashi Summoner" } },
    { itemId: 273050, name: "Blackmaw Pouch", slot: "Quest Item", type: "Quest Item", source: { kind: "other", label: "Any enemy, bosses included" }, note: "For Blackmaw Pouches. You need 5, and they can be traded." },
  ],

  tips: [
    {
      role: "all",
      text: "You can pick up some of these quests at level 45, but don't come early. The final boss is level 57, and the whole place is tuned for 55-60.",
    },
    {
      role: "all",
      text: "Loot everything. Any enemy can drop Blackmaw Pouches, and you can trade them to a party member who still needs some.",
    },
    {
      role: "tank",
      text: "Many Blackmaw throw nets to root you, and lots of enemies fear. Pull packs back to cleared ground so nobody gets feared into the next one.",
    },
    {
      role: "healer",
      text: "Bring every cleanse you have: poisons from Headhunters, diseases from rats, grizzlies and Withermaw, and magic DoTs from owlbeasts.",
    },
    {
      role: "dps",
      text: "Mages: Slow Fall each player before the ledge jump inside the Hold, so the whole group lands safely next to the Behemoth.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Blackmaw Hold guide", url: "https://www.warcrafttavern.com/forever/guides/blackmaw-hold/" },
    { label: "Warcraft Tavern: Blackmaw Hold quests", url: "https://www.warcrafttavern.com/forever/guides/blackmaw-hold-quests/" },
    { label: "Method: Blackmaw Hold guide", url: "https://www.method.gg/wow-forever/dungeons/blackmaw-hold" },
    { label: "Warcraft Wiki: Blackmaw Hold (instance)", url: "https://warcraft.wiki.gg/wiki/Blackmaw_Hold_(instance)" },
    { label: "Warcraft DB (Forever): item and quest ID checks", url: "https://forever.warcraftdb.com/" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
