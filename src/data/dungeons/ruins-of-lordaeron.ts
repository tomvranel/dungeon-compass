import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "ruins-of-lordaeron",
  name: "Ruins of Lordaeron",
  abbr: "RoL",
  isNew: true,
  levels: { min: 15, max: 22 },
  zone: "Tirisfal Glades",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Ruined city streets, graveyards and towers",
  estMinutes: [50, 75],
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "The ruined capital of Lordaeron, right outside Undercity, now crawling with spiders and the Scourge. It's the Horde's early dungeon, with six bosses (two of them hidden wave events) and quests for both factions.",
  atAGlance: [
    "Packs stand close together and patrols walk between them. Pull one pack at a time and let the healer drink often: running out of mana is what wipes groups here.",
    "Two bosses are hidden wave events: a fireplace in a burned house (Viktor the Vile) and a statue with glowing eyes (The Abandoned). Start them only at full mana.",
    "Bring a way to cure disease. The undead can give you Ghoul Plague, which lasts 30 minutes, slows you and lowers your damage.",
    "Alliance can come too, and all four Alliance quests start inside. Walk out at the end instead of using your Hearthstone, because Captain Truman waits by the entrance.",
    "Check the Crest of Lordaeron spots as you go. The crest sits in one of five random places and starts a 6,200 XP quest.",
  ],
  legacy: {
    challenge: "Novice Spelunker",
    requirement: "Kill Rath'mael, the last boss.",
  },
  tags: ["event", "optional-bosses", "rare-spawn", "jump", "shortcut"],

  gettingThere: {
    entrance: {
      zone: "Tirisfal Glades",
      subzone: "Ruins of Lordaeron, above Undercity",
      description:
        "Walk into the ruined city through its front gate, the same way you'd head into Undercity. Before you reach the keep, look left: the portal is at the top of a short flight of stairs.",
    },
    flightPaths: {
      horde: "Undercity",
      alliance: "None nearby. Most Alliance players come through Southshore, Hillsbrad Foothills.",
    },
    routes: [
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Ride an elevator up out of Undercity and walk out of the keep into the courtyard.",
          "Head toward the front gate. The portal is up a short flight of stairs on your right as you walk out (on your left if you come in through the gate).",
        ],
      },
      {
        faction: "horde",
        from: "Orgrimmar",
        steps: [
          "Take the zeppelin to Tirisfal Glades from the tower outside Orgrimmar. Tauren have to get to Orgrimmar first.",
          "From the zeppelin tower, follow the road to the ruined city of Lordaeron and go in through its front gate.",
          "Before you reach the keep, look left and climb the stairs to the portal.",
        ],
      },
      {
        faction: "alliance",
        from: "Menethil Harbor",
        steps: [
          "Board the boat to Auberdine at Menethil's north pier and get off at its stop in Southshore, Hillsbrad Foothills.",
          "Follow the road west out of Southshore into Silverpine Forest.",
          "Run north through Silverpine into Tirisfal Glades and on to the ruined city above Undercity.",
          "Go in through the front gate. Before the keep, look left and climb the stairs to the portal.",
          "Get inside before you do anything else. If you die inside the dungeon, your ghost comes back in the courtyard, close to the portal.",
        ],
      },
      {
        faction: "alliance",
        from: "Stormwind",
        steps: [
          "Take the boat from Stormwind Harbor to Auberdine.",
          "In Auberdine, board the boat for Menethil Harbor and don't get off there: it sails on to Southshore.",
          "From Southshore, follow the Menethil Harbor route above.",
          "Skyborne characters can use the portal in Stormwind to Dalaran instead, which is much closer.",
        ],
      },
    ],
    warnings: [
      "Alliance: the trip crosses a lot of Horde land and ends at the gates of the Horde capital. On PvP realms, expect company.",
      "Alliance: spirit healers are far apart along the way, so dying on the road means a long corpse run.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "event",
      title: "Viktor the Vile's fireplace",
      description:
        "A burned-down house past the graveyard has a fireplace you can click. It starts five waves of undead with almost no break between them, and Viktor the Vile arrives with the sixth. Clear the area and fill up on mana before you click.",
      stepId: "s8",
      optional: true,
    },
    {
      kind: "event",
      title: "The Abandoned's statue",
      description:
        "A statue with glowing eyes stands in Market Square. Guides disagree on whether you click it or it wakes up as you walk into the square, so be ready before you go in. Three waves of undead come down the corridors on both sides, then The Abandoned steps out of the statue. If a wave stalls, some undead are stuck in a corridor: go and pull them.",
      stepId: "s9",
    },
    {
      kind: "item",
      title: "Crest of Lordaeron (random spot)",
      description:
        "A shield with two crossed swords spawns in one of five places. Click it, then use it from your bags to start 'Crest of Lordaeron'. The spots: (1) go south from the entrance to the fountain and turn right to a crypt door; opening it lets out a Banshee, and the crest may hang on the wall behind her. (2) The top of the tower on the left side of the spider area, on its outside wall. (3) The top of the tower right after The Abandoned, on its outside wall. (4) On the floor under the stairs in the tower to the right of Bjork's patrol. (5) On the wall behind Bjork's patrol area.",
      optional: true,
    },
  ],

  quests: [
    {
      id: 92421,
      name: "Light's Justice",
      faction: "horde",
      minLevel: 15,
      giver: "Morbin Lightbane, Royal Quarter of Undercity, near Sylvanas (57.8, 89.7)",
      shareable: true,
      objectives: ["Collect 25 Intact Limbs from the undead in the dungeon"],
      turnIn: "Morbin Lightbane",
      xp: 4600,
      notes: "The undead often drop several limbs at once, so loot every corpse.",
    },
    {
      id: 95216,
      name: "The New Plague",
      faction: "horde",
      minLevel: 16,
      giver: "Theodore Griffs, lower level of the Apothecarium in Undercity, near the Alchemy trainers (46.7, 71.9)",
      shareable: false,
      prerequisite:
        "Finish the three 'A Recipe for Death' quests, which start with Apothecary Renferrel at the Sepulcher in Silverpine Forest.",
      objectives: ["Loot the Highly Toxic Strain from Witherfang"],
      turnIn: "Theodore Griffs",
      xp: 5450,
    },
    {
      id: 92422,
      name: "The Wrath of Rath'mael",
      faction: "horde",
      minLevel: 15,
      giver: "Deathguard Kristof, by the tents between Brill and Undercity, Tirisfal Glades (65.2, 60.1)",
      shareable: false,
      prerequisite: "Do both 'Rear Guard Patrol' quests for Deathguard Linnea, who stands right next to him.",
      objectives: ["Kill Rath'mael"],
      turnIn: "Deathguard Kristof",
      xp: 4600,
    },
    {
      id: 92401,
      name: "A Frightened Request",
      faction: "horde",
      minLevel: 15,
      giver: "Tabitha Heartweaver, in the graveyard at the Sepulcher, Silverpine Forest (44.6, 42.9)",
      shareable: true,
      objectives: ["Find Edward Heartweaver's body in Rath'mael's graveyard"],
      turnIn: "Tabitha Heartweaver",
      xp: 4600,
      notes: "Easy to miss because it starts in Silverpine. You only have to walk up to the body; no click needed.",
    },
    {
      id: 97288,
      name: "Unending Torment",
      faction: "horde",
      minLevel: 16,
      giver: "Abominable Head, dropped by The Baron (use it from your bags)",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Abominable Head to Master Apothecary Faranell in the Apothecarium, Undercity (49.2, 69.9)"],
      turnIn: "Master Apothecary Faranell",
      xp: 3450,
      notes:
        "It turns into a short chain inside Undercity, and every step gives XP. Put the head back on the Unfinished Abomination through the door just north of Faranell (46.0, 62.1), then report back to him. Next, fetch Blisterweed (a potted plant behind the herb shop, 54.1, 49.4), a Toxic Skullcap (buy it from Tawny Grisette, who walks the Trade Quarter's upper ring) and Essence of Agony (poison vendor Ezekiel Graves, Rogues' Quarter, 75.7, 51.5). Last, pour Faranell's Hissing Serum on the body from the railing upstairs (45.0, 62.9).",
    },
    {
      id: 95204,
      name: "Crest of Lordaeron",
      faction: "horde",
      minLevel: 16,
      giver: "Crest of Lordaeron, which spawns in one of five spots in the dungeon (click it, then use it from your bags)",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Crest of Lordaeron to Oran Snakewrithe"],
      turnIn: "Oran Snakewrithe, Magic Quarter, Undercity (73.3, 32.6)",
      xp: 6200,
      notes: "See 'Crest of Lordaeron (random spot)' above for the five places to look.",
    },
    {
      id: 95250,
      name: "Abominable Creatures",
      faction: "alliance",
      minLevel: 16,
      giver: "Captain Truman, on your left just inside the entrance",
      startsInside: true,
      shareable: true,
      objectives: ["Loot the Head of the Baron from The Baron"],
      turnIn: "Captain Truman (walk out at the end, don't hearth)",
      xp: 3900,
    },
    {
      id: 95195,
      name: "Bloodied Insignia",
      faction: "alliance",
      minLevel: 16,
      giver: "Bloodied Insignia, a drop from the undead in the dungeon (use it from your bags)",
      startsInside: true,
      shareable: false,
      objectives: ["Collect 10 Bloodied Insignias from the undead"],
      turnIn: "General Marcus Jonathan, on his horse by the Valley of Heroes, Stormwind (69.0, 82.8)",
      xp: 6200,
      notes: "After the first insignia starts the quest, more of the undead start dropping them.",
    },
    {
      id: 92415,
      name: "Remember That I Love You",
      faction: "alliance",
      minLevel: 15,
      giver: "Crumpled Paper next to Edward Heartweaver's body, west side of Rath'mael's graveyard",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Blood-Stained Letter to Orphan Matron Nightingale"],
      turnIn: "Orphan Matron Nightingale, Cathedral Square, Stormwind (56.2, 54.0)",
      xp: 6200,
      notes: "She then sends you on to Avette Fellwood, the bowyer in Darkshire, Duskwood (73.1, 44.6).",
    },
    {
      id: 95189,
      name: "Crest of Lordaeron",
      faction: "alliance",
      minLevel: 16,
      giver: "Crest of Lordaeron, which spawns in one of five spots in the dungeon (click it, then use it from your bags)",
      startsInside: true,
      shareable: false,
      objectives: ["Bring the Crest of Lordaeron to Lady Dena Kennedy"],
      turnIn: "Lady Dena Kennedy, Royal Gallery in the library wing of Stormwind Keep (69.2, 27.7)",
      xp: 6200,
      notes: "See 'Crest of Lordaeron (random spot)' above for the five places to look.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Entrance",
      kind: "entrance",
      text:
        "Alliance: turn left as you come in and take Captain Truman's quest. Horde: your quests come from Undercity, Tirisfal and Silverpine, so pick them up before you come.",
      objectives: [{ text: "Alliance: accept Abominable Creatures from Captain Truman", quest: "Abominable Creatures" }],
    },
    {
      id: "s2",
      title: "Window skip",
      kind: "travel",
      text:
        "Go down the stairs heading east. You'll see a big gate covered in spider webs. Skip it and jump through the window on its right instead.",
      shortcuts: [
        {
          kind: "jump",
          text: "Jump through the window to the right of the web-covered gate. It skips a few spider packs.",
        },
      ],
    },
    {
      id: "s3",
      title: "King's Alley: Witherfang",
      kind: "boss",
      text:
        "Spider packs fill this alley, and Witherfang, a giant spider, patrols it with a few Broodlings. Clear the small packs first, then pull Witherfang. Horde: loot the Highly Toxic Strain from it.",
      bossIds: ["witherfang"],
      objectives: [
        { text: "Horde: loot the Highly Toxic Strain from Witherfang", quest: "The New Plague" },
        {
          text: "Crest check: the top of the tower on the left side of the spider area (outside wall)",
          quest: "Crest of Lordaeron",
          optional: true,
        },
      ],
      warnings: [
        "Some spider packs patrol fast. Pull each pack back toward the entrance so a patrol can't walk into your fight.",
      ],
    },
    {
      id: "s4",
      title: "South along the left wall",
      kind: "trash",
      text:
        "Keep heading south and hug the left wall to avoid extra fights. When you reach three Ghostly Citizens, turn right into the passage going west.",
      objectives: [
        {
          text: "Crest check: south of the entrance at the fountain, turn right and open the crypt door. A Banshee comes out; look at the wall behind her.",
          quest: "Crest of Lordaeron",
          optional: true,
        },
      ],
      warnings: ["Shrieking Banshees patrol the alley past Witherfang."],
    },
    {
      id: "s5",
      title: "The Baron",
      kind: "boss",
      text:
        "The passage leads to the Baron's arena. Skeletal Soldiers and Mages guard it in packs of three, so clear those first. The Baron, a hook-wielding abomination, blocks a hole in the wall. Loot his head when he dies.",
      bossIds: ["the-baron"],
      objectives: [
        { text: "Alliance: loot the Head of the Baron", quest: "Abominable Creatures" },
        { text: "Horde: loot the Abominable Head and use it to start the quest", quest: "Unending Torment" },
        { text: "Horde: start looting Intact Limbs from every undead you kill", quest: "Light's Justice" },
        { text: "Alliance: loot a Bloodied Insignia from the undead and use it to start the quest", quest: "Bloodied Insignia" },
      ],
    },
    {
      id: "s6",
      title: "Over the wall",
      kind: "travel",
      text:
        "You leave the arena over the wall behind the Baron, using the broken pillar beside it as a step. Hunters and warlocks: dismiss your pet first and summon it again on the other side.",
      shortcuts: [
        {
          kind: "jump",
          text: "Hop up on the broken pillar behind the Baron and jump the wall from there. This is the way forward.",
        },
      ],
    },
    {
      id: "s7",
      title: "Lordamere Overlook",
      kind: "trash",
      text:
        "Go forward and a little right. You'll see a graveyard with a summoning circle behind a metal fence. The last boss waits there, but you have to loop around the dungeon to reach him, so keep to the right side and fight through the undead. Horde: watch for the rare Lordaeron Captain, which sometimes spawns on the west side of the dungeon.",
      bossIds: ["lordaeron-captain"],
      warnings: [
        "Flesh Golems patrol here. They hit hard and knock people back, sometimes into another pack.",
        "Ghoul packs of 3–4 stand close together and hit hard. Pull one pack at a time and kill the Ragged Ghoul first.",
      ],
    },
    {
      id: "s8",
      title: "Burned house: Viktor the Vile",
      kind: "event",
      text:
        "Past the graveyard, a corridor on your right leads into a courtyard. Walk a little past that corridor to a burned-down house. Clear around it, get everyone to full mana, then click the fireplace. Five waves of undead come first, then Viktor.",
      bossIds: ["viktor-the-vile"],
      optional: true,
      warnings: ["There's almost no time to drink between waves. Healers, spend your mana carefully."],
    },
    {
      id: "s9",
      title: "Market Square: The Abandoned",
      kind: "event",
      text:
        "Go back to that corridor and into the courtyard, Market Square. A statue with glowing eyes starts a wave event here: three waves of undead, then The Abandoned. Drink to full before you go in. The undead come from corridors on both sides, so the tank stands where both groups reach him first.",
      bossIds: ["the-abandoned"],
      warnings: ["Undead sometimes get stuck in a corridor and the event stops. Go and pull them to keep it moving."],
    },
    {
      id: "s10",
      title: "Stair tower and window",
      kind: "travel",
      text:
        "Leave the square past the narrow stairs that climb upward. Exit on the far side, turn right and jump through the large window.",
      objectives: [
        {
          text: "Crest check: climb the tower right after The Abandoned and look at the outside wall at the top",
          quest: "Crest of Lordaeron",
          optional: true,
        },
      ],
      shortcuts: [
        {
          kind: "jump",
          text: "Turn right after the stair area and jump through the large window. It drops you into Bjork's area.",
        },
      ],
      warnings: ["Stone Watchers on the upper floors and rooftops look like statues until you get close."],
    },
    {
      id: "s11",
      title: "Bjork",
      kind: "boss",
      text:
        "You land in an area full of undead, with Bjork on patrol. Clear the packs around his path before you pull him. The ghouls here are deadly if they join.",
      bossIds: ["bjork"],
      objectives: [
        {
          text: "Crest check: on the floor under the stairs in the tower to the right of Bjork's patrol",
          quest: "Crest of Lordaeron",
          optional: true,
        },
        { text: "Crest check: on the wall behind Bjork's patrol area", quest: "Crest of Lordaeron", optional: true },
      ],
    },
    {
      id: "s12",
      title: "Rath'mael's graveyard",
      kind: "boss",
      text:
        "From Bjork, go straight south to the fenced graveyard you saw earlier. Kill the loose undead, then fight Rath'mael inside the fence.",
      bossIds: ["rathmael"],
      objectives: [{ text: "Horde: kill Rath'mael", quest: "The Wrath of Rath'mael" }],
    },
    {
      id: "s13",
      title: "Edward Heartweaver",
      kind: "travel",
      text:
        "Walk to the west side of the graveyard. A pack of ghouls stands near a gravestone, and Edward Heartweaver's body lies next to them. Clear the ghouls and walk up to the body.",
      objectives: [
        { text: "Horde: walk up to Edward's body (no click needed)", quest: "A Frightened Request" },
        { text: "Alliance: click the Crumpled Paper by the body", quest: "Remember That I Love You" },
        { text: "Finish collecting 25 Intact Limbs", quest: "Light's Justice" },
        { text: "Finish collecting 10 Bloodied Insignias", quest: "Bloodied Insignia" },
      ],
    },
    {
      id: "s14",
      title: "Walk out",
      kind: "exit",
      text:
        "Alliance: run back to the entrance instead of using your Hearthstone, and give Captain Truman the Baron's head. Everyone else can hearth. The other turn-ins are in Undercity, Tirisfal, Silverpine and Stormwind.",
      objectives: [
        { text: "Alliance: turn in Abominable Creatures to Captain Truman", quest: "Abominable Creatures" },
        { text: "Horde: turn in Light's Justice to Morbin Lightbane (Undercity)", quest: "Light's Justice" },
        { text: "Horde: turn in The New Plague to Theodore Griffs (Undercity)", quest: "The New Plague" },
        { text: "Horde: turn in The Wrath of Rath'mael to Deathguard Kristof (Tirisfal)", quest: "The Wrath of Rath'mael" },
        { text: "Horde: turn in A Frightened Request to Tabitha Heartweaver (Silverpine)", quest: "A Frightened Request" },
        { text: "Horde: bring the head to Master Apothecary Faranell (Undercity)", quest: "Unending Torment" },
        {
          text: "Turn in the crest: Oran Snakewrithe in Undercity (Horde) or Lady Dena Kennedy in Stormwind (Alliance)",
          quest: "Crest of Lordaeron",
        },
        { text: "Alliance: turn in Bloodied Insignia to General Marcus Jonathan (Stormwind)", quest: "Bloodied Insignia" },
        {
          text: "Alliance: bring the letter to Orphan Matron Nightingale (Stormwind)",
          quest: "Remember That I Love You",
        },
      ],
    },
  ],

  bosses: [
    {
      id: "witherfang",
      name: "Witherfang",
      creatureType: "Beast (spider)",
      kind: "boss",
      location: "Patrols King's Alley near the entrance with its Broodlings",
      summary: "A giant spider that poisons the tank. Easy, especially if you pull it without its Broodlings.",
      abilities: [
        {
          name: "Leech Poison",
          description: "A poison on the tank.",
          danger: "low",
          counter: "Cure it if anyone can. If not, just heal through it.",
        },
      ],
      adds: "A few Broodlings walk with it. Right now they don't join if you pull Witherfang from range.",
      strategy: [
        "Clear the small spider packs along its path.",
        "Pull Witherfang from range as it walks by, so the Broodlings stay behind.",
        "If the Broodlings come anyway, kill them first, then the boss.",
        "Horde: loot the Highly Toxic Strain for 'The New Plague'.",
      ],
    },
    {
      id: "the-baron",
      name: "The Baron",
      creatureType: "Undead (abomination)",
      kind: "boss",
      location: "His own arena down the passage west of the three Ghostly Citizens, guarding a hole in the wall",
      summary: "A hook-wielding abomination whose knockout stuns the tank and sends him after someone else.",
      abilities: [
        {
          name: "Knockout",
          description:
            "A huge hit that takes nearly half the tank's health, knocks them back and stuns them for a few seconds. While the tank is stunned, he usually goes after another player.",
          danger: "high",
          counter:
            "Keep the tank's back to a wall and their health near full. Whoever he turns to can kite him (keep running so he can't hit you), drop threat (use an ability that makes him lose interest), or take a few hits until the tank is back.",
        },
        {
          name: "Cone and area swings",
          description: "His attacks hit everyone in front of him and everyone in melee range.",
          danger: "medium",
          counter: "Melee stand behind him. Ranged keep away from him and from each other.",
        },
      ],
      strategy: [
        "Clear the Skeletal Soldier and Mage packs around the arena first.",
        "Tank him with your back against a wall so the knockback can't throw you into another pack.",
        "Melee stay behind him. Ranged spread out, so if he runs to someone during the stun, his swings hit only that one person.",
        "He can be stunned. Use stuns to cover the moments the tank is knocked out.",
        "Loot his head: Horde get the Abominable Head, Alliance the Head of the Baron.",
      ],
      roles: {
        tank: "Stay near full health. The knockout takes about half of it and then stuns you.",
        healer: "Top the tank up before each knockout, then heal whoever he turns to while the tank is stunned.",
      },
    },
    {
      id: "viktor-the-vile",
      name: "Viktor the Vile",
      creatureType: "Undead (ghoul)",
      kind: "event",
      location: "Burned-down house past Rath'mael's graveyard, southwest of Lordamere Overlook",
      summary: "A big ghoul at the end of a wave event. He's simple; the five waves before him are what drain your group.",
      trigger: "Click the fireplace in the burned-down house. Five waves of undead attack, and Viktor arrives with the sixth.",
      abilities: [
        {
          name: "Leech Poison",
          description: "The same tank poison Witherfang uses.",
          danger: "low",
          counter: "Cure it if you can. If not, heal through it.",
        },
      ],
      adds: "Five waves of undead before he shows up.",
      strategy: [
        "Clear around the house and start at full mana.",
        "Fight the waves next to the house. There's little time between them, so DPS kill fast and healers spend mana carefully.",
        "Viktor hits hard, so the tank grabs him the moment he appears.",
        "After that it's tank and spank: the tank holds him and everyone else just attacks.",
      ],
    },
    {
      id: "the-abandoned",
      name: "The Abandoned",
      creatureType: "Undead (ghost)",
      kind: "event",
      location: "Steps out of the statue with glowing eyes in Market Square",
      summary: "A big frost-casting ghost at the end of a wave event. Interrupt his Drain Life and beat him down.",
      trigger:
        "The statue with glowing eyes in Market Square starts the event (you click it, or it may start as you walk in). Three waves of undead come first, and he appears with the fourth.",
      abilities: [
        {
          name: "Frost Armor",
          description: "A buff you can't dispel. Melee players who hit him get chilled (slowed).",
          danger: "low",
          counter: "Nothing to do but keep hitting.",
        },
        {
          name: "Frost Nova",
          description: "Freezes everyone close to him in place for a short time.",
          danger: "medium",
          counter: "You can't stop it. Ranged players and the healer stay out of melee range.",
        },
        {
          name: "Drain Life",
          description: "A channeled spell on the tank that drains health.",
          danger: "medium",
          counter: "Save an interrupt for it, or stun him as the cast starts.",
        },
      ],
      adds: "Three waves of undead from the corridors on both sides of the square.",
      strategy: [
        "Drink to full before you go near the statue.",
        "The tank stands where the undead from both corridors reach him first.",
        "If a wave stops coming, go into the corridors and pull the stuck undead.",
        "When The Abandoned appears, interrupt or stun Drain Life and burn him down.",
      ],
    },
    {
      id: "bjork",
      name: "Bjork",
      kind: "boss",
      location: "Patrols the area you drop into through the large window, late in the dungeon",
      summary: "A simple fight with one trick: a short Anti-Magic Shield that blocks spells.",
      abilities: [
        {
          name: "Anti-Magic Shield",
          description: "A big green bubble that makes him immune to spells for about 3 seconds.",
          danger: "low",
          counter: "Casters hold their spells until it fades. Physical attacks still work.",
        },
      ],
      strategy: [
        "Clear the undead around his patrol first. The ghouls here hit very hard if they join.",
        "Pull him to a cleared spot and tank and spank him.",
        "When the green bubble is up, casters wait the few seconds it lasts.",
      ],
    },
    {
      id: "rathmael",
      name: "Rath'mael",
      creatureType: "Undead (skeletal mage)",
      kind: "final",
      location: "Inside the fenced part of the graveyard, on the summoning circle",
      summary: "A skeleton mage whose Flamestrike burns the tank and everyone near him. Interrupt it and he's easy.",
      abilities: [
        {
          name: "Flamestrike",
          description:
            "A fire spell on the ground under him and the tank. If it goes off, everyone in melee range takes a big chunk of damage.",
          danger: "medium",
          counter: "Interrupt or stun the cast. If it lands, step out, and the tank drags him out of the fire.",
        },
      ],
      strategy: [
        "Clear the loose undead in the graveyard first.",
        "Interrupt or stun every Flamestrike you can.",
        "If one goes off, step out of the fire. The tank moves him to a clean spot after each cast.",
        "Ranged stay away from the tank so the fire only ever reaches melee.",
      ],
    },
    {
      id: "lordaeron-captain",
      name: "Lordaeron Captain",
      kind: "rare",
      location: "Rare spawn on the west side of the dungeon (small chance)",
      summary: "A rare that only Horde can fight. Alliance characters can't attack it.",
      abilities: [],
      strategy: ["Make sure no leftover trash is close by.", "Then just tank and spank it."],
    },
  ],

  dangers: [
    {
      name: "King's Alley spiders",
      where: "Near the entrance, around Witherfang",
      threat: "Poisonous spiders in groups, plus fast patrols that can walk into your fight.",
      counter: "Pull one pack at a time and drag it back toward the entrance.",
    },
    {
      name: "Skeletal Mage",
      where: "Around the Baron and among the later undead",
      threat: "Puts Frost Armor on itself, which makes it slower to kill.",
      counter: "Dispel the Frost Armor if anyone can.",
    },
    {
      name: "Wailing Banshee",
      threat: "Curses a player so they miss more often.",
      counter: "Remove the curse if you can, or just play through it.",
    },
    {
      name: "Flesh Golem",
      where: "Patrols Lordamere Overlook",
      threat: "Hits hard and knocks players back, sometimes into another pack.",
      counter: "Fight it with the tank's back to a wall, away from other packs.",
    },
    {
      name: "Living Monstrosity",
      threat: "Another very hard hitter.",
      counter: "Pull it on its own and kill it fast.",
    },
    {
      name: "Ghoul and Ragged Ghoul",
      where: "Packs of 3–4 in the back half of the dungeon, including around Bjork",
      threat: "Heavy damage, and the packs stand so close together that it's easy to pull two at once.",
      counter: "Pull carefully, one pack at a time. Kill the Ragged Ghoul first.",
    },
    {
      name: "Stone Watcher",
      where: "Upper floors and rooftops",
      threat:
        "Gargoyles that pose as statues until you get close. During the fight they turn to stone (Stone Slumber), become immune to physical damage and heal up.",
      counter: "Hit them with spells while they're stone. Melee can wait it out.",
    },
  ],

  loot: [
    { itemId: 271201, name: "Atrophic Girdle", slot: "Waist", type: "Mail", source: { kind: "boss", bossId: "witherfang" } },
    { itemId: 271203, name: "Segmented Spider Leg", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "witherfang" } },
    { itemId: 271202, name: "Witherbite Bracers", slot: "Wrist", type: "Leather", source: { kind: "boss", bossId: "witherfang" } },
    { itemId: 271205, name: "Abomination Bones", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "the-baron" } },
    { itemId: 271206, name: "Leftover Abomination Skin", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "the-baron" } },
    { itemId: 271204, name: "Meathook Slicer", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "the-baron" } },
    { itemId: 271212, name: "Bloodied Chestwraps", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "viktor-the-vile" } },
    { itemId: 271218, name: "Vileblood Scimitar", slot: "One-Hand", type: "Sword", source: { kind: "boss", bossId: "viktor-the-vile" } },
    { itemId: 271211, name: "Vilewalkers", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "viktor-the-vile" } },
    { itemId: 271208, name: "Grip of Fear", slot: "Hands", type: "Mail", source: { kind: "boss", bossId: "the-abandoned" } },
    { itemId: 271207, name: "Rotmender's Leggings", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "the-abandoned" } },
    { itemId: 271216, name: "Scepter of the Abandoned", slot: "Main Hand", type: "Mace", source: { kind: "boss", bossId: "the-abandoned" } },
    { itemId: 271209, name: "Bonerust Leggings", slot: "Legs", type: "Mail", source: { kind: "boss", bossId: "bjork" } },
    { itemId: 271217, name: "Corpse Chopper", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "bjork" } },
    { itemId: 271210, name: "Tuskwrap Belt", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "bjork" } },
    { itemId: 273085, name: "Blueprint: Fermenter", slot: "Recipe", type: "Alchemy", source: { kind: "boss", bossId: "rathmael" } },
    { itemId: 271215, name: "Coldspire Staff", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "rathmael" } },
    { itemId: 271213, name: "Mirror of Rath'mael", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "rathmael" } },
    { itemId: 271214, name: "Rotmender's Treads", slot: "Feet", type: "Cloth", source: { kind: "boss", bossId: "rathmael" } },
    { itemId: 286981, name: "Death Bindings", slot: "Wrist", type: "Mail", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286978, name: "Rotmender's Garb", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286979, name: "Rotmender's Gloves", slot: "Hands", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286980, name: "Rotmender's Sash", slot: "Waist", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286977, name: "Sword of the Fallen", slot: "Two-Hand", type: "Sword", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
  ],

  tips: [
    {
      role: "all",
      text: "Horde: collect your four outside quests before the run. The New Plague and The Wrath of Rath'mael need short pre-quest chains, so start those early.",
    },
    { role: "all", text: "If anyone gets Ghoul Plague, cure it right away. Otherwise it slows you and cuts your damage for 30 minutes." },
    { role: "healer", text: "Mana runs out fast here. Ask for a drink before big pulls and before each wave event." },
    { role: "tank", text: "Pull packs back to ground you've already cleared. Patrols cross this dungeon all the time." },
    {
      role: "dps",
      text: "When a Stone Watcher turns to stone, it ignores physical damage and heals. Casters, that's your moment to hit it with spells.",
    },
  ],

  sources: [
    {
      label: "Warcraft Tavern: The Ruins of Lordaeron guide",
      url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron/",
    },
    {
      label: "Warcraft Tavern: The Ruins of Lordaeron quests",
      url: "https://www.warcrafttavern.com/forever/guides/the-ruins-of-lordaeron-quests/",
    },
    { label: "Method: Ruins of Lordaeron guide", url: "https://www.method.gg/wow-forever/dungeons/ruins-of-lordaeron" },
    { label: "Wowhead: Crest of Lordaeron (Alliance quest ID)", url: "https://www.wowhead.com/forever/quest=95189" },
    { label: "Wowhead: Crest of Lordaeron (Horde quest ID)", url: "https://www.wowhead.com/forever/quest=95204" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
