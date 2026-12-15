import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "hall-of-thanes",
  name: "Hall of Thanes",
  abbr: "HoT",
  isNew: true,
  levels: { min: 13, max: 20 },
  zone: "Ironforge",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Dwarven tombs and lava caverns",
  estMinutes: [35, 50],
  newPlayerDifficulty: 1,
  questFaction: "both",
  summary:
    "An old dwarven burial vault hidden under Ironforge, now being looted by Dark Iron dwarves. It is the Alliance's first dungeon and a short, linear run with four bosses.",
  atAGlance: [
    "Alliance starter dungeon right under Ironforge. Horde can enter, but getting there at level 13–20 is a long, risky trip.",
    "Very linear: ghosts first, Dark Iron dwarves after the first boss. You can't get lost.",
    "Shoot the Seaforium Blasting Powder kegs from range to blow up whole packs before you fight them.",
    "Bring a way to fear-proof or spread out for the last boss. His fear can run you into extra enemies.",
    "Open the vault doors in the last room. One has the Treaty of Understanding quest, and the others hold Dwarven Heirlooms.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement:
      "Kill Durgen Dirgehammer. (Ragefire Chasm's Bazzalan fills the same slot, so you only need one of the two.)",
  },
  tags: [],

  gettingThere: {
    entrance: {
      zone: "Ironforge",
      subzone: "Old Ironforge, below the High Seat",
      coords: [43.5, 52.0],
      description:
        "Stand at the Great Forge and face the High Seat, where King Magni sits. Walk into the king's hall and look left for a passage covered in cobwebs. Follow it down into Old Ironforge until you reach the portal.",
    },
    flightPaths: { alliance: "Ironforge", horde: "None nearby. The closest Horde flight path is Hammerfall, Arathi Highlands." },
    routes: [
      {
        faction: "alliance",
        from: "Ironforge",
        steps: [
          "Go to the Great Forge in the middle of the city.",
          "Walk toward the High Seat (King Magni's throne room).",
          "Just inside the hall, take the cobweb-covered passage on your left (43.5, 52.0).",
          "Follow the passage down. Thom Filch stands by the bridge just before the portal, so grab his quest.",
        ],
      },
      {
        faction: "alliance",
        from: "Stormwind",
        steps: [
          "Take the Deeprun Tram from the Dwarven District to Ironforge.",
          "From the tram, head to the Great Forge and follow the Ironforge directions above.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "There is no safe route. You have to cross Silverpine, Hillsbrad, Arathi, the Wetlands, Loch Modan and Dun Morogh, then sneak through Ironforge itself.",
          "City guards are far above your level and will attack on sight. Only try this if you really want to.",
        ],
      },
    ],
    warnings: [
      "The path down runs over lava. One misstep and you die, so walk, don't jump.",
      "Horde: Ironforge guards will kill a level 13–20 character instantly.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "environment",
      title: "Seaforium Blasting Powder kegs",
      description:
        "Explosive kegs sit next to many Dark Iron packs. A ranged player can shoot one (just attack it) to hurt every enemy around it. Do this before the pull, not during it.",
      stepId: "s5",
      optional: true,
    },
    {
      kind: "item",
      title: "Vault doors in the Reliquary of Kings",
      description:
        "The round final room is ringed with vault doors. After the last boss, open them. One holds the Treaty of Understanding tablet that starts a quest, and the others are full of Dwarven Heirlooms for 'Important Heirlooms'.",
      stepId: "s9",
    },
  ],

  quests: [
    {
      id: 96403,
      name: "Important Heirlooms",
      faction: "alliance",
      minLevel: 10,
      giver: "Thom Filch, by the bridge just outside the entrance",
      shareable: true,
      objectives: ["Collect 8 Dwarven Heirlooms"],
      turnIn: "Thom Filch",
      xp: 2950,
      notes:
        "Heirlooms sit on raised, candle-lit ledges along the corridors. Don't fight over them: the vaults in the last room have enough for everyone.",
    },
    {
      id: 96394,
      name: "The Restless Dead",
      faction: "both",
      minLevel: 10,
      giver: "Afadra Dunwall, up the stairs on your way in",
      shareable: true,
      objectives: ["Kill 15 Enraged Apparitions", "Kill 10 Tormented Souls"],
      turnIn: "Afadra Dunwall",
      xp: 2300,
      notes: "All the ghosts live in the first rooms, so this is done by the time you kill the first boss.",
    },
    {
      id: 96393,
      name: "Old Ironforge Incursion",
      faction: "alliance",
      minLevel: 9,
      giver: "Earthseer Farsen, Gol'Bolar Quarry, Dun Morogh (64.8, 58.5)",
      shareable: true,
      prerequisite:
        "Do 'Nip 'Em in the Bud' for Earthseer Farsen (kill Dark Iron Spies around 76.7, 60.7). One spy drops a Dark Iron Map. Use it, bring it back to Farsen, and he offers this quest.",
      objectives: ["Loot Durgen Dirgehammer's Head from the final boss"],
      turnIn: "King Magni Bronzebeard, Ironforge",
      xp: 3200,
    },
    {
      id: 96395,
      name: "An Ancient Grudge",
      faction: "both",
      minLevel: 10,
      giver: "Ghostly Attendant, second room inside the dungeon",
      startsInside: true,
      shareable: true,
      objectives: ["Kill Faldrim Anvilmar"],
      turnIn: "Ghostly Attendant (she's on your way out)",
      xp: 2300,
    },
    {
      id: 98423,
      name: "The Treaty of Understanding",
      faction: "alliance",
      minLevel: 9,
      giver: "Treaty of Understanding tablet, behind a vault door in the Reliquary of Kings",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Treaty of Understanding to King Magni Bronzebeard"],
      turnIn: "King Magni Bronzebeard, Ironforge",
      xp: 2550,
      notes: "Free XP. Everyone has to click the tablet themselves, because the quest can't be shared.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Old Ironforge",
      kind: "entrance",
      text:
        "Before the portal, pick up 'Important Heirlooms' from Thom Filch at the bridge. On your way in, go up the stairs to Afadra Dunwall for 'The Restless Dead'.",
      objectives: [
        { text: "Accept Important Heirlooms from Thom Filch", quest: "Important Heirlooms" },
        { text: "Accept The Restless Dead from Afadra Dunwall", quest: "The Restless Dead" },
      ],
    },
    {
      id: "s2",
      title: "Haunted entry hall",
      kind: "trash",
      text:
        "Tormented Souls and Enraged Apparitions float around the first room. They are weak, so just tank them and kill them. Then take the corridor on your left (west).",
      objectives: [{ text: "Start killing ghosts (15 Apparitions, 10 Souls)", quest: "The Restless Dead" }],
    },
    {
      id: "s3",
      title: "Ghostly Attendant",
      kind: "travel",
      text:
        "The next chamber has a friendly ghost, the Ghostly Attendant. Take her quest, then keep going into the big room with the giant tomb in the middle.",
      objectives: [{ text: "Accept An Ancient Grudge", quest: "An Ancient Grudge" }],
    },
    {
      id: "s4",
      title: "Anvilmar's Rest",
      kind: "boss",
      text:
        "Faldrim Anvilmar walks in circles around the tomb, with ghost packs nearby. Kill the ghosts first so you have room, then pull him when he walks past.",
      bossIds: ["faldrim-anvilmar"],
      objectives: [
        { text: "Kill Faldrim Anvilmar", quest: "An Ancient Grudge" },
        { text: "Finish the ghost kills", quest: "The Restless Dead" },
      ],
    },
    {
      id: "s5",
      title: "Dark Iron tunnels",
      kind: "trash",
      text:
        "Leave Anvilmar's Rest through the south-east corridor. From here on it's Dark Iron dwarves: Looters, Engineers, Summoners and Bloodhound Runts. Grab the Dwarven Heirlooms on the candle-lit ledges as you pass.",
      objectives: [{ text: "Pick up Dwarven Heirlooms along the ledges", quest: "Important Heirlooms" }],
      warnings: [
        "Dark Iron Summoners cast big Fireballs and call fire elementals. Interrupt the summon, or line-of-sight pull them around a corner.",
        "Engineers throw bombs at a spot. The bomb lands where it was aimed, so step out of it.",
      ],
    },
    {
      id: "s6",
      title: "Magmatus' cavern",
      kind: "boss",
      text:
        "The carved halls turn into a natural cave. Magmatus, a fire elemental, waits here with a Dark Iron Summoner. Clear the dwarves around the edge first, then pull.",
      bossIds: ["magmatus"],
    },
    {
      id: "s7",
      title: "Keg ambush",
      kind: "trash",
      text:
        "Follow the natural tunnel up and back into the dwarven halls. A pack of 4 Dark Iron dwarves stands between two powder kegs. Have two ranged players shoot both kegs at the same moment, then finish off the weakened pack.",
      shortcuts: [
        {
          kind: "skip",
          text: "Blowing up both kegs at once softens this pack so much it barely fights back. It's the fastest way through.",
        },
      ],
    },
    {
      id: "s8",
      title: "Plunder's hallway",
      kind: "boss",
      text:
        "Plunder, a stone golem, patrols the next hallway. Clear the trash along the hall, then pull him away from anything else still standing.",
      bossIds: ["plunder"],
    },
    {
      id: "s9",
      title: "Reliquary of Kings",
      kind: "boss",
      text:
        "Head north over the bridge guarded by Lesser Stone Golems into the round Reliquary of Kings. Durgen Dirgehammer patrols the middle with dwarves and two golems. Clear the room edges before you pull him. Afterwards, open the vault doors.",
      bossIds: ["durgen-dirgehammer"],
      objectives: [
        { text: "Loot Durgen Dirgehammer's Head", quest: "Old Ironforge Incursion" },
        { text: "Click the Treaty of Understanding tablet behind a vault door", quest: "The Treaty of Understanding" },
        { text: "Finish collecting Dwarven Heirlooms from the vaults", quest: "Important Heirlooms" },
      ],
      warnings: [
        "The last pack before the room is a Lesser Stone Golem, a Dark Iron Looter and a Summoner. Polymorph or otherwise CC the Summoner, then kill the Looter and the golem.",
      ],
    },
    {
      id: "s10",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk back the way you came. Don't use your Hearthstone yet: hand in 'An Ancient Grudge' to the Ghostly Attendant, then 'Important Heirlooms' and 'The Restless Dead' outside. Turn the treaty and the head in to King Magni in the High Seat, which is right next door.",
      objectives: [
        { text: "Turn in An Ancient Grudge", quest: "An Ancient Grudge" },
        { text: "Turn in The Restless Dead", quest: "The Restless Dead" },
        { text: "Turn in Important Heirlooms", quest: "Important Heirlooms" },
        { text: "Turn in the head to King Magni", quest: "Old Ironforge Incursion" },
        { text: "Turn in the treaty to King Magni", quest: "The Treaty of Understanding" },
      ],
    },
  ],

  bosses: [
    {
      id: "faldrim-anvilmar",
      name: "Faldrim Anvilmar",
      npcId: 261306,
      creatureType: "Undead",
      kind: "boss",
      location: "Patrols around the giant tomb in Anvilmar's Rest",
      summary: "A ghostly thane who curses the tank. Easy, as long as you don't drag the room's ghosts into the fight.",
      abilities: [
        {
          name: "Anvilmar's Curse",
          spellId: 1292602,
          description:
            "A long curse (about 10 minutes) that slows the target's attacks and casts by 20%. As a side effect it also makes them immune to poisons and bleeds.",
          danger: "low",
          counter: "Remove Curse if anyone has it. If nobody does, just play through it.",
        },
        {
          name: "Mind Blast",
          description: "A shadow nuke on his target.",
          danger: "low",
          counter: "Interrupt it if you can, but you don't need to.",
        },
      ],
      strategy: [
        "Kill the ghost packs near his patrol path first.",
        "Pull him as he walks past and tank him where you stand.",
        "Dispel the curse if you can. Otherwise just burn him down.",
      ],
    },
    {
      id: "magmatus",
      name: "Magmatus",
      npcId: 261316,
      creatureType: "Elemental",
      kind: "boss",
      location: "Natural lava cavern past the Dark Iron tunnels",
      summary: "A fire elemental that burns everyone standing close to it, fought together with a Dark Iron Summoner.",
      abilities: [
        {
          name: "Fire pulse",
          description: "Pulses fire damage to everyone in melee range again and again.",
          danger: "medium",
          counter: "Ranged stay back. Melee watch their health and step out to bandage if needed.",
        },
      ],
      adds: "A Dark Iron Summoner fights with him.",
      strategy: [
        "Clear the trash around the cave so nothing joins.",
        "Kill the Dark Iron Summoner first, then Magmatus.",
        "Healers: the tank is not the only one taking damage. Heal the melee too.",
      ],
      roles: {
        healer: "Expect steady fire damage on all melee, not just the tank.",
        dps: "Melee, step out for a moment if you drop low. Ranged, stay out of melee range.",
      },
    },
    {
      id: "plunder",
      name: "Plunder",
      npcId: 261311,
      creatureType: "Elemental (stone golem)",
      kind: "boss",
      location: "Patrols the hallway before the Reliquary of Kings",
      summary: "A stone golem that knocks people back and charges anyone near him.",
      abilities: [
        {
          name: "Knockback",
          description: "Throws the tank backwards, possibly into another pack.",
          danger: "medium",
          counter: "Tank him with your back against a wall.",
        },
        {
          name: "Charge",
          description: "Charges random players in melee range.",
          danger: "low",
          counter: "Only stand next to him if you have to.",
        },
      ],
      strategy: [
        "Clear the hallway trash first.",
        "Pull him to a clean spot and put the tank's back to a wall.",
        "Ranged and casters do the heavy lifting while melee stay at the edge of his reach.",
      ],
    },
    {
      id: "durgen-dirgehammer",
      name: "Durgen Dirgehammer",
      npcId: 261319,
      creatureType: "Humanoid (Dark Iron dwarf)",
      kind: "final",
      location: "Center of the Reliquary of Kings",
      summary: "The leader of the Dark Iron raid. He fears the whole party and brings two stone golems.",
      abilities: [
        {
          name: "Fear",
          description: "A group-wide fear that makes everyone run around in panic, often into unpulled enemies.",
          danger: "high",
          counter: "Shaman: drop Tremor Totem before the pull. Everyone else: clear the whole room first.",
        },
      ],
      adds: "Two Lesser Stone Golems. They hit hard and move fast.",
      strategy: [
        "Clear every pack around the room before touching Durgen.",
        "Kill both Lesser Stone Golems first. The fight gets much easier without them.",
        "Then kill Durgen. Fears are harmless if there's nothing left to run into.",
        "Loot his head for 'Old Ironforge Incursion'.",
      ],
      roles: {
        tank: "Pick up both golems right away, since they hit hardest.",
        healer: "Stay in the middle of the room so a fear doesn't take you out of range.",
      },
    },
  ],

  dangers: [
    {
      name: "Dark Iron Summoner",
      where: "Dark Iron tunnels, Magmatus' cave, last pack",
      threat: "Heavy Fireballs, and it summons a fire elemental helper.",
      counter: "Interrupt or stun the summon. Pull it around a corner so it has to walk to you.",
    },
    {
      name: "Dark Iron Engineer",
      where: "Dark Iron tunnels",
      threat: "Keeps throwing bombs that damage everyone near the impact point.",
      counter: "The bomb lands where it was aimed when the cast started, so step away from that spot.",
    },
    {
      name: "Bloodhound Runt",
      where: "With Dark Iron Looters",
      threat: "Its bite gives Infected Wounds, a 5-minute disease that makes you take more physical damage.",
      counter: "Cure Disease, Simple Poultices (First Aid) or the dwarf racial Stoneform remove it.",
    },
    {
      name: "Lesser Stone Golem",
      where: "Bridge to the Reliquary, last pack, final boss",
      threat: "Hits hard and is faster than you, so you can't run from it.",
      counter: "Tank it, CC the casters it comes with, and focus it down.",
    },
  ],

  loot: [
    { itemId: 271096, name: "Aetherwisp Bracers", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "faldrim-anvilmar" } },
    { itemId: 270227, name: "Ephemeral Choker", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "faldrim-anvilmar" } },
    { itemId: 271097, name: "Spiritwraith Drape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "faldrim-anvilmar" } },
    { itemId: 271095, name: "Fang of Magmatus", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "magmatus" } },
    { itemId: 270231, name: "Flamefist Grips", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "magmatus" } },
    { itemId: 270230, name: "Kindlegem Girdle", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "magmatus" } },
    { itemId: 271098, name: "Golemguard Chest", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "plunder" } },
    { itemId: 270228, name: "Golemheart Stave", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "plunder" } },
    { itemId: 270229, name: "Treads of the Protector Golem", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "plunder" } },
    { itemId: 270260, name: "Direhammer Leggings", slot: "Legs", type: "Leather", source: { kind: "boss", bossId: "durgen-dirgehammer" } },
    { itemId: 270256, name: "Durgen's Crescent Axe", slot: "Main Hand", type: "Axe", source: { kind: "boss", bossId: "durgen-dirgehammer" } },
    { itemId: 270261, name: "Robes of the Disgraced Thane", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "durgen-dirgehammer" } },
  ],

  tips: [
    { role: "all", text: "Grab all quests first. Two are outside the portal and two start inside, and together they give most of the XP from this run." },
    { role: "dps", text: "Hunters, mages and warlocks: you are the keg shooters. Agree with your partner on who shoots which keg." },
    { role: "tank", text: "Pull Dark Iron casters around corners so they come to you instead of fireballing from range." },
    { role: "healer", text: "Bring a few Simple Poultices or have a dwarf in the group for Infected Wounds if nobody can cure disease." },
  ],

  sources: [
    { label: "Warcraft Tavern: Hall of Thanes guide", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes/" },
    { label: "Warcraft Tavern: Hall of Thanes quests", url: "https://www.warcrafttavern.com/forever/guides/hall-of-thanes-quests/" },
    { label: "Method: Hall of Thanes guide", url: "https://www.method.gg/wow-forever/dungeons/hall-of-thanes" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
