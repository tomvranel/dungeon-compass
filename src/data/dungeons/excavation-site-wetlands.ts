import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "excavation-site-wetlands",
  name: "Excavation Site: Wetlands",
  abbr: "ESW",
  isNew: true,
  levels: { min: 26, max: 33 },
  zone: "Wetlands",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Lost-world dig site: marsh, tall-grass thicket and titan ruins",
  estMinutes: [30, 45],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "A new dig site in the Wetlands hills, overrun by crocolisks, hidden raptors, Dragonmaw orcs and giant spiders, with a titan guardian at the end. It's short and linear, with four bosses, one of which only matters for an Alliance quest.",
  atAGlance: [
    "Bring cures. Bleeds, poisons, curses and three nasty diseases (Infected Wounds, Muculent Rot and Highland Venom) turn up all through the run.",
    "The raptor thicket is the hard part. Raptors hide in tall grass, some of them stealthed, call friends when attacked, and their bleeds can kill a cloth-wearer in seconds.",
    "Shadetooth fears the whole group. Clear the grass around his path first, or bring Tremor Totem or Fear Ward, so nobody runs into a hidden pack.",
    "Highland Horror is optional and drops only an Alliance quest item. Skip it unless someone needs Horrors in the Highland.",
    "The last boss is asleep. Click the Archival Panel by a column to his right to wake him up.",
    "Horde: stop at Hammerfall on the way and get Dragonmaw Rumors from Zaruk. Without it you can't get Open the Maw.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement: "Kill the Relic Guardian, the last boss.",
  },
  tags: ["optional-bosses", "event"],

  gettingThere: {
    entrance: {
      zone: "Wetlands",
      subzone: "Hillside path beside Thelgen Rock",
      coords: [48.1, 56.5],
      description:
        "A winding path climbs the hill to the left of Thelgen Rock, the spider cave. It starts by the dungeon's meeting stone at about 53.9, 65.4, near the Dun Algaz pass. Follow it up past some spiders (not elite) to the portal.",
    },
    flightPaths: {
      alliance: "Menethil Harbor, Wetlands, or Thelsamar, Loch Modan",
      horde: "Hammerfall, Arathi Highlands",
    },
    routes: [
      {
        faction: "alliance",
        from: "Menethil Harbor",
        steps: [
          "Leave Menethil Harbor and follow the main road east across the Wetlands.",
          "Keep going until you see the dungeon's meeting stone at about 53.9, 65.4, near the Dun Algaz pass.",
          "Take the winding path up the hill to the left of Thelgen Rock. The portal is at the top (48.1, 56.5).",
          "Coming from Loch Modan instead? Take the road north out of Thelsamar through Dun Algaz. The meeting stone is close to where the pass comes out.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Run south through Silverpine Forest. Near its southern end, turn east into Hillsbrad Foothills.",
          "Cross Hillsbrad from west to east. Stop at Tarren Mill to pick up its flight path.",
          "In Arathi Highlands, keep heading east past Stromgarde Keep until the road forks.",
          "Go north at the fork to Hammerfall. Grab the flight path and take Dragonmaw Rumors from Zaruk (74.4, 35.6).",
          "Come back and take the south branch into the Wetlands, then follow the road south to the meeting stone (53.9, 65.4).",
          "Turn in Dragonmaw Rumors to the Deathstalker Agent behind a small hill (51.4, 59.2), then climb the path left of Thelgen Rock to the portal (48.1, 56.5).",
        ],
      },
    ],
    warnings: [
      "Horde: the walk crosses zones above your level and ends in Alliance land. Stay on the roads and give higher-level mobs a wide berth.",
      "Spiders line the path up to the portal. They aren't elite, so just kill them as you go.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "environment",
      title: "Tall grass in Stalker's Thicket",
      description:
        "The thicket is overgrown with tall reeds. Raptors hide in them, some of them stealthed, and stay unseen until they attack. A narrow clear path runs through the middle, and Shadetooth walks along it.",
      stepId: "s4",
    },
    {
      kind: "summon",
      title: "Archival Panel",
      description:
        "The Relic Guardian stays dormant until someone clicks the Archival Panel, a titan device by one of the columns to his right. Clear the arena and drink to full first.",
      stepId: "s10",
    },
  ],

  quests: [
    {
      id: 95772,
      name: "Songblade Search",
      faction: "alliance",
      minLevel: 24,
      giver: "Dorin Songblade, the armorer in Lakeshire, Redridge Mountains (25.6, 46.6)",
      objectives: ["Find Daewyn's body in a tent in the Dragonmaw area, just past Shadetooth"],
      turnIn: "Daewyn's body, inside the dungeon. Then take 'Fallen in the Fen' from the body back to Dorin.",
      xp: 6150,
      notes: "Dorin calls the place Whelgar's Excavation Site. He means this dungeon, not the Wetlands area with the same name.",
    },
    {
      id: 95647,
      name: "Lost in the Thicket Things",
      faction: "alliance",
      minLevel: 24,
      giver: "Caitlin Grassman, in a house in Menethil Harbor, Wetlands (11.9, 58.8)",
      prerequisite:
        "Optional breadcrumb for a little extra XP: 'Seeking Caitlin' from Llana, the reagent vendor in Astranaar, Ashenvale (35.0, 48.5).",
      objectives: ["Find Ardin on the wooden structure near the Site of the Guardian"],
      turnIn: "Ardin, inside the dungeon. He then gives 'Heartwoven': go back and see Caitlin.",
      xp: 4900,
    },
    {
      id: 98815,
      name: "Highland Hides",
      faction: "alliance",
      minLevel: 24,
      giver: "James Halloran, Menethil Harbor, Wetlands (8.6, 55.7)",
      prerequisite: "Finish 'Young Crocolisk Skins' for him first.",
      objectives: ["Collect 4 Thicket Raptor Hides from Thicket Hunters, Lurkers and Matriarchs"],
      turnIn: "James Halloran",
      xp: 1150,
      notes:
        "Reported as bugged during the beta: it counted as a normal quest and paid only a little XP and a few silver.",
    },
    {
      id: 95646,
      name: "Horrors in the Highland",
      faction: "alliance",
      minLevel: 24,
      giver: "Rethiel the Greenwarden, a moss elemental in the middle of the Wetlands (56.3, 40.3)",
      prerequisite:
        "Finish Rethiel's chain first: 'Tramping Paws' (kill 15 Mosshide Gnolls and 10 Mosshide Mongrels), 'Fire Taboo' (9 Crude Flints from the tougher Mosshide gnolls) and 'Blisters on the Land' (kill 12 stealthed Fen Creepers near the rivers). Method says the chain begins with 'The Greenwarden'.",
      objectives: ["Loot the Horrible Rootcore from Highland Horror"],
      turnIn: "Rethiel the Greenwarden",
      xp: 6150,
    },
    {
      id: 95810,
      name: "Lost Relic Carry",
      faction: "alliance",
      minLevel: 24,
      giver: "Titan Relic, looted from the Relic Guardian (use it from your bags)",
      startsInside: true,
      objectives: ["Bring the Titan Relic to Prospector Whelgar"],
      turnIn: "Prospector Whelgar, in a cave at Whelgar's Excavation Site near Menethil Harbor (38.8, 52.3)",
      xp: 1150,
      notes:
        "He then gives 'Prehistoric Prism', which sends you to High Explorer Magellas in the Hall of Explorers, Ironforge (69.4, 19.1).",
    },
    {
      id: 95697,
      name: "Changing Tastes",
      faction: "horde",
      minLevel: 24,
      giver: "Borstan, the meat vendor upstairs in The Drag, Orgrimmar, in the hut with Zamja the cooking trainer (57.3, 53.3)",
      objectives: ["Collect 4 Thicket Raptor Meat from Thicket Hunters, Lurkers and Stalkers"],
      turnIn: "Borstan",
      xp: 6950,
    },
    {
      id: 95682,
      name: "Open the Maw",
      faction: "horde",
      minLevel: 24,
      giver: "Deathstalker Agent, hiding behind a small hill near the dungeon path, Wetlands (51.4, 59.2)",
      prerequisite:
        "Required: take 'Dragonmaw Rumors' from Zaruk in Hammerfall, Arathi Highlands (74.4, 35.6), and hand it in to the Deathstalker Agent.",
      objectives: ["Kill 2 Dragonmaw Saboteurs", "Kill 4 Dragonmaw Warders", "Loot a Dragonmaw Dispatch from a Dragonmaw Thaumaturgist"],
      turnIn: "Deathstalker Agent (on your way out)",
      xp: 6950,
      rewards: [{ itemId: 271745, name: "Bloody Map" }],
      notes:
        "On top of the normal reward you get the Bloody Map, a soulbound map you can read, written in Dwarvish. Nobody knows what it's for yet.",
    },
    {
      id: 95664,
      name: "Elder Knowledge",
      faction: "horde",
      minLevel: 24,
      giver: "Titan Relic, looted from the Relic Guardian (use it from your bags)",
      startsInside: true,
      objectives: ["Bring the Titan Relic to Bashana Runetotem"],
      turnIn: "Bashana Runetotem, in a tent on Elder Rise, Thunder Bluff (70.8, 33.7)",
      xp: 1400,
      notes:
        "She then gives 'Earthen Echo': take the relic to Muln Earthfury in the biggest tent on Skywatcher Plateau, Mulgore (33.4, 22.5). Leave Thunder Bluff heading north; the path up starts around 40.3, 17.6.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Entrance",
      kind: "entrance",
      text:
        "Horde: before you climb the path, hand Dragonmaw Rumors to the Deathstalker Agent behind the small hill (51.4, 59.2) and take Open the Maw. Then go in and walk down the slope into the Lost Marsh.",
      objectives: [{ text: "Horde: accept Open the Maw from the Deathstalker Agent", quest: "Open the Maw" }],
    },
    {
      id: "s2",
      title: "Lost Marsh",
      kind: "trash",
      text:
        "The marsh is full of Elder and Young Crocolisks, Marsh Skulkers and Highland Snapper turtles. Saltspine patrols along the edge of the water, so keep an eye on him while you clear.",
      warnings: [
        "Marsh Skulkers cast Muculent Rot, a disease that lowers your Stamina and Spirit. Cure it if you can.",
        "Skulkers and Elder Crocolisks use Tendon Rip, which slows you a lot.",
      ],
    },
    {
      id: "s3",
      title: "Saltspine",
      kind: "boss",
      text: "Pick a dry spot, clear everything near it, and pull Saltspine there when he comes past.",
      bossIds: ["saltspine"],
    },
    {
      id: "s4",
      title: "Stalker's Thicket",
      kind: "trash",
      text:
        "Cross to the far side of the marsh into Stalker's Thicket. Tall grass covers everything, and raptors hide in it. A fairly safe path runs through, but clear a good part of the thicket anyway, so Shadetooth's fear has nothing to send you into.",
      objectives: [
        { text: "Alliance: loot 4 Thicket Raptor Hides from Thicket Hunters, Lurkers and Matriarchs", quest: "Highland Hides" },
        { text: "Horde: loot 4 Thicket Raptor Meat from Thicket Hunters, Lurkers and Stalkers", quest: "Changing Tastes" },
      ],
      warnings: [
        "Raptors call for help when attacked. Don't leave any alive near Shadetooth's path, or they'll swarm you during the fight.",
        "Their bleeds can kill a cloth-wearer in seconds. Tanks, pull them off your casters right away.",
        "Thicket Lurkers and Stalkers wait invisible in the grass, in packs of three, until you get close.",
      ],
    },
    {
      id: "s5",
      title: "Shadetooth",
      kind: "boss",
      text:
        "Shadetooth walks the narrow clear path through the whole thicket with two Thicket Hunters. Stay out of his way until you're ready, then fight him at the edge of the thicket.",
      bossIds: ["shadetooth"],
    },
    {
      id: "s6",
      title: "Lost Dig Site",
      kind: "trash",
      text:
        "Past the thicket is the Lost Dig Site, held by Dragonmaw orcs. Look inside the tents: Daewyn's body lies in one of them, a short way past Shadetooth.",
      objectives: [
        {
          text: "Alliance: click Daewyn's body to finish Songblade Search, then take Fallen in the Fen from it",
          quest: "Songblade Search",
        },
        { text: "Horde: kill 2 Dragonmaw Saboteurs and 4 Dragonmaw Warders", quest: "Open the Maw" },
        { text: "Horde: loot a Dragonmaw Dispatch from a Dragonmaw Thaumaturgist", quest: "Open the Maw" },
      ],
      warnings: [
        "Dragonmaw Warders net you in place for 10 seconds and use Mortal Strike, which halves healing on the target. Blessing of Freedom breaks the net.",
        "Dragonmaw Thaumaturgists bring a fire elemental. Kill the elemental first, then the caster.",
        "Dragonmaw Saboteurs throw bombs at a spot. Watch where they aim and step away.",
      ],
    },
    {
      id: "s7",
      title: "Highland Horror",
      kind: "boss",
      text:
        "North of the dig site, Highland Horror stands among Oil Slimes. Only Alliance players on Horrors in the Highland need it, because it drops nothing else. The slimes are far enough away that you can pull it on its own.",
      bossIds: ["highland-horror"],
      optional: true,
      objectives: [{ text: "Alliance: loot the Horrible Rootcore", quest: "Horrors in the Highland" }],
    },
    {
      id: "s8",
      title: "Highland spiders",
      kind: "trash",
      text: "Head south from the Lost Dig Site. Highland Lurkers and packs of Highland Spiders live along this stretch.",
      warnings: [
        "Highland Lurkers poison you and spread Highland Venom, a disease that slows you and lowers your damage. Cure both quickly.",
        "Highland Spiders come in packs of three and poison you too.",
      ],
    },
    {
      id: "s9",
      title: "Ardin's lookout",
      kind: "travel",
      text: "Near the Site of the Guardian, the last boss's arena, there's a wooden structure. Ardin is up on top of it.",
      objectives: [
        {
          text: "Alliance: find Ardin, hand in Lost in the Thicket Things and take Heartwoven",
          quest: "Lost in the Thicket Things",
        },
      ],
    },
    {
      id: "s10",
      title: "Site of the Guardian",
      kind: "boss",
      text:
        "The Relic Guardian stands dormant in the arena. Clear the area and get everyone to full mana. Then click the Archival Panel, a titan device by one of the columns to the boss's right, to wake him.",
      bossIds: ["relic-guardian"],
      objectives: [
        { text: "Click the Archival Panel to start the fight" },
        { text: "Alliance: loot the Titan Relic and use it", quest: "Lost Relic Carry" },
        { text: "Horde: loot the Titan Relic and use it", quest: "Elder Knowledge" },
      ],
    },
    {
      id: "s11",
      title: "Walk out",
      kind: "exit",
      text:
        "Horde: on your way out, hand Open the Maw to the Deathstalker Agent behind the hill. Everything else is turned in back in town.",
      objectives: [
        { text: "Horde: turn in Open the Maw to the Deathstalker Agent", quest: "Open the Maw" },
        { text: "Horde: turn in Changing Tastes to Borstan (Orgrimmar)", quest: "Changing Tastes" },
        { text: "Horde: bring the relic to Bashana Runetotem (Thunder Bluff)", quest: "Elder Knowledge" },
        { text: "Alliance: tell Dorin Songblade the news (Fallen in the Fen, Lakeshire)", quest: "Songblade Search" },
        { text: "Alliance: visit Caitlin Grassman for Heartwoven (Menethil Harbor)", quest: "Lost in the Thicket Things" },
        { text: "Alliance: turn in Highland Hides to James Halloran (Menethil Harbor)", quest: "Highland Hides" },
        { text: "Alliance: turn in Horrors in the Highland to Rethiel the Greenwarden", quest: "Horrors in the Highland" },
        { text: "Alliance: bring the relic to Prospector Whelgar (Wetlands)", quest: "Lost Relic Carry" },
      ],
    },
  ],

  bosses: [
    {
      id: "saltspine",
      name: "Saltspine",
      creatureType: "Beast (crocolisk)",
      kind: "boss",
      location: "Patrols the edge of the water in the Lost Marsh",
      summary: "A giant crocolisk whose Dust Storm hurts everyone nearby and makes it hard for the tank to hold him.",
      abilities: [
        {
          name: "Dust Storm",
          spellId: 1316382,
          description:
            "An area attack around him that deals fairly high damage and makes you miss more often. It also makes the tank build threat much more slowly.",
          danger: "medium",
          counter: "Ranged and the healer stand well away. DPS give the tank a few seconds before going all out.",
        },
        {
          name: "Tendon Rip",
          spellId: 3604,
          description: "Slows his target a lot.",
          danger: "low",
        },
        {
          name: "Fatal Bite",
          description: "A bite attack on his target.",
          danger: "low",
        },
      ],
      strategy: [
        "Stay out of his way until you've cleared a dry spot in the marsh.",
        "Pull him there. Ranged and the healer stand far back, out of Dust Storm.",
        "Tank and melee will miss more during Dust Storm. DPS, let the tank build threat first.",
        "Healer: Dust Storm hits everyone close to him, not just the tank.",
      ],
    },
    {
      id: "shadetooth",
      name: "Shadetooth",
      creatureType: "Beast (raptor)",
      kind: "boss",
      location: "Patrols the narrow clear path through Stalker's Thicket",
      summary: "A raptor with a group fear, a heavy bleed and an enrage, guarded by two Thicket Hunters.",
      abilities: [
        {
          name: "Terrifying Roar",
          description:
            "A fear on everyone nearby. Feared players run around in panic, often into the raptor packs hidden in the grass.",
          danger: "high",
          counter:
            "Drop a shaman's Tremor Totem or put a priest's Fear Ward on the tank, and dispel the fear quickly if you can. Without those, clear the grass around the fight first and spread out.",
        },
        {
          name: "Rend",
          description: "A strong bleed on the tank: about 77 damage every 3 seconds.",
          danger: "medium",
          counter: "Heal through it.",
        },
        {
          name: "Enrage",
          description: "At 20% health he attacks 30% faster and hits 15% harder.",
          danger: "medium",
          counter: "Tank: save a defensive cooldown. Healer: save mana. DPS: finish him fast.",
        },
      ],
      adds: "Two Thicket Hunters walk with him.",
      strategy: [
        "Clear the raptors in the grass along his path first. They call for help, so take them one pack at a time.",
        "Start the fight at the edge of the thicket, away from the grass.",
        "Kill the two Thicket Hunters first, then Shadetooth.",
        "Spread out, and use Tremor Totem or Fear Ward against the fear.",
        "Save cooldowns and mana for his enrage at 20%.",
      ],
      roles: {
        tank: "Use a defensive cooldown when he enrages at 20%.",
        healer: "Keep mana for the end. The bleed plus the enrage hit the tank hard.",
      },
    },
    {
      id: "highland-horror",
      name: "Highland Horror",
      kind: "optional",
      location: "North of the Lost Dig Site, surrounded by Oil Slimes",
      summary: "An easy, optional boss that drops nothing but an Alliance quest item.",
      abilities: [
        {
          name: "Entangling Roots",
          spellId: 339,
          description: "Roots everyone in a wide area around it, for a long time.",
          danger: "low",
          counter: "Get into your fighting spot before it casts. Druid shapeshifting or Blessing of Freedom gets you out.",
        },
        {
          name: "Wild Regeneration",
          spellId: 7948,
          description: "A heal it casts on itself.",
          danger: "low",
          counter: "Interrupt it.",
        },
      ],
      strategy: [
        "Skip it unless someone has Horrors in the Highland.",
        "Pull it away from the Oil Slimes. They're far enough off that it comes alone.",
        "Stand where you want to fight before the roots land, since they last a long time.",
        "Interrupt Wild Regeneration, then loot the Horrible Rootcore.",
      ],
    },
    {
      id: "relic-guardian",
      name: "Relic Guardian",
      level: "31",
      kind: "final",
      location: "Site of the Guardian, at the end of the dungeon",
      summary:
        "A dormant titan guardian you wake up yourself. No adds and no tricks: it just hits hard and tests the tank and healer.",
      trigger: "Stays dormant until someone clicks the Archival Panel by one of the columns to his right.",
      abilities: [
        {
          name: "Thunderclap",
          spellId: 8078,
          description: "Damages everyone near him and slows their attack speed.",
          danger: "medium",
          counter: "Ranged stay out of melee range.",
        },
        {
          name: "Arcing Smash",
          description: "A cleave that hits everyone in front of him.",
          danger: "medium",
          counter: "The tank faces him away from the group.",
        },
        {
          name: "Knockaway",
          description: "Knocks his target back and lowers their threat.",
          danger: "medium",
          counter: "Tank away from edges. DPS, ease off for a moment afterwards so you don't pull him.",
        },
        {
          name: "War Stomp",
          description: "Knocks back and stuns everyone around him.",
          danger: "medium",
          counter: "Ranged and the healer stay away from him.",
        },
      ],
      strategy: [
        "Clear the arena, drink to full, then click the Archival Panel.",
        "Tank him in the open middle of the arena, facing away from the group, with no edge behind you.",
        "He's level 31, so you'll miss more and he'll dodge more. DPS, let the tank build threat.",
        "Heal through the steady damage. In an emergency he can be stunned and slowed, so a hunter or shaman can kite him (lead him around while attacking) for a while.",
      ],
      roles: {
        tank: "Your threat slips more easily against a higher-level boss. Keep him facing away from everyone.",
        healer: "This is a mana fight. Drink before anyone clicks the panel.",
        dps: "Ranged: stay out of War Stomp and Thunderclap range.",
      },
    },
  ],

  dangers: [
    {
      name: "Thicket Lurker and Thicket Stalker",
      where: "Stalker's Thicket",
      threat:
        "Packs of three that wait invisible in the tall grass until you get close. Lurkers add Rend Flesh, a strong bleed.",
      counter: "Move through the grass slowly, clear it bit by bit, and fight on open ground where you can.",
    },
    {
      name: "Thicket Hunter and Thicket Matriarch",
      where: "Stalker's Thicket",
      threat:
        "Hunters give Infected Wounds, a disease that makes you take more physical damage. Matriarchs put Rend Flesh, a heavy bleed, on their target.",
      counter: "Cure the disease. Healers, watch anyone with a bleed: cloth-wearers can drop in seconds.",
    },
    {
      name: "Young Riptooth",
      where: "Stalker's Thicket",
      threat: "Packs of three that bite hard with Fatal Bite.",
      counter: "Kill them one at a time instead of using AoE, so the tank and healer aren't swamped.",
    },
    {
      name: "Marsh Skulker and Elder Crocolisk",
      where: "Lost Marsh",
      threat: "Skulkers cast Muculent Rot, a disease that lowers Stamina and Spirit. Both use Tendon Rip, a heavy slow.",
      counter: "Cure the disease, and don't try to run from them while you're slowed.",
    },
    {
      name: "Dragonmaw Warder",
      where: "Lost Dig Site",
      threat: "Throws a net that roots you for 10 seconds, and uses Mortal Strike, which halves healing on its target.",
      counter: "Blessing of Freedom breaks the net. Healers, expect weak heals on anyone with Mortal Strike.",
    },
    {
      name: "Dragonmaw Thaumaturgist",
      where: "Lost Dig Site",
      threat: "Brings a fire elemental and casts Immolate and Curse of Weakness.",
      counter: "Kill the elemental first, then the Thaumaturgist. Remove the curse if you can.",
    },
    {
      name: "Dragonmaw Saboteur",
      where: "Lost Dig Site",
      threat: "Throws bombs that hit everyone in an area.",
      counter: "Watch where the throw is aimed and step away.",
    },
    {
      name: "Highland Lurker",
      where: "South of the Lost Dig Site",
      threat: "Poisons you and spreads Highland Venom, a disease that slows you and lowers your damage.",
      counter: "Cure the poison and the disease as soon as they land.",
    },
  ],

  loot: [
    { itemId: 273024, name: "Glinteye Slippers", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "saltspine" } },
    { itemId: 273023, name: "Saltscale Girdle", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "saltspine" } },
    { itemId: 273022, name: "Supple Bellyskin Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "saltspine" } },
    { itemId: 273025, name: "Raptorclaw Greaves", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "shadetooth" } },
    { itemId: 273027, name: "Raptor's Gaze", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "shadetooth" } },
    { itemId: 273026, name: "Garb of Florid Feathers", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "shadetooth" } },
    {
      itemId: 270180,
      name: "Horrible Rootcore",
      slot: "Quest Item",
      type: "Quest Item",
      source: { kind: "boss", bossId: "highland-horror" },
      note: "For the Alliance quest Horrors in the Highland. Highland Horror drops nothing else.",
    },
    { itemId: 273030, name: "Ring of Power Regulation", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "relic-guardian" } },
    { itemId: 273029, name: "Golemsight Long Gun", slot: "Ranged", type: "Gun", source: { kind: "boss", bossId: "relic-guardian" } },
    { itemId: 273028, name: "Reliquary Mantle", slot: "Shoulder", type: "Mail", source: { kind: "boss", bossId: "relic-guardian" } },
    {
      itemId: 270865,
      name: "Titan Relic",
      slot: "Quest Item",
      type: "Quest Item",
      source: { kind: "boss", bossId: "relic-guardian" },
      note: "Alliance version. Use it to start Lost Relic Carry.",
    },
    {
      itemId: 270866,
      name: "Titan Relic",
      slot: "Quest Item",
      type: "Quest Item",
      source: { kind: "boss", bossId: "relic-guardian" },
      note: "Horde version. Use it to start Elder Knowledge.",
    },
  ],

  tips: [
    {
      role: "healer",
      text: "If you can cure diseases or poisons, keep doing it all run. Infected Wounds, Muculent Rot and Highland Venom each weaken someone until they're removed.",
    },
    {
      role: "tank",
      text: "In the thicket, grab raptors off cloth-wearers right away. Their bleeds can kill a mage or priest in a few seconds.",
    },
    {
      role: "dps",
      text: "Kill raptor packs one target at a time instead of with AoE (area attacks), so the tank and healer don't get overwhelmed.",
    },
    { role: "all", text: "Paladins: Blessing of Freedom frees players from Dragonmaw nets and from Highland Horror's roots." },
  ],

  sources: [
    {
      label: "Warcraft Tavern: Excavation Site: Wetlands guide",
      url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands/",
    },
    {
      label: "Warcraft Tavern: Excavation Site: Wetlands quests",
      url: "https://www.warcrafttavern.com/forever/guides/excavation-site-wetlands-quests/",
    },
    {
      label: "Method: Excavation Site: Wetlands guide",
      url: "https://www.method.gg/wow-forever/dungeons/excavation-site-wetlands",
    },
    { label: "Warcraft Tavern: Dungeons overview (abbreviation)", url: "https://www.warcrafttavern.com/forever/guides/dungeons/" },
    { label: "Wowhead WoW: Forever database (boss loot item IDs)", url: "https://www.wowhead.com/forever/item=273029" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
