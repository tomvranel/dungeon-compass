import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "dire-maul-east",
  name: "Dire Maul: East",
  abbr: "DM East",
  isNew: false,
  classicSources: true,
  complex: { slug: "dire-maul", name: "Dire Maul", wing: "East (Warpwood Quarter)" },
  levels: { min: 54, max: 60 },
  zone: "Feralas",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Overgrown elven ruins full of satyrs, corrupted treants and lashers",
  estMinutes: [45, 70],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The Warpwood Quarter, the eastern wing of the ruined elven city of Dire Maul, now overrun by satyrs and twisted treants. It's the wing you do first, because the imp Pusillin carries the Crescent Key that opens the other two wings.",
  atAGlance: [
    "No key needed to get in. Pusillin, a tiny imp right by the entrance, runs away when you talk to him. Follow him and talk again at every stop until he finally fights you.",
    "Pusillin drops the Crescent Key for Dire Maul West and North. One key holder can let the group in, but everyone should loot their own eventually.",
    "Lethtendris and Hydrospawn are side bosses. Mages want Hydrospawn for Arcane Refreshment, which teaches the top rank of Conjure Water.",
    "Zevrim Thornhoof teleports players onto his altar to sacrifice them. Heal that person hard. After he dies, talk to Old Ironbark to open the way to the last boss.",
    "Kill every Warpwood Crusher on the ramp down to Alzzin the Wildshaper, or they join the boss fight.",
  ],
  legacy: {
    challenge: "Master Spelunker",
    requirement: "Kill Alzzin the Wildshaper. Each Dire Maul wing counts as its own entry.",
  },
  tags: ["multi-wing", "key", "event", "shortcut", "jump", "optional-bosses", "dangerous-approach"],

  gettingThere: {
    entrance: {
      zone: "Feralas",
      subzone: "Dire Maul, east side of the central courtyard",
      coords: [59, 45],
      description:
        "The coordinates are the main gate of the Dire Maul ruins in the middle of Feralas. Walk through it and up Eldreth Row, the long hall on the south side, into the central courtyard. The East portal is on the courtyard's east side. A hallway off the east side of Eldreth Row leads to the same place.",
    },
    flightPaths: {
      alliance: "Thalanaar (eastern edge of Feralas), or Feathermoon Stronghold off the west coast",
      horde: "Camp Mojache, Feralas",
    },
    routes: [
      {
        faction: "horde",
        from: "Camp Mojache",
        steps: [
          "Pick up Lethtendris's Web from Talo Thornhoof in Camp Mojache.",
          "Visit Azj'Tordin at Lariss Pavilion, just north-east of town, for Pusillin and the Elder Azj'Tordin.",
          "Head north-west to the Dire Maul ruins and go through the main gate (59, 45).",
          "Walk up Eldreth Row to the courtyard and take the portal on the east side.",
        ],
      },
      {
        faction: "alliance",
        from: "Thalanaar",
        steps: [
          "Fly to Thalanaar on the eastern border of Feralas.",
          "Ride west to the Dire Maul ruins in the middle of the zone and go through the main gate (59, 45).",
          "Walk up Eldreth Row to the courtyard and take the portal on the east side.",
          "Optional: Azj'Tordin's quest starts at Lariss Pavilion, just north-east of Camp Mojache. Camp Mojache is a Horde town, so keep clear of it.",
        ],
      },
      {
        faction: "alliance",
        from: "Feathermoon Stronghold",
        steps: [
          "Pick up Lethtendris's Web from Latronicus Moonspear at Feathermoon Stronghold.",
          "Take the boat to the dock on The Forgotten Coast, Feralas's western shore.",
          "Travel east across the zone to the Dire Maul ruins (59, 45). It's a long way, so fly to Thalanaar instead if you have that flight path.",
        ],
      },
    ],
    warnings: [
      "Level 52-54 elite ogres guard the ruins outside the dungeons. Stick to the main path through the gate and Eldreth Row.",
      "The Maul, the arena in the middle of the courtyard, is a PvP area. Stay out unless you want a fight.",
    ],
  },

  requirements: [
    {
      kind: "key",
      name: "Crescent Key",
      itemId: 18249,
      mandatory: false,
      unlocks:
        "The back door at Lariss Pavilion, which leads into the far end of this wing. It also opens the doors to Dire Maul West and North.",
      howToGet: "Drops from Pusillin in this wing. Loot one for yourself even if someone else already has one.",
    },
  ],

  mechanics: [
    {
      kind: "event",
      title: "The Pusillin chase",
      description:
        "Pusillin is a small imp standing near the entrance. Talk to him and he runs off. Follow him and talk again each time he stops. At the end he runs up a ramp onto a platform near the back door and fights you there, together with four Wildspawn Imps.",
      stepId: "s2",
    },
    {
      kind: "unlock",
      title: "Old Ironbark and the Conservatory Door",
      description:
        "The way to Alzzin the Wildshaper is shut until Zevrim Thornhoof is dead. Then talk to Old Ironbark, a friendly treant, and he smashes the Conservatory Door open for you.",
      stepId: "s7",
    },
    {
      kind: "summon",
      title: "Isalien (Tier 0.5 quest)",
      description:
        "Players on the Tier 0.5 (Dungeon Set 2) quest chain summon Isalien with a Brazier of Beckoning in the area where Alzzin dies. Druids and Warlocks need her for the left piece of Lord Valthalak's Amulet, Rogues and Warriors for the right piece.",
      stepId: "s10",
      optional: true,
    },
    {
      kind: "item",
      title: "Dusty Tomes",
      description:
        "Red books called A Dusty Tome sometimes lie on the floor anywhere in Dire Maul, and enemies can drop them too. Usually they hold Pocket Lint, but some contain a class book. Each class book starts a quest at the Athenaeum (reached through Dire Maul West or North) that rewards a class trinket. Nostro's Compendium of Dragon Slaying leads to an epic weapon instead. The books can be traded and sold.",
      optional: true,
    },
    {
      kind: "environment",
      title: "Pods, herbs and ore",
      description:
        "Curled-up Warpwood Pods on the ground can hold a Runn Tum Tuber or a Thornling Seed. Dreamfoil, Ghost Mushroom and Gromsblood grow around the wing. Two or three Rich Thorium Veins always sit in the tunnel behind Alzzin, and they can contain Arcane Crystals.",
      optional: true,
    },
  ],

  quests: [
    {
      id: 7488,
      name: "Lethtendris's Web",
      faction: "alliance",
      minLevel: 54,
      giver: "Latronicus Moonspear, Feathermoon Stronghold, Feralas",
      giverNpcId: 7877,
      shareable: true,
      prerequisite:
        "Optional breadcrumb: 'Feathermoon Stronghold' from Courier Hammerfall in Ironforge (1,500 XP) sends you here.",
      objectives: ["Loot Lethtendris's Web from Lethtendris"],
      turnIn: "Latronicus Moonspear",
      notes: "Feathermoon sits on an island. Take the boat from the dock on The Forgotten Coast, Feralas's western shore.",
    },
    {
      id: 7489,
      name: "Lethtendris's Web",
      faction: "horde",
      minLevel: 54,
      giver: "Talo Thornhoof, Camp Mojache, Feralas",
      giverNpcId: 7776,
      shareable: true,
      prerequisite: "Optional breadcrumb: 'Camp Mojache' from Warcaller Gorlach in Orgrimmar (1,500 XP) sends you here.",
      objectives: ["Loot Lethtendris's Web from Lethtendris"],
      turnIn: "Talo Thornhoof",
    },
    {
      id: 7441,
      name: "Pusillin and the Elder Azj'Tordin",
      faction: "both",
      minLevel: 54,
      giver: "Azj'Tordin, Lariss Pavilion, Feralas (just north-east of Camp Mojache)",
      giverNpcId: 14355,
      shareable: true,
      objectives: ["Chase down Pusillin and loot the Book of Incantations"],
      turnIn: "Azj'Tordin at Lariss Pavilion",
      notes:
        "Pusillin's platform is close to the back door, which opens right next to Azj'Tordin. You can hand in mid-run and come back in through that door, since Pusillin has just given you the Crescent Key it needs.",
    },
    {
      id: 5526,
      name: "Shards of the Felvine",
      faction: "both",
      minLevel: 56,
      giver: "Rabine Saturna, Nighthaven, Moonglade",
      giverNpcId: 11801,
      shareable: false,
      prerequisite:
        "Finish 'A Reliquary of Purity' for Rabine first: loot the Dusty Reliquary inside a building at Southwind Village in eastern Silithus and bring it back to her.",
      objectives: [
        "Kill Alzzin the Wildshaper so the Felvine drops its shards",
        "Loot a Felvine Shard and seal it with the Reliquary of Purity",
      ],
      turnIn: "Rabine Saturna",
      notes: "The Felvine grows right behind Alzzin. The shards are small and red.",
    },
    {
      id: 7463,
      name: "Arcane Refreshment",
      faction: "both",
      minLevel: 60,
      giver: "Lorekeeper Lydros in the Athenaeum (the library reached through Dire Maul West or North)",
      giverNpcId: 14368,
      shareable: false,
      prerequisite: "Mage only. You need access to the Athenaeum, which comes from finishing 'Elven Legends' (see Dire Maul West).",
      objectives: ["Loot a Hydrospawn Essence from Hydrospawn"],
      turnIn: "Lorekeeper Lydros",
      notes: "Teaches Conjure Water (Rank 7), the highest rank there is.",
    },
    {
      name: "The Left Piece of Lord Valthalak's Amulet",
      faction: "both",
      giver: "Bodley, a ghost by the entrance to Upper Blackrock Spire in Blackrock Mountain (Burning Steppes 32.3, 25.8). You need the Extra-Dimensional Ghost Revealer to see him.",
      giverNpcId: 16033,
      prerequisite:
        "Part of the Tier 0.5 (Dungeon Set 2) chain, after 'Components of Importance'. Druids and Warlocks summon Isalien for this piece. The chain needs level 58 and Honored with the Argent Dawn.",
      objectives: [
        "Summon Isalien with the Brazier of Beckoning where Alzzin died",
        "Kill her and loot the Left Piece of Lord Valthalak's Amulet",
      ],
      turnIn: "Bodley, outside Upper Blackrock Spire",
    },
    {
      name: "The Right Piece of Lord Valthalak's Amulet",
      faction: "both",
      giver: "Bodley, a ghost by the entrance to Upper Blackrock Spire in Blackrock Mountain (Burning Steppes 32.3, 25.8). You need the Extra-Dimensional Ghost Revealer to see him.",
      giverNpcId: 16033,
      prerequisite:
        "Part of the Tier 0.5 (Dungeon Set 2) chain, after 'More Components of Importance'. Rogues and Warriors summon Isalien for this piece.",
      objectives: [
        "Summon Isalien with the Brazier of Beckoning where Alzzin died",
        "Kill her and loot the Right Piece of Lord Valthalak's Amulet",
      ],
      turnIn: "Bodley, outside Upper Blackrock Spire",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Warpwood Quarter entrance",
      kind: "entrance",
      text:
        "Come in through the east portal of the Dire Maul courtyard. All the quests here are picked up outside, so grab them first: Lethtendris's Web, Azj'Tordin's quest at Lariss Pavilion, Shards of the Felvine in Moonglade, and Arcane Refreshment if you're a Mage with Athenaeum access.",
      objectives: [
        { text: "Alliance: accept Lethtendris's Web from Latronicus Moonspear", quest: "Lethtendris's Web" },
        { text: "Horde: accept Lethtendris's Web from Talo Thornhoof", quest: "Lethtendris's Web" },
        { text: "Accept Pusillin and the Elder Azj'Tordin", quest: "Pusillin and the Elder Azj'Tordin" },
        { text: "Accept Shards of the Felvine (Moonglade)", quest: "Shards of the Felvine", optional: true },
        { text: "Mages: accept Arcane Refreshment from Lorekeeper Lydros", quest: "Arcane Refreshment", optional: true },
        { text: "Tier 0.5: Druids and Warlocks bring the left-piece summon", quest: "The Left Piece of Lord Valthalak's Amulet", optional: true },
        { text: "Tier 0.5: Rogues and Warriors bring the right-piece summon", quest: "The Right Piece of Lord Valthalak's Amulet", optional: true },
      ],
      shortcuts: [
        {
          kind: "jump",
          text:
            "Solo farmers jump from the entrance straight down to the bottom level of the quarter to skip the tough trash up top. Only jump if nothing is standing where you'll land and you're at full health. Groups that still need the Crescent Key should do the Pusillin chase first.",
        },
      ],
    },
    {
      id: "s2",
      title: "Pusillin's chase",
      kind: "event",
      text:
        "Turn left from the entrance and talk to Pusillin, a tiny imp. He runs off. Follow him counterclockwise around the quarter and talk to him again every time he stops. Kill whatever gets in the way, but keep an eye on him.",
      objectives: [{ text: "Talk to Pusillin and follow him until he fights" }],
      warnings: ["He's very small and easy to lose in a fight. Put a raid marker on him before you start."],
    },
    {
      id: "s3",
      title: "Pusillin's platform",
      kind: "boss",
      text:
        "His last run takes him down The Hidden Reach hallway. Skip the side room on the right for now. He climbs a ramp onto a small platform and turns to fight with four Wildspawn Imps. Afterwards, everyone loots the Crescent Key and the Book of Incantations.",
      bossIds: ["pusillin"],
      objectives: [
        { text: "Loot the Crescent Key" },
        { text: "Loot the Book of Incantations", quest: "Pusillin and the Elder Azj'Tordin" },
      ],
      shortcuts: [
        {
          kind: "door",
          text:
            "The back door is close to this platform and opens right next to Azj'Tordin at Lariss Pavilion. Hand in the book now and come back in with your new key.",
        },
      ],
    },
    {
      id: "s4",
      title: "Lethtendris",
      kind: "boss",
      text:
        "Go back to the side room you skipped. Keep to the left wall and take the ramp up to Lethtendris, a blood elf warlock with her imp Pimgib. Skip her if nobody needs her web or her loot.",
      bossIds: ["lethtendris"],
      optional: true,
      objectives: [
        { text: "Loot Lethtendris's Web", quest: "Lethtendris's Web" },
      ],
    },
    {
      id: "s5",
      title: "Hydrospawn's pool",
      kind: "boss",
      text:
        "From the bottom of Lethtendris's ramp, follow the curved hallway down to a pool with a fountain. Hydrospawn, a water elemental, patrols it. Clear the adds around the pool first, then pull him.",
      bossIds: ["hydrospawn"],
      objectives: [{ text: "Mages: loot the Hydrospawn Essence", quest: "Arcane Refreshment", optional: true }],
    },
    {
      id: "s6",
      title: "Zevrim's altar",
      kind: "boss",
      text:
        "Follow the right-hand wall around the pool and leave through the doorway on the far (north) side. Climb up to the platform where Zevrim Thornhoof stands at his altar with his satyrs. Clear the satyrs, then pull him.",
      bossIds: ["zevrim-thornhoof"],
      shortcuts: [
        {
          kind: "jump",
          text: "After the kill, jump off the south-west corner of his platform to drop back down near the pool instead of walking around.",
          toStep: "s7",
          fromClassic: true,
        },
      ],
      warnings: ["Wildspawn satyrs guard the way up. Pull them in small groups."],
    },
    {
      id: "s7",
      title: "Old Ironbark",
      kind: "travel",
      text:
        "From the pool, take the south-west door into the Conservatory, a big garden room, and find Old Ironbark, a friendly treant. With Zevrim dead, talk to him and he breaks down the Conservatory Door at the room's far end.",
      objectives: [{ text: "Talk to Old Ironbark to open the Conservatory Door" }],
    },
    {
      id: "s8",
      title: "The ramp to the Shrine",
      kind: "trash",
      text:
        "Go through the broken door. Kill every Warpwood Crusher on the ramp down, then clear the lashers in the open area below. Lashers come in big groups, so let your AoE (area damage) classes handle them.",
      warnings: [
        "Any Warpwood Crusher left alive on the ramp joins the fight when you pull Alzzin.",
        "The lasher groups are big. Don't pull more than your group can AoE down at once.",
      ],
    },
    {
      id: "s9",
      title: "Alzzin the Wildshaper",
      kind: "boss",
      text:
        "Alzzin waits at the bottom of the ramp, in the Shrine of Eldretharr. Make sure the ramp is clear, then pull him. Afterwards, the Felvine behind him drops its shards. Miners: two or three Rich Thorium Veins sit in the tunnel behind him.",
      bossIds: ["alzzin-the-wildshaper"],
      objectives: [
        { text: "Kill Alzzin the Wildshaper" },
        { text: "Loot a Felvine Shard and seal it in the Reliquary of Purity", quest: "Shards of the Felvine" },
        { text: "Mine the Rich Thorium Veins in the tunnel behind him", optional: true },
      ],
    },
    {
      id: "s10",
      title: "Isalien (summon)",
      kind: "event",
      text:
        "Only if someone is on the Tier 0.5 amulet quests. Rest up, then use the Brazier of Beckoning where Alzzin died to summon Isalien.",
      bossIds: ["isalien"],
      optional: true,
      objectives: [
        { text: "Druids and Warlocks: loot the Left Piece of Lord Valthalak's Amulet", quest: "The Left Piece of Lord Valthalak's Amulet" },
        { text: "Rogues and Warriors: loot the Right Piece of Lord Valthalak's Amulet", quest: "The Right Piece of Lord Valthalak's Amulet" },
      ],
    },
    {
      id: "s11",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Leave the wing and hand everything in. Lethtendris's Web goes back to Feathermoon or Camp Mojache, the book to Azj'Tordin at Lariss Pavilion (if you didn't already), the shard to Moonglade, and the essence to Lorekeeper Lydros in the Athenaeum.",
      objectives: [
        { text: "Alliance: turn in Lethtendris's Web to Latronicus Moonspear", quest: "Lethtendris's Web" },
        { text: "Horde: turn in Lethtendris's Web to Talo Thornhoof", quest: "Lethtendris's Web" },
        { text: "Turn in the Book of Incantations to Azj'Tordin", quest: "Pusillin and the Elder Azj'Tordin" },
        { text: "Turn in the sealed shard to Rabine Saturna", quest: "Shards of the Felvine" },
        { text: "Turn in the Hydrospawn Essence to Lorekeeper Lydros", quest: "Arcane Refreshment" },
        { text: "Bring the left amulet piece to Bodley", quest: "The Left Piece of Lord Valthalak's Amulet" },
        { text: "Bring the right amulet piece to Bodley", quest: "The Right Piece of Lord Valthalak's Amulet" },
      ],
    },
  ],

  bosses: [
    {
      id: "pusillin",
      name: "Pusillin",
      level: "56-57 Elite",
      creatureType: "Demon (imp)",
      kind: "boss",
      location: "Starts beside the entrance, then fights on a small platform up a ramp near the back door",
      summary: "A cheeky imp who leads you on a chase, then fights with four Wildspawn Imps. He carries the Crescent Key.",
      abilities: [
        {
          name: "Fireball",
          spellId: 15228,
          description: "A hard-hitting fire bolt.",
          danger: "medium",
          counter: "Interrupt it.",
        },
        {
          name: "Blast Wave",
          spellId: 22424,
          description: "A burst of fire around him.",
          danger: "medium",
          counter: "Interrupt or stop it when you can. Melee, expect to take some fire damage.",
        },
        {
          name: "Spirit of Runn Tum",
          spellId: 22735,
          description: "While this buff is on him, spells cast at him have a 50% chance to bounce back at the caster.",
          danger: "medium",
          counter: "Casters, hold your big spells while it's up and hit the imps instead.",
        },
      ],
      adds: "Four Wildspawn Imps join as soon as the fight starts.",
      strategy: [
        "Talk to him at every stop until he turns hostile on his platform.",
        "The tank grabs Pusillin and as many imps as possible right away.",
        "DPS kill the four imps first, then Pusillin.",
        "Interrupt Fireball and Blast Wave, and watch for Spirit of Runn Tum before casting.",
      ],
      roles: {
        healer: "The first seconds are messy while imps hit random people. Put out heal-over-time spells early.",
        dps: "Warlocks can enslave one of the imps to fight for you.",
      },
    },
    {
      id: "lethtendris",
      name: "Lethtendris",
      creatureType: "Humanoid (blood elf)",
      kind: "optional",
      location: "Up the ramp from the side room near The Hidden Reach",
      summary: "A blood elf warlock with her imp Pimgib. Her spells can all be interrupted, so a group with interrupts finds her easy.",
      abilities: [
        {
          name: "Void Bolt",
          spellId: 22709,
          description: "Her most dangerous shadow nuke.",
          danger: "high",
          counter: "Interrupt this first, every time.",
        },
        {
          name: "Shadow Bolt Volley",
          spellId: 17228,
          description: "Shadow damage to the whole group.",
          danger: "medium",
          counter: "Interrupt it if Void Bolt is already handled.",
        },
        {
          name: "Immolate",
          spellId: 12742,
          description: "A fire damage-over-time effect.",
          danger: "low",
          counter: "Dispel it.",
        },
        {
          name: "Curse of Tongues",
          spellId: 13338,
          description: "Slows the target's spell casting.",
          danger: "low",
          counter: "Mages and Druids remove it.",
        },
        {
          name: "Curse of Thorns",
          spellId: 16247,
          description: "Damages the target when they attack.",
          danger: "low",
          counter: "Mages and Druids remove it.",
        },
      ],
      adds: "Pimgib, her imp. He doesn't live long once you focus him.",
      strategy: [
        "Kill Pimgib first, then Lethtendris.",
        "Interrupt in this order: Void Bolt, Shadow Bolt Volley, Immolate.",
        "Dispel Immolate and remove both curses.",
      ],
      roles: {
        tank: "Taunt Pimgib if he goes for the healer or DPS.",
      },
    },
    {
      id: "hydrospawn",
      name: "Hydrospawn",
      creatureType: "Elemental (water)",
      kind: "boss",
      location: "Patrols the pool and fountain on the level below Lethtendris",
      summary: "A water elemental that keeps calling Hydrolings, small adds that hit far harder than they look.",
      abilities: [
        {
          name: "Hydrolings",
          description: "He summons Hydroling adds during the fight. They deal a lot of damage while they're alive.",
          danger: "medium",
          counter: "Decide before the pull: kill them as they appear (good AoE groups) or burn Hydrospawn first (strong single-target groups).",
        },
      ],
      strategy: [
        "Clear the adds around the pool before you pull him.",
        "Agree on the Hydroling plan before the pull and stick to it.",
        "Healers spread heals around the group while Hydrolings are up.",
      ],
      roles: {
        dps: "Mages on Arcane Refreshment: make sure you loot the Hydrospawn Essence.",
      },
    },
    {
      id: "zevrim-thornhoof",
      name: "Zevrim Thornhoof",
      creatureType: "Demon (satyr)",
      kind: "boss",
      location: "At his sacrificial altar on the raised platform north of the pool",
      summary: "A satyr who teleports party members onto his altar to sacrifice them. The fight is about keeping that person alive.",
      abilities: [
        {
          name: "Sacrifice",
          description: "Teleports a player onto his altar, where they take heavy damage. They can die fast without help.",
          danger: "high",
          counter: "Heal them hard. Paladins can Divine Shield and Mages can Ice Block to get out of it.",
        },
        {
          name: "Intense Pain",
          spellId: 22478,
          description: "A painful debuff on several players near him.",
          danger: "medium",
          counter: "Ranged stand at max range. Dispel it when you can.",
        },
      ],
      strategy: [
        "Clear his satyrs before you pull him.",
        "The tank holds him while ranged stand far back, out of Intense Pain range.",
        "Heal whoever lands on the altar right away.",
        "Dispel Intense Pain if you can.",
      ],
      roles: {
        dps: "Warlocks can enslave a Wildspawn Hellcaller or Wildspawn Shadowstalker. They're much stronger than your normal demon.",
      },
    },
    {
      id: "alzzin-the-wildshaper",
      name: "Alzzin the Wildshaper",
      creatureType: "Demon (satyr)",
      kind: "final",
      location: "In the Shrine of Eldretharr, past the door Old Ironbark breaks",
      summary: "A shapeshifter who switches between satyr, dire wolf and treant forms and forgets who he was fighting every time he does.",
      abilities: [
        {
          name: "Form change",
          description: "He shifts between satyr, dire wolf and treant forms. Each change wipes his threat.",
          danger: "high",
          counter: "Tank: taunt and build threat again. DPS: pause for a moment after every change.",
        },
        {
          name: "Dire wolf form",
          description: "His wolf form hits the tank hardest.",
          danger: "medium",
          counter: "Healers keep the tank topped up while he's a wolf.",
        },
        {
          name: "Treant form",
          description: "Very tough armor.",
          danger: "low",
          counter: "Stack Sunder Armor (Warriors) or Expose Armor (Rogues).",
        },
        {
          name: "Adds at 35%",
          description: "Extra enemies join when he drops to 35% health.",
          danger: "medium",
          counter: "AoE them down, then finish Alzzin.",
        },
      ],
      strategy: [
        "Kill every Warpwood Crusher on the ramp before you pull.",
        "The tank re-taunts after each form change while DPS hold back a second.",
        "At 35%, AoE the adds, then go back to Alzzin.",
        "Keep Sunder Armor or Expose Armor on him, especially in treant form.",
      ],
      roles: {
        tank: "Expect to lose him at every form change. Have your taunt ready.",
        healer: "His wolf form is when the tank takes the most damage.",
      },
    },
    {
      id: "isalien",
      name: "Isalien",
      kind: "event",
      location: "Summoned where Alzzin dies",
      summary: "A Tier 0.5 quest boss. It's a simple fight: she calls a hippogryph pet and heals herself.",
      trigger: "Summoned with a Brazier of Beckoning by a player on the Tier 0.5 amulet quests.",
      abilities: [
        {
          name: "Hippogryph pet",
          description: "She calls a hippogryph to fight with her.",
          danger: "medium",
          counter: "The tank picks it up and DPS kill it first.",
        },
        {
          name: "Healing spells",
          description: "She casts healing spells during the fight.",
          danger: "medium",
          counter: "Interrupt her heals.",
        },
      ],
      strategy: [
        "Clear the area and rest before you summon her.",
        "When the hippogryph shows up, the tank grabs it and DPS kill it.",
        "Interrupt her heals and finish her off.",
      ],
    },
  ],

  dangers: [
    {
      name: "Warpwood Crusher",
      where: "The ramp down to Alzzin",
      threat: "Big treants. Any that are still alive join the Alzzin fight.",
      counter: "Kill every one on the ramp before you pull the boss.",
    },
    {
      name: "Lasher packs",
      where: "The open area below the ramp",
      threat: "Lashers come in large groups.",
      counter: "The tank gathers them and AoE classes burn them down. Pull one group at a time.",
    },
  ],

  loot: [
    { itemId: 18320, name: "Demondash Spaulders", slot: "Shoulder", type: "Mail", source: { kind: "boss", bossId: "pusillin" } },
    { itemId: 18304, name: "Greenroot Mail", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "pusillin" } },
    { itemId: 18303, name: "Nimble Buckler", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "pusillin" } },
    { itemId: 18316, name: "Obsidian Bauble", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "pusillin" } },
    { itemId: 18267, name: "Recipe: Runn Tum Tuber Surprise", slot: "Recipe", type: "Cooking", source: { kind: "boss", bossId: "pusillin" } },
    { itemId: 18302, name: "Band of Vigor", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "lethtendris" } },
    { itemId: 18325, name: "Felhide Cap", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "lethtendris" } },
    { itemId: 18301, name: "Lethtendris's Wand", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "lethtendris" } },
    { itemId: 18311, name: "Quel'dorai Channeling Rod", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "lethtendris" } },
    {
      itemId: 18354,
      name: "Pimgib's Collar",
      slot: "Trinket",
      type: "Trinket",
      source: { kind: "boss", bossId: "lethtendris" },
      note: "Drops from her imp, Pimgib.",
    },
    { itemId: 18305, name: "Breakwater Legguards", slot: "Legs", type: "Plate", source: { kind: "boss", bossId: "hydrospawn" } },
    { itemId: 18307, name: "Riptide Shoes", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "hydrospawn" } },
    { itemId: 18317, name: "Tempest Talisman", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "hydrospawn" } },
    { itemId: 18322, name: "Waterspout Boots", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "hydrospawn" } },
    { itemId: 18324, name: "Waveslicer", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "hydrospawn" } },
    { itemId: 18308, name: "Clever Hat", slot: "Head", type: "Leather", source: { kind: "boss", bossId: "zevrim-thornhoof" } },
    { itemId: 18319, name: "Fervent Helm", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "zevrim-thornhoof" } },
    { itemId: 18306, name: "Gloves of Shadowy Mist", slot: "Hands", type: "Cloth", source: { kind: "boss", bossId: "zevrim-thornhoof" } },
    { itemId: 18313, name: "Helm of Awareness", slot: "Head", type: "Plate", source: { kind: "boss", bossId: "zevrim-thornhoof" } },
    { itemId: 18323, name: "Satyr's Bow", slot: "Ranged", type: "Bow", source: { kind: "boss", bossId: "zevrim-thornhoof" } },
    { itemId: 18321, name: "Energetic Rod", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18312, name: "Energized Chestplate", slot: "Chest", type: "Plate", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18310, name: "Fiendish Machete", slot: "One-Hand", type: "Sword", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18309, name: "Gloves of Restoration", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18318, name: "Merciful Greaves", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18326, name: "Razor Gauntlets", slot: "Hands", type: "Plate", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18314, name: "Ring of Demonic Guile", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18315, name: "Ring of Demonic Potency", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18328, name: "Shadewood Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 18327, name: "Whipvine Cord", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "alzzin-the-wildshaper" } },
    { itemId: 22472, name: "Boots of Ferocity", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 22315, name: "Hammer of Revitalization", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 22314, name: "Huntsman's Harpoon", slot: "Two-Hand", type: "Polearm", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 22304, name: "Ironweave Gloves", slot: "Hands", type: "Cloth", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 22401, name: "Libram of Hope", slot: "Relic", type: "Libram", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 22345, name: "Totem of Tides", slot: "Relic", type: "Totem", source: { kind: "boss", bossId: "isalien" } },
    { itemId: 18295, name: "Phasing Boots", slot: "Feet", type: "Cloth", source: { kind: "trash", label: "Phase Lasher" } },
    { itemId: 252891, name: "Pattern: Living Crown", slot: "Recipe", type: "Leatherworking", source: { kind: "trash", label: "Warpwood Treant" }, note: "The sources only say Dire Maul. Listed here because of the mob's Warpwood name." },
    {
      itemId: 18289,
      name: "Barbed Thorn Necklace",
      slot: "Neck",
      type: "Amulet",
      source: { kind: "trash", label: "Zone drop" },
      note: "Listed as a Dire Maul zone drop. In original Classic it came from treants and ancients in this wing.",
    },
    {
      itemId: 18296,
      name: "Marksman Bands",
      slot: "Wrist",
      type: "Mail",
      source: { kind: "trash", label: "Zone drop" },
      note: "Listed as a Dire Maul zone drop. In original Classic it came from satyrs in this wing.",
    },
    {
      itemId: 18298,
      name: "Unbridled Leggings",
      slot: "Legs",
      type: "Leather",
      source: { kind: "trash", label: "Zone drop" },
      note: "Listed as a Dire Maul zone drop. In original Classic it came from satyrs in this wing.",
    },
    { itemId: 282712, name: "Libram of Binding", slot: "", type: "Book", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing. Turn in at the Athenaeum for an Arcanum." },
    { itemId: 18333, name: "Libram of Focus", slot: "", type: "Book", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing. Turn in at the Athenaeum for an Arcanum." },
    { itemId: 18334, name: "Libram of Protection", slot: "", type: "Book", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing. Turn in at the Athenaeum for an Arcanum." },
    { itemId: 18332, name: "Libram of Rapidity", slot: "", type: "Book", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing. Turn in at the Athenaeum for an Arcanum." },
    { itemId: 15988, name: "Resplendent Orb", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing." },
    { itemId: 14326, name: "Resplendent Robes", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing." },
    { itemId: 14811, name: "Warstrike Chestguard", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Zone drop" }, note: "Any Dire Maul wing." },
  ],

  tips: [
    { role: "all", text: "Mark Pusillin with a raid marker before you talk to him. He's tiny and easy to lose during the chase." },
    {
      role: "dps",
      text: "Warlocks: enslave a Wildspawn Imp during Pusillin, or a Wildspawn Hellcaller or Shadowstalker near Zevrim. They hit much harder than your own demons.",
    },
    { role: "healer", text: "On Zevrim, watch for the player who gets teleported onto the altar. They need big heals right away." },
    { role: "tank", text: "Alzzin wipes his threat at every form change. Keep your taunt ready and build threat again each time." },
    {
      role: "all",
      text: "Gatherers: Dreamfoil, Ghost Mushroom and Gromsblood grow here, and the veins behind Alzzin can hold Arcane Crystals. Satyrs can drop Demonic Runes and Felcloth.",
    },
    {
      role: "all",
      text: "Phase Lashers past the Conservatory Door switch between magic schools and blast the area with a matching spell, so expect mixed damage types when you AoE them.",
      fromClassic: true,
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Dire Maul overview", url: "https://www.warcrafttavern.com/forever/guides/dire-maul/" },
    { label: "Warcraft Tavern: Dire Maul East guide", url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east/" },
    { label: "Warcraft Tavern: Dire Maul East quests", url: "https://www.warcrafttavern.com/forever/guides/dire-maul-east-quests/" },
    { label: "Warcraft Tavern: Tier 0.5 (Dungeon Set 2) quest chain", url: "https://www.warcrafttavern.com/forever/guides/dungeon-set-2-quests/" },
    { label: "games.gg: WoW Forever Dire Maul East guide", url: "https://games.gg/world-of-warcraft/guides/wow-forever-dire-maul-east-guide/" },
    { label: "allthings.how: WoW Forever Dire Maul", url: "https://allthings.how/wow-forever-dire-maul/" },
    { label: "Warcraft Wiki: Warpwood Quarter", url: "https://warcraft.wiki.gg/wiki/Dire_Maul_East" },
    { label: "Warcraft Wiki: Unbridled Leggings (Classic drop source)", url: "https://warcraft.wiki.gg/wiki/Unbridled_Leggings" },
    { label: "Warcraft Wiki: Marksman Bands (Classic drop source)", url: "https://warcraft.wiki.gg/wiki/Marksman_Bands" },
    { label: "Warcraft Wiki: Barbed Thorn Necklace (Classic drop source)", url: "https://warcraft.wiki.gg/wiki/Barbed_Thorn_Necklace" },
    { label: "Warcraft Wiki: Phase Lasher", url: "https://warcraft.wiki.gg/wiki/Phase_Lasher" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
