import type { Dungeon } from "@/lib/types";

const dungeon: Dungeon = {
  slug: "city-of-dalaran",
  name: "City of Dalaran",
  abbr: "CoD",
  isNew: true,
  levels: { min: 28, max: 35 },
  zone: "Alterac Mountains",
  continent: "Eastern Kingdoms",
  groupSize: 5,
  biome: "Undead-infested sewers, then magic-warped city streets",
  newPlayerDifficulty: 3,
  questFaction: "both",
  summary:
    "Dalaran itself as a dungeon: you sneak in through the undead-filled sewers, then fight across the magic-warped streets to the Violet Citadel. It has eight bosses, one of them secret, and Alliance players who finish its quests get invited into the real city.",
  atAGlance: [
    "Someone in the group needs the Dalaran Sewer Key to open the gate. Alliance gets it after a short breadcrumb from Southshore; Horde must finish an attunement chain from Tarren Mill first, which starts at level 30.",
    "After the sewers you can do the street bosses in any order. You just have to end at the Violet Citadel, where Archmage Modera opens a portal to the last boss.",
    "Most damage on the streets is arcane, which warrior and paladin tanks can't block. Mana Phantoms burn mana, so bring interrupts and plenty of water.",
    "One of the eight bosses, Lyn the Ignored, is hidden. You can only summon it with the Tome of Dalaran, which you make from the Black Tome in Arugal's room in Shadowfang Keep.",
    "Starving Arcane and Source of Power need more kills than one run usually gives your group, so expect to come back.",
  ],
  legacy: {
    challenge: "Experienced Spelunker",
    requirement: "Kill the Shade of the Archmage, the last boss.",
  },
  tags: ["key", "attunement", "item-required", "optional-bosses", "event", "shortcut"],

  gettingThere: {
    entrance: {
      zone: "Silverpine Forest",
      subzone: "Dalaran sewer gate, outside the city's northwest side",
      coords: [69.3, 45.6],
      description:
        "Dalaran sits in the Alterac Mountains, but the dungeon starts at a sewer gate outside the city's northwest side, on the Silverpine Forest side of the border. The Image of Archmage Modera stands next to it (68.5, 45.1). Someone in the group needs the Dalaran Sewer Key to open the gate.",
    },
    flightPaths: {
      alliance: "Southshore, Hillsbrad Foothills",
      horde: "The Sepulcher, Silverpine Forest",
    },
    routes: [
      {
        faction: "alliance",
        from: "Southshore",
        steps: [
          "Take An Alarming Request from Emissary Jacques in Southshore's town hall (48.3, 60.1).",
          "Travel north-west from Southshore to Dalaran in the Alterac Mountains.",
          "The sewer gate is outside the city on its northwest side (69.3, 45.6 on the Silverpine Forest map), with the Image of Archmage Modera beside it.",
          "Hand in An Alarming Request to her. She gives you the key and the dungeon quests.",
        ],
      },
      {
        faction: "horde",
        from: "The Sepulcher",
        steps: [
          "Fly to the Sepulcher in Silverpine Forest.",
          "Run east to the sewer gate at 69.3, 45.6, with a short swim on the way. It's much quicker than coming from Tarren Mill.",
          "You need your own Dalaran Sewer Key from the Tarren Mill attunement chain unless someone in your group has one (see Requirements).",
        ],
      },
    ],
    warnings: [
      "Alliance: the gate is on the Silverpine Forest side, a short trip from the Horde's Sepulcher. On PvP realms, expect company.",
    ],
  },

  requirements: [
    {
      kind: "key",
      name: "Dalaran Sewer Key",
      itemId: 277507,
      mandatory: true,
      unlocks: "The sewer gate, the normal way into the dungeon. At least one player in the group needs it.",
      howToGet:
        "Alliance: take An Alarming Request from Emissary Jacques in Southshore (48.3, 60.1) and hand it in to the Image of Archmage Modera at the sewer gate (68.5, 45.1). She gives you the key with her quests. Horde: finish the attunement chain below, and Modera hands you the key along with Heart of Disruption.",
    },
    {
      kind: "attunement",
      name: "Horde attunement: Magus Wordeen Voidglare's chain",
      mandatory: false,
      unlocks: "Your own Dalaran Sewer Key and the Horde version of Heart of Disruption.",
      howToGet:
        "From level 30, see Magus Wordeen Voidglare in Tarren Mill, Hillsbrad (61.5, 20.9). (1) Key to the City: get the Grimy Key from the Warden's Footlocker on the ground floor of the house outside the Lordamere Internment Camp fence, Alterac Mountains (16.7, 89.3), guarded by Warden Belamoore. He also offers Prison Break In for the same camp: the four Bloodstone pieces drop from Dermot and Alina (roofless house, 18.4, 91.4), Ricter (the yard in front, 19.5, 91.2) and Kegan Darkmar (upstairs in the footlocker house). One guide treats both quests as one step, another calls Prison Break In optional. (2) Dalaran Patrols: kill 6 Dalaran Summoners and 8 Elemental Slaves at the Old Dalaran Ruins (26.0, 61.8). (3) Blood in the Streets: talk to the Image of Archmage Modera at the sewer gate (68.5, 45.1). You don't need Stone Tokens or Bracers of Binding from Keeper Bel'varil.",
    },
    {
      kind: "item",
      name: "Tome of Dalaran",
      itemId: 275989,
      mandatory: false,
      unlocks: "Summons the secret boss Lyn the Ignored in the square room near the sewer exit.",
      howToGet:
        "Loot the Black Tome from the table in front of Archmage Arugal at the end of Shadowfang Keep (it's there after a full clear, or in an already cleared instance). Take it to the town hall in Ambermill, Silverpine Forest, and use it at the Ley Line structure there to turn it into the Tome of Dalaran.",
    },
  ],

  mechanics: [
    {
      kind: "unlock",
      title: "Locked shortcut door",
      description:
        "Just after the first bridge, a path on the left climbs to a locked door. Opened, it lets you out right by the Violet Citadel and skips almost the whole dungeon. The guides don't say how to open it.",
      stepId: "s2",
      optional: true,
    },
    {
      kind: "summon",
      title: "Lyn the Ignored's summoning circle",
      description:
        "Past the Underbelly, where the ramp leads up out of the sewers, a side passage branches off to a square room. Someone carrying the Tome of Dalaran can use the circle drawn on its floor to summon Lyn the Ignored.",
      stepId: "s4",
      optional: true,
    },
    {
      kind: "unlock",
      title: "Runeweaver Square shields",
      description:
        "Magic shields close off Runeweaver Square and the Fel Ancient. Talk to Magus Fansy Goodbringer on the east side to lower them. (One guide names Grindle Firespark instead, so talk to whichever barrier NPC you find.)",
      stepId: "s8",
    },
    {
      kind: "event",
      title: "Archmage Modera's portal",
      description:
        "Archmage Modera waits on the front steps of the Violet Citadel. Speak with her and she heads inside and opens a portal into the Violet Chamber. The Shade of the Archmage spawns once you enter.",
      stepId: "s12",
    },
  ],

  quests: [
    {
      id: 96988,
      name: "Source of Power",
      faction: "horde",
      giver: "Doctor Martin Felben, the Apothecarium, Undercity (46.4, 74.3)",
      objectives: ["Collect 6 Cracked Sentry Cores from Fragmented Sentries on the streets"],
      turnIn: "Doctor Martin Felben",
      xp: 9400,
      notes:
        "Some sentries are already broken and only need a click. Unless you're the only one on the quest, expect to need more than one run.",
    },
    {
      id: 96986,
      name: "The Grave Knight",
      faction: "horde",
      giver: "Melisara, a banshee in Tarren Mill, Hillsbrad Foothills (62.6, 20.6)",
      objectives: ["Kill Atrexis the Grave Knight"],
      turnIn: "Melisara",
      xp: 9400,
    },
    {
      id: 96987,
      name: "Opportunistic Education",
      faction: "horde",
      giver: "Rexxie Copperclutch, digging through treasure on your right just inside the entrance",
      startsInside: true,
      objectives: ["Bring The Founding of Dalaran from the Atrium of Fortune in the Silver Enclave"],
      turnIn: "Rexxie Copperclutch (on your way out)",
      xp: 9400,
    },
    {
      id: 96984,
      name: "Heart of Disruption",
      faction: "horde",
      giver: "Image of Archmage Modera, at the sewer gate, Silverpine Forest (68.5, 45.1)",
      prerequisite: "Finish the Horde attunement chain, which ends with 'Blood in the Streets'. The chain starts at level 30.",
      objectives: ["Loot the Arcane Mote from the Shade of the Archmage"],
      turnIn: "Magus Wordeen Voidglare, Tarren Mill (61.5, 20.9)",
      xp: 9400,
      notes:
        "It leads to 'Shrewd Negotiations': take the mote back to Archmage Modera outside Dalaran. For now it only promises the Horde access to the city later.",
    },
    {
      id: 92489,
      name: "Power Overwhelming",
      faction: "alliance",
      giver: "High Sorcerer Andromath, Wizard's Sanctum (top floor), Mage Quarter, Stormwind (48.9, 87.7)",
      objectives: ["Kill the Arcanic Enigma"],
      turnIn: "High Sorcerer Andromath",
      xp: 9400,
    },
    {
      id: 92456,
      name: "A Green Sample",
      faction: "alliance",
      giver: "Shylamiir, the herbalism trainer in The Park, Stormwind (31.4, 63.0)",
      objectives: ["Collect a Fel Infused Blossom from the big green bulbs in Runeweaver Square"],
      turnIn: "Shylamiir",
      xp: 9400,
    },
    {
      id: 92457,
      name: "Starving Arcane",
      faction: "alliance",
      giver: "Image of Archmage Modera, at the sewer gate, Silverpine Forest (68.5, 45.1)",
      prerequisite: "Hand in 'An Alarming Request' from Emissary Jacques in Southshore (48.3, 60.1) first.",
      objectives: ["Kill 8 Seeking Remnants", "Kill 8 Saturated Remnants", "Kill 8 Mana Echoes"],
      turnIn: "Image of Archmage Modera",
      xp: 9400,
      notes: "There usually aren't enough of these on the streets to finish in one run.",
    },
    {
      id: 92458,
      name: "Heart of Disruption",
      faction: "alliance",
      giver: "Image of Archmage Modera, at the sewer gate, Silverpine Forest (68.5, 45.1)",
      prerequisite: "Hand in 'An Alarming Request' from Emissary Jacques in Southshore (48.3, 60.1) first.",
      objectives: ["Loot the Arcane Mote from the Shade of the Archmage"],
      turnIn: "Image of Archmage Modera",
      xp: 9400,
      notes:
        "It leads to 'Friend of the Kirin Tor': carry the mote into the real Dalaran and hand it to Archmage Celindra, who is in the Violet Citadel (14.2, 60.1). That's your introduction to the city.",
    },
  ],

  route: [
    {
      id: "s1",
      title: "Sewer gate",
      kind: "entrance",
      text:
        "The Image of Archmage Modera stands outside the sewer gate, so grab her quests before you go in. Inside, you start in the Cantrips & Crows tavern. Horde: Rexxie Copperclutch is digging through treasure on your right just inside; take her quest.",
      objectives: [
        { text: "Alliance: accept Starving Arcane from the Image of Archmage Modera", quest: "Starving Arcane" },
        {
          text: "Accept Heart of Disruption from the Image of Archmage Modera (Horde need the attunement first)",
          quest: "Heart of Disruption",
        },
        { text: "Horde: accept Opportunistic Education from Rexxie Copperclutch", quest: "Opportunistic Education" },
      ],
    },
    {
      id: "s2",
      title: "First bridge",
      kind: "travel",
      text:
        "Cross the bridge. A path on the left climbs to a locked door. Go right instead, to three big pipes that lead into the Underbelly.",
      shortcuts: [
        {
          kind: "door",
          text: "The locked door at the top of the left-hand path opens right by the Violet Citadel and skips almost the whole dungeon. The guides don't say how to open it.",
          toStep: "s12",
        },
      ],
    },
    {
      id: "s3",
      title: "The Underbelly: Atrexis",
      kind: "boss",
      text:
        "The Underbelly is full of undead. Atrexis the Grave Knight stands in a large summoning circle with Kirin Tor Necromancers nearby. Clear the packs around him without pulling him.",
      bossIds: ["atrexis-the-grave-knight"],
      objectives: [{ text: "Horde: kill Atrexis the Grave Knight", quest: "The Grave Knight" }],
      warnings: [
        "Mindless Horrors cast fear, which can send people running into other packs. A shaman's Tremor Totem helps.",
        "Kirin Tor Necromancers keep calling up Skeletons in pairs, and their Unholy Frenzy speeds up the whole pack's attacks. The tank holds the Skeletons; a shaman can Purge the Frenzy.",
      ],
    },
    {
      id: "s4",
      title: "Lyn's summoning room",
      kind: "event",
      text:
        "Leave the Underbelly through the pipes on the far side. Before you take the ramp up, follow the side passage. It ends in a square room with a circle drawn on the floor. If someone has the Tome of Dalaran, they can use the circle to summon Lyn the Ignored.",
      bossIds: ["lyn-the-ignored"],
      optional: true,
    },
    {
      id: "s5",
      title: "Sewer exit",
      kind: "travel",
      text:
        "Take the ramp up out of the sewers. You come out at Dalaran's main entrance, near where Krasus' Landing is in later versions of the city. From here you can do the street bosses in any order, as long as you finish at the Violet Citadel. The order below saves the most walking.",
      objectives: [
        { text: "Alliance: start killing Seeking Remnants, Saturated Remnants and Mana Echoes", quest: "Starving Arcane" },
        {
          text: "Horde: start collecting Cracked Sentry Cores from Fragmented Sentries (some are already broken and just need a click)",
          quest: "Source of Power",
        },
      ],
      warnings: [
        "Out here most damage is arcane, even melee hits, so warrior and paladin tanks block much less of it.",
        "Mana Phantoms cast Mana Burn. Interrupt it.",
        "Mana Fiends explode when they die, so spread out when you fight them.",
        "Phantasms put up a Reflection Field that bounces spells back at you. Casters, hold off until it drops.",
      ],
    },
    {
      id: "s6",
      title: "Violet Hold: Mana Devourer",
      kind: "boss",
      text:
        "Turn left from the sewer exit and go into the Violet Hold. Clear every mob inside, because anything left alive joins the boss fight. Then pull the Mana Devourer.",
      bossIds: ["mana-devourer"],
    },
    {
      id: "s7",
      title: "Krasus' Landing: Arcane Anomaly",
      kind: "boss",
      text:
        "Leave the Violet Hold and head back toward where you came out of the sewers. The Arcane Anomaly holds the old Krasus' Landing spot nearby. Clear the mobs around it, then fight it with everyone standing close behind it.",
      bossIds: ["arcane-anomaly"],
    },
    {
      id: "s8",
      title: "Runeweaver Square: Fel Ancient",
      kind: "boss",
      text:
        "Head toward the middle of the city and come at Runeweaver Square from the east. Magic shields block it. Talk to Magus Fansy Goodbringer on the east side to lower them, then fight the Fel Ancient.",
      bossIds: ["fel-ancient"],
      objectives: [
        { text: "Ask Magus Fansy Goodbringer to drop the shields" },
        { text: "Alliance: click one of the big green bulbs in the square for a Fel Infused Blossom", quest: "A Green Sample" },
      ],
    },
    {
      id: "s9",
      title: "Path of Renewal: Arcanic Enigma",
      kind: "boss",
      text:
        "Leave the square the way you came and keep going counter-clockwise around the city. The Arcanic Enigma patrols the Path of Renewal corner in the north-east, with two Mana Phantoms.",
      bossIds: ["arcanic-enigma"],
      objectives: [{ text: "Alliance: kill the Arcanic Enigma", quest: "Power Overwhelming" }],
    },
    {
      id: "s10",
      title: "Magus Commerce Exchange: Unstable Sentinel",
      kind: "boss",
      text:
        "Keep heading west into the Magus Commerce Exchange. The Unstable Sentinel waits in a nook there, about where the engineering auctioneer stands in later versions of Dalaran.",
      bossIds: ["unstable-sentinel"],
    },
    {
      id: "s11",
      title: "Silver Enclave side trip",
      kind: "trash",
      text:
        "Horde on Opportunistic Education: when your loop takes you past the Silver Enclave (the Alliance quarter in later versions of Dalaran), go in and on to the Atrium of Fortune. Clear the Angry Tomes on your way to the far end, then click the one book sticking out of the shelves.",
      optional: true,
      objectives: [
        { text: "Horde: pick up The Founding of Dalaran in the Atrium of Fortune", quest: "Opportunistic Education" },
      ],
    },
    {
      id: "s12",
      title: "Violet Citadel steps",
      kind: "event",
      text:
        "Finish at the Violet Citadel, where Archmage Modera waits on the front steps. Speak with her: she heads inside and opens a portal to the Violet Chamber. Drink to full before you step through.",
      objectives: [{ text: "Talk to Archmage Modera to open the portal" }],
    },
    {
      id: "s13",
      title: "Violet Chamber: Shade of the Archmage",
      kind: "boss",
      text:
        "The Shade of the Archmage appears when you enter. The room is cramped, so ranged players spread out as much as they can.",
      bossIds: ["shade-of-the-archmage"],
      objectives: [{ text: "Loot the Arcane Mote", quest: "Heart of Disruption" }],
    },
    {
      id: "s14",
      title: "Walk out",
      kind: "exit",
      text:
        "If you have turn-ins at the entrance, walk back through the city and the sewers: Rexxie waits just inside and the Image of Archmage Modera just outside. Otherwise, use your Hearthstone.",
      objectives: [
        { text: "Horde: turn in Opportunistic Education to Rexxie Copperclutch", quest: "Opportunistic Education" },
        { text: "Alliance: turn in Heart of Disruption to the Image of Archmage Modera", quest: "Heart of Disruption" },
        { text: "Alliance: turn in Starving Arcane to the Image of Archmage Modera once all kills are done", quest: "Starving Arcane" },
        { text: "Horde: bring the mote to Magus Wordeen Voidglare (Tarren Mill)", quest: "Heart of Disruption" },
        { text: "Horde: turn in The Grave Knight to Melisara (Tarren Mill)", quest: "The Grave Knight" },
        { text: "Horde: turn in Source of Power to Doctor Martin Felben (Undercity)", quest: "Source of Power" },
        { text: "Alliance: turn in Power Overwhelming to High Sorcerer Andromath (Stormwind)", quest: "Power Overwhelming" },
        { text: "Alliance: turn in A Green Sample to Shylamiir (Stormwind)", quest: "A Green Sample" },
      ],
    },
  ],

  bosses: [
    {
      id: "atrexis-the-grave-knight",
      name: "Atrexis the Grave Knight",
      creatureType: "Undead",
      kind: "boss",
      location: "In a large summoning circle in the Underbelly, with undead and Kirin Tor Necromancers around him",
      summary: "A tougher necromancer: he raises skeletons, frenzies himself and his allies, and hits the tank hard.",
      abilities: [
        {
          name: "Raise Dead",
          description: "Keeps raising Skeletons until he dies.",
          danger: "medium",
          counter: "The tank picks up every Skeleton. Kill the first few, then focus the boss.",
        },
        {
          name: "Unholy Frenzy",
          spellId: 1303264,
          description: "Makes him and nearby allies attack much faster for a short time.",
          danger: "medium",
          counter: "A shaman can Purge it. If not, the healer gets ready for big hits on the tank.",
        },
        {
          name: "Disarm",
          description: "Takes away the tank's weapon for a short time.",
          danger: "low",
        },
        {
          name: "Thrash and Strike",
          description: "Extra melee swings (Thrash) and an instant hit (Strike) on the tank.",
          danger: "medium",
        },
      ],
      adds: "Skeletons he raises during the fight.",
      strategy: [
        "Clear the undead around the circle without pulling him. Killing a couple of the three Necromancers near him first helps.",
        "Tank him and grab every Skeleton he raises. Kill the first few, then switch to the boss.",
        "Purge Unholy Frenzy if you can. If not, the healer gets ready for the burst on the tank.",
      ],
      roles: {
        healer: "He hits the tank hard, and harder during Unholy Frenzy. Keep the tank topped up.",
      },
    },
    {
      id: "lyn-the-ignored",
      name: "Lyn the Ignored",
      kind: "event",
      location: "A square room off a side passage, just before the ramp out of the sewers",
      summary: "A secret necromancer who keeps raising skeletons, hits the whole group with shadow bolts and curses the tank.",
      trigger: "Use the summoning circle while carrying the Tome of Dalaran.",
      abilities: [
        {
          name: "Raise Dead",
          description: "Keeps raising skeletons.",
          danger: "medium",
          counter: "The tank keeps them all.",
        },
        {
          name: "Shadow Bolt Volley",
          description: "Moderate shadow damage on the whole group.",
          danger: "medium",
          counter: "The healer keeps everyone topped up.",
        },
        {
          name: "Curse of Thorns",
          description: "A curse on the tank: each time they attack, there's a 50% chance they take damage too.",
          danger: "medium",
          counter: "Remove Curse. If nobody can, heal through it.",
        },
      ],
      adds: "Skeletons, raised throughout the fight.",
      strategy: [
        "Clear around the room before you use the circle.",
        "The tank picks up every skeleton.",
        "Remove Curse of Thorns from the tank quickly.",
        "Healer: expect damage on the whole group from Shadow Bolt Volley.",
      ],
    },
    {
      id: "mana-devourer",
      name: "Mana Devourer",
      creatureType: "Mana serpent",
      kind: "boss",
      location: "Inside the Violet Hold",
      summary: "A mana serpent that drains everyone's mana. It's a healing check.",
      abilities: [
        {
          name: "Debilitate",
          spellId: 1240750,
          description: "Arcane damage to the whole group, and it drains 200 mana from everyone.",
          danger: "medium",
          counter: "Kill it fast, before the healer runs dry.",
        },
        {
          name: "Drain Vitality",
          spellId: 1240738,
          description: "An arcane damage-over-time effect on the tank.",
          danger: "medium",
          counter: "Heal through it.",
        },
      ],
      strategy: [
        "Clear the whole Violet Hold first. Anything left alive joins the fight.",
        "Heal through Drain Vitality on the tank and Debilitate on everyone.",
        "Burn it quickly: every Debilitate drains more mana.",
      ],
    },
    {
      id: "arcane-anomaly",
      name: "Arcane Anomaly",
      creatureType: "Elemental (arcane)",
      kind: "boss",
      location: "The old Krasus' Landing spot, near the sewer exit",
      summary: "A large arcane elemental with a sweeping beam. Easy if everyone stands close behind it.",
      abilities: [
        {
          name: "Focal Blast",
          spellId: 1241501,
          description:
            "A channeled beam out of its front that sweeps clockwise or counter-clockwise for about 3 seconds and hits very hard.",
          danger: "high",
          counter:
            "Everyone stands right behind the boss. When the beam starts, walk around the boss ahead of it. It's a short walk when you're close.",
        },
        {
          name: "Arcane Bolt",
          description: "About 500 arcane damage on the tank.",
          danger: "medium",
          counter: "Keep the tank's health high.",
        },
      ],
      strategy: [
        "Clear the mobs around the landing first.",
        "Everyone, ranged too, stands close behind the boss.",
        "When Focal Blast starts, move around the boss, away from the beam.",
        "Healer: the tank takes heavy physical hits on top of Arcane Bolt.",
      ],
    },
    {
      id: "fel-ancient",
      name: "Fel Ancient",
      creatureType: "Ancient (fel-corrupted)",
      kind: "boss",
      location: "Runeweaver Square in the middle of the city, behind magic shields",
      summary: "A fel-corrupted ancient that roots players and drops damaging fel pools under them.",
      abilities: [
        {
          name: "Entangle",
          spellId: 22994,
          description: "Roots two random players for 10 seconds and hurts them while they're stuck.",
          danger: "high",
          counter: "Blessing of Freedom, druid shapeshifting, or anything else that breaks roots.",
        },
        {
          name: "Fel Timbers",
          spellId: 1240707,
          description: "Puts a damaging green pool on the ground, often right under the rooted players.",
          danger: "high",
          counter: "Step out at once. If you're rooted in one, call for Blessing of Freedom or heals.",
        },
      ],
      strategy: [
        "Talk to Magus Fansy Goodbringer at the east side to lower the shields.",
        "Move out of green pools right away.",
        "Break roots with Blessing of Freedom or shapeshifting. If you can't, the healer focuses whoever is stuck in a pool.",
        "Alliance: click a big green bulb in the square for A Green Sample.",
      ],
    },
    {
      id: "arcanic-enigma",
      name: "Arcanic Enigma",
      creatureType: "Elemental (arcane)",
      kind: "boss",
      location: "Patrols the Path of Renewal, in the city's north-east corner",
      summary: "An arcane elemental that polymorphs and silences, guarded by two Mana Phantoms that burn mana.",
      abilities: [
        {
          name: "Manamorph",
          spellId: 1240869,
          description: "Polymorphs a random player.",
          danger: "medium",
          counter: "Dispel it. Druids in cat form are immune.",
        },
        {
          name: "Silence",
          spellId: 6726,
          description: "Silences everyone close to it, so they can't cast.",
          danger: "medium",
          counter: "Ranged players and the healer keep their distance.",
        },
        {
          name: "Summon Manalings",
          description: "Calls Arcane Manaling adds now and then.",
          danger: "low",
          counter: "Kill them, but don't lose focus on the boss.",
        },
      ],
      adds: "Two Mana Phantoms start the fight with it. Arcane Manalings join during the fight.",
      strategy: [
        "Kill the two Mana Phantoms first, and interrupt or stun every Mana Burn.",
        "Ranged and the healer stay away from the boss to avoid the Silence.",
        "Dispel Manamorph from whoever gets polymorphed.",
        "Balance killing Manalings against damage on the boss.",
      ],
    },
    {
      id: "unstable-sentinel",
      name: "Unstable Sentinel",
      creatureType: "Mechanical (golem)",
      kind: "boss",
      location: "A nook in the Magus Commerce Exchange",
      summary: "A malfunctioning golem. Its Malfunction pulse is the one thing that kills people.",
      abilities: [
        {
          name: "Malfunction",
          spellId: 1241329,
          description: "Pulses heavy damage on everyone within 25 yards.",
          danger: "high",
          counter:
            "When it starts casting, everyone but the tank runs out. Ranged stay out of range the whole time. A stun before the cast starts stops it.",
        },
        {
          name: "Arcing Smash",
          description: "A cleave that hits everyone in front of it.",
          danger: "medium",
          counter: "The tank faces it away from the group.",
        },
      ],
      strategy: [
        "Ranged spread out more than 25 yards away.",
        "Melee run out whenever Malfunction starts.",
        "The tank faces it away from everyone because of Arcing Smash.",
        "Healer: it also hits the tank hard all fight.",
      ],
    },
    {
      id: "shade-of-the-archmage",
      name: "Shade of the Archmage",
      kind: "final",
      location: "The Violet Chamber inside the Violet Citadel, through Archmage Modera's portal",
      summary:
        "A mage boss in a cramped room. Dodge the bouncing mana orb, and expect a mass polymorph whenever his mana runs out.",
      trigger: "Talk to Archmage Modera on the Violet Citadel steps. She opens a portal to his room, and he appears when you enter.",
      abilities: [
        {
          name: "Arcane Bolt",
          description: "Heavy arcane damage on the tank.",
          danger: "medium",
        },
        {
          name: "Bounding Mana",
          spellId: 1241515,
          description:
            "Sends out a slow mana orb that travels outward, then comes back to where it started, hurting anyone it touches.",
          danger: "high",
          counter: "Stay out of its path. The tank moves the Shade away from the spot where it was cast.",
        },
        {
          name: "Arcane Explosion",
          description: "After the orb comes back, he damages everyone within 20 yards.",
          danger: "medium",
          counter: "Ranged stay more than 20 yards away where the room allows.",
        },
        {
          name: "Mass Polymorph",
          spellId: 1303598,
          description: "When he runs out of mana, he polymorphs the whole group.",
          danger: "medium",
          counter: "If you have anything that breaks crowd control, use it.",
        },
        {
          name: "Evocation",
          spellId: 1303599,
          description: "Right after the mass polymorph, he channels to refill his mana. Then the fight starts over.",
          danger: "low",
          counter: "Anyone not polymorphed gets free hits in.",
        },
      ],
      strategy: [
        "Ranged spread out as much as the small room allows.",
        "Watch for Bounding Mana and get out of its path. The tank moves him away from where it was cast.",
        "When the orb returns, stay out of his 20-yard Arcane Explosion if you can.",
        "When his mana runs dry, he polymorphs everyone and evocates. Break free if you can; otherwise wait it out, and the fight starts over.",
      ],
    },
  ],

  dangers: [
    {
      name: "Mindless Horror",
      where: "Sewers",
      threat: "Casts fear, which can run people into other packs and cause chain pulls.",
      counter: "Fight them away from other packs, and keep a Tremor Totem down if you have a shaman.",
    },
    {
      name: "Kirin Tor Necromancer",
      where: "Sewers, including around Atrexis",
      threat: "Keeps calling up Skeletons in pairs. Its Unholy Frenzy makes it and its allies attack 75% faster for 20 seconds.",
      counter: "The tank holds the Skeletons while you kill the Necromancer. A shaman can Purge the Frenzy.",
    },
    {
      name: "Fallen Mage and Fallen Warrior",
      threat: "Mages throw Frostbolts at their target from range. Warriors Hamstring (slow) their target.",
      counter: "Line-of-sight pull the mages: hide behind a corner so they walk to you.",
    },
    {
      name: "Mana Phantom",
      where: "City streets, and with the Arcanic Enigma",
      threat: "Casts Mana Burn, which drains a caster's mana.",
      counter: "Interrupt or stun every cast.",
    },
    {
      name: "Mana Fiend",
      where: "City streets",
      threat: "Explodes when it dies, hitting everyone nearby.",
      counter: "Spread out when you fight them.",
    },
    {
      name: "Phantasm",
      where: "City streets",
      threat: "Puts up a Reflection Field on itself and its allies that bounces spells back at you.",
      counter: "Casters wait until the field drops. Physical attacks still work.",
    },
    {
      name: "Saturated Remnant",
      where: "City streets",
      threat: "Its melee hits deal arcane damage, so warrior and paladin tanks can't block them.",
      counter: "Healers, expect the tank to take more than usual. When it dies it leaves a Mana Leak field; mana users, gather around it.",
    },
    {
      name: "Fragmented Sentry",
      where: "City streets",
      threat: "Arcing Smash hits everyone in front of it.",
      counter: "The tank faces it away from the group.",
    },
    {
      name: "Seeking Remnant",
      where: "City streets",
      threat: "Can see stealthed players, so rogues and druids can't sneak past.",
      counter: "Kill it or give it a wide berth.",
    },
  ],

  loot: [
    { itemId: 273032, name: "Bonebinder's Signet", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "atrexis-the-grave-knight" } },
    { itemId: 273033, name: "Gravespike Repeater", slot: "Ranged", type: "Crossbow", source: { kind: "boss", bossId: "atrexis-the-grave-knight" } },
    { itemId: 273036, name: "Graveweave Bindings", slot: "Wrist", type: "Cloth", source: { kind: "boss", bossId: "atrexis-the-grave-knight" } },
    { itemId: 273055, name: "Bonepile Gaze", slot: "Shield", type: "Shield", source: { kind: "boss", bossId: "lyn-the-ignored" } },
    { itemId: 273054, name: "Cartilage Shapers", slot: "Hands", type: "Leather", source: { kind: "boss", bossId: "lyn-the-ignored" } },
    { itemId: 273053, name: "Tendonscraper Dagger", slot: "Main Hand", type: "Dagger", source: { kind: "boss", bossId: "lyn-the-ignored" } },
    { itemId: 273042, name: "Manascale Treads", slot: "Feet", type: "Mail", source: { kind: "boss", bossId: "mana-devourer" } },
    { itemId: 273041, name: "Slitherwrap Girdle", slot: "Waist", type: "Leather", source: { kind: "boss", bossId: "mana-devourer" } },
    { itemId: 273040, name: "Spine of the Devourer", slot: "Two-Hand", type: "Staff", source: { kind: "boss", bossId: "mana-devourer" } },
    { itemId: 273034, name: "Ephemeral Grips", slot: "Hands", type: "Cloth", source: { kind: "boss", bossId: "arcane-anomaly" } },
    { itemId: 273035, name: "Mana-Warped Chain Shirt", slot: "Chest", type: "Mail", source: { kind: "boss", bossId: "arcane-anomaly" } },
    { itemId: 273031, name: "Runemender's Seal", slot: "Finger", type: "Ring", source: { kind: "boss", bossId: "arcane-anomaly" } },
    { itemId: 273039, name: "Blightleaf Rope", slot: "Waist", type: "Cloth", source: { kind: "boss", bossId: "fel-ancient" } },
    { itemId: 273037, name: "Felbough Arm", slot: "Two-Hand", type: "Polearm", source: { kind: "boss", bossId: "fel-ancient" } },
    { itemId: 273038, name: "Garb of Fallen Felbark", slot: "Chest", type: "Leather", source: { kind: "boss", bossId: "fel-ancient" } },
    { itemId: 273045, name: "Drape of Shifting Energy", slot: "Back", type: "Cloak", source: { kind: "boss", bossId: "arcanic-enigma" } },
    { itemId: 273044, name: "Violet Sorcerer's Robes", slot: "Chest", type: "Cloth", source: { kind: "boss", bossId: "arcanic-enigma" } },
    { itemId: 273043, name: "Wand of Mana Concentration", slot: "Ranged", type: "Wand", source: { kind: "boss", bossId: "arcanic-enigma" } },
    { itemId: 273099, name: "Blueprint: Spinning Wheel", slot: "Recipe", type: "Tailoring", source: { kind: "boss", bossId: "unstable-sentinel" } },
    { itemId: 273046, name: "Guardian's Dualblade", slot: "Two-Hand", type: "Axe", source: { kind: "boss", bossId: "unstable-sentinel" } },
    { itemId: 273048, name: "Refractory Scaleguards", slot: "Legs", type: "Mail", source: { kind: "boss", bossId: "unstable-sentinel" } },
    { itemId: 273047, name: "Unstable Crystalline Shoulderpads", slot: "Shoulder", type: "Leather", source: { kind: "boss", bossId: "unstable-sentinel" } },
    { itemId: 273049, name: "Archmagister's Faceted Pendant", slot: "Neck", type: "Amulet", source: { kind: "boss", bossId: "shade-of-the-archmage" } },
    { itemId: 273052, name: "Ponderous Orb", slot: "Off Hand", type: "Held In Off-hand", source: { kind: "boss", bossId: "shade-of-the-archmage" } },
    { itemId: 273051, name: "Violet Sorcerer's Mantle", slot: "Shoulder", type: "Cloth", source: { kind: "boss", bossId: "shade-of-the-archmage" } },
    { itemId: 273103, name: "Blueprint: Arcane Salvager", slot: "Recipe", type: "Enchanting", source: { kind: "boss", bossId: "shade-of-the-archmage" } },
    {
      itemId: 251961,
      name: "Arcane Mote",
      slot: "Quest Item",
      type: "Quest Item",
      source: { kind: "boss", bossId: "shade-of-the-archmage" },
      note: "Needed for Heart of Disruption (both factions).",
    },
    { itemId: 286992, name: "Construct's Grips", slot: "Hands", type: "Mail", source: { kind: "trash", label: "Fragmented Sentry (trash)" } },
    { itemId: 286990, name: "Arcane Remnant Leggings", slot: "Legs", type: "Leather", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286996, name: "City Guard's Tarnished Blade", slot: "One-Hand", type: "Sword", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286995, name: "Guardian's Emblem", slot: "Neck", type: "Amulet", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286991, name: "Roused Nature Footwraps", slot: "Feet", type: "Leather", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286993, name: "Suffused Bindings", slot: "Waist", type: "Mail", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286994, name: "Tattered Kirin Tor Cloak", slot: "Back", type: "Cloak", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286988, name: "Violet Sorcerer's Leggings", slot: "Legs", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286987, name: "Violet Sorcerer's Sandals", slot: "Feet", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
    { itemId: 286989, name: "Violet Sorcerer's Wraps", slot: "Hands", type: "Cloth", source: { kind: "trash", label: "Zone drop (trash anywhere in the dungeon)" } },
  ],

  tips: [
    {
      role: "tank",
      text: "Warriors and paladins: you can't block arcane hits, and most street mobs deal arcane damage. Expect to take more than usual.",
    },
    {
      role: "tank",
      text: "Line-of-sight (LoS) pull Fallen Mages: step behind a corner so they have to walk to you instead of casting Frostbolt from range.",
    },
    { role: "healer", text: "Bring lots of water. Mana Phantoms burn mana and the Mana Devourer drains it from everyone." },
    { role: "dps", text: "Keep an interrupt or stun ready for Mana Burn. Mana Phantoms open with it, so stop the first cast." },
    {
      role: "all",
      text: "Mana users: when a Saturated Remnant dies it leaves a Mana Leak field behind. Gather around it.",
    },
  ],

  sources: [
    { label: "Warcraft Tavern: City of Dalaran guide", url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran/" },
    {
      label: "Warcraft Tavern: City of Dalaran quests",
      url: "https://www.warcrafttavern.com/forever/guides/city-of-dalaran-quests/",
    },
    { label: "Method: City of Dalaran guide", url: "https://www.method.gg/wow-forever/dungeons/city-of-dalaran" },
    { label: "Wowhead: Blueprint: Arcane Salvager (item ID)", url: "https://www.wowhead.com/forever/item=273103" },
  ],
  updated: "2026-12-15",
};

export default dungeon;
