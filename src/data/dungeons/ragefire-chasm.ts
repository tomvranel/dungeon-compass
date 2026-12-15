import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "ragefire-chasm",
  name: "Ragefire Chasm",
  abbr: "RFC",
  isNew: false,
  levels: { min: 13, max: 18, minEntry: 10, mobs: "13-15", bosses: "16" },
  zone: "Orgrimmar",
  continent: "Kalimdor",
  groupSize: 5,
  biome: "Lava caverns under Orgrimmar",
  estMinutes: [25, 40],
  newPlayerDifficulty: 2,
  questFaction: "horde",
  summary:
    "A string of lava-filled caves under Orgrimmar's Cleft of Shadow, overrun by troggs, fire elementals and the Searing Blade cult. It's the Horde's first dungeon: short, with four bosses and Horde-only quests.",
  atAGlance: [
    "Horde starter dungeon right inside Orgrimmar. Alliance can enter in theory, but reaching it at this level is close to impossible, and there are no Alliance quests.",
    "The quests are spread over Orgrimmar, Thunder Bluff and the Undercity. Collect them all before you go in.",
    "Every enemy is elite, and they stand close together. Pull small, and line-of-sight (LoS) pull casters: hide behind a corner so they have to walk to you.",
    "Behind Jergosh, a low wall leads straight up to Bazzalan. It saves you walking all the way back around.",
    "Taragaman's Uppercut can throw the tank into the lava. Keep him in the center of the platform.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement:
      "Kill Bazzalan. (Hall of Thanes' Durgen Dirgehammer fills the same slot, so you only need one of the two.)",
  },
  tags: ["shortcut", "jump", "optional-bosses"],

  gettingThere: {
    entrance: {
      zone: "Orgrimmar",
      subzone: "Cleft of Shadow",
      coords: [52.8, 49.6],
      description:
        "Go down into the Cleft of Shadow, the dark ravine that runs through the middle of Orgrimmar. The portal is at 52.8, 49.6, and Neeru Fireblade stands right next to it.",
    },
    flightPaths: { horde: "Orgrimmar", alliance: "None. Orgrimmar is a Horde city." },
    routes: [
      {
        faction: "horde",
        from: "Orgrimmar",
        steps: [
          "Head into the Cleft of Shadow, the shadowy ravine in the middle of the city.",
          "Find the portal at 52.8, 49.6. Neeru Fireblade waits beside it with Slaying the Beast.",
        ],
      },
      {
        faction: "horde",
        from: "Thunder Bluff",
        steps: [
          "Pick up Rahauro's two quests on the Elder Rise first.",
          "Fly to Orgrimmar if you have the flight path. If not, travel east through The Barrens, then north through Durotar.",
          "Follow the Orgrimmar directions above.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Get The Power to Destroy... from Varimathras (Royal Quarter) before you leave.",
          "Take the zeppelin from the tower in Tirisfal Glades to Durotar. It lands just outside Orgrimmar.",
          "Follow the Orgrimmar directions above.",
        ],
      },
      {
        faction: "alliance",
        from: "Anywhere",
        steps: [
          "There's no safe way in. You'd have to cross Horde land and walk through Orgrimmar, where the guards attack on sight.",
          "There are no Alliance quests here. Your version of this dungeon is Hall of Thanes, under Ironforge.",
        ],
      },
    ],
    warnings: ["Alliance: Orgrimmar's guards are far above your level and will kill you on sight."],
  },

  requirements: [],

  mechanics: [
    {
      kind: "environment",
      title: "Lava around Taragaman's platform",
      description:
        "The biggest cavern is full of lava, and Taragaman stands on a platform in the middle of it. His Uppercut throws the tank up and back, so fight him in the center of the platform, away from the edge.",
      stepId: "s7",
    },
  ],

  quests: [
    {
      id: 5761,
      name: "Slaying the Beast",
      faction: "horde",
      minLevel: 9,
      giver: "Neeru Fireblade, Cleft of Shadow, right outside the portal",
      giverNpcId: 3216,
      shareable: true,
      objectives: ["Loot Taragaman the Hungerer's Heart from Taragaman"],
      xp: 2350,
      notes: "Killing Taragaman isn't enough: remember to loot the heart from his body.",
    },
    {
      id: 5728,
      name: "Hidden Enemies",
      faction: "horde",
      minLevel: 9,
      giver: "Thrall, Valley of Wisdom, Orgrimmar",
      giverNpcId: 4949,
      shareable: false,
      prerequisite:
        "This is part 3 of a 5-part chain from Thrall. In part 1 you farm Burning Blade Fanatics and Apprentices in Skull Rock (the seaside cave east of Orgrimmar's gate) for a Lieutenant's Insignia. Part 2 is a talk with Neeru Fireblade. The insignia drops rarely and the level 9-11 cultists come in groups, so many players do Skull Rock together before the dungeon.",
      objectives: ["Kill Jergosh the Invoker", "Kill Bazzalan"],
      xp: 2350,
      rewards: [
        { itemId: 15424, name: "Axe of Orgrimmar", slot: "Two-Hand", type: "Axe" },
        { itemId: 15445, name: "Hammer of Orgrimmar", slot: "Main Hand", type: "Mace" },
        { itemId: 15443, name: "Kris of Orgrimmar", slot: "One-Hand", type: "Dagger" },
        { itemId: 15444, name: "Staff of Orgrimmar", slot: "Two-Hand", type: "Staff" },
      ],
      notes:
        "After the kills, go back to Thrall, then to Neeru, then to Thrall again. You choose your weapon at the end of the chain.",
    },
    {
      id: 5723,
      name: "Testing an Enemy's Strength",
      faction: "horde",
      minLevel: 9,
      giver: "Rahauro, Elder Rise, Thunder Bluff",
      giverNpcId: 11833,
      shareable: true,
      objectives: ["Kill 8 Ragefire Troggs", "Kill 8 Ragefire Shamans"],
      xp: 2150,
      notes: "Troggs and Shamans fill the first part of the dungeon: the big trogg cavern and the two paths branching off it.",
    },
    {
      id: 5722,
      name: "Searching for the Lost Satchel",
      faction: "horde",
      minLevel: 9,
      giver: "Rahauro, Elder Rise, Thunder Bluff",
      giverNpcId: 11833,
      shareable: true,
      objectives: ["Find Maur Grimtotem's body in Oggleflint's room and recover the Grimtotem Satchel"],
      turnIn: "Maur Grimtotem's corpse, in Oggleflint's room",
      notes: "Turning it in at the body starts Returning the Lost Satchel. The two satchel quests are worth 4,750 XP together.",
    },
    {
      id: 5724,
      name: "Returning the Lost Satchel",
      faction: "horde",
      minLevel: 9,
      giver: "Maur Grimtotem's corpse, in Oggleflint's room",
      giverNpcId: 11834,
      startsInside: true,
      shareable: false,
      prerequisite: "Turn in Searching for the Lost Satchel at Maur Grimtotem's body.",
      objectives: ["Bring the Grimtotem Satchel to Rahauro in Thunder Bluff"],
      turnIn: "Rahauro, Elder Rise, Thunder Bluff",
      rewards: [
        { itemId: 15452, name: "Featherbead Bracers", slot: "Wrist", type: "Cloth" },
        { itemId: 270003, name: "Garrison Cuffs", slot: "Wrist", type: "Mail" },
        { itemId: 15453, name: "Savannah Bracers", slot: "Wrist", type: "Leather" },
      ],
      notes: "Everyone has to click the body themselves, because this follow-up can't be shared.",
    },
    {
      id: 5725,
      name: "The Power to Destroy...",
      faction: "horde",
      minLevel: 9,
      giver: "Varimathras, Royal Quarter, Undercity",
      giverNpcId: 2425,
      shareable: true,
      objectives: ["Loot the Spells of Shadow", "Loot the Incantations from the Nether"],
      xp: 2950,
      rewards: [
        { itemId: 15450, name: "Dredgemire Leggings", slot: "Legs", type: "Leather" },
        { itemId: 15451, name: "Gargoyle Leggings", slot: "Legs", type: "Mail" },
        { itemId: 15449, name: "Ghastly Trousers", slot: "Legs", type: "Cloth" },
      ],
      notes:
        "Searing Blade Cultists and Warlocks drop the two books at random. Most groups have both long before the last boss.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Cleft of Shadow",
      kind: "entrance",
      text:
        "The portal sits in Orgrimmar's Cleft of Shadow. Neeru Fireblade stands right outside it: pick up Slaying the Beast. Bring your quests from Thrall, Thunder Bluff and the Undercity too.",
      objectives: [
        { text: "Accept Slaying the Beast from Neeru Fireblade", quest: "Slaying the Beast" },
        { text: "Have part 3 of Hidden Enemies from Thrall", quest: "Hidden Enemies" },
        { text: "Have Testing an Enemy's Strength from Rahauro (Thunder Bluff)", quest: "Testing an Enemy's Strength" },
        { text: "Have Searching for the Lost Satchel from Rahauro (Thunder Bluff)", quest: "Searching for the Lost Satchel" },
        { text: "Have The Power to Destroy... from Varimathras (Undercity)", quest: "The Power to Destroy..." },
      ],
    },
    {
      id: "s2",
      title: "First cave",
      kind: "trash",
      text:
        "The first room holds a few Earthborers and a Molten Elemental. Treat them as a warm-up: if your group struggles here, the packs further in will be harder. Then head down the ramp.",
      warnings: ["Molten Elementals have Fire Shield, which burns anyone who hits them in melee."],
    },
    {
      id: "s3",
      title: "Trogg cavern",
      kind: "trash",
      text:
        "At the bottom of the ramp is a cavern packed with Ragefire Troggs and Ragefire Shamans, with paths branching off on both sides. Pull a few at a time back up the ramp so you don't get swarmed.",
      objectives: [{ text: "Kill 8 Ragefire Troggs and 8 Ragefire Shamans", quest: "Testing an Enemy's Strength" }],
      warnings: [
        "Ragefire Shamans cast Lightning Bolt from range and patch up their friends with Healing Wave. Kick or stun those heals, and LoS pull the shamans so they come to you.",
      ],
    },
    {
      id: "s4",
      title: "Oggleflint's den",
      kind: "boss",
      text:
        "From the big trogg pack, take the path on the right. It winds back alongside the ramp you came down, with more troggs on the way. At the end, Oggleflint waits in a small chamber with two adds. Maur Grimtotem's body lies in the same room.",
      bossIds: ["oggleflint"],
      objectives: [
        { text: "Hand in Searching for the Lost Satchel at Maur Grimtotem's corpse", quest: "Searching for the Lost Satchel" },
        { text: "Accept Returning the Lost Satchel from the same corpse", quest: "Returning the Lost Satchel" },
        { text: "Finish the trogg and shaman kills", quest: "Testing an Enemy's Strength" },
      ],
      shortcuts: [
        {
          kind: "jump",
          text: "You can jump down from Oggleflint's room onto the trogg path on the other side. It's only worth it if you want more trogg kills. Most groups just walk back.",
        },
      ],
      optional: true,
    },
    {
      id: "s5",
      title: "Elemental caverns",
      kind: "trash",
      text:
        "Walk back to the trogg cavern and take the next ramp up. A few more Earthborers and Molten Elementals lead into a cavern packed with them, so pull carefully. A path loops around the upper part of this room, but you don't need it.",
      shortcuts: [{ kind: "skip", text: "Skip the upper loop around the elemental cavern. It only has extra trash." }],
    },
    {
      id: "s6",
      title: "Searing Blade walkway",
      kind: "trash",
      text:
        "Push on into the largest cavern, where a walkway runs past the lava. It's lined with tight groups of Searing Blade Cultists, Enforcers and Warlocks. Crowd-control (CC) a caster in each pull if you can, and watch for patrols walking into your fight.",
      objectives: [
        {
          text: "Loot the Spells of Shadow and the Incantations from the Nether from Cultists and Warlocks",
          quest: "The Power to Destroy...",
        },
      ],
      warnings: [
        "Enforcers' Shield Slam stuns the tank for 2 seconds. Pull two or three at once and they can keep the tank stunned.",
        "Warlocks spam Shadow Bolt and bring a Voidwalker. LoS pull them so they walk to you.",
      ],
    },
    {
      id: "s7",
      title: "Taragaman's platform",
      kind: "boss",
      text:
        "Taragaman the Hungerer stands on the platform in the middle of the lava. Kill any patrols nearby first, then pull him. Loot his heart for Neeru.",
      bossIds: ["taragaman-the-hungerer"],
      objectives: [{ text: "Loot Taragaman the Hungerer's Heart", quest: "Slaying the Beast" }],
      warnings: [
        "His Uppercut knocks the tank up and back. Tank him in the middle of the platform, or the tank can land in the lava.",
      ],
    },
    {
      id: "s8",
      title: "Jergosh's chamber",
      kind: "boss",
      text:
        "Keep going through more Searing Blade orcs into the last cavern. It has a lower floor and an upper walkway behind it. Jergosh the Invoker stands at the back of the lower floor with two adds.",
      bossIds: ["jergosh-the-invoker"],
      objectives: [{ text: "Kill Jergosh the Invoker", quest: "Hidden Enemies" }],
      shortcuts: [
        {
          kind: "path",
          text: "Behind Jergosh, climb onto the low wall and walk along it. It ramps up to Bazzalan's walkway, which is much quicker than going back to the big lava cavern and taking the long way round.",
          toStep: "s9",
        },
      ],
    },
    {
      id: "s9",
      title: "Bazzalan's ledge",
      kind: "boss",
      text:
        "Clear the handful of Searing Blade orcs on the upper walkway. Bazzalan, a satyr, waits at the very end with two adds. He's the last boss and the one that counts for Legacy.",
      bossIds: ["bazzalan"],
      objectives: [{ text: "Kill Bazzalan", quest: "Hidden Enemies" }],
    },
    {
      id: "s10",
      title: "Turn-ins",
      kind: "exit",
      text:
        "Walk back out. Neeru Fireblade is right by the portal, and Thrall is in the Valley of Wisdom. Hidden Enemies sends you between the two of them twice more before you get your weapon. Then hand in the rest in Thunder Bluff and the Undercity.",
      objectives: [
        { text: "Turn in Slaying the Beast to Neeru Fireblade", quest: "Slaying the Beast" },
        { text: "Turn in Hidden Enemies to Thrall, then finish the last steps with Neeru and Thrall", quest: "Hidden Enemies" },
        { text: "Turn in Testing an Enemy's Strength to Rahauro (Thunder Bluff)", quest: "Testing an Enemy's Strength" },
        { text: "Turn in Returning the Lost Satchel to Rahauro (Thunder Bluff)", quest: "Returning the Lost Satchel" },
        { text: "Turn in The Power to Destroy... to Varimathras (Undercity)", quest: "The Power to Destroy..." },
      ],
    },
  ],

  bosses: [
    {
      id: "oggleflint",
      name: "Oggleflint",
      level: "16 Elite",
      creatureType: "Humanoid (trogg)",
      kind: "optional",
      location: "Dead-end room at the end of the right-hand trogg path",
      summary: "The trogg chieftain. He only has a cleave, but he fights alongside two trogg adds.",
      abilities: [
        {
          name: "Cleave",
          description: "Hits his target and anyone standing next to them in front of him.",
          danger: "medium",
          counter: "The tank faces him away from the group.",
        },
      ],
      adds: "Two troggs.",
      strategy: [
        "Pull the troggs around his room first, a few at a time, so you don't fight them all at once.",
        "Put kill marks on the two adds and burn them first while the tank holds Oggleflint.",
        "Keep him facing away from everyone else because of Cleave.",
      ],
      roles: {
        tank: "Hold all three. Marking the adds means you only have to keep threat on one thing at a time.",
        healer: "Watch your threat while the tank picks up the adds.",
      },
    },
    {
      id: "taragaman-the-hungerer",
      name: "Taragaman the Hungerer",
      level: "16 Elite",
      creatureType: "Demon",
      kind: "boss",
      location: "Platform in the middle of the biggest lava cavern",
      summary:
        "A demon who burns everyone in melee range and tosses the tank into the air. He has no adds, but nearby patrols can join.",
      abilities: [
        {
          name: "Fire Nova",
          description: "Instant fire damage to everyone in melee range.",
          danger: "medium",
          counter: "Ranged stay back. The healer keeps the melee topped up.",
        },
        {
          name: "Uppercut",
          description: "Knocks the tank up into the air and back a little.",
          danger: "high",
          counter: "Tank him in the center of the platform, with room behind you.",
        },
      ],
      strategy: [
        "Kill any patrols near the platform before you pull.",
        "Tank him in the middle of the platform, never near the edge.",
        "Melee watch their health during Fire Nova. Loot his heart for Slaying the Beast.",
      ],
    },
    {
      id: "jergosh-the-invoker",
      name: "Jergosh the Invoker",
      npcId: 11518,
      level: "16 Elite",
      creatureType: "Humanoid (orc)",
      kind: "boss",
      location: "Back of the lower floor in the last cavern",
      summary: "A Searing Blade warlock who curses the group and burns the tank with Immolate, backed by two adds.",
      abilities: [
        {
          name: "Immolate",
          description: "A fire spell on the tank that keeps burning after it lands.",
          danger: "medium",
          counter: "Interrupt it whenever you can.",
        },
        {
          name: "Curse of Weakness",
          description: "A curse that weakens your melee attacks.",
          danger: "low",
          counter: "Remove Curse if you have it. Otherwise ignore it.",
        },
      ],
      adds: "Two adds.",
      strategy: [
        "Clear the Searing Blade packs around him first.",
        "Kill Jergosh before his adds, because he's the strongest of the three. CC an add if you can.",
        "Interrupt Immolate as often as possible.",
      ],
      roles: {
        healer: "This fight can drain your mana. Drink to full before the pull.",
      },
    },
    {
      id: "bazzalan",
      name: "Bazzalan",
      npcId: 11519,
      level: "16 Elite",
      creatureType: "Demon (satyr)",
      kind: "final",
      location: "Very end of the upper walkway, past Jergosh",
      summary: "A satyr who poisons the tank and hits hard with Sinister Strike. Killing him gives the Legacy credit.",
      abilities: [
        {
          name: "Deadly Poison",
          description: "A poison on the tank that deals damage over time.",
          danger: "medium",
          counter: "Cure it if anyone can. Otherwise heal through it.",
        },
        {
          name: "Sinister Strike",
          description: "An instant physical hit on the tank.",
          danger: "medium",
          counter: "Keep the tank topped up.",
        },
      ],
      adds: "Two adds.",
      strategy: [
        "Clear the orcs on the walkway first, then pull carefully: he hits the tank hard.",
        "Kill Bazzalan fast, then his two adds.",
        "Cure his poison on the tank if your group can.",
      ],
    },
  ],

  dangers: [
    {
      name: "Ragefire Shaman",
      npcId: 11319,
      where: "Trogg cavern and its side paths",
      threat: "Casts Lightning Bolt from range and heals its friends with Healing Wave.",
      counter: "LoS pull it so it comes to you. Interrupt or stun Healing Wave.",
    },
    {
      name: "Searing Blade Enforcer",
      where: "The lava caverns",
      threat: "Shield Slam stuns the tank for 2 seconds. Several together can keep the tank stunned.",
      counter: "Pull them one or two at a time, and CC the extras.",
    },
    {
      name: "Searing Blade Warlock",
      npcId: 11324,
      where: "The lava caverns",
      threat: "Spams Shadow Bolt at the tank and brings a Voidwalker.",
      counter: "LoS pull it so it has to walk to you.",
    },
    {
      name: "Searing Blade Cultist",
      npcId: 11322,
      where: "The lava caverns",
      threat: "Puts Curse of Agony on the tank, a curse that deals shadow damage over time.",
      counter: "Remove Curse if you have it, and kill it early.",
    },
    {
      name: "Molten Elemental",
      where: "First room and the elemental caverns",
      threat: "Fire Shield burns anyone who hits it in melee.",
      counter: "Kill it quickly. Melee should expect some extra damage.",
    },
  ],

  loot: [
    { itemId: 272999, name: "Barbaric Crossbow", slot: "Ranged", type: "Crossbow", source: { kind: "boss", bossId: "oggleflint" } },
    { itemId: 272998, name: "Bone Knuckles", slot: "Main Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "oggleflint" } },
    { itemId: 272996, name: "Trogg Scepter", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "oggleflint" } },
    { itemId: 14148, name: "Crystalline Cuffs", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "taragaman-the-hungerer" } },
    { itemId: 14145, name: "Cursed Felblade", slot: "Main Hand", type: "Sword", source: { kind: "boss", bossId: "taragaman-the-hungerer" } },
    { itemId: 14149, name: "Subterranean Cape", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "taragaman-the-hungerer" } },
    { itemId: 14540, name: "Taragaman the Hungerer's Heart", slot: "Quest Item", type: "Quest Item", source: { kind: "boss", bossId: "taragaman-the-hungerer" }, note: "For Slaying the Beast." },
    { itemId: 14147, name: "Cavedweller Bracers", slot: "Wrist", type: "Mail", source: { kind: "boss", bossId: "jergosh-the-invoker" } },
    { itemId: 14151, name: "Chanting Blade", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "jergosh-the-invoker" } },
    { itemId: 14150, name: "Robe of Evocation", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "jergosh-the-invoker" } },
    { itemId: 273007, name: "Chasm Walkers", slot: "Feet", type: "Leather", source: { kind: "boss", bossId: "bazzalan" } },
    { itemId: 273005, name: "Satyrskin Cloak", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "bazzalan" } },
    { itemId: 273003, name: "Searing Dagger", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "bazzalan" } },
  ],

  tips: [
    {
      role: "all",
      text: "The Thunder Bluff and Undercity quests can be shared and have no pre-quests. One player can fetch them for the group, but everyone has to visit those cities to hand them in.",
    },
    {
      role: "all",
      text: "Do the Skull Rock part of Hidden Enemies as a group before the dungeon. The insignia drops rarely, and the cultists there fight in groups.",
    },
    {
      role: "tank",
      text: "LoS pull every caster pack. Shamans, Cultists and Warlocks all cast from range, and corners bring them to you.",
    },
    {
      role: "healer",
      text: "Bring something for curses and poison if your class can remove them: Cultists cast Curse of Agony, and Bazzalan poisons the tank.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Ragefire Chasm guide", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm/" },
    { label: "Warcraft Tavern: Ragefire Chasm quests", url: "https://www.warcrafttavern.com/forever/guides/ragefire-chasm-quests/" },
    { label: "Method: Ragefire Chasm guide", url: "https://www.method.gg/wow-forever/dungeons/ragefire-chasm" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
