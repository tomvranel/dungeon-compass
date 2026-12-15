import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "scarlet-monastery-graveyard",
  name: "Scarlet Monastery: Graveyard",
  abbr: "SM GY",
  isNew: false,
  complex: { slug: "scarlet-monastery", name: "Scarlet Monastery", wing: "Graveyard" },
  levels: { min: 30, max: 38, bosses: "32-34" },
  zone: "Tirisfal Glades",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "A Scarlet torture chamber, an open graveyard and a crypt",
  estMinutes: [25, 40],
  newPlayerDifficulty: 2,
  questFaction: "horde",
  summary:
    "The first wing of the Scarlet Crusade's monastery, where the Crusade tortures prisoners and fights the undead in its own graveyard. It's the shortest and lowest-level wing, and you don't need a key to get in.",
  atAGlance: [
    "Take the left-most portal in the monastery's entry hall. No key needed, so most players start their Scarlet Monastery runs here.",
    "Short and simple: a torture chamber with Interrogator Vishas, an open graveyard full of undead, then Bloodmage Thalnos at the bottom of a crypt.",
    "Horde has two quests here, and one starts inside from Vorrel Sengutz on a torture rack. Alliance has no group quests in this wing.",
    "Scarlet Crusaders run away at low health and come back with another pack. Stun, slow or finish off anyone who flees.",
    "A rare may be up in the graveyard. Azshir the Sleepless is the dangerous one, because his fear can send you running into other packs.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill Bloodmage Thalnos.",
  },
  tags: ["multi-wing", "rare-spawn"],

  gettingThere: {
    entrance: {
      zone: "Tirisfal Glades",
      subzone: "Scarlet Monastery",
      description:
        "The monastery stands in the far north-east corner of Tirisfal Glades. Walk into the main building. Four portals line the entry hall, and from left to right they are Graveyard, Cathedral, Armory and Library. The Graveyard is the open one furthest to the left.",
    },
    flightPaths: {
      alliance: "Southshore, Hillsbrad Foothills (or Dalaran, if you've unlocked it)",
      horde: "Undercity",
    },
    routes: [
      {
        faction: "alliance",
        from: "Southshore, Hillsbrad Foothills",
        steps: [
          "Head north from Southshore to Dalaran. If you already have Dalaran unlocked, start there instead.",
          "Go around the outside of Dalaran to the shore of Lordamere Lake.",
          "Swim or follow the shore around the lake until you reach the border between Silverpine Forest and Tirisfal Glades, then climb out.",
          "Use the road to get past the Undercity, keeping well away from the city itself.",
          "Keep going north-east through Tirisfal Glades to the monastery in the far corner of the zone.",
          "Inside the main building, take the left-most portal.",
        ],
      },
      {
        faction: "horde",
        from: "Undercity",
        steps: [
          "Get to the Undercity. From Orgrimmar, take the zeppelin to Tirisfal Glades.",
          "Leave the Undercity (or the zeppelin tower) and head north-east through Tirisfal Glades.",
          "The monastery is in the far north-east corner of the zone. Inside the main building, take the left-most portal.",
        ],
      },
    ],
    warnings: [
      "Alliance: Tirisfal Glades is Forsaken land. Keep away from the Undercity and the town of Brill, where the guards will attack you.",
    ],
  },

  requirements: [],

  mechanics: [
    {
      kind: "item",
      title: "Graveyard Echo (Scarlet Banner puzzle)",
      description:
        "One of the four Echoes for the Scarlet Banner puzzle is here. Halfway through the graveyard, on your left before the crypt, click the grave inside a small fenced area near the south mausoleum. You use the Echoes later at four statues in the Library wing.",
      stepId: "s4",
      optional: true,
    },
  ],

  quests: [
    {
      id: 1051,
      name: "Vorrel's Revenge",
      faction: "horde",
      minLevel: 25,
      giver: "Vorrel Sengutz, strapped to a torture rack in Interrogator Vishas' room",
      giverNpcId: 3981,
      startsInside: true,
      shareable: true,
      objectives: [
        "Kill Nancy Vishas at her house on the Misty Shore in Alterac Mountains and take Vorrel's Wedding Ring",
        "Bring the ring to Monika Sengutz",
      ],
      turnIn: "Monika Sengutz, Tarren Mill, Hillsbrad Foothills",
      xp: 3300,
      notes:
        "Only the pickup is in the dungeon. Nancy is a level 33 elite and Grandpa Vishas, a level 34 elite, stays inside the house. Wait for Nancy to walk out to the dock and fight her there, away from him.",
    },
    {
      id: 1113,
      name: "Hearts of Zeal",
      faction: "horde",
      minLevel: 30,
      giver: "Master Apothecary Faranell, The Apothecarium, Undercity",
      giverNpcId: 2055,
      shareable: false,
      prerequisite: "Finish 'Going, Going, Guano!' (a Razorfen Kraul quest) for the same NPC first.",
      objectives: ["Collect 20 Hearts of Zeal from Scarlet Crusaders"],
      turnIn: "Master Apothecary Faranell",
      xp: 7850,
      notes:
        "Hearts drop from the Scarlet humans in every wing and outside the monastery. In this wing the Crusaders are only in the first rooms, so expect to finish it in another wing.",
    },
    {
      name: "The Eye of Bhossca",
      faction: "both",
      minLevel: 25,
      giver: "A Dead Drop in Silverpine Forest (rogue class quest)",
      shareable: false,
      prerequisite: "Rogues only. Finish The Horn of Xelthos, the first job in the rogue weapon chain.",
      objectives: [
        "Sneak into Scarlet Monastery alone and steal the Eye of Bhossca from the Padlocked Reliquary in the Library wing",
        "Bring it back to the Dead Drop in Silverpine Forest",
      ],
      turnIn: "The Dead Drop in Silverpine Forest",
      xp: 3450,
      notes:
        "A solo infiltration in a Scarlet disguise, and part of it takes place in this wing. It fails if you enter as a group, so do it on your own and not during a group run.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Monastery entry hall",
      kind: "entrance",
      text:
        "Walk into the monastery's main building. The Graveyard is the open portal furthest to the left, so no key is needed. Horde: grab Hearts of Zeal in the Undercity before you come.",
      objectives: [
        { text: "(Horde) Accept Hearts of Zeal from Master Apothecary Faranell in the Undercity", quest: "Hearts of Zeal" },
      ],
    },
    {
      id: "s2",
      title: "Torture chamber",
      kind: "trash",
      text:
        "A narrow hallway leads into a crowded torture chamber full of Scarlet Crusaders. Clear the packs one at a time. Kill Scarlet Scryers first, since they put people to sleep.",
      objectives: [{ text: "Loot Hearts of Zeal from the Crusaders", quest: "Hearts of Zeal" }],
      warnings: [
        "Crusaders flee at low health and can bring another pack back with them. Stun or kill them before they get away.",
        "Interrogator Vishas is in this room. Clear the packs around him before you pull him, or the fight turns into a mess.",
      ],
    },
    {
      id: "s3",
      title: "Interrogator Vishas",
      kind: "boss",
      text:
        "With the room clear, pull Vishas and his helper. Afterwards, Horde players talk to Vorrel Sengutz, the prisoner on one of the torture racks, to start his quest.",
      bossIds: ["interrogator-vishas"],
      objectives: [{ text: "(Horde) Talk to Vorrel Sengutz on the torture rack", quest: "Vorrel's Revenge" }],
    },
    {
      id: "s4",
      title: "The graveyard",
      kind: "trash",
      text:
        "Take the next hallway out into a large open graveyard packed with undead. Follow the path to the crypt at the far end, clearing as you go.",
      objectives: [
        {
          text: "Scarlet Banner hunters: click the grave in the fenced area near the south mausoleum, on your left, for the Graveyard Echo",
          optional: true,
        },
      ],
      warnings: [
        "Anguished Dead cast Veil of Shadow, which cuts healing on the target by 75%. Interrupt it or remove the curse, especially on the tank.",
        "Haunting Phantasms summon Illusionary Phantasms. They die in one hit, so kill them as soon as they show up.",
      ],
    },
    {
      id: "s5",
      title: "Graveyard rare (if up)",
      kind: "boss",
      text:
        "A rare may be waiting in the graveyard: Azshir the Sleepless, the Fallen Champion or Ironspine. One spot it can appear is the fenced area near the south mausoleum. Clear everything around it before you pull.",
      bossIds: ["azshir-the-sleepless", "fallen-champion", "ironspine"],
      optional: true,
    },
    {
      id: "s6",
      title: "Into the crypt",
      kind: "trash",
      text:
        "At the far end of the graveyard path, enter the crypt and work your way down. You have to clear it all the way to the bottom to reach the boss.",
    },
    {
      id: "s7",
      title: "Bloodmage Thalnos",
      kind: "boss",
      text:
        "Thalnos waits alone at the very bottom of the crypt. Ranged players and the healer should stand as far from him as the room allows before the pull.",
      bossIds: ["bloodmage-thalnos"],
    },
    {
      id: "s8",
      title: "Walk out",
      kind: "exit",
      text:
        "Walk out or use your Hearthstone. Vorrel's Revenge goes on outside: Nancy Vishas is in Alterac Mountains and the turn-in is at Tarren Mill.",
      objectives: [
        {
          text: "Take Vorrel's Wedding Ring from Nancy Vishas and give it to Monika Sengutz at Tarren Mill",
          quest: "Vorrel's Revenge",
        },
      ],
    },
  ],

  bosses: [
    {
      id: "interrogator-vishas",
      name: "Interrogator Vishas",
      level: "32 Elite",
      creatureType: "Humanoid (Scarlet Crusade)",
      kind: "boss",
      location: "The torture chamber at the start of the wing",
      summary:
        "A Scarlet torturer with one helper. The danger is pulling the other packs in his room, not Vishas himself.",
      abilities: [
        {
          name: "Immolate",
          description: "An instant fire spell that keeps burning his target for a while. It hurts.",
          danger: "medium",
          counter: "Keep him on the tank so the burn only hits the tank, and keep the tank topped up.",
        },
      ],
      adds: "One helper: either a Scarlet Torturer (melee, with a damage-over-time effect) or a Scarlet Scryer.",
      strategy: [
        "Clear the other packs in the torture chamber first.",
        "Pull him and kill his helper first.",
        "Then burn Vishas down while the tank holds him.",
      ],
      roles: {
        tank: "Use area threat to grab both the helper and Vishas, and mark the helper as the first kill.",
        healer: "Watch the tank's health while Immolate ticks, and be ready to save a DPS who pulls threat.",
      },
    },
    {
      id: "bloodmage-thalnos",
      name: "Bloodmage Thalnos",
      level: "34 Elite",
      creatureType: "Undead",
      kind: "final",
      location: "The bottom of the crypt at the end of the graveyard",
      summary: "A shadow and fire caster who burns anyone standing close to him.",
      abilities: [
        {
          name: "Shadow Bolt",
          description: "A shadow nuke on his target.",
          danger: "medium",
          counter:
            "Try to interrupt it. The guides disagree on whether it can be interrupted, so if your kick doesn't work, just heal through it.",
        },
        {
          name: "Flame Spike",
          description: "A fire blast on an area that hits hard and leaves a burn behind.",
          danger: "medium",
          counter: "Step out of it right away. Healers, top up anyone who got caught.",
        },
        {
          name: "Fire Nova",
          description: "Pulses of fire damage around him.",
          danger: "medium",
          counter: "Ranged and the healer stay far away. Melee step out if their health drops.",
        },
        {
          name: "Flame Shock",
          description: "Another fire spell on a player.",
          danger: "low",
          counter: "Heal through it.",
        },
      ],
      strategy: [
        "Clear the whole crypt on the way down. He has no helpers.",
        "Tank him where he stands. Ranged and the healer stay at the far edge of the room.",
        "Move out of Flame Spike as soon as it lands.",
        "Interrupt Shadow Bolt if your interrupt works on it, and burn him down.",
      ],
      roles: {
        healer: "Stand as far from him as you can so the fire can't reach you.",
        dps: "Melee: if you get low, step away for a moment. Everyone near him takes fire damage.",
      },
    },
    {
      id: "azshir-the-sleepless",
      name: "Azshir the Sleepless",
      kind: "rare",
      location: "Can spawn in the open graveyard",
      summary: "The most dangerous of the three graveyard rares: he fears, curses and drains health.",
      abilities: [
        {
          name: "Terrify",
          description: "Sends a player running in fear for 4 seconds.",
          danger: "medium",
          counter: "Clear every nearby pack first, so a feared player has nothing to run into.",
        },
        {
          name: "Call of the Grave",
          description:
            "A curse that deals damage when it ends, 1 minute after it lands. It still goes off if Azshir is already dead.",
          danger: "medium",
          counter: "Remove the curse, or keep that player topped up until it goes off.",
        },
        {
          name: "Soul Siphon",
          description: "Drains health from his target and the player standing closest to them, and heals himself.",
          danger: "medium",
          counter: "Interrupt it. Have your sturdiest non-tank stand near the tank so a squishy player doesn't get drained.",
        },
      ],
      strategy: [
        "Clear all the undead around him before you pull.",
        "Tank him away from the healer and ranged players.",
        "Interrupt Soul Siphon.",
        "Remove Call of the Grave, or watch the timer on it, even after he dies.",
      ],
    },
    {
      id: "fallen-champion",
      name: "Fallen Champion",
      kind: "rare",
      location: "Can spawn in the open graveyard",
      summary: "A simple melee rare whose Cleave hits whoever stands next to the tank.",
      abilities: [
        {
          name: "Cleave",
          description: "Hits his target and the closest other player in melee range.",
          danger: "medium",
          counter: "The tank turns him away from the group. Melee stand behind him, as far from the tank as possible.",
        },
      ],
      strategy: [
        "Tank him facing away from everyone else.",
        "Melee attack from behind.",
        "The healer keeps everyone topped up. It's a straight fight.",
      ],
    },
    {
      id: "ironspine",
      name: "Ironspine",
      kind: "rare",
      location: "Can spawn in the open graveyard",
      summary: "A rare that weakens physical attackers and poisons everyone near him.",
      abilities: [
        {
          name: "Curse of Weakness",
          description: "A curse that lowers the physical damage of its target.",
          danger: "low",
          counter: "Remove it from the tank and physical damage dealers. Ignore it on casters.",
        },
        {
          name: "Poison Cloud",
          description: "Heavy poison damage every 5 seconds to everyone close to him.",
          danger: "medium",
          counter: "Ranged and the healer stay far away. The tank drags him out of any cloud so melee can stay on him.",
        },
      ],
      strategy: [
        "Tank him away from the group and out of any Poison Cloud.",
        "Ranged and the healer keep their distance.",
        "Remove Curse of Weakness from the tank and physical damage dealers.",
      ],
    },
  ],

  dangers: [
    {
      name: "Scarlet Scryer",
      where: "Torture chamber",
      threat: "Puts a player to sleep for 20 seconds and casts Shadow Bolt.",
      counter:
        "Kill Scryers first. Sleep is a magic effect, so a priest or paladin can dispel it. Interrupt Shadow Bolt, or line-of-sight (LoS) pull them: hide behind a corner so they walk to you.",
    },
    {
      name: "Anguished Dead",
      where: "The graveyard",
      threat: "Veil of Shadow cuts healing on its target by 75%.",
      counter: "Interrupt the cast or remove it as a curse. Keep it off the tank.",
    },
    {
      name: "Haunting Phantasm",
      where: "The graveyard",
      threat: "Summons Illusionary Phantasms that add extra melee damage.",
      counter: "The Phantasms die in one hit, so kill them as they appear.",
    },
    {
      name: "Fleeing Crusaders",
      where: "Every Scarlet pack",
      threat: "Almost every Scarlet enemy runs away at low health and can bring another pack back with it.",
      counter: "Stun, slow or burst down anyone who starts to run.",
    },
  ],

  loot: [
    { itemId: 7683, name: "Bloody Brass Knuckles", slot: "One-Hand", type: "Fist Weapon", source: { kind: "boss", bossId: "interrogator-vishas" } },
    { itemId: 274290, name: "Painwalker Buckler", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "interrogator-vishas" } },
    { itemId: 7682, name: "Torturing Poker", slot: "One-Hand", type: "Dagger", source: { kind: "boss", bossId: "interrogator-vishas" } },
    { itemId: 7684, name: "Bloodmage Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "bloodmage-thalnos" } },
    { itemId: 7685, name: "Orb of the Forgotten Seer", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "bloodmage-thalnos" } },
    { itemId: 274291, name: "Polished Skullcap", slot: "Head", type: "Mail", source: { kind: "boss", bossId: "bloodmage-thalnos" } },
    { itemId: 7709, name: "Blighted Leggings", slot: "Legs", type: "Cloth", source: { kind: "boss", bossId: "azshir-the-sleepless" } },
    { itemId: 7731, name: "Ghostshard Talisman", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "azshir-the-sleepless" } },
    { itemId: 7708, name: "Necrotic Wand", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "azshir-the-sleepless" } },
    { itemId: 7690, name: "Ebon Vise", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "fallen-champion" } },
    { itemId: 7691, name: "Embalmed Shroud", slot: "Head", type: "Cloth", source: { kind: "boss", bossId: "fallen-champion" } },
    { itemId: 7689, name: "Morbid Dawn", slot: "Two-Hand", type: "Sword", source: { kind: "boss", bossId: "fallen-champion" } },
    { itemId: 7686, name: "Ironspine's Eye", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "ironspine" } },
    { itemId: 7687, name: "Ironspine's Fist", slot: "One-Hand", type: "Mace", source: { kind: "boss", bossId: "ironspine" } },
    { itemId: 7688, name: "Ironspine's Ribcage", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "ironspine" } },
    { itemId: 7759, name: "Archon Chestpiece", slot: "Chest", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7728, name: "Beguiler Robes", slot: "Chest", type: "Cloth", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7729, name: "Chesterfall Musket", slot: "Ranged", type: "Gun", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7730, name: "Cobalt Crusher", slot: "Two-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7736, name: "Fight Club", slot: "One-Hand", type: "Mace", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7755, name: "Flintrock Shoulders", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 2262, name: "Mark of Kern", slot: "Finger", type: "Ring", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7758, name: "Ruthless Shiv", slot: "Two-Hand", type: "Polearm", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10329, name: "Scarlet Belt", slot: "Waist", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10332, name: "Scarlet Boots", slot: "Feet", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10330, name: "Scarlet Leggings", slot: "Legs", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 10333, name: "Scarlet Wristguards", slot: "Wrist", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 23169, name: "Scorn's Icy Choker", slot: "Neck", type: "Amulet", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 5756, name: "Sliverblade", slot: "One-Hand", type: "Dagger", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7761, name: "Steelclaw Reaver", slot: "Main Hand", type: "Axe", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 5819, name: "Sunblaze Coif", slot: "Head", type: "Mail", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 1992, name: "Swampchill Fetish", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 8225, name: "Tainted Pierce", slot: "One-Hand", type: "Sword", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7760, name: "Warchief Kilt", slot: "Legs", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7727, name: "Watchman Pauldrons", slot: "Shoulder", type: "Leather", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
    { itemId: 7757, name: "Windweaver Staff", slot: "Two-Hand", type: "Staff", source: { kind: "trash", label: "Zone drop (any Scarlet Monastery wing)" } },
  ],

  tips: [
    {
      role: "all",
      text: "Horde: talk to Vorrel Sengutz even if you came for gear. His quest is shareable and gives an easy chunk of XP.",
    },
    {
      role: "all",
      text: "Priests and paladins: dispel Scryer Sleep. Mages and druids: remove curses like Veil of Shadow, Call of the Grave and Curse of Weakness.",
    },
    {
      role: "tank",
      text: "Pull Scarlet casters around a corner so they come to you instead of casting from range.",
    },
    {
      role: "dps",
      text: "Save a stun or a slow for Crusaders who start to flee. One runner can pull a second pack into the fight.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: Scarlet Monastery overview", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery/" },
    { label: "Warcraft Tavern: Scarlet Monastery quests", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-quests/" },
    { label: "Warcraft Tavern: Scarlet Monastery Graveyard guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-monastery-graveyard/" },
    { label: "Method: Scarlet Monastery Graveyard guide", url: "https://www.method.gg/wow-forever/dungeons/scarlet-monastery-graveyard" },
    { label: "Warcraft Tavern: Scarlet Banner guide", url: "https://www.warcrafttavern.com/forever/guides/scarlet-banner/" },
    {
      label: "Method: How to get the Scarlet Banner",
      url: "https://www.method.gg/wow-forever/how-to-get-the-scarlet-banner-in-wow-forever-and-what-it-does",
    },
    { label: "LFCarry: WoW Forever rogue weapon quest", url: "https://lfcarry.com/guides/wow-forever-rogue-weapon-quest" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
