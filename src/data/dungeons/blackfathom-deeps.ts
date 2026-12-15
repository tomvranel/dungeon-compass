import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "blackfathom-deeps",
  name: "Blackfathom Deeps",
  abbr: "BFD",
  isNew: false,
  levels: { min: 24, max: 32 },
  zone: "Ashenvale",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Flooded night elf temple and sea caves",
  estMinutes: [60, 90],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "A sunken temple of Elune on Ashenvale's coast, now held by naga, satyrs and the Twilight's Hammer cult, who serve the hydra Aku'mai. Expect swimming, a couple of underwater fights and lots of casters.",
  atAGlance: [
    "You swim to get in. Dive into the flooded ruins on the Zoram Strand; the cave behind them is full of elite naga.",
    "Parts of the dungeon are underwater: the tunnel to Lady Sarevess, the Fathom Stone and Old Serra'kis. Watch your breath bar.",
    "After Twilight Lord Kelris, light the four braziers in his room one at a time. Each one brings a wave of enemies, and Aku'mai's door opens when all four waves are dead.",
    "Kelris puts random players to sleep, even the healer. Bring a magic dispel or a second player who can heal.",
    "Lorgus Jett and Baron Aquanis only matter for Horde quests, and Gelihast and Old Serra'kis are optional too. A full clear is long, so agree on what you're skipping.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Aku'mai, the last boss.",
  },
  tags: ["swim", "event", "optional-bosses", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "Ashenvale",
      subzone: "The Zoram Strand",
      coords: [14.5, 14.6],
      description:
        "The temple ruins stand in the shallows of the Zoram Strand, on Ashenvale's north-west coast. Swim down into the flooded pool among the ruins and through to the cave beyond. Follow that narrow, winding cave past the naga to the portal.",
    },
    flightPaths: {
      alliance: "Auberdine, Darkshore (then ride south)",
      horde: "Zoram'gar Outpost, on the Zoram Strand",
    },
    routes: [
      {
        faction: "alliance",
        from: "Stormwind",
        steps: [
          "Take the boat from Stormwind Harbor to Auberdine in Darkshore. The harbor and this boat are new in Forever.",
          "In Auberdine, grab the flight path and 'Researching the Corruption' from Gershala Nightwhisper.",
          "Ride south out of Darkshore into Ashenvale and make for the north-west coast.",
          "The sunken ruins are in the water at 14.5, 14.6. Swim down into them to reach the cave and the portal.",
        ],
      },
      {
        faction: "alliance",
        from: "Darnassus",
        steps: [
          "Pick up 'In Search of Thaelrid' and 'Twilight Falls' on the Craftsmen's Terrace first.",
          "Take the boat from Rut'theran Village to Auberdine, then follow the Stormwind route from Auberdine.",
        ],
      },
      {
        faction: "horde",
        from: "Orgrimmar",
        steps: [
          "Fly to Splintertree Post in Ashenvale if you have it. If not, fly to the Crossroads and ride north into Ashenvale.",
          "Cross Ashenvale to the west coast. Go around Astranaar, the Alliance town in the middle of the zone.",
          "On the Zoram Strand, stop at Zoram'gar Outpost for the flight path and Je'neu Sancrea's quests.",
          "Follow the beach north to the sunken ruins at 14.5, 14.6 and swim down into them.",
        ],
      },
    ],
    warnings: [
      "The cave between the swim and the portal is full of elite naga. Go in with your whole group.",
      "Keep an eye on your breath bar during the swim in.",
      "Horde: Astranaar's guards attack on sight, so give the town a wide berth.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "environment",
      title: "Swimming sections",
      description:
        "Blackfathom Deeps is partly flooded. You swim through the ruins to get in, swim an underwater tunnel to reach Lady Sarevess, and both the Fathom Stone and Old Serra'kis are underwater. Watch your breath bar and come up for air before it runs out.",
      stepId: "s1",
    },
    {
      kind: "summon",
      title: "Fathom Stone and Baron Aquanis",
      description:
        "A standing stone sits underwater in the Moonshrine Ruins. Horde players on 'Amongst the Ruins' click it to summon Baron Aquanis. When he's dead, every player on the quest clicks the stone again to take their own Fathom Core. He also drops the Strange Water Globe that starts 'Baron Aquanis'.",
      stepId: "s7",
      optional: true,
    },
    {
      kind: "environment",
      title: "Underwater fight: Old Serra'kis",
      description:
        "Old Serra'kis lives in a flooded room you can only reach by swimming, and you fight him underwater. The real danger is drowning, so everyone has to watch their breath. Skip him if nobody wants his loot.",
      stepId: "s8",
      optional: true,
    },
    {
      kind: "event",
      title: "The four braziers before Aku'mai",
      description:
        "Aku'mai's lair is sealed. After Twilight Lord Kelris dies, light the four braziers in his room, one at a time. Each brazier calls a wave from both sides of the room. Depending on the brazier, that's 2 Aku'mai Servants, 3 Aku'mai Snapjaws, 10 Murkshallow Softshells or 4 Barbed Crustaceans per side. When all four waves are dead, the door to Aku'mai opens.",
      stepId: "s10",
    },
    {
      kind: "other",
      title: "Shrine of Gelihast",
      description:
        "After Gelihast dies, click the stone behind him for Blessing of Blackfathom. It's a free one-hour buff with a little Intellect, Spirit and Frost spell damage.",
      stepId: "s5",
      optional: true,
    },
  ],

  quests: [
    {
      id: 78924,
      name: "In Search of Thaelrid",
      faction: "alliance",
      minLevel: 20,
      giver: "Dawnwatcher Shaedlass, Craftsmen's Terrace, Darnassus",
      giverNpcId: 4786,
      shareable: true,
      objectives: ["Find Argent Guard Thaelrid inside Blackfathom Deeps"],
      turnIn: "Argent Guard Thaelrid, in an alcove of Ghamoo-ra's cave",
      xp: 5700,
      notes:
        "Thaelrid then offers 'Blackfathom Villainy'. Horde can technically take this quest too, but only inside Darnassus.",
    },
    {
      id: 78925,
      name: "Twilight Falls",
      faction: "alliance",
      minLevel: 20,
      giver: "Argent Guard Manados, Craftsmen's Terrace, Darnassus",
      giverNpcId: 4784,
      shareable: true,
      objectives: ["Collect 10 Twilight Pendants from Twilight's Hammer cultists"],
      turnIn: "Argent Guard Manados",
      xp: 6050,
      notes:
        "Any Twilight Acolyte, Aquamancer, Elementalist, Loreseeker, Reaver or Shadowmage can drop a pendant. They fill the second half of the dungeon.",
    },
    {
      id: 78923,
      name: "Knowledge in the Deeps",
      faction: "alliance",
      minLevel: 18,
      giver: "Gerrig Bonegrip, The Forlorn Cavern, Ironforge",
      giverNpcId: 2786,
      shareable: true,
      objectives: ["Find the Lorgalis Manuscript"],
      turnIn: "Gerrig Bonegrip",
      xp: 6550,
      notes: "The manuscript lies in an alcove of the cave where you fight Ghamoo-ra.",
    },
    {
      id: 78926,
      name: "Researching the Corruption",
      faction: "alliance",
      minLevel: 18,
      giver: "Gershala Nightwhisper, Auberdine, Darkshore",
      giverNpcId: 8997,
      shareable: true,
      prerequisite:
        "Optional breadcrumb: 'The Corruption Abroad' from Argos Nightwhisper in Stormwind sends you here. It's worth 1,450 XP and some Darnassus reputation.",
      objectives: ["Collect 8 Corrupted Brain Stems from naga and satyrs"],
      turnIn: "Gershala Nightwhisper",
      xp: 2400,
      notes:
        "Blackfathom naga (Myrmidons, Oracles, Sea Witches, Tide Priestesses), Fallenroot satyrs and Lady Sarevess drop them, both outside and inside the dungeon.",
    },
    {
      id: 78921,
      name: "Blackfathom Villainy",
      faction: "alliance",
      minLevel: 18,
      giver: "Argent Guard Thaelrid, in an alcove of Ghamoo-ra's cave",
      giverNpcId: 4787,
      startsInside: true,
      shareable: true,
      objectives: ["Loot the Head of Kelris from Twilight Lord Kelris"],
      turnIn: "Dawnwatcher Selgorm, Darnassus",
      xp: 7850,
    },
    {
      id: 6564,
      name: "Allegiance to the Old Gods",
      faction: "horde",
      minLevel: 17,
      giver: "Je'neu Sancrea, Zoram'gar Outpost, Ashenvale",
      giverNpcId: 12736,
      shareable: false,
      prerequisite:
        "Loot a Damp Note from a Blackfathom Tide Priestess in the cave outside the dungeon and take it to Je'neu Sancrea. She then gives you this quest.",
      objectives: ["Kill Lorgus Jett"],
      turnIn: "Je'neu Sancrea",
      xp: 6300,
    },
    {
      id: 6563,
      name: "The Essence of Aku'mai",
      faction: "horde",
      minLevel: 18,
      giver: "Je'neu Sancrea, Zoram'gar Outpost, Ashenvale",
      giverNpcId: 12736,
      shareable: true,
      prerequisite:
        "Optional breadcrumb: 'Trouble in the Deeps' from Tsunaman in Stonetalon Mountains.",
      objectives: ["Collect 20 Sapphires of Aku'mai"],
      turnIn: "Je'neu Sancrea",
      xp: 1750,
      notes:
        "Done outside the portal: the sapphires are crystals growing on the walls of the approach cave.",
    },
    {
      id: 908,
      name: "Amongst the Ruins",
      faction: "horde",
      minLevel: 21,
      giver: "Je'neu Sancrea, Zoram'gar Outpost, Ashenvale",
      giverNpcId: 12736,
      shareable: true,
      objectives: [
        "Click the underwater Fathom Stone to summon Baron Aquanis, and kill him",
        "Click the stone again to take the Fathom Core",
      ],
      turnIn: "Je'neu Sancrea",
      xp: 6550,
      notes: "Each player on the quest has to click the stone for their own Fathom Core.",
    },
    {
      id: 78920,
      name: "Baron Aquanis",
      faction: "horde",
      minLevel: 21,
      giver: "Strange Water Globe, dropped by Baron Aquanis",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Strange Water Globe to Je'neu Sancrea"],
      turnIn: "Je'neu Sancrea, Zoram'gar Outpost",
      xp: 7250,
    },
    {
      id: 78922,
      name: "Blackfathom Villainy",
      faction: "horde",
      minLevel: 18,
      giver: "Argent Guard Thaelrid, in an alcove of Ghamoo-ra's cave",
      giverNpcId: 4787,
      startsInside: true,
      shareable: true,
      objectives: ["Loot the Head of Kelris from Twilight Lord Kelris"],
      turnIn: "Bashana Runetotem, Thunder Bluff",
      xp: 7850,
    },
    {
      id: 1740,
      name: "The Orb of Soran'ruk",
      faction: "both",
      minLevel: 20,
      giver: "Doan Karhan, near Camp Taurajo, The Barrens",
      objectives: [
        "Loot 3 Soran'ruk Fragments from Twilight Acolytes in Blackfathom Deeps",
        "Get 1 Large Soran'ruk Fragment from a caster in Shadowfang Keep",
      ],
      turnIn: "Doan Karhan",
      notes: "Warlock only.",
    },
    {
      id: 1654,
      name: "The Test of Righteousness",
      faction: "alliance",
      minLevel: 20,
      giver: "Jordan Stilwell, Ironforge",
      prerequisite: "Part of the paladin chain that starts with the Tome of Valor in Cathedral Square, Stormwind.",
      objectives: [
        "Bring Jordan Stilwell Whitestone Oak Lumber, Jordan's Refined Ore Shipment, Jordan's Smithing Hammer and a Purified Kor Gem",
      ],
      turnIn: "Jordan Stilwell, Ironforge",
      notes:
        "Paladin only. The Blackfathom part is the Kor Gem: take 'Seeking the Kor Gem' from Thundris Windweaver in Auberdine, kill Blackfathom naga until a Corrupted Kor Gem drops, and he purifies it for you.",
    },
    {
      name: "A Moon-Kissed Blade",
      faction: "horde",
      minLevel: 20,
      giver: "Horde paladin chain that starts with 'Diplomatic Incident' at Bandarian Keep, Tirisfal Glades",
      objectives: [
        "Bring Trevan Rol his Weapon Notes, Whitestone Oak Lumber, an Enchanted Silver Ingot and a Purified Kor Gem",
      ],
      turnIn: "Trevan Rol, The Sepulcher, Silverpine Forest",
      notes:
        "Paladin only, new in Forever. Like the Alliance version, it needs a Purified Kor Gem, and the Corrupted Kor Gems come from Blackfathom naga.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Zoram Strand ruins",
      kind: "entrance",
      text:
        "Get your quests before you come: Darnassus, Ironforge and Auberdine for Alliance, Zoram'gar Outpost for Horde. Swim down into the flooded ruins and come up in the cave beyond. Clear the elite naga along the cave, and pick the Sapphires of Aku'mai off its walls on the way to the portal.",
      objectives: [
        { text: "Have In Search of Thaelrid (Dawnwatcher Shaedlass, Darnassus)", quest: "In Search of Thaelrid" },
        { text: "Have Twilight Falls (Argent Guard Manados, Darnassus)", quest: "Twilight Falls" },
        { text: "Have Knowledge in the Deeps (Gerrig Bonegrip, Ironforge)", quest: "Knowledge in the Deeps" },
        { text: "Have Researching the Corruption (Gershala Nightwhisper, Auberdine)", quest: "Researching the Corruption" },
        { text: "Have The Essence of Aku'mai (Je'neu Sancrea, Zoram'gar)", quest: "The Essence of Aku'mai" },
        { text: "Have Amongst the Ruins (Je'neu Sancrea, Zoram'gar)", quest: "Amongst the Ruins" },
        { text: "Pick 20 Sapphires of Aku'mai off the cave walls", quest: "The Essence of Aku'mai" },
        {
          text: "No Lorgus Jett quest yet? Loot a Damp Note from a Blackfathom Tide Priestess here and take it to Je'neu",
          quest: "Allegiance to the Old Gods",
          optional: true,
        },
        { text: "Start collecting Corrupted Brain Stems from the naga", quest: "Researching the Corruption" },
        {
          text: "Paladins: kill naga for a Corrupted Kor Gem (you need 'Seeking the Kor Gem' first)",
          quest: "The Test of Righteousness",
          optional: true,
        },
        {
          text: "Horde paladins: you need a Corrupted Kor Gem from these naga too",
          quest: "A Moon-Kissed Blade",
          optional: true,
        },
      ],
      warnings: ["The naga in the approach cave are elite. Pull them one pack at a time."],
    },
    {
      id: "s2",
      title: "Entrance tunnel",
      kind: "trash",
      text:
        "Go through the portal and follow the tunnel down. Murkshallow Snapclaw crabs and Blindlight murlocs guard it. Let the tank pull each pack back to you.",
      objectives: [{ text: "Keep collecting Corrupted Brain Stems", quest: "Researching the Corruption" }],
      warnings: ["Snapclaws hit hard and can disarm the tank. Healers, expect a few rough seconds."],
    },
    {
      id: "s3",
      title: "Pool of Ask'ar",
      kind: "boss",
      text:
        "The tunnel opens onto a big cave lake, the Pool of Ask'ar. Ghamoo-ra, a giant turtle, lives here, and naga guard the shores. Clear the packs around him, then kill him. Check the alcoves of this cave for the Lorgalis Manuscript and for Argent Guard Thaelrid.",
      bossIds: ["ghamoo-ra"],
      objectives: [
        { text: "Find the Lorgalis Manuscript in an alcove", quest: "Knowledge in the Deeps" },
        { text: "Talk to Argent Guard Thaelrid in an alcove", quest: "In Search of Thaelrid" },
        { text: "Accept Blackfathom Villainy from Thaelrid", quest: "Blackfathom Villainy" },
      ],
      warnings: [
        "Blackfathom Myrmidons disarm the tank for 8 seconds. Healers, expect a few rough seconds.",
        "Blackfathom Sea Witches freeze everyone near them with Frost Nova. Ranged, keep your distance.",
      ],
    },
    {
      id: "s4",
      title: "Lady Sarevess",
      kind: "boss",
      text:
        "Find the underwater tunnel leading out of the lake and swim through it to a side cave. Lady Sarevess waits there with two naga guards. Fill your breath bar before you dive.",
      bossIds: ["lady-sarevess"],
      objectives: [{ text: "Sarevess drops a Corrupted Brain Stem too", quest: "Researching the Corruption" }],
      shortcuts: [
        {
          kind: "skip",
          text: "Gelihast's cave is a side path. Skip it unless you want his loot or the Blessing of Blackfathom.",
          toStep: "s6",
        },
      ],
      warnings: [
        "Her Forked Lightning hits a cone in front of her and jumps between players. Stay out of her front and spread out.",
      ],
    },
    {
      id: "s5",
      title: "Gelihast",
      kind: "boss",
      text:
        "Before the tunnel down to the Moonshrine, a side path leads up to Gelihast's murloc cave. Pull the murlocs one or two at a time and drag them well back toward the way you came, then pull Gelihast alone. Afterwards, click the stone behind him for Blessing of Blackfathom.",
      bossIds: ["gelihast"],
      objectives: [{ text: "Click the shrine stone for Blessing of Blackfathom", optional: true }],
      optional: true,
    },
    {
      id: "s6",
      title: "Twilight tunnels",
      kind: "trash",
      text:
        "Take the tunnel down toward the Moonshrine. It fills with Fallenroot satyrs and Twilight's Hammer cultists. Some satyrs hide in stealth until they jump you, so let the tank lead. Lorgus Jett, the target of a Horde quest, stands along these tunnels.",
      bossIds: ["lorgus-jett"],
      objectives: [
        { text: "Kill Lorgus Jett", quest: "Allegiance to the Old Gods" },
        { text: "Start collecting Twilight Pendants", quest: "Twilight Falls" },
        { text: "Warlocks: loot Soran'ruk Fragments from Twilight Acolytes", quest: "The Orb of Soran'ruk" },
      ],
      warnings: [
        "Fallenroot Hellcallers Mana Burn your healer. Interrupt or stun every cast.",
        "Twilight Shadowmages can take over a player with Dominate Mind. Kill them first.",
      ],
    },
    {
      id: "s7",
      title: "Moonshrine Ruins",
      kind: "trash",
      text:
        "Continue into the Moonshrine Ruins. The Fathom Stone, a standing stone, sits underwater here. Horde players on 'Amongst the Ruins' clear around it, click it to summon Baron Aquanis, then click it again after he dies.",
      bossIds: ["baron-aquanis"],
      objectives: [
        { text: "Click the Fathom Stone and kill Baron Aquanis", quest: "Amongst the Ruins" },
        { text: "Click the stone again for your Fathom Core", quest: "Amongst the Ruins" },
        { text: "Loot the Strange Water Globe from Aquanis to start the quest", quest: "Baron Aquanis" },
      ],
      shortcuts: [
        {
          kind: "skip",
          text: "Not on the Horde quest? Leave the Fathom Stone alone. Baron Aquanis has no loot table.",
        },
        {
          kind: "skip",
          text: "Old Serra'kis is optional and fought underwater. If nobody wants his loot, go straight on to Kelris.",
          toStep: "s9",
        },
      ],
    },
    {
      id: "s8",
      title: "Old Serra'kis",
      kind: "boss",
      text:
        "Old Serra'kis swims in a flooded room beside the Fathom Stone area. You can only get there by swimming, and the whole fight is underwater. Fill your breath bar, then go in together and burn him fast.",
      bossIds: ["old-serrakis"],
      optional: true,
      warnings: ["If your breath bar runs low, swim out for air. Drowning is the only real way to die here."],
    },
    {
      id: "s9",
      title: "Moonshrine Sanctum",
      kind: "boss",
      text:
        "Next is the Moonshrine Sanctum, Twilight Lord Kelris's ceremonial chamber. Clear the cultists around the room first. Pull casters back behind the wall at the entrance with a line-of-sight (LoS) pull: step out of their view so they have to walk to you. Then kill Kelris.",
      bossIds: ["twilight-lord-kelris"],
      objectives: [
        { text: "Loot the Head of Kelris", quest: "Blackfathom Villainy" },
        { text: "Finish your 10 Twilight Pendants", quest: "Twilight Falls" },
      ],
      warnings: ["Kelris's Sleep can hit the healer. Have a magic dispel or a backup healer ready."],
    },
    {
      id: "s10",
      title: "The four braziers",
      kind: "event",
      text:
        "With Kelris dead, light the four braziers in his room, one at a time. Each one calls a wave of Aku'mai's creatures from both sides of the room. Kill the whole wave, take a breather, then light the next. After the fourth wave, the big door to Aku'mai opens.",
      objectives: [{ text: "Light all four braziers and kill every wave" }],
      warnings: [
        "Never light several at once. The waves stack up and wipe groups.",
        "The Murkshallow Softshell wave is the biggest. Tanks, have your area threat ready.",
      ],
    },
    {
      id: "s11",
      title: "Aku'mai's Lair",
      kind: "boss",
      text:
        "Go through the open door into Aku'mai's lair. Clear the creatures inside, then have the tank pull the hydra away from the healer and ranged players.",
      bossIds: ["akumai"],
    },
    {
      id: "s12",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Hearth, or walk back out the way you came. Horde: Je'neu Sancrea at Zoram'gar Outpost takes the Lorgus Jett, sapphire, Fathom Core and Water Globe quests, and Bashana Runetotem in Thunder Bluff takes the Head of Kelris. Alliance: Auberdine, Ironforge and Darnassus.",
      objectives: [
        { text: "Turn in Allegiance to the Old Gods", quest: "Allegiance to the Old Gods" },
        { text: "Turn in The Essence of Aku'mai", quest: "The Essence of Aku'mai" },
        { text: "Turn in Amongst the Ruins", quest: "Amongst the Ruins" },
        { text: "Turn in Baron Aquanis", quest: "Baron Aquanis" },
        { text: "Turn in the Head of Kelris", quest: "Blackfathom Villainy" },
        { text: "Turn in Twilight Falls in Darnassus", quest: "Twilight Falls" },
        { text: "Turn in Knowledge in the Deeps in Ironforge", quest: "Knowledge in the Deeps" },
        { text: "Turn in Researching the Corruption in Auberdine", quest: "Researching the Corruption" },
      ],
    },
  ],

  bosses: [
    {
      id: "ghamoo-ra",
      name: "Ghamoo-ra",
      creatureType: "Beast (giant turtle)",
      kind: "boss",
      location: "The Pool of Ask'ar, the first big cave lake",
      summary: "A heavily armored turtle that tramples the people around it. Simple, but physical attackers hit him for less.",
      abilities: [
        {
          name: "Trample",
          description: "Stomps the area around him, hurting everyone close by. It can catch anyone near him at any moment.",
          danger: "medium",
          counter: "Ranged and the healer stand back. Melee keep their health up.",
        },
        {
          name: "High armor",
          description: "Physical attacks do reduced damage to him. Spells hit him normally.",
          danger: "low",
          counter: "Warriors use Sunder Armor and druids Faerie Fire. Casters carry the damage.",
        },
      ],
      strategy: [
        "Clear the packs around the lake first.",
        "Tank turns him away from the group and moves him back into place after a Trample.",
        "Casters do most of the damage. Stuns and fears work on him.",
        "Healer stays at max range and tops off anyone Trample hits.",
      ],
    },
    {
      id: "lady-sarevess",
      name: "Lady Sarevess",
      creatureType: "Humanoid (naga)",
      kind: "boss",
      location: "Side cave reached through an underwater tunnel from the Pool of Ask'ar",
      summary: "A naga sorceress with two guards. Her lightning chains through groups that bunch up in front of her.",
      abilities: [
        {
          name: "Forked Lightning",
          description: "Lightning in a cone in front of her that jumps from player to player.",
          danger: "high",
          counter: "Tank faces her away. Everyone else spreads out. Interrupt it when you can, but expect a Frost Nova on anyone close to her after an interrupt.",
        },
        {
          name: "Frost Nova",
          description: "Freezes everyone near her in place. She then backs off and shoots at them.",
          danger: "medium",
          counter: "Ranged stay out of her reach. The tank gets back on her as soon as the freeze ends.",
        },
        {
          name: "Slow",
          description: "Slows a random player, and anyone who tries to fight her from range while running away.",
          danger: "low",
        },
      ],
      adds: "Two naga guards.",
      strategy: [
        "Crowd-control (CC) one guard, for example with Polymorph, so it sits out the fight.",
        "Kill the other guard first, then the CC'd one, then Sarevess.",
        "Tank faces Sarevess away from the group while everyone spreads out.",
        "Interrupt Forked Lightning whenever you can.",
      ],
      roles: {
        tank: "Pick up all three at the pull, then keep Sarevess facing away.",
        healer: "Stand apart from everyone so her lightning can't jump to you.",
      },
    },
    {
      id: "gelihast",
      name: "Gelihast",
      creatureType: "Humanoid (murloc)",
      kind: "optional",
      location: "His murloc cave, up a side path before the tunnel down to the Moonshrine, with the Shrine of Gelihast behind him",
      summary: "A murloc chief in a crowded cave. The fight is the room, not the boss.",
      abilities: [
        {
          name: "Net",
          description: "Roots a random player in place for 10 seconds. A netted player also loses some threat.",
          danger: "low",
          counter: "Nothing to fear on its own. Just don't get netted next to murlocs you haven't killed yet.",
        },
      ],
      strategy: [
        "Pull the murlocs one or two at a time and drag them far back. There's no good corner to hide behind.",
        "When the cave is empty, pull Gelihast alone.",
        "Click the stone behind him for Blessing of Blackfathom.",
      ],
    },
    {
      id: "lorgus-jett",
      name: "Lorgus Jett",
      kind: "optional",
      location: "Along the tunnels past Lady Sarevess",
      summary: "A miniboss that Horde players need for 'Allegiance to the Old Gods'. An easy fight.",
      abilities: [
        {
          name: "Lightning Shield",
          description: "Shocks anyone who hits him in melee.",
          danger: "low",
          counter: "Healer keeps an eye on the melee.",
        },
      ],
      strategy: [
        "Clear any packs near him.",
        "Tank and spank: the tank holds him in place and everyone else simply kills him.",
        "Don't pull threat off the tank early.",
      ],
    },
    {
      id: "baron-aquanis",
      name: "Baron Aquanis",
      kind: "event",
      location: "The underwater Fathom Stone in the Moonshrine Ruins",
      summary: "A summoned miniboss for the Horde quest 'Amongst the Ruins'. An easy fight, but it may happen underwater.",
      trigger: "A Horde player on 'Amongst the Ruins' clicks the Fathom Stone.",
      abilities: [],
      strategy: [
        "Clear the area around the stone first.",
        "Summon him, then tank and spank. Watch your breath bar if you're underwater.",
        "After he dies, everyone on the quest clicks the stone for a Fathom Core.",
        "Loot the Strange Water Globe he drops. It starts the 'Baron Aquanis' quest.",
      ],
    },
    {
      id: "old-serrakis",
      name: "Old Serra'kis",
      kind: "optional",
      location: "A flooded room beside the Fathom Stone area, reachable only by swimming",
      summary: "An underwater fight against a big sea creature. Drowning is more dangerous than the boss.",
      abilities: [
        {
          name: "Self-heal",
          description: "Now and then he heals himself as he attacks.",
          danger: "low",
          counter: "Burn him quickly so the heals don't drag the fight out.",
        },
      ],
      strategy: [
        "Only go if someone wants his loot.",
        "Fill your breath bar first, then swim in together.",
        "Everyone watches their breath. Swim out for air before it runs out.",
      ],
      roles: {
        tank: "Hold threat, but don't stay past the end of your breath bar.",
        healer: "Top people off before the dive, so you can save mana for the fight.",
      },
    },
    {
      id: "twilight-lord-kelris",
      name: "Twilight Lord Kelris",
      creatureType: "Humanoid (orc warlock)",
      kind: "boss",
      location: "The Moonshrine Sanctum, the ceremonial chamber before Aku'mai",
      summary: "The Twilight's Hammer leader. He puts players to sleep and keeps Mind Blasting the tank.",
      abilities: [
        {
          name: "Sleep",
          description: "Puts a random player to sleep. It can be the healer or the tank. It can't be interrupted.",
          danger: "high",
          counter: "Dispel it (it's magic). Have a second player ready to heal if your healer is asleep.",
        },
        {
          name: "Mind Blast",
          description: "Repeated Shadow damage on the tank. It can't be interrupted.",
          danger: "medium",
          counter: "Healer keeps the tank topped up.",
        },
      ],
      adds: "Twilight's Hammer cultists fill his chamber. Clear them before the pull.",
      strategy: [
        "Clear the whole room first, pulling casters back behind the entrance wall.",
        "Tank pulls Kelris away from the group.",
        "Dispel Sleep at once, especially on the tank or healer.",
        "If the tank is asleep, everyone else eases off so Kelris doesn't turn on you.",
      ],
      roles: {
        tank: "When you wake up, taunt or use your strongest threat moves to get him back.",
        healer: "Agree before the pull who heals if you get slept.",
      },
    },
    {
      id: "akumai",
      name: "Aku'mai",
      creatureType: "Beast (hydra)",
      kind: "final",
      location: "Aku'mai's Lair, behind the brazier door",
      summary: "The Old Gods' pet hydra and the last boss. Get out of the poison clouds and keep the tank alive through Frenzied Rage.",
      abilities: [
        {
          name: "Poison Cloud",
          description: "A cloud on the ground that deals heavy Nature damage every 5 seconds to anyone inside, for up to 45 seconds.",
          danger: "high",
          counter: "Walk out of it at once. The cast can be interrupted.",
        },
        {
          name: "Frenzied Rage",
          description: "For 5 seconds he attacks 75% faster.",
          danger: "high",
          counter: "Tank uses a defensive cooldown. Stun him if you can. Healer focuses the tank.",
        },
      ],
      strategy: [
        "Clear the creatures in the lair first.",
        "Tank pulls Aku'mai away from the healer and ranged players.",
        "Step out of every Poison Cloud right away. Nobody but the tank should be taking damage.",
        "Save stuns and tank cooldowns for Frenzied Rage.",
      ],
      roles: {
        tank: "Move him out of clouds. Pop a cooldown for each Frenzied Rage.",
        healer: "Heal the tank. If you're healing anyone else, they're standing in poison.",
        dps: "Interrupt Poison Cloud. Keep your stuns for Frenzied Rage.",
      },
    },
  ],

  dangers: [
    {
      name: "Twilight Shadowmage",
      npcId: 4813,
      where: "Twilight tunnels, Moonshrine Sanctum",
      threat: "Dominate Mind takes over a player and turns them on the group. It also hits the tank with Shadow Bolts.",
      counter: "Kill it first. Use a line-of-sight pull so it walks to you.",
    },
    {
      name: "Fallenroot Hellcaller",
      npcId: 4799,
      where: "Satyr tunnels",
      threat: "Mana Burn drains your healer's mana. It casts Shadow Bolt in between.",
      counter: "Interrupt or stun every Mana Burn.",
    },
    {
      name: "Twilight Acolyte",
      npcId: 4809,
      where: "Twilight tunnels, Moonshrine Sanctum",
      threat: "Heals itself and its friends, and puts Renew on them.",
      counter: "Interrupt or stun the heal cast, and kill acolytes early.",
    },
    {
      name: "Fallenroot Shadowstalker",
      npcId: 4798,
      where: "Satyr tunnels",
      threat: "Hides in stealth until it attacks, then puts Curse of Weakness on the tank.",
      counter: "Let the tank walk in front. Remove the curse if you can.",
    },
    {
      name: "Murkshallow Snapclaw",
      threat: "A crab that hits very hard and can disarm the tank.",
      counter: "Healer, be ready for spikes. DPS, go easy while the tank is disarmed.",
    },
    {
      name: "Blackfathom Myrmidon",
      npcId: 4807,
      where: "Naga areas, inside and outside",
      threat: "Disarms the tank for 8 seconds, which makes holding threat harder.",
      counter: "DPS hold back a little during the disarm.",
    },
    {
      name: "Blackfathom Sea Witch",
      npcId: 4805,
      where: "Naga areas inside the dungeon",
      threat: "Frost Nova freezes everyone near it.",
      counter: "Ranged and the healer stay spread out and away from it.",
    },
  ],

  loot: [
    { itemId: 6908, name: "Ghamoo-ra's Bind", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "ghamoo-ra" } },
    { itemId: 273839, name: "Spiked Shell Band", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "ghamoo-ra" } },
    { itemId: 6907, name: "Tortoise Armor", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "ghamoo-ra" } },
    { itemId: 11121, name: "Darkwater Talwar", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "lady-sarevess" } },
    { itemId: 888, name: "Naga Battle Gloves", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "lady-sarevess" } },
    { itemId: 3078, name: "Naga Heartpiercer", slot: "Ranged", type: "Bow", source: { kind: "boss", bossId: "lady-sarevess" } },
    { itemId: 273843, name: "Fallenroot Longbow", slot: "Ranged", type: "Bow", source: { kind: "boss", bossId: "lorgus-jett" } },
    { itemId: 273842, name: "Treacherous Treads", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "lorgus-jett" } },
    { itemId: 273841, name: "Twilight Maul", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "lorgus-jett" } },
    { itemId: 6906, name: "Algae Fists", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "gelihast" } },
    { itemId: 273141, name: "Blueprint: Fishing Rack", slot: "Recipe", type: "Fishing", source: { kind: "boss", bossId: "gelihast" } },
    { itemId: 273840, name: "Cursed Murloc Eye", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "gelihast" } },
    { itemId: 6905, name: "Reef Axe", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "gelihast" } },
    { itemId: 6902, name: "Bands of Serra'kis", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "old-serrakis" } },
    { itemId: 6904, name: "Bite of Serra'kis", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "old-serrakis" } },
    { itemId: 6901, name: "Glowing Thresher Cape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "old-serrakis" } },
    { itemId: 6903, name: "Gaze Dreamer Pants", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "twilight-lord-kelris" } },
    { itemId: 1155, name: "Rod of the Sleepwalker", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "twilight-lord-kelris" } },
    { itemId: 273846, name: "Twilight Lord Girdle", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "twilight-lord-kelris" } },
    { itemId: 5881, name: "Head of Kelris", slot: "Quest", type: "Quest Item", source: { kind: "boss", bossId: "twilight-lord-kelris" }, note: "For Blackfathom Villainy." },
    { itemId: 6910, name: "Leech Pants", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "akumai" } },
    { itemId: 6911, name: "Moss Cinch", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "akumai" } },
    { itemId: 6909, name: "Strike of the Hydra", slot: "Two-Hand", type: "Sword", source: { kind: "boss", bossId: "akumai" } },
    { itemId: 1454, name: "Axe of the Enforcer", slot: "One-Hand", type: "Axe", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 3414, name: "Crested Scepter", slot: "Main Hand", type: "Mace", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 3413, name: "Doomspike", slot: "One-Hand", type: "Dagger", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 3416, name: "Martyr's Chain", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 3417, name: "Onyx Claymore", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Trash (zone drop)" } },
    { itemId: 2034, name: "Scholarly Robes", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Trash (zone drop)" } },
  ],

  tips: [
    {
      role: "all",
      text: "Pick up every quest before you swim in. Only 'Blackfathom Villainy' and the Horde 'Baron Aquanis' start inside.",
    },
    {
      role: "all",
      text: "Warlocks (Unending Breath) and shamans (Water Breathing) can give the group longer breath for the underwater parts.",
      fromClassic: true,
    },
    {
      role: "all",
      text: "Lorgus Jett can stand in different spots from run to run. If he isn't where you expect, check the other tunnels.",
      fromClassic: true,
    },
    { role: "tank", text: "Line-of-sight pull the Twilight casters: pull, then step around a corner so they have to come to you." },
    { role: "healer", text: "Bring a magic dispel for Kelris's Sleep, and agree on a backup healer before that pull." },
    { role: "dps", text: "Interrupt Hellcallers' Mana Burn and Acolytes' heals. On Aku'mai, save your stuns for Frenzied Rage." },
  ],

  sources: [
    { label: "Warcraft Tavern: Blackfathom Deeps guide", url: "https://www.warcrafttavern.com/forever/guides/blackfathom-deeps/" },
    { label: "Warcraft Tavern: Blackfathom Deeps quests", url: "https://www.warcrafttavern.com/forever/guides/blackfathom-deeps-quests/" },
    { label: "Method: Blackfathom Deeps guide", url: "https://www.method.gg/wow-forever/dungeons/blackfathom-deeps" },
    { label: "Warcraft Wiki: Blackfathom Deeps (Classic)", url: "https://warcraft.wiki.gg/wiki/Blackfathom_Deeps_(Classic)" },
    { label: "Almar's Guides: Blackfathom Deeps (Classic route)", url: "https://almarsguides.com/wow/instances/classic/blackfathomdepths/" },
    { label: "Warcraft Wiki: Seeking the Kor Gem", url: "https://warcraft.wiki.gg/wiki/Seeking_the_Kor_Gem" },
    { label: "Wowhead: The Orb of Soran'ruk", url: "https://www.wowhead.com/forever/quest=1740/the-orb-of-soranruk" },
    { label: "Wowhead: The Test of Righteousness", url: "https://www.wowhead.com/forever/quest=1654/the-test-of-righteousness" },
    { label: "Wowhead: A Moon-Kissed Blade", url: "https://www.wowhead.com/forever/quest=95036/a-moon-kissed-blade" },
    { label: "Wowhead: Blessing of Blackfathom", url: "https://www.wowhead.com/forever/spell=8733/blessing-of-blackfathom" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
