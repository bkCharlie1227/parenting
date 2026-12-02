/* ==========================================================================
   Little Echoes — Month-by-Month Narrative & Simulation Engine
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.Engine = (() => {
  const { Config, State, SpeechAnalyzer, Reflection } = window.LittleEchoes;

  // Runtime session tracker for the active month's scene
  let currentEvent = null;
  let currentPhase = "setup"; // "setup" | "prompt" | "outcome"
  let currentOutcome = null;
  let pendingToasts = [];

  /**
   * Everyday Hong Kong slice-of-life events that adapt subtly across K1–K3
   * so all 36+ months (Ages 3–6) remain varied with no repetitive dead ends.
   */
  const SLICE_OF_LIFE_POOL = [
    {
      id: "hk_daily_dimsum",
      title: "Sunday Morning Yum Cha",
      sceneBg: "hk_cha_chaan_teng",
      location: "Neighbourhood Dim Sum Restaurant, 10:15 AM",
      initialExpression: "excited",
      initialMoodCue: "Restless at Table",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "The dim sum hall buzzes with clattering teacups and relatives catching up. {child} has already finished their char siu bao and is now drumming chopsticks loudly against a porcelain saucer while an uncle tries to tell a story."
        },
        childView: {
          speaker: "{child}",
          text: "Grown-up talk goes on forever! My chopsticks sound like a cool lion-dance drum—maybe someone will look over and play with me."
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}, I'm bored! Can I walk around and look at the fish tank by myself?\""
        },
        childView: {
          speaker: "{child}",
          text: "The big bubbly aquarium near the cashier has giant orange fish! Sitting still in this chair is making my legs itch."
        }
      },
      choices: [
        {
          id: "empathy_walk_together",
          style: "empathetic",
          label: "\"Sitting through a long grown-up breakfast is tough! Let's stretch our legs together for five minutes to visit the fish tank, then come back for mango pudding.\"",
          effects: { emotion: 5, trust: 6, health: 3 },
          outcome: {
            expression: "happy",
            moodCue: "Refreshed & Connected",
            parentView: {
              speaker: "{child}",
              text: "{child} hops down happily and holds your hand past the bustling tables, counting every grouper in the tank before returning calmly for dessert."
            },
            childView: {
              speaker: "{child}",
              text: "{parent} noticed I needed a wiggle break! Five minutes by the fish tank made sitting back down way easier."
            },
            memoryNote: "Felt understood during a long family yum cha instead of scolded for fidgeting."
          }
        },
        {
          id: "playful_doodle",
          style: "playful",
          label: "\"Here—let's turn this paper dim sum order sheet into a secret menu! Draw me the weirdest bun you'd invent if you owned this restaurant.\"",
          effects: { emotion: 5, confidence: 5, trust: 5, academics: 2 },
          outcome: {
            expression: "excited",
            moodCue: "Drawing Happily",
            parentView: {
              speaker: "{child}",
              text: "{child} grabs the stubby dim sum pencil immediately and sketches a 'Dinosaur Egg Tart', proudly showing the uncle across the table."
            },
            childView: {
              speaker: "{child}",
              text: "Whoa, a Dinosaur Egg Tart! Now everyone at the table is smiling at MY drawing!"
            },
            memoryNote: "Turned restless waiting time into creative fun at Sunday yum cha."
          }
        },
        {
          id: "firm_table_manners",
          style: "firm",
          label: "\"Put the chopsticks down—we don't bang dishes at the table, and the aisle has hot tea trolleys. Stay in your seat until we're done, and you can help pick the dessert.\"",
          effects: { independence: 4, emotion: 1, trust: 2 },
          outcome: {
            expression: "neutral",
            moodCue: "Settling Down",
            parentView: {
              speaker: "{child}",
              text: "{child} sets the chopsticks gently on the rest, swings their legs under the table, and focuses intently on the dessert photos on the menu."
            },
            childView: {
              speaker: "{child}",
              text: "Oh right, hot tea trolleys are bumpy. At least I get to pick whether we order mango pudding or egg tarts."
            },
            memoryNote: "Learned table awareness and patience during crowded family meals."
          }
        },
        {
          id: "dismissive_phone",
          style: "dismissive",
          label: "\"Stop making noise, Uncle is talking! Here, take my phone and watch cartoons quietly until we pay the bill.\"",
          effects: { health: -3, emotion: -2, trust: -2, independence: -2 },
          outcome: {
            expression: "neutral",
            moodCue: "Glued to Screen",
            parentView: {
              speaker: "{child}",
              text: "{child} hunches over the screen silently for the next forty minutes, barely noticing when relatives wave goodbye."
            },
            childView: {
              speaker: "{child}",
              text: "Cartoons again... grown-ups always prefer it when I'm invisible on a phone."
            },
            memoryNote: "Tuned out family gatherings behind a phone screen."
          }
        }
      ]
    },

    {
      id: "hk_daily_rainy_walk",
      title: "Yellow Rainstorm & Puddle Jumping",
      sceneBg: "hk_park",
      location: "Covered Walkway, 4:50 PM",
      initialExpression: "excited",
      initialMoodCue: "Mischievous & Energetic",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "A sudden Hong Kong summer downpour turns the estate courtyard into shimmering puddles. You're balancing an umbrella and a schoolbag when {child} spots a wide rainwater puddle right beside the covered walkway—and grins up at you wearing brand-new white canvas school shoes."
        },
        childView: {
          speaker: "{child}",
          text: "That puddle looks like a giant silver mirror! I REALLY want to hear the SPLASH—I wonder if {parent} will let me jump just once?"
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}! Can I jump in that big puddle? Just ONE giant splash?\""
        },
        childView: {
          speaker: "{child}",
          text: "My feet are practically bouncing already!"
        }
      },
      choices: [
        {
          id: "playful_jump_both",
          style: "playful",
          label: "\"We're five minutes from our washing machine anyway—one giant splash on the count of three, and then straight into a warm shower!\"",
          effects: { emotion: 7, trust: 7, health: 2, confidence: 4 },
          outcome: {
            expression: "excited",
            moodCue: "Soaked & Overjoyed",
            parentView: {
              speaker: "{child}",
              text: "Water arcs everywhere as {child} lands with a glorious *SPLASH!*, squealing with pure joy before happily marching upstairs to change into dry pyjamas."
            },
            childView: {
              speaker: "{child}",
              text: "BEST DAY EVER!! {parent} let me splash in the rain and didn't even get mad about wet socks!"
            },
            memoryNote: "Shared a spontaneous, joyful puddle splash on a rainy Hong Kong afternoon."
          }
        },
        {
          id: "firm_rainboots_plan",
          style: "firm",
          label: "\"Not in your white school shoes—they'll stay soggy for tomorrow! Let's run upstairs, swap into your yellow rain boots, and come right back down for five minutes of splashing.\"",
          effects: { independence: 6, health: 5, trust: 5, emotion: 4 },
          outcome: {
            expression: "happy",
            moodCue: "Eager & Practical",
            parentView: {
              speaker: "{child}",
              text: "{child}'s face lights up: \"Rain boots!\" They sprint responsibly to the lift lobby, already planning the biggest jump."
            },
            childView: {
              speaker: "{child}",
              text: "Ooh, {parent} didn't just say no—we found a smart way to do it properly!"
            },
            memoryNote: "Learned practical problem-solving without losing the joy of play."
          }
        },
        {
          id: "protective_germ_worry",
          style: "protective",
          label: "\"No, no! Rainwater is full of dirty germs and you'll catch a cold immediately—stay right under my umbrella and don't step near the edge!\"",
          effects: { health: 2, confidence: -3, independence: -3, emotion: -2 },
          outcome: {
            expression: "shy",
            moodCue: "Cautious & Stiff",
            parentView: {
              speaker: "{child}",
              text: "{child} pulls back tightly beside your knees, staring nervously at every tiny drop of water on the pavement."
            },
            childView: {
              speaker: "{child}",
              text: "Is rainwater really that dangerous? I'd better stay glued to {parent} so I don't get sick."
            },
            memoryNote: "Became extra cautious around harmless outdoor messes."
          }
        },
        {
          id: "dismissive_scrubbing",
          style: "dismissive",
          label: "\"Are you crazy? Who do you think has to scrub those white shoes tonight? Keep walking and stop wasting time!\"",
          effects: { emotion: -4, trust: -4, confidence: -2 },
          outcome: {
            expression: "sad",
            moodCue: "Deflated",
            parentView: {
              speaker: "{child}",
              text: "{child} drops their gaze from the puddle and trudges silently beside you under the shelter."
            },
            childView: {
              speaker: "{child}",
              text: "I asked nicely first... why did asking make {parent} so grumpy?"
            },
            memoryNote: "Felt scolded just for asking an excited question on a rainy walk."
          }
        }
      ]
    },

    {
      id: "hk_daily_toy_aisle",
      title: "The Mall Toy Display",
      sceneBg: "hk_living_room",
      location: "Estate Shopping Mall, Saturday Afternoon",
      initialExpression: "excited",
      initialMoodCue: "Sparkling Eyes",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "On the way to the supermarket inside the estate mall, you pass a bright capsule-toy machine and a gleaming display of mini MTR die-cast trains. {child} presses both palms against the glass, completely mesmerised."
        },
        childView: {
          speaker: "{child}",
          text: "WHOA!! It's the shiny Airport Express train! Look at the little doors! If I ask super politely, maybe today is a lucky toy day..."
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}, look at that Airport Express train! Can we buy it today? I promise I'll take good care of it!\""
        },
        childView: {
          speaker: "{child}",
          text: "Please, please, please... I can already picture it racing across our living room mat!"
        }
      },
      choices: [
        {
          id: "empathetic_wishlist",
          style: "empathetic",
          label: "\"Whoa, that Airport Express IS super cool—look at the teal stripes! We're only buying groceries today, not toys, so let's take a photo of it together for your birthday wishlist.\"",
          effects: { emotion: 6, trust: 6, independence: 5 },
          outcome: {
            expression: "neutral",
            moodCue: "Disappointed, Yet Respectful",
            parentView: {
              speaker: "{child}",
              text: "{child} sighs softly, poses proudly next to the box for your wishlist photo, and waves goodbye to the train as you head to the supermarket."
            },
            childView: {
              speaker: "{child}",
              text: "I still wish I could take it home today... but taking a wishlist photo means {parent} remembers what I love!"
            },
            memoryNote: "Practised handling a gentle 'no' by adding a wish to a list instead of melting down."
          }
        },
        {
          id: "firm_save_choice",
          style: "firm",
          label: "\"Not today—we stick to our shopping list so we use money carefully. Let's admire it for one more minute, then you can help me choose which fruit to buy at the supermarket.\"",
          effects: { independence: 6, confidence: 3, trust: 4, emotion: 2 },
          outcome: {
            expression: "neutral",
            moodCue: "Moving On Calmly",
            parentView: {
              speaker: "{child}",
              text: "{child} takes one last long look, nods seriously, and marches beside the trolley: \"Can we get the sweet golden kiwis today?\""
            },
            childView: {
              speaker: "{child}",
              text: "Okay, shopping list rules. Choosing the fruit makes me feel helpful anyway."
            },
            memoryNote: "Learned early budgeting boundaries and shifted smoothly to helping out."
          }
        },
        {
          id: "protective_buy_quiet",
          style: "protective",
          label: "\"Alright, alright, it's only a small train—let's grab it quickly so you're happy and we can finish shopping without tears.\"",
          effects: { emotion: 1, independence: -4, trust: 1 },
          outcome: {
            expression: "excited",
            moodCue: "Instant Gratification",
            parentView: {
              speaker: "{child}",
              text: "{child} cheers triumphantly, clutching the box—and five minutes later is already pointing at a shiny sticker pack near the checkout."
            },
            childView: {
              speaker: "{child}",
              text: "Whoa, that worked! Maybe I can ask for the stickers at the cashier too!"
            },
            memoryNote: "Learned that asking persistently in malls usually led to impulse buys."
          }
        },
        {
          id: "academic_condition",
          style: "academic_push",
          label: "\"No toys unless you get full marks on your next kindergarten dictation and finish all your worksheets without complaining!\"",
          effects: { academics: 4, emotion: -3, trust: -3, confidence: -2 },
          outcome: {
            expression: "anxious",
            moodCue: "Calculating Rewards",
            parentView: {
              speaker: "{child}",
              text: "{child} frowns at the display, muttering: \"Okay... how many worksheets does one train cost?\""
            },
            childView: {
              speaker: "{child}",
              text: "Everything is a points trade. I only get cool things if I never make mistakes."
            },
            memoryNote: "Started seeing schoolwork purely as a transaction to earn prizes."
          }
        }
      ]
    },

    {
      id: "hk_daily_bedtime_story",
      title: "One More Story Before Lights Out",
      sceneBg: "hk_bedroom",
      location: "Bedroom, 9:10 PM",
      initialExpression: "happy",
      initialMoodCue: "Cozy & Chatty",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "It's been a smooth evening. You've finished reading tonight's picture book together under the warm bedside lamp, and the estate outside is finally quieting down. Just as you close the cover, {child} tugs your sleeve with bright eyes."
        },
        childView: {
          speaker: "{child}",
          text: "This is my favourite part of the whole day—no rush, no school bags, just {parent} sitting right next to my pillow. I don't want it to end yet!"
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}, can we make up ONE tiny story from your head before you turn off the lamp? About a sleepy cat on a tram!\""
        },
        childView: {
          speaker: "{child}",
          text: "Just a three-minute story! I'll close my eyes while you tell it, promise!"
        }
      },
      choices: [
        {
          id: "playful_tram_cat",
          style: "playful",
          label: "\"Okay, eyes closed under the quilt! Once upon a time, a ginger cat hopped on the ding-ding tram in Causeway Bay, curled up on the top deck, and fell fast asleep to the gentle *ding-ding*...\"",
          effects: { emotion: 6, trust: 7, health: 5, confidence: 3 },
          outcome: {
            expression: "tired",
            moodCue: "Drifting Off Happy",
            parentView: {
              speaker: "{child}",
              text: "{child} smiles with closed eyes, murmuring \"Ding-ding...\" softly. Before the ginger cat even reaches Happy Valley, {child} is peacefully asleep."
            },
            childView: {
              speaker: "{child}",
              text: "My head feels warm and floaty like clouds. Goodnight, ding-ding cat... goodnight, {parent}..."
            },
            memoryNote: "Fell asleep wrapped in imagination and unhurried bedtime closeness."
          }
        },
        {
          id: "empathetic_chat",
          style: "empathetic",
          label: "\"Our bodies need sleep now, so let's save the tram cat for tomorrow night—first, tell me one tiny thing that made you smile today, and I'll tell you mine.\"",
          effects: { emotion: 6, trust: 7, health: 6, independence: 2 },
          outcome: {
            expression: "happy",
            moodCue: "Warm & Content",
            parentView: {
              speaker: "{child}",
              text: "{child} thinks for a moment, whispers a tiny happy moment from kindergarten, listens to yours, and rolls over ready for sleep."
            },
            childView: {
              speaker: "{child}",
              text: "Sharing our favourite part of the day feels even cosier than a long story."
            },
            memoryNote: "Built a calm bedtime reflection habit that honoured both connection and rest."
          }
        },
        {
          id: "academic_vocab_quiz",
          style: "academic_push",
          label: "\"No extra story tonight—instead, let's quickly review the five English sight words from your book so you remember them tomorrow.\"",
          effects: { academics: 5, health: -2, emotion: -3, trust: -2 },
          outcome: {
            expression: "tired",
            moodCue: "Sleepy & Drilled",
            parentView: {
              speaker: "{child}",
              text: "{child} stifles a yawn and recites the five words mechanically before pulling the blanket over their face."
            },
            childView: {
              speaker: "{child}",
              text: "Even bedtime turns into revision... I just wanted to hear about the tram cat."
            },
            memoryNote: "Felt cozy bedtime moments turn into mini study checks."
          }
        },
        {
          id: "firm_lights_out",
          style: "firm",
          label: "\"We agreed on one book tonight, and our sleep clock says 9:10. Let's kiss goodnight now, and I promise the ding-ding cat starts tomorrow's bedtime.\"",
          effects: { health: 6, independence: 4, trust: 3 },
          outcome: {
            expression: "neutral",
            moodCue: "Settling Peacefully",
            parentView: {
              speaker: "{child}",
              text: "{child} gives a small yawn, checks that you'll really remember the cat tomorrow, and settles comfortably onto the pillow."
            },
            childView: {
              speaker: "{child}",
              text: "Fair deal—one book was the rule. Tomorrow night is ding-ding cat night!"
            },
            memoryNote: "Trusted predictable sleep routines paired with a kept promise."
          }
        }
      ]
    },

    {
      id: "hk_daily_fever_sick_day",
      title: "Low Fever on a Weekday Morning",
      sceneBg: "hk_bedroom",
      location: "Bedroom, 7:40 AM",
      initialExpression: "tired",
      initialMoodCue: "Warm & Sluggish",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "The ear thermometer beeps at 37.8°C. {child} has glassy eyes and a runny nose—right on a morning when you have a big team presentation AND {child}'s class has show-and-tell."
        },
        childView: {
          speaker: "{child}",
          text: "My forehead feels hot and my whole bed feels heavy. I really wanted to bring my little fire truck for show-and-tell, though..."
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}, my throat feels scratchy... do I have to stay home? I don't want to miss show-and-tell!\""
        },
        childView: {
          speaker: "{child}",
          text: "Plus {parent} is already wearing work clothes... am I ruining {parent}'s whole day?"
        }
      },
      choices: [
        {
          id: "empathetic_health_first",
          style: "empathetic",
          label: "Place a cool hand on their forehead: \"Your body is working hard to fight germs today, so rest comes first—health beats show-and-tell AND my meeting. Let's drink warm water and ask your teacher if you can share your fire truck once you're better.\"",
          effects: { health: 8, trust: 7, emotion: 6 },
          outcome: {
            expression: "shy",
            moodCue: "Cared For & Restful",
            parentView: {
              speaker: "{child}",
              text: "{child} sighs with visible relief, sips the warm water, and tucks the fire truck safely beside their pillow before drifting back to sleep."
            },
            childView: {
              speaker: "{child}",
              text: "{parent} isn't angry that I got sick! Taking care of my body really is the most important thing."
            },
            memoryNote: "Learned to listen to their body's need for rest without feeling guilty."
          }
        },
        {
          id: "playful_doctor_home",
          style: "playful",
          label: "\"Doctor {parent} orders one full day of Home Hospital! Your fire truck can guard the pillow while we sip warm congee and chase those sneaky germs away.\"",
          effects: { health: 7, emotion: 6, trust: 6 },
          outcome: {
            expression: "happy",
            moodCue: "Cozy Patient",
            parentView: {
              speaker: "{child}",
              text: "{child} cracks a weak smile and salutes from under the quilt: \"Okay Doctor {parent}, fire truck is on duty.\""
            },
            childView: {
              speaker: "{child}",
              text: "Home Hospital with warm congee! Being sick doesn't feel scary when {parent} is calm."
            },
            memoryNote: "Felt safe and comforted on a sick day instead of anxious about missing out."
          }
        },
        {
          id: "dismissive_stressed_sigh",
          style: "dismissive",
          label: "Sigh loudly while checking your work phone: \"Aiyoh, of ALL days to catch a fever! Why didn't you wear your cardigan yesterday? Now I have to scramble to cancel everything.\"",
          effects: { emotion: -6, trust: -5, health: 2, confidence: -3 },
          outcome: {
            expression: "crying",
            moodCue: "Guilty & Miserable",
            parentView: {
              speaker: "{child}",
              text: "{child}'s eyes well up under their hot forehead. \"Sorry {parent}... I can still go to school if you need to work...\""
            },
            childView: {
              speaker: "{child}",
              text: "Getting sick makes me a huge problem for {parent}. Next time I won't say when my throat hurts."
            },
            memoryNote: "Felt guilty for falling ill when adult schedules collided."
          }
        },
        {
          id: "academic_push_medicine",
          style: "academic_push",
          label: "\"Stay home and rest—and once the fever syrup kicks in this afternoon, let's catch up on the worksheets you're missing so you don't fall behind class.\"",
          effects: { health: -3, academics: 4, emotion: -4, trust: -3 },
          outcome: {
            expression: "tired",
            moodCue: "Weary & Pressured",
            parentView: {
              speaker: "{child}",
              text: "{child} nods heavily, blinking slowly against the pillow as they stare at their schoolbag across the room."
            },
            childView: {
              speaker: "{child}",
              text: "Even with a fever, worksheets still come first..."
            },
            memoryNote: "Felt pressure to keep up with schoolwork even while unwell."
          }
        }
      ]
    },

    {
      id: "hk_daily_morning_hike",
      title: "Family Walk on the Morning Trail",
      sceneBg: "hk_park",
      location: "Country Park Trail, Sunday 9:30 AM",
      initialExpression: "tired",
      initialMoodCue: "Out of Breath",
      setup: {
        parentView: {
          speaker: "Narrator",
          text: "You took advantage of crisp autumn weather for a short family walk up the paved trail overlooking the harbour. Halfway up a gentle slope, {child}'s steps slow down dramatically and they sit straight down on a stone kerb."
        },
        childView: {
          speaker: "{child}",
          text: "This hill keeps going up and up! My legs feel like noodles—I can see a butterfly though, and the breeze feels nice."
        }
      },
      prompt: {
        parentView: {
          speaker: "{child}",
          text: "\"{parent}, my legs stopped working! Carry me to the top? Please?\""
        },
        childView: {
          speaker: "{child}",
          text: "If I make my super-tired face, maybe I get a piggyback ride!"
        }
      },
      choices: [
        {
          id: "playful_explorer_steps",
          style: "playful",
          label: "\"Uh oh, low battery! Let's stop for two sips of water to recharge to 100%—then bet you can't spot three cool leaves or ants before we reach that green pavilion!\"",
          effects: { health: 7, confidence: 6, independence: 5, emotion: 5, trust: 5 },
          outcome: {
            expression: "excited",
            moodCue: "Recharged Explorer",
            parentView: {
              speaker: "{child}",
              text: "{child} gulps water, yells \"100 percent charged!\", and trots all the way up to the pavilion pointing out every leaf and beetle along the railing."
            },
            childView: {
              speaker: "{child}",
              text: "Whoa, I climbed the WHOLE slope on my own two feet! Look how tiny the buildings down there look!"
            },
            memoryNote: "Discovered their own physical stamina with playful encouragement."
          }
        },
        {
          id: "empathetic_pace_together",
          style: "empathetic",
          label: "\"That hill IS steep for shorter legs! Let's sit on this kerb together for two minutes, feel the breeze, and then walk up slowly hand in hand.\"",
          effects: { health: 6, emotion: 6, trust: 6, independence: 3 },
          outcome: {
            expression: "happy",
            moodCue: "Rested & Steady",
            parentView: {
              speaker: "{child}",
              text: "After catching their breath beside you, {child} stands up willingly and reaches for your hand, tackling the rest of the path at an easy rhythm."
            },
            childView: {
              speaker: "{child}",
              text: "Taking a quick breather doesn't mean quitting—and holding {parent}'s hand makes hills feel smaller."
            },
            memoryNote: "Learned to pace themselves outdoors without feeling rushed."
          }
        },
        {
          id: "protective_carry_all_way",
          style: "protective",
          label: "\"Come up on my back then—this slope is too tiring for little legs anyway!\"",
          effects: { health: -2, independence: -4, trust: 3, emotion: 2 },
          outcome: {
            expression: "happy",
            moodCue: "Enjoying the Ride",
            parentView: {
              speaker: "{child}",
              text: "{child} climbs happily onto your back and cheers all the way up while your shoulders ache for the remaining twenty minutes."
            },
            childView: {
              speaker: "{child}",
              text: "Free piggyback taxi! Whenever something gets hard, {parent} will carry me."
            },
            memoryNote: "Enjoyed the comfort of being carried, missing a chance to test their own legs."
          }
        },
        {
          id: "firm_push_on",
          style: "firm",
          label: "\"You're too big to be carried uphill now. Take a quick sip of water, stand up, and walk—the pavilion is right around the bend.\"",
          effects: { independence: 5, health: 4, emotion: -1, confidence: 2 },
          outcome: {
            expression: "neutral",
            moodCue: "Pouting, Yet Climbing",
            parentView: {
              speaker: "{child}",
              text: "{child} grumbles under their breath, takes a drink, and marches up the remaining bend—lighting up slightly once they spot the harbour view."
            },
            childView: {
              speaker: "{child}",
              text: "Hmph, no piggyback... okay, I actually DID make it up by myself though."
            },
            memoryNote: "Pushed past complaining and realized they could finish the climb."
          }
        }
      ]
    }
  ];

  /**
   * Collect all scripted events for the current stage tier
   */
  function getStageEventPool(ageMonths) {
    const stage = Config.getStageForAge(ageMonths);
    if (stage.id === "k1") return window.LittleEchoes.EventsAge3 || [];
    if (stage.id === "k2") return window.LittleEchoes.EventsAge4 || [];
    return window.LittleEchoes.EventsAge5 || [];
  }

  /**
   * Select the next event for the current month using age filters, priority anchors,
   * unseen preference, and Hong Kong slice-of-life fallback.
   */
  function pickNextEvent(gameState) {
    const age = gameState.ageMonths;
    const seen = new Set(gameState.seenEventIds || []);
    const stagePool = getStageEventPool(age);

    // 1. Check for stage-opening priority event (e.g., K1 Gate, K2 Helper Shoes, K3 P1 Interview)
    const priorityMatch = stagePool.find(
      (ev) => ev.priorityFirst && !seen.has(ev.id) && age >= ev.minMonths
    );
    if (priorityMatch) {
      return priorityMatch;
    }

    // 2. Check for graduation eve milestone near age 5y 8m–6y 0m
    if (age >= 68) {
      const gradEvent = stagePool.find(
        (ev) => ev.id === "age5_k3_graduation_eve" && !seen.has(ev.id)
      );
      if (gradEvent && (age >= 71 || Math.random() < 0.45)) {
        return gradEvent;
      }
    }

    // 3. Unseen stage events matching current age window
    const eligibleStageEvents = stagePool.filter(
      (ev) => !seen.has(ev.id) && age >= ev.minMonths && age <= ev.maxMonths
    );

    if (eligibleStageEvents.length > 0) {
      // Mix in an occasional slice-of-life event (20% chance after month 2) for natural HK rhythm
      const unseenSlice = SLICE_OF_LIFE_POOL.filter((ev) => !seen.has(ev.id));
      if (gameState.monthsPlayed >= 2 && unseenSlice.length > 0 && Math.random() < 0.22) {
        return unseenSlice[Math.floor(Math.random() * unseenSlice.length)];
      }
      return eligibleStageEvents[Math.floor(Math.random() * eligibleStageEvents.length)];
    }

    // 4. Any remaining unseen stage events (even slightly outside narrow window)
    const remainingStage = stagePool.filter((ev) => !seen.has(ev.id));
    if (remainingStage.length > 0) {
      return remainingStage[Math.floor(Math.random() * remainingStage.length)];
    }

    // 5. Unseen everyday Hong Kong slice-of-life events
    const unseenSlice = SLICE_OF_LIFE_POOL.filter((ev) => !seen.has(ev.id));
    if (unseenSlice.length > 0) {
      return unseenSlice[Math.floor(Math.random() * unseenSlice.length)];
    }

    // 6. Graceful replay pool if player keeps playing well past 36 months
    const combinedPool = [...stagePool, ...SLICE_OF_LIFE_POOL];
    const notLast = combinedPool.filter((ev) => !currentEvent || ev.id !== currentEvent.id);
    const fallbackPool = notLast.length > 0 ? notLast : combinedPool;
    return fallbackPool[Math.floor(Math.random() * fallbackPool.length)];
  }

  /**
   * Load an event into the active month slot at the "setup" beat
   */
  function loadMonthEvent() {
    const gameState = State.get();
    if (!gameState) return null;

    currentEvent = pickNextEvent(gameState);
    currentPhase = "setup";
    currentOutcome = null;

    if (currentEvent) {
      State.markEventSeen(currentEvent.id);
      State.setSceneVisuals({
        expression: currentEvent.initialExpression || "neutral",
        moodCue: currentEvent.initialMoodCue || "Curious",
        sceneBg: currentEvent.sceneBg || "hk_living_room",
        location: currentEvent.location || "Hong Kong"
      });
      State.save();
    }

    return getCurrentBeat();
  }

  /**
   * Start a fresh game at Age 3y 0m (K1)
   */
  function startNewGame(childName, parentRole) {
    State.createNew(childName, parentRole);
    pendingToasts = [];
    return loadMonthEvent();
  }

  /**
   * Resume saved game from localStorage
   */
  function resumeSavedGame() {
    const loaded = State.load();
    if (!loaded) return null;
    pendingToasts = [];
    return loadMonthEvent();
  }

  /**
   * Build the normalized UI beat payload for the active phase and perspective
   */
  function getCurrentBeat() {
    const gameState = State.get();
    if (!gameState || !currentEvent) return null;

    const stage = Config.getStageForAge(gameState.ageMonths);
    const isChildView = gameState.viewMode === "child";
    const viewKey = isChildView ? "childView" : "parentView";

    let speaker = "Narrator";
    let text = "";
    let expression = currentEvent.initialExpression || "neutral";
    let moodCue = currentEvent.initialMoodCue || "Curious";
    let choices = [];
    let canInteract = false;
    let showContinue = false;
    let nextButtonLabel = "Continue →";

    if (currentPhase === "setup") {
      const beat = currentEvent.setup[viewKey];
      speaker = State.formatText(beat.speaker);
      text = State.formatText(beat.text);
      showContinue = true;
      nextButtonLabel = "Listen →";
    } else if (currentPhase === "prompt") {
      const beat = currentEvent.prompt[viewKey];
      speaker = State.formatText(beat.speaker);
      text = State.formatText(beat.text);
      canInteract = true;
      choices = (currentEvent.choices || []).map((c) => ({
        id: c.id,
        label: State.formatText(c.label)
      }));
    } else if (currentPhase === "outcome" && currentOutcome) {
      const beat = currentOutcome[viewKey];
      speaker = State.formatText(beat.speaker);
      text = State.formatText(beat.text);
      expression = currentOutcome.expression || expression;
      moodCue = currentOutcome.moodCue || moodCue;
      showContinue = true;
      nextButtonLabel = "Next Month →";
    }

    // Consume any queued ability-unlock toasts for one-time display
    const toastsToShow = pendingToasts.slice();
    pendingToasts = [];

    return {
      phase: currentPhase,
      eventId: currentEvent.id,
      eventTitle: currentEvent.title,
      ageMonths: gameState.ageMonths,
      ageText: Config.formatAge(gameState.ageMonths),
      stage,
      sceneBg: currentEvent.sceneBg || "hk_living_room",
      location: currentEvent.location || "Hong Kong",
      isChildView,
      speaker,
      text,
      expression,
      moodCue,
      choices,
      canInteract,
      showContinue,
      nextButtonLabel,
      toasts: toastsToShow
    };
  }

  /**
   * Advance from setup -> prompt, or from outcome -> next month
   */
  function advanceBeat() {
    const gameState = State.get();
    if (!gameState || !currentEvent) return null;

    if (currentPhase === "setup") {
      currentPhase = "prompt";
      return getCurrentBeat();
    }

    if (currentPhase === "outcome") {
      const newlyUnlocked = State.advanceMonth();
      newlyUnlocked.forEach((ability) => {
        if (ability.toast) {
          pendingToasts.push(State.formatText(ability.toast));
        }
      });

      // Gentle non-forcing milestone note upon reaching Age 6y 0m (72 months)
      if (gameState.ageMonths === Config.TIMELINE.TARGET_END_MONTHS) {
        pendingToasts.push(
          State.formatText(
            "{child} has reached Age 6 (Primary 1)! You can click 'End & Reflect' anytime for your full Note Card, or keep playing."
          )
        );
      }

      return loadMonthEvent();
    }

    return getCurrentBeat();
  }

  /**
   * Resolve a preset parent dialogue choice
   */
  function selectChoice(choiceId) {
    const gameState = State.get();
    if (!gameState || !currentEvent || currentPhase !== "prompt") return null;

    const choice = (currentEvent.choices || []).find((c) => c.id === choiceId);
    if (!choice) return null;

    State.applyStatEffects(choice.effects);
    State.recordParentStyle(choice.style, false);
    State.addMemory({
      eventId: currentEvent.id,
      eventTitle: currentEvent.title,
      parentSaid: State.formatText(choice.label),
      childFelt: State.formatText(choice.outcome.childView.text),
      style: choice.style,
      memoryNote: State.formatText(choice.outcome.memoryNote)
    });

    currentOutcome = choice.outcome;
    currentPhase = "outcome";

    State.setSceneVisuals({
      expression: choice.outcome.expression,
      moodCue: choice.outcome.moodCue
    });
    State.save();

    return getCurrentBeat();
  }

  /**
   * Resolve free-text parent speech (offline tone engine or optional live Gemini API)
   */
  async function submitCustomSpeech(rawText) {
    const gameState = State.get();
    if (!gameState || !currentEvent || currentPhase !== "prompt") return null;

    const cleaned = (rawText || "").trim();
    if (!cleaned) return null;

    const result = await SpeechAnalyzer.analyze(cleaned, currentEvent, gameState);
    if (!result || !result.outcome) return null;

    State.applyStatEffects(result.effects);
    State.recordParentStyle(result.style, true);
    State.addMemory({
      eventId: currentEvent.id,
      eventTitle: currentEvent.title,
      parentSaid: cleaned,
      childFelt: State.formatText(result.outcome.childView.text),
      style: result.style,
      memoryNote: State.formatText(result.outcome.memoryNote)
    });

    currentOutcome = result.outcome;
    currentPhase = "outcome";

    State.setSceneVisuals({
      expression: result.outcome.expression,
      moodCue: result.outcome.moodCue
    });
    State.save();

    return getCurrentBeat();
  }

  /**
   * Toggle between Parent View and Child View mid-scene without losing progress
   */
  function toggleViewMode() {
    State.toggleViewMode();
    return getCurrentBeat();
  }

  function setViewMode(mode) {
    State.setViewMode(mode);
    return getCurrentBeat();
  }

  /**
   * Generate the End-of-Game Parenting Reflection Note Card on demand
   */
  function getNoteCard() {
    const gameState = State.get();
    if (!gameState) return null;
    return Reflection.generateNoteCard(gameState);
  }

  return {
    startNewGame,
    resumeSavedGame,
    getCurrentBeat,
    advanceBeat,
    selectChoice,
    submitCustomSpeech,
    toggleViewMode,
    setViewMode,
    getNoteCard
  };
})();