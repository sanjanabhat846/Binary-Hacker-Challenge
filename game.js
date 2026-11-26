/**
 * Binary Hacker Challenge - Core Game Engine
 * Manages state, levels, score, lives, timer, input handling, hints,
 * animated terminal feed, Web Audio SFX (muted by default), and screens.
 */
(function (global) {
  "use strict";

  const QUESTIONS_PER_LEVEL = 5;
  const POINTS_PER_CORRECT = 100;
  const HINT_COST = 20;
  const MAX_LIVES = 3;
  const QUESTION_TIME_SECONDS = 60;

  const OPCODE_DESCRIPTIONS = {
    LOAD: "Load to Reg",
    STORE: "Store Reg",
    ADD: "Add Operand",
    SUB: "Subtract",
    AND: "Bitwise AND",
    OR: "Bitwise OR",
    JMP: "Jump Addr",
    HALT: "Halt CPU"
  };

  const state = {
    screen: "start",
    currentLevel: 1,
    currentQuestionIndex: 0,
    questions: [],
    score: 0,
    lives: MAX_LIVES,
    hintUsedThisLevel: false,
    timeLeft: QUESTION_TIME_SECONDS,
    timerId: null,
    awaitingNext: false,
    levelsCleared: 0,
    completedLevels: [],
    cheatSheetOpen: false,
    endReason: "completed",
    soundEnabled: false,
    solvedCount: 0,
    totalTimeBonus: 0,
    hintsUsedCount: 0,
    wrongCount: 0
  };

  let audioCtx = null;

  function getEl(id) {
    return typeof document !== "undefined" ? document.getElementById(id) : null;
  }

  function getLevelsMeta() {
    if (global.Generators && typeof global.Generators.getLevels === "function") {
      return global.Generators.getLevels();
    }
    return [];
  }

  function getPlayableMaxLevel() {
    const levels = getLevelsMeta();
    let maxLevel = 0;
    for (let i = 0; i < levels.length; i += 1) {
      if (!levels[i].locked) {
        maxLevel = levels[i].id;
      }
    }
    return maxLevel || 1;
  }

  function calculateRank(score, levelsCleared, maxPlayable) {
    if (levelsCleared >= maxPlayable && score >= 1400) {
      return "Elite Hacker";
    }
    if (levelsCleared >= 2 || score >= 700) {
      return "Hacker";
    }
    return "Script Kiddie";
  }

  function getRankSubtitle(rank) {
    if (rank === "Elite Hacker") return "Principal COA Systems Architect";
    if (rank === "Hacker") return "Certified Binary Intrusion Specialist";
    return "Trainee Penetration Tester";
  }

  // ==================== WEB AUDIO SFX (MUTED BY DEFAULT) ====================

  function playTone(type) {
    if (!state.soundEnabled || typeof window === "undefined") {
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      return;
    }
    try {
      if (!audioCtx) {
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const playBeep = function (freq, startOffset, duration, wave, gainVal) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave || "square";
        osc.frequency.setValueAtTime(freq, now + startOffset);
        gain.gain.setValueAtTime(gainVal || 0.045, now + startOffset);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration);
      };

      if (type === "granted") {
        playBeep(523.25, 0, 0.09, "triangle", 0.06);
        playBeep(659.25, 0.08, 0.09, "triangle", 0.06);
        playBeep(783.99, 0.16, 0.14, "triangle", 0.06);
      } else if (type === "denied") {
        playBeep(190, 0, 0.12, "sawtooth", 0.05);
        playBeep(145, 0.13, 0.16, "sawtooth", 0.05);
      } else if (type === "hint") {
        playBeep(440, 0, 0.07, "sine", 0.05);
        playBeep(554.37, 0.07, 0.09, "sine", 0.05);
      } else if (type === "level_up") {
        playBeep(523.25, 0, 0.08, "triangle", 0.06);
        playBeep(659.25, 0.08, 0.08, "triangle", 0.06);
        playBeep(783.99, 0.16, 0.08, "triangle", 0.06);
        playBeep(1046.5, 0.24, 0.18, "triangle", 0.07);
      } else {
        playBeep(720, 0, 0.04, "square", 0.025);
      }
    } catch (_err) {
      // Ignore Web Audio errors on restricted environments
    }
  }

  function updateSoundButton() {
    const btn = getEl("sound-toggle-btn");
    if (!btn) return;
    btn.textContent = state.soundEnabled ? "[ AUDIO: ON ]" : "[ AUDIO: MUTED ]";
    btn.setAttribute("aria-pressed", state.soundEnabled ? "true" : "false");
    btn.classList.toggle("sound-on", state.soundEnabled);
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    updateSoundButton();
    if (state.soundEnabled) {
      playTone("click");
      appendTerminalLog("info", "Audio subsystem enabled.");
    } else {
      appendTerminalLog("info", "Audio subsystem muted.");
    }
    return state.soundEnabled;
  }

  // ==================== LIVE TERMINAL FEED ====================

  function formatTimestamp() {
    const now = new Date();
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    return "[" + mm + ":" + ss + "]";
  }

  function appendTerminalLog(kind, message) {
    const logEl = getEl("terminal-log");
    if (!logEl || typeof document === "undefined") return;

    const entry = document.createElement("div");
    entry.className = "log-entry" + (kind === "ok" ? " log-ok" : kind === "err" ? " log-err" : kind === "warn" ? " log-warn" : "");

    const timeSpan = document.createElement("span");
    timeSpan.className = "log-time";
    timeSpan.textContent = formatTimestamp();

    const msgSpan = document.createElement("span");
    msgSpan.textContent = message;

    entry.appendChild(timeSpan);
    entry.appendChild(msgSpan);
    logEl.appendChild(entry);

    while (logEl.children.length > 24) {
      logEl.removeChild(logEl.firstChild);
    }
    logEl.scrollTop = logEl.scrollHeight;
  }

  function clearTerminalLog() {
    const logEl = getEl("terminal-log");
    if (logEl) {
      logEl.innerHTML = "";
    }
  }

  // ==================== TIMER & CARD ANIMATIONS ====================

  function triggerCardAnimation(className) {
    const card = getEl("challenge-card");
    if (!card) return;
    card.classList.remove("is-granted", "is-denied");
    void card.offsetWidth;
    card.classList.add(className);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    state.timeLeft = QUESTION_TIME_SECONDS;
    renderHud();
    if (typeof setInterval === "undefined") {
      return;
    }
    state.timerId = setInterval(function () {
      if (state.awaitingNext || state.screen !== "game") {
        return;
      }
      state.timeLeft -= 1;
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        handleTimeout();
      } else {
        renderHud();
      }
    }, 1000);
  }

  function handleTimeout() {
    stopTimer();
    state.lives -= 1;
    state.wrongCount += 1;
    playTone("denied");
    triggerCardAnimation("is-denied");
    appendTerminalLog("err", "Timeout! -1 life (" + state.lives + " remaining).");
    renderHud();

    if (state.lives <= 0) {
      showFeedback(
        false,
        "[X] ACCESS DENIED",
        "Timer expired and all lives depleted. Security lockdown triggered!",
        null
      );
      endGame("out_of_lives");
      return;
    }

    showFeedback(
      false,
      "[X] ACCESS DENIED",
      "Connection timed out! -1 Life. Timer reset — try again.",
      null
    );
    startTimer();
  }

  function switchScreen(screenName) {
    state.screen = screenName;
    const screens = ["start", "game", "end"];
    for (let i = 0; i < screens.length; i += 1) {
      const el = getEl(screens[i] + "-screen");
      if (el) {
        el.hidden = screens[i] !== screenName;
      }
    }
    if (screenName === "start") {
      renderStartNodeList();
    }
  }

  function loadLevel(levelId) {
    const levels = getLevelsMeta();
    const levelMeta = levels.find(function (l) { return l.id === levelId; });

    if (!levelMeta || levelMeta.locked) {
      endGame("playable_complete");
      return;
    }

    state.currentLevel = levelId;
    state.currentQuestionIndex = 0;
    state.lives = MAX_LIVES;
    state.hintUsedThisLevel = false;
    state.awaitingNext = false;
    state.cheatSheetOpen = false;
    state.questions = global.Generators.getQuestionsForLevel(levelId).slice(0, QUESTIONS_PER_LEVEL);

    const card = getEl("challenge-card");
    if (card) card.classList.remove("is-granted", "is-denied");

    appendTerminalLog("ok", "Connected to Level " + levelId + ": " + levelMeta.name + ".");
    renderRoadmap();
    renderQuestion();
    startTimer();
  }

  function renderStartNodeList() {
    const listEl = getEl("start-level-list");
    if (!listEl) return;
    const levels = getLevelsMeta();

    listEl.innerHTML = levels
      .map(function (lvl) {
        const isCompleted = state.completedLevels.indexOf(lvl.id) !== -1;
        let stateLabel = "PLAYABLE";
        let statusClass = "playable";
        let cardClass = "roadmap-card is-playable";

        if (lvl.locked) {
          stateLabel = "LOCKED";
          statusClass = "locked";
          cardClass = "roadmap-card is-locked";
        } else if (isCompleted) {
          stateLabel = "COMPLETED";
          statusClass = "completed";
          cardClass = "roadmap-card is-playable is-completed";
        }

        const shortTopic = lvl.topic.replace(" [LOCKED]", "");
        const disabledAttr = lvl.locked ? " disabled" : "";

        return (
          '<button type="button" class="' + cardClass + '" data-start-level="' + lvl.id + '"' + disabledAttr + ">" +
          '<div class="roadmap-card-top">' +
          '<span class="roadmap-lvl">LEVEL ' + lvl.id + "</span>" +
          '<span class="roadmap-status ' + statusClass + '">' + stateLabel + "</span>" +
          "</div>" +
          '<div class="roadmap-name">' + lvl.name + "</div>" +
          '<div class="roadmap-topic">' + shortTopic + "</div>" +
          "</button>"
        );
      })
      .join("");

    const buttons = listEl.querySelectorAll("[data-start-level]");
    for (let i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function () {
        const targetId = Number(this.getAttribute("data-start-level"));
        if (targetId >= 1) {
          playTone("click");
          startGame(targetId);
        }
      });
    }
  }

  function renderRoadmap() {
    const nodes = typeof document !== "undefined" ? document.querySelectorAll(".roadmap-node") : [];
    const levels = getLevelsMeta();
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      const lvlId = Number(node.getAttribute("data-level"));
      const meta = levels.find(function (l) { return l.id === lvlId; });
      const isCompleted = state.completedLevels.indexOf(lvlId) !== -1;
      node.classList.remove("active", "cleared", "locked");
      if (meta && meta.locked) {
        node.classList.add("locked");
      } else if (lvlId === state.currentLevel) {
        node.classList.add("active");
      } else if (lvlId < state.currentLevel || isCompleted) {
        node.classList.add("cleared");
      }
    }
  }

  function renderHud() {
    const levels = getLevelsMeta();
    const levelMeta = levels.find(function (l) { return l.id === state.currentLevel; });

    const levelEl = getEl("hud-level");
    const nameEl = getEl("hud-level-name");
    const scoreEl = getEl("hud-score");
    const livesEl = getEl("hud-lives");
    const timerEl = getEl("hud-timer");
    const timerBar = getEl("timer-bar");

    if (levelEl) levelEl.textContent = state.currentLevel + " / " + levels.length;
    if (nameEl) nameEl.textContent = levelMeta ? levelMeta.name : "LEVEL " + state.currentLevel;
    if (scoreEl) scoreEl.textContent = String(state.score);

    if (livesEl) {
      const fullHearts = Math.max(0, state.lives);
      const emptyHearts = Math.max(0, MAX_LIVES - fullHearts);
      livesEl.textContent =
        new Array(fullHearts + 1).join("\u2665 ") +
        new Array(emptyHearts + 1).join("\u2661 ");
      livesEl.classList.toggle("danger", state.lives <= 1);
    }

    if (timerEl) {
      timerEl.textContent = state.timeLeft + "s";
      timerEl.classList.toggle("warning", state.timeLeft <= 15 && state.timeLeft > 5);
      timerEl.classList.toggle("danger", state.timeLeft <= 5);
    }

    if (timerBar) {
      const pct = Math.max(0, Math.min(100, (state.timeLeft / QUESTION_TIME_SECONDS) * 100));
      timerBar.style.width = pct + "%";
      timerBar.classList.toggle("warning", state.timeLeft <= 15 && state.timeLeft > 5);
      timerBar.classList.toggle("danger", state.timeLeft <= 5);
    }
  }

  function renderCheatSheet(question) {
    const toggleBtn = getEl("cheatsheet-toggle-btn");
    const panel = getEl("cheatsheet-panel");
    const content = getEl("cheatsheet-content");
    if (!toggleBtn || !panel || !content) return;

    const hasSheet = Boolean(question && question.cheatSheet && question.cheatSheet.length);
    toggleBtn.hidden = !hasSheet;
    if (!hasSheet) {
      panel.hidden = true;
      return;
    }

    content.innerHTML = question.cheatSheet
      .map(function (entry) {
        const desc = OPCODE_DESCRIPTIONS[entry.mnemonic] || "";
        return (
          '<div class="cheat-item">' +
          '<span class="cheat-bits">' + entry.bits + "</span>" +
          "<strong>" + entry.mnemonic + "</strong>" +
          '<span class="cheat-desc">' + desc + "</span>" +
          "</div>"
        );
      })
      .join("");
    panel.hidden = !state.cheatSheetOpen;
  }

  function renderQuestion() {
    const q = state.questions[state.currentQuestionIndex];
    if (!q) return;

    const progressEl = getEl("question-progress");
    const meterFill = getEl("challenge-meter-fill");
    const topicEl = getEl("question-topic");
    const promptEl = getEl("question-prompt");
    const codeEl = getEl("question-code");
    const inputEl = getEl("answer-input");
    const submitBtn = getEl("submit-btn");
    const nextBtn = getEl("next-btn");
    const hintBtn = getEl("hint-btn");
    const hintBox = getEl("hint-box");
    const feedbackBox = getEl("feedback-box");

    if (progressEl) {
      progressEl.textContent = "CHALLENGE " + (state.currentQuestionIndex + 1) + " OF " + state.questions.length;
    }
    if (meterFill && state.questions.length > 0) {
      const pct = ((state.currentQuestionIndex + 1) / state.questions.length) * 100;
      meterFill.style.width = pct + "%";
    }
    if (topicEl) {
      topicEl.textContent = q.topic || "COA";
    }
    if (promptEl) {
      promptEl.textContent = q.prompt;
    }
    if (codeEl) {
      if (q.code) {
        codeEl.textContent = q.code;
        codeEl.hidden = false;
      } else {
        codeEl.hidden = true;
      }
    }

    if (inputEl) {
      inputEl.value = "";
      inputEl.disabled = false;
      inputEl.focus();
    }
    if (submitBtn) submitBtn.disabled = false;
    if (nextBtn) nextBtn.hidden = true;

    if (hintBtn) {
      hintBtn.disabled = state.hintUsedThisLevel;
      hintBtn.textContent = state.hintUsedThisLevel
        ? "HINT USED [0 LEFT]"
        : "HINT (-" + HINT_COST + " PTS) [1 LEFT]";
    }
    if (hintBox) hintBox.hidden = true;
    if (feedbackBox) feedbackBox.hidden = true;

    renderCheatSheet(q);
    renderHud();
  }

  function showFeedback(granted, title, detail, explanation) {
    const box = getEl("feedback-box");
    const titleEl = getEl("feedback-status");
    const detailEl = getEl("feedback-detail");
    const expBox = getEl("explanation-box");
    const expText = getEl("explanation-text");

    if (!box || !titleEl || !detailEl) return;

    box.classList.remove("alert-granted", "alert-denied");
    box.classList.add(granted ? "alert-granted" : "alert-denied");
    titleEl.textContent = title;
    detailEl.textContent = detail;

    if (expBox && expText) {
      if (explanation) {
        expText.textContent = explanation;
        expBox.hidden = false;
      } else {
        expBox.hidden = true;
      }
    }
    box.hidden = false;
  }

  function submitAnswer(rawInput) {
    if (state.screen !== "game" || state.awaitingNext) {
      return { ok: false, reason: "not_accepting" };
    }

    const q = state.questions[state.currentQuestionIndex];
    if (!q) return { ok: false, reason: "no_question" };

    const trimmed = String(rawInput || "").trim();
    if (!trimmed) {
      playTone("denied");
      triggerCardAnimation("is-denied");
      showFeedback(false, "[X] ACCESS DENIED", "Empty payload. Enter a valid answer before submitting.", null);
      return { ok: false, reason: "empty" };
    }

    const isCorrect = typeof q.validate === "function"
      ? q.validate(trimmed)
      : trimmed.toUpperCase() === String(q.answer).trim().toUpperCase();

    if (isCorrect) {
      stopTimer();
      const timeBonus = Math.max(0, state.timeLeft);
      const earned = POINTS_PER_CORRECT + timeBonus;
      state.score += earned;
      state.solvedCount += 1;
      state.totalTimeBonus += timeBonus;
      state.awaitingNext = true;

      playTone("granted");
      triggerCardAnimation("is-granted");
      appendTerminalLog("ok", "ACCESS GRANTED on node " + (state.currentQuestionIndex + 1) + " (+" + earned + " pts).");

      const inputEl = getEl("answer-input");
      const submitBtn = getEl("submit-btn");
      const nextBtn = getEl("next-btn");
      const hintBtn = getEl("hint-btn");

      if (inputEl) inputEl.disabled = true;
      if (submitBtn) submitBtn.disabled = true;
      if (hintBtn) hintBtn.disabled = true;
      if (nextBtn) {
        const isLastQ = state.currentQuestionIndex >= state.questions.length - 1;
        nextBtn.textContent = isLastQ ? "UNLOCK NEXT SYSTEM >>" : "NEXT CHALLENGE >>";
        nextBtn.hidden = false;
        nextBtn.focus();
      }

      renderHud();
      showFeedback(
        true,
        "[OK] ACCESS GRANTED",
        "+" + POINTS_PER_CORRECT + " base pts + " + timeBonus + " time bonus = +" + earned + " pts!",
        q.explanation
      );

      return { ok: true, correct: true, earned: earned };
    }

    state.lives -= 1;
    state.wrongCount += 1;
    playTone("denied");
    triggerCardAnimation("is-denied");
    renderHud();

    if (state.lives <= 0) {
      stopTimer();
      appendTerminalLog("err", "LOCKDOWN! 0 lives remaining at Level " + state.currentLevel + ".");
      showFeedback(
        false,
        "[X] ACCESS DENIED",
        "0 lives remaining! Firewall lockdown initiated. Expected answer: " + q.answer,
        q.explanation
      );
      endGame("out_of_lives");
      return { ok: true, correct: false, gameOver: true };
    }

    appendTerminalLog("err", "ACCESS DENIED (-1 life). " + state.lives + " remaining.");
    showFeedback(
      false,
      "[X] ACCESS DENIED",
      "Invalid payload (-1 Life). " + state.lives + " life/lives remaining on this level.",
      null
    );
    return { ok: true, correct: false, gameOver: false };
  }

  function advanceQuestion() {
    if (!state.awaitingNext || state.screen !== "game") return;

    state.awaitingNext = false;
    if (state.currentQuestionIndex + 1 < state.questions.length) {
      state.currentQuestionIndex += 1;
      playTone("click");
      renderQuestion();
      startTimer();
      return;
    }

    // Completed current level
    state.levelsCleared = Math.max(state.levelsCleared, state.currentLevel);
    if (state.completedLevels.indexOf(state.currentLevel) === -1) {
      state.completedLevels.push(state.currentLevel);
    }
    playTone("level_up");
    appendTerminalLog("ok", "Level " + state.currentLevel + " firewall breached!");

    const nextLevelId = state.currentLevel + 1;
    const levels = getLevelsMeta();
    const nextMeta = levels.find(function (l) { return l.id === nextLevelId; });

    if (!nextMeta || nextMeta.locked) {
      endGame("playable_complete");
      return;
    }

    loadLevel(nextLevelId);
  }

  function useHint() {
    if (state.screen !== "game" || state.hintUsedThisLevel || state.awaitingNext) {
      return false;
    }
    const q = state.questions[state.currentQuestionIndex];
    if (!q) return false;

    state.hintUsedThisLevel = true;
    state.hintsUsedCount += 1;
    state.score -= HINT_COST;
    playTone("hint");
    appendTerminalLog("warn", "Hint decrypted (-" + HINT_COST + " pts).");

    const hintBtn = getEl("hint-btn");
    const hintBox = getEl("hint-box");
    const hintText = getEl("hint-text");

    if (hintBtn) {
      hintBtn.disabled = true;
      hintBtn.textContent = "HINT USED [0 LEFT]";
    }
    if (hintText) hintText.textContent = q.hint || "No hint available.";
    if (hintBox) hintBox.hidden = false;

    renderHud();
    return true;
  }

  function toggleCheatSheet() {
    state.cheatSheetOpen = !state.cheatSheetOpen;
    playTone("click");
    const panel = getEl("cheatsheet-panel");
    if (panel) panel.hidden = !state.cheatSheetOpen;
  }

  function endGame(reason) {
    stopTimer();
    state.endReason = reason || "completed";
    switchScreen("end");

    const levels = getLevelsMeta();
    const maxPlayable = getPlayableMaxLevel();
    const rank = calculateRank(state.score, state.levelsCleared, maxPlayable);

    const eyebrow = getEl("end-eyebrow");
    const title = getEl("end-title");
    const summary = getEl("end-summary");
    const finalScore = getEl("final-score");
    const finalRank = getEl("final-rank");
    const rankSubtitle = getEl("rank-subtitle");
    const finalLevels = getEl("final-levels");
    const lockedNotice = getEl("locked-notice");

    const statSolved = getEl("stat-solved");
    const statTimeBonus = getEl("stat-time-bonus");
    const statHints = getEl("stat-hints");
    const statAccuracy = getEl("stat-accuracy");

    if (finalScore) finalScore.textContent = String(state.score);
    if (finalRank) finalRank.textContent = rank;
    if (rankSubtitle) rankSubtitle.textContent = getRankSubtitle(rank);
    if (finalLevels) finalLevels.textContent = state.levelsCleared + " / " + levels.length;

    const totalAttempts = state.solvedCount + state.wrongCount;
    const accuracy = totalAttempts > 0 ? Math.round((state.solvedCount / totalAttempts) * 100) : 0;

    if (statSolved) statSolved.textContent = String(state.solvedCount);
    if (statTimeBonus) statTimeBonus.textContent = "+" + state.totalTimeBonus;
    if (statHints) statHints.textContent = state.hintsUsedCount + " (-" + state.hintsUsedCount * HINT_COST + " pts)";
    if (statAccuracy) statAccuracy.textContent = accuracy + "%";

    const hasLockedLevels = levels.some(function (l) { return l.locked; });
    if (lockedNotice) {
      lockedNotice.hidden = !(reason === "playable_complete" && hasLockedLevels);
    }

    if (reason === "out_of_lives") {
      const lastQ = state.questions[state.currentQuestionIndex];
      const answerNote = lastQ ? " Expected answer for last challenge: " + lastQ.answer + "." : "";
      if (eyebrow) eyebrow.textContent = "// SECURITY LOCKDOWN";
      if (title) title.textContent = "CONNECTION TERMINATED";
      if (summary) {
        summary.textContent =
          "Your intrusion attempt was detected at Level " +
          state.currentLevel +
          "." +
          answerNote +
          " Re-initialize your breach to try again.";
      }
    } else if (reason === "aborted") {
      if (eyebrow) eyebrow.textContent = "// CONNECTION CLOSED";
      if (title) title.textContent = "MISSION ABORTED";
      if (summary) summary.textContent = "You disconnected cleanly from the target terminal.";
    } else {
      if (eyebrow) eyebrow.textContent = "// INTRUSION REPORT";
      if (title) {
        title.textContent = hasLockedLevels
          ? "AVAILABLE SECTORS BREACHED"
          : "MAINFRAME BREACHED";
      }
      if (summary) {
        summary.textContent = hasLockedLevels
          ? "You successfully solved all challenges in Levels 1 through " + maxPlayable + "!"
          : "All 5 security systems compromised. Outstanding Computer Organization & Architecture mastery!";
      }
    }
  }

  function startGame(startLevelId) {
    stopTimer();
    const initialLevel = typeof startLevelId === "number" && startLevelId >= 1 ? startLevelId : 1;
    state.score = 0;
    state.levelsCleared = 0;
    state.awaitingNext = false;
    state.solvedCount = 0;
    state.totalTimeBonus = 0;
    state.hintsUsedCount = 0;
    state.wrongCount = 0;
    clearTerminalLog();
    appendTerminalLog("info", "Initializing ethical breach sequence...");
    switchScreen("game");
    loadLevel(initialLevel);
  }

  function restartGame() {
    playTone("click");
    startGame(1);
  }

  function returnToRoadmap() {
    stopTimer();
    playTone("click");
    switchScreen("start");
  }

  function bindEvents() {
    const startBtn = getEl("start-btn");
    const restartBtn = getEl("restart-btn");
    const homeBtn = getEl("home-btn");
    const abortBtn = getEl("abort-btn");
    const answerForm = getEl("answer-form");
    const answerInput = getEl("answer-input");
    const hintBtn = getEl("hint-btn");
    const nextBtn = getEl("next-btn");
    const cheatBtn = getEl("cheatsheet-toggle-btn");
    const soundBtn = getEl("sound-toggle-btn");

    if (startBtn) {
      startBtn.addEventListener("click", function () {
        playTone("click");
        startGame(1);
      });
    }
    if (restartBtn) restartBtn.addEventListener("click", restartGame);
    if (homeBtn) homeBtn.addEventListener("click", returnToRoadmap);
    if (abortBtn) {
      abortBtn.addEventListener("click", function () {
        playTone("click");
        endGame("aborted");
      });
    }
    if (answerForm) {
      answerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (state.awaitingNext) {
          advanceQuestion();
          return;
        }
        submitAnswer(answerInput ? answerInput.value : "");
      });
    }
    if (hintBtn) hintBtn.addEventListener("click", useHint);
    if (nextBtn) nextBtn.addEventListener("click", advanceQuestion);
    if (cheatBtn) cheatBtn.addEventListener("click", toggleCheatSheet);
    if (soundBtn) soundBtn.addEventListener("click", toggleSound);
    if (typeof document !== "undefined") {
      document.addEventListener("keydown", function (event) {
        if (event.key === "Enter" && state.screen === "game" && state.awaitingNext) {
          if (document.activeElement !== nextBtn) {
            event.preventDefault();
            advanceQuestion();
          }
        }
      });
    }
  }

  function init() {
    updateSoundButton();
    renderStartNodeList();
    bindEvents();
    switchScreen("start");
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  }

  const api = {
    state: state,
    startGame: startGame,
    restartGame: restartGame,
    returnToRoadmap: returnToRoadmap,
    submitAnswer: submitAnswer,
    advanceQuestion: advanceQuestion,
    useHint: useHint,
    toggleSound: toggleSound,
    endGame: endGame,
    calculateRank: calculateRank
  };

  global.Game = api;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
