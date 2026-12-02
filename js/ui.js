/* ==========================================================================
   Little Echoes — UI Controller, Typewriter & DOM Rendering
   ========================================================================== */

window.LittleEchoes = window.LittleEchoes || {};

window.LittleEchoes.UI = (() => {
  const { Config, State, Art, Engine } = window.LittleEchoes;

  const els = {};
  let typewriterTimer = null;
  let fullActiveText = "";
  let isTyping = false;
  let toastTimer = null;
  let isSubmittingSpeech = false;
  let lastRenderedBg = "";
  let lastRenderedExpression = "";

  /**
   * Cache DOM references once on startup
   */
  function cacheElements() {
    const ids = [
      "title-screen",
      "start-form",
      "child-name-input",
      "parent-role-select",
      "continue-btn",
      "top-hud",
      "hud-age",
      "hud-stage",
      "hud-location",
      "btn-toggle-view",
      "view-toggle-label",
      "btn-toggle-stats",
      "btn-end-reflect",
      "vn-stage",
      "scene-bg",
      "child-view-banner",
      "child-view-subtext",
      "milestone-toast",
      "milestone-toast-text",
      "child-portrait",
      "dialogue-panel",
      "speaker-name",
      "speaker-tag",
      "child-mood-cue",
      "dialogue-text",
      "continue-controls",
      "btn-next",
      "interaction-zone",
      "choices-list",
      "custom-speech-form",
      "custom-speech-input",
      "analyzer-mode-label",
      "btn-ai-settings",
      "child-view-input-hint",
      "btn-return-parent",
      "stats-drawer",
      "drawer-child-title",
      "drawer-child-age",
      "btn-close-stats",
      "stats-list",
      "unlocked-abilities-list",
      "recent-memories-list",
      "drawer-backdrop",
      "notecard-modal",
      "notecard-title",
      "notecard-span",
      "notecard-archetype",
      "notecard-summary",
      "notecard-stats",
      "notecard-memories",
      "notecard-insights",
      "btn-resume-play",
      "btn-restart-game",
      "ai-modal",
      "api-key-input",
      "btn-close-ai",
      "btn-save-ai"
    ];

    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  /**
   * Escape HTML safely when inserting dynamic text into templates
   */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /**
   * Typewriter Effect (click dialogue text to complete instantly)
   */
  function stopTypewriter() {
    if (typewriterTimer) {
      clearInterval(typewriterTimer);
      typewriterTimer = null;
    }
    isTyping = false;
  }

  function finishTypewriterNow() {
    if (!isTyping) return;
    stopTypewriter();
    els["dialogue-text"].textContent = fullActiveText;
  }

  function renderDialogueText(text, animate = true) {
    stopTypewriter();
    fullActiveText = text || "";

    if (!animate || fullActiveText.length === 0) {
      els["dialogue-text"].textContent = fullActiveText;
      return;
    }

    els["dialogue-text"].textContent = "";
    isTyping = true;
    let index = 0;

    typewriterTimer = setInterval(() => {
      index += 2;
      if (index >= fullActiveText.length) {
        els["dialogue-text"].textContent = fullActiveText;
        stopTypewriter();
      } else {
        els["dialogue-text"].textContent = fullActiveText.slice(0, index);
      }
    }, 18);
  }

  /**
   * Trigger subtle bounce animation when child expression shifts
   */
  function triggerPortraitPop() {
    const portrait = els["child-portrait"];
    portrait.classList.remove("react-pop");
    // Force reflow so animation restarts reliably
    void portrait.offsetWidth;
    portrait.classList.add("react-pop");
  }

  /**
   * Show temporary milestone / ability-unlock toast
   */
  function showToast(message) {
    if (!message) return;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    els["milestone-toast-text"].textContent = message;
    els["milestone-toast"].classList.remove("hidden");

    toastTimer = setTimeout(() => {
      els["milestone-toast"].classList.add("hidden");
      toastTimer = null;
    }, 5600);
  }

  /**
   * Update custom speech engine status indicator (Local vs. Live AI)
   */
  function updateAnalyzerBadge() {
    const hasKey = Boolean(State.getApiKey());
    els["analyzer-mode-label"].textContent = hasKey
      ? "Live Gemini AI custom speech active"
      : "Local Tone Engine active (works offline)";
  }

  /**
   * Render the active scene beat (HUD, Background, Portrait, Dialogue, Choices)
   */
  function renderBeat(beat, options = {}) {
    if (!beat) return;

    const { animateText = true, isViewToggle = false } = options;
    const viewMode = beat.isChildView ? "child" : "parent";

    // Sync body theme attribute for Parent vs. Child View CSS variables
    document.body.setAttribute("data-view", viewMode);

    // Top HUD
    els["hud-age"].textContent = beat.ageText;
    els["hud-stage"].textContent = beat.stage.label;
    els["hud-location"].textContent = beat.location;

    // View Toggle Button & Child View Banner
    els["btn-toggle-view"].setAttribute("aria-pressed", String(beat.isChildView));
    els["view-toggle-label"].textContent = beat.isChildView
      ? "View: Child"
      : "View: Parent";

    els["child-view-subtext"].textContent = State.formatText(
      beat.phase === "outcome"
        ? "Hearing how your words just landed inside {child}'s mind..."
        : "Seeing this moment from {child}'s height..."
    );

    // Background SVG (only re-render when scene changes)
    if (beat.sceneBg !== lastRenderedBg) {
      els["scene-bg"].innerHTML = Art.renderBackground(beat.sceneBg);
      lastRenderedBg = beat.sceneBg;
    }

    // Child Portrait SVG (scales across K1/K2/K3 and reacts to expression)
    els["child-portrait"].innerHTML = Art.renderChildPortrait(
      beat.expression,
      beat.stage.portraitTier,
      viewMode
    );

    if (beat.expression !== lastRenderedExpression && !isViewToggle) {
      triggerPortraitPop();
      lastRenderedExpression = beat.expression;
    }

    // Speaker Header & Mood Cue
    els["speaker-name"].textContent = beat.speaker;
    els["child-mood-cue"].textContent = beat.moodCue;

    if (beat.isChildView) {
      els["speaker-tag"].classList.remove("hidden");
    } else {
      els["speaker-tag"].classList.add("hidden");
    }

    // Dialogue Text (skip typewriter animation when flipping perspectives so comparison feels instant)
    renderDialogueText(beat.text, animateText && !isViewToggle);

    // Controls Visibility by Phase & View
    els["continue-controls"].classList.add("hidden");
    els["interaction-zone"].classList.add("hidden");
    els["child-view-input-hint"].classList.add("hidden");

    if (beat.showContinue) {
      els["btn-next"].textContent = beat.nextButtonLabel;
      els["continue-controls"].classList.remove("hidden");
    } else if (beat.canInteract) {
      if (beat.isChildView) {
        els["child-view-input-hint"].classList.remove("hidden");
      } else {
        renderChoices(beat.choices);
        els["interaction-zone"].classList.remove("hidden");
      }
    }

    // Display any newly unlocked child ability toasts
    if (beat.toasts && beat.toasts.length > 0) {
      showToast(beat.toasts[0]);
    }

    // Keep Growth Drawer synced if it's currently open
    if (els["stats-drawer"].classList.contains("open")) {
      renderStatsDrawer();
    }
  }

  /**
   * Populate preset dialogue choice buttons
   */
  function renderChoices(choices) {
    const list = els["choices-list"];
    list.innerHTML = "";

    (choices || []).forEach((choice) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = choice.label;
      btn.addEventListener("click", () => {
        if (isSubmittingSpeech) return;
        const nextBeat = Engine.selectChoice(choice.id);
        renderBeat(nextBeat, { animateText: true });
      });
      list.appendChild(btn);
    });

    els["custom-speech-input"].value = "";
    updateAnalyzerBadge();
  }

  /**
   * Build reusable stat bar HTML for both the Stats Drawer and End-of-Game Note Card
   */
  function buildStatRowsHtml(statsArray) {
    return statsArray
      .map(
        (item) => `
          <div class="stat-row">
            <div class="stat-row-head">
              <span class="stat-label">${escapeHtml(item.label)}</span>
              <span class="stat-state-text">${escapeHtml(item.bandLabel)}</span>
            </div>
            <div class="stat-track">
              <div
                class="stat-fill"
                style="width: ${Math.max(4, Math.min(100, item.value))}%; background-color: ${item.colorVar};"
              ></div>
            </div>
          </div>
        `
      )
      .join("");
  }

  /**
   * Render the opt-in Collapsible Growth Stats Drawer
   */
  function renderStatsDrawer() {
    const gameState = State.get();
    if (!gameState) return;

    const stage = Config.getStageForAge(gameState.ageMonths);
    els["drawer-child-title"].textContent = `${gameState.childName}'s Growth`;
    els["drawer-child-age"].textContent = `${Config.formatAge(gameState.ageMonths)} • ${stage.label} (${stage.title})`;

    // 6 Development Stat Bars (qualitative bands only)
    const statItems = Config.STATS.map((def) => {
      const value = gameState.stats[def.key] ?? def.initial;
      return {
        label: def.label,
        colorVar: def.colorVar,
        value,
        bandLabel: Config.getStatBandLabel(value)
      };
    });
    els["stats-list"].innerHTML = buildStatRowsHtml(statItems);

    // Unlocked Child Abilities
    const unlocked = Config.getUnlockedAbilities(gameState.ageMonths);
    els["unlocked-abilities-list"].innerHTML = unlocked
      .map((ab) => `<li class="ability-chip">${escapeHtml(ab.label)}</li>`)
      .join("");

    // Recent Echoes (last 5 memories)
    const recent = (gameState.memories || []).slice(-5).reverse();
    if (recent.length === 0) {
      els["recent-memories-list"].innerHTML =
        "<li>No echoes yet—your choices will leave quiet traces here as months pass.</li>";
    } else {
      els["recent-memories-list"].innerHTML = recent
        .map(
          (m) =>
            `<li><strong>${escapeHtml(Config.formatAge(m.ageMonths))}:</strong> ${escapeHtml(
              State.formatText(m.memoryNote)
            )}</li>`
        )
        .join("");
    }
  }

  function openStatsDrawer() {
    renderStatsDrawer();
    els["stats-drawer"].classList.add("open");
    els["stats-drawer"].setAttribute("aria-hidden", "false");
    els["btn-toggle-stats"].setAttribute("aria-expanded", "true");
    els["drawer-backdrop"].classList.remove("hidden");
  }

  function closeStatsDrawer() {
    els["stats-drawer"].classList.remove("open");
    els["stats-drawer"].setAttribute("aria-hidden", "true");
    els["btn-toggle-stats"].setAttribute("aria-expanded", "false");
    els["drawer-backdrop"].classList.add("hidden");
  }

  /**
   * Open & Populate End-of-Game Parenting Reflection Note Card
   */
  function openNoteCardModal() {
    closeStatsDrawer();
    const card = Engine.getNoteCard();
    if (!card) return;

    els["notecard-title"].textContent = card.title;
    els["notecard-span"].textContent = card.spanText;
    els["notecard-archetype"].textContent = card.archetype;
    els["notecard-summary"].textContent = card.summary;
    els["notecard-stats"].innerHTML = buildStatRowsHtml(card.stats);

    els["notecard-memories"].innerHTML = card.memories
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    els["notecard-insights"].innerHTML = card.insights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");

    els["notecard-modal"].classList.remove("hidden");
  }

  function closeNoteCardModal() {
    els["notecard-modal"].classList.add("hidden");
  }

  /**
   * Optional Gemini API Key Modal
   */
  function openAiModal() {
    els["api-key-input"].value = State.getApiKey();
    els["ai-modal"].classList.remove("hidden");
    els["api-key-input"].focus();
  }

  function closeAiModal() {
    els["ai-modal"].classList.add("hidden");
  }

  /**
   * Transition from Title Screen to Active Visual Novel Stage
   */
  function enterStage(initialBeat) {
    els["title-screen"].classList.add("hidden");
    els["top-hud"].classList.remove("hidden");
    els["vn-stage"].classList.remove("hidden");
    lastRenderedBg = "";
    lastRenderedExpression = "";
    renderBeat(initialBeat, { animateText: true });
  }

  /**
   * Return to Title Screen for a Fresh Journey
   */
  function returnToTitleScreen() {
    closeNoteCardModal();
    closeStatsDrawer();
    stopTypewriter();
    State.clearSave();

    document.body.setAttribute("data-view", "parent");
    els["top-hud"].classList.add("hidden");
    els["vn-stage"].classList.add("hidden");
    els["continue-btn"].classList.add("hidden");
    els["title-screen"].classList.remove("hidden");
  }

  /**
   * Handle Custom Free-Text Speech Submission
   */
  async function handleCustomSpeechSubmit(event) {
    event.preventDefault();
    if (isSubmittingSpeech) return;

    const inputEl = els["custom-speech-input"];
    const submitBtn = els["custom-speech-form"].querySelector('button[type="submit"]');
    const rawText = inputEl.value.trim();
    if (!rawText) return;

    isSubmittingSpeech = true;
    inputEl.disabled = true;
    submitBtn.disabled = true;
    const originalLabel = submitBtn.textContent;
    submitBtn.textContent = State.getApiKey() ? "Listening..." : "Speaking...";

    try {
      const nextBeat = await Engine.submitCustomSpeech(rawText);
      if (nextBeat) {
        inputEl.value = "";
        renderBeat(nextBeat, { animateText: true });
      }
    } finally {
      isSubmittingSpeech = false;
      inputEl.disabled = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  }

  /**
   * Bind all UI event listeners
   */
  function bindEvents() {
    // Start New Journey
    els["start-form"].addEventListener("submit", (e) => {
      e.preventDefault();
      const childName = els["child-name-input"].value.trim() || "Yoyo";
      const parentRole = els["parent-role-select"].value || "Mama";
      const beat = Engine.startNewGame(childName, parentRole);
      enterStage(beat);
    });

    // Resume Saved Journey
    els["continue-btn"].addEventListener("click", () => {
      const beat = Engine.resumeSavedGame();
      if (beat) {
        enterStage(beat);
      }
    });

    // Click Dialogue Text to Instant-Complete Typewriter
    els["dialogue-text"].addEventListener("click", () => {
      finishTypewriterNow();
    });

    // Continue / Next Month Button
    els["btn-next"].addEventListener("click", () => {
      if (isTyping) {
        finishTypewriterNow();
        return;
      }
      const nextBeat = Engine.advanceBeat();
      renderBeat(nextBeat, { animateText: true });
    });

    // Parent <-> Child View Switcher
    els["btn-toggle-view"].addEventListener("click", () => {
      const beat = Engine.toggleViewMode();
      renderBeat(beat, { animateText: false, isViewToggle: true });
    });

    // Quick Return to Parent View Button inside Child View Prompt Hint
    els["btn-return-parent"].addEventListener("click", () => {
      const beat = Engine.setViewMode("parent");
      renderBeat(beat, { animateText: false, isViewToggle: true });
    });

    // Custom Speech Hybrid Input
    els["custom-speech-form"].addEventListener("submit", handleCustomSpeechSubmit);

    // Growth Stats Drawer Toggle
    els["btn-toggle-stats"].addEventListener("click", () => {
      if (els["stats-drawer"].classList.contains("open")) {
        closeStatsDrawer();
      } else {
        openStatsDrawer();
      }
    });
    els["btn-close-stats"].addEventListener("click", closeStatsDrawer);
    els["drawer-backdrop"].addEventListener("click", closeStatsDrawer);

    // End & Reflect Note Card Modal
    els["btn-end-reflect"].addEventListener("click", openNoteCardModal);
    els["btn-resume-play"].addEventListener("click", closeNoteCardModal);
    els["btn-restart-game"].addEventListener("click", returnToTitleScreen);

    // Optional AI API Key Modal
    els["btn-ai-settings"].addEventListener("click", openAiModal);
    els["btn-close-ai"].addEventListener("click", closeAiModal);
    els["btn-save-ai"].addEventListener("click", () => {
      State.setApiKey(els["api-key-input"].value);
      updateAnalyzerBadge();
      closeAiModal();
    });

    // Dismiss Overlays with Escape Key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els["ai-modal"].classList.contains("hidden")) {
          closeAiModal();
        } else if (!els["notecard-modal"].classList.contains("hidden")) {
          closeNoteCardModal();
        } else if (els["stats-drawer"].classList.contains("open")) {
          closeStatsDrawer();
        }
      }
    });
  }

  /**
   * Initialize App on DOM Ready
   */
  function init() {
    cacheElements();
    bindEvents();
    updateAnalyzerBadge();

    if (State.hasSavedGame()) {
      els["continue-btn"].classList.remove("hidden");
    }
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    init,
    renderBeat,
    openStatsDrawer,
    closeStatsDrawer,
    openNoteCardModal
  };
})();