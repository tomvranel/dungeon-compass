import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "gnomeregan",
  name: "Gnomeregan",
  abbr: "Gnomer",
  isNew: false,
  levels: { min: 29, max: 38 },
  zone: "Dun Morogh",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Irradiated gnome city of tunnels and machine halls",
  estMinutes: [75, 120],
  newPlayerDifficulty: 4,
  questFaction: "both",
  summary:
    "The gnomes' old capital under Dun Morogh, now overrun by irradiated troggs, leper gnomes and machines serving the traitor Mekgineer Thermaplugg. It's long and mazy, with lots of Alliance quests and a teleport for Horde.",
  atAGlance: [
    "Two ways in: the main entrance is on your left at the bottom of the elevator. The back door, straight ahead, needs the Workshop Key that Electrocutioner 6000 drops.",
    "Alliance: several quests are done in the tunnels outside the portal, and Gnogaine must be handed in once before you get its second part. Do the outside parts first.",
    "Horde: take Rig Wars and Chief Engineer Scooty in Orgrimmar. The follow-up in Booty Bay gives you a teleport straight to Gnomeregan.",
    "Rooms have walkways stacked over each other. Don't jump down unless the group does, and don't pull mobs on the level below you.",
    "On Thermaplugg, give one ranged player the job of killing Walking Bombs and pressing the pillar buttons.",
    "Kill Mobile Alert Systems on sight, or they call in more enemies.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Mekgineer Thermaplugg, the last boss.",
  },
  tags: ["key", "shortcut", "escort", "event", "timed", "optional-bosses", "rare-spawn", "long"],

  gettingThere: {
    entrance: {
      zone: "Dun Morogh",
      subzone: "Gnomeregan",
      coords: [24, 40],
      description:
        "The entrance is in the far north-west of Dun Morogh. Ride the elevator down into Gnomeregan's exterior tunnels. At the bottom, turn left for the main entrance. Straight ahead, at the north end of the tunnels, is the back door, which only opens with the Workshop Key.",
    },
    flightPaths: {
      alliance: "Ironforge (then ride west past Kharanos)",
      horde: "None nearby. Use the transporter in Booty Bay instead.",
    },
    routes: [
      {
        faction: "alliance",
        from: "Ironforge",
        steps: [
          "Pick up your quests in Tinker Town first.",
          "Leave Ironforge by the front gate and follow the road down into Dun Morogh.",
          "Head west past Kharanos. If you're on Gnogaine, Ozzie Togglevolt is here.",
          "Keep going west into the north-west corner of the zone. Gnomeregan's entrance is at 24, 40.",
          "Ride the elevator down. At the bottom, the main entrance is on your left.",
        ],
      },
      {
        faction: "alliance",
        from: "Stormwind",
        steps: [
          "Pick up Gyrodrillmatic Excavationators from Shoni the Shilent in the Dwarven District.",
          "Take the Deeprun Tram from the Dwarven District to Ironforge, then follow the Ironforge route.",
        ],
      },
      {
        faction: "horde",
        from: "Orgrimmar",
        steps: [
          "In the Valley of Honor, take Rig Wars from Nogg, then Chief Engineer Scooty from Sovik, who stands next to him.",
          "Get to Booty Bay. Either take the zeppelin to Grom'gol Base Camp and travel south through Stranglethorn Vale, or take the boat from Ratchet.",
          "Talk to Scooty in Booty Bay, then finish Gnomer-gooooone! to get a Goblin Transponder.",
          "Use the transporter next to Scooty. It sends you to Gnomeregan's entrance in Dun Morogh.",
          "Head down to the exterior tunnels and turn left for the main entrance.",
        ],
      },
    ],
    warnings: [
      "Horde: Dun Morogh is Alliance land. Use the Booty Bay transporter instead of travelling across it.",
      "Wait for the elevator platform before you step on, or you'll fall down the shaft.",
      "The exterior tunnels are full of troggs and leper gnomes. Stay together on the way to the portal.",
    ],
  },

  requirements: [
    {
      kind: "key",
      name: "Workshop Key",
      itemId: 6893,
      mandatory: false,
      unlocks: "The back door at the north end of the exterior tunnels, which opens into the Engineering Labs.",
      howToGet:
        "Electrocutioner 6000 drops it in the Launch Bay, so your first run has to start at the main entrance.",
    },
    {
      kind: "item",
      name: "Goblin Transponder",
      itemId: 9173,
      mandatory: false,
      unlocks: "Horde: the transporter next to Scooty in Booty Bay, which sends you to Gnomeregan's entrance.",
      howToGet:
        "Finish Gnomer-gooooone! for Scooty in Booty Bay. You need Rig Wars and Chief Engineer Scooty from Orgrimmar first. If you lose it, Scooty gives you a new one.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Main entrance or Workshop Key back door",
      description:
        "Gnomeregan has two doors. The main entrance is on your left once you're down the elevator, and it's the only way in on your first run. The back door is straight ahead, at the north end of the exterior tunnels. It needs the Workshop Key from Electrocutioner 6000 and lets you in at the Engineering Labs, past the first half of the dungeon. That's handy after a wipe, or if you only need the last bosses.",
      stepId: "s2",
      optional: true,
    },
    {
      kind: "item",
      title: "Punch cards for Data Rescue",
      description:
        "Loot a White Punch Card from the troggs and Addled Lepers outside the portal. Then upgrade it at four Matrix Punchograph machines in order: 3005-A outside (Yellow), 3005-B in the Dormitory (Blue), 3005-C on Electrocutioner 6000's platform (Red) and 3005-D on the lower level of the Engineering Labs (Prismatic).",
      stepId: "s2",
      optional: true,
    },
    {
      kind: "event",
      title: "Blastmaster Emi Shortfuse and Grubbis",
      description:
        "Talk to Blastmaster Emi Shortfuse at the end of the first side passage on the left. She sets off to blow up two trogg caves, and troggs pour out in waves while she works. Protect her until both caves are sealed. Then Grubbis comes out with his pet, Chomper.",
      stepId: "s3",
      optional: true,
    },
    {
      kind: "timed",
      title: "Two-hour radioactive fallout",
      description:
        "For The Only Cure is More Green Glow, you fill a phial from a living, glowing irradiated mob inside the dungeon. The High Potency Radioactive Fallout you get disappears after two hours, so it has to reach Ozzie Togglevolt in Kharanos before then.",
      stepId: "s4",
      optional: true,
    },
    {
      kind: "environment",
      title: "Walkways on several levels",
      description:
        "Big rooms here have walkways stacked above each other. If you pull mobs on a lower level, they run all the way around to reach you and drag more along. Don't jump or fall down a level unless the whole group is going that way.",
      stepId: "s4",
    },
    {
      kind: "other",
      title: "The Sparklematic 5200",
      description:
        "A machine in the Clean Zone. Hand it a Grime-Encrusted Ring from a Dark Iron Agent once. After that, it swaps every Grime-Encrusted Object you loot for a Sparklematic-Wrapped Box.",
      stepId: "s5",
      optional: true,
    },
    {
      kind: "escort",
      title: "Kernobee",
      description:
        "Kernobee lies on the floor of the Dormitory. Take A Fine Mess from him and he follows you. Lead him back to the dungeon entrance. He doesn't fight or draw enemies, but if he dies he won't come back until your next run.",
      stepId: "s6",
      optional: true,
    },
    {
      kind: "event",
      title: "Thermaplugg's bomb pillars",
      description:
        "During the Thermaplugg fight, Walking Bombs come out of the pillars around the room, faster at 50% health and faster again at 20%. Each pillar has a button that stops its bombs for a short time.",
      stepId: "s10",
    },
  ],

  quests: [
    {
      id: 80137,
      name: "Save Techbot's Brain!",
      faction: "alliance",
      minLevel: 20,
      giver: "Tinkmaster Overspark, Tinker Town, Ironforge",
      giverNpcId: 7944,
      shareable: true,
      prerequisite:
        "Optional breadcrumb: 'Tinkmaster Overspark' from Brother Sarno at the Cathedral in Stormwind. It's worth 210 XP and some Gnomeregan Exiles reputation.",
      objectives: ["Bring back Techbot's Memory Core from Techbot, outside the dungeon portal"],
      turnIn: "Tinkmaster Overspark",
      xp: 4750,
      notes: "Techbot has his own room in the exterior tunnels, so you can finish this before you zone in.",
    },
    {
      id: 80139,
      name: "Gnogaine",
      faction: "alliance",
      minLevel: 20,
      giver: "Ozzie Togglevolt, Kharanos, Dun Morogh",
      giverNpcId: 1268,
      shareable: false,
      prerequisite:
        "The chain starts with 'The Day After' from Gnoarn in Tinker Town, Ironforge. It's worth 220 XP and sends you to Ozzie.",
      objectives: ["Fill the Empty Leaden Collection Phial from the corpse of an irradiated trogg outside the portal"],
      turnIn: "Ozzie Togglevolt",
      xp: 3950,
      notes:
        "Irradiated troggs, like Caverndeep Invaders and Irradiated Invaders, glow green. Hand the full phial to Ozzie to get part two, which is done inside.",
    },
    {
      id: 80182,
      name: "The Only Cure is More Green Glow",
      faction: "alliance",
      minLevel: 20,
      giver: "Ozzie Togglevolt, Kharanos, Dun Morogh",
      giverNpcId: 1268,
      shareable: false,
      prerequisite: "Finish Gnogaine first.",
      objectives: [
        "Use the Heavy Leaden Collection Phial on a living, glowing irradiated mob inside for High Potency Radioactive Fallout",
      ],
      turnIn: "Ozzie Togglevolt",
      notes: "The fallout disappears two hours after you collect it.",
    },
    {
      id: 80143,
      name: "Data Rescue",
      faction: "alliance",
      minLevel: 25,
      giver: "Master Mechanic Castpipe, Tinker Town, Ironforge",
      giverNpcId: 7950,
      shareable: true,
      objectives: [
        "Loot a White Punch Card from Caverndeep troggs, Irradiated Invaders or Addled Lepers outside the portal",
        "Upgrade it at Matrix Punchographs 3005-A (outside), 3005-B, 3005-C and 3005-D (inside) into the Prismatic Punch Card",
      ],
      turnIn: "Master Mechanic Castpipe",
      xp: 6550,
    },
    {
      id: 80136,
      name: "Essential Artificials",
      faction: "alliance",
      minLevel: 24,
      giver: "Klockmort Spannerspan, Tinker Town, Ironforge",
      giverNpcId: 6169,
      shareable: true,
      objectives: ["Collect 12 Essential Artificials from Artificial Extrapolators"],
      turnIn: "Klockmort Spannerspan",
      xp: 5500,
      notes:
        "Extrapolators are box-shaped machines, outside and inside the dungeon. Each one vanishes once used, so a full group on this quest has to search everywhere.",
    },
    {
      id: 80181,
      name: "Gyrodrillmatic Excavationators",
      faction: "alliance",
      minLevel: 20,
      giver: "Shoni the Shilent, Dwarven District, Stormwind",
      giverNpcId: 6579,
      shareable: true,
      objectives: ["Collect 24 Robo-mechanical Guts"],
      turnIn: "Shoni the Shilent",
      xp: 4400,
      notes: "Troggs, slimes, leper gnomes and machines inside the dungeon all drop them.",
    },
    {
      id: 80180,
      name: "The Grand Betrayal",
      faction: "alliance",
      minLevel: 25,
      giver: "High Tinker Mekkatorque, Tinker Town, Ironforge",
      giverNpcId: 7937,
      shareable: true,
      objectives: ["Kill Mekgineer Thermaplugg"],
      turnIn: "High Tinker Mekkatorque",
      xp: 6200,
    },
    {
      id: 80132,
      name: "Rig Wars",
      faction: "horde",
      minLevel: 25,
      giver: "Nogg, Valley of Honor, Orgrimmar",
      giverNpcId: 3412,
      objectives: ["Bring back the Rig Blueprints", "Bring back Thermaplugg's Safe Combination"],
      turnIn: "Nogg",
      xp: 8200,
      notes:
        "Thermaplugg drops the Safe Combination. It opens Thermaplugg's Safe, a small lockbox behind him, which holds the blueprints. Take this quest from Nogg yourself, because Sovik only offers Chief Engineer Scooty while you have it.",
    },
    {
      id: 80133,
      name: "Chief Engineer Scooty",
      faction: "horde",
      minLevel: 25,
      giver: "Sovik, Valley of Honor, Orgrimmar (next to Nogg)",
      giverNpcId: 3413,
      shareable: true,
      prerequisite: "Only offered while you have Rig Wars.",
      objectives: ["Talk to Scooty in Booty Bay"],
      turnIn: "Scooty, Booty Bay, Stranglethorn Vale",
      xp: 280,
    },
    {
      id: 80134,
      name: "Gnomer-gooooone!",
      faction: "horde",
      minLevel: 25,
      giver: "Scooty, Booty Bay, Stranglethorn Vale",
      giverNpcId: 7853,
      shareable: false,
      prerequisite: "Chief Engineer Scooty.",
      objectives: ["Wait for Scooty to calibrate the Goblin Transponder"],
      turnIn: "Scooty",
      rewards: [{ itemId: 9173, name: "Goblin Transponder" }],
      notes:
        "The transponder lets you use the transporter beside Scooty to reach Gnomeregan. You don't need to keep it in your bags: Scooty hands out a new one whenever you ask.",
    },
    {
      id: 79985,
      name: "A Fine Mess",
      faction: "both",
      minLevel: 20,
      giver: "Kernobee, on the floor of the Dormitory, south of the Clean Zone",
      giverNpcId: 7850,
      startsInside: true,
      objectives: ["Escort Kernobee to the dungeon entrance (the Clockwerk Run exit)"],
      turnIn: "Scooty, Booty Bay, Stranglethorn Vale",
      xp: 5800,
      notes:
        "Alliance players turn it in at Booty Bay too. Kernobee follows whoever takes the quest, doesn't fight and doesn't draw enemies. If he dies, he won't respawn until your next run.",
    },
    {
      id: 79986,
      name: "Grime-Encrusted Ring",
      faction: "both",
      minLevel: 25,
      giver: "Grime-Encrusted Ring, dropped by Dark Iron Agents",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Grime-Encrusted Ring to The Sparklematic 5200"],
      turnIn: "The Sparklematic 5200, in the Clean Zone",
      xp: 6400,
      notes: "Finishing it unlocks the repeatable 'The Sparklematic 5200!'.",
    },
    {
      id: 80153,
      name: "The Sparklematic 5200!",
      faction: "both",
      minLevel: 25,
      giver: "The Sparklematic 5200, a machine in the Clean Zone",
      startsInside: true,
      prerequisite: "Grime-Encrusted Ring.",
      objectives: ["Insert a Grime-Encrusted Object into The Sparklematic 5200"],
      turnIn: "The Sparklematic 5200",
      rewards: [{ itemId: 9363, name: "Sparklematic-Wrapped Box" }],
      notes:
        "Repeatable once for every Grime-Encrusted Object you loot in the dungeon. The boxes can hold gems, ore, pearls, herbs, enchanting materials or bind-on-equip gear.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Elevator down",
      kind: "entrance",
      text:
        "Gnomeregan's surface entrance is in the far north-west of Dun Morogh. Bring your quests from Tinker Town, Kharanos and Stormwind (Alliance) or Orgrimmar (Horde). Then ride the elevator down into the exterior tunnels.",
      objectives: [
        { text: "Have Save Techbot's Brain! (Tinkmaster Overspark, Tinker Town)", quest: "Save Techbot's Brain!" },
        { text: "Have Data Rescue (Master Mechanic Castpipe, Tinker Town)", quest: "Data Rescue" },
        { text: "Have Essential Artificials (Klockmort Spannerspan, Tinker Town)", quest: "Essential Artificials" },
        { text: "Have The Grand Betrayal (High Tinker Mekkatorque, Tinker Town)", quest: "The Grand Betrayal" },
        { text: "Have Gyrodrillmatic Excavationators (Shoni the Shilent, Stormwind)", quest: "Gyrodrillmatic Excavationators" },
        { text: "Have Gnogaine (Ozzie Togglevolt, Kharanos)", quest: "Gnogaine" },
        {
          text: "Already handed in Gnogaine? Have The Only Cure is More Green Glow from Ozzie instead",
          quest: "The Only Cure is More Green Glow",
        },
        { text: "Have Rig Wars (Nogg, Orgrimmar)", quest: "Rig Wars" },
        {
          text: "Horde: talk to Scooty in Booty Bay for Chief Engineer Scooty",
          quest: "Chief Engineer Scooty",
          optional: true,
        },
        {
          text: "Horde: finish Gnomer-gooooone! and teleport here from Booty Bay",
          quest: "Gnomer-gooooone!",
          optional: true,
        },
      ],
    },
    {
      id: "s2",
      title: "Exterior tunnels",
      kind: "trash",
      text:
        "Troggs and leper gnomes fill the tunnels at the bottom. The main entrance is on your left. Do the outdoor quest parts before you go in: Techbot has his own room out here, the troggs and Addled Lepers drop the White Punch Card, and Matrix Punchograph 3005-A is out here too. You'll also find the first Artificial Extrapolators.",
      objectives: [
        { text: "Kill Techbot in his room and loot Techbot's Memory Core", quest: "Save Techbot's Brain!" },
        { text: "Use the Empty Leaden Collection Phial on a dead, glowing trogg", quest: "Gnogaine" },
        { text: "Loot a White Punch Card from the troggs or Addled Lepers", quest: "Data Rescue" },
        { text: "Use Matrix Punchograph 3005-A to make a Yellow Punch Card", quest: "Data Rescue" },
        { text: "Start using Artificial Extrapolators", quest: "Essential Artificials" },
      ],
      shortcuts: [
        {
          kind: "door",
          text: "Someone has the Workshop Key? Skip the left turn and go straight to the north end of the tunnels. The back door there opens into the Engineering Labs, past the first half of the dungeon.",
          toStep: "s8",
        },
      ],
      warnings: [
        "Gnogaine has two parts. You must take the full phial back to Ozzie in Kharanos before he gives you part two, which is done inside. Do part one on an earlier trip.",
      ],
    },
    {
      id: "s3",
      title: "Blastmaster Emi Shortfuse",
      kind: "event",
      text:
        "Just inside the portal, take the first side passage on your left. Blastmaster Emi Shortfuse waits at its end. Talk to her and she sets off to blow up two trogg caves. Troggs pour out in waves while she works, so keep them off her. When both caves are sealed, Grubbis arrives with his pet Chomper.",
      bossIds: ["grubbis"],
      objectives: [
        { text: "Talk to Blastmaster Emi Shortfuse to start the event" },
        { text: "Start collecting Robo-mechanical Guts", quest: "Gyrodrillmatic Excavationators" },
      ],
      optional: true,
      warnings: ["Troggs come out of both caves. Keep them off Emi."],
    },
    {
      id: "s4",
      title: "Hall of Gears",
      kind: "boss",
      text:
        "Back on the main path, carry on into the Hall of Gears, a huge chamber with walkways on several levels. Irradiated Horrors and Corrosive Lurkers roam here. Viscous Fallout, a large ooze, patrols near the Clean Zone. Watch where he is so he doesn't join a trash pull, then fight him on his own.",
      bossIds: ["viscous-fallout"],
      objectives: [
        {
          text: "Use the Heavy Leaden Collection Phial on a living, glowing mob for High Potency Radioactive Fallout",
          quest: "The Only Cure is More Green Glow",
        },
        { text: "Keep collecting Robo-mechanical Guts", quest: "Gyrodrillmatic Excavationators" },
        { text: "Keep using Artificial Extrapolators", quest: "Essential Artificials" },
      ],
      warnings: [
        "Don't pull from a ledge. Mobs on a lower level run all the way around to reach you and pull more on the way.",
        "The fallout vanishes 2 hours after you collect it. If your group is slow, grab it later in the run.",
      ],
    },
    {
      id: "s5",
      title: "Clean Zone and Dormitory",
      kind: "trash",
      text:
        "The Clean Zone is next to where you fight Viscous Fallout. A big machine there, the Sparklematic 5200, swaps grimy loot for gift boxes. South of the Clean Zone is the Dormitory. Use Matrix Punchograph 3005-B here, and look for Kernobee lying on the floor.",
      objectives: [
        { text: "Use Matrix Punchograph 3005-B to turn the Yellow card Blue", quest: "Data Rescue" },
        {
          text: "Carrying a Grime-Encrusted Ring from an earlier run? Hand it to the Sparklematic now",
          quest: "Grime-Encrusted Ring",
          optional: true,
        },
        {
          text: "Insert any Grime-Encrusted Objects into the Sparklematic",
          quest: "The Sparklematic 5200!",
          optional: true,
        },
      ],
    },
    {
      id: "s6",
      title: "Escort Kernobee",
      kind: "event",
      text:
        "Talk to Kernobee in the Dormitory to start A Fine Mess. He follows whoever took the quest. Walk him back to the dungeon entrance, which the quest calls the Clockwerk Run exit. He doesn't fight or draw enemies, so the path you've already cleared is the easy way. A stealthed rogue or druid can also take him alone while the group waits. Then come back and carry on.",
      objectives: [
        { text: "Accept A Fine Mess from Kernobee", quest: "A Fine Mess" },
        { text: "Lead Kernobee to the dungeon entrance", quest: "A Fine Mess" },
      ],
      optional: true,
      warnings: ["If Kernobee dies, he doesn't respawn. You'd need another run for the quest."],
    },
    {
      id: "s7",
      title: "Launch Bay",
      kind: "boss",
      text:
        "Carry on into the Launch Bay, a huge hall built around a central platform. Clear your way up to the top of the platform. Electrocutioner 6000 stands there next to Matrix Punchograph 3005-C. He drops the Workshop Key for the back door.",
      bossIds: ["electrocutioner-6000"],
      objectives: [
        { text: "Use Matrix Punchograph 3005-C to turn the Blue card Red", quest: "Data Rescue" },
        { text: "Loot the Workshop Key from Electrocutioner 6000" },
      ],
      warnings: ["Chain Bolt jumps between players who stand close together. Spread out on the platform."],
    },
    {
      id: "s8",
      title: "Engineering Labs",
      kind: "boss",
      text:
        "Next are the Engineering Labs, which have an upper and a lower level. Crowd Pummeler 9-60 patrols the upper level. Fight him with the tank's back to a wall, in a hallway if you can, so nobody gets knocked off a ledge. Matrix Punchograph 3005-D is on the lower level. The back door from outside also opens into the labs.",
      bossIds: ["crowd-pummeler-9-60"],
      objectives: [
        {
          text: "Use Matrix Punchograph 3005-D on the lower level for the Prismatic Punch Card",
          quest: "Data Rescue",
        },
      ],
      warnings: ["Crowd Pummel throws back everyone near him. Near a ledge, that can drop you to the level below."],
    },
    {
      id: "s9",
      title: "Road to the Tinkers' Court",
      kind: "trash",
      text:
        "Past the labs, Dark Iron dwarves patrol the way to the Tinkers' Court. Dark Iron Agents hit very hard and drop land mines, so kill the mines or step away from them. The rare Dark Iron Ambassador may be here too, patrolling with other Dark Irons. Wait until he's alone before you pull him.",
      bossIds: ["dark-iron-ambassador"],
      objectives: [
        {
          text: "Kill Dark Iron Agents for a chance at a Grime-Encrusted Ring",
          quest: "Grime-Encrusted Ring",
          optional: true,
        },
        { text: "Finish your 12 Essential Artificials", quest: "Essential Artificials" },
        { text: "Finish your 24 Robo-mechanical Guts", quest: "Gyrodrillmatic Excavationators" },
      ],
    },
    {
      id: "s10",
      title: "Tinkers' Court",
      kind: "boss",
      text:
        "Mekgineer Thermaplugg waits in the Tinkers' Court with his bomb machines. Clear any packs nearby, then tank him in the middle of the room so his Walking Bombs have a long way to walk. Pick one ranged player to kill bombs and press the buttons on the pillars. After the kill, loot the Safe Combination and open Thermaplugg's Safe, a small lockbox behind him.",
      bossIds: ["mekgineer-thermaplugg"],
      objectives: [
        { text: "Kill Mekgineer Thermaplugg", quest: "The Grand Betrayal" },
        { text: "Loot Thermaplugg's Safe Combination", quest: "Rig Wars" },
        { text: "Open Thermaplugg's Safe behind him for the Rig Blueprints", quest: "Rig Wars" },
      ],
      warnings: ["He sends out bombs faster at 50% health and faster again at 20%. Save your cooldowns for the end."],
    },
    {
      id: "s11",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Hearth, or walk back out. Got a Grime-Encrusted Ring or Objects? Walk back to the Sparklematic in the Clean Zone first. Alliance turn-ins are in Tinker Town, Kharanos and Stormwind. Horde take the blueprints to Nogg in Orgrimmar. A Fine Mess goes to Scooty in Booty Bay for both factions.",
      objectives: [
        { text: "Hand the Grime-Encrusted Ring to the Sparklematic", quest: "Grime-Encrusted Ring", optional: true },
        {
          text: "Insert your Grime-Encrusted Objects for Sparklematic-Wrapped Boxes",
          quest: "The Sparklematic 5200!",
          optional: true,
        },
        { text: "Turn in Save Techbot's Brain! in Tinker Town", quest: "Save Techbot's Brain!" },
        { text: "Turn in Data Rescue in Tinker Town", quest: "Data Rescue" },
        { text: "Turn in Essential Artificials in Tinker Town", quest: "Essential Artificials" },
        { text: "Turn in The Grand Betrayal to High Tinker Mekkatorque", quest: "The Grand Betrayal" },
        { text: "Filled the phial this run? Hand Gnogaine to Ozzie in Kharanos", quest: "Gnogaine" },
        {
          text: "Bring the fallout to Ozzie in Kharanos within 2 hours",
          quest: "The Only Cure is More Green Glow",
        },
        { text: "Turn in Gyrodrillmatic Excavationators in Stormwind", quest: "Gyrodrillmatic Excavationators" },
        { text: "Turn in Rig Wars to Nogg in Orgrimmar", quest: "Rig Wars" },
        { text: "Turn in A Fine Mess to Scooty in Booty Bay", quest: "A Fine Mess" },
      ],
    },
  ],

  bosses: [
    {
      id: "grubbis",
      name: "Grubbis",
      kind: "event",
      location: "End of the first side passage on the left, near the entrance",
      summary: "He shows up with his pet Chomper at the end of Emi Shortfuse's event. Neither has tricks; both hit hard.",
      trigger: "Talk to Blastmaster Emi Shortfuse and protect her while she seals two trogg caves. Grubbis arrives after the troggs.",
      abilities: [
        {
          name: "Heavy melee",
          description: "Grubbis and Chomper have no special moves, but both hit hard.",
          danger: "medium",
          counter: "Stun them, and kill them one at a time.",
        },
      ],
      adds: "Chomper, his pet. Waves of troggs come before him.",
      strategy: [
        "Talk to Emi and kill the trogg waves as they come.",
        "When Grubbis and Chomper arrive, the tank picks up both.",
        "Kill Chomper first, then Grubbis. Focus one target at a time instead of hitting both.",
        "Both can be stunned and feared.",
      ],
    },
    {
      id: "viscous-fallout",
      name: "Viscous Fallout",
      kind: "boss",
      location: "Patrols the Hall of Gears, near the Clean Zone",
      summary: "A large ooze whose hits are Nature damage, so the tank's armor doesn't help much.",
      abilities: [
        {
          name: "Nature melee",
          description: "His attacks deal Nature damage, which armor and blocking don't reduce.",
          danger: "medium",
          counter: "Warriors use Demoralizing Shout and druids Demoralizing Roar to weaken his hits. Stun him when you can.",
        },
      ],
      strategy: [
        "Watch his patrol and clear trash so he doesn't join a pull.",
        "Tank holds him while everyone else does damage.",
        "Weaken his attacks with Demoralizing Shout or Roar, and use stuns.",
        "Mages: he's immune to Frost, so use Fire or Arcane.",
      ],
    },
    {
      id: "electrocutioner-6000",
      name: "Electrocutioner 6000",
      creatureType: "Mechanical",
      kind: "boss",
      location: "The platform at the top of the Launch Bay",
      summary: "A lightning-throwing robot. Spread out and keep him facing away. He drops the Workshop Key.",
      abilities: [
        {
          name: "Chain Bolt",
          description: "Lightning that hits his target and jumps to players near them. It can't be interrupted.",
          danger: "medium",
          counter: "Spread out. The tank stands at the edge of melee range so it doesn't jump to melee players.",
        },
        {
          name: "Megavolt",
          description: "Nature damage in front of him. It can't be interrupted.",
          danger: "medium",
          counter: "Tank faces him away from the group.",
        },
        {
          name: "Shock",
          description: "An instant, heavy hit on the tank.",
          danger: "medium",
          counter: "Healer keeps the tank topped up.",
        },
      ],
      strategy: [
        "Tank faces him away from the group, at the edge of melee range.",
        "Everyone else spreads out around the platform.",
        "Use stuns on him.",
        "Healer tops everyone up after each Chain Bolt.",
      ],
    },
    {
      id: "crowd-pummeler-9-60",
      name: "Crowd Pummeler 9-60",
      creatureType: "Mechanical",
      kind: "boss",
      location: "Patrols the upper level of the Engineering Labs",
      summary: "A riot-control robot that smashes, tramples and knocks people back. Where you fight it matters most.",
      abilities: [
        {
          name: "Arcing Smash",
          description: "A heavy swing that hits players close to him, mainly in front.",
          danger: "medium",
          counter: "Tank faces him away. Everyone else stays at his sides or at range.",
        },
        {
          name: "Crowd Pummel",
          description: "Knocks back everyone near him.",
          danger: "high",
          counter: "Fight against a wall, ideally in a hallway, so nobody flies off a ledge.",
        },
        {
          name: "Trample",
          description: "Damages everyone close to him.",
          danger: "medium",
          counter: "Casters and the healer stay at max range.",
        },
      ],
      strategy: [
        "Pull him to a wall, in a hallway if you can.",
        "Tank holds him with their back to the wall and faces him away from the group.",
        "Ranged and the healer stand off to his left and right, at max range.",
        "Melee keep away from ledges.",
      ],
    },
    {
      id: "dark-iron-ambassador",
      name: "Dark Iron Ambassador",
      creatureType: "Humanoid (Dark Iron dwarf)",
      kind: "rare",
      location: "Near the Tinkers' Court, patrolling with other Dark Irons",
      summary: "A rare fire caster who doesn't spawn every run. Pull him alone and kill his summons.",
      abilities: [
        {
          name: "Fireball",
          description: "Fire damage on his main threat target.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Summon Burning Servant",
          description: "Calls a Burning Servant to fight for him.",
          danger: "medium",
          counter: "Tank picks it up and DPS kill it as soon as it appears.",
        },
        {
          name: "Fire Shield II",
          description: "Burns anyone who hits him in melee.",
          danger: "low",
          counter: "Healer keeps an eye on the tank and melee.",
        },
      ],
      strategy: [
        "Only pull him when no other Dark Irons are close by.",
        "Tank him away from the group and grab each Burning Servant.",
        "Kill the Servants as they spawn, then go back to him.",
        "Interrupt Fireball and burn him fast.",
      ],
    },
    {
      id: "mekgineer-thermaplugg",
      name: "Mekgineer Thermaplugg",
      kind: "final",
      location: "The Tinkers' Court, at the end of the dungeon",
      summary:
        "The traitor who doomed Gnomeregan, fought in his mechano-suit. Walking Bombs pour out of the pillars, and his knockback wipes the tank's threat.",
      abilities: [
        {
          name: "Walking Bombs",
          description:
            "Bombs walk out of the pillars around the room toward the group and explode. He sends them faster at 50% health and faster again at 20%.",
          danger: "high",
          counter: "Kill bombs before they arrive. Press a pillar's button to stop its bombs for a short time.",
        },
        {
          name: "Knock Away",
          description: "Knocks a nearby player back and wipes most of their threat, so after a knockback on the tank he goes after someone else.",
          danger: "high",
          counter: "Tank taunts right away and moves back to the middle. DPS ease off for a few seconds.",
        },
      ],
      strategy: [
        "Tank him in the middle of the room so bombs take longest to reach the group.",
        "Give one ranged player, ideally a mage or hunter, the job of killing bombs and pressing the pillar buttons.",
        "After every Knock Away, the tank taunts and DPS hold back until the tank has him again.",
        "Save cooldowns for 50% and 20%, when the bombs speed up.",
        "After the kill, loot the Safe Combination and open Thermaplugg's Safe behind him.",
      ],
      roles: {
        tank: "Stay in the middle. Taunt the moment you land after a Knock Away.",
        healer: "Stand away from where bombs come in. Top up anyone a bomb catches.",
        dps: "Ranged switch to bombs as soon as they appear.",
      },
    },
  ],

  dangers: [
    {
      name: "Irradiated Horror",
      where: "Hall of Gears",
      threat: "Chain Burn drains mana and health from players.",
      counter: "Kill it first.",
    },
    {
      name: "Corrosive Lurker",
      where: "Hall of Gears",
      threat: "Corrosive Ooze badly weakens the player it hits.",
      counter: "Kill it quickly. Keep it on the tank.",
    },
    {
      name: "Mobile Alert System",
      threat: "A patrolling machine that calls more enemies if you leave it alive.",
      counter: "Kill it the moment you see it.",
    },
    {
      name: "Dark Iron Agent",
      npcId: 6212,
      threat: "Very heavy melee hits, and it drops Dark Iron Land Mines on the floor.",
      counter: "Kill the mines at once or move away from them. Healer, watch the tank.",
    },
    {
      name: "Arcane Nullifier X-21",
      threat: "Reflection Field bounces magic back at the caster, and it shields nearby allies too.",
      counter: "Casters stop casting at reflected targets. Physical damage dealers kill it.",
    },
    {
      name: "Peacekeeper Security Suit",
      threat: "Net roots a player in place for 10 seconds.",
      counter: "Kill it early, and don't get netted next to another pack.",
    },
    {
      name: "Caverndeep Ambusher",
      threat: "A non-elite trogg patrol that Backstabs for big physical damage.",
      counter: "Watch for patrols and pick them up before they reach a caster.",
    },
    {
      name: "Irradiated Pillager",
      threat: "Radiation Bolt deals damage and poisons its target.",
      counter: "Remove the poison if your class can.",
    },
  ],

  loot: [
    { itemId: 9445, name: "Grubbis Paws", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "grubbis" } },
    { itemId: 274043, name: "Irradiated Shield", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "grubbis" } },
    { itemId: 274042, name: "Skullduggery Belt", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "grubbis" } },
    { itemId: 9454, name: "Acidic Walkers", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "viscous-fallout" } },
    { itemId: 9452, name: "Hydrocane", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "viscous-fallout" } },
    { itemId: 9453, name: "Toxic Revenger", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "viscous-fallout" } },
    { itemId: 9447, name: "Electrocutioner Lagnut", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "electrocutioner-6000" } },
    { itemId: 9446, name: "Electrocutioner Leg", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "electrocutioner-6000" } },
    { itemId: 9448, name: "Spidertank Oilrag", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "electrocutioner-6000" } },
    { itemId: 6893, name: "Workshop Key", slot: "Key", type: "Key", source: { kind: "boss", bossId: "electrocutioner-6000" }, note: "Opens the back door at the north end of the exterior tunnels." },
    { itemId: 9450, name: "Gnomebot Operating Boots", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "crowd-pummeler-9-60" } },
    { itemId: 9449, name: "Manual Crowd Pummeler", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "crowd-pummeler-9-60" } },
    { itemId: 274049, name: "Schematic: 9-60 Battery Pack", slot: "Recipe", type: "Engineering", source: { kind: "boss", bossId: "crowd-pummeler-9-60" } },
    { itemId: 274068, name: "Thermaplugg Medal of Honor", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "crowd-pummeler-9-60" } },
    { itemId: 9455, name: "Emissary Cuffs", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "dark-iron-ambassador" } },
    { itemId: 9456, name: "Glass Shooter", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "dark-iron-ambassador" } },
    { itemId: 9457, name: "Royal Diplomatic Scepter", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "dark-iron-ambassador" } },
    { itemId: 9461, name: "Charged Gear", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 9492, name: "Electromagnetic Gigaflux Reactivator", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 4413, name: "Schematic: Discombobulator Ray", slot: "Recipe", type: "Engineering", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 4411, name: "Schematic: Flame Deflector", slot: "Recipe", type: "Engineering", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 7192, name: "Schematic: Goblin Rocket Boots", slot: "Recipe", type: "Engineering", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 6672, name: "Schematic: Flash Bomb", slot: "Recipe", type: "Engineering", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 9458, name: "Thermaplugg's Central Core", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 9459, name: "Thermaplugg's Left Arm", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "mekgineer-thermaplugg" } },
    { itemId: 9299, name: "Thermaplugg's Safe Combination", slot: "Key", type: "Key", source: { kind: "boss", bossId: "mekgineer-thermaplugg" }, note: "Opens Thermaplugg's Safe, for Rig Wars." },
    { itemId: 9510, name: "Caverndeep Trudgers", slot: "Feet", type: "Mail", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9490, name: "Gizmotron Megachopper", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9489, name: "Gyromatic Icemaker", slot: "Ranged", type: "Wand", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9487, name: "Hi-Tech Supergun", slot: "Ranged", type: "Gun", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9491, name: "Hotshot Pilot's Gloves", slot: "Hands", type: "Cloth", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9508, name: "Mechbuilder's Overalls", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9488, name: "Oscillating Power Hammer", slot: "One-Hand", type: "Mace", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9509, name: "Petrolspill Leggings", slot: "Legs", type: "Leather", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9486, name: "Supercharger Battle Axe", slot: "Two-Hand", type: "Axe", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 9485, name: "Vibroblade", slot: "One-Hand", type: "Axe", source: { kind: "trash", label: "Trash (zone drop)" } },
  ],

  tips: [
    {
      role: "all",
      text: "During Emi Shortfuse's event, don't chase troggs back into their caves. She's about to blow the entrances up.",
      fromClassic: true,
    },
    {
      role: "all",
      text: "The Workshop Key isn't used up. Whoever has it can let the group in by the back door after a wipe or on a later run.",
      fromClassic: true,
    },
    {
      role: "all",
      text: "Paladins: on Thermaplugg, be ready to put Blessing of Protection on whoever he turns to after a Knock Away, especially a cloth-wearer or the healer.",
    },
    {
      role: "tank",
      text: "Pull mobs to you instead of charging in. Mobs on a lower walkway can spot you and run the long way round, collecting friends as they go.",
    },
    { role: "healer", text: "Bring poison and disease cures if your class has them. Gnomeregan has several of both." },
    {
      role: "dps",
      text: "Bleeds don't work on the many mechanical enemies here. Kill Mobile Alert Systems the moment you see them.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Gnomeregan guide", url: "https://www.warcrafttavern.com/forever/guides/gnomeregan/" },
    { label: "Warcraft Tavern: Gnomeregan quests", url: "https://www.warcrafttavern.com/forever/guides/gnomeregan-quests/" },
    { label: "Method: Gnomeregan guide", url: "https://www.method.gg/wow-forever/dungeons/gnomeregan" },
    { label: "Conquest Capped: Gnomeregan guide", url: "https://conquestcapped.com/guides/wow-forever/wow-forever-gnomeregan-guide/" },
    { label: "Warcraft Wiki: Gnomeregan (instance)", url: "https://warcraft.wiki.gg/wiki/Gnomeregan_(instance)" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
