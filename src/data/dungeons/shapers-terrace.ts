import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "shapers-terrace",
  name: "Shaper's Terrace",
  abbr: "ShT",
  isNew: true,
  levels: { min: 58, max: 60 },
  zone: "Un'Goro Crater",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Titan facility built like a jungle crater",
  estMinutes: [75, 120],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "A titan facility above Marshal's Refuge, laid out like a small copy of Un'Goro Crater and full of tougher versions of the crater's dinosaurs. Feed Power Crystals into four Archival Panels to unlock the final boss, Nanaya.",
  atAGlance: [
    "Bring 15 each of Red, Blue, Green and Yellow Power Crystals. Each Archival Panel eats 15 of one colour, and all four must be fed before you can summon Nanaya.",
    "Only the four Archival Panels and Nanaya are needed to finish the dungeon. The five dinosaur bosses are optional, so skip them if you're short on time.",
    "It's wide open and mounts work inside. Do one clockwise loop: west, north, east, south, then back to the central platform.",
    "Bring fear protection. Devilsaurs, Tyrannosaurs and Titanosaur all have Terrifying Roar, and a fear into another pack is the usual wipe.",
    "Empty-looking ground often hides stealthed Ravasaur Stalkers. Don't run across open areas carelessly.",
    "On the south-east side the path runs along the dungeon's edge. Falling off takes you out of the instance.",
  ],
  legacy: {
    challenge: "Master Spelunker",
    requirement: "Kill Nanaya, the final boss.",
  },
  tags: ["item-required", "event", "optional-bosses", "long", "jump"],

  gettingThere: {
    entrance: {
      zone: "Un'Goro Crater",
      subzone: "Hill above Marshal's Refuge",
      coords: [48.1, 6.1],
      description:
        "The portal sits on a hilltop above Marshal's Refuge, in the north of the crater. Take the path that heads north past the Northern Crystal Pylon and follow it up to the top.",
    },
    flightPaths: {
      alliance: "Marshal's Refuge, Un'Goro Crater (next closest: Gadgetzan, Tanaris)",
      horde: "Marshal's Refuge, Un'Goro Crater (next closest: Gadgetzan, Tanaris)",
    },
    routes: [
      {
        faction: "both",
        from: "Marshal's Refuge",
        steps: [
          "Fly to Marshal's Refuge in northern Un'Goro Crater.",
          "Find the path north of the Northern Crystal Pylon and ride up the hill.",
          "The portal is at the top, at 48.1, 6.1.",
        ],
      },
      {
        faction: "both",
        from: "Gadgetzan (no Marshal's Refuge flight path yet)",
        steps: [
          "Fly to Gadgetzan in Tanaris.",
          "Ride south-west to the ramp on Tanaris's western edge that leads down into Un'Goro Crater.",
          "Cross the crater north-west to Marshal's Refuge and learn the flight path there.",
          "Follow the Marshal's Refuge directions above.",
        ],
      },
    ],
    warnings: [
      "If you ride across Un'Goro, watch for devilsaurs and other big dinosaurs roaming the crater.",
    ],
  },

  requirements: [
    {
      kind: "item",
      name: "15 Red Power Crystals",
      itemId: 11186,
      mandatory: true,
      unlocks: "The Red Archival Panel, which summons Cinder. All four panels must be fed before Nanaya can be summoned.",
      howToGet:
        "Gather them from crystal clusters around Un'Goro Crater, or inside the dungeon at the cost of extra fights. One player needs all 15 in their bags to use the panel.",
    },
    {
      kind: "item",
      name: "15 Blue Power Crystals",
      itemId: 11184,
      mandatory: true,
      unlocks: "The Blue Archival Panel, which summons Snowtalon. All four panels must be fed before Nanaya can be summoned.",
      howToGet:
        "Gather them around Un'Goro Crater. Inside, the waterfall area north of Titanosaur's road has plenty. One player needs all 15 in their bags to use the panel.",
    },
    {
      kind: "item",
      name: "15 Green Power Crystals",
      itemId: 11185,
      mandatory: true,
      unlocks: "The Green Archival Panel, which summons Vitrix. All four panels must be fed before Nanaya can be summoned.",
      howToGet:
        "Gather them from crystal clusters around Un'Goro Crater, or inside the dungeon at the cost of extra fights. One player needs all 15 in their bags to use the panel.",
    },
    {
      kind: "item",
      name: "15 Yellow Power Crystals",
      itemId: 11188,
      mandatory: true,
      unlocks: "The Yellow Archival Panel, which summons Bolt. All four panels must be fed before Nanaya can be summoned.",
      howToGet:
        "Gather them from crystal clusters around Un'Goro Crater, or inside the dungeon at the cost of extra fights. One player needs all 15 in their bags to use the panel.",
    },
  ],

  mechanics: [
    {
      kind: "summon",
      title: "Red Archival Panel: Cinder",
      description:
        "At the top of the hill in the west. Click it with 15 Red Power Crystals in your bags to summon Cinder. Without the crystals, the panel gives you nothing to click.",
      stepId: "s2",
    },
    {
      kind: "summon",
      title: "Blue Archival Panel: Snowtalon",
      description: "In the cave behind the left waterfall in the north-west. 15 Blue Power Crystals summon Snowtalon.",
      stepId: "s4",
    },
    {
      kind: "summon",
      title: "Green Archival Panel: Vitrix",
      description:
        "In the Regrowth Vestibule, behind a gate in the northern mountainside. 15 Green Power Crystals summon Vitrix. Feeding the panel is what counts, even if you don't kill him.",
      stepId: "s6",
    },
    {
      kind: "summon",
      title: "Yellow Archival Panel: Bolt",
      description: "Just past Venomridge, south of the Achromatic Crystal. 15 Yellow Power Crystals summon Bolt.",
      stepId: "s11",
    },
    {
      kind: "summon",
      title: "Titan Panel: Nanaya",
      description:
        "On the Pillar of Assimilation in the middle of the crater. It only works once all four Archival Panels have been fed. Kill the Stone Guardians at the entrance first.",
      stepId: "s12",
    },
    {
      kind: "environment",
      title: "The crater's edge",
      description:
        "Past the Direhorn Matriarch, the path runs along a narrow strip beside a small lake, right at the edge of the dungeon. Falling off takes you out of the instance, and you have to come back in.",
      stepId: "s8",
    },
  ],

  quests: [
    {
      id: 95790,
      name: "Digestible Research",
      faction: "alliance",
      minLevel: 55,
      giver: "Torn Field Journal, at the abandoned camp by the pond just inside the dungeon",
      startsInside: true,
      shareable: false,
      objectives: ["Collect 15 Partially Digested Journal Pages from dinosaurs in the dungeon"],
      turnIn: "Curator Thorius, Hall of Explorers, Ironforge (71.4, 16.0)",
      xp: 17650,
      notes: "Each player has to click the journal themselves, because the quest can't be shared.",
    },
    {
      id: 95925,
      name: "Mapping the Way Forward",
      faction: "alliance",
      minLevel: 55,
      giver: "Curator Thorius, Hall of Explorers, Ironforge (71.4, 16.0)",
      giverNpcId: 8256,
      shareable: false,
      objectives: [
        "Use the Explorers' League Cartographer's Kit at the Western Gates",
        "Use it at the Unearthed Stone Watcher",
        "Use it in the Regrowth Vestibule",
        "Use it at the Achromatic Crystal",
        "Use it at the Pillar of Assimilation",
      ],
      xp: 17650,
      notes: "Thorius hands you the Cartographer's Kit when you accept. All five landmarks are on the normal loop around the crater.",
    },
    {
      id: 95924,
      name: "Panic at the Digsite",
      faction: "alliance",
      minLevel: 55,
      giver: "Curator Thorius, Hall of Explorers, Ironforge (71.4, 16.0)",
      giverNpcId: 8256,
      shareable: true,
      objectives: ["Kill 6 Ravasaur Matriarchs", "Kill 9 Ironhide Ravasaurs", "Kill Venomridge"],
      xp: 17650,
    },
    {
      id: 95928,
      name: "Crystalline Elements",
      faction: "horde",
      minLevel: 55,
      giver: "Mayena Earthseeker, Skywatcher Plateau, Mulgore (34.9, 22.0)",
      giverNpcId: 263445,
      shareable: true,
      objectives: [
        "Collect a Fiery Crystal",
        "Collect a Moist Crystal",
        "Collect a Noxious Crystal",
        "Collect a Charged Crystal",
      ],
      xp: 17650,
      notes: "Each crystal lies in the area of the Archival Panel with the matching colour.",
    },
    {
      id: 97049,
      name: "Essence of Seeping Slimes",
      faction: "horde",
      minLevel: 55,
      giver: "Chemist Fuely, the Apothecarium, Undercity (47.5, 73.0)",
      giverNpcId: 10136,
      shareable: true,
      objectives: ["Collect 8 Seeping Slime Essence from Seeping Slimes in the southern tar pits"],
      xp: 17650,
    },
    {
      id: 95926,
      name: "The Dark Crystal",
      faction: "horde",
      minLevel: 55,
      giver: "Master Apothecary Faranell, the Apothecarium, Undercity (48.5, 69.6)",
      giverNpcId: 2055,
      shareable: true,
      objectives: ["Pick up the Drained Crystal Fragment next to the Achromatic Crystal"],
      xp: 17650,
    },
  ],

  route: [
    {
      id: "s1",
      title: "The drop into the crater",
      kind: "entrance",
      text:
        "You arrive on a balcony high above a pond. Jump down into the water, then mount up: mounts work in here. Alliance: an abandoned camp sits on the shore. The Torn Field Journal lying there starts Digestible Research, the only quest that begins inside.",
      objectives: [
        { text: "Carry 15 Power Crystals of each colour, or plan to gather the rest inside" },
        { text: "Have Mapping the Way Forward from Curator Thorius (Ironforge)", quest: "Mapping the Way Forward" },
        { text: "Have Panic at the Digsite from Curator Thorius (Ironforge)", quest: "Panic at the Digsite" },
        { text: "Click the Torn Field Journal at the abandoned camp", quest: "Digestible Research" },
        { text: "Have Crystalline Elements from Mayena Earthseeker (Mulgore)", quest: "Crystalline Elements" },
        { text: "Have Essence of Seeping Slimes from Chemist Fuely (Undercity)", quest: "Essence of Seeping Slimes" },
        { text: "Have The Dark Crystal from Master Apothecary Faranell (Undercity)", quest: "The Dark Crystal" },
        { text: "Collect 15 Partially Digested Journal Pages from dinosaurs as you go", quest: "Digestible Research" },
      ],
    },
    {
      id: "s2",
      title: "Red Archival Panel",
      kind: "boss",
      text:
        "Keep to the left-hand wall and ride west under the crater's rim, past a few dinosaur packs. A path climbs the mountain there, guarded by fire elementals. At the top, feed 15 Red Power Crystals into the Red Archival Panel to summon Cinder.",
      bossIds: ["cinder"],
      objectives: [
        { text: "Insert 15 Red Power Crystals into the Red Archival Panel" },
        { text: "Pick up the Fiery Crystal in this area", quest: "Crystalline Elements" },
      ],
      warnings: ["Clear the fire elementals on the way up before you summon Cinder, so they can't join the fight."],
    },
    {
      id: "s3",
      title: "Path of the Shaper",
      kind: "boss",
      text:
        "Ride back down into the crater. A wide paved road, the Path of the Shaper, crosses the dungeon, and Titanosaur, a giant devilsaur, roams it. The big gates at its west end are the Western Gates. Clear the packs along the road before you take him on.",
      bossIds: ["titanosaur"],
      objectives: [{ text: "Use the Cartographer's Kit at the Western Gates", quest: "Mapping the Way Forward" }],
      warnings: ["Titanosaur's fear and knockback scatter the group. Any pack left nearby will end up in the fight."],
    },
    {
      id: "s4",
      title: "Waterfalls",
      kind: "boss",
      text:
        "North of the road is an area with two waterfalls and lots of Blue Power Crystals, so top up here if you need to. The Unearthed Stone Watcher is near the waterfalls. The Blue Archival Panel is in a cave behind the left-hand waterfall. Use it to summon Snowtalon.",
      bossIds: ["snowtalon"],
      objectives: [
        { text: "Use the Cartographer's Kit at the Unearthed Stone Watcher", quest: "Mapping the Way Forward" },
        { text: "Insert 15 Blue Power Crystals into the Blue Archival Panel" },
        { text: "Pick up the Moist Crystal in this area", quest: "Crystalline Elements" },
      ],
      warnings: ["Pull Snowtalon out of the cave before you start the fight."],
    },
    {
      id: "s5",
      title: "Raptor path",
      kind: "boss",
      text:
        "Return to the paved road and ride east. Where a dirt track branches off uphill, take it and kill the raptors in your way. Tor'Rel and Izha'Rel, two boss raptors, patrol this path together.",
      bossIds: ["torrel-and-izharel"],
      objectives: [
        {
          text: "Kill 6 Ravasaur Matriarchs and 9 Ironhide Ravasaurs (raptors here and around the crater)",
          quest: "Panic at the Digsite",
        },
      ],
    },
    {
      id: "s6",
      title: "Regrowth Vestibule",
      kind: "boss",
      text:
        "Near where you fought the raptor bosses, a gate is built into the mountainside. Behind it is a cave, the Regrowth Vestibule, with the Green Archival Panel. Feeding it 15 Green Power Crystals summons Vitrix.",
      bossIds: ["vitrix"],
      objectives: [
        { text: "Use the Cartographer's Kit in the Regrowth Vestibule", quest: "Mapping the Way Forward" },
        { text: "Insert 15 Green Power Crystals into the Green Archival Panel" },
        { text: "Pick up the Noxious Crystal in this area", quest: "Crystalline Elements" },
      ],
      shortcuts: [
        {
          kind: "skip",
          text: "Feeding the panel is what unlocks Nanaya. If Vitrix is too much for your group, you can move on without killing him.",
        },
      ],
      warnings: ["Vitrix's Poison Shock can kill a tank who isn't near full health in one hit."],
    },
    {
      id: "s7",
      title: "Direhorn Matriarch",
      kind: "boss",
      text:
        "Keep following the dirt path east. You'll pass a side passage to the Pillar of Assimilation, the central platform where Nanaya appears. Skip it for now: you'll come back at the end. On the crater's east side, the Direhorn Matriarch waits among her adds.",
      bossIds: ["direhorn-matriarch"],
    },
    {
      id: "s8",
      title: "Lake ledge",
      kind: "boss",
      text:
        "Keep circling the crater to the south. The path narrows to a thin strip with a small lake on one side and a drop out of the dungeon on the other, so go slowly. A little west of the southern rim, a thunder lizard named Thunderhoof roams.",
      bossIds: ["thunderhoof"],
      warnings: ["Falling off the edge by the lake takes you out of the dungeon, and you'll have to come back in."],
    },
    {
      id: "s9",
      title: "Achromatic Crystal",
      kind: "trash",
      text:
        "Follow the dirt path on to the tar pits. A huge Achromatic Crystal rises from their center. Horde: pick up the Drained Crystal Fragment beside it, and kill the little Seeping Slimes around the pits for their essence.",
      objectives: [
        { text: "Use the Cartographer's Kit at the Achromatic Crystal", quest: "Mapping the Way Forward" },
        { text: "Pick up the Drained Crystal Fragment next to the Achromatic Crystal", quest: "The Dark Crystal" },
        { text: "Collect 8 Seeping Slime Essence from Seeping Slimes", quest: "Essence of Seeping Slimes" },
      ],
      warnings: ["Tar Walkers root you, disarm you with Sticky Tar and burn everyone nearby. Don't pull them into other packs."],
    },
    {
      id: "s10",
      title: "Venomridge",
      kind: "boss",
      text:
        "Head south from the Achromatic Crystal to find Venomridge, the last dinosaur boss. He poisons the whole group, so have your poison cures ready.",
      bossIds: ["venomridge"],
      objectives: [{ text: "Kill Venomridge", quest: "Panic at the Digsite" }],
    },
    {
      id: "s11",
      title: "Yellow Archival Panel",
      kind: "boss",
      text: "The Yellow Archival Panel stands just past Venomridge. Feed it 15 Yellow Power Crystals and Bolt appears.",
      bossIds: ["bolt"],
      objectives: [
        { text: "Insert 15 Yellow Power Crystals into the Yellow Archival Panel" },
        { text: "Pick up the Charged Crystal in this area", quest: "Crystalline Elements" },
      ],
    },
    {
      id: "s12",
      title: "Pillar of Assimilation",
      kind: "boss",
      text:
        "Ride back to the side passage you passed near the Green panel and take it to the Pillar of Assimilation, the central platform ringed with crystals of every colour. Kill the Stone Guardians at the entrance, then click the Titan Panel. With all four Archival Panels fed, it summons Nanaya.",
      bossIds: ["nanaya"],
      objectives: [
        { text: "Use the Cartographer's Kit at the Pillar of Assimilation", quest: "Mapping the Way Forward" },
        { text: "Click the Titan Panel to summon Nanaya" },
      ],
    },
    {
      id: "s13",
      title: "Turn-ins",
      kind: "exit",
      text:
        "That's the whole dungeon, and every turn-in is in a capital city. Alliance hand everything to Curator Thorius in Ironforge's Hall of Explorers. Horde go to Mayena Earthseeker on Mulgore's Skywatcher Plateau and to the Apothecarium in the Undercity.",
      objectives: [
        { text: "Turn in Digestible Research to Curator Thorius", quest: "Digestible Research" },
        { text: "Turn in Mapping the Way Forward to Curator Thorius", quest: "Mapping the Way Forward" },
        { text: "Turn in Panic at the Digsite to Curator Thorius", quest: "Panic at the Digsite" },
        { text: "Turn in Crystalline Elements to Mayena Earthseeker", quest: "Crystalline Elements" },
        { text: "Turn in Essence of Seeping Slimes to Chemist Fuely", quest: "Essence of Seeping Slimes" },
        { text: "Turn in The Dark Crystal to Master Apothecary Faranell", quest: "The Dark Crystal" },
      ],
    },
  ],

  bosses: [
    {
      id: "cinder",
      name: "Cinder",
      kind: "event",
      location: "Top of the hill in the west, just south of the Path of the Shaper, at the Red Archival Panel",
      summary: "A fire boss that takes the tank out of action for a moment and goes after whoever is next on threat.",
      trigger: "Insert 15 Red Power Crystals into the Red Archival Panel.",
      abilities: [
        {
          name: "Conflagration",
          description: "Incapacitates the tank for a short time. While it lasts, Cinder attacks whoever is second on threat.",
          danger: "high",
          counter:
            "Ranged stand at max range so he has to walk to them. Paladins can cast Blessing of Protection on whoever he turns to, and a paladin tank can clear the debuff with Divine Shield.",
        },
        {
          name: "Roar",
          description: "Raises his attack speed by 50%.",
          danger: "medium",
          counter: "Healer: watch the tank closely while it lasts.",
        },
        {
          name: "Radiating Heat",
          description: "Fire damage to everyone standing near him.",
          danger: "low",
          counter: "Fire resistance helps.",
        },
      ],
      strategy: [
        "Clear the fire elementals on the hill before you insert the crystals.",
        "Ranged and healer stand at max range, so Conflagration's target switch wastes his time walking.",
        "Fire resistance helps everyone, for example a paladin's Fire Resistance Aura.",
        "The tank takes him back the moment Conflagration wears off.",
      ],
    },
    {
      id: "titanosaur",
      name: "Titanosaur",
      creatureType: "Devilsaur",
      kind: "optional",
      location: "Roams the Path of the Shaper, the wide paved road, and shows up near its west end",
      summary:
        "A giant devilsaur. The fight is simple as long as there's nothing nearby for his fear and knockback to throw you into.",
      abilities: [
        {
          name: "Terrifying Roar",
          description: "Fears the whole group.",
          danger: "high",
          counter: "Shaman: Tremor Totem. Everyone else: fight him where no other packs are near.",
        },
        {
          name: "Mighty Blow",
          description: "Knocks back everyone near him.",
          danger: "medium",
          counter: "Fight him in a cleared area with no packs behind you.",
        },
      ],
      strategy: [
        "Clear every pack near the road before he shows up.",
        "Fight him in an empty spot, so fears and knockbacks can't push anyone into trash.",
        "A Tremor Totem makes this fight very easy.",
      ],
    },
    {
      id: "snowtalon",
      name: "Snowtalon",
      kind: "event",
      location: "Cave behind the left waterfall in the north-west (the Tribunal of Ages), at the Blue Archival Panel",
      summary: "A frost boss that roots and blasts everyone in melee range. Good positioning and healing win it.",
      trigger: "Insert 15 Blue Power Crystals into the Blue Archival Panel.",
      abilities: [
        {
          name: "Frost Nova",
          description: "Frost damage to everyone in melee range, and it roots them in place.",
          danger: "medium",
          counter: "Melee expect the hit. The healer tops them up.",
        },
        {
          name: "Howling Blast",
          description: "Heavy instant frost damage to everyone in melee range.",
          danger: "high",
          counter: "Melee step out to get healed if it gets too much, then come back.",
        },
        {
          name: "Cone of Cold",
          description: "A cone of frost in front of it. If Frost Nova has you rooted, you can't step out of it.",
          danger: "high",
          counter: "The tank faces it away from the group.",
        },
      ],
      strategy: [
        "Insert the crystals, then pull Snowtalon out of the small cave before you fight.",
        "The tank faces it away from the rest of the group.",
        "The healer keeps the tank alive first. Melee back off to get healed if the frost damage piles up.",
      ],
    },
    {
      id: "torrel-and-izharel",
      name: "Tor'Rel and Izha'Rel",
      creatureType: "Raptor",
      kind: "optional",
      location: "Patrol the uphill dirt path east of the Regrowth Vestibule, in the north",
      summary: "A fire raptor and an ice raptor that always fight together. Kill the fire one first.",
      abilities: [
        {
          name: "Fiery Talons",
          description: "Tor'Rel's stacking fire DoT (damage over time) on the tank. It's magic and gets worse the higher it stacks.",
          danger: "high",
          counter: "Paladins and priests: dispel it.",
        },
        {
          name: "Berserk",
          description: "Tor'Rel can go berserk during the fight.",
          danger: "medium",
        },
        {
          name: "Frost Shock",
          description: "Izha'Rel's instant frost hit on the tank.",
          danger: "low",
        },
        {
          name: "Chilled",
          description: "Izha'Rel's frost armor chills anyone who hits it in melee, slowing them down.",
          danger: "low",
          counter: "Don't bother dispelling it, because every melee hit puts it back. Just kill Tor'Rel first.",
        },
      ],
      adds: "A couple of Ravasaur Stalkers join when the raptors get low.",
      strategy: [
        "They patrol together and can't be pulled apart.",
        "Put all damage on Tor'Rel first. Hitting Izha'Rel slows your melee down.",
        "Dispel Fiery Talons from the tank before it stacks high.",
        "The tank grabs the Ravasaur Stalkers that join near the end, then the group finishes Izha'Rel.",
      ],
    },
    {
      id: "vitrix",
      name: "Vitrix",
      kind: "event",
      location: "The Regrowth Vestibule, a cave behind a gate in the northern mountainside, at the Green Archival Panel",
      summary:
        "A poison boss whose Poison Shock can kill a tank in one hit. You don't have to kill him to unlock Nanaya.",
      trigger: "Insert 15 Green Power Crystals into the Green Archival Panel.",
      abilities: [
        {
          name: "Poison Shock",
          description: "Massive instant damage on the tank.",
          danger: "high",
          counter: "Keep the tank near full health at all times.",
        },
        {
          name: "Leech Poison",
          description: "Drains the tank's health and heals Vitrix with it.",
          danger: "medium",
          counter: "Keep your damage up so his healing doesn't drag the fight out.",
        },
      ],
      strategy: [
        "Only take him on with a well-geared tank. In the first days of WoW: Forever, he could wipe a whole group.",
        "The healer keeps the tank topped up all the time, so Poison Shock never lands on a half-health tank.",
        "Burn him fast. Leech Poison keeps healing him the longer the fight goes.",
        "If it goes wrong, skip him. Inserting the crystals is enough to unlock Nanaya.",
      ],
    },
    {
      id: "direhorn-matriarch",
      name: "Direhorn Matriarch",
      creatureType: "Direhorn",
      kind: "optional",
      location: "East side of the crater, along the dirt path",
      summary:
        "A big direhorn with a tail swipe and a charge. Stand at her sides, close in, and only the tank takes damage.",
      abilities: [
        {
          name: "Puncture",
          description: "Stacks on the tank and hits harder with each stack.",
          danger: "medium",
          counter: "Kill her quickly, before the stacks get too high.",
        },
        {
          name: "Tail Lash",
          description: "Hits everyone standing behind her.",
          danger: "medium",
          counter: "Never stand behind her.",
        },
        {
          name: "Trihorn Charge",
          description: "Charges anyone more than 8 yards away from her and knocks them back.",
          danger: "medium",
          counter: "Everyone, ranged and healer included, stays within 8 yards.",
        },
      ],
      strategy: [
        "Clear the adds around her first.",
        "Everyone except the tank stands at her sides: close in (Trihorn Charge) and never behind her (Tail Lash).",
        "Then it's a race against the Puncture stacks on the tank, so go all out.",
      ],
    },
    {
      id: "thunderhoof",
      name: "Thunderhoof",
      creatureType: "Thunder lizard",
      kind: "optional",
      location: "Just west of the crater's southern rim",
      summary: "A thunder lizard with a whole kit of lightning spells. He uses the nastier ones only about once per fight.",
      abilities: [
        {
          name: "Lightning Bolt",
          description: "A nature nuke on the tank.",
          danger: "medium",
          counter: "Interrupt it when you can.",
        },
        {
          name: "Shock",
          description: "Another hit on the tank. It can come right after Lightning Bolt.",
          danger: "medium",
          counter: "Keep the tank above half health.",
        },
        {
          name: "Chain Lightning",
          description: "Jumps between up to 4 players standing close together.",
          danger: "medium",
          counter: "Ranged and healer stand apart from the melee and from each other.",
        },
        {
          name: "Thunderclap",
          description: "An area attack around him.",
          danger: "low",
        },
        {
          name: "Lightning Cloud",
          description: "A storm cloud forms above the tank and hurts anyone under it.",
          danger: "medium",
          counter: "The tank drags him out of the cloud.",
        },
      ],
      strategy: [
        "Interrupt his lightning spells when you can. If you can't, nature resistance helps.",
        "Keep the tank above 50% health, because Lightning Bolt and Shock can land back to back.",
        "Ranged and healer spread out away from the melee, so Chain Lightning can't jump.",
        "When a Lightning Cloud appears over the tank, move him out of it.",
      ],
    },
    {
      id: "venomridge",
      name: "Venomridge",
      npcId: 261813,
      creatureType: "Dinosaur",
      kind: "optional",
      location: "Tar pits in the south, just south of the Achromatic Crystal",
      summary: "A poisonous dinosaur that poisons the whole party. Easy if your group can remove poison.",
      abilities: [
        {
          name: "Poison Bolt Volley",
          description: "Poisons everyone in the party.",
          danger: "medium",
          counter: "Remove the poison quickly or heal through it.",
        },
        {
          name: "Tendon Rip",
          description: "Slows the tank.",
          danger: "low",
        },
      ],
      strategy: [
        "Shaman: drop a Poison Cleansing Totem and the fight becomes trivial.",
        "Otherwise, cure the poison as fast as you can, or heal through it.",
        "Alliance: you need him dead for Panic at the Digsite.",
      ],
    },
    {
      id: "bolt",
      name: "Bolt",
      kind: "event",
      location: "At the Yellow Archival Panel, just past Venomridge in the southern tar pits",
      summary: "A lightning boss and the easiest of the four panel bosses.",
      trigger: "Insert 15 Yellow Power Crystals into the Yellow Archival Panel.",
      abilities: [
        {
          name: "Chain Lightning",
          description: "Instant lightning on random players that jumps to anyone standing close by.",
          danger: "medium",
          counter: "Ranged and healer spread out.",
        },
        {
          name: "Thunderclap",
          description: "Area damage plus a debuff that slows your attacks.",
          danger: "low",
          counter: "Paladins and priests can dispel the slow.",
        },
      ],
      strategy: [
        "Ranged and healer spread out so Chain Lightning can't jump.",
        "Dispel the Thunderclap slow if you can.",
        "Heal through the rest. It's an easy fight.",
      ],
    },
    {
      id: "nanaya",
      name: "Nanaya",
      kind: "final",
      location: "The Pillar of Assimilation, the central platform ringed with crystals of all four colours",
      summary:
        "The final boss. She draws power from the crystals around her, so her spells change during the fight. It looks busy, but nothing hits very hard.",
      trigger: "Feed all four Archival Panels, kill the Stone Guardians at the Pillar's entrance, then click the Titan Panel.",
      abilities: [
        {
          name: "Energize",
          description:
            "She charges up from one crystal colour, changing her damage type and gaining a new spell. She usually picks 2 of the 4 colours per fight.",
          danger: "medium",
          counter: "Watch which colour she takes and react to the matching spell below.",
        },
        {
          name: "Poison (green crystals)",
          description: "Drops a pool of poison on the floor. Standing in it hurts.",
          danger: "medium",
          counter: "Move out of it.",
        },
        {
          name: "Blast Wave (red crystals)",
          description: "Instant fire damage to everyone in melee range.",
          danger: "medium",
          counter: "Melee watch their health. The healer tops them up.",
        },
        {
          name: "Chain Lightning (yellow crystals)",
          description: "Nature damage that jumps to up to 4 players.",
          danger: "medium",
          counter: "Spread out.",
        },
        {
          name: "Blizzard (blue crystals)",
          description: "Frost damage to everyone standing under it.",
          danger: "medium",
          counter: "Move out of it.",
        },
        {
          name: "Sonic Screech",
          description: "Damages everyone in front of her.",
          danger: "medium",
          counter: "The tank faces her away from the group.",
        },
        {
          name: "Powerful Slam",
          description: "Instant damage and a 2-second stun on players around her.",
          danger: "medium",
          counter: "Heal through it.",
        },
      ],
      strategy: [
        "Kill the Stone Guardians at the Pillar's entrance, then click the Titan Panel.",
        "The tank faces Nanaya away from the group because of Sonic Screech.",
        "Watch which crystal she energizes from: get out of poison and Blizzard, spread out for Chain Lightning, and melee watch their health during Blast Wave.",
        "Stay out of the ground effects and she goes down without much trouble.",
      ],
    },
  ],

  dangers: [
    {
      name: "Devilsaurs and Tyrannosaurs",
      threat: "Terrifying Roar fears everyone nearby for 5 seconds. Feared players often run into other packs.",
      counter: "Shaman: Tremor Totem. Otherwise, pull them away from other packs before you fight.",
    },
    {
      name: "Ravasaur Stalker",
      threat: "Stealthed raptors in packs of 2-3. Walking into a hidden pack mid-pull can wipe the group.",
      counter: "Treat empty-looking ground as if a pack is hiding there. Move carefully, and use stealth detection if you have it.",
    },
    {
      name: "Ravasaur Juvenile",
      threat: "Very fast packs of 3-4 that run along the paths and can run into your fight.",
      counter: "Check the path before you pull, and kill them quickly if they join.",
    },
    {
      name: "Ravasaur Hunter and Ravasaur Matriarch",
      threat: "Rend is a bleed that stacks up on you, and Tendon Rip slows you.",
      counter: "Kill them fast, before Rend stacks pile up on the tank.",
    },
    {
      name: "Tar Walker",
      where: "Tar pits around the Achromatic Crystal",
      threat:
        "Burning Tar hits everyone nearby, Entangling Roots holds you in place, and Sticky Tar disarms you for 5 seconds. It also casts a weak Renew.",
      counter: "Pull them away from patrols, so the roots don't leave you stuck in a bigger fight.",
    },
    {
      name: "Tar Lurker",
      threat:
        "Black Sludge is a 2-minute disease: 54% slower attacks and 30% slower movement. It also disarms you with Sticky Tar.",
      counter: "Bring someone who can cure diseases.",
    },
  ],

  loot: [
    { itemId: 280028, name: "Heartflame Gauntlets", slot: "Hands", type: "Plate", source: { kind: "boss", bossId: "cinder" } },
    { itemId: 280029, name: "Cinderedge Crescent", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "cinder" } },
    { itemId: 280011, name: "Deeproar Cord", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "titanosaur" } },
    { itemId: 280010, name: "Gargantuan Wristguards", slot: "Wrist", type: "Plate", source: { kind: "boss", bossId: "titanosaur" } },
    { itemId: 280009, name: "Titanosaur Scale Pendant", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "titanosaur" } },
    { itemId: 280026, name: "Albinofur Grips", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "snowtalon" } },
    { itemId: 280027, name: "Crownroar Chestplate", slot: "Chest", type: "Plate", source: { kind: "boss", bossId: "snowtalon" } },
    { itemId: 280013, name: "Frostfang Mail Vest", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "torrel-and-izharel" } },
    { itemId: 280014, name: "Raptorscale Bulwark", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "torrel-and-izharel" } },
    { itemId: 280012, name: "Talon of Tor'Rel", slot: "One-Hand", type: "Sword", source: { kind: "boss", bossId: "torrel-and-izharel" } },
    { itemId: 280026, name: "Albinofur Grips", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280027, name: "Crownroar Chestplate", slot: "Chest", type: "Plate", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280028, name: "Heartflame Gauntlets", slot: "Hands", type: "Plate", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280029, name: "Cinderedge Crescent", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280031, name: "Sparklance Wand", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280032, name: "Bolt's Charged Eyeball", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "vitrix" } },
    { itemId: 280045, name: "Regal Direhorn Drape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "direhorn-matriarch" } },
    { itemId: 280022, name: "Scaleguard Scimitar", slot: "One-Hand", type: "Sword", source: { kind: "boss", bossId: "direhorn-matriarch" } },
    { itemId: 280021, name: "Tooth of the Matriarch", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "direhorn-matriarch" } },
    { itemId: 285951, name: "Direhorn Matriarch's Heart", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "direhorn-matriarch" }, note: "A quest item. No guide says yet which quest it's for." },
    { itemId: 280020, name: "Deep Jungle Rifle", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "thunderhoof" } },
    { itemId: 280019, name: "Dinofrill Casque", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "thunderhoof" } },
    { itemId: 280018, name: "Hammer of Thundering Hooves", slot: "Two-Hand", type: "Mace", source: { kind: "boss", bossId: "thunderhoof" } },
    { itemId: 280017, name: "Octoclaw Chain Boots", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "venomridge" } },
    { itemId: 280016, name: "Spiderchitin Wrap", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "venomridge" } },
    { itemId: 280015, name: "Venomvessel Ring", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "venomridge" } },
    { itemId: 280031, name: "Sparklance Wand", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "bolt" } },
    { itemId: 280032, name: "Bolt's Charged Eyeball", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "bolt" } },
    { itemId: 273116, name: "Blueprint: Arcane Forge", slot: "Recipe", type: "Enchanting", source: { kind: "boss", bossId: "nanaya" } },
    { itemId: 280025, name: "Leggings of Curation", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "nanaya" } },
    { itemId: 280024, name: "Legplates of Reinforced Crystal", slot: "Legs", type: "Plate", source: { kind: "boss", bossId: "nanaya" } },
    { itemId: 273128, name: "Maker's Spark", slot: "Reagent", type: "Reagent", source: { kind: "boss", bossId: "nanaya" } },
    { itemId: 280023, name: "Nanaya's Control Spire", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "nanaya" } },
    { itemId: 272028, name: "Freya's Sigil", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "nanaya" }, note: "A quest item. No guide says yet which quest it's for." },
    { itemId: 285952, name: "Stone Heart of the Watcher", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "nanaya" }, note: "A quest item. No guide says yet which quest it's for." },
    { itemId: 287045, name: "Ancient Mattock", slot: "One-Hand", type: "Axe", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287040, name: "Dinosaur Hide Belt", slot: "Waist", type: "Leather", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287038, name: "Naturopathy Footpads", slot: "Feet", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 252938, name: "Pattern: Blue Dragonscale Helm", slot: "Recipe", type: "Leatherworking", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287042, name: "Pauldrons of the Stone Guardian", slot: "Shoulder", type: "Plate", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287043, name: "Predaceous Band", slot: "Finger", type: "Ring", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287044, name: "Predator's Shroud", slot: "Back", type: "Cloak", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287046, name: "Pylon Poker", slot: "Two-Hand", type: "Staff", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 14318, name: "Resplendent Tunic", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287037, name: "Shaper's Robe", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287039, name: "Tattered Explorer's Cuffs", slot: "Wrist", type: "Leather", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 287041, name: "Time-Forgotten Bindings", slot: "Wrist", type: "Mail", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 15682, name: "Triumphant Gauntlets", slot: "Hands", type: "Mail", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 15686, name: "Triumphant Shoulder Pads", slot: "Shoulder", type: "Mail", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 15684, name: "Triumphant Skullcap", slot: "Head", type: "Mail", source: { kind: "trash", label: "Zone drop" } },
  ],

  tips: [
    {
      role: "all",
      text: "Sort out the crystals before you go. Each panel needs one player carrying all 15 of its colour, so agree who carries which colour. Bring as many as you can from Un'Goro and top up inside.",
    },
    {
      role: "all",
      text: "Mount up between fights. The crater is wide, and the loop around it is long.",
    },
    {
      role: "all",
      text: "Short on time? Only the four panels and Nanaya are needed to finish the run and get Legacy credit. The five dinosaur bosses are optional, but they drop good loot.",
    },
    {
      role: "healer",
      text: "Bring disease and poison removal if you have it: Tar Lurkers spread Black Sludge, and Venomridge poisons the whole group.",
    },
    {
      role: "tank",
      text: "Pull dinosaur packs onto cleared ground. A 5-second Terrifying Roar next to another pack is how runs here go wrong.",
    },
    {
      role: "all",
      text: "A closed gate in the north hides a raid portal. You can't go through it yet.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Shaper's Terrace guide", url: "https://www.warcrafttavern.com/forever/guides/shapers-terrace/" },
    { label: "Warcraft Tavern: Shaper's Terrace quests", url: "https://www.warcrafttavern.com/forever/guides/shapers-terrace-quests/" },
    { label: "Method: Shaper's Terrace guide", url: "https://www.method.gg/wow-forever/dungeons/shapers-terrace" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
