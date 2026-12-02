/* ==========================================================================
   Little Echoes — Hybrid Custom Speech Analyzer (Offline Engine + Optional AI)
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.SpeechAnalyzer = (() => {
  const { Config, State } = window.LittleEchoes;

  /**
   * Weighted keyword & phrase dictionaries for Hong Kong / English parenting tones
   */
  const TONE_RULES = {
    empathetic: {
      weight: 1.15,
      patterns: [
        /\b(i hear you|i understand|i know|makes sense|it'?s okay to|it is okay to)\b/i,
        /\b(scary|scared|tired|sad|mad|angry|frustrated|upset|hurt|overwhelmed|nervous|disappointed)\b/i,
        /\b(hug|cuddle|hold my hand|deep breath|breathe|together|safe|love you|always here|listen)\b/i,
        /\b(how do you feel|what happened|tell me|your feelings|proud of you|thank you for telling)\b/i,
        /\b(sorry i|my fault|didn'?t mean to)\b/i
      ]
    },
    playful: {
      weight: 1.15,
      patterns: [
        /\b(game|play|magic|adventure|pretend|imagine|monster|ninja|captain|detective|superhero|dinosaur|penguin|robot)\b/i,
        /\b(bet you|race|challenge|secret|mission|treasure|castle|fort|fun|silly|funny|giggle|haha|whoa)\b/i,
        /\b(swap|roleplay|tour guide|beep beep|dragon|sidekick|ice cream|pineapple bun|bo lo|egg tart)\b/i
      ]
    },
    firm: {
      weight: 1.05,
      patterns: [
        /\b(rule|boundary|gentle hands|use your words|apologise|apologize|say sorry|clean up|responsibility)\b/i,
        /\b(deal|counter[- ]?offer|compromise|choice|choose|either|first .* then|after we finish|when you finish)\b/i,
        /\b(calmly|calm down|wait|turn|respect|kindly|safely|try yourself|on your own|step by step)\b/i,
        /\b(not allowed|cannot push|no hitting|no phones|safety)\b/i
      ]
    },
    academic_push: {
      weight: 1.2,
      patterns: [
        /\b(study|homework|worksheet|workbook|dictation|exam|test|marks|grade|score|certificate|portfolio)\b/i,
        /\b(interview|primary|p1|band 1|school|classmates|other kids|falling behind|fall behind|practice|practise)\b/i,
        /\b(neat|neatly|inside the lines|model answer|memorise|memorize|english|phonics|tutor|piano|smart|focus)\b/i,
        /\b(university|future|good life|top)\b/i
      ]
    },
    protective: {
      weight: 1.1,
      patterns: [
        /\b(poor baby|sweetheart|don'?t cry baby|let me do it|i'?ll do it for you|i will do it)\b/i,
        /\b(skip it|forget the class|buy you|have a snack|just eat|stay with you|our bed|hold my sleeve)\b/i,
        /\b(too dangerous|too crowded|you'?ll lose|you might fall|don'?t worry about it|never mind)\b/i,
        /\b(i'?ll tell them|i'?ll fix it|give it to them|just pretend)\b/i
      ]
    },
    dismissive: {
      weight: 1.25,
      patterns: [
        /\b(stop crying|shut up|be quiet|enough|dramatic|silly|stupid|naughty|bad kid|sore loser|crybaby)\b/i,
        /\b(hurry up|no time|late|in a rush|leave me alone|busy|emails|work|peace|annoying)\b/i,
        /\b(embarrassing|lose face|everyone is looking|people are watching|police|security|call the)\b/i,
        /\b(aiyoh|whatever|don'?t care|don'?t complain|be grateful|stand in the corner|liar|no toys|punish)\b/i
      ]
    }
  };

  /**
   * Default stat impact profiles when an event doesn't have an exact style match
   */
  const FALLBACK_EFFECTS = {
    empathetic: { emotion: 6, trust: 7, confidence: 4, independence: 2 },
    playful: { emotion: 6, trust: 5, confidence: 5, health: 2 },
    firm: { independence: 6, confidence: 3, trust: 3, emotion: 2 },
    academic_push: { academics: 6, emotion: -4, confidence: -3, trust: -3 },
    protective: { trust: 2, emotion: 2, independence: -4, confidence: -3 },
    dismissive: { emotion: -6, trust: -6, confidence: -4 }
  };

  /**
   * Classify free-text input into one of the 6 parenting styles
   */
  function detectStyleOffline(rawText) {
    const text = (rawText || "").trim();
    const scores = {
      empathetic: 0,
      playful: 0,
      firm: 0,
      academic_push: 0,
      protective: 0,
      dismissive: 0
    };

    Object.entries(TONE_RULES).forEach(([style, rule]) => {
      rule.patterns.forEach((regex) => {
        if (regex.test(text)) {
          scores[style] += rule.weight;
        }
      });
    });

    // Punctuation & delivery cues
    const exclamations = (text.match(/!/g) || []).length;
    const questions = (text.match(/\?/g) || []).length;
    const upperRatio =
      text.length >= 6
        ? (text.replace(/[^A-Z]/g, "").length / text.replace(/[^A-Za-z]/g, "").length || 0)
        : 0;

    if (upperRatio > 0.55 || exclamations >= 3) {
      scores.dismissive += 1.6;
    }
    if (questions >= 1 && scores.dismissive === 0) {
      scores.empathetic += 0.6;
    }
    if (text.length < 18 && exclamations >= 1 && scores.playful === 0 && scores.empathetic === 0) {
      scores.firm += 0.5;
    }

    // Pick highest scoring style; default gently to empathetic or firm if completely neutral
    let bestStyle = "empathetic";
    let bestScore = 0;

    Object.entries(scores).forEach(([style, score]) => {
      if (score > bestScore) {
        bestScore = score;
        bestStyle = style;
      }
    });

    if (bestScore === 0) {
      bestStyle = questions > 0 ? "empathetic" : "firm";
    }

    return bestStyle;
  }

  /**
   * Build a coherent, age-aware offline child reaction grounded in the current event
   */
  function buildOfflineResponse(rawText, event, gameState) {
    const style = detectStyleOffline(rawText);
    const stage = Config.getStageForAge(gameState.ageMonths);
    const shortQuote = rawText.trim().length > 90
      ? `${rawText.trim().slice(0, 87)}...`
      : rawText.trim();

    // Reuse matching event branch if available so the reaction stays anchored to the HK scene
    const matchedChoice =
      (event.choices || []).find((c) => c.style === style) || null;

    if (matchedChoice) {
      const base = matchedChoice.outcome;
      const parentLine = `You say: "${shortQuote}"\n\n${State.formatText(base.parentView.text)}`;
      const childLine = State.formatText(base.childView.text);

      return {
        style,
        effects: { ...matchedChoice.effects },
        outcome: {
          expression: base.expression,
          moodCue: base.moodCue,
          parentView: {
            speaker: State.formatText(base.parentView.speaker || "{child}"),
            text: parentLine
          },
          childView: {
            speaker: State.formatText(base.childView.speaker || "{child}"),
            text: childLine
          },
          memoryNote: State.formatText(base.memoryNote)
        },
        usedAI: false
      };
    }

    // Tailored fallback when the event doesn't include a preset of the detected style
    const ageVoice = {
      k1: {
        empathetic: {
          expression: "shy",
          moodCue: "Soothed by Your Voice",
          parentText: `You say: "${shortQuote}"\n\n{child} blinks slowly, leans closer against your sleeve, and lets out a small, shaky sigh as your tone softens the room.`,
          childText: "{parent} sounds warm and safe. My tummy doesn't feel so tight anymore.",
          memoryNote: "Felt calmed by {parent}'s gentle words during a big K1 moment."
        },
        playful: {
          expression: "happy",
          moodCue: "Giggling & Distracted",
          parentText: `You say: "${shortQuote}"\n\n{child} stops mid-frown, tilts their head, and breaks into a sudden bright giggle—caught up in your playful energy.`,
          childText: "Wait—that sounded funny! Being silly with {parent} makes hard moments shrink.",
          memoryNote: "Shifted out of a tough K1 moment through {parent}'s humour."
        },
        firm: {
          expression: "neutral",
          moodCue: "Steady & Listening",
          parentText: `You say: "${shortQuote}"\n\n{child} hesitates for a beat, watches your calm face, and slowly nods—taking a small step forward to follow your lead.`,
          childText: "{parent} means it, and {parent} isn't yelling. Okay... I can try.",
          memoryNote: "Responded to a clear, calm boundary at age three."
        },
        academic_push: {
          expression: "anxious",
          moodCue: "Trying to Please",
          parentText: `You say: "${shortQuote}"\n\n{child} straightens up stiffly and looks at you with wide eyes, trying hard to figure out the 'right' thing to do.`,
          childText: "I have to be extra good and clever so {parent} smiles.",
          memoryNote: "Felt early pressure to perform well during an everyday K1 moment."
        },
        protective: {
          expression: "shy",
          moodCue: "Clinging Close",
          parentText: `You say: "${shortQuote}"\n\n{child} relaxes immediately and tucks safely behind you, glad they don't have to face the hard part alone.`,
          childText: "Phew, {parent} handled it for me! Staying right beside {parent} feels safest.",
          memoryNote: "Felt shielded quickly, though still uncertain about trying alone."
        },
        dismissive: {
          expression: "sad",
          moodCue: "Pulling Back",
          parentText: `You say: "${shortQuote}"\n\n{child} flinches slightly, lowers their eyes to their shoes, and goes noticeably quiet.`,
          childText: "{parent} sounds impatient. Better keep quiet so I don't make it worse.",
          memoryNote: "Went quiet after sensing frustration in {parent}'s tone."
        }
      },
      k2: {
        empathetic: {
          expression: "happy",
          moodCue: "Understood",
          parentText: `You say: "${shortQuote}"\n\n{child}'s defensive posture softens. \"Thanks for listening, {parent}...\" They seem much more willing to work with you now.`,
          childText: "{parent} actually slowed down to understand my side instead of just telling me what to do.",
          memoryNote: "Felt genuinely heard during a tricky K2 moment."
        },
        playful: {
          expression: "excited",
          moodCue: "Playfully Engaged",
          parentText: `You say: "${shortQuote}"\n\n{child} tries to keep a serious face for two seconds before grinning back at you, suddenly eager to turn the moment into a team effort.`,
          childText: "Haha, okay, that's a way better idea than arguing!",
          memoryNote: "Turned K2 pushback into cooperation through playful creativity."
        },
        firm: {
          expression: "neutral",
          moodCue: "Accepting the Line",
          parentText: `You say: "${shortQuote}"\n\n{child} puffs out their cheeks briefly, considers arguing, then sighs and nods. \"Okay... fair enough.\"` ,
          childText: "Hmm, {parent}'s rule actually makes sense even if I wanted my own way.",
          memoryNote: "Practised respecting a clear boundary during K2."
        },
        academic_push: {
          expression: "tired",
          moodCue: "Feeling Measured",
          parentText: `You say: "${shortQuote}"\n\n{child} drops their shoulders and murmurs \"Okay...\"—glancing sideways as if wondering how classmates measure up.`,
          childText: "Everything always turns into a test. I hope I'm good enough.",
          memoryNote: "Noticed expectations rising as K2 progressed."
        },
        protective: {
          expression: "happy",
          moodCue: "Relieved & Sheltered",
          parentText: `You say: "${shortQuote}"\n\n{child} perks up right away, happy to let you smooth over the bump without having to struggle through it.`,
          childText: "Nice—{parent} fixed it! I didn't have to worry at all.",
          memoryNote: "Found quick relief when {parent} stepped in to fix things."
        },
        dismissive: {
          expression: "sad",
          moodCue: "Shutting the Door",
          parentText: `You say: "${shortQuote}"\n\n{child} stiffens, mutters \"Fine, I'm fine,\" and turns their face away toward the window.`,
          childText: "Saying how I really feel doesn't help anyway. Better just keep it inside.",
          memoryNote: "Hid behind 'I'm fine' after feeling brushed off in K2."
        }
      },
      k3: {
        empathetic: {
          expression: "happy",
          moodCue: "Open & Connected",
          parentText: `You say: "${shortQuote}"\n\n{child} exhales visibly and meets your eyes with real relief. \"I'm glad I can talk to you like this, {parent}.\"`,
          childText: "Even when things get complicated in K3, {parent} treats my feelings like they actually count.",
          memoryNote: "Built deeper trust through an honest conversation before Primary 1."
        },
        playful: {
          expression: "excited",
          moodCue: "Lightened Up",
          parentText: `You say: "${shortQuote}"\n\n{child} laughs out loud, the tension melting right off their shoulders. \"You're so weird, {parent}—okay, let's do it!\"`,
          childText: "I'm glad we can still laugh together even with all this big-kid pressure.",
          memoryNote: "Kept joy alive during K3 through {parent}'s sense of humour."
        },
        firm: {
          expression: "proud",
          moodCue: "Grounded & Capable",
          parentText: `You say: "${shortQuote}"\n\n{child} thinks it over like a mini-adult, then gives a firm nod. \"Okay, that's fair. I can handle my part.\"` ,
          childText: "{parent} held the line without talking down to me. I actually feel pretty capable.",
          memoryNote: "Stepped up to a fair expectation with growing K3 maturity."
        },
        academic_push: {
          expression: "anxious",
          moodCue: "Carrying Pressure",
          parentText: `You say: "${shortQuote}"\n\n{child} presses their lips together and nods stiffly. \"Okay... I'll try harder so I don't disappoint you.\"` ,
          childText: "Primary 1 feels like a giant race I'm not allowed to lose.",
          memoryNote: "Felt the weight of academic expectations heading into Primary 1."
        },
        protective: {
          expression: "shy",
          moodCue: "Comforted, Still Hesitant",
          parentText: `You say: "${shortQuote}"\n\n{child} leans in appreciatively, though a small part of them looks unsure whether they could manage on their own next time.`,
          childText: "It's nice that {parent} protects me—I just wonder if I'm ready for big school by myself.",
          memoryNote: "Felt cared for, while still building confidence to stand on their own."
        },
        dismissive: {
          expression: "sad",
          moodCue: "Guarded & Quiet",
          parentText: `You say: "${shortQuote}"\n\n{child} closes off almost instantly, replying in a polite, distant voice: \"Okay, sorry to bother you.\"` ,
          childText: "I can tell when grown-ups don't want to hear it. I'll figure it out by myself next time.",
          memoryNote: "Grew more guarded about sharing real worries during K3."
        }
      }
    };

    const template = (ageVoice[stage.id] || ageVoice.k1)[style] || ageVoice.k1.empathetic;

    return {
      style,
      effects: { ...(FALLBACK_EFFECTS[style] || FALLBACK_EFFECTS.empathetic) },
      outcome: {
        expression: template.expression,
        moodCue: template.moodCue,
        parentView: {
          speaker: State.formatText("{child}"),
          text: State.formatText(template.parentText)
        },
        childView: {
          speaker: State.formatText("{child}"),
          text: State.formatText(template.childText)
        },
        memoryNote: State.formatText(template.memoryNote)
      },
      usedAI: false
    };
  }

  /**
   * Optional Live Gemini API call for dynamic, deeply personalized child replies
   */
  async function analyzeWithGemini(rawText, event, gameState, apiKey) {
    const stage = Config.getStageForAge(gameState.ageMonths);
    const validStyles = Object.keys(Config.PARENT_STYLES);
    const validExpressions = Config.EXPRESSIONS;

    const systemInstruction = [
      "You are the narrative engine for 'Little Echoes', an immersive, grounded Hong Kong parenting visual novel (ages 3–6, K1–K3).",
      "There is no win/loss and no preachy lecturing—show authentic child psychology realistically.",
      "Respond ONLY with valid JSON matching the exact schema requested.",
      "Keep both parentViewText and childViewText vivid, concise (2–3 sentences each), and age-authentic for a Hong Kong child."
    ].join(" ");

    const userPrompt = `
Child Name: ${gameState.childName}
Parent Role: ${gameState.parentRole}
Child Age: ${Config.formatAge(gameState.ageMonths)} (${stage.label} — ${stage.description})
Current Child Stats (0–100): ${JSON.stringify(gameState.stats)}

Current Hong Kong Scene: ${event.title} (${event.location})
Situation: ${State.formatText(event.setup.parentView.text)}
Child Just Said: ${State.formatText(event.prompt.parentView.text)}
Parent Responded (custom speech): "${rawText.trim()}"

Return JSON with these exact keys:
{
  "style": one of ${JSON.stringify(validStyles)},
  "expression": one of ${JSON.stringify(validExpressions)},
  "moodCue": short 2-3 word mood badge (e.g. "Soothed & Brave"),
  "effects": {
    "emotion": integer between -8 and 9,
    "health": integer between -6 and 6,
    "academics": integer between -5 and 7,
    "trust": integer between -8 and 9,
    "confidence": integer between -7 and 8,
    "independence": integer between -6 and 8
  },
  "parentViewText": "What the parent sees and hears ${gameState.childName} do/say next in response (do NOT include the parent's quote, we display it automatically).",
  "childViewText": "First-person inner monologue from ${gameState.childName}'s perspective showing how ${gameState.parentRole}'s words actually landed.",
  "memoryNote": "One short, grounded sentence summarizing what ${gameState.childName} absorbed from this moment."
}
`.trim();

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemInstruction }]
        },
        contents: [
          {
            role: "user",
            parts: [{ text: userPrompt }]
          }
        ],
        generationConfig: {
          temperature: 0.75,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API HTTP ${response.status}`);
    }

    const data = await response.json();
    const rawJson = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawJson) {
      throw new Error("Empty Gemini response payload");
    }

    const parsed = JSON.parse(rawJson);

    // Sanitize fields strictly so UI/state can never break
    const safeStyle = validStyles.includes(parsed.style)
      ? parsed.style
      : detectStyleOffline(rawText);

    const safeExpression = validExpressions.includes(parsed.expression)
      ? parsed.expression
      : "neutral";

    const safeEffects = {};
    Config.STATS.forEach(({ key }) => {
      const val = Number(parsed.effects?.[key]) || 0;
      safeEffects[key] = Math.max(-9, Math.min(10, Math.round(val)));
    });

    const shortQuote = rawText.trim().length > 120
      ? `${rawText.trim().slice(0, 117)}...`
      : rawText.trim();

    return {
      style: safeStyle,
      effects: safeEffects,
      outcome: {
        expression: safeExpression,
        moodCue: (parsed.moodCue || "Reacting").slice(0, 28),
        parentView: {
          speaker: gameState.childName,
          text: `You say: "${shortQuote}"\n\n${(parsed.parentViewText || "").trim()}`
        },
        childView: {
          speaker: gameState.childName,
          text: (parsed.childViewText || "").trim()
        },
        memoryNote: (parsed.memoryNote || "Shared an unscripted moment with " + gameState.parentRole + ".").trim()
      },
      usedAI: true
    };
  }

  /**
   * Public Entry Point: Analyze parent's custom speech (AI if configured, else offline)
   */
  async function analyze(rawText, event, gameState) {
    const cleaned = (rawText || "").trim();
    if (!cleaned) return null;

    const apiKey = State.getApiKey();
    if (apiKey) {
      try {
        return await analyzeWithGemini(cleaned, event, gameState, apiKey);
      } catch (err) {
        console.warn("[LittleEchoes.SpeechAnalyzer] Live AI failed, falling back to offline engine:", err);
      }
    }

    return buildOfflineResponse(cleaned, event, gameState);
  }

  return {
    analyze,
    detectStyleOffline
  };
})();