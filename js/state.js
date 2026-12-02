/* ==========================================================================
   Little Echoes — Central Game State & Persistence
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.State = (() => {
  const { Config } = window.LittleEchoes;

  let state = null;

  /**
   * Build initial balanced stats from Config.STATS
   */
  function createInitialStats() {
    const stats = {};
    Config.STATS.forEach((stat) => {
      stats[stat.key] = stat.initial;
    });
    return stats;
  }

  /**
   * Build initial style counters for End-of-Game Note Card reflection
   */
  function createInitialStyleCounts() {
    const counts = {};
    Object.keys(Config.PARENT_STYLES).forEach((key) => {
      counts[key] = 0;
    });
    return counts;
  }

  /**
   * Create a brand new game state at Age 3y 0m (36 months)
   */
  function createNew(childName = "Yoyo", parentRole = "Mama") {
    const cleanName = (childName || "Yoyo").trim().slice(0, 16) || "Yoyo";
    const startAge = Config.TIMELINE.START_MONTHS;

    state = {
      version: 1,
      childName: cleanName,
      parentRole: parentRole || "Mama",
      ageMonths: startAge,
      monthsPlayed: 0,
      viewMode: "parent", // "parent" | "child"
      stats: createInitialStats(),
      styleCounts: createInitialStyleCounts(),
      seenEventIds: [],
      unlockedAbilityIds: Config.getUnlockedAbilities(startAge).map((a) => a.id),
      memories: [], // { ageMonths, stage, eventTitle, parentSaid, childFelt, style, memoryTag }
      customSpeechCount: 0,
      lastExpression: "neutral",
      lastMoodCue: "Curious",
      lastSceneBg: "hk_living_room",
      lastLocation: "Living Room, Home",
      activeSession: null // Runtime-only pointer (stripped on save if needed)
    };

    save();
    return state;
  }

  /**
   * Return current in-memory state
   */
  function get() {
    return state;
  }

  /**
   * Replace {child} and {parent} tokens in any dialogue or reflection string
   */
  function formatText(text) {
    if (!text || typeof text !== "string") return "";
    const child = state ? state.childName : "Yoyo";
    const parent = state ? state.parentRole : "Mama";
    return text
      .replace(/\{child\}/g, child)
      .replace(/\{parent\}/g, parent);
  }

  /**
   * Silently apply stat deltas (clamped 0–100) without exposing raw popups
   */
  function applyStatEffects(effects = {}) {
    if (!state || !effects) return;
    Object.keys(effects).forEach((key) => {
      if (Object.prototype.hasOwnProperty.call(state.stats, key)) {
        const delta = Number(effects[key]) || 0;
        const nextVal = Math.max(0, Math.min(100, state.stats[key] + delta));
        state.stats[key] = Math.round(nextVal);
      }
    });
  }

  /**
   * Record a parenting voice style choice & optional custom speech flag
   */
  function recordParentStyle(styleKey, isCustomSpeech = false) {
    if (!state) return;
    if (styleKey && Object.prototype.hasOwnProperty.call(state.styleCounts, styleKey)) {
      state.styleCounts[styleKey] += 1;
    }
    if (isCustomSpeech) {
      state.customSpeechCount += 1;
    }
  }

  /**
   * Append a formative echo to the memory log
   */
  function addMemory(entry) {
    if (!state || !entry) return;
    const stage = Config.getStageForAge(state.ageMonths).label;
    state.memories.push({
      ageMonths: state.ageMonths,
      stage,
      eventId: entry.eventId || "",
      eventTitle: entry.eventTitle || "",
      parentSaid: entry.parentSaid || "",
      childFelt: entry.childFelt || "",
      style: entry.style || "empathetic",
      memoryNote: entry.memoryNote || ""
    });

    // Keep memory history generous but bounded
    if (state.memories.length > 60) {
      state.memories.shift();
    }
  }

  /**
   * Mark an event ID as experienced so random selection avoids repetition
   */
  function markEventSeen(eventId) {
    if (!state || !eventId) return;
    if (!state.seenEventIds.includes(eventId)) {
      state.seenEventIds.push(eventId);
    }
  }

  /**
   * Advance the clock by 1 month and return any newly unlocked child abilities
   */
  function advanceMonth() {
    if (!state) return [];
    state.ageMonths += 1;
    state.monthsPlayed += 1;

    const newlyUnlocked = [];
    const currentAbilities = Config.getUnlockedAbilities(state.ageMonths);

    currentAbilities.forEach((ability) => {
      if (!state.unlockedAbilityIds.includes(ability.id)) {
        state.unlockedAbilityIds.push(ability.id);
        newlyUnlocked.push(ability);
      }
    });

    save();
    return newlyUnlocked;
  }

  /**
   * Switch between "parent" and "child" view
   */
  function setViewMode(mode) {
    if (!state) return "parent";
    state.viewMode = mode === "child" ? "child" : "parent";
    return state.viewMode;
  }

  function toggleViewMode() {
    if (!state) return "parent";
    return setViewMode(state.viewMode === "parent" ? "child" : "parent");
  }

  /**
   * Update visual metadata for current scene
   */
  function setSceneVisuals({ expression, moodCue, sceneBg, location } = {}) {
    if (!state) return;
    if (expression) state.lastExpression = expression;
    if (moodCue) state.lastMoodCue = moodCue;
    if (sceneBg) state.lastSceneBg = sceneBg;
    if (location) state.lastLocation = location;
  }

  /**
   * Save state to localStorage (excluding transient activeSession pointers)
   */
  function save() {
    if (!state) return;
    try {
      const serializable = { ...state, activeSession: null };
      localStorage.setItem(
        Config.STORAGE_KEYS.SAVE_STATE,
        JSON.stringify(serializable)
      );
    } catch (err) {
      console.warn("[LittleEchoes.State] Failed to save state:", err);
    }
  }

  /**
   * Check whether a valid saved journey exists
   */
  function hasSavedGame() {
    try {
      const raw = localStorage.getItem(Config.STORAGE_KEYS.SAVE_STATE);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Boolean(parsed && parsed.childName && typeof parsed.ageMonths === "number");
    } catch {
      return false;
    }
  }

  /**
   * Load saved state from localStorage
   */
  function load() {
    try {
      const raw = localStorage.getItem(Config.STORAGE_KEYS.SAVE_STATE);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed.ageMonths !== "number") return null;

      // Ensure any missing keys from future updates get defaults
      state = {
        ...createNew(parsed.childName, parsed.parentRole),
        ...parsed,
        stats: { ...createInitialStats(), ...(parsed.stats || {}) },
        styleCounts: { ...createInitialStyleCounts(), ...(parsed.styleCounts || {}) },
        activeSession: null
      };
      return state;
    } catch (err) {
      console.warn("[LittleEchoes.State] Failed to load saved state:", err);
      return null;
    }
  }

  /**
   * Clear saved game from localStorage
   */
  function clearSave() {
    try {
      localStorage.removeItem(Config.STORAGE_KEYS.SAVE_STATE);
    } catch (err) {
      console.warn("[LittleEchoes.State] Failed to clear save:", err);
    }
    state = null;
  }

  /**
   * Optional Gemini API key helpers (stored locally in browser only)
   */
  function getApiKey() {
    try {
      return localStorage.getItem(Config.STORAGE_KEYS.GEMINI_API_KEY) || "";
    } catch {
      return "";
    }
  }

  function setApiKey(key) {
    try {
      const trimmed = (key || "").trim();
      if (trimmed) {
        localStorage.setItem(Config.STORAGE_KEYS.GEMINI_API_KEY, trimmed);
      } else {
        localStorage.removeItem(Config.STORAGE_KEYS.GEMINI_API_KEY);
      }
    } catch (err) {
      console.warn("[LittleEchoes.State] Failed to store API key:", err);
    }
  }

  return {
    createNew,
    get,
    formatText,
    applyStatEffects,
    recordParentStyle,
    addMemory,
    markEventSeen,
    advanceMonth,
    setViewMode,
    toggleViewMode,
    setSceneVisuals,
    save,
    hasSavedGame,
    load,
    clearSave,
    getApiKey,
    setApiKey
  };
})();