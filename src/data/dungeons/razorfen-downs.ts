import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "razorfen-downs",
  name: "Razorfen Downs",
  abbr: "RFD",
  isNew: false,
  levels: { min: 37, max: 46 },
  zone: "The Barrens",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Thorny quilboar barrows overrun by the Scourge",
  estMinutes: [60, 90],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The quilboars' old capital at the southern tip of the Barrens, now a Scourge stronghold. You fight undead and quilboar through winding thorn tunnels to Amnennar the Coldbringer, a servant of the Lich King.",
  atAGlance: [
    "The portal sits inside a bramble maze full of elite quilboars. Travel through it as a group.",
    "Poisons, diseases and curses are everywhere. Bring anyone who can remove them: paladins, priests, druids, mages and shamans.",
    "Escort: every player must accept and turn in Scourge of the Downs before anyone takes Extinguishing the Idol, or the late players miss the escort.",
    "Ring the gong in the Caller's Chamber three times: two waves of spiders, then Tuten'kash.",
    "The Coldbringer's Eye isn't a boss drop. After Amnennar dies, loot it from the blue orb behind him.",
  ],
  legacy: {
    challenge: "Master Spelunker",
    requirement: "Kill Amnennar the Coldbringer.",
  },
  tags: ["escort", "event", "optional-bosses", "rare-spawn", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "The Barrens",
      subzone: "Razorfen Downs",
      coords: [49, 95],
      description:
        "Two quilboar mounds sit at the southern tip of the Barrens, facing each other. Razorfen Downs is the eastern one; Razorfen Kraul is the one opposite. Wind through the bramble maze outside, which is full of elite quilboars, to reach the portal.",
    },
    flightPaths: {
      alliance: "Theramore, Dustwallow Marsh (or Booty Bay, then the boat to Ratchet)",
      horde: "Camp Taurajo, The Barrens",
    },
    routes: [
      {
        faction: "horde",
        from: "Camp Taurajo",
        steps: [
          "Fly to Camp Taurajo in the southern Barrens.",
          "Follow the road south toward the bottom edge of the zone.",
          "Near the southern edge you'll see two quilboar mounds. Razorfen Downs is the eastern one, on your left as you head south.",
          "Wind through the bramble maze to the portal (49, 95).",
        ],
      },
      {
        faction: "alliance",
        from: "Booty Bay",
        steps: [
          "Take the boat from Booty Bay to Ratchet.",
          "Run south from Ratchet through the Barrens to the far southern edge of the zone. Stay well away from Camp Taurajo.",
          "Razorfen Downs is the eastern of the two quilboar mounds near the southern edge.",
          "Wind through the bramble maze to the portal (49, 95).",
        ],
      },
      {
        faction: "alliance",
        from: "Theramore",
        steps: [
          "If Booty Bay is out of reach, take the boat from Menethil Harbor to Theramore instead.",
          "Leave Theramore heading west into the Barrens.",
          "Head south to the far southern edge of the zone and find the eastern quilboar mound (49, 95).",
        ],
      },
    ],
    warnings: [
      "The bramble maze outside the portal is full of elite quilboars. Go in as a group.",
      "Ambassador Malcin, an elite, can spawn in one of three spots outside the dungeon.",
      "Alliance: the Barrens is Horde land. Give Camp Taurajo a wide berth.",
    ],
  },

  requirements: [
    {
      kind: "quest",
      name: "Scourge of the Downs",
      mandatory: false,
      unlocks: "Extinguishing the Idol, the Belnistrasz escort, and with it the boss Plaguemaw the Rotting.",
      howToGet:
        "Talk to Belnistrasz in his prison cell and hand his Oathstone straight back to him. Every player must do this before anyone accepts Extinguishing the Idol.",
    },
  ],

  mechanics: [
    {
      kind: "summon",
      title: "The gong in the Caller's Chamber",
      description:
        "Ring the gong to start Tuten'kash's event. The first two rings each send a wave of spiders in from both sides of the room. Kill the wave, then ring again. The third ring calls Tuten'kash himself.",
      stepId: "s3",
      optional: true,
    },
    {
      kind: "escort",
      title: "Belnistrasz's ritual",
      description:
        "Belnistrasz walks to the Quilboar Idol and starts a ritual to put it out. Waves of enemies attack while he works, and the last wave is Plaguemaw the Rotting. You can't heal Belnistrasz, so keep every enemy off him. When the ritual ends, click his brazier to finish the quest.",
      stepId: "s5",
      optional: true,
    },
  ],

  quests: [
    {
      id: 3636,
      name: "Bring the Light",
      faction: "alliance",
      minLevel: 39,
      giver: "Archbishop Benedictus, Cathedral of Light, Stormwind",
      giverNpcId: 1284,
      shareable: false,
      objectives: ["Kill Amnennar the Coldbringer"],
      turnIn: "Archbishop Benedictus",
      xp: 10200,
    },
    {
      id: 3341,
      name: "Bring the End",
      faction: "horde",
      minLevel: 37,
      giver: "Andrew Brownell, Magic Quarter, Undercity",
      giverNpcId: 2308,
      shareable: true,
      objectives: ["Loot the Skull of the Coldbringer from Amnennar the Coldbringer"],
      turnIn: "Andrew Brownell",
      xp: 9050,
    },
    {
      id: 6521,
      name: "An Unholy Alliance",
      faction: "horde",
      minLevel: 28,
      giver: "Varimathras, Royal Quarter, Undercity",
      giverNpcId: 2425,
      shareable: false,
      prerequisite:
        "Loot the Small Scroll from Charlga Razorflank, the last boss of Razorfen Kraul, and take it to Varimathras. That first step is also called An Unholy Alliance.",
      objectives: ["Kill Ambassador Malcin outside Razorfen Downs", "Bring Ambassador Malcin's Head to Varimathras"],
      turnIn: "Varimathras",
      xp: 7350,
      notes:
        "Nothing for this quest happens inside the dungeon. Malcin is an elite who can spawn in three different spots outside, so look around on your way in or out.",
    },
    {
      id: 6626,
      name: "A Host of Evil",
      faction: "both",
      minLevel: 28,
      giver: "Myriam Moonsinger, on a hill outside Razorfen Downs",
      giverNpcId: 12866,
      shareable: true,
      objectives: ["Kill 8 Razorfen Battleguards", "Kill 8 Razorfen Thornweavers", "Kill 8 Death's Head Cultists"],
      turnIn: "Myriam Moonsinger",
      xp: 8200,
      notes: "All three live in the area outside the portal, so this is done before you zone in.",
    },
    {
      id: 3523,
      name: "Scourge of the Downs",
      faction: "both",
      minLevel: 32,
      giver: "Belnistrasz, in a prison cell inside Razorfen Downs",
      giverNpcId: 8516,
      startsInside: true,
      shareable: false,
      objectives: ["Hand Belnistrasz's Oathstone back to Belnistrasz"],
      turnIn: "Belnistrasz",
      notes:
        "Accept it and turn it in right away. Everyone in the group must do this before anyone starts Extinguishing the Idol.",
    },
    {
      id: 3525,
      name: "Extinguishing the Idol",
      faction: "both",
      minLevel: 32,
      giver: "Belnistrasz, in his prison cell",
      giverNpcId: 8516,
      startsInside: true,
      shareable: false,
      prerequisite: "Turn in Scourge of the Downs first.",
      objectives: ["Escort Belnistrasz to the Quilboar Idol and protect him during his ritual"],
      turnIn: "Belnistrasz's brazier, at the idol",
      xp: 10100,
      notes:
        "Don't accept it until every group member has turned in Scourge of the Downs, or they won't be able to get it.",
    },
    {
      name: "The Coldbringer's Eye",
      faction: "both",
      minLevel: 34,
      giver:
        "Alliance: Archmage Lan'dalock in Dalaran, Alterac Mountains (15.4, 73.9). Horde: Sutara Plainstalker on Skywatcher Plateau, Mulgore.",
      objectives: ["Kill Amnennar the Coldbringer", "Loot The Coldbringer's Eye from the blue orb behind him"],
      turnIn: "The NPC who gave you the quest",
      xp: 8600,
      notes: "The eye isn't in Amnennar's loot. After the kill, click the orb behind him.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Bramble maze",
      kind: "entrance",
      text:
        "Before you zone in, find Myriam Moonsinger on a hill outside for A Host of Evil. Then wind through the bramble maze to the portal. The quilboars and cultists you kill on the way count toward her quest.",
      objectives: [
        { text: "(Alliance) Accept Bring the Light from Archbishop Benedictus in Stormwind", quest: "Bring the Light" },
        { text: "(Horde) Accept Bring the End from Andrew Brownell in the Undercity", quest: "Bring the End" },
        { text: "Accept The Coldbringer's Eye (Lan'dalock in Dalaran, or Sutara Plainstalker in Mulgore)", quest: "The Coldbringer's Eye" },
        { text: "(Horde) Have An Unholy Alliance from Varimathras", quest: "An Unholy Alliance" },
        { text: "Accept A Host of Evil from Myriam Moonsinger", quest: "A Host of Evil" },
        { text: "Kill 8 Razorfen Battleguards, 8 Razorfen Thornweavers and 8 Death's Head Cultists", quest: "A Host of Evil" },
        { text: "(Horde) Kill Ambassador Malcin if he's up and take his head", quest: "An Unholy Alliance" },
      ],
      warnings: [
        "The maze is full of elite quilboars. Stay together and pull one group at a time.",
      ],
    },
    {
      id: "s2",
      title: "Into the Downs",
      kind: "trash",
      text:
        "Follow the thorny tunnels down into the barrow. Undead and quilboar packs line the way, and many of them poison, curse or infect you with diseases.",
      warnings: [
        "Remove poisons, diseases and curses as soon as they land. They pile up fast here.",
      ],
    },
    {
      id: "s3",
      title: "The Caller's Chamber",
      kind: "event",
      text:
        "Along the tunnels you reach the Caller's Chamber, the room with the gong. Clear the packs in the room first. Then ring the gong: each of the first two rings brings a wave of spiders from both sides, and the third calls Tuten'kash.",
      bossIds: ["tuten-kash"],
      objectives: [{ text: "Ring the gong three times to summon Tuten'kash", optional: true }],
      warnings: ["The spider waves come from both sides of the room at once. The tank should be ready to grab both."],
      optional: true,
    },
    {
      id: "s4",
      title: "Belnistrasz's cell",
      kind: "travel",
      text:
        "In the Murder Pens, Belnistrasz is locked in a prison cell. Every player talks to him, accepts Scourge of the Downs and hands it straight back in. Only then does anyone accept Extinguishing the Idol.",
      objectives: [
        { text: "Everyone: accept and turn in Scourge of the Downs", quest: "Scourge of the Downs" },
        { text: "Accept Extinguishing the Idol once the whole group has done that", quest: "Extinguishing the Idol" },
      ],
      warnings: [
        "If anyone accepts Extinguishing the Idol before the whole group has turned in Scourge of the Downs, the late players can't get the escort quest.",
      ],
    },
    {
      id: "s5",
      title: "The Quilboar Idol",
      kind: "event",
      text:
        "Belnistrasz walks to the Quilboar Idol and starts his ritual. Waves of enemies come at him, so keep every one of them off him. The last wave is Plaguemaw the Rotting. When the ritual ends, click Belnistrasz's brazier to finish the quest.",
      bossIds: ["plaguemaw-the-rotting"],
      objectives: [
        { text: "Protect Belnistrasz until his ritual is done", quest: "Extinguishing the Idol" },
        { text: "Turn in at Belnistrasz's brazier", quest: "Extinguishing the Idol" },
      ],
      warnings: ["You can't heal Belnistrasz. If enemies reach him and kill him, the quest fails."],
      optional: true,
    },
    {
      id: "s6",
      title: "The Bone Pile",
      kind: "boss",
      text:
        "Mordresh Fire Eye stands on top of a heap of bones, surrounded by weak skeletons. Let the tank grab them all, then use area attacks on the skeletons and finish Mordresh.",
      bossIds: ["mordresh-fire-eye"],
    },
    {
      id: "s7",
      title: "Foot of the Spiral of Thorns",
      kind: "boss",
      text:
        "Glutton, a bloated abomination, patrols below the Spiral of Thorns. Take him on his own and turn him away from the group.",
      bossIds: ["glutton"],
    },
    {
      id: "s8",
      title: "Up the Spiral of Thorns",
      kind: "trash",
      text:
        "Climb the Spiral of Thorns toward Amnennar, clearing the undead and quilboar packs along the way one at a time.",
    },
    {
      id: "s9",
      title: "Amnennar's tent",
      kind: "boss",
      text:
        "Amnennar the Coldbringer waits by his tent at the end of the spiral. Ragglesnout, a rare quilboar, can spawn in this area with a pack, so kill him first if he's there. After Amnennar dies, loot him and click the blue orb behind him.",
      bossIds: ["ragglesnout", "amnennar-the-coldbringer"],
      objectives: [
        { text: "(Alliance) Kill Amnennar the Coldbringer", quest: "Bring the Light" },
        { text: "(Horde) Loot the Skull of the Coldbringer", quest: "Bring the End" },
        { text: "Loot The Coldbringer's Eye from the blue orb behind Amnennar", quest: "The Coldbringer's Eye" },
      ],
    },
    {
      id: "s10",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk back out through the maze instead of using your Hearthstone, so you can hand in A Host of Evil to Myriam and check for Ambassador Malcin. Then take the rest back to town.",
      objectives: [
        { text: "Turn in A Host of Evil to Myriam Moonsinger outside", quest: "A Host of Evil" },
        { text: "Turn in Bring the Light in Stormwind", quest: "Bring the Light" },
        { text: "Turn in Bring the End in the Undercity", quest: "Bring the End" },
        { text: "Turn in The Coldbringer's Eye to whoever gave it to you", quest: "The Coldbringer's Eye" },
        { text: "Bring Ambassador Malcin's Head to Varimathras", quest: "An Unholy Alliance" },
      ],
    },
  ],

  bosses: [
    {
      id: "tuten-kash",
      name: "Tuten'kash",
      kind: "event",
      location: "The Caller's Chamber (the gong room)",
      trigger: "Ring the gong three times. The first two rings call waves of spiders, and the third calls Tuten'kash.",
      summary: "A boss you summon with the gong. Easy, but his curse and poison stick around.",
      abilities: [
        {
          name: "Web Spray",
          spellId: 12252,
          description: "Roots everyone in front of him for 10 seconds.",
          danger: "medium",
          counter: "The tank faces him away from the group. Everyone else stands behind him.",
        },
        {
          name: "Curse of Tuten'kash",
          spellId: 12255,
          description: "An annoying curse that lasts 15 minutes.",
          danger: "low",
          counter: "Mages and druids remove it, starting with the healer and casters.",
        },
        {
          name: "Virulent Poison",
          description: "A poison on players.",
          danger: "low",
          counter: "Cure it if you can.",
        },
      ],
      adds: "Two waves of spiders before he arrives.",
      strategy: [
        "Clear the room, then ring the gong.",
        "Kill each spider wave, then ring again.",
        "On the third ring, tank Tuten'kash facing away from the group.",
        "Remove the curse and the poison as you go.",
      ],
    },
    {
      id: "plaguemaw-the-rotting",
      name: "Plaguemaw the Rotting",
      kind: "event",
      location: "At the Quilboar Idol, during the Belnistrasz escort",
      trigger: "Arrives as the last wave of Extinguishing the Idol.",
      summary:
        "The last wave of Belnistrasz's ritual. Simple on his own, because the waves before him are the hard part.",
      abilities: [
        {
          name: "Putrid Stench",
          description: "A very strong disease.",
          danger: "high",
          counter: "Cure it as soon as it lands.",
        },
        {
          name: "Withered Touch",
          description: "Drains mana from and damages the players attacking him.",
          danger: "medium",
          counter: "Go into the fight with full mana. Healers keep an eye on the melee.",
        },
      ],
      strategy: [
        "Rest to full between waves whenever you get a break.",
        "The tank grabs each wave quickly and keeps it off Belnistrasz.",
        "When Plaguemaw arrives, tank him, cure the disease and burn him down.",
      ],
      roles: {
        tank: "Pick up adds the moment they spawn and keep them off Belnistrasz and the healer.",
        healer: "Your first job is not to pull adds yourself. Wait until the tank has them.",
        dps: "If you can off-tank or crowd-control (CC), help hold the waves.",
      },
    },
    {
      id: "mordresh-fire-eye",
      name: "Mordresh Fire Eye",
      creatureType: "Undead (skeleton)",
      kind: "boss",
      location: "On top of the Bone Pile, ringed by weak skeletons",
      summary: "A skeleton fire caster with a crowd of weak skeleton guards. Easy once the skeletons are dead.",
      abilities: [
        {
          name: "Fireball",
          spellId: 12466,
          description: "A fire nuke on his target.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Fire Nova",
          spellId: 12470,
          description: "An instant burst of fire damage to everyone in melee range.",
          danger: "medium",
          counter: "Melee step back if they get low. Ranged stay out of range.",
        },
      ],
      adds: "A ring of non-elite skeletons.",
      strategy: [
        "The tank opens with area threat on the skeletons, then locks onto Mordresh.",
        "DPS use area attacks on the skeletons. They have low health.",
        "Healers wait a moment for the tank to get threat before healing.",
        "Interrupt Fireball and finish Mordresh.",
      ],
    },
    {
      id: "glutton",
      name: "Glutton",
      creatureType: "Undead (abomination)",
      kind: "boss",
      location: "Patrols below the Spiral of Thorns",
      summary: "A slow, simple abomination that sickens anyone close to him and enrages near the end.",
      abilities: [
        {
          name: "Disease Cloud",
          spellId: 16345,
          description: "Damages everyone in melee range.",
          danger: "medium",
          counter: "Ranged stay out of it. Melee get healed through it.",
        },
        {
          name: "Enrage",
          description: "At 30% health he hits harder.",
          danger: "medium",
          counter: "Healers, focus the tank. DPS, push him through the last stretch quickly.",
        },
      ],
      strategy: [
        "The tank turns him away from the group.",
        "Melee attack from behind. Ranged stay out of the Disease Cloud.",
        "Expect heavier tank damage after he enrages at 30%.",
      ],
    },
    {
      id: "ragglesnout",
      name: "Ragglesnout",
      creatureType: "Humanoid (quilboar)",
      kind: "rare",
      location: "A rare spawn. It can appear in Amnennar's area, usually with a trash pack.",
      summary: "A quilboar shadow caster who heals himself and takes control of players.",
      abilities: [
        {
          name: "Shadow Word: Pain",
          description: "Shadow damage over time.",
          danger: "low",
        },
        {
          name: "Shadow Bolt",
          spellId: 11659,
          description: "A shadow nuke.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Heal",
          spellId: 12039,
          description: "Heals himself.",
          danger: "medium",
          counter: "Interrupt it every time.",
        },
        {
          name: "Dominate Mind",
          spellId: 7645,
          description: "Takes control of a player for 10 seconds.",
          danger: "high",
          counter: "Crowd-control the controlled player instead of hurting them. Someone else fills in if it's the tank or healer.",
        },
      ],
      strategy: [
        "Clear the pack with him first.",
        "Tank him facing away from the group and set up an interrupt rotation for Heal and Shadow Bolt.",
        "If he takes control of the tank or healer, CC them and have someone else cover until it ends.",
      ],
    },
    {
      id: "amnennar-the-coldbringer",
      name: "Amnennar the Coldbringer",
      creatureType: "Undead",
      kind: "final",
      location: "By his tent at the end of the Spiral of Thorns",
      summary: "A frost caster who knocks the tank back, roots the group and calls in Frost Spectres twice.",
      abilities: [
        {
          name: "Amnennar's Wrath",
          spellId: 13009,
          description: "Frost damage that knocks back his target.",
          danger: "medium",
          counter: "The tank faces him away from the group.",
        },
        {
          name: "Frost Nova",
          spellId: 15531,
          description: "Damages and roots everyone near him. He then steps away from the tank and casts Frostbolts.",
          danger: "medium",
          counter: "Ranged stay out of melee range. Remove the tank's root so they can get back to him.",
        },
        {
          name: "Frostbolt",
          description: "A frost nuke, mostly cast after Frost Nova.",
          danger: "medium",
        },
        {
          name: "Summon Frost Spectres",
          description: "Calls in 3 Frost Spectres. He does this twice during the fight.",
          danger: "high",
          counter: "Ranged kill the spectres right away, then go back to the boss.",
        },
      ],
      adds: "Two waves of 3 Frost Spectres.",
      strategy: [
        "The tank faces him toward his tent, away from the group.",
        "Melee stand behind him. Ranged and the healer stay out of Frost Nova range.",
        "When Frost Spectres appear, kill them before they swamp the tank, then switch back.",
        "Remove the root after Frost Nova so the tank can reach him again.",
      ],
    },
  ],

  dangers: [
    {
      name: "Elite quilboars in the bramble maze",
      where: "Outside, around the entrance",
      threat: "The maze before the portal is full of elite quilboars.",
      counter: "Travel as a full group and pull one group at a time.",
    },
    {
      name: "Withered Spearhide",
      threat: "Diseased Shot gives a 5-minute disease that lowers your stats.",
      counter: "Cure it as soon as it lands.",
    },
    {
      name: "Death's Head Necromancer",
      threat:
        "Shadow Bolts the tank, summons Skeletal Servants, and casts Cripple: attack speed slowed by 100%, movement by 50%, and Strength cut in half.",
      counter: "Kill it first and dispel Cripple right away.",
    },
    {
      name: "Tomb Reaver",
      threat: "Puts Virulent Poison on you and Webs players in place for 10 seconds.",
      counter: "Cure the poison. Blessing of Freedom removes the Web.",
    },
    {
      name: "Freezing Spirit",
      threat:
        "Comes with Skeletal Frostweavers. When it Frost Novas, the whole pack backs off out of melee range and casts at the rooted players.",
      counter: "Kill the Spirit first. Remove the root, or step behind a corner so the casters have to come back to you.",
    },
    {
      name: "Skeletal Summoner",
      threat: "Casts Lightning Bolt and a curse, and summons Shadowcasters to help.",
      counter: "Make it your first kill and remove the curse.",
    },
  ],

  loot: [
    { itemId: 10777, name: "Arachnid Gloves", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "tuten-kash" } },
    { itemId: 10775, name: "Carapace of Tuten'kash", slot: "Chest", type: "Plate", source: { kind: "boss", bossId: "tuten-kash" } },
    { itemId: 10776, name: "Silky Spider Cape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "tuten-kash" } },
    { itemId: 274380, name: "Decaying Flesh Bands", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "plaguemaw-the-rotting" } },
    { itemId: 10766, name: "Plaguerot Sprig", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "plaguemaw-the-rotting" } },
    { itemId: 10760, name: "Swine Fists", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "plaguemaw-the-rotting" } },
    { itemId: 10771, name: "Deathmage Sash", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "mordresh-fire-eye" } },
    { itemId: 10769, name: "Glowing Eye of Mordresh", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "mordresh-fire-eye" } },
    { itemId: 10770, name: "Mordresh's Lifeless Skull", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "mordresh-fire-eye" } },
    { itemId: 10768, name: "Boar Champion's Belt", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "ragglesnout" } },
    { itemId: 10767, name: "Savage Boar's Guard", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "ragglesnout" } },
    { itemId: 10758, name: "X'caliboar", slot: "Two-Hand", type: "Sword", source: { kind: "boss", bossId: "ragglesnout" } },
    { itemId: 274385, name: "Abomination Chain", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "glutton" } },
    { itemId: 10774, name: "Fleshhide Shoulders", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "glutton" } },
    { itemId: 10772, name: "Glutton's Cleaver", slot: "One-Hand", type: "Axe", source: { kind: "boss", bossId: "glutton" } },
    { itemId: 10765, name: "Bonefingers", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    { itemId: 274381, name: "Coldbringer Spine", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    { itemId: 10761, name: "Coldrage Dagger", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    { itemId: 10764, name: "Deathchill Armor", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    { itemId: 10763, name: "Icemetal Barbute", slot: "Head", type: "Plate", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    { itemId: 10762, name: "Robes of the Lich", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "amnennar-the-coldbringer" } },
    {
      itemId: 10420,
      name: "Skull of the Coldbringer",
      slot: "Quest",
      type: "Quest Item",
      source: { kind: "boss", bossId: "amnennar-the-coldbringer" },
      note: "For the Horde quest Bring the End.",
    },
    { itemId: 10574, name: "Corpseshroud", slot: "Head", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10581, name: "Death's Head Vestment", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10571, name: "Ebony Boneclub", slot: "One-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10572, name: "Freezing Shard", slot: "Ranged", type: "Wand", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10570, name: "Manslayer", slot: "Two-Hand", type: "Axe", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10567, name: "Quillshooter", slot: "Ranged", type: "Bow", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10583, name: "Quillward Harness", slot: "Chest", type: "Leather", source: { kind: "trash", label: "Zone drop" } },
    { itemId: 10578, name: "Thoughtcast Boots", slot: "Feet", type: "Cloth", source: { kind: "trash", label: "Zone drop" } },
  ],

  tips: [
    {
      role: "all",
      text: "Bring every cleanse you can. Poisons, diseases and curses are everywhere here, so paladins, priests, druids, mages and shamans all earn their spot.",
    },
    {
      role: "all",
      text: "In the gong room, deal with the pack on the left before the one on the right. In Classic, pulling the right side alone often dragged in more enemies.",
      fromClassic: true,
    },
    {
      role: "tank",
      text: "During the escort, grab each wave the moment it spawns. Belnistrasz can't be healed, so every hit on him counts.",
    },
    {
      role: "healer",
      text: "During the escort, wait until the tank has each wave before you heal, or the adds will come for you.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Razorfen Downs guide", url: "https://www.warcrafttavern.com/forever/guides/razorfen-downs/" },
    { label: "Warcraft Tavern: Razorfen Downs quests", url: "https://www.warcrafttavern.com/forever/guides/razorfen-downs-quests/" },
    { label: "Method: Razorfen Downs guide", url: "https://www.method.gg/wow-forever/dungeons/razorfen-downs" },
    { label: "Warcraft Tavern: Razorfen Kraul quests (Small Scroll)", url: "https://www.warcrafttavern.com/forever/guides/razorfen-kraul-quests/" },
    {
      label: "Gfinity: All Razorfen Downs quests (The Coldbringer's Eye)",
      url: "https://www.gfinityesports.com/article/world-of-warcraft-forever-all-razorfen-downs-quests-requirements-rewards",
    },
    { label: "Warcraft Wiki: Razorfen Downs (Classic) layout", url: "https://warcraft.wiki.gg/wiki/Razorfen_Downs_(Classic)" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
