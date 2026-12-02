/* ==========================================================================
   Little Echoes — Age 3 (K1) Hong Kong Event Pool (36–47 Months)
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};
window.LittleEchoes.EventsAge3 = [
  {
    id: "age3_k1_gate",
    title: "The K1 Morning Drop-Off",
    minMonths: 36,
    maxMonths: 42,
    priorityFirst: true,
    sceneBg: "hk_kindergarten",
    location: "Kindergarten Gate, 8:45 AM",
    initialExpression: "crying",
    initialMoodCue: "Clinging & Scared",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "The morning bell chimes inside the estate kindergarten. Miss Chan crouches down with a warm smile, holding out a tiny temperature scanner. Behind you, two other K1 parents are waiting in line. {child} locks both arms around your leg and refuses to let go."
      },
      childView: {
        speaker: "{child}",
        text: "The room smells like floor cleaner and loud voices. Everyone is so tall. If {parent} walks past that glass door, what if {parent} forgets to come back?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"No school! {parent} don't go! My tummy hurts... stay with me!\""
      },
      childView: {
        speaker: "{child}",
        text: "My throat feels hot and tight. Maybe if I hold on hard enough, we can go home and play blocks instead."
      }
    },
    choices: [
      {
        id: "empathy_anchor",
        style: "empathetic",
        label: "\"I know the classroom feels big and scary right now. Let's do our secret hand-squeeze—I'll be right at this gate after snack time.\"",
        effects: { emotion: 6, trust: 7, confidence: 3, independence: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Tearful but Braver",
          parentView: {
            speaker: "{child}",
            text: "{child} sniffs loudly, presses their small palm against yours three times, and slowly lets Miss Chan take their other hand. They look back twice—waving with tiny, trembling fingers."
          },
          childView: {
            speaker: "{child}",
            text: "My tummy still feels bumpy, but {parent} didn't get angry. Three squeezes means {parent} remembers. After crackers and milk, {parent} will be at the door."
          },
          memoryNote: "Learned that goodbye hurts, but {parent} always keeps a promise."
        }
      },
      {
        id: "playful_mission",
        style: "playful",
        label: "\"Whoa, your teddy inside your bag is nervous too! Can you be the big boss and show Teddy where the toy corner is?\"",
        effects: { emotion: 4, trust: 4, confidence: 5, independence: 4 },
        outcome: {
          expression: "neutral",
          moodCue: "Distracted & Curious",
          parentView: {
            speaker: "{child}",
            text: "{child} blinks through wet eyelashes and pats their backpack zipper. \"Teddy... scared?\" They step forward a few inches so Miss Chan can inspect the bag."
          },
          childView: {
            speaker: "{child}",
            text: "Wait—Teddy is smaller than me. If I hold Teddy's paw, maybe the big room isn't as scary."
          },
          memoryNote: "Turned K1 morning jitters into a brave mission for a plushie."
        }
      },
      {
        id: "firm_quick",
        style: "firm",
        label: "\"You're a K1 kid now, stop crying. Other kids are watching. Go inside with Miss Chan—I'll be late for the MTR.\"",
        effects: { emotion: -4, trust: -4, independence: 3, confidence: -3 },
        outcome: {
          expression: "sad",
          moodCue: "Quietly Shutting Down",
          parentView: {
            speaker: "{child}",
            text: "{child}'s cries hitch into quiet hiccups. They drop their gaze to their white Velcro shoes and let Miss Chan guide them inside without looking back."
          },
          childView: {
            speaker: "{child}",
            text: "The other kids are staring. Crying makes {parent} frown and walk away faster. Next time I should hide my tears before the gate."
          },
          memoryNote: "Swallowed tears at the K1 gate after feeling rushed and embarrassed."
        }
      },
      {
        id: "protective_linger",
        style: "protective",
        label: "\"Aiyoh, don't cry baby! Let me ask Miss Chan if I can sit inside the classroom with you for half an hour.\"",
        effects: { emotion: 2, trust: 3, independence: -5, confidence: -3 },
        outcome: {
          expression: "anxious",
          moodCue: "Relieved, Still Clinging",
          parentView: {
            speaker: "{child}",
            text: "{child} immediately buries their face into your shoulder, gripping tighter as you negotiate with an awkward Miss Chan. When you finally leave later, the crying starts twice as loud."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} stayed because this room really IS too scary for me to handle alone. I don't think I can do school without {parent}."
          },
          memoryNote: "Felt safer when {parent} lingered, but grew more unsure about facing school alone."
        }
      }
    ]
  },

  {
    id: "age3_mtr_meltdown",
    title: "Rush Hour on the Tsuen Wan Line",
    minMonths: 36,
    maxMonths: 47,
    sceneBg: "hk_mtr",
    location: "MTR Cabin, 6:15 PM",
    initialExpression: "angry",
    initialMoodCue: "Overstimulated",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "The train screeches into Admiralty. Commuters press around the stainless steel pole, glued to their phones. Someone accidentally bumps {child}'s dropped Octopus card holder. Exhausted from a long day, {child} collapses flat onto the MTR floor and starts screaming."
      },
      childView: {
        speaker: "{child}",
        text: "The lights are too bright, the train is screaming, my legs ache, and there are giant backpacks everywhere! Nobody can see me down here!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"NO! I WANT TO SIT ON THE FLOOR! DON'T TOUCH ME!\""
      },
      childView: {
        speaker: "{child}",
        text: "Two aunties just clicked their tongues. Everything in my chest feels like it's going to explode."
      }
    },
    choices: [
      {
        id: "empathy_crouch",
        style: "empathetic",
        label: "Ignore the stares, crouch beside {child}, and whisper: \"The train is so loud and crowded. Hold my hand—we're getting off in two stops.\"",
        effects: { emotion: 6, trust: 7, health: 2, confidence: 2 },
        outcome: {
          expression: "tired",
          moodCue: "Calming Down",
          parentView: {
            speaker: "{child}",
            text: "Ignoring the awkward glances around you, you stay calm at eye level. {child}'s kicking slows down, and they scramble into your arms, burying their red face in your collar."
          },
          childView: {
            speaker: "{child}",
            text: "{parent}'s voice is quiet, not sharp like the train brakes. Even with all these strangers looking, {parent} isn't ashamed of me."
          },
          memoryNote: "Felt shielded from an overwhelming MTR rush hour by {parent}'s steady voice."
        }
      },
      {
        id: "playful_countdown",
        style: "playful",
        label: "\"Quick, look up at the glowing red dots! Can you help {parent} count how many lights are left before our station?\"",
        effects: { emotion: 4, trust: 4, academics: 2, confidence: 3 },
        outcome: {
          expression: "neutral",
          moodCue: "Focused on Lights",
          parentView: {
            speaker: "{child}",
            text: "You lift {child} onto your hip so they can see the route map above the doors. Sniffling, they jab a chubby finger toward the blinking LEDs: \"One... two...\""
          },
          childView: {
            speaker: "{child}",
            text: "Oh, the little red dot is blinking! Up here I can actually breathe again."
          },
          memoryNote: "Learned to ride out sensory overload by counting the MTR route lights."
        }
      },
      {
        id: "dismissive_shame",
        style: "dismissive",
        label: "\"Get up right now! Look, the uncle over there is going to call the MTR security if you don't behave!\"",
        effects: { emotion: -6, trust: -6, confidence: -4 },
        outcome: {
          expression: "anxious",
          moodCue: "Frozen in Fear",
          parentView: {
            speaker: "{child}",
            text: "{child} freezes immediately, eyes darting nervously toward the man in the suit nearby. They scramble up in silence, clutching your trousers tightly for the rest of the ride."
          },
          childView: {
            speaker: "{child}",
            text: "Is that uncle really going to take me away? My heart is pounding so fast. Don't make a sound."
          },
          memoryNote: "Stopped crying on the MTR out of fear of strangers rather than feeling calm."
        }
      },
      {
        id: "firm_boundary",
        style: "firm",
        label: "\"The floor is dirty and people might step on your fingers. I'm picking you up now, and you can be mad in my arms.\"",
        effects: { emotion: 3, trust: 3, health: 3, independence: 1 },
        outcome: {
          expression: "angry",
          moodCue: "Grumpy but Safe",
          parentView: {
            speaker: "{child}",
            text: "{child} squirms and pouts against your shoulder as you lift them safely off the floor, kicking once—then rests their heavy head down as the train hums along."
          },
          childView: {
            speaker: "{child}",
            text: "I'm STILL mad! ...Okay, {parent}'s shoulder is actually softer than the cold floor."
          },
          memoryNote: "Experienced a firm safety boundary without being shamed in public."
        }
      }
    ]
  },

  {
    id: "age3_cha_chaan_teng_ipad",
    title: "Dinner at the Cha Chaan Teng",
    minMonths: 37,
    maxMonths: 47,
    sceneBg: "hk_cha_chaan_teng",
    location: "Neighbourhood Cha Chaan Teng, 7:10 PM",
    initialExpression: "angry",
    initialMoodCue: "Demanding Screen",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You're squeezed into a red booth after a brutal workday. Steaming macaroni soup and baked pork chop rice arrive. Before picking up the spoon, {child} lunges across the Formica table for your phone."
      },
      childView: {
        speaker: "{child}",
        text: "I'm bored waiting and this chair is sticky. At home, cartoons make dinner go faster!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Want Peppa! Put on Peppa or I won't eat my noodles!\""
      },
      childView: {
        speaker: "{child}",
        text: "{parent} looks super tired. If I shout just a little louder, maybe the phone will come out."
      }
    },
    choices: [
      {
        id: "firm_warm_rule",
        style: "firm",
        label: "\"No phones while we eat—our eyes and hands are for food and talking. Do you want to fish out the ham or the macaroni first?\"",
        effects: { health: 6, independence: 4, emotion: 2, trust: 3 },
        outcome: {
          expression: "neutral",
          moodCue: "Reluctantly Eating",
          parentView: {
            speaker: "{child}",
            text: "{child} groans dramatically and slams the plastic spoon once—then peers into the bowl. \"I get the pink ham...\" They start scooping clumsily on their own."
          },
          childView: {
            speaker: "{child}",
            text: "Hmph. No cartoons. Wait—if I pick out all the ham pieces first, it's kind of like a treasure hunt."
          },
          memoryNote: "Built mealtime focus without relying on an electronic pacifier."
        }
      },
      {
        id: "playful_story",
        style: "playful",
        label: "\"My phone is taking a nap in my pocket! Instead, let's see if your spoon can be a mini-bus picking up macaroni passengers.\"",
        effects: { health: 5, emotion: 5, trust: 5, confidence: 2 },
        outcome: {
          expression: "happy",
          moodCue: "Giggling at Table",
          parentView: {
            speaker: "{child}",
            text: "{child} forgets the phone instantly and makes a loud engine sound, zooming the spoon into their mouth while spilling a tiny drop of soup on their bib."
          },
          childView: {
            speaker: "{child}",
            text: "Beep beep! {parent} is actually playing with me instead of looking at work messages!"
          },
          memoryNote: "Discovered that mealtime chats with {parent} were more fun than screens."
        }
      },
      {
        id: "dismissive_give_phone",
        style: "dismissive",
        label: "\"Fine, just take it and keep the volume low. Let me eat my dinner in peace for ten minutes.\"",
        effects: { health: -4, emotion: -2, trust: -2, independence: -3 },
        outcome: {
          expression: "neutral",
          moodCue: "Zoned Out",
          parentView: {
            speaker: "{child}",
            text: "Instant silence. {child}'s eyes lock onto the bright screen, opening their mouth mechanically only when you lean over to spoon-feed them."
          },
          childView: {
            speaker: "{child}",
            text: "Yay, cartoons! I don't even taste the soup... and {parent} looks happier when I'm quiet."
          },
          memoryNote: "Learned that loud demands unlock screens—and that dinner is a silent, separate time."
        }
      },
      {
        id: "empathetic_tired",
        style: "empathetic",
        label: "\"You're tired and want to relax with a show, huh? Me too. Let's eat together first, and we'll watch one episode on the sofa at home.\"",
        effects: { emotion: 5, trust: 6, health: 4, independence: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Soothed & Cooperative",
          parentView: {
            speaker: "{child}",
            text: "{child} pouts for a few seconds, kicks the booth bench gently, then nods. \"Pink episode at home?\" They pick up the spoon."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} is tired too! Okay, I can wait until we get home if it's a real deal."
          },
          memoryNote: "Practised waiting for a reward while feeling understood at the dinner table."
        }
      }
    ]
  },

  {
    id: "age3_typhoon_t8",
    title: "Typhoon Signal No. 8",
    minMonths: 38,
    maxMonths: 47,
    sceneBg: "hk_typhoon_window",
    location: "Living Room, T8 Afternoon",
    initialExpression: "anxious",
    initialMoodCue: "Startled by Wind",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "The Observatory hoisted Signal No. 8 at noon. Rain lashes horizontally against the taped living room window, and the aluminium frame whistles loudly with every gust. {child} drops their crayons and covers both ears."
      },
      childView: {
        speaker: "{child}",
        text: "The window is howling like a giant monster! Why did {parent} put big white X's on the glass? Is the wind going to break our home?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}! The wind is shouting at us! Is the window going to fly away?\""
      },
      childView: {
        speaker: "{child}",
        text: "My hands are cold. Even the tall building across the road disappeared into white fog."
      }
    },
    choices: [
      {
        id: "empathy_explain",
        style: "empathetic",
        label: "Pull {child} onto your lap under a blanket: \"That whistling sound is super scary! Our walls are strong concrete, and we're safe inside together.\"",
        effects: { emotion: 6, trust: 7, health: 3, confidence: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Cozy & Reassured",
          parentView: {
            speaker: "{child}",
            text: "{child} burrows under the blanket, peeking out at the rain with one eye. \"Strong concrete?\" Their tight shoulders finally soften against your chest."
          },
          childView: {
            speaker: "{child}",
            text: "{parent}'s heartbeat is steady even when the wind screams. Our flat feels like a warm cave."
          },
          memoryNote: "Found calm inside a T8 storm wrapped safely in {parent}'s arms."
        }
      },
      {
        id: "playful_fort",
        style: "playful",
        label: "\"The typhoon is just blowing giant bubbles outside! Want to build a cushion fortress in the hallway and have an indoor picnic?\"",
        effects: { emotion: 5, trust: 5, confidence: 5, independence: 2 },
        outcome: {
          expression: "excited",
          moodCue: "Delighted",
          parentView: {
            speaker: "{child}",
            text: "Fear flips to excitement. {child} drags two sofa cushions across the floor with all their might, giggling whenever thunder rumbles in the distance."
          },
          childView: {
            speaker: "{child}",
            text: "Whoa, a typhoon picnic! I'm not even scared anymore—the wind can't get into our pillow castle!"
          },
          memoryNote: "Turned a frightening Hong Kong typhoon day into a favourite indoor memory."
        }
      },
      {
        id: "academic_curious",
        style: "academic_push",
        label: "\"Don't be silly, it's just air pressure. Since school is cancelled, let's sit at the table and finish two pages of your English tracing book.\"",
        effects: { academics: 6, emotion: -4, trust: -3, confidence: -2 },
        outcome: {
          expression: "sad",
          moodCue: "Tense & Distracted",
          parentView: {
            speaker: "{child}",
            text: "{child} climbs onto the chair, gripping the pencil too tightly. Every time the window rattles, their line wobbles off the dotted letter 'B'."
          },
          childView: {
            speaker: "{child}",
            text: "My hand keeps shaking when the wind bangs. Why do we have to write letters when the sky is angry?"
          },
          memoryNote: "Spent a stormy T8 afternoon tracing letters while still feeling uneasy."
        }
      },
      {
        id: "dismissive_busy",
        style: "dismissive",
        label: "\"Nothing's going to happen, you're being dramatic. Go play in your corner—I still have WFH emails to clear.\"",
        effects: { emotion: -5, trust: -6, independence: 1, confidence: -3 },
        outcome: {
          expression: "anxious",
          moodCue: "Lonely & Jumpy",
          parentView: {
            speaker: "{child}",
            text: "{child} quietly drags their plushie behind the sofa, sitting alone with their knees tucked up whenever the rain slams against the glass."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} is staring at the laptop. I shouldn't bother grown-ups when I'm scared."
          },
          memoryNote: "Hid behind the sofa during a T8 typhoon after feeling brushed off."
        }
      }
    ]
  },

  {
    id: "age3_park_sharing",
    title: "The Yellow Excavator at the Estate Park",
    minMonths: 39,
    maxMonths: 47,
    sceneBg: "hk_park",
    location: "Estate Podium Playground, 4:30 PM",
    initialExpression: "angry",
    initialMoodCue: "Possessive",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "It's golden hour at the podium playground. Another toddler toddles over and reaches straight for {child}'s favourite yellow toy excavator. {child} yanks it back hard and shoves the other child's arm. The other child's grandmother gasps loudly."
      },
      childView: {
        speaker: "{child}",
        text: "Hey! That's MY digger! I wasn't done digging the road yet—he just grabbed it without asking!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"MINE! Go away! Don't take my digger!\""
      },
      childView: {
        speaker: "{child}",
        text: "Uh oh... the other grandma is looking right at {parent}. Am I in big trouble?"
      }
    },
    choices: [
      {
        id: "firm_teach_words",
        style: "firm",
        label: "Hold {child}'s hand gently: \"I won't let you push. It's okay to keep playing with your toy—use your words and say 'Not yet, my turn.'\"",
        effects: { emotion: 4, confidence: 5, independence: 5, trust: 4 },
        outcome: {
          expression: "neutral",
          moodCue: "Learning Boundaries",
          parentView: {
            speaker: "{child}",
            text: "{child} blinks, lowers their tense shoulders, and mumbles toward the other toddler: \"My turn... later you play.\" You offer the other grandmother a calm, polite smile."
          },
          childView: {
            speaker: "{child}",
            text: "Wait—I don't HAVE to give it away right away just because I shouldn't push? Words actually work!"
          },
          memoryNote: "Learned that hands aren't for pushing, and words can protect a turn."
        }
      },
      {
        id: "protective_force_share",
        style: "protective",
        label: "Apologise hastily to the grandmother and hand the toy over: \"So sorry! {child}, be a good kid and give the digger to Didi right now!\"",
        effects: { emotion: -4, trust: -4, confidence: -4, independence: -3 },
        outcome: {
          expression: "crying",
          moodCue: "Betrayed & Upset",
          parentView: {
            speaker: "{child}",
            text: "{child} bursts into fresh tears as the other toddler walks off with their excavator. The grandmother praises you for being polite, while {child} kicks the rubber mat furiously."
          },
          childView: {
            speaker: "{child}",
            text: "Why did {parent} give my favourite toy to a stranger just to look nice? Nobody asked me!"
          },
          memoryNote: "Felt forced to surrender a treasured toy to keep peace with strangers."
        }
      },
      {
        id: "empathy_repair",
        style: "empathetic",
        label: "\"You got mad because he grabbed without asking. Pushing hurts his arm, though—let's check if he's okay, then decide if you want to trade toys.\"",
        effects: { emotion: 6, trust: 6, confidence: 3, independence: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Thoughtful",
          parentView: {
            speaker: "{child}",
            text: "{child} peeks at the other boy's surprised face, softly says \"Sorry,\" and offers him the little plastic bucket instead while keeping the excavator."
          },
          childView: {
            speaker: "{child}",
            text: "Oh... he actually looks a bit sad. He can have the blue bucket so we can both dig."
          },
          memoryNote: "Practised checking on someone's feelings while finding a fair compromise."
        }
      },
      {
        id: "dismissive_leave",
        style: "dismissive",
        label: "\"Aiyoh, so embarrassing! That's it, playground time is over—we're going straight upstairs right now.\"",
        effects: { emotion: -5, trust: -4, health: -2, confidence: -3 },
        outcome: {
          expression: "angry",
          moodCue: "Stomping Home",
          parentView: {
            speaker: "{child}",
            text: "You scoop up the toys and head for the lift lobby while {child} wails all the way past the security guard."
          },
          childView: {
            speaker: "{child}",
            text: "We didn't even get to go on the slide. Whenever I mess up, everything fun gets taken away."
          },
          memoryNote: "Cut a park visit short in embarrassment without learning how to repair conflict."
        }
      }
    ]
  },

  {
    id: "age3_grandma_snacks",
    title: "Sunday Visit: Po Po's Jelly Cups",
    minMonths: 40,
    maxMonths: 47,
    sceneBg: "hk_living_room",
    location: "Living Room, 5:20 PM",
    initialExpression: "excited",
    initialMoodCue: "Sugar-Eager",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "Po Po just visited and secretly pressed two bright mango jelly cups and a Yakult into {child}'s hands—twenty minutes before dinner. Po Po laughs from the doorway: \"Just one! Kids need sweet energy!\" {child} is already peeling the foil lid."
      },
      childView: {
        speaker: "{child}",
        text: "Po Po ALWAYS brings the best snacks! Wait—why is {parent}'s face doing that tight-eyebrow look?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Po Po said I can eat it! Look {parent}, mango!\""
      },
      childView: {
        speaker: "{child}",
        text: "If I slurp it super fast, maybe nobody will stop me!"
      }
    },
    choices: [
      {
        id: "firm_respectful",
        style: "firm",
        label: "\"Thank you Po Po! Let's put these VIP jellies on the fridge door—you can have one right after we finish our rice and veggies.\"",
        effects: { health: 6, trust: 4, independence: 3, emotion: 2 },
        outcome: {
          expression: "happy",
          moodCue: "Accepting the Plan",
          parentView: {
            speaker: "{child}",
            text: "{child} hesitates for a beat, then trots proudly to the kitchen to place the jellies on the lower shelf. Even Po Po nods approvingly at the diplomacy."
          },
          childView: {
            speaker: "{child}",
            text: "VIP jelly! Nobody's fighting, and it's waiting right there for me after dinner."
          },
          memoryNote: "Saw {parent} hold a healthy routine politely without causing family friction."
        }
      },
      {
        id: "playful_taste_judge",
        style: "playful",
        label: "\"Whoa, mango treasure! Our tummies need warm soup first so the jelly has a soft bed to land on. Want to pick which bowl gets the VIP dessert?\"",
        effects: { health: 5, emotion: 5, trust: 5, confidence: 2 },
        outcome: {
          expression: "excited",
          moodCue: "Giggling",
          parentView: {
            speaker: "{child}",
            text: "{child} laughs at the idea of a 'jelly bed' and sets the cups carefully beside the rice cooker before washing their hands."
          },
          childView: {
            speaker: "{child}",
            text: "Haha, the mango jelly needs a soup pillow! Okay, I'll eat fast!"
          },
          memoryNote: "Learned healthy food pacing through humour instead of a tug-of-war."
        }
      },
      {
        id: "dismissive_snap",
        style: "dismissive",
        label: "Snatch the cups away: \"I told Po Po a hundred times no sweets before dinner! Why don't either of you ever listen?\"",
        effects: { emotion: -5, trust: -5, health: 3 },
        outcome: {
          expression: "crying",
          moodCue: "Shocked & Confused",
          parentView: {
            speaker: "{child}",
            text: "The room turns icy. Po Po mutters quietly and steps out early, while {child} sobs on the floor, unsure why a gift turned into an argument."
          },
          childView: {
            speaker: "{child}",
            text: "Did I make {parent} mad at Po Po? I just wanted to share my mango..."
          },
          memoryNote: "Felt caught in the middle when adult tension erupted over a snack."
        }
      },
      {
        id: "protective_cave",
        style: "protective",
        label: "Sigh softly and let it go: \"Alright, just eat half so you don't cry...\"",
        effects: { health: -4, independence: -2, emotion: 1, trust: 1 },
        outcome: {
          expression: "happy",
          moodCue: "Triumphant",
          parentView: {
            speaker: "{child}",
            text: "{child} devours both jellies in ninety seconds—and later pushes their entire bowl of steamed fish and choy sum away at dinner."
          },
          childView: {
            speaker: "{child}",
            text: "Score! Whenever Po Po visits, the rules melt away."
          },
          memoryNote: "Noticed that household rules bent whenever conflict felt awkward."
        }
      }
    ]
  },

  {
    id: "age3_bedtime_monster",
    title: "The Shadow Behind the Curtain",
    minMonths: 41,
    maxMonths: 47,
    sceneBg: "hk_bedroom",
    location: "Bedroom, 9:40 PM",
    initialExpression: "anxious",
    initialMoodCue: "Wide Awake & Scared",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You've already read three storybooks, fetched two sips of water, and tucked the quilt in twice. Just as you turn off the main ceiling light, a passing bus throws a moving shadow across the curtain. {child} bolts upright."
      },
      childView: {
        speaker: "{child}",
        text: "When the room goes dark, my jacket on the chair turns into a tall crab with arms! Please don't close the door yet..."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, don't turn off the light! There's something moving on the curtain! Stay here!\""
      },
      childView: {
        speaker: "{child}",
        text: "If I close my eyes, the shadow might walk closer to my bed."
      }
    },
    choices: [
      {
        id: "empathy_inspect",
        style: "empathetic",
        label: "\"Let's walk over and check it together. See? It's just the KMB bus headlights outside and your raincoat. We can leave the warm nightlight on.\"",
        effects: { emotion: 6, trust: 6, health: 5, confidence: 4 },
        outcome: {
          expression: "tired",
          moodCue: "Safe & Sleepy",
          parentView: {
            speaker: "{child}",
            text: "Holding your hand, {child} pokes the raincoat sleeve suspiciously, lets out a tiny sigh of relief, and curls back under the quilt as the amber nightlight glows."
          },
          childView: {
            speaker: "{child}",
            text: "Oh... it really is just my yellow raincoat. Testing scary things with {parent} makes them shrink."
          },
          memoryNote: "Learned to face nighttime fears with curiosity instead of panic."
        }
      },
      {
        id: "playful_spray",
        style: "playful",
        label: "\"Oh, that's just Captain Bus-Light saying goodnight! Want to wave goodbye to the shadow together before we power up your dream blanket?\"",
        effects: { emotion: 5, trust: 5, health: 4, confidence: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Giggling, Ready to Sleep",
          parentView: {
            speaker: "{child}",
            text: "{child} waves sleepily at the curtain: \"Bye-bye bus shadow!\" Within five minutes, their breathing turns slow and even."
          },
          childView: {
            speaker: "{child}",
            text: "Haha, shadows aren't monsters—they're just buses driving home to sleep too."
          },
          memoryNote: "Transformed bedtime shadows into a friendly goodnight ritual."
        }
      },
      {
        id: "dismissive_rational",
        style: "dismissive",
        label: "\"There's no such thing as monsters, you're three years old! Lie down and close your eyes right now, I have laundry to fold.\"",
        effects: { emotion: -5, trust: -5, health: -3, confidence: -2 },
        outcome: {
          expression: "anxious",
          moodCue: "Stiff Under Covers",
          parentView: {
            speaker: "{child}",
            text: "{child} pulls the blanket all the way over their head and stays completely still, though you hear them tossing awake for another forty minutes."
          },
          childView: {
            speaker: "{child}",
            text: "I'm NOT lying... it really looked scary. Better not call {parent} again."
          },
          memoryNote: "Lay awake under the blanket after nighttime fears were brushed aside."
        }
      },
      {
        id: "protective_cosleep",
        style: "protective",
        label: "\"Okay, okay, come squeeze into our bed tonight—we'll leave the hallway light blazing bright.\"",
        effects: { emotion: 3, trust: 3, health: -2, independence: -4 },
        outcome: {
          expression: "happy",
          moodCue: "Relieved but Restless",
          parentView: {
            speaker: "{child}",
            text: "{child} leaps happily onto your pillow, kicking gently in their sleep all night while neither of you gets deep rest."
          },
          childView: {
            speaker: "{child}",
            text: "Yay, {parent}'s bed! My own room is still too spooky at night."
          },
          memoryNote: "Found instant comfort in {parent}'s bed, though their own room still felt daunting."
        }
      }
    ]
  },

  {
    id: "age3_wall_drawing",
    title: "Crayon Mural on the Living Room Wall",
    minMonths: 42,
    maxMonths: 47,
    sceneBg: "hk_living_room",
    location: "Living Room, Saturday Morning",
    initialExpression: "proud",
    initialMoodCue: "Proud of 'Art'",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You stepped into the kitchen for three minutes to brew coffee. When you walk back out, there is a sweeping purple and green crayon swirl across the freshly painted white living room wall—right beside the landlord's TV console. {child} beams up at you."
      },
      childView: {
        speaker: "{child}",
        text: "Paper was way too tiny for a whole MTR train! Look how big and fast I drew it—{parent} is going to love it!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Look {parent}! I drew the big green train for you! Is it pretty?\""
      },
      childView: {
        speaker: "{child}",
        text: "Wait... why did {parent} freeze holding the coffee mug?"
      }
    },
    choices: [
      {
        id: "firm_repair",
        style: "firm",
        label: "Take a deep breath: \"I can see you worked hard on that train, AND crayons are only for paper, never walls. Come—let's grab a damp cloth and clean it together.\"",
        effects: { independence: 6, confidence: 4, trust: 4, emotion: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Focused on Helping",
          parentView: {
            speaker: "{child}",
            text: "{child}'s smile dips briefly, then they grab the magic sponge enthusiastically and scrub alongside you. \"Sorry wall... next time big paper.\""
          },
          childView: {
            speaker: "{child}",
            text: "Oops, walls aren't paper! Helping wipe it off actually makes me feel grown-up, not bad."
          },
          memoryNote: "Learned responsibility by helping clean up a mistake without being shamed."
        }
      },
      {
        id: "playful_redirect",
        style: "playful",
        label: "\"Whoa, that's a giant train—way too big for our wall! Let's wash this track off first, then tape two big newspapers on the floor for a real mega-station.\"",
        effects: { confidence: 6, emotion: 5, trust: 5, independence: 3 },
        outcome: {
          expression: "excited",
          moodCue: "Eager to Draw Properly",
          parentView: {
            speaker: "{child}",
            text: "{child} helps wipe the wall with giggles, then happily lies on their tummy drawing a sprawling station across taped-up paper."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} liked my train idea AND showed me where giant trains belong!"
          },
          memoryNote: "Had creative energy redirected into a safe outlet instead of shut down."
        }
      },
      {
        id: "dismissive_yell",
        style: "dismissive",
        label: "\"What did you do?! Do you know how much the deposit on this flat costs?! No crayons for a whole week!\"",
        effects: { emotion: -6, trust: -6, confidence: -6 },
        outcome: {
          expression: "crying",
          moodCue: "Startled & Ashamed",
          parentView: {
            speaker: "{child}",
            text: "{child} flinches and drops the purple crayon as if it burned their fingers. Their proud grin collapses into frantic sobs."
          },
          childView: {
            speaker: "{child}",
            text: "I thought I made a surprise for {parent}... why am I always ruining things?"
          },
          memoryNote: "Felt crushed when an excited creative gesture triggered an angry outburst."
        }
      },
      {
        id: "academic_structured",
        style: "academic_push",
        label: "\"No scribbling on walls! Drawing means colouring neatly inside the lines of your workbook—come sit at the desk properly.\"",
        effects: { academics: 4, confidence: -4, emotion: -2, independence: -2 },
        outcome: {
          expression: "sad",
          moodCue: "Careful & Stiff",
          parentView: {
            speaker: "{child}",
            text: "{child} sits quietly at the small desk, gripping the crayon rigidly and nervously asking \"Is this right?\" after every single stroke."
          },
          childView: {
            speaker: "{child}",
            text: "My trains aren't good enough. I only get praise if I stay inside the black lines."
          },
          memoryNote: "Started worrying about 'drawing correctly' instead of enjoying imagination."
        }
      }
    ]
  },

  {
    id: "age3_why_phase",
    title: "The Endless 'Why?' Walk Home",
    minMonths: 43,
    maxMonths: 47,
    sceneBg: "hk_park",
    location: "Footbridge Near Estate, 5:45 PM",
    initialExpression: "excited",
    initialMoodCue: "Endlessly Curious",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You're carrying two heavy Wellcome grocery bags up the footbridge. {child} stops every five steps to stare at the double-decker buses, the streetlamps, and a pigeon—firing off their twelfth 'why?' in three minutes."
      },
      childView: {
        speaker: "{child}",
        text: "The whole street is full of secrets! {parent} knows everything—I want to ask about the red bus AND the shiny metal stairs!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, why does the bus have two floors? Why do pigeons bob their heads? Why is the sky turning orange?\""
      },
      childView: {
        speaker: "{child}",
        text: "Ooh! There's another bus! I wonder where buses sleep at night..."
      }
    },
    choices: [
      {
        id: "empathy_curious_back",
        style: "empathetic",
        label: "\"My arms are tired from groceries, so let's keep walking while we guess! Why do YOU think Hong Kong buses need two floors?\"",
        effects: { academics: 5, confidence: 6, trust: 5, independence: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Thinking Proudly",
          parentView: {
            speaker: "{child}",
            text: "{child} trots beside you, eyes lighting up: \"So the tall people can see the clouds!\" They keep walking all the way to the lift without asking to be carried."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} wants to hear MY guess! Maybe I'm pretty smart at figuring things out!"
          },
          memoryNote: "Discovered that questions were welcomed—and that their own ideas mattered."
        }
      },
      {
        id: "academic_mini_lesson",
        style: "academic_push",
        label: "\"Double-decker buses carry more passengers in a dense city, and orange light is called sunset. Can you say 'double-decker' and 'sunset' in English?\"",
        effects: { academics: 7, confidence: 2, emotion: 1, trust: 2 },
        outcome: {
          expression: "neutral",
          moodCue: "Repeating Carefully",
          parentView: {
            speaker: "{child}",
            text: "\"Dab-ble deck-er... sun-set!\" {child} practices the words earnestly, glancing up to check if they pronounced them right."
          },
          childView: {
            speaker: "{child}",
            text: "Big grown-up words! {parent} smiles when I say the English words nicely."
          },
          memoryNote: "Picked up new vocabulary on everyday walks home."
        }
      },
      {
        id: "playful_silly",
        style: "playful",
        label: "\"Because pigeons are listening to secret rock music! And the upstairs of the bus is for giraffe-watching. Come on, let's race the escalator!\"",
        effects: { emotion: 6, trust: 6, health: 3, confidence: 3 },
        outcome: {
          expression: "excited",
          moodCue: "Bursting with Laughter",
          parentView: {
            speaker: "{child}",
            text: "{child} cracks up so hard they start bobbing their head like a pigeon all the way across the footbridge, making two passersby grin."
          },
          childView: {
            speaker: "{child}",
            text: "Pigeon music!! Walking home with {parent} is the funniest part of my day!"
          },
          memoryNote: "Turned an ordinary grocery walk into giggles and imagination."
        }
      },
      {
        id: "dismissive_quiet",
        style: "dismissive",
        label: "\"Aiyoh, so many questions! Just walk faster—my hands are aching and dinner isn't cooked yet.\"",
        effects: { academics: -3, confidence: -4, trust: -4, emotion: -3 },
        outcome: {
          expression: "sad",
          moodCue: "Quietly Trailing",
          parentView: {
            speaker: "{child}",
            text: "{child} stops pointing at the buses and trails silently two steps behind you for the rest of the walk home."
          },
          childView: {
            speaker: "{child}",
            text: "Oh. Asking too many questions makes {parent} tired. I'll keep my bus thoughts in my head."
          },
          memoryNote: "Quietened their curiosity after feeling like their questions were a burden."
        }
      }
    ]
  }
];