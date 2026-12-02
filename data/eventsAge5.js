/* ==========================================================================
   Little Echoes — Age 5–6 (K3 / P1 Prep) Hong Kong Event Pool (60–72 Months)
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};
window.LittleEchoes.EventsAge5 = [
  {
    id: "age5_p1_mock_interview",
    title: "The P1 Interview Rehearsal",
    minMonths: 60,
    maxMonths: 66,
    priorityFirst: true,
    sceneBg: "hk_learning_center",
    location: "Interview Prep Room, Saturday 11:15 AM",
    initialExpression: "anxious",
    initialMoodCue: "Stiff & Pressured",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "Primary 1 interview season is in full swing. You're running through common DSS school questions before next week's actual interview: 'Tell me about your favourite book' and 'What do you do if a friend cries?' Halfway through, {child} slaps the practice folder shut and sits back with flushed cheeks."
      },
      childView: {
        speaker: "{child}",
        text: "Every time I say what I actually think, the tutor fixes my sentence into a 'model answer.' My brain feels stuffed with scripts. What if I forget a word and disappoint {parent}?"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"I don't want to talk like a robot! Why can't I just tell the teacher I like comic books instead of that boring 'sharing is caring' story?\""
      },
      childView: {
        speaker: "{child}",
        text: "I'm five now—I have real favourite things! If the big school doesn't like the real me, why do I even have to go there?"
      }
    },
    choices: [
      {
        id: "empathetic_real_voice",
        style: "empathetic",
        label: "Close the folder too: \"You're right—we've been drilling way too hard. Teachers actually love hearing a kid talk about something they truly care about. Tell me about your comic book in your own words.\"",
        effects: { confidence: 8, trust: 8, emotion: 6, academics: 3, independence: 5 },
        outcome: {
          expression: "excited",
          moodCue: "Relaxed & Expressive",
          parentView: {
            speaker: "{child}",
            text: "{child}'s stiff posture vanishes instantly. For the next five minutes they describe their comic book hero with vivid gestures, clear sentences, and genuine sparkle—far better than any memorised script."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} actually wants the real me, not a robot! Talking feels easy when I don't have to recite someone else's words."
          },
          memoryNote: "Learned that their authentic voice was more valuable than a memorised interview script."
        }
      },
      {
        id: "academic_push_scripts",
        style: "academic_push",
        label: "\"Because hundreds of K3 kids are applying for the same spots! Comic books sound childish to principals—just memorise these three answers until next Saturday, then you can play.\"",
        effects: { academics: 6, confidence: -6, emotion: -6, trust: -5, independence: -3 },
        outcome: {
          expression: "tired",
          moodCue: "Robotic & Deflated",
          parentView: {
            speaker: "{child}",
            text: "{child} slumps forward and recites the model paragraph in a flat monotone, glancing nervously at your eyebrows after every single sentence."
          },
          childView: {
            speaker: "{child}",
            text: "Okay. Real me isn't good enough for big schools. Just repeat the script and don't mess up."
          },
          memoryNote: "Started believing that getting accepted meant hiding who they really were."
        }
      },
      {
        id: "playful_role_swap",
        style: "playful",
        label: "\"Fair point! How about we swap? YOU be the super strict school principal, and I'll be the nervous five-year-old trying to answer your trickiest question.\"",
        effects: { confidence: 7, emotion: 6, trust: 6, academics: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Laughing & Empowered",
          parentView: {
            speaker: "{child}",
            text: "{child} puts on a booming fake voice—\"Hmm, young man, why didn't you share your fries?\"—and ends up practising eye contact and clear speech effortlessly while laughing."
          },
          childView: {
            speaker: "{child}",
            text: "Haha! Principals aren't scary monsters—they're just grown-ups asking questions! I can totally do this."
          },
          memoryNote: "Shook off P1 interview nerves through laughter and role reversal."
        }
      },
      {
        id: "firm_balanced_prep",
        style: "firm",
        label: "\"You don't have to sound like a robot, and we DO still need to practise speaking clearly in full sentences. Pick your comic book—just tell me why you like it in three neat points.\"",
        effects: { academics: 5, independence: 6, confidence: 5, trust: 3 },
        outcome: {
          expression: "proud",
          moodCue: "Focused & Capable",
          parentView: {
            speaker: "{child}",
            text: "{child} thinks for a moment, counts on three fingers, and delivers a surprisingly articulate mini-pitch about why their comic hero is brave."
          },
          childView: {
            speaker: "{child}",
            text: "Three neat points about MY favourite thing—that actually feels fair. I sounded pretty sharp!"
          },
          memoryNote: "Learned to structure their own ideas clearly without losing their personality."
        }
      }
    ]
  },

  {
    id: "age5_chinese_writing_tears",
    title: "The Torn Chinese Workbook",
    minMonths: 60,
    maxMonths: 71,
    sceneBg: "hk_living_room",
    location: "Dining Table, 8:20 PM",
    initialExpression: "crying",
    initialMoodCue: "Frustrated & Exhausted",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "K3 homework has ramped up fast. {child} has been copying the traditional Chinese character '謝' for twenty minutes. Unhappy with how cramped the strokes look inside the tiny grid box, they scrub so hard with the rubber that the thin workbook page rips straight down the middle."
      },
      childView: {
        speaker: "{child}",
        text: "Why does one word have SO many tiny lines?! My fingers ache, the box is microscopic, and now I ruined the whole page! Miss Leung is going to circle it in red!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"I ripped it! I'm stupid—my hand can't even write one stupid word properly! I hate K3!\""
      },
      childView: {
        speaker: "{child}",
        text: "Everyone else finishes their grid book before dinner. Why am I so slow?"
      }
    },
    choices: [
      {
        id: "empathetic_growth_mindset",
        style: "empathetic",
        label: "Gently place a strip of clear tape over the tear: \"Look—paper rips, and we can tape it. You're NOT stupid; '謝' has seventeen strokes and your hand is tired. Let's stretch for five minutes and finish the last two boxes slowly.\"",
        effects: { emotion: 7, confidence: 7, trust: 7, academics: 4, health: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Steadier & Hopeful",
          parentView: {
            speaker: "{child}",
            text: "{child} rubs their eyes, shakes out their cramped fingers with you, and carefully finishes the final two characters. \"Look {parent}, the last one actually fits inside the square!\""
          },
          childView: {
            speaker: "{child}",
            text: "Seventeen strokes IS huge! Taking a breather helped my hand stop shaking—and {parent} didn't get mad about the torn page."
          },
          memoryNote: "Learned that frustration doesn't mean 'I'm stupid'—it just means a tough skill needs a breather."
        }
      },
      {
        id: "academic_push_perfection",
        style: "academic_push",
        label: "\"Don't cry over a torn page—if you had written neatly the first time, you wouldn't need the eraser. Sit up straight and finish this row before you can shower.\"",
        effects: { academics: 4, emotion: -6, confidence: -6, health: -3, trust: -5 },
        outcome: {
          expression: "sad",
          moodCue: "Tense & Self-Critical",
          parentView: {
            speaker: "{child}",
            text: "{child} sniffs silently and presses the pencil stiffly onto the paper. The final characters are cramped and dark, smudged with a single teardrop."
          },
          childView: {
            speaker: "{child}",
            text: "Making mistakes means staying at this table forever. I really am bad at writing."
          },
          memoryNote: "Associated difficult homework with shame and perfectionism."
        }
      },
      {
        id: "playful_stroke_story",
        style: "playful",
        label: "\"Whoa, '謝' is basically a three-room Hong Kong flat squeezed into one box! Let's tape the wall back up—left room is talking, middle room is a body, right room is a measuring ruler. Ready to build the last two flats?\"",
        effects: { academics: 6, confidence: 6, emotion: 6, trust: 5 },
        outcome: {
          expression: "happy",
          moodCue: "Tickled & Focused",
          parentView: {
            speaker: "{child}",
            text: "{child} snorts through their tears: \"A three-room flat?!\" They break the character into three parts and finish the remaining squares with unexpected ease."
          },
          childView: {
            speaker: "{child}",
            text: "Wait, remembering it as three tiny rooms actually makes total sense! That wasn't impossible after all."
          },
          memoryNote: "Discovered creative tricks to conquer intimidating Chinese characters."
        }
      },
      {
        id: "protective_write_for_them",
        style: "protective",
        label: "\"Aiyoh, don't cry! Put your hand on top of mine and I'll guide the pencil for the last row so you can go play.\"",
        effects: { emotion: 2, health: 2, independence: -5, confidence: -3, academics: -2 },
        outcome: {
          expression: "neutral",
          moodCue: "Relieved, Unsure",
          parentView: {
            speaker: "{child}",
            text: "{child} relaxes their grip completely, letting your hand do almost all the work across the final three boxes."
          },
          childView: {
            speaker: "{child}",
            text: "Phew, {parent} finished it for me. I still don't know how to write it myself for dictation though..."
          },
          memoryNote: "Escaped homework stress quickly, but missed the chance to prove they could do it themselves."
        }
      }
    ]
  },

  {
    id: "age5_octopus_independence",
    title: "Leading the Way at the MTR Gate",
    minMonths: 62,
    maxMonths: 72,
    sceneBg: "hk_mtr",
    location: "MTR Concourse, Sunday Afternoon",
    initialExpression: "proud",
    initialMoodCue: "Eager to Be Grown-Up",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You're heading to Kowloon Park via the MTR. At the bustling ticket gates, {child} stops and holds up their pink Child Octopus card firmly. Instead of walking right in front of you as usual, they want to carry the card themselves, tap through the turnstile alone, and choose which escalator leads to the right platform."
      },
      childView: {
        speaker: "{child}",
        text: "I know the red line goes to Tsim Sha Tsui! I'm almost in Primary 1—if {parent} trusts me with my own Octopus card, I'll feel like a real big kid!"
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, don't hold my card today! Let ME be the navigator—I know which sign says Tsuen Wan Line!\""
      },
      childView: {
        speaker: "{child}",
        text: "Please don't say 'you'll drop it'! I practised zipping it into my front pocket!"
      }
    },
    choices: [
      {
        id: "firm_trust_with_safety",
        style: "firm",
        label: "\"Deal, Captain Navigator! You hold your card and read the signs, and our safety rule is you always stop at the yellow line and wait for me before stepping onto any escalator.\"",
        effects: { independence: 8, confidence: 7, trust: 6, academics: 3 },
        outcome: {
          expression: "excited",
          moodCue: "Beaming with Pride",
          parentView: {
            speaker: "{child}",
            text: "{child} taps their card with a crisp *doot!*, checks the overhead signs carefully, and waits like a proud crossing guard at the top of the escalator for you to catch up."
          },
          childView: {
            speaker: "{child}",
            text: "I did it! I read 'Tsuen Wan' all by myself AND remembered the yellow safety line! {parent} trusts me!"
          },
          memoryNote: "Experienced real trust and independence inside a busy Hong Kong MTR station."
        }
      },
      {
        id: "playful_tour_guide",
        style: "playful",
        label: "\"Alright, Tour Guide {child}! Lead this tired passenger to the red line—bonus points if you spot how many stops until Tsim Sha Tsui!\"",
        effects: { independence: 7, confidence: 7, emotion: 6, trust: 6 },
        outcome: {
          expression: "happy",
          moodCue: "Playful & Responsible",
          parentView: {
            speaker: "{child}",
            text: "{child} marches confidently with hands behind their back like a mini tour guide, pointing out the station map and announcing \"Next stop, Tsim Sha Tsui!\" with delight."
          },
          childView: {
            speaker: "{child}",
            text: "Best job ever! Growing up is actually super fun when {parent} plays along."
          },
          memoryNote: "Built real-world city confidence through playful responsibility."
        }
      },
      {
        id: "protective_too_crowded",
        style: "protective",
        label: "\"No way, it's way too crowded—what if you lose your Octopus card or get swept away by commuters? Give it back to me and hold my sleeve tightly.\"",
        effects: { independence: -6, confidence: -5, emotion: -3, trust: -2 },
        outcome: {
          expression: "sad",
          moodCue: "Deflated",
          parentView: {
            speaker: "{child}",
            text: "{child} hands over the Octopus card with a heavy sigh and lets you pull them through the gate without looking up at any of the signs."
          },
          childView: {
            speaker: "{child}",
            text: "Even at five, {parent} still thinks I'm going to lose everything. Why bother trying?"
          },
          memoryNote: "Felt their growing readiness held back by worry over small mistakes."
        }
      },
      {
        id: "dismissive_hurry",
        style: "dismissive",
        label: "\"We're already ten minutes late, no time for games! Just tap quickly and keep up with me.\"",
        effects: { independence: -2, emotion: -4, trust: -4, confidence: -2 },
        outcome: {
          expression: "neutral",
          moodCue: "Hurrying Silently",
          parentView: {
            speaker: "{child}",
            text: "{child} jogs to match your long strides through the concourse, quietly shoving the card back into their pocket."
          },
          childView: {
            speaker: "{child}",
            text: "Everything is always a rush. I just wanted to show {parent} I knew the way."
          },
          memoryNote: "Had an eager step toward independence brushed past in the rush of the city."
        }
      }
    ]
  },

  {
    id: "age5_comparison_switch",
    title: "Why Doesn't Our Flat Have a Playroom?",
    minMonths: 61,
    maxMonths: 72,
    sceneBg: "hk_cha_chaan_teng",
    location: "Cha Chaan Teng, After a Playdate",
    initialExpression: "shy",
    initialMoodCue: "Quietly Comparing",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You just picked {child} up from a classmate's birthday party at a luxury clubhouse estate. Over iced lemon tea and egg tarts, {child} pokes their straw quietly before asking a sharp question that hits close to home."
      },
      childView: {
        speaker: "{child}",
        text: "Lucas has his own bedroom, a whole toy room, AND a Nintendo Switch! At home my bed is right next to the bookshelf. I feel kind of weird inviting Lucas to our flat..."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, how come Lucas lives in a giant house with a clubhouse pool and a Switch, and our flat is so small? Are we poor?\""
      },
      childView: {
        speaker: "{child}",
        text: "Uh oh, did I say a rude word? I just don't understand why everyone's home is so different."
      }
    },
    choices: [
      {
        id: "empathetic_grounded_values",
        style: "empathetic",
        label: "\"That's an honest question, and it's totally normal to notice! Every family in Hong Kong has different budgets and spaces. Lucas's clubhouse is cool—and our home has warm food, your comic corner, and us. What did you enjoy most at the party?\"",
        effects: { emotion: 7, confidence: 7, trust: 7, independence: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Grounded & Warm",
          parentView: {
            speaker: "{child}",
            text: "{child} takes a big bite of egg tart and thinks aloud: \"Actually, Lucas's parents weren't even playing with us—his favourite part was when we built a cardboard tunnel! Maybe he'd like our park too.\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} didn't get embarrassed or angry! Different doesn't mean worse—and our cosy flat feels really warm."
          },
          memoryNote: "Learned to talk openly about differences in wealth without shame or envy."
        }
      },
      {
        id: "academic_push_work_hard",
        style: "academic_push",
        label: "\"Because Lucas's dad went to a top university and earns a lot of money! If you want a big flat with a clubhouse one day, you have to study hard and get into a Band 1 school.\"",
        effects: { academics: 4, emotion: -5, confidence: -4, trust: -3 },
        outcome: {
          expression: "anxious",
          moodCue: "Weighed Down",
          parentView: {
            speaker: "{child}",
            text: "{child} stops eating their egg tart, staring down at the pastry crust. \"Oh... so if I don't get good marks, I won't have a nice life?\""
          },
          childView: {
            speaker: "{child}",
            text: "Everything comes back to tests and schools. Being five suddenly feels really scary."
          },
          memoryNote: "Absorbed early anxiety tying academic rankings to happiness and worth."
        }
      },
      {
        id: "dismissive_defensive",
        style: "dismissive",
        label: "\"Don't compare with rich kids! You already have plenty of toys and food—be grateful instead of complaining about our flat!\"",
        effects: { emotion: -6, trust: -6, confidence: -3 },
        outcome: {
          expression: "sad",
          moodCue: "Stung & Silent",
          parentView: {
            speaker: "{child}",
            text: "{child} shrinks back into the booth seat and whispers \"Sorry...\" without saying another word for the rest of tea time."
          },
          childView: {
            speaker: "{child}",
            text: "I wasn't complaining—I was just wondering! Now I know I should never ask about money."
          },
          memoryNote: "Felt scolded for an innocent observation about inequality."
        }
      },
      {
        id: "protective_overcompensate",
        style: "protective",
        label: "\"Don't feel bad, sweetheart! Tell you what—maybe next month {parent} will buy you a Switch too so you don't feel left out at school.\"",
        effects: { trust: 2, emotion: 1, independence: -4, health: -2 },
        outcome: {
          expression: "excited",
          moodCue: "Temporarily Thrilled",
          parentView: {
            speaker: "{child}",
            text: "{child} perks up immediately, already listing three games Lucas owns—while you quietly calculate your monthly budget in your head."
          },
          childView: {
            speaker: "{child}",
            text: "Yes!! If I have the same cool stuff as Lucas, then I'll definitely fit in."
          },
          memoryNote: "Picked up the message that fitting in requires buying the same things as peers."
        }
      }
    ]
  },

  {
    id: "age5_sports_day_lost",
    title: "Last Place on Kindergarten Sports Day",
    minMonths: 63,
    maxMonths: 72,
    sceneBg: "hk_park",
    location: "Sports Ground Bleachers, 11:40 AM",
    initialExpression: "angry",
    initialMoodCue: "Humiliated & Defiant",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "During the K3 beanbag relay, {child} tripped over a bright orange cone right near the finish line. They scrambled up and finished last while a few noisy kids giggled from the sidelines. Now {child} yanks off their shiny participation ribbon and shoves it into your palm."
      },
      childView: {
        speaker: "{child}",
        text: "Everyone saw me fall flat on my face! This stupid ribbon is just a 'you lost' sticker. If I never race again, nobody can ever laugh at me again."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"Throw it in the bin! Everyone laughed when I fell! I'm NEVER running in a race again!\""
      },
      childView: {
        speaker: "{child}",
        text: "My knee stings AND my face is burning red. Please don't say 'it's just for fun'—it wasn't fun at all!"
      }
    },
    choices: [
      {
        id: "empathetic_courage_over_medal",
        style: "empathetic",
        label: "Hold the ribbon safely without forcing it back: \"Tripping in front of the whole school stings SO much—especially when kids giggle. I'm not going to pretend that felt good. What I saw, though, was you getting straight back up and crossing that line. That took real guts.\"",
        effects: { confidence: 8, emotion: 8, trust: 7, health: 3 },
        outcome: {
          expression: "shy",
          moodCue: "Stinging, Yet Proud",
          parentView: {
            speaker: "{child}",
            text: "{child} wipes a dusty knee, stares at the ribbon in your hand for a long beat, and slowly takes it back. \"...My knee didn't even bleed. And I DID finish, right?\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} noticed that I got back up instead of just looking at first place. Maybe falling isn't the end of the world."
          },
          memoryNote: "Learned that resilience matters more than winning—and that embarrassment can heal."
        }
      },
      {
        id: "firm_sportsmanship",
        style: "firm",
        label: "\"Don't throw away your ribbon. Losing happens to every athlete—take a deep breath, wipe your dust off, and go cheer for your teammates. Quitting because you fell won't make you faster.\"",
        effects: { independence: 5, confidence: 3, emotion: -1, trust: 1 },
        outcome: {
          expression: "neutral",
          moodCue: "Stiffly Composed",
          parentView: {
            speaker: "{child}",
            text: "{child} stuffs the ribbon into their pocket without smiling and walks back to the class mat, clapping politely though still visibly bruised inside."
          },
          childView: {
            speaker: "{child}",
            text: "Okay, don't quit and don't show you're upset. Got it."
          },
          memoryNote: "Practised composure after losing, though felt pressure to hide the sting."
        }
      },
      {
        id: "playful_bloopers",
        style: "playful",
        label: "\"Hey, did you know I once tripped over my own shoelace during a Primary 2 race and slid like a penguin? Come—let's check your brave warrior knee and go grab the coldest lemon Ribena in the stadium.\"",
        effects: { emotion: 7, trust: 7, confidence: 6, health: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Giggling Through Tears",
          parentView: {
            speaker: "{child}",
            text: "{child} lets out an involuntary laugh: \"You slid like a PENGUIN?!\" They tuck the ribbon into their pocket and take your hand toward the drinks kiosk."
          },
          childView: {
            speaker: "{child}",
            text: "Wait—even {parent} fell in front of everyone once and survived?! Okay, that makes me feel way better."
          },
          memoryNote: "Saw that even grown-ups stumble—and can laugh about it afterwards."
        }
      },
      {
        id: "dismissive_minimize",
        style: "dismissive",
        label: "\"Aiyoh, what a sore loser! It's just a kindergarten game, stop making a scene and smile for the class photo.\"",
        effects: { emotion: -6, confidence: -6, trust: -5 },
        outcome: {
          expression: "sad",
          moodCue: "Frozen Smile",
          parentView: {
            speaker: "{child}",
            text: "{child} obeys and forces a rigid smile for the group photo—then stays stone-silent all the way home on the bus."
          },
          childView: {
            speaker: "{child}",
            text: "First I tripped, and now {parent} thinks I'm a sore loser too. Definitely never joining races again."
          },
          memoryNote: "Felt dismissed when embarrassment was labelled as being a 'sore loser'."
        }
      }
    ]
  },

  {
    id: "age5_piano_vs_comics",
    title: "Piano Grade 1 vs. Comic Sketchbook",
    minMonths: 64,
    maxMonths: 72,
    sceneBg: "hk_learning_center",
    location: "Music Studio Corridor, Wednesday 5:30 PM",
    initialExpression: "angry",
    initialMoodCue: "Standing Their Ground",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You signed {child} up for piano lessons a year ago—partly for music appreciation, partly because nearly every P1 portfolio in Hong Kong lists an instrument. Today the teacher mentions {child} barely practised scales all week, while their backpack is bursting with hand-drawn comic strips."
      },
      childView: {
        speaker: "{child}",
        text: "My fingers hate repeating the same C-major scale twenty times! When I draw my robot comics, my whole brain lights up. I'm going to tell {parent} honestly today."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}, I want to stop piano. I only go because YOU want a certificate. Can I switch to the art and comic class down the hall instead?\""
      },
      childView: {
        speaker: "{child}",
        text: "Whoa... my heart is beating super fast. Did I speak too boldly?"
      }
    },
    choices: [
      {
        id: "empathetic_respect_passion",
        style: "empathetic",
        label: "Pause and really listen: \"Thank you for being brave enough to tell me the truth. We paid for this month's lessons, so let's finish the last two weeks respectfully—and then let's go check out that comic class together.\"",
        effects: { independence: 8, trust: 8, confidence: 8, emotion: 6, academics: 2 },
        outcome: {
          expression: "excited",
          moodCue: "Heard & Respected",
          parentView: {
            speaker: "{child}",
            text: "{child}'s eyes go wide with relief and gratitude. \"Really?! I promise I'll finish the last two piano lessons properly without complaining!\""
          },
          childView: {
            speaker: "{child}",
            text: "{parent} actually listened to what I love—AND trusted me to finish what I started. I can't wait to draw!"
          },
          memoryNote: "Learned that speaking up honestly works—and how to finish a commitment gracefully."
        }
      },
      {
        id: "academic_push_portfolio",
        style: "academic_push",
        label: "\"No quitting! Drawing comics won't help your Primary school portfolio, and we already bought a digital piano at home. You stick with it until at least Grade 3.\"",
        effects: { academics: 5, emotion: -6, trust: -6, independence: -6, confidence: -4 },
        outcome: {
          expression: "sad",
          moodCue: "Resentful Compliance",
          parentView: {
            speaker: "{child}",
            text: "{child} zips their sketchbook deep inside the backpack and stares at the tiled floor. \"Fine... whatever you want.\""
          },
          childView: {
            speaker: "{child}",
            text: "Why did I even bother telling the truth? My choices don't count—only certificates do."
          },
          memoryNote: "Felt their own voice overruled in favour of a future resume."
        }
      },
      {
        id: "firm_trial_compromise",
        style: "firm",
        label: "\"I hear that scales feel boring right now. Before we drop piano completely, let's ask the teacher to mix in songs you like for one more month—and let's add a free comic-drawing hour at home every weekend.\"",
        effects: { independence: 5, academics: 4, trust: 5, confidence: 4, emotion: 3 },
        outcome: {
          expression: "neutral",
          moodCue: "Considering the Deal",
          parentView: {
            speaker: "{child}",
            text: "{child} chews their lip thoughtfully: \"Could I learn the Totoro theme song instead of just scales? ...Okay, I'll try one more month.\""
          },
          childView: {
            speaker: "{child}",
            text: "One more month with a song I actually pick—plus weekend comic time. That feels like a real team decision."
          },
          memoryNote: "Experienced compromise that balanced persistence with personal interest."
        }
      },
      {
        id: "protective_drop_both",
        style: "protective",
        label: "\"Oh, if it makes you unhappy, just skip class right now! We don't need piano or art classes—let's just go get bubble waffles.\"",
        effects: { emotion: 3, health: 2, independence: -3, academics: -4 },
        outcome: {
          expression: "happy",
          moodCue: "Distracted by Treats",
          parentView: {
            speaker: "{child}",
            text: "{child} happily takes the bubble waffle—though they still quietly wonder if they'll ever get to try the comic class."
          },
          childView: {
            speaker: "{child}",
            text: "Yay, egg puffs! Wait... does that mean we're not doing comic class either?"
          },
          memoryNote: "Avoided an uncomfortable class, though missed building follow-through."
        }
      }
    ]
  },

  {
    id: "age5_parent_stress_mirror",
    title: "Noticing When You're Overwhelmed",
    minMonths: 66,
    maxMonths: 72,
    sceneBg: "hk_living_room",
    location: "Living Room, Rainy Thursday Night",
    initialExpression: "anxious",
    initialMoodCue: "Reading Your Mood",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "You just got a stressful work email right after seeing a P1 waitlist letter. Without realising it, you let out a sharp sigh, rub your temples, and set your mug down harder than usual. Across the small living room, {child} immediately stops playing Lego, quietly packs the bricks away, and tiptoes over."
      },
      childView: {
        speaker: "{child}",
        text: "{parent}'s eyebrows did the tight V-shape and the mug made a loud bang. Did I forget to tidy my schoolbag? I'd better be super quiet and make {parent} smile..."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}... are you mad at me? I already put all my Lego away! Look, I drew you a smiley face...\""
      },
      childView: {
        speaker: "{child}",
        text: "Please don't be mad. Sometimes I can feel a storm in this room even before anyone talks."
      }
    },
    choices: [
      {
        id: "empathetic_honest_repair",
        style: "empathetic",
        label: "Soften your face and pull them into a hug: \"Oh sweetheart, I am NOT mad at you at all—thank you for this smiley face. I just had a tough grown-up work email and let out a loud sigh. It's my job to handle my stress, not yours. Want to build one quick Lego tower together to help me reset?\"",
        effects: { trust: 9, emotion: 9, confidence: 6, independence: 4 },
        outcome: {
          expression: "happy",
          moodCue: "Deeply Relieved",
          parentView: {
            speaker: "{child}",
            text: "The tension drops straight out of {child}'s small shoulders. They squeeze you tightly: \"Phew! I thought I forgot my homework. Okay, let's build the world's tallest stress-buster tower!\""
          },
          childView: {
            speaker: "{child}",
            text: "Even grown-ups have tough days—and it wasn't my fault! {parent} is always honest with me, so I don't have to guess."
          },
          memoryNote: "Learned healthy emotional boundaries—that a parent's bad day was never the child's fault."
        }
      },
      {
        id: "dismissive_pretend_fine",
        style: "dismissive",
        label: "Force a tight smile without looking up from your phone: \"Nothing's wrong, I'm completely fine! Go brush your teeth and don't worry about grown-up stuff.\"",
        effects: { emotion: -5, trust: -6, confidence: -3 },
        outcome: {
          expression: "anxious",
          moodCue: "Confused & Walking on Eggshells",
          parentView: {
            speaker: "{child}",
            text: "{child} hesitates, places the smiley-face drawing silently beside your elbow, and creeps down the hallway to the bathroom."
          },
          childView: {
            speaker: "{child}",
            text: "{parent} says 'I'm fine,' just like I used to say at school—so I KNOW it's not fine. Maybe I really did do something wrong."
          },
          memoryNote: "Kept tiptoeing around unspoken tension when adults hid stress behind 'I'm fine'."
        }
      },
      {
        id: "protective_lean_on_child",
        style: "protective",
        label: "\"I'm not mad at you, baby—I'm just so stressed about work and your P1 waitlist... you're the only thing keeping me going, give me a huge hug so I feel better.\"",
        effects: { trust: 2, emotion: -4, independence: -4, confidence: -2 },
        outcome: {
          expression: "shy",
          moodCue: "Overly Responsible",
          parentView: {
            speaker: "{child}",
            text: "{child} pats your back earnestly like a tiny adult: \"Don't worry {parent}, I'll practise extra reading tonight so you won't be sad.\""
          },
          childView: {
            speaker: "{child}",
            text: "I have to be extra good and cheer {parent} up all the time. If I have a bad day, it'll make {parent} even sadder."
          },
          memoryNote: "Started feeling responsible for managing a parent's stress and happiness."
        }
      },
      {
        id: "firm_calm_boundary",
        style: "firm",
        label: "\"Not mad at you at all—good job tidying up. I'm feeling grumpy from work, so I'm going to take five quiet minutes to breathe and make tea, and then I'll read you your bedtime story.\"",
        effects: { emotion: 7, trust: 7, independence: 5, health: 4 },
        outcome: {
          expression: "neutral",
          moodCue: "Calm & Secure",
          parentView: {
            speaker: "{child}",
            text: "{child} nods seriously: \"Okay! Take deep breaths like Miss Chan taught us! I'll pick out the storybook while you make tea.\""
          },
          childView: {
            speaker: "{child}",
            text: "Oh, grown-ups need five quiet minutes to calm down too! Seeing {parent} do that makes big feelings seem way less scary."
          },
          memoryNote: "Watched {parent} model calm self-regulation instead of bottling up or exploding."
        }
      }
    ]
  },

  {
    id: "age5_k3_graduation_eve",
    title: "The Night Before K3 Graduation",
    minMonths: 68,
    maxMonths: 72,
    sceneBg: "hk_bedroom",
    location: "Bedroom, 9:15 PM",
    initialExpression: "shy",
    initialMoodCue: "Bittersweet & Reflective",
    setup: {
      parentView: {
        speaker: "Narrator",
        text: "Hanging on the wardrobe door is a tiny graduation gown—and next to it, a brand-new Primary 1 backpack that still looks slightly too big for {child}'s shoulders. The toddler who once clung to your leg at the K1 gate now sits cross-legged on the quilt, gazing out at the estate lights."
      },
      childView: {
        speaker: "{child}",
        text: "Tomorrow I sing our graduation song and say goodbye to Miss Chan. Primary 1 has real bells, big playgrounds, and harder homework. I feel excited... and also a tiny bit like three-year-old me again."
      }
    },
    prompt: {
      parentView: {
        speaker: "{child}",
        text: "\"{parent}... when I'm in Primary 1, will I still get to tell you when something scares me? Or do six-year-olds have to be brave all by themselves?\""
      },
      childView: {
        speaker: "{child}",
        text: "Everyone keeps saying 'you're a big kid now!' I want to be big... just not too big to still need {parent}."
      }
    },
    choices: [
      {
        id: "empathetic_always_safe",
        style: "empathetic",
        label: "Sit close and squeeze their hand three times—just like K1: \"Whether you're six, sixteen, or sixty, you never have to carry scary things alone. Being brave doesn't mean doing everything without help—it means knowing you always have a home to come back to.\"",
        effects: { trust: 10, emotion: 9, confidence: 8, independence: 5 },
        outcome: {
          expression: "happy",
          moodCue: "Peaceful & Courageous",
          parentView: {
            speaker: "{child}",
            text: "{child} laughs softly at the three hand-squeezes and squeezes right back. \"Even when I'm sixty?! Deal. Goodnight, {parent}.\""
          },
          childView: {
            speaker: "{child}",
            text: "Three squeezes. I'm ready for Primary 1—not because nothing will be scary, but because I'm never really alone."
          },
          memoryNote: "Stepped toward Primary 1 carrying the certainty that love and support don't expire with age."
        }
      },
      {
        id: "playful_sidekick",
        style: "playful",
        label: "\"Are you kidding? Even I still get nervous about new things! You can be the big Primary 1 adventurer, and I'll always be your trusty sidekick waiting with iced lemon tea after school.\"",
        effects: { trust: 8, emotion: 8, confidence: 7, independence: 5 },
        outcome: {
          expression: "excited",
          moodCue: "Grinning & Ready",
          parentView: {
            speaker: "{child}",
            text: "{child} giggles and pulls the quilt up to their chin: \"Best sidekick ever. Don't forget extra ice on hot days!\""
          },
          childView: {
            speaker: "{child}",
            text: "A big Primary 1 adventure—with {parent} in my corner the whole way!"
          },
          memoryNote: "Felt excited for Primary 1 knowing {parent} would always be their warmest teammate."
        }
      },
      {
        id: "academic_push_milestone",
        style: "academic_push",
        label: "\"Primary 1 is a serious new chapter—there'll be dictations, exams, and lots of classmates to keep up with. You've trained hard for this, so stay focused and make us proud.\"",
        effects: { academics: 6, confidence: -3, emotion: -4, trust: -3 },
        outcome: {
          expression: "anxious",
          moodCue: "Determined but Tense",
          parentView: {
            speaker: "{child}",
            text: "{child} nods gravely and lies down staring at the ceiling stars. \"Okay... I'll try not to make silly mistakes in P1.\""
          },
          childView: {
            speaker: "{child}",
            text: "Primary 1 sounds like a big test I'm not allowed to fail. Better lock away the scared parts."
          },
          memoryNote: "Entered Primary 1 feeling determined to perform—yet quietly carrying pressure."
        }
      },
      {
        id: "firm_growing_pride",
        style: "firm",
        label: "\"You've grown so capable over these three years—putting on your own shoes, reading MTR signs, speaking up for yourself. You'll handle plenty on your own, and whenever something feels too big, bring it straight to me.\"",
        effects: { independence: 8, confidence: 8, trust: 6, emotion: 5 },
        outcome: {
          expression: "proud",
          moodCue: "Tall & Grounded",
          parentView: {
            speaker: "{child}",
            text: "{child} beams with quiet pride: \"Yeah... I really DID grow a lot since K1! Thanks, {parent}.\""
          },
          childView: {
            speaker: "{child}",
            text: "I really am stronger than three-year-old me—and I still know where my anchor is."
          },
          memoryNote: "Felt proud of every small step toward independence from K1 to K3."
        }
      }
    ]
  }
];