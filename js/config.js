/* ==========================================================================
   Little Echoes — Game Configuration & Developmental Constants
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.Config = (() => {
  const STORAGE_KEYS = {
    SAVE_STATE: "little_echoes_hk_save_v1",
    GEMINI_API_KEY: "little_echoes_hk_gemini_key"
  };

  const TIMELINE = {
    START_MONTHS: 36,     // Age 3y 0m (Entering K1)
    TARGET_END_MONTHS: 72 // Age 6y 0m (Graduating K3 / Ready for P1)
  };

  /**
   * Hong Kong Early Childhood Stages (Ages 3–6)
   */
  const STAGES = [
    {
      id: "k1",
      label: "K1",
      title: "Kindergarten 1",
      minMonths: 36,
      maxMonths: 47,
      portraitTier: "age3",
      description: "Big feelings in a small body. Learning separation, routines, and how safe the world feels."
    },
    {
      id: "k2",
      label: "K2",
      title: "Kindergarten 2",
      minMonths: 48,
      maxMonths: 59,
      portraitTier: "age4",
      description: "Testing boundaries, making friends, and noticing when grown-ups sound impatient."
    },
    {
      id: "k3",
      label: "K3",
      title: "Kindergarten 3",
      minMonths: 60,
      maxMonths: 72,
      portraitTier: "age5",
      description: "Primary 1 interviews, pride, peer comparison, and forming an independent inner voice."
    }
  ];

  /**
   * Six Core Development Dimensions
   * Values live internally on a 0–100 scale, starting balanced around 50.
   */
  const STATS = [
    {
      key: "emotion",
      label: "Emotion",
      colorVar: "var(--stat-emotion)",
      initial: 52,
      description: "Ability to recognize, express, and recover from big feelings."
    },
    {
      key: "health",
      label: "Health",
      colorVar: "var(--stat-health)",
      initial: 58,
      description: "Sleep, appetite, energy, and physical comfort."
    },
    {
      key: "academics",
      label: "Academics",
      colorVar: "var(--stat-academics)",
      initial: 45,
      description: "Curiosity, language readiness, and structured learning habits."
    },
    {
      key: "trust",
      label: "Trust & Bond",
      colorVar: "var(--stat-trust)",
      initial: 55,
      description: "Whether your child feels safe bringing mistakes and worries to you."
    },
    {
      key: "confidence",
      label: "Confidence",
      colorVar: "var(--stat-confidence)",
      initial: 50,
      description: "Willingness to try new things without fearing embarrassment."
    },
    {
      key: "independence",
      label: "Independence",
      colorVar: "var(--stat-independence)",
      initial: 44,
      description: "Taking small responsibilities and forming personal preferences."
    }
  ];

  /**
   * Qualitative bands shown in the opt-in Stats Drawer (no exact +5/-5 popups)
   */
  const STAT_BANDS = [
    { max: 29, label: "Fragile" },
    { max: 44, label: "Cautious" },
    { max: 62, label: "Steady" },
    { max: 79, label: "Growing Strong" },
    { max: 100, label: "Flourishing" }
  ];

  /**
   * Child Abilities / Action Choices Unlocked as Time Passes
   * These appear in the Growth Drawer and unlock deeper child reactions in events.
   */
  const ABILITY_UNLOCKS = [
    {
      id: "basic_protest",
      minMonths: 36,
      label: "Big Tears & Clinging",
      toast: null
    },
    {
      id: "naming_feelings",
      minMonths: 39,
      label: "Naming Simple Feelings",
      toast: "{child} can now put a few words to being scared, mad, or tired."
    },
    {
      id: "endless_why",
      minMonths: 43,
      label: "Asking 'Why?'",
      toast: "{child} has started questioning your reasons instead of just crying."
    },
    {
      id: "bargaining",
      minMonths: 48,
      label: "Negotiating & Bargaining (K2)",
      toast: "Welcome to K2! {child} now tries to make deals and test boundaries."
    },
    {
      id: "hiding_feelings",
      minMonths: 52,
      label: "Masking Emotions",
      toast: "{child} has learned they can say 'I'm fine' even when they aren't."
    },
    {
      id: "peer_awareness",
      minMonths: 56,
      label: "Comparing with Classmates",
      toast: "{child} is paying close attention to what other kids at kindergarten can do."
    },
    {
      id: "self_advocacy",
      minMonths: 60,
      label: "Speaking Up for Themselves (K3)",
      toast: "Welcome to K3! {child} can now push back with full sentences and opinions."
    },
    {
      id: "reflective_empathy",
      minMonths: 66,
      label: "Reading Your Mood",
      toast: "{child} now notices when {parent} is stressed—and adjusts how they act around you."
    }
  ];

  /**
   * Parenting Voice Styles tracked silently for the End-of-Game Note Card
   */
  const PARENT_STYLES = {
    empathetic: {
      id: "empathetic",
      label: "Warm & Attuned",
      archetype: "The Patient Anchor",
      summary: "You consistently slowed down to meet {child} at eye level before correcting behaviour. Even on hectic Hong Kong days, your voice became a safe landing place."
    },
    playful: {
      id: "playful",
      label: "Playful & Creative",
      archetype: "The Storyteller Guide",
      summary: "You turned daily friction into imagination, humour, and small games. {child} learned that rules don't always have to feel like battles."
    },
    firm: {
      id: "firm",
      label: "Clear & Structured",
      archetype: "The Steady Captain",
      summary: "You held clear boundaries and predictable routines. {child} always knew where the lines were—and did best when firmness was paired with warmth."
    },
    academic_push: {
      id: "academic_push",
      label: "Achievement-Focused",
      archetype: "The Determined Coach",
      summary: "Like many Hong Kong parents navigating P1 pressure, you kept a sharp eye on readiness and results. {child} built strong skills, though sometimes wondered if love depended on doing well."
    },
    protective: {
      id: "protective",
      label: "Protective & Quick-to-Fix",
      archetype: "The Shielding Shelter",
      summary: "Your instinct was to smooth out bumps before {child} could get hurt or embarrassed. They felt deeply cared for, while still needing small chances to stumble on their own."
    },
    dismissive: {
      id: "dismissive",
      label: "Rushed & Brushing Off",
      archetype: "The Hurried Multitasker",
      summary: "Between crowded schedules and tired evenings, it was tempting to hurry past big emotions. {child} grew quiet faster—but sometimes kept their real worries to themselves."
    }
  };

  /**
   * Valid SVG expression keys supported by art.js
   */
  const EXPRESSIONS = [
    "neutral",
    "happy",
    "excited",
    "sad",
    "crying",
    "angry",
    "shy",
    "anxious",
    "proud",
    "tired"
  ];

  /**
   * Helper: Convert total months (e.g., 41) to "Age 3y 5m"
   */
  function formatAge(totalMonths) {
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    return `Age ${years}y ${months}m`;
  }

  /**
   * Helper: Get stage object for a given month count
   */
  function getStageForAge(totalMonths) {
    return (
      STAGES.find((s) => totalMonths >= s.minMonths && totalMonths <= s.maxMonths) ||
      STAGES[STAGES.length - 1]
    );
  }

  /**
   * Helper: Get qualitative text label for a stat value (0-100)
   */
  function getStatBandLabel(value) {
    const clamped = Math.max(0, Math.min(100, value));
    const band = STAT_BANDS.find((b) => clamped <= b.max);
    return band ? band.label : "Steady";
  }

  /**
   * Helper: Return all abilities unlocked at or before current age
   */
  function getUnlockedAbilities(totalMonths) {
    return ABILITY_UNLOCKS.filter((a) => totalMonths >= a.minMonths);
  }

  return {
    STORAGE_KEYS,
    TIMELINE,
    STAGES,
    STATS,
    STAT_BANDS,
    ABILITY_UNLOCKS,
    PARENT_STYLES,
    EXPRESSIONS,
    formatAge,
    getStageForAge,
    getStatBandLabel,
    getUnlockedAbilities
  };
})();