/* ==========================================================================
   Little Echoes — Age 4 (K2) Hong Kong Event Pool (48–59 Months)
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};
window.LittleEchoes.EventsAge4 = [
  {
    id: "age4_helper_shoes",
    title: "Shoes at the Front Door",
    minMonths: 48,
    maxMonths: 56,
    priorityFirst: true,
    sceneBg: "hk_living_room",
    location: "Flat Entrance, 8:15 AM",
    initialExpression: "angry",
    initialMoodCue: "Testing Boundaries",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You're rushing to leave for K2. Auntie Maria bends down kindly with {child}'s Velcro school shoes, just as she used to last year. Instead of helping, {child} folds their arms, sticks one foot out sharply, and snaps at her while glancing sideways at you."
      },
      childView: {
        speaker: "{child}",
        text: "At Marcus's house, his Auntie carries his bag AND ties his shoes! I'm four now—if I act like a boss, do grown-ups have to listen to me?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Auntie, put my shoes on faster! That's YOUR job! And carry my water bottle too!\""
      },
      childView: {
        speaker: "{child}",
        text: "Auntie Maria's smile got smaller. Let's see if {parent} tells me to stop or just hurries us out the door."
      }
    },
    choices: [
      {
        id: "firm_respect_independence",
        style: "firm",
        label: "\"Stop and look at Auntie Maria. We speak kindly to everyone in this home—and K2 kids put on their own shoes. Apologise first, then try the Velcro yourself.\"",
        effects: { independence: 7, emotion: 4, trust: 4, confidence: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Humbled & Capable",
          parentView: {
            speaker: "{child}",
            text: "{child}'s cheeks turn pink. They mumble \"Sorry, Auntie Maria,\" sit on the low stool, and wrestle both Velcro straps shut—slowly, but all by themselves."
          },
          childView: {
            speaker: "{child}",
            text: "Okay, being bossy didn't work at all... and actually, doing the straps myself wasn't even hard. Auntie Maria gave me a high-five too."
          },
          memoryNote: "Learned that kindness applies to everyone at home—and took pride in putting on their own shoes."
        }
      },
      {
        id: "empathetic_curious",
        style: "empathetic",
        label: "\"Whoa, that sounded really sharp to Auntie Maria, and she helps take care of you every day. Are you feeling rushed this morning? Let's say sorry and do one shoe each.\"",
        effects: { emotion: 6, trust: 6, independence: 4, confidence: 2 },
        outcome: {
          expression: "neutral",
          moodCue: "Softening",
          parentView: {
            speaker: "{child}",
            text: "{child} drops their chin and whispers \"Sorry Auntie... I'm still sleepy.\" They pull on the left shoe while letting you cheer them on for the right."
          },
          childView: {
            speaker: "{child}",
            text: "I didn't mean to make Auntie sad—I just hated waking up early. {parent} reminded me without yelling."
          },
          memoryNote: "Learned to separate morning grumpiness from how we treat the people who care for us."
        }
      },
      {
        id: "dismissive_rush",
        style: "dismissive",
        label: "\"Aiyoh, we're going to miss the school bus! Auntie, just put them on quickly—I'll talk to {child} tonight.\"",
        effects: { independence: -5, emotion: -3, trust: -2 },
        outcome: {
          expression: "proud",
          moodCue: "Smug & Impatient",
          parentView: {
            speaker: "{child}",
            text: "Auntie Maria quietly fastens the shoes while {child} dangles their legs smugly. By the time evening comes, everyone is too tired to bring it up again."
          },
          childView: {
            speaker: "{child}",
            text: "Aha! When everyone's in a rush, shouting gets things done faster."
          },
          memoryNote: "Picked up the habit of expecting others to do small tasks when mornings felt chaotic."
        }
      },
      {
        id: "protective_do_it_yourself",
        style: "protective",
        label: "\"Don't shout at Auntie, okay? Come here, {parent} will put your shoes on for you today so you're not tired.\"",
        effects: { independence: -5, trust: 2, confidence: -2, emotion: 1 },
        outcome: {
          expression: "happy",
          moodCue: "Babied & Relieved",
          parentView: {
            speaker: "{child}",
            text: "{child} grins and flops back against the door while you slip their shoes on. They leave for school cheerfully, never needing to apologise or try."
          },
          childView: {
            speaker: "{child}",
            text: "Even better—{parent} did it for me! I guess I don't need to learn shoes yet."
          },
          memoryNote: "Skipped a chance to practise accountability and self-help."
        }
      }
    ]
  },

  {
    id: "age4_saturday_classes",
    title: "Back-to-Back Saturday Classes",
    minMonths: 48,
    maxMonths: 59,
    sceneBg: "hk_learning_center",
    location: "Tutorial Plaza, Saturday 2:30 PM",
    initialExpression: "tired",
    initialMoodCue: "Drained & Bargaining",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "After morning swimming and a rushed lunch, you're outside the glass doors of the English phonics centre. Inside, five K2 classmates are already chanting letter sounds. {child} drags their feet and plants themselves on the hallway bench."
      },
      childView: {
        speaker: "{child}",
        text: "My hair is still damp from the pool and my eyes feel heavy. Yesterday Jayden said his mum lets him go to the park on Saturdays. Maybe I can make a deal..."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, can I skip phonics today? I promise I'll read TWO storybooks tonight if we go to the park instead! Please?\""
      },
      childView: {
        speaker: "{child}",
        text: "That's a really fair trade, right? Two whole books! Please say yes..."
      }
    },
    choices: [
      {
        id: "empathetic_listen_schedule",
        style: "empathetic",
        label: "Sit beside them on the bench: \"Swimming plus phonics in one day IS a lot, huh? Since we already paid for today, let's try class—and tonight we'll rethink our Saturday schedule together.\"",
        effects: { emotion: 6, trust: 7, health: 4, academics: 2, independence: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Heard & Willing",
          parentView: {
            speaker: "{child}",
            text: "{child} lets out a long sigh, nods, and takes your hand to walk to the classroom door. \"Promise we can keep one Saturday afternoon for the park?\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} actually heard that I'm tired! Going inside feels less heavy when I know I get a voice in my week."
          },
          memoryNote: "Felt respected as a person—not just a timetable—when Saturday classes got overwhelming."
        }
      },
      {
        id: "academic_push_compare",
        style: "academic_push",
        label: "\"No deals. Every kid in your K2 class goes to phonics—if we skip now, you'll fall behind before P1 interviews. Go inside and earn your stickers.\"",
        effects: { academics: 6, emotion: -5, health: -4, trust: -4, confidence: -2 },
        outcome: {
          expression: "sad",
          moodCue: "Slumping Inside",
          parentView: {
            speaker: "{child}",
            text: "{child} shoulders their tote bag without arguing and walks in with drooping eyes. Through the glass, you watch them stare blankly at the flashcards for the first ten minutes."
          },
          childView: {
            speaker: "{child}",
            text: "Stickers and interviews matter more than how tired my body is. Nobody ever beats the other kids anyway."
          },
          memoryNote: "Started linking learning with exhaustion and fear of falling behind classmates."
        }
      },
      {
        id: "playful_energy_boost",
        style: "playful",
        label: "\"Ooh, a tough negotiator! Tell you what—if you go rescue the phonics teacher for 45 minutes, I'll bring a secret pineapple bun to the park right after.\"",
        effects: { emotion: 4, academics: 4, trust: 5, health: 2 },
        outcome: {
          expression: "happy",
          moodCue: "Perked Up",
          parentView: {
            speaker: "{child}",
            text: "{child}'s eyes widen at the mention of pineapple bun. \"With butter?! Okay, deal!\" They trot into the classroom waving back."
          },
          childView: {
            speaker: "{child}",
            text: "Yes! My bargaining worked—kind of! 45 minutes and then park + bo lo yau!"
          },
          memoryNote: "Learned to push through a tiring class with something joyful to look forward to."
        }
      },
      {
        id: "protective_skip_immediately",
        style: "protective",
        label: "\"My poor baby, you look wiped out. Forget the class fee—let's go straight home and watch cartoons on the sofa.\"",
        effects: { health: 5, emotion: 3, academics: -4, independence: -3 },
        outcome: {
          expression: "excited",
          moodCue: "Instant Relief",
          parentView: {
            speaker: "{child}",
            text: "{child} cheers loudly and bounces toward the lift—suddenly full of energy the moment the classroom door is behind them."
          },
          childView: {
            speaker: "{child}",
            text: "Whoa, that was easy! If I look extra tired, I can skip classes whenever I don't feel like going."
          },
          memoryNote: "Got needed rest, though also noticed how easily commitments could be abandoned."
        }
      }
    ]
  },

  {
    id: "age4_white_lie_cup",
    title: "The Broken Ceramic Mug",
    minMonths: 50,
    maxMonths: 59,
    sceneBg: "hk_living_room",
    location: "Living Room, Sunday Morning",
    initialExpression: "anxious",
    initialMoodCue: "Hiding a Mistake",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "A sharp crash echoes from the dining table. You hurry out to find your favourite ceramic coffee mug shattered on the floor tiles, warm water pooling near the toy train track. {child} stands frozen two steps away, holding a wooden track piece behind their back."
      },
      childView: {
        speaker: "{child}",
        text: "Oh no, oh no! My train jumped off the edge and bumped {parent}'s favourite cup! If I say I did it, {parent} is going to shout so loud..."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"I didn't touch it! The cup just... slid off by itself! Maybe Mr. Bear bumped it!\""
      },
      childView: {
        speaker: "{child}",
        text: "My tummy feels all twisty. Please believe it was Mr. Bear..."
      }
    },
    choices: [
      {
        id: "empathetic_safe_truth",
        style: "empathetic",
        label: "\"First, stay still so you don't step on glass—are your feet okay? I see the train piece, and I know it's scary to admit an accident. You're safe to tell me the truth.\"",
        effects: { trust: 8, emotion: 6, confidence: 4, independence: 3 },
        outcome: {
          expression: "crying",
          moodCue: "Relieved Confession",
          parentView: {
            speaker: "{child}",
            text: "{child}'s bottom lip trembles, and they pull the track piece out from behind their back. \"My train crashed into it... I'm sorry I lied about Mr. Bear.\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} checked my feet before even caring about the cup! Telling the truth still feels scary, but it doesn't break everything."
          },
          memoryNote: "Discovered that honesty is safe with {parent}, even after making a messy mistake."
        }
      },
      {
        id: "firm_accountability",
        style: "firm",
        label: "\"Cups don't jump off tables by themselves, {child}. Accidents happen, and we can sweep up a cup—but lying breaks trust. Tell me what really happened, then help me fetch the broom.\"",
        effects: { independence: 6, trust: 5, confidence: 2, emotion: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Honest & Responsible",
          parentView: {
            speaker: "{child}",
            text: "{child} stares at the puddle for a quiet moment, then admits softly: \"I drove my train too fast.\" They tiptoe carefully around the glass to bring you the dustpan."
          },
          childView: {
            speaker: "{child}",
            text: "Okay, {parent} saw right through the Mr. Bear story. Cleaning up is way better than pretending."
          },
          memoryNote: "Learned that owning up to an accident earns respect faster than hiding it."
        }
      },
      {
        id: "dismissive_trap",
        style: "dismissive",
        label: "\"Don't lie to my face! You're holding the train right behind your back! Go stand in the corner and think about what a naughty liar you're being!\"",
        effects: { trust: -7, emotion: -6, confidence: -5 },
        outcome: {
          expression: "crying",
          moodCue: "Ashamed & Guarded",
          parentView: {
            speaker: "{child}",
            text: "{child} sobs loudly facing the wall, refusing to look at you even after the mess is swept away."
          },
          childView: {
            speaker: "{child}",
            text: "I knew it... getting caught is terrible. Next time I have to hide the evidence better."
          },
          memoryNote: "Learned to fear getting caught rather than feeling safe to confess mistakes."
        }
      },
      {
        id: "playful_defuse",
        style: "playful",
        label: "\"Hmm, Detective {parent} spots a sneaky train track! Mr. Bear is way too fluffy to break porcelain. Want a do-over to tell me the real story?\"",
        effects: { trust: 6, emotion: 5, confidence: 3, independence: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Sheepish Smile",
          parentView: {
            speaker: "{child}",
            text: "A tiny nervous giggle slips out. {child} shows you the wooden track: \"Okay... it was the express train. Sorry about your coffee cup, {parent}.\""
          },
          childView: {
            speaker: "{child}",
            text: "A do-over! That felt so much easier than getting trapped in my fib."
          },
          memoryNote: "Was given a gentle 'do-over' to choose honesty without panic."
        }
      }
    ]
  },

  {
    id: "age4_mtr_priority_seat",
    title: "The Orange Priority Seat",
    minMonths: 51,
    maxMonths: 59,
    sceneBg: "hk_mtr",
    location: "MTR Island Line, 3:40 PM",
    initialExpression: "angry",
    initialMoodCue: "Stubborn & Tired",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "After an hour at the museum, {child} snags the bright orange priority seat right beside the sliding doors. At Wan Chai, an elderly uncle with a walking cane boards slowly and grips the silver pole nearby. Several passengers glance down at {child}."
      },
      childView: {
        speaker: "{child}",
        text: "My legs walked SO much today! I saw this seat first! Why does everyone keep looking at me?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"No! I sat here first! My legs are tired too—why can't someone else stand up?\""
      },
      childView: {
        speaker: "{child}",
        text: "That grandpa DOES look wobbly when the train shakes... but I really don't want to stand."
      }
    },
    choices: [
      {
        id: "empathetic_model_empathy",
        style: "empathetic",
        label: "\"Your legs ARE tired from walking so far. Look at Uncle's cane, though—when the train brakes, it's much harder for him to balance. Stand right between my knees and lean on me, okay?\"",
        effects: { emotion: 6, independence: 5, trust: 5, confidence: 4 },
        outcome: {
          expression: "proud",
          moodCue: "Quietly Proud",
          parentView: {
            speaker: "{child}",
            text: "{child} studies the uncle's cane, slides off the seat, and tugs his sleeve gently: \"Uncle, you sit.\" The uncle beams warmly and calls {child} a 'gwai zai/gwai nui'."
          },
          childView: {
            speaker: "{child}",
            text: "My legs are still tired, leaning on {parent} helps—and Uncle's big smile made my chest feel warm!"
          },
          memoryNote: "Practised noticing someone else's need on the MTR and felt proud of being kind."
        }
      },
      {
        id: "firm_clear_value",
        style: "firm",
        label: "\"The orange seat is for people who need it most, like elderly uncles. Stand up now and hold the lower rail with me—we always make room.\"",
        effects: { independence: 6, emotion: 2, trust: 3, confidence: 2 },
        outcome: {
          expression: "neutral",
          moodCue: "Accepting the Rule",
          parentView: {
            speaker: "{child}",
            text: "{child} pouts briefly, slides down, and grips the low vertical pole firmly as the elderly man sits with a grateful nod."
          },
          childView: {
            speaker: "{child}",
            text: "Okay, orange seats aren't 'finders keepers.' At least I'm tall enough to hold the shiny bar myself."
          },
          memoryNote: "Learned that community courtesy comes before personal convenience."
        }
      },
      {
        id: "dismissive_public_shame",
        style: "dismissive",
        label: "\"Get up right now! Don't make me lose face in front of the whole train—people will think I didn't teach you manners!\"",
        effects: { emotion: -5, trust: -5, confidence: -4 },
        outcome: {
          expression: "shy",
          moodCue: "Shrinking with Shame",
          parentView: {
            speaker: "{child}",
            text: "{child} scrambles off the seat hastily, staring hard at the yellow floor strip with burning ears for the next four stops."
          },
          childView: {
            speaker: "{child}",
            text: "Everyone IS judging us. Being polite isn't about helping Uncle—it's just so strangers don't stare at {parent}."
          },
          memoryNote: "Gave up the seat out of public embarrassment rather than genuine empathy."
        }
      },
      {
        id: "protective_excuse",
        style: "protective",
        label: "Whisper quietly: \"Just stay seated and close your eyes, pretend you're napping—kids are allowed to sit too.\"",
        effects: { emotion: -2, independence: -4, trust: -2, health: 2 },
        outcome: {
          expression: "anxious",
          moodCue: "Awkwardly Pretending",
          parentView: {
            speaker: "{child}",
            text: "{child} squeezes their eyes shut stiffly while peeking through their lashes at the uncle swaying above them."
          },
          childView: {
            speaker: "{child}",
            text: "This feels weird... why are we pretending to sleep when we're wide awake?"
          },
          memoryNote: "Learned to avoid awkward social moments by pretending not to notice others."
        }
      }
    ]
  },

  {
    id: "age4_gold_star_masking",
    title: "The Crumpled Dinosaur Drawing",
    minMonths: 52,
    maxMonths: 59,
    sceneBg: "hk_kindergarten",
    location: "Kindergarten Pickup Corridor, 12:05 PM",
    initialExpression: "neutral",
    initialMoodCue: "Acting 'Fine'",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "On the hallway bulletin board, five neat K2 drawings have shiny gold stars stuck in the corner. As you zip up {child}'s backpack, you spot their dinosaur worksheet crumpled tightly at the bottom—without a star. {child} forces a stiff, overly bright smile."
      },
      childView: {
        speaker: "{child}",
        text: "Chloe's dinosaur stayed inside the lines and got a gold star. Mine was purple and messy. My chest hurts, but big K2 kids aren't supposed to cry over paper."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"I'm fine! I don't even like gold stars anyway. Let's just go home.\""
      },
      childView: {
        speaker: "{child}",
        text: "Please don't look at the board... please don't ask why mine isn't up there."
      }
    },
    choices: [
      {
        id: "empathetic_see_through_mask",
        style: "empathetic",
        label: "Smooth out the paper gently: \"You say you're fine, and your shoulders look a bit heavy. It stings when you try hard and don't get a star. I really love the giant purple tail you gave him.\"",
        effects: { emotion: 7, trust: 8, confidence: 6 },
        outcome: {
          expression: "sad",
          moodCue: "Letting the Mask Drop",
          parentView: {
            speaker: "{child}",
            text: "{child}'s stiff smile melts. They lean their forehead against your coat and whisper: \"I DID want a star... my purple dinosaur just went outside the lines.\""
          },
          childView: {
            speaker: "{child}",
            text: "How did {parent} know? It feels so much lighter not having to pretend I don't care."
          },
          memoryNote: "Realised they didn't have to hide disappointment behind 'I'm fine' with {parent}."
        }
      },
      {
        id: "academic_push_fix",
        style: "academic_push",
        label: "\"See how neatly Chloe coloured hers? Don't crumple your work—tonight we'll practise holding the pencil steady so you get a gold star next Friday.\"",
        effects: { academics: 5, confidence: -6, emotion: -5, trust: -4 },
        outcome: {
          expression: "anxious",
          moodCue: "Comparing & Tense",
          parentView: {
            speaker: "{child}",
            text: "{child} pulls their hand back into their sleeve and stares at Chloe's drawing on the wall. \"Okay... I'll copy Chloe's green colour next time.\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} noticed Chloe's star right away too. My purple dinosaur really was wrong."
          },
          memoryNote: "Began measuring self-worth against classmates' gold stars."
        }
      },
      {
        id: "playful_home_gallery",
        style: "playful",
        label: "\"Hey, teachers only have tiny stars—at home we have the Fridge Museum! Can I hang Sir Purple Tail right next to the takeout menus tonight?\"",
        effects: { confidence: 7, emotion: 6, trust: 5 },
        outcome: {
          expression: "happy",
          moodCue: "Warming Up",
          parentView: {
            speaker: "{child}",
            text: "A real grin breaks through. \"He's not Sir Purple Tail, he's Laser-Rex! Put him high up so Papa/Mama sees him!\""
          },
          childView: {
            speaker: "{child}",
            text: "Fridge Museum! Maybe my dinosaur doesn't need a tiny school star to be awesome."
          },
          memoryNote: "Felt their unique creativity celebrated even without a classroom sticker."
        }
      },
      {
        id: "dismissive_take_at_face_value",
        style: "dismissive",
        label: "\"Oh, good that you don't mind! Come on, let's hurry to the market before the rain starts.\"",
        effects: { emotion: -4, trust: -4, confidence: -2 },
        outcome: {
          expression: "neutral",
          moodCue: "Quietly Distant",
          parentView: {
            speaker: "{child}",
            text: "{child} zips the bag shut over the crumpled paper and walks quietly beside you, barely mentioning school for the rest of the afternoon."
          },
          childView: {
            speaker: "{child}",
            text: "Saying 'I'm fine' works really well. Nobody asks hard questions."
          },
          memoryNote: "Learned that masking hurt feelings keeps things smooth—and keeps them lonely."
        }
      }
    ]
  },

  {
    id: "age4_park_exclusion",
    title: "\"You're Too Small to Play!\"",
    minMonths: 54,
    maxMonths: 59,
    sceneBg: "hk_park",
    location: "Estate Playground, 5:00 PM",
    initialExpression: "sad",
    initialMoodCue: "Left Out",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "Three Primary 1 kids are playing an intense game of freeze tag around the slide. {child} runs up eagerly to join, only for the tallest boy to wave them away: \"No babies! You run too slow!\" {child} wanders slowly back to your bench, kicking a dry leaf."
      },
      childView: {
        speaker: "{child}",
        text: "I'm NOT a baby! I'm four and a half! My face feels hot—I hope {parent} didn't hear them laugh."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"That game looked stupid anyway... {parent}, can we just go home?\""
      },
      childView: {
        speaker: "{child}",
        text: "Nobody wants to play with me. Maybe I really am too slow."
      }
    },
    choices: [
      {
        id: "empathetic_coach_resilience",
        style: "empathetic",
        label: "\"Ouch, being told you can't join really hurts. You're not a baby—they just wanted a fast big-kid game. Want to rest here with me for a minute, or see if that kid on the swings wants a friend?\"",
        effects: { emotion: 7, confidence: 6, trust: 6, independence: 4 },
        outcome: {
          expression: "neutral",
          moodCue: "Recovering Courage",
          parentView: {
            speaker: "{child}",
            text: "{child} leans against your knee for a quiet minute, watching the playground. Then they straighten up: \"I'll go ask the girl in the yellow hat if she wants to race down the slide.\""
          },
          childView: {
            speaker: "{child}",
            text: "Being left out still stings, but it doesn't mean I can't find my own fun. I'm brave enough to try again."
          },
          memoryNote: "Learned to bounce back from peer rejection instead of giving up on play."
        }
      },
      {
        id: "protective_intervene",
        style: "protective",
        label: "Stand up right away: \"Hey! Don't say that! Come on {child}, I'll walk over and tell those boys they MUST include you!\"",
        effects: { confidence: -4, independence: -5, emotion: -2, trust: 2 },
        outcome: {
          expression: "shy",
          moodCue: "Embarrassed",
          parentView: {
            speaker: "{child}",
            text: "{child} tugs your shirt frantically—\"No, don't go!\"—as the older kids scatter awkwardly to the other side of the park the moment you approach."
          },
          childView: {
            speaker: "{child}",
            text: "Oh no, now they REALLY think I'm a baby who needs {parent} to fight my battles!"
          },
          memoryNote: "Felt embarrassed when {parent} stepped in too quickly during a playground slight."
        }
      },
      {
        id: "playful_team_two",
        style: "playful",
        label: "\"Their loss—they missed out on the fastest ninja in the estate! Want to challenge me to 'floor is lava' on the climbing frame first?\"",
        effects: { emotion: 6, health: 5, confidence: 5, trust: 6 },
        outcome: {
          expression: "excited",
          moodCue: "Laughing Again",
          parentView: {
            speaker: "{child}",
            text: "{child} grins and darts onto the climbing steps. Within five minutes, two other kindergarteners ask if they can join your lava game too."
          },
          childView: {
            speaker: "{child}",
            text: "Wait—now OTHER kids want to join MY game! Being with {parent} always makes me feel bigger."
          },
          memoryNote: "Regained confidence after being excluded by starting an even better game."
        }
      },
      {
        id: "firm_toughen_up",
        style: "firm",
        label: "\"Don't sulk over small things. In primary school people won't always play with you—you have to toughen up and run faster next time.\"",
        effects: { emotion: -5, trust: -4, confidence: -3, independence: 2 },
        outcome: {
          expression: "sad",
          moodCue: "Swallowing Hurt",
          parentView: {
            speaker: "{child}",
            text: "{child} nods stiffly and sits silently beside you on the bench until it's time to head upstairs."
          },
          childView: {
            speaker: "{child}",
            text: "I shouldn't complain. If people don't want me, it's because I'm not good enough yet."
          },
          memoryNote: "Absorbed the idea that hurt feelings were a sign of weakness."
        }
      }
    ]
  },

  {
    id: "age4_cct_veggies",
    title: "The Choy Sum Negotiation",
    minMonths: 50,
    maxMonths: 59,
    sceneBg: "hk_cha_chaan_teng",
    location: "Cha Chaan Teng, 6:50 PM",
    initialExpression: "angry",
    initialMoodCue: "Bargaining Hard",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You ordered a plate of boiled choy sum to balance out the crispy French toast and scrambled egg rice. {child} carefully pushes every single green stem to the edge of their bowl with their spoon—then leans forward like a tiny lawyer."
      },
      childView: {
        speaker: "{child}",
        text: "Green veggies taste like wet grass! If I offer a super smart deal, maybe I can eat just ONE leaf and get the sweet toast!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Look {parent}, I'll eat ALL my egg rice and TWO tiny green leaves—then I get the big half of the French toast. Deal?\""
      },
      childView: {
        speaker: "{child}",
        text: "Two leaves is way better than zero, right? Let's shake hands before {parent} adds more!"
      }
    },
    choices: [
      {
        id: "firm_counter_offer",
        style: "firm",
        label: "\"Nice negotiating! Counter-offer: three crunchy stems of choy sum plus your rice, and you get to choose which piece of French toast you want.\"",
        effects: { health: 6, independence: 6, confidence: 4, trust: 4 },
        outcome: {
          expression: "proud",
          moodCue: "Proud Negotiator",
          parentView: {
            speaker: "{child}",
            text: "{child} squints thoughtfully, picks out the three shortest stems, and chews them dramatically. \"Done! Now I pick the corner piece with extra syrup!\""
          },
          childView: {
            speaker: "{child}",
            text: "Whoa, {parent} negotiated back like I'm a real grown-up! Three stems wasn't even that bad."
          },
          memoryNote: "Practised fair give-and-take while building healthier eating habits."
        }
      },
      {
        id: "playful_crunch_test",
        style: "playful",
        label: "\"Deal—ONLY if you let me test whether choy sum makes a louder CRUNCH than French toast. Ready? One, two, crunch!\"",
        effects: { health: 6, emotion: 5, trust: 5 },
        outcome: {
          expression: "happy",
          moodCue: "Munching & Giggling",
          parentView: {
            speaker: "{child}",
            text: "{child} bites down exaggeratedly—\"CRUNCH!\"—and ends up eating four whole stalks just to prove they can beat your crunch score."
          },
          childView: {
            speaker: "{child}",
            text: "Haha! Mine was DEFINITELY louder! Okay, veggies with {parent} are kinda funny."
          },
          memoryNote: "Discovered that healthy food didn't have to be a dinner-table battlefield."
        }
      },
      {
        id: "dismissive_force_plate",
        style: "dismissive",
        label: "\"Stop bargaining with me! You're not leaving this booth until you finish every single vegetable on your bowl—other kids would be grateful for this food.\"",
        effects: { health: -2, emotion: -5, trust: -5, independence: -3 },
        outcome: {
          expression: "crying",
          moodCue: "Gagging & Resentful",
          parentView: {
            speaker: "{child}",
            text: "Dinner turns into a tense twenty-minute standoff. {child} forces down cold greens through tears, leaving the French toast untouched and cold."
          },
          childView: {
            speaker: "{child}",
            text: "My throat hurts and I hate green food even more now. Trying to talk nicely didn't even work."
          },
          memoryNote: "Developed dread around vegetables after a tense mealtime power struggle."
        }
      },
      {
        id: "protective_skip_veggies",
        style: "protective",
        label: "\"Never mind the greens, at least you're eating the rice! Here, have the French toast while it's still warm.\"",
        effects: { health: -4, independence: -2, trust: 2, emotion: 2 },
        outcome: {
          expression: "excited",
          moodCue: "Sugar-Happy",
          parentView: {
            speaker: "{child}",
            text: "{child} triumphantly dives straight into the syrupy toast, leaving the entire plate of greens for you to finish alone."
          },
          childView: {
            speaker: "{child}",
            text: "Yes! I didn't even have to eat the two leaves!"
          },
          memoryNote: "Learned that pushing back at dinner usually got sweet treats faster."
        }
      }
    ]
  },

  {
    id: "age4_bedtime_curiosity",
    title: "\"Why Does Papa/Mama Work So Late?\"",
    minMonths: 55,
    maxMonths: 59,
    sceneBg: "hk_bedroom",
    location: "Bedroom, 9:25 PM",
    initialExpression: "sad",
    initialMoodCue: "Quietly Missing You",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "It has been a relentless week of overtime in Central. Tonight you finally made it home before lights-out. As you tuck the quilt around {child}'s shoulders, they stare at the glow-in-the-dark stars on the wall and ask a question much older than four."
      },
      childView: {
        speaker: "{child}",
        text: "When I eat dinner, the chair across from me is empty. At school, Ethan said parents work late when kids aren't good enough. Is that true?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}... do you like your office better than playing with me? Why do you always come home after I brush my teeth?\""
      },
      childView: {
        speaker: "{child}",
        text: "If I promise to finish my worksheets super neatly, will you come home while the sun is still up?"
      }
    },
    choices: [
      {
        id: "empathetic_honest_love",
        style: "empathetic",
        label: "Sit on the edge of the bed and hold their hand: \"I miss you SO much when I'm stuck at work. Grown-up jobs get really busy, never because of anything you did. How about Sunday morning is our protected pancake-and-park date—no work phones?\"",
        effects: { trust: 9, emotion: 8, health: 4, confidence: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Deeply Reassured",
          parentView: {
            speaker: "{child}",
            text: "{child} exhales a huge breath they seemed to be holding all week and wraps both arms around your neck. \"No work phones? Pinky promise?\""
          },
          childView: {
            speaker: "{child}",
            text: "Ethan was wrong! {parent} misses me too! I can sleep properly tonight knowing Sunday is just ours."
          },
          memoryNote: "Learned that busy Hong Kong workdays never meant being loved any less."
        }
      },
      {
        id: "academic_sacrifice_guilt",
        style: "academic_push",
        label: "\"I work late so I can pay for your kindergarten, your English classes, and this flat! So you have to study hard and be good to make it worth it, okay?\"",
        effects: { academics: 4, emotion: -6, trust: -5, confidence: -4 },
        outcome: {
          expression: "anxious",
          moodCue: "Heavy-Hearted",
          parentView: {
            speaker: "{child}",
            text: "{child} goes very quiet, pulling the blanket up to their nose. \"Okay... I'll try to get full marks on spelling tomorrow.\""
          },
          childView: {
            speaker: "{child}",
            text: "Oh... {parent} is so tired because of me. I'd better not mess up at school or it'll all be wasted."
          },
          memoryNote: "Started carrying adult guilt over work sacrifice at age four."
        }
      },
      {
        id: "playful_secret_ritual",
        style: "playful",
        label: "\"Are you kidding? My office doesn't even have Lego! On late nights, how about I leave a secret doodle on your breakfast placemat so you know I was thinking of you?\"",
        effects: { emotion: 7, trust: 7, confidence: 4, health: 3 },
        outcome: {
          expression: "excited",
          moodCue: "Sparkling Eyes",
          parentView: {
            speaker: "{child}",
            text: "{child} giggles sleepily: \"Draw a dinosaur riding the MTR! And I'll draw one for your laptop bag!\""
          },
          childView: {
            speaker: "{child}",
            text: "Secret morning doodles! Even when {parent} comes home late, we still have a magic bridge."
          },
          memoryNote: "Created a warm doodle ritual to stay connected across long working hours."
        }
      },
      {
        id: "dismissive_brush_off",
        style: "dismissive",
        label: "\"Don't think silly things, every Hong Kong parent works late. Go to sleep now—we're both tired.\"",
        effects: { emotion: -5, trust: -6, health: -2 },
        outcome: {
          expression: "sad",
          moodCue: "Turning Away",
          parentView: {
            speaker: "{child}",
            text: "{child} rolls over to face the wall without asking for a goodnight kiss. The room falls heavy and quiet."
          },
          childView: {
            speaker: "{child}",
            text: "I shouldn't have asked. Maybe I'll just stay awake until the hallway light goes out."
          },
          memoryNote: "Turned away in silence when a vulnerable bedtime question was brushed off."
        }
      }
    ]
  }
];