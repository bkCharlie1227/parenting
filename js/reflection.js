/* ==========================================================================
   Little Echoes — End-of-Game Parenting Reflection Note Card Generator
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.Reflection = (() => {
  const { Config, State } = window.LittleEchoes;

  /**
   * Determine the player's dominant parenting archetype (or balanced blend)
   */
  function determineArchetype(gameState) {
    const counts = gameState.styleCounts || {};
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const totalChoices = entries.reduce((sum, [, count]) => sum + count, 0);

    if (totalChoices === 0) {
      return {
        archetype: "Just Stepping Through the Door",
        summary: State.formatText(
          "You and {child} haven't navigated any moments together yet. Play through a few months of Hong Kong life—even just 5 to 10 minutes—to see what patterns emerge."
        ),
        dominantStyle: null,
        secondaryStyle: null,
        totalChoices: 0
      };
    }

    const [topStyle, topCount] = entries[0];
    const [secondStyle, secondCount] = entries[1] || [null, 0];

    // Check if the player has a balanced blend across styles
    const isWarmStructuredBlend =
      ((topStyle === "empathetic" && secondStyle === "firm") ||
        (topStyle === "firm" && secondStyle === "empathetic")) &&
      secondCount > 0 &&
      topCount - secondCount <= 1;

    if (isWarmStructuredBlend) {
      return {
        archetype: "The Warm Anchor",
        summary: State.formatText(
          "You balanced gentle listening with clear, steady boundaries. {child} learned that big feelings are always welcome in your home—and that kindness and rules can live side by side."
        ),
        dominantStyle: topStyle,
        secondaryStyle: secondStyle,
        totalChoices
      };
    }

    const isBalancedExplorer =
      totalChoices >= 4 && topCount / totalChoices <= 0.35;

    if (isBalancedExplorer) {
      return {
        archetype: "The Adaptive Parent",
        summary: State.formatText(
          "Rather than sticking to one rigid script, you shifted your tone depending on the moment—sometimes playful, sometimes firm, sometimes quietly tired. {child} experienced a real, human {parent} figuring things out alongside them."
        ),
        dominantStyle: topStyle,
        secondaryStyle: secondStyle,
        totalChoices
      };
    }

    const profile = Config.PARENT_STYLES[topStyle] || Config.PARENT_STYLES.empathetic;
    return {
      archetype: profile.archetype,
      summary: State.formatText(profile.summary),
      dominantStyle: topStyle,
      secondaryStyle: secondCount > 0 ? secondStyle : null,
      totalChoices
    };
  }

  /**
   * Select up to 5 representative memories across the played timeline
   */
  function curateMemories(gameState) {
    const memories = gameState.memories || [];
    if (memories.length === 0) {
      return [
        State.formatText(
          "{child} is still waiting for your first shared memory at Age 3."
        )
      ];
    }

    const selected = [];
    const seenNotes = new Set();

    const addIfUnique = (mem) => {
      if (!mem || !mem.memoryNote || seenNotes.has(mem.memoryNote)) return;
      seenNotes.add(mem.memoryNote);
      selected.push(
        `${Config.formatAge(mem.ageMonths)} (${mem.stage}): ${State.formatText(mem.memoryNote)}`
      );
    };

    // Always include the opening memory and most recent memory
    addIfUnique(memories[0]);

    // Pick evenly spaced middle moments if the player experienced several months
    if (memories.length > 2) {
      const step = Math.max(1, Math.floor((memories.length - 1) / 3));
      for (let i = step; i < memories.length - 1 && selected.length < 4; i += step) {
        addIfUnique(memories[i]);
      }
    }

    // Always include the latest echo
    if (memories.length > 1) {
      addIfUnique(memories[memories.length - 1]);
    }

    return selected.slice(0, 5);
  }

  /**
   * Generate 3–4 grounded, non-preachy Hong Kong parenting observations
   */
  function buildGentleInsights(gameState, archetypeInfo) {
    const stats = gameState.stats || {};
    const counts = gameState.styleCounts || {};
    const insights = [];

    if (archetypeInfo.totalChoices === 0) {
      return [
        "Try switching to Child View right after you speak—seeing how a toddler translates adult hurry is where the real insight lives."
      ];
    }

    // 1. Academic vs. Emotional Safety tension (classic HK dilemma)
    if (stats.academics >= 62 && (stats.emotion <= 46 || stats.trust <= 46)) {
      insights.push(
        State.formatText(
          "The Hong Kong Prep Tug-of-War: {child}'s academic readiness climbed steadily, while emotional breathing room tightened. Before Primary 1, leaving small pockets of unstructured play helps learning stay curious instead of anxious."
        )
      );
    } else if (stats.academics >= 60 && stats.trust >= 62) {
      insights.push(
        State.formatText(
          "Curiosity Without Burnout: You kept {child}'s learning habits moving forward without sacrificing warmth—they see school skills as something to explore, not a test of whether you love them."
        )
      );
    }

    // 2. High Trust / Care vs. Independence tension (Protective parenting)
    if (stats.trust >= 60 && stats.independence <= 44) {
      insights.push(
        State.formatText(
          "Safe Shelter, Small Wings: {child} feels deeply loved and protected by you. Letting them wrestle with tiny safe frustrations—like shoes, bags, or minor playground bumps—will help their independence catch up to their bond."
        )
      );
    } else if (stats.independence >= 65 && stats.confidence >= 60) {
      insights.push(
        State.formatText(
          "Growing Capable Hands: You gave {child} room to try, negotiate, and fix small mistakes. That quiet trust builds the kind of self-assurance that carries well into primary school."
        )
      );
    }

    // 3. Emotional Safety & Repair under busy HK pressure
    if ((counts.dismissive || 0) >= 2 && (counts.empathetic || 0) >= 2) {
      insights.push(
        State.formatText(
          "Real-World Repair: Like every busy parent juggling work, MTR commutes, and tired nights, you had hurried moments AND warm ones. Kids don't need perfection—returning with warmth afterwards teaches them relationships can bend without breaking."
        )
      );
    } else if ((counts.dismissive || 0) >= 3 && stats.trust <= 44) {
      insights.push(
        State.formatText(
          "The Quiet Adaptation: When adult rush or impatience showed up often, {child} became quieter faster—not necessarily because they felt calm, but because they learned to tuck worries away. Even one short pause to name their feeling can reopen that door."
        )
      );
    }

    // 4. Playfulness & Health synergy
    if ((counts.playful || 0) >= 2 && stats.emotion >= 60) {
      insights.push(
        State.formatText(
          "Humour as a Reset Button: Using silliness and imagination defused power struggles faster than lectures ever could, turning ordinary Hong Kong commutes and dinners into warm anchors."
        )
      );
    }

    // 5. Health & Rest balance
    if (stats.health <= 44) {
      insights.push(
        State.formatText(
          "Watch the Pace: Packed schedules, late nights, or screen-heavy meals quietly wore down {child}'s physical energy—and a tired child always has a much harder time regulating big feelings."
        )
      );
    }

    // 6. Custom Speech reflection
    if (gameState.customSpeechCount > 0) {
      const timesLabel =
        gameState.customSpeechCount === 1 ? "once" : `${gameState.customSpeechCount} times`;
      insights.push(
        State.formatText(
          `Your Own Voice: You stepped off the script and spoke directly to {child} in your own words ${timesLabel}. Practising what you'd naturally say—especially when tired—is the closest thing to real-life muscle memory.`
        )
      );
    }

    // Ensure at least 2–3 meaningful observations even on short 1–3 month sessions
    if (insights.length < 2) {
      if (stats.trust >= 58) {
        insights.push(
          State.formatText(
            "An Open Door: Right now, {child} sees {parent} as someone safe to turn toward when things feel big or confusing—that foundation matters far more than any single 'perfect' line."
          )
        );
      } else {
        insights.push(
          State.formatText(
            "Every Choice Is Reversible: Early childhood isn't a pass/fail exam. Notice which moments felt hardest to stay calm in—those are usually the exact real-life triggers worth rehearsing."
          )
        );
      }
    }

    return insights.slice(0, 4);
  }

  /**
   * Build the complete Note Card payload for UI rendering
   */
  function generateNoteCard(gameState) {
    const startAge = Config.formatAge(Config.TIMELINE.START_MONTHS);
    const currentAge = Config.formatAge(gameState.ageMonths);
    const monthsCount = gameState.monthsPlayed || 0;
    const monthWord = monthsCount === 1 ? "Month" : "Months";

    const archetypeInfo = determineArchetype(gameState);

    const formattedStats = Config.STATS.map((def) => {
      const val = gameState.stats[def.key] ?? def.initial;
      return {
        key: def.key,
        label: def.label,
        colorVar: def.colorVar,
        value: val,
        bandLabel: Config.getStatBandLabel(val)
      };
    });

    return {
      title: State.formatText("Your Journey with {child}"),
      spanText: `${startAge} to ${currentAge} • ${monthsCount} ${monthWord} Experienced`,
      archetype: archetypeInfo.archetype,
      summary: archetypeInfo.summary,
      stats: formattedStats,
      memories: curateMemories(gameState),
      insights: buildGentleInsights(gameState, archetypeInfo)
    };
  }

  return {
    generateNoteCard
  };
})();