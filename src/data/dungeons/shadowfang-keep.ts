import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "shadowfang-keep",
  name: "Shadowfang Keep",
  abbr: "SFK",
  isNew: false,
  levels: { min: 20, max: 30, minEntry: 14, mobs: "18-25", bosses: "20-26" },
  zone: "Silverpine Forest",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Haunted castle and wizard's tower",
  estMinutes: [50, 80],
  newPlayerDifficulty: 3,
  questFaction: "horde",
  summary:
    "The ruined castle of Baron Silverlaine above Pyrewood Village, taken over by Archmage Arugal, his worgen and the keep's restless ghosts. You fight your way up through the keep to Arugal's tower.",
  atAGlance: [
    "Kill Rethilgore, the first boss, then talk to the prisoner in the cells behind him. He is the only way to open the courtyard door.",
    "From the courtyard you can go upstairs and skip Razorclaw and Baron Silverlaine, or go through the kitchen to fight them for their loot.",
    "Commander Springvale's room is full of ghosts that silence anyone in melee range. Pull small groups, never the whole room.",
    "Archmage Arugal teleports, takes control of players and casts Void Bolt. Break line of sight to dodge Void Bolt, and crowd-control friends he controls instead of killing them.",
    "Loot the Black Tome from Arugal's table before you leave. It's the key to a secret boss in the City of Dalaran dungeon.",
    "The normal quests are Horde-only, but paladins, warlocks and rogues have class quests here.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement:
      "Kill Archmage Arugal. Rethilgore, Fenrus the Devourer and Wolf Master Nandos stand in the way, and each must die to open the doors to him.",
  },
  tags: ["optional-bosses", "rare-spawn", "shortcut", "event", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "Silverpine Forest",
      subzone: "Shadowfang Keep, above Pyrewood Village",
      coords: [44.5, 68.0],
      description:
        "The keep stands in the hills just north of Pyrewood Village in southern Silverpine Forest. Follow the path up the hill to the castle gate, where the portal is.",
    },
    flightPaths: {
      horde: "The Sepulcher, Silverpine Forest",
      alliance: "Southshore, Hillsbrad Foothills",
    },
    routes: [
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Horde players who aren't Forsaken: take the zeppelin from Durotar, outside Orgrimmar, to Tirisfal Glades first.",
          "Leave Undercity and head south out of Tirisfal Glades into Silverpine Forest.",
          "Follow the road south. Stop at the Sepulcher for quests and the flight path.",
          "Keep going south toward Pyrewood Village. The keep is on the hill just north of it (44.5, 68.0).",
        ],
      },
      {
        faction: "alliance",
        from: "Menethil Harbor, Wetlands",
        steps: [
          "Get to Menethil Harbor. Without that flight path, take the boat from Stormwind Harbor to Auberdine, then the Auberdine boat to Menethil.",
          "Stay on (or board) the Auberdine boat at Menethil. In Forever it sails on to Southshore.",
          "Grab the Southshore flight path, ride north out of town, then follow the road west into Silverpine Forest.",
          "Pyrewood Village is in the south of Silverpine. The keep is on the hill just north of it (44.5, 68.0).",
        ],
      },
      {
        faction: "alliance",
        from: "Dalaran (Skyborne only)",
        steps: [
          "Skyborne characters can take the portal from Stormwind to Dalaran.",
          "From Dalaran, cross into Silverpine Forest.",
          "Head for Pyrewood Village in the south of the zone. The keep is on the hill just north of it (44.5, 68.0).",
        ],
      },
    ],
    warnings: [
      "Alliance: Silverpine Forest is Forsaken land. Stay away from the Sepulcher and its guards.",
      "Alliance: getting here at level 20 is a long trip. Plan it, or use the Skyborne portal if you can.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "unlock",
      title: "The prisoner opens the courtyard",
      description:
        "After Rethilgore dies, talk to the prisoner in the cells behind him. He unlocks the door to the courtyard, and nothing else opens it. Horde groups free Deathstalker Adamant, which also counts for 'Deathstalkers in Shadowfang'.",
      stepId: "s3",
    },
    {
      kind: "summon",
      title: "Arugal's Voidwalkers after Fenrus",
      description:
        "Shortly after Fenrus the Devourer dies, a group of Arugal's Voidwalkers appears. Don't sit down to drink yet: the tank picks them up and everyone uses area damage (AoE).",
      stepId: "s10",
    },
    {
      kind: "unlock",
      title: "Boss-locked doors",
      description:
        "Fenrus guards the way into Arugal's tower, and Wolf Master Nandos guards the door to Arugal's room. Both must die before you can reach Arugal.",
      stepId: "s11",
    },
    {
      kind: "item",
      title: "The Black Tome",
      description:
        "A Black Tome lies on the table in front of Arugal. Loot it. Take it to the town hall in Ambermill, Silverpine Forest, and use it at the ley line structure there to make the Tome of Dalaran. That tome summons a secret boss, Lyn the Ignored, in the City of Dalaran dungeon.",
      stepId: "s12",
      optional: true,
    },
  ],

  quests: [
    {
      id: 1098,
      name: "Deathstalkers in Shadowfang",
      faction: "horde",
      minLevel: 18,
      giver: "High Executor Hadrec, The Sepulcher, Silverpine Forest",
      giverNpcId: 1952,
      shareable: true,
      objectives: [
        "Find Deathstalker Adamant: free him from his cell in Rethilgore's room",
        "Find Deathstalker Vincent: his body lies in the courtyard",
      ],
      turnIn: "Deathstalker Vincent's body, inside the dungeon. You finish it on the spot.",
      xp: 5350,
      rewards: [
        { itemId: 270024, name: "Bronzed Shoulderguards" },
        { itemId: 3324, name: "Ghostly Mantle" },
        { itemId: 270023, name: "Tanned Shoulderpads" },
      ],
    },
    {
      id: 1013,
      name: "The Book of Ur",
      faction: "horde",
      minLevel: 16,
      giver: "Keeper Bel'dugur, The Apothecarium, Undercity",
      giverNpcId: 2934,
      shareable: true,
      objectives: ["Take The Book of Ur from a shelf in Fenrus the Devourer's library"],
      turnIn: "Keeper Bel'dugur",
      xp: 5600,
      rewards: [
        { itemId: 6335, name: "Grizzled Boots" },
        { itemId: 4534, name: "Steel-clasped Bracers" },
        { itemId: 270030, name: "Tattered Mittens" },
      ],
      notes: "The book is large and pale, so it stands out on the shelf. Grab it so you don't have to walk back.",
    },
    {
      id: 1014,
      name: "Arugal Must Die",
      faction: "horde",
      minLevel: 18,
      giver: "Dalar Dawnweaver, The Sepulcher, Silverpine Forest",
      giverNpcId: 1938,
      shareable: true,
      objectives: ["Loot the Head of Arugal from Archmage Arugal"],
      turnIn: "Dalar Dawnweaver",
      xp: 8850,
      rewards: [{ itemId: 6414, name: "Seal of Sylvanas" }],
    },
    {
      id: 78261,
      name: "The Horn of Xelthos",
      faction: "both",
      minLevel: 20,
      giver: "A Dead Drop in Pyrewood Village, Silverpine Forest",
      objectives: ["Sneak into Shadowfang Keep alone and take the Horn of Xelthos"],
      turnIn: "The Dead Drop in Pyrewood Village",
      rewards: [{ itemId: 277210, name: "Pyrewood Signet Ring" }],
      notes: "Rogues only. It's a solo stealth mission, so you can't do it during a normal group run.",
    },
    {
      id: 1740,
      name: "The Orb of Soran'ruk",
      faction: "both",
      minLevel: 20,
      giver: "Doan Karhan, at the road junction near Camp Taurajo, The Barrens",
      giverNpcId: 6247,
      objectives: ["Loot a Large Soran'ruk Fragment from a Shadowfang Darksoul"],
      turnIn: "Doan Karhan",
      rewards: [
        { itemId: 6898, name: "Orb of Soran'ruk" },
        { itemId: 15109, name: "Staff of Soran'ruk" },
      ],
      notes: "Warlocks only. The quest also needs a trip to Blackfathom Deeps.",
    },
    {
      id: 1654,
      name: "The Test of Righteousness",
      faction: "alliance",
      minLevel: 20,
      giver: "Jordan Stilwell, just outside the gates of Ironforge, Dun Morogh",
      giverNpcId: 6181,
      prerequisite: "Paladins only. The chain starts with The Tome of Valor in Stormwind's cathedral.",
      objectives: ["Take Jordan's Smithing Hammer from the top of a crate in the stables"],
      turnIn: "Jordan Stilwell",
      xp: 870,
      rewards: [{ itemId: 6953, name: "Verigan's Fist" }],
      notes: "Jordan wants four materials. Another one, Whitestone Oak Lumber, drops from Goblin Woodcarvers in the Deadmines.",
    },
    {
      id: 95036,
      name: "A Moon-Kissed Blade",
      faction: "horde",
      minLevel: 20,
      giver: "Lumina Windsinger, The Sepulcher, Silverpine Forest",
      giverNpcId: 248755,
      prerequisite: "Forsaken paladins only. The chain starts with Diplomatic Incident in Tirisfal Glades.",
      objectives: ["Take the Enchanted Silver Ingot from the table in front of Archmage Arugal"],
      turnIn: "Trevan Rol, The Sepulcher",
      xp: 1750,
      rewards: [{ itemId: 268484, name: "Moonsilver Blade" }],
      notes:
        "Trevan Rol wants four materials. Another one, Whitestone Oak Lumber, drops from Goblin Woodcarvers in the Deadmines. The chain later leads to Wolfsbane.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "The keep gate",
      kind: "entrance",
      text:
        "Pick up the Horde quests at the Sepulcher and in Undercity, and bring any class quest you're on. Walk up the hill north of Pyrewood Village to the castle gate and step through the portal.",
      objectives: [
        { text: "Have Deathstalkers in Shadowfang from High Executor Hadrec (Sepulcher)", quest: "Deathstalkers in Shadowfang" },
        { text: "Have Arugal Must Die from Dalar Dawnweaver (Sepulcher)", quest: "Arugal Must Die" },
        { text: "Have The Book of Ur from Keeper Bel'dugur (Undercity)", quest: "The Book of Ur" },
        { text: "Warlocks: have The Orb of Soran'ruk", quest: "The Orb of Soran'ruk", optional: true },
        { text: "Alliance paladins: have The Test of Righteousness", quest: "The Test of Righteousness", optional: true },
        { text: "Forsaken paladins: have A Moon-Kissed Blade", quest: "A Moon-Kissed Blade", optional: true },
      ],
    },
    {
      id: "s2",
      title: "The stables",
      kind: "trash",
      text:
        "Inside the gate you pass the stables, where Fel Steeds and Shadow Chargers stand, and the first worgen packs. Pull the horses one at a time.",
      objectives: [
        {
          text: "Paladins: take Jordan's Smithing Hammer from the top of a crate in the stables",
          quest: "The Test of Righteousness",
          optional: true,
        },
      ],
      warnings: ["Fel Steeds' Fel Stomp stuns everyone around them for 3 seconds and makes them take more physical damage."],
    },
    {
      id: "s3",
      title: "Rethilgore's cells",
      kind: "boss",
      text:
        "Fight through to the cell block. Rethilgore, the worgen jailer, stands guard with two Bleak Worgs and a Shadowfang Whitescalp. Kill them, then talk to the prisoner in the cells behind him. He unlocks the door to the courtyard.",
      bossIds: ["rethilgore"],
      objectives: [
        { text: "Free Deathstalker Adamant from his cell", quest: "Deathstalkers in Shadowfang" },
        { text: "Talk to the prisoner so he opens the courtyard door" },
      ],
    },
    {
      id: "s4",
      title: "The courtyard",
      kind: "travel",
      text:
        "Go down the stairs into the courtyard. Deathstalker Vincent's body lies to the right of those stairs. From here, either go into the kitchen for Razorclaw and Baron Silverlaine, or take the stairs up to the next floor to skip them.",
      objectives: [
        { text: "Click Deathstalker Vincent's body to finish the quest", quest: "Deathstalkers in Shadowfang" },
        {
          text: "Warlocks: kill Shadowfang Darksouls until one drops a Large Soran'ruk Fragment",
          quest: "The Orb of Soran'ruk",
          optional: true,
        },
      ],
      shortcuts: [
        {
          kind: "skip",
          text: "Take the stairs up from the courtyard instead of entering the kitchen. You skip Razorclaw and Baron Silverlaine and reach Commander Springvale sooner.",
          toStep: "s7",
        },
      ],
    },
    {
      id: "s5",
      title: "Kitchen: Razorclaw the Butcher",
      kind: "boss",
      optional: true,
      text:
        "Enter the kitchen from the courtyard. Razorclaw the Butcher is inside with a couple of Haunted Servitors. Pull the Servitors away first, then kill the Butcher.",
      bossIds: ["razorclaw-the-butcher"],
      warnings: ["Haunted Servitors curse you with Haunting Spirits, which keeps summoning ghosts on you. Remove the curse if you can."],
    },
    {
      id: "s6",
      title: "Dining hall: Baron Silverlaine",
      kind: "boss",
      optional: true,
      text:
        "The dining hall comes next, full of ghosts and worgen. Clear the whole room before you fight Baron Silverlaine, because his curse makes extra enemies deadly.",
      bossIds: ["baron-silverlaine"],
    },
    {
      id: "s7",
      title: "Commander Springvale",
      kind: "boss",
      text:
        "Both routes lead to Commander Springvale, in a room full of ghosts. Pull them in small groups before you touch Springvale. Pulling the whole room will wipe you.",
      bossIds: ["commander-springvale"],
      warnings: [
        "Wailing Guardsmen silence everyone in melee range for 5 seconds with Screams of the Past, again and again. Healers, stay out of their reach.",
        "Tormented Officers curse a random skill with Forsaken Skills. Remove Curse if you can.",
      ],
    },
    {
      id: "s8",
      title: "Odo the Blindwatcher",
      kind: "boss",
      text:
        "Carry on to Odo the Blindwatcher, a blind worgen with two bats. He gets stronger the longer the fight lasts, so kill the bats quickly and burn him.",
      bossIds: ["odo-the-blindwatcher"],
    },
    {
      id: "s9",
      title: "Walkway above the courtyard",
      kind: "travel",
      text:
        "Cross the walkway that runs above the courtyard. The rare Deathsworn Captain sometimes spawns here. If he's up, pull him without any trash.",
      bossIds: ["deathsworn-captain"],
    },
    {
      id: "s10",
      title: "Fenrus' library",
      kind: "boss",
      text:
        "Next is a round library at the base of Arugal's tower, guarded by Fenrus the Devourer, a huge wolf. After he dies, get ready: Arugal's Voidwalkers arrive a few seconds later. Then take The Book of Ur from the shelf.",
      bossIds: ["fenrus-the-devourer"],
      objectives: [{ text: "Take The Book of Ur from a shelf in the library (big and pale)", quest: "The Book of Ur" }],
    },
    {
      id: "s11",
      title: "Wolf Master Nandos",
      kind: "boss",
      text:
        "Go on into the tower. Wolf Master Nandos guards the door to Arugal's room, with four wolves around him. Pull the wolves one at a time. Nandos attacks as soon as the last one dies.",
      bossIds: ["wolf-master-nandos"],
      warnings: [
        "Lupine Horrors summon Lupine Delusions. Kill them fast.",
        "Sons of Arugal cast Arugal's Gift, a curse that deals shadow damage every minute for 5 minutes.",
      ],
    },
    {
      id: "s12",
      title: "Arugal's chamber",
      kind: "boss",
      text:
        "Nandos' door opens into Arugal's chamber. Kill the three worgen in the room first, then Arugal. When he's dead, check the table in front of where he stood.",
      bossIds: ["archmage-arugal"],
      objectives: [
        { text: "Kill Archmage Arugal and loot the Head of Arugal", quest: "Arugal Must Die" },
        { text: "Forsaken paladins: take the Enchanted Silver Ingot from the table", quest: "A Moon-Kissed Blade", optional: true },
        { text: "Loot the Black Tome from the table (for the City of Dalaran secret boss)", optional: true },
      ],
    },
    {
      id: "s13",
      title: "Exit and turn in",
      kind: "exit",
      text:
        "Hearth or walk out. Turn in Arugal Must Die at the Sepulcher and The Book of Ur in Undercity. Deathstalkers in Shadowfang is already done. Take class quest items to their givers, and the Black Tome to Ambermill.",
      objectives: [
        { text: "Turn in Arugal Must Die to Dalar Dawnweaver", quest: "Arugal Must Die" },
        { text: "Turn in The Book of Ur to Keeper Bel'dugur", quest: "The Book of Ur" },
        { text: "Warlocks: bring the fragment to Doan Karhan", quest: "The Orb of Soran'ruk", optional: true },
        { text: "Alliance paladins: bring the hammer to Jordan Stilwell", quest: "The Test of Righteousness", optional: true },
        { text: "Forsaken paladins: bring the ingot to Trevan Rol", quest: "A Moon-Kissed Blade", optional: true },
      ],
    },
  ],

  bosses: [
    {
      id: "rethilgore",
      name: "Rethilgore",
      level: "20 Elite",
      creatureType: "Humanoid (worgen)",
      kind: "boss",
      location: "The cell block near the start, in front of the prisoners' cells",
      summary: "The worgen jailer. He stuns and drains the tank while his worgs slow everyone's attacks and casts.",
      abilities: [
        {
          name: "Soul Drain",
          description: "Stuns his target and drains their health over time. It can hurt a lot.",
          danger: "medium",
          counter: "Healers, be ready to heal through it.",
        },
      ],
      adds: "Two Bleak Worgs and a Shadowfang Whitescalp (elites). The worgs' Wavering Will slows attack and casting speed.",
      strategy: [
        "Kill the adds first, and stun them when you can.",
        "While Wavering Will is up, healers lean on instant heals and heals over time.",
        "Kill Rethilgore, then talk to the prisoner behind him.",
      ],
      roles: {
        tank: "Hold the adds while the DPS kill them, and watch your health during Soul Drain.",
      },
    },
    {
      id: "razorclaw-the-butcher",
      name: "Razorclaw the Butcher",
      level: "22 Elite",
      creatureType: "Humanoid",
      kind: "optional",
      location: "The kitchen off the courtyard",
      summary: "The keep's butcher. A simple tank-and-spank fight once the ghosts in his kitchen are dealt with.",
      abilities: [
        {
          name: "Butcher Drain",
          description: "Drains a player.",
          danger: "low",
          counter: "Heal through it.",
        },
      ],
      adds: "A couple of Haunted Servitors in the kitchen. Pull them separately first.",
      strategy: ["Pull the Haunted Servitors away and kill them first.", "Then tank the Butcher and burn him down."],
    },
    {
      id: "baron-silverlaine",
      name: "Baron Silverlaine",
      level: "24 Elite",
      creatureType: "Undead",
      kind: "optional",
      location: "The dining hall past the kitchen",
      summary: "The ghost of the keep's old lord. His curse cuts the tank's healing, which turns deadly if extra enemies join.",
      abilities: [
        {
          name: "Veil of Shadow",
          description: "A curse on the tank that cuts the healing they receive by 75% for 15 seconds.",
          danger: "high",
          counter: "Interrupt it. If it lands, remove it with Remove Curse.",
        },
      ],
      strategy: [
        "Clear the ghosts and worgen in the dining hall first.",
        "Interrupt Veil of Shadow, and decurse the tank if it lands.",
        "While the curse is up, use stuns and tank cooldowns, and let anyone who can heal help out.",
      ],
    },
    {
      id: "commander-springvale",
      name: "Commander Springvale",
      level: "24 Elite",
      creatureType: "Undead",
      kind: "boss",
      location: "A ghost-filled room upstairs, where both routes from the courtyard meet",
      summary: "An undead paladin who stuns, heals and shields himself, in a room full of silencing ghosts.",
      abilities: [
        {
          name: "Hammer of Justice",
          description: "Stuns a player.",
          danger: "medium",
        },
        {
          name: "Holy Light",
          description: "Heals himself or an ally.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Divine Shield",
          description: "At 30% health he becomes immune to all damage for about 10 seconds.",
          danger: "medium",
          counter: "Don't waste cooldowns into it. Wait it out, then finish him.",
        },
      ],
      adds: "A Haunted Servitor and a Wailing Guardsman fight with him.",
      strategy: [
        "Clear the room in small pulls first.",
        "Kill the Wailing Guardsman first, so it can't silence anyone.",
        "Interrupt Holy Light.",
        "When Divine Shield goes up, wait, then burn him.",
      ],
      roles: {
        healer: "Stay out of melee range so the Wailing Guardsman can't silence you.",
      },
    },
    {
      id: "odo-the-blindwatcher",
      name: "Odo the Blindwatcher",
      level: "24 Elite",
      creatureType: "Humanoid",
      kind: "boss",
      location: "Past Commander Springvale, with two bats",
      summary: "A blind worgen whose Howling Rage makes him and his bats hit harder the longer the fight lasts.",
      abilities: [
        {
          name: "Howling Rage",
          description: "Each cast makes Odo and his bats deal more damage.",
          danger: "high",
          counter: "Interrupt it if you can, and keep the fight short.",
        },
      ],
      adds: "A Vile Bat and a Blood Seeker. The bats cleave and can disarm.",
      strategy: [
        "The tank faces the bats away from the group.",
        "Kill the bats first.",
        "Interrupt Howling Rage when you can.",
        "Save damage cooldowns for when Odo drops below 50% health.",
      ],
      roles: {
        healer: "Damage ramps up as the fight goes on. Go easy on your mana early.",
        tank: "If a bat disarms you, use abilities that don't need a weapon to keep threat.",
      },
    },
    {
      id: "deathsworn-captain",
      name: "Deathsworn Captain",
      level: "25 Elite",
      creatureType: "Undead",
      kind: "rare",
      location: "The walkway above the courtyard, when he spawns",
      summary: "A rare undead captain with a big cleave.",
      abilities: [
        {
          name: "Cleave",
          description: "Hits the tank and anyone standing next to them.",
          danger: "medium",
          counter: "Only the tank stands in front of him.",
        },
        {
          name: "Hamstring",
          description: "Slows the target's movement.",
          danger: "low",
        },
      ],
      strategy: ["Don't pull him together with trash.", "The tank faces him away; everyone else attacks from behind."],
    },
    {
      id: "fenrus-the-devourer",
      name: "Fenrus the Devourer",
      level: "25 Elite",
      creatureType: "Beast (wolf)",
      kind: "boss",
      location: "The round library at the base of Arugal's tower",
      summary: "A giant wolf with a poison bite. The fight isn't over when he dies, because voidwalkers come next.",
      abilities: [
        {
          name: "Toxic Saliva",
          description: "A poison that deals damage over time.",
          danger: "medium",
          counter: "Cure Poison or Cleanse it.",
        },
      ],
      adds: "Arugal's Voidwalkers appear shortly after Fenrus dies.",
      strategy: [
        "Tank him with cooldowns ready. He hits hard.",
        "Cure Toxic Saliva when you can.",
        "When he dies, stay ready: the tank grabs the voidwalkers and everyone AoEs them down.",
        "Grab The Book of Ur from the shelf.",
      ],
      roles: {
        healer: "Save some mana for the voidwalkers after he dies.",
      },
    },
    {
      id: "wolf-master-nandos",
      name: "Wolf Master Nandos",
      level: "25 Elite",
      creatureType: "Humanoid (worgen)",
      kind: "boss",
      location: "In front of the door to Arugal's room",
      summary: "A worgen pack leader who keeps calling in new wolves while he fights.",
      abilities: [
        {
          name: "Call Bleak Worg",
          description: "Summons a Bleak Worg to join the fight.",
          danger: "medium",
          counter: "Kill it quickly.",
        },
        {
          name: "Call Lupine Horror",
          description: "Summons a Lupine Horror, which calls up delusions of its own.",
          danger: "medium",
          counter: "Kill it first.",
        },
      ],
      adds: "Four wolves guard him. He attacks as soon as the last one dies, then calls more during the fight.",
      strategy: [
        "Pull the four wolves one at a time.",
        "Be ready before you kill the last one: Nandos comes right away.",
        "Kill each wolf he calls quickly, Lupine Horrors first, then finish Nandos.",
      ],
      roles: {
        healer: "This fight needs a lot of healing. Watch your mana.",
      },
    },
    {
      id: "archmage-arugal",
      name: "Archmage Arugal",
      level: "26 Elite",
      creatureType: "Humanoid",
      kind: "final",
      location: "His chamber at the top of the tower, behind Nandos' door",
      summary:
        "The mage who brought the worgen here. He teleports around the room, blasts the tank with shadow magic and turns players against the group.",
      abilities: [
        {
          name: "Void Bolt",
          description: "Heavy shadow damage. It can't be interrupted, but it can't hit you if he can't see you.",
          danger: "high",
          counter: "Step out of his line of sight (behind a corner or pillar) before it lands.",
        },
        {
          name: "Arugal's Curse",
          description: "Takes control of a player for 10 seconds and turns them against the group. It can't be dispelled.",
          danger: "high",
          counter: "Crowd-control the cursed player instead of hurting them. The tank can also taunt them.",
        },
        {
          name: "Shadow Port",
          description: "Teleports him to another spot in the room.",
          danger: "medium",
          counter: "Tank, chase him and pick him back up.",
        },
        {
          name: "Thundershock",
          description: "Damages everyone around him.",
          danger: "medium",
        },
      ],
      adds: "Three worgen stand in his room. Kill them before you pull Arugal.",
      strategy: [
        "Kill the three worgen first.",
        "The tank keeps Arugal busy, because Void Bolt is deadly on anyone else.",
        "When he teleports, the tank chases him. Use corners and pillars to dodge Void Bolt.",
        "Crowd-control cursed players. Don't kill them.",
        "After he dies, loot his head and check the table for the Black Tome.",
      ],
      roles: {
        tank: "Shadow resistance gear or buffs make this fight much easier.",
        healer: "Mana is the limit here. You'll heal the DPS too, since the curse can't be removed.",
      },
    },
  ],

  dangers: [
    {
      name: "Shadowfang Moonwalker",
      where: "Worgen packs early in the keep",
      threat: "Anti-Magic Shield makes it immune to magic damage for 10 seconds.",
      counter: "Casters switch targets until it fades. Melee keep hitting.",
    },
    {
      name: "Fel Steed",
      where: "The stables",
      threat: "Fel Stomp stuns everyone around it for 3 seconds and makes them take more physical damage.",
      counter: "Pull them one at a time, and keep ranged players and the healer away from them.",
    },
    {
      name: "Bleak Worg",
      where: "With Rethilgore, and called in by Wolf Master Nandos",
      threat: "Wavering Will badly slows attack and casting speed.",
      counter: "Kill worgs early and rely on instant spells while the debuff is up.",
    },
    {
      name: "Haunted Servitor",
      where: "Kitchen, dining hall and Springvale's room",
      threat: "Haunting Spirits is a curse that keeps summoning ghosts to attack the target.",
      counter: "Remove Curse. Otherwise kill the ghosts as they appear.",
    },
    {
      name: "Wailing Guardsman",
      where: "Springvale's room",
      threat: "Screams of the Past silences everyone in melee range for 5 seconds, and it can repeat.",
      counter: "Kill it first. Healers and casters stay out of melee range.",
    },
    {
      name: "Tormented Officer",
      where: "Springvale's room",
      threat: "Forsaken Skills is a 5-minute curse that lowers a random skill by 100.",
      counter: "Remove Curse.",
    },
    {
      name: "Lupine Horror",
      where: "The tower, and called in by Wolf Master Nandos",
      threat: "Summons Lupine Delusions, which quickly swamp the group.",
      counter: "Kill Lupine Horrors first and fast.",
    },
    {
      name: "Son of Arugal",
      where: "The tower",
      threat: "Arugal's Gift deals shadow damage every minute for 5 minutes.",
      counter: "Heal through it. Shadow resistance helps.",
    },
  ],

  loot: [
    { itemId: 273456, name: "Cell Keeper's Claws", slot: "Main Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "rethilgore" } },
    { itemId: 5254, name: "Rugged Spaulders", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "rethilgore" } },
    { itemId: 273457, name: "Sorcerer Collar", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "rethilgore" } },
    { itemId: 6226, name: "Bloody Apron", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "razorclaw-the-butcher" } },
    {
      itemId: 273096,
      name: "Blueprint: Tanning Rack",
      slot: "Recipe",
      type: "Leatherworking",
      source: { kind: "boss", bossId: "razorclaw-the-butcher" },
    },
    { itemId: 1292, name: "Butcher's Cleaver", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "razorclaw-the-butcher" } },
    { itemId: 6633, name: "Butcher's Slicer", slot: "One-Hand", type: "Sword", source: { kind: "boss", bossId: "razorclaw-the-butcher" } },
    { itemId: 6323, name: "Baron's Scepter", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "baron-silverlaine" } },
    { itemId: 273637, name: "Blade of Silverlaine", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "baron-silverlaine" } },
    { itemId: 6321, name: "Silverlaine's Family Seal", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "baron-silverlaine" } },
    { itemId: 3191, name: "Arced War Axe", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "commander-springvale" } },
    {
      itemId: 273105,
      name: "Blueprint: Toxin Study",
      slot: "Recipe",
      type: "First Aid",
      source: { kind: "boss", bossId: "commander-springvale" },
    },
    { itemId: 6320, name: "Commander's Crest", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "commander-springvale" } },
    { itemId: 273643, name: "Worgenbane Talisman", slot: "Trinket", type: "Trinket", source: { kind: "boss", bossId: "commander-springvale" } },
    { itemId: 273645, name: "Blindwatcher's Sight", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "odo-the-blindwatcher" } },
    { itemId: 6319, name: "Girdle of the Blindwatcher", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "odo-the-blindwatcher" } },
    { itemId: 6318, name: "Odo's Ley Staff", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "odo-the-blindwatcher" } },
    { itemId: 6641, name: "Haunting Blade", slot: "Two-Hand", type: "Sword", source: { kind: "boss", bossId: "deathsworn-captain" } },
    { itemId: 6642, name: "Phantom Armor", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "deathsworn-captain" } },
    { itemId: 3230, name: "Black Wolf Bracers", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "fenrus-the-devourer" } },
    { itemId: 6340, name: "Fenrus' Hide", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "fenrus-the-devourer" } },
    { itemId: 273646, name: "Half-Eaten Boots", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "fenrus-the-devourer" } },
    { itemId: 3748, name: "Feline Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "wolf-master-nandos" } },
    { itemId: 6314, name: "Wolfmaster Cape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "wolf-master-nandos" } },
    { itemId: 273647, name: "Worgpelt Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "wolf-master-nandos" } },
    { itemId: 6392, name: "Belt of Arugal", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "archmage-arugal" } },
    { itemId: 6220, name: "Meteor Shard", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "archmage-arugal" } },
    { itemId: 6324, name: "Robes of Arugal", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "archmage-arugal" } },
    { itemId: 932, name: "Fel Steed Saddlebags", slot: "Bag", type: "Bag", source: { kind: "trash", label: "Fel Steed" } },
    { itemId: 1935, name: "Assassin's Blade", slot: "One-Hand", type: "Dagger", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 3194, name: "Black Malice", slot: "Two-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 2205, name: "Duskbringer", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 6341, name: "Eerie Stable Lantern", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 2807, name: "Guillotine Axe", slot: "Main Hand", type: "Axe", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 1974, name: "Mindthrust Bracers", slot: "Wrist", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 2292, name: "Necrology Robes", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 1318, name: "Night Reaver", slot: "Two-Hand", type: "Axe", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 1484, name: "Witching Stave", slot: "Two-Hand", type: "Staff", source: { kind: "trash", label: "Zone drop" } },
  ],

  tips: [
    {
      role: "all",
      text: "Alliance groups free Sorcerer Ashcrombe, the other prisoner. He opens the courtyard door just like Deathstalker Adamant does for the Horde.",
      fromClassic: true,
    },
    {
      role: "all",
      text: "Paladins: the stables with Jordan's Smithing Hammer are right inside the entrance, before Rethilgore.",
      fromClassic: true,
    },
    { role: "healer", text: "Bring curse removal if anyone has it. Veil of Shadow, Haunting Spirits and Forsaken Skills are all curses." },
    { role: "dps", text: "Shadowfang Moonwalkers turn immune to magic for 10 seconds. Casters, switch targets until the shield fades." },
    { role: "all", text: "Rogues: The Horn of Xelthos is a solo stealth job. Come back on your own for it, not with the group." },
  ],

  sources: [
    { label: "Warcraft Tavern: Shadowfang Keep guide", url: "https://www.warcrafttavern.com/forever/guides/shadowfang-keep/" },
    { label: "Warcraft Tavern: Shadowfang Keep quests", url: "https://www.warcrafttavern.com/forever/guides/shadowfang-keep-quests/" },
    { label: "Method: Shadowfang Keep guide", url: "https://www.method.gg/wow-forever/dungeons/shadowfang-keep" },
    { label: "Method: The Deadmines guide (paladin quest XP)", url: "https://www.method.gg/wow-forever/dungeons/the-deadmines" },
    { label: "Method: City of Dalaran guide (Black Tome)", url: "https://www.method.gg/wow-forever/dungeons/city-of-dalaran" },
    { label: "Warcraft Tavern: City of Dalaran guide (Black Tome)", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
    { label: "Method: Ruins of Lordaeron guide (Skyborne portal, Southshore boat)", url: "https://www.method.gg/wow-forever/dungeons/ruins-of-lordaeron" },
    { label: "warcraft.wiki.gg: A Moon-Kissed Blade", url: "https://warcraft.wiki.gg/wiki/A_Moon-Kissed_Blade" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
