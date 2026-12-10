// MasterPrep UAS Sistem Informasi — Interactive Quiz & UAS Simulation Engine
// Modes: (1) Simulasi UAS 45 detik/soal, (2) Latihan Santai Tanpa Waktu (Instant Feedback + Filter)
(() => {
  const ALL_QUESTIONS = [
    ...window.QUESTIONS_PG,
    ...window.QUESTIONS_MATCH,
    ...window.QUESTIONS_SHORT
  ];

  const CHAPTERS = ["Semua Bab", "Bab 9", "Bab 10", "Bab 11", "Bab 12", "Bab 13", "Bab 14 & V3"];
  const TYPES = [
    { key: "all", label: "Semua Tipe (75)" },
    { key: "pg", label: "Pilihan Ganda (45)" },
    { key: "match", label: "Menjodohkan (15)" },
    { key: "short", label: "Isian Singkat (15)" }
  ];

  const STORAGE_HISTORY = "uas_si_history_v1";
  const STORAGE_BOOKMARKS = "uas_si_bookmarks_v1";
  const STORAGE_WRONG = "uas_si_wrong_ids_v1";
  const STORAGE_THEME = "uas_si_theme_v1";

  const state = {
    view: "home", // home | quiz | result
    mode: "practice", // uas | practice
    timerEnabled: false,
    secondsPerQuestion: 45,
    instantFeedbackInUas: false,
    soundEnabled: true,

    // Filters for practice mode
    filterChapter: "Semua Bab",
    filterType: "all",
    shuffleQuestions: false,
    uasQuestionLimit: 75,

    // Active session
    questions: [],
    currentIndex: 0,
    answers: {},      // id -> { submitted, correct, partialScore, userVal, timedOut }
    matchShuffles: {}, // id -> shuffled array of right-side strings
    timeLeft: 45,
    timerId: null,
    sessionStartTime: null,
    sessionEndTime: null,
    reviewFilter: "all", // all | wrong | correct | bookmarked
    navOpenMobile: false
  };

  // --- Utilities ---
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;")
    .replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalizeText(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function getBookmarks() {
    try { return JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS) || "[]"); } catch { return []; }
  }
  function saveBookmarks(list) {
    localStorage.setItem(STORAGE_BOOKMARKS, JSON.stringify(list));
  }
  function getWrongIds() {
    try { return JSON.parse(localStorage.getItem(STORAGE_WRONG) || "[]"); } catch { return []; }
  }
  function saveWrongIds(list) {
    localStorage.setItem(STORAGE_WRONG, JSON.stringify([...new Set(list)]));
  }
  function getHistory() {
    try { return JSON.parse(localStorage.getItem(STORAGE_HISTORY) || "[]"); } catch { return []; }
  }
  function pushHistory(entry) {
    const h = getHistory();
    h.unshift(entry);
    localStorage.setItem(STORAGE_HISTORY, JSON.stringify(h.slice(0, 25)));
  }

  // Gentle WebAudio beep for countdown <= 5s
  let audioCtx = null;
  function playBeep(freq = 880, dur = 0.08) {
    if (!state.soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function gradeFromScore(score) {
    if (score >= 80) return { letter: "A", color: "text-emerald-500", label: "Sangat Memuaskan — Siap UAS!" };
    if (score >= 75) return { letter: "AB", color: "text-teal-500", label: "Mantap — Tinggal Poles Detail!" };
    if (score >= 70) return { letter: "B", color: "text-sky-500", label: "Bagus — Review Bab Terlemah" };
    if (score >= 60) return { letter: "BC", color: "text-amber-500", label: "Cukup — Perlu Latihan Lagi" };
    if (score >= 50) return { letter: "C", color: "text-orange-500", label: "Perlu Penguatan Konsep" };
    return { letter: "D/E", color: "text-rose-500", label: "Wajib Baca Ringkasan & Ulangi!" };
  }

  function formatDuration(ms) {
    const totalSec = Math.max(0, Math.round(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}m ${String(s).padStart(2, "0")}d`;
  }

  function typeLabel(t) {
    if (t === "pg") return "Pilihan Ganda";
    if (t === "match") return "Menjodohkan";
    return "Isian Singkat";
  }

  function typeBadgeClass(t) {
    if (t === "pg") return "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300";
    if (t === "match") return "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300";
    return "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300";
  }

  // --- Timer Management (45 seconds / question in UAS Simulation Mode) ---
  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startQuestionTimer() {
    clearTimer();
    if (!state.timerEnabled) return;
    const q = state.questions[state.currentIndex];
    if (!q || state.answers[q.id]?.submitted) return;

    state.timeLeft = state.secondsPerQuestion;
    updateTimerUI();

    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      updateTimerUI();
      if (state.timeLeft <= 5 && state.timeLeft > 0) playBeep(740, 0.07);
      if (state.timeLeft <= 0) {
        clearTimer();
        playBeep(420, 0.22);
        handleTimeout(q);
      }
    }, 1000);
  }

  function updateTimerUI() {
    const badge = $("timer-badge");
    const bar = $("timer-bar");
    if (!badge || !bar) return;
    const pct = Math.max(0, (state.timeLeft / state.secondsPerQuestion) * 100);
    badge.textContent = `⏱️ 00:${String(Math.max(0, state.timeLeft)).padStart(2, "0")}`;
    bar.style.width = `${pct}%`;

    badge.classList.remove("bg-emerald-500/15", "text-emerald-600", "dark:text-emerald-400",
      "bg-amber-500/15", "text-amber-600", "dark:text-amber-400",
      "bg-rose-500/20", "text-rose-600", "dark:text-rose-400", "urgent-pulse");
    bar.classList.remove("bg-emerald-500", "bg-amber-500", "bg-rose-500");

    if (state.timeLeft > 20) {
      badge.classList.add("bg-emerald-500/15", "text-emerald-600", "dark:text-emerald-400");
      bar.classList.add("bg-emerald-500");
    } else if (state.timeLeft > 10) {
      badge.classList.add("bg-amber-500/15", "text-amber-600", "dark:text-amber-400");
      bar.classList.add("bg-amber-500");
    } else {
      badge.classList.add("bg-rose-500/20", "text-rose-600", "dark:text-rose-400", "urgent-pulse");
      bar.classList.add("bg-rose-500");
    }
  }

  function handleTimeout(q) {
    if (state.answers[q.id]?.submitted) return;
    // Submit whatever the user currently entered, or mark timedOut
    const draft = state.answers[q.id]?.draftVal;
    if (q.type === "pg" && typeof draft === "number") {
      submitCurrent(true);
    } else if (q.type === "short" && typeof draft === "string" && draft.trim().length > 0) {
      submitCurrent(true);
    } else if (q.type === "match" && Array.isArray(draft) && draft.some(v => v)) {
      submitCurrent(true);
    } else {
      state.answers[q.id] = {
        submitted: true,
        correct: false,
        partialScore: 0,
        userVal: null,
        timedOut: true
      };
      if (state.mode === "uas" && !state.instantFeedbackInUas) {
        if (state.currentIndex < state.questions.length - 1) {
          state.currentIndex += 1;
          render();
          startQuestionTimer();
        } else {
          finishSession();
        }
      } else {
        render();
      }
    }
  }

  // --- Session Launchers ---
  function prepareSession(questions, mode, timerEnabled) {
    clearTimer();
    state.view = "quiz";
    state.mode = mode;
    state.timerEnabled = timerEnabled;
    state.questions = questions;
    state.currentIndex = 0;
    state.answers = {};
    state.matchShuffles = {};
    state.sessionStartTime = Date.now();
    state.sessionEndTime = null;
    state.reviewFilter = "all";

    questions.forEach((q) => {
      if (q.type === "match") {
        state.matchShuffles[q.id] = shuffle(q.pairs.map((p) => p.right));
      }
    });

    render();
    if (timerEnabled) startQuestionTimer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startUasSimulation() {
    let qs = [...ALL_QUESTIONS];
    if (state.shuffleQuestions) qs = shuffle(qs);
    if (state.uasQuestionLimit < qs.length) {
      // Proportional slice keeping PG, Match, Short balanced
      const ratio = state.uasQuestionLimit / 75;
      const nPg = Math.round(45 * ratio);
      const nMj = Math.round(15 * ratio);
      const nIs = state.uasQuestionLimit - nPg - nMj;
      qs = [
        ...shuffle(window.QUESTIONS_PG).slice(0, nPg),
        ...shuffle(window.QUESTIONS_MATCH).slice(0, nMj),
        ...shuffle(window.QUESTIONS_SHORT).slice(0, nIs)
      ];
      if (state.shuffleQuestions) qs = shuffle(qs);
    }
    prepareSession(qs, "uas", true);
  }

  function startPracticeMode(customList = null) {
    let qs = customList ? [...customList] : ALL_QUESTIONS.filter((q) => {
      const okChap = state.filterChapter === "Semua Bab" || q.chapter === state.filterChapter;
      const okType = state.filterType === "all" || q.type === state.filterType;
      return okChap && okType;
    });
    if (qs.length === 0) {
      alert("Tidak ada soal yang cocok dengan filter tersebut.");
      return;
    }
    if (state.shuffleQuestions) qs = shuffle(qs);
    prepareSession(qs, "practice", false);
  }

  function startWrongReview() {
    const wrongIds = getWrongIds();
    const list = ALL_QUESTIONS.filter((q) => wrongIds.includes(q.id));
    if (list.length === 0) {
      alert("Belum ada riwayat soal yang salah. Keren!");
      return;
    }
    startPracticeMode(list);
  }

  function startBookmarkedReview() {
    const bm = getBookmarks();
    const list = ALL_QUESTIONS.filter((q) => bm.includes(q.id));
    if (list.length === 0) {
      alert("Belum ada soal yang ditandai (bookmark).");
      return;
    }
    startPracticeMode(list);
  }

  // --- Answering & Grading ---
  function selectPg(idx) {
    const q = state.questions[state.currentIndex];
    if (state.answers[q.id]?.submitted) return;
    state.answers[q.id] = { ...(state.answers[q.id] || {}), draftVal: idx };
    render();
  }

  function updateMatch(pairIdx, val) {
    const q = state.questions[state.currentIndex];
    if (state.answers[q.id]?.submitted) return;
    const prev = state.answers[q.id]?.draftVal || new Array(q.pairs.length).fill("");
    prev[pairIdx] = val;
    state.answers[q.id] = { ...(state.answers[q.id] || {}), draftVal: prev };
    // Don't full re-render on dropdown change (keeps focus smooth), just enable button
    const btn = $("btn-submit-q");
    if (btn) btn.disabled = false;
  }

  function updateShort(val) {
    const q = state.questions[state.currentIndex];
    if (state.answers[q.id]?.submitted) return;
    state.answers[q.id] = { ...(state.answers[q.id] || {}), draftVal: val };
  }

  function submitCurrent(fromTimeout = false) {
    const q = state.questions[state.currentIndex];
    if (!q || state.answers[q.id]?.submitted) return;
    const draft = state.answers[q.id]?.draftVal;

    if (!fromTimeout) {
      if (q.type === "pg" && typeof draft !== "number") {
        alert("Pilih salah satu jawaban A, B, C, atau D terlebih dahulu.");
        return;
      }
      if (q.type === "match" && (!Array.isArray(draft) || draft.some((v) => !v))) {
        alert("Lengkapi seluruh 4 pasangan menjodohkan terlebih dahulu.");
        return;
      }
      if (q.type === "short" && (!draft || !String(draft).trim())) {
        alert("Ketik jawaban singkat Anda terlebih dahulu.");
        return;
      }
    }

    clearTimer();
    let isCorrect = false;
    let partialScore = 0;

    if (q.type === "pg") {
      isCorrect = draft === q.answer;
      partialScore = isCorrect ? 1 : 0;
    } else if (q.type === "match") {
      const arr = Array.isArray(draft) ? draft : new Array(q.pairs.length).fill("");
      let matched = 0;
      q.pairs.forEach((p, i) => {
        if (arr[i] === p.right) matched += 1;
      });
      partialScore = matched / q.pairs.length;
      isCorrect = matched === q.pairs.length;
    } else if (q.type === "short") {
      const norm = normalizeText(draft);
      isCorrect = q.acceptedAnswers.some((acc) => normalizeText(acc) === norm);
      partialScore = isCorrect ? 1 : 0;
    }

    state.answers[q.id] = {
      submitted: true,
      correct: isCorrect,
      partialScore,
      userVal: draft,
      timedOut: fromTimeout
    };

    // Persist wrong tracker
    const wrong = new Set(getWrongIds());
    if (isCorrect) wrong.delete(q.id);
    else wrong.add(q.id);
    saveWrongIds([...wrong]);

    // In strict UAS Simulation mode (instantFeedbackInUas = false), immediately advance to next question!
    if (state.mode === "uas" && !state.instantFeedbackInUas) {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        render();
        startQuestionTimer();
      } else {
        finishSession();
      }
      return;
    }

    render();
  }

  function overrideShortCorrect() {
    const q = state.questions[state.currentIndex];
    if (!q || q.type !== "short" || !state.answers[q.id]?.submitted) return;
    state.answers[q.id].correct = true;
    state.answers[q.id].partialScore = 1;
    const wrong = new Set(getWrongIds());
    wrong.delete(q.id);
    saveWrongIds([...wrong]);
    render();
  }

  function goToQuestion(idx) {
    if (idx < 0 || idx >= state.questions.length) return;
    if (state.mode === "uas" && !state.instantFeedbackInUas) {
      // In strict timed UAS, disallow jumping back to unsubmitted skipped or jumping around while timer active
      const curQ = state.questions[state.currentIndex];
      if (!state.answers[curQ.id]?.submitted && idx !== state.currentIndex) {
        if (!confirm("Soal saat ini belum dijawab. Lompat ke soal lain akan menganggap soal ini belum terisi. Lanjutkan?")) return;
      }
    }
    clearTimer();
    state.currentIndex = idx;
    state.navOpenMobile = false;
    render();
    if (state.timerEnabled && !state.answers[state.questions[idx].id]?.submitted) {
      startQuestionTimer();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function nextQuestion() {
    if (state.currentIndex < state.questions.length - 1) {
      goToQuestion(state.currentIndex + 1);
    } else {
      finishSession();
    }
  }

  function prevQuestion() {
    if (state.currentIndex > 0) goToQuestion(state.currentIndex - 1);
  }

  function finishSession() {
    clearTimer();
    state.sessionEndTime = Date.now();
    // Auto-mark unanswered questions as unanswered/wrong
    state.questions.forEach((q) => {
      if (!state.answers[q.id]?.submitted) {
        state.answers[q.id] = { submitted: true, correct: false, partialScore: 0, userVal: null, timedOut: false };
      }
    });

    const stats = computeStats();
    pushHistory({
      date: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" }),
      mode: state.mode === "uas" ? "Simulasi UAS (45d/soal)" : "Latihan Tanpa Waktu",
      total: stats.total,
      correctCount: stats.correctFull,
      score: stats.score100,
      grade: gradeFromScore(stats.score100).letter,
      duration: formatDuration(state.sessionEndTime - state.sessionStartTime)
    });

    state.view = "result";
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function computeStats() {
    let earned = 0;
    let correctFull = 0;
    let wrongCount = 0;
    let timedOutCount = 0;
    const byChapter = {};
    const byType = { pg: { earned: 0, total: 0 }, match: { earned: 0, total: 0 }, short: { earned: 0, total: 0 } };

    state.questions.forEach((q) => {
      const a = state.answers[q.id] || { partialScore: 0, correct: false, timedOut: false };
      earned += (a.partialScore || 0);
      if (a.correct) correctFull += 1;
      else wrongCount += 1;
      if (a.timedOut) timedOutCount += 1;

      if (!byChapter[q.chapter]) byChapter[q.chapter] = { earned: 0, total: 0, title: q.chapterTitle };
      byChapter[q.chapter].total += 1;
      byChapter[q.chapter].earned += (a.partialScore || 0);

      byType[q.type].total += 1;
      byType[q.type].earned += (a.partialScore || 0);
    });

    const total = state.questions.length || 1;
    const score100 = Math.round((earned / total) * 100);
    return { earned, total, score100, correctFull, wrongCount, timedOutCount, byChapter, byType };
  }

  function toggleBookmark(qId) {
    const bm = new Set(getBookmarks());
    if (bm.has(qId)) bm.delete(qId);
    else bm.add(qId);
    saveBookmarks([...bm]);
    render();
  }

  // --- Views Rendering ---
  function render() {
    const root = $("app-root");
    if (state.view === "home") root.innerHTML = renderHome();
    else if (state.view === "quiz") root.innerHTML = renderQuiz();
    else if (state.view === "result") root.innerHTML = renderResult();
  }

  function renderHome() {
    const wrongCount = getWrongIds().length;
    const bmCount = getBookmarks().length;
    const filteredCount = ALL_QUESTIONS.filter((q) => {
      const okChap = state.filterChapter === "Semua Bab" || q.chapter === state.filterChapter;
      const okType = state.filterType === "all" || q.type === state.filterType;
      return okChap && okType;
    }).length;

    return `
      <div class="space-y-8 fade-in">
        <!-- HERO BANNER -->
        <section class="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-6 sm:p-10 text-white shadow-xl shadow-indigo-500/20">
          <div class="relative z-10 max-w-3xl space-y-4">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-bold tracking-wide">
              <span>🎓 SISTEM INFORMASI · PERSIAPAN UAS</span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Simulasi &amp; Latihan UAS Sistem Informasi — 75 Soal Komprehensif
            </h1>
            <p class="text-sm sm:text-base text-indigo-100 leading-relaxed">
              Disusun langsung dari <strong>Study Guide MIS (84 hal.)</strong> &amp; <strong>Slide Kuliah Sesi UAS (298 hal.)</strong>:
              Bab 9–14 Laudon &amp; Laudon serta Bab 3 Valacich &amp; George. Dilengkapi pembahasan lengkap alasan jawaban benar, analisis <em>semua opsi salah</em>, serta rujukan bab &amp; halaman materi.
            </p>
            <div class="flex flex-wrap gap-2 pt-1 text-xs font-semibold">
              <span class="px-3 py-1.5 rounded-xl bg-white/15">📝 45 Pilihan Ganda</span>
              <span class="px-3 py-1.5 rounded-xl bg-white/15">🔗 15 Menjodohkan (60 Pasangan)</span>
              <span class="px-3 py-1.5 rounded-xl bg-white/15">✍️ 15 Isian Singkat &amp; Hitungan</span>
              <span class="px-3 py-1.5 rounded-xl bg-white/15">⏱️ Mode 45 Detik/Soal &amp; Tanpa Waktu</span>
            </div>
          </div>
          <div class="absolute -right-12 -bottom-12 w-64 h-64 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
        </section>

        <!-- TWO PRIMARY MODE CARDS -->
        <section class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- CARD 1: SIMULASI UAS (45 DETIK / SOAL) -->
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-3">
                <div class="w-12 h-12 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center text-2xl">⏱️</div>
                <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300">45 Detik / Soal</span>
              </div>
              <div>
                <h2 class="text-xl font-extrabold">Mode Simulasi UAS</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Latih kecepatan dan ketepatan seperti ujian sungguhan. Setiap soal diberi batas waktu <strong>45 detik</strong> dengan indikator visual &amp; suara, dilanjutkan analisis nilai per bab di akhir sesi.
                </p>
              </div>

              <div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
                <div class="flex items-center justify-between gap-2">
                  <label class="font-semibold text-slate-700 dark:text-slate-300">Jumlah Soal Simulasi:</label>
                  <select onchange="App.setUasLimit(this.value)" class="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold text-xs">
                    <option value="75" ${state.uasQuestionLimit === 75 ? "selected" : ""}>75 Soal Penuh (45 PG + 15 MJ + 15 IS)</option>
                    <option value="50" ${state.uasQuestionLimit === 50 ? "selected" : ""}>50 Soal Proporsional</option>
                    <option value="25" ${state.uasQuestionLimit === 25 ? "selected" : ""}>25 Soal Sprint Cepat</option>
                  </select>
                </div>

                <label class="flex items-center gap-2.5 cursor-pointer select-none">
                  <input type="checkbox" ${state.instantFeedbackInUas ? "checked" : ""} onchange="App.setInstantUas(this.checked)" class="w-4 h-4 rounded accent-indigo-600" />
                  <span class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Tampilkan pembahasan langsung setelah jawab tiap soal</span>
                </label>

                <label class="flex items-center gap-2.5 cursor-pointer select-none">
                  <input type="checkbox" ${state.shuffleQuestions ? "checked" : ""} onchange="App.setShuffle(this.checked)" class="w-4 h-4 rounded accent-indigo-600" />
                  <span class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Acak urutan soal</span>
                </label>

                <label class="flex items-center gap-2.5 cursor-pointer select-none">
                  <input type="checkbox" ${state.soundEnabled ? "checked" : ""} onchange="App.setSound(this.checked)" class="w-4 h-4 rounded accent-indigo-600" />
                  <span class="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Bunyi peringatan 5 detik terakhir</span>
                </label>
              </div>
            </div>

            <button onclick="App.startUas()" class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-600 hover:from-rose-500 hover:to-orange-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-rose-500/20 transition active:scale-[0.99]">
              🚀 Mulai Simulasi UAS (${state.uasQuestionLimit} Soal · 45 Detik/Soal)
            </button>
          </div>

          <!-- CARD 2: LATIHAN SANTAI (TANPA WAKTU) -->
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col justify-between space-y-5">
            <div class="space-y-4">
              <div class="flex items-start justify-between gap-3">
                <div class="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-2xl">📚</div>
                <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">Tanpa Batas Waktu</span>
              </div>
              <div>
                <h2 class="text-xl font-extrabold">Mode Latihan Belajar (Bebas Waktu)</h2>
                <p class="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Belajar mendalam tanpa tekanan timer. Langsung lihat <strong>kenapa jawaban benar, kenapa semua opsi lain salah, dan rujukan bab + halaman</strong> tepat setelah menjawab setiap soal.
                </p>
              </div>

              <div class="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
                <div>
                  <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Filter Bab Materi:</label>
                  <div class="flex flex-wrap gap-1.5">
                    ${CHAPTERS.map((c) => `
                      <button onclick="App.setFilterChapter('${c}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                        state.filterChapter === c
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-indigo-400"
                      }">${c}</button>
                    `).join("")}
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">Filter Tipe Soal:</label>
                  <div class="flex flex-wrap gap-1.5">
                    ${TYPES.map((t) => `
                      <button onclick="App.setFilterType('${t.key}')" class="px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                        state.filterType === t.key
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-emerald-400"
                      }">${t.label}</button>
                    `).join("")}
                  </div>
                </div>
              </div>
            </div>

            <button onclick="App.startPractice()" class="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-emerald-500/20 transition active:scale-[0.99]">
              ✨ Mulai Latihan Tanpa Waktu (${filteredCount} Soal Terpilih)
            </button>
          </div>
        </section>

        <!-- SMART REVIEW SHORTCUTS & CHAPTER MAP -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button onclick="App.startWrongReview()" class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400 text-left flex items-center gap-4 transition">
            <div class="w-11 h-11 rounded-xl bg-rose-500/15 text-rose-500 flex items-center justify-center text-xl">🎯</div>
            <div>
              <div class="font-bold text-sm">Ulangi Soal yang Salah</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">${wrongCount} soal tersimpan perlu dikuasai</div>
            </div>
          </button>

          <button onclick="App.startBookmarkedReview()" class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-violet-400 text-left flex items-center gap-4 transition">
            <div class="w-11 h-11 rounded-xl bg-violet-500/15 text-violet-500 flex items-center justify-center text-xl">🔖</div>
            <div>
              <div class="font-bold text-sm">Latihan Soal Ditandai</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">${bmCount} soal di-bookmark</div>
            </div>
          </button>

          <button onclick="App.openNotesModal()" class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-400 text-left flex items-center gap-4 transition">
            <div class="w-11 h-11 rounded-xl bg-indigo-500/15 text-indigo-500 flex items-center justify-center text-xl">📖</div>
            <div>
              <div class="font-bold text-sm">Ringkasan &amp; Rumus Wajib</div>
              <div class="text-xs text-slate-500 dark:text-slate-400">PERT, Slack, Break-Even, Scoring, Bab 9–14</div>
            </div>
          </button>
        </section>

        <!-- CHAPTER BREAKDOWN TABLE -->
        <section class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
          <h3 class="font-extrabold text-base mb-4">📚 Cakupan Materi Bank 75 Soal</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            ${window.STUDY_NOTES.map((n) => {
              const cnt = ALL_QUESTIONS.filter((q) => q.chapter === n.chapter).length;
              return `
                <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 flex flex-col justify-between gap-2">
                  <div>
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">${n.chapter}</span>
                      <span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700">${cnt} Soal</span>
                    </div>
                    <div class="font-bold text-sm mt-1">${n.title}</div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">${n.pages}</div>
                  </div>
                  <button onclick="App.openNotesModal('${n.chapter}')" class="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline self-start mt-1">
                    Baca ringkasan →
                  </button>
                </div>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderQuiz() {
    const q = state.questions[state.currentIndex];
    const ans = state.answers[q.id] || {};
    const isSubmitted = !!ans.submitted;
    const isBookmarked = getBookmarks().includes(q.id);
    const answeredTotal = state.questions.filter((x) => state.answers[x.id]?.submitted).length;
    const progressPct = Math.round(((state.currentIndex + 1) / state.questions.length) * 100);

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 fade-in">
        <!-- MAIN QUESTION AREA -->
        <div class="lg:col-span-8 xl:col-span-9 space-y-4">
          <!-- TOP SESSION BAR -->
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold ${state.mode === "uas" ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"}">
                  ${state.mode === "uas" ? "⏱️ SIMULASI UAS" : "📚 LATIHAN SANTAI"}
                </span>
                <span class="text-sm font-extrabold">Soal ${state.currentIndex + 1} / ${state.questions.length}</span>
                <span class="text-xs text-slate-500 dark:text-slate-400">(${answeredTotal} terjawab)</span>
              </div>

              <div class="flex items-center gap-2">
                ${state.timerEnabled ? `
                  <div id="timer-badge" class="px-3 py-1 rounded-xl font-mono font-extrabold text-sm bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                    ⏱️ 00:${String(state.timeLeft).padStart(2, "0")}
                  </div>
                ` : `<span class="px-3 py-1 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-500">∞ Bebas Waktu</span>`}

                <button onclick="App.toggleBookmark('${q.id}')" title="Tandai soal ini" class="px-2.5 py-1 rounded-xl border text-xs font-bold transition ${
                  isBookmarked
                    ? "bg-violet-600 text-white border-violet-600"
                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                }">
                  ${isBookmarked ? "🔖 Ditandai" : "🔖 Tandai"}
                </button>

                <button onclick="App.confirmFinish()" class="px-3 py-1 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-extrabold hover:opacity-90 transition">
                  Selesai
                </button>
              </div>
            </div>

            <!-- Timer Bar (when enabled) or Session Progress Bar -->
            ${state.timerEnabled ? `
              <div class="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div id="timer-bar" class="h-full bg-emerald-500 transition-all duration-1000 ease-linear" style="width:${Math.max(0, (state.timeLeft / state.secondsPerQuestion) * 100)}%"></div>
              </div>
            ` : `
              <div class="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div class="h-full bg-indigo-500 transition-all duration-300" style="width:${progressPct}%"></div>
              </div>
            `}
          </div>

          <!-- QUESTION CARD -->
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-7 shadow-sm space-y-5">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2.5 py-1 rounded-lg text-xs font-bold ${typeBadgeClass(q.type)}">${typeLabel(q.type)}</span>
              <span class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">${q.chapter} · ${q.chapterTitle}</span>
              <span class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-500">${q.difficulty}</span>
              <span class="ml-auto text-xs font-mono text-slate-400">${q.id}</span>
            </div>

            <h2 class="text-base sm:text-lg font-bold leading-relaxed">${esc(q.question)}</h2>

            <!-- QUESTION BODY BY TYPE -->
            ${q.type === "pg" ? renderPgBody(q, ans) : ""}
            ${q.type === "match" ? renderMatchBody(q, ans) : ""}
            ${q.type === "short" ? renderShortBody(q, ans) : ""}

            <!-- ACTION BUTTONS -->
            <div class="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800">
              <button onclick="App.prevQuestion()" ${state.currentIndex === 0 ? "disabled" : ""} class="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold disabled:opacity-40 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
                ← Sebelumnya
              </button>

              <div class="flex items-center gap-2.5">
                ${!isSubmitted ? `
                  <button id="btn-submit-q" onclick="App.submitCurrent()" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-extrabold shadow-md shadow-indigo-500/20 transition">
                    ${state.mode === "uas" && !state.instantFeedbackInUas ? "Simpan & Lanjut →" : "✔ Cek Jawaban & Pembahasan"}
                  </button>
                ` : `
                  <button onclick="App.nextQuestion()" class="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-extrabold shadow-md shadow-indigo-500/20 transition">
                    ${state.currentIndex < state.questions.length - 1 ? "Soal Berikutnya →" : "🏁 Lihat Hasil & Analisis"}
                  </button>
                `}
              </div>
            </div>
          </div>

          <!-- INSTANT EXPLANATION CARD -->
          ${isSubmitted && (state.mode === "practice" || state.instantFeedbackInUas) ? renderExplanationCard(q, ans) : ""}
        </div>

        <!-- RIGHT SIDEBAR: QUESTION NAVIGATOR -->
        <aside class="lg:col-span-4 xl:col-span-3 space-y-4">
          <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sticky top-20 space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="font-extrabold text-sm">Navigasi Soal (${state.questions.length})</h3>
              <span class="text-xs font-semibold text-slate-500">${answeredTotal}/${state.questions.length}</span>
            </div>

            <div class="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-5 gap-1.5 max-h-[52vh] overflow-y-auto pr-1">
              ${state.questions.map((item, idx) => {
                const a = state.answers[item.id];
                const bm = getBookmarks().includes(item.id);
                let cls = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-transparent";
                if (a?.submitted) {
                  if (state.mode === "uas" && !state.instantFeedbackInUas) {
                    cls = a.timedOut
                      ? "bg-amber-500/20 text-amber-600 dark:text-amber-300 border-amber-500/40"
                      : "bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border-indigo-500/40";
                  } else {
                    cls = a.correct
                      ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/50"
                      : "bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/50";
                  }
                }
                const activeRing = idx === state.currentIndex ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900 font-extrabold" : "";
                return `
                  <button onclick="App.goToQuestion(${idx})" class="relative h-9 rounded-lg border text-xs font-bold transition ${cls} ${activeRing}">
                    ${idx + 1}
                    ${bm ? `<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-violet-500"></span>` : ""}
                  </button>
                `;
              }).join("")}
            </div>

            <div class="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span>🟢 Benar</span>
              <span>🔴 Salah</span>
              <span>🟣 Ditandai</span>
              <span>⏱️ Shortcut PG: 1–4 / Enter</span>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  function renderPgBody(q, ans) {
    const letters = ["A", "B", "C", "D"];
    const selected = ans.submitted ? ans.userVal : ans.draftVal;
    const showKey = ans.submitted && (state.mode === "practice" || state.instantFeedbackInUas);

    return `
      <div class="space-y-2.5">
        ${q.options.map((opt, idx) => {
          let style = "border-slate-200 dark:border-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-800/40";
          let badge = "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200";
          if (!showKey && selected === idx) {
            style = "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/15 ring-1 ring-indigo-500";
            badge = "bg-indigo-600 border-indigo-600 text-white";
          }
          if (showKey) {
            if (idx === q.answer) {
              style = "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 ring-1 ring-emerald-500";
              badge = "bg-emerald-600 border-emerald-600 text-white";
            } else if (selected === idx && idx !== q.answer) {
              style = "border-rose-500 bg-rose-50 dark:bg-rose-500/15 ring-1 ring-rose-500";
              badge = "bg-rose-600 border-rose-600 text-white";
            } else {
              style = "border-slate-200 dark:border-slate-800 opacity-75";
            }
          }
          return `
            <button onclick="App.selectPg(${idx})" ${ans.submitted ? "disabled" : ""} class="w-full text-left p-3.5 sm:p-4 rounded-xl border transition flex items-start gap-3 ${style}">
              <span class="w-7 h-7 shrink-0 rounded-lg border font-extrabold text-xs flex items-center justify-center ${badge}">
                ${letters[idx]}
              </span>
              <span class="text-sm sm:text-[15px] leading-snug pt-0.5">${esc(opt)}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderMatchBody(q, ans) {
    const rightOptions = state.matchShuffles[q.id] || q.pairs.map((p) => p.right);
    const vals = (ans.submitted ? ans.userVal : ans.draftVal) || new Array(q.pairs.length).fill("");
    const showKey = ans.submitted && (state.mode === "practice" || state.instantFeedbackInUas);

    return `
      <div class="space-y-3">
        <div class="text-xs text-slate-500 dark:text-slate-400">Pilih pasangan definisi/deskripsi yang paling tepat untuk masing-masing konsep di sebelah kiri:</div>
        ${q.pairs.map((p, idx) => {
          const userPick = vals[idx] || "";
          const rowOk = showKey && userPick === p.right;
          const rowBad = showKey && userPick !== p.right;
          const borderCls = rowOk
            ? "border-emerald-500 bg-emerald-50/70 dark:bg-emerald-500/10"
            : rowBad
              ? "border-rose-500 bg-rose-50/70 dark:bg-rose-500/10"
              : "border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/40";
          return `
            <div class="p-3.5 rounded-xl border ${borderCls} space-y-2">
              <div class="flex items-center justify-between gap-2">
                <div class="font-bold text-sm text-indigo-700 dark:text-indigo-300">${idx + 1}. ${esc(p.left)}</div>
                ${showKey ? `<span class="text-xs font-extrabold ${rowOk ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}">${rowOk ? "✔ Cocok" : "✕ Keliru"}</span>` : ""}
              </div>
              <select ${ans.submitted ? "disabled" : ""} onchange="App.updateMatch(${idx}, this.value)"
                class="w-full px-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-xs sm:text-sm leading-snug">
                <option value="">-- Pilih pasangan yang tepat --</option>
                ${rightOptions.map((ro) => `<option value="${esc(ro)}" ${userPick === ro ? "selected" : ""}>${esc(ro)}</option>`).join("")}
              </select>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  function renderShortBody(q, ans) {
    const val = (ans.submitted ? ans.userVal : ans.draftVal) || "";
    const showKey = ans.submitted && (state.mode === "practice" || state.instantFeedbackInUas);
    const cls = showKey
      ? (ans.correct ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10" : "border-rose-500 bg-rose-50 dark:bg-rose-500/10")
      : "border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20";

    return `
      <div class="space-y-3">
        <input id="short-input" type="text" value="${esc(val)}" ${ans.submitted ? "disabled" : ""}
          oninput="App.updateShort(this.value)"
          onkeydown="if(event.key==='Enter'){ event.preventDefault(); App.submitCurrent(); }"
          placeholder="${esc(q.placeholder || 'Ketik jawaban singkat Anda di sini...')}"
          class="w-full px-4 py-3.5 rounded-xl border text-sm sm:text-base font-semibold outline-none transition ${cls}" />
        <div class="text-xs text-slate-500 dark:text-slate-400">
          Tips: Huruf besar/kecil dan tanda baca tidak berpengaruh. Tekan <kbd class="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono">Enter</kbd> untuk cek jawaban.
        </div>
      </div>
    `;
  }

  function renderExplanationCard(q, ans) {
    const letters = ["A", "B", "C", "D"];
    const statusHeader = ans.timedOut && !ans.correct
      ? { bg: "bg-amber-500/15 border-amber-500/40", title: "⏱️ Waktu Habis (45 Detik)", color: "text-amber-700 dark:text-amber-300" }
      : ans.correct
        ? { bg: "bg-emerald-500/15 border-emerald-500/40", title: "✅ Jawaban Anda BENAR!", color: "text-emerald-700 dark:text-emerald-300" }
        : { bg: "bg-rose-500/15 border-rose-500/40", title: q.type === "match" && ans.partialScore > 0 ? `⚠️ Sebagian Benar (${Math.round(ans.partialScore * 4)}/4 Pasangan)` : "❌ Jawaban Belum Tepat", color: "text-rose-700 dark:text-rose-300" };

    let detailsHtml = "";
    if (q.type === "pg") {
      detailsHtml = `
        <div class="space-y-2.5">
          <div class="text-sm leading-relaxed">
            <span class="font-extrabold text-emerald-700 dark:text-emerald-400">Kunci Jawaban (${letters[q.answer]}):</span>
            ${esc(q.explanation)}
          </div>
          <div class="pt-2 space-y-1.5">
            <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Analisis Semua Pilihan (Kenapa Benar &amp; Kenapa Lainnya Salah):</div>
            ${q.optionReasons.map((reason, i) => `
              <div class="p-2.5 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                i === q.answer
                  ? "bg-emerald-50/80 dark:bg-emerald-500/10 border-emerald-300 dark:border-emerald-500/40"
                  : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700/70"
              }">
                <span class="font-extrabold ${i === q.answer ? "text-emerald-700 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}">Opsi ${letters[i]}:</span>
                ${esc(reason)}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else if (q.type === "match") {
      detailsHtml = `
        <div class="space-y-2">
          <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">Kunci Pasangan &amp; Penjelasan Lengkap:</div>
          ${q.pairs.map((p, i) => `
            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/70 text-xs sm:text-sm space-y-1">
              <div><strong class="text-indigo-600 dark:text-indigo-400">${i + 1}. ${esc(p.left)}</strong> → <strong class="text-emerald-700 dark:text-emerald-400">${esc(p.right)}</strong></div>
              <div class="text-slate-600 dark:text-slate-400 text-xs">💡 ${esc(p.note)}</div>
            </div>
          `).join("")}
        </div>
      `;
    } else if (q.type === "short") {
      detailsHtml = `
        <div class="space-y-2.5 text-sm">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs">
              Kunci Jawaban: ${esc(q.canonicalAnswer)}
            </span>
            ${!ans.correct && state.mode === "practice" ? `
              <button onclick="App.overrideShortCorrect()" class="px-2.5 py-1 rounded-lg border border-emerald-500/50 text-emerald-600 dark:text-emerald-400 text-xs font-bold hover:bg-emerald-500/10 transition">
                ✔ Jawaban saya setara (Tandai Benar)
              </button>
            ` : ""}
          </div>
          <p class="leading-relaxed text-slate-700 dark:text-slate-300">${esc(q.explanation)}</p>
        </div>
      `;
    }

    return `
      <div class="rounded-2xl border p-5 space-y-4 fade-in bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm">
        <div class="px-4 py-2.5 rounded-xl border ${statusHeader.bg} font-extrabold text-sm ${statusHeader.color}">
          ${statusHeader.title}
        </div>

        ${detailsHtml}

        <!-- CHAPTER REFERENCE BOX -->
        <div class="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs sm:text-sm">
            <div class="font-extrabold text-indigo-700 dark:text-indigo-300">📚 Rujukan Materi untuk Dibaca Kembali:</div>
            <div class="text-slate-700 dark:text-slate-300 mt-0.5">${esc(q.reference)}</div>
          </div>
          <button onclick="App.openNotesModal('${q.chapter}')" class="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition shrink-0">
            📖 Buka Ringkasan ${esc(q.chapter)}
          </button>
        </div>
      </div>
    `;
  }

  function renderResult() {
    const stats = computeStats();
    const g = gradeFromScore(stats.score100);
    const dur = formatDuration((state.sessionEndTime || Date.now()) - (state.sessionStartTime || Date.now()));
    const wrongList = state.questions.filter((q) => !state.answers[q.id]?.correct);

    const reviewQuestions = state.questions.filter((q) => {
      const a = state.answers[q.id];
      if (state.reviewFilter === "wrong") return !a?.correct;
      if (state.reviewFilter === "correct") return !!a?.correct;
      if (state.reviewFilter === "bookmarked") return getBookmarks().includes(q.id);
      return true;
    });

    return `
      <div class="space-y-6 fade-in">
        <!-- SCORE HERO -->
        <section class="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div class="flex flex-col md:flex-row items-center justify-between gap-6">
            <div class="flex items-center gap-5">
              <div class="w-24 h-24 rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex flex-col items-center justify-center shadow-lg">
                <div class="text-3xl font-extrabold leading-none">${stats.score100}</div>
                <div class="text-[11px] font-bold opacity-80 mt-1">SKOR / 100</div>
              </div>
              <div>
                <div class="text-xs font-bold uppercase tracking-wider text-slate-500">${state.mode === "uas" ? "HASIL SIMULASI UAS (45 DETIK/SOAL)" : "HASIL LATIHAN BELAJAR"}</div>
                <div class="text-2xl sm:text-3xl font-extrabold mt-0.5">Grade <span class="${g.color}">${g.letter}</span></div>
                <div class="text-sm text-slate-600 dark:text-slate-400 mt-0.5">${g.label}</div>
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full md:w-auto">
              <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
                <div class="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">${stats.correctFull}</div>
                <div class="text-[11px] font-semibold text-slate-500">Benar Penuh</div>
              </div>
              <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center">
                <div class="text-xl font-extrabold text-rose-600 dark:text-rose-400">${stats.wrongCount}</div>
                <div class="text-[11px] font-semibold text-slate-500">Perlu Review</div>
              </div>
              <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
                <div class="text-xl font-extrabold text-amber-600 dark:text-amber-400">${stats.timedOutCount}</div>
                <div class="text-[11px] font-semibold text-slate-500">Waktu Habis</div>
              </div>
              <div class="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-center">
                <div class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">${dur}</div>
                <div class="text-[11px] font-semibold text-slate-500">Total Durasi</div>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
            <button onclick="App.goHome()" class="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-extrabold">
              🏠 Kembali ke Beranda
            </button>
            ${wrongList.length > 0 ? `
              <button onclick="App.retryCurrentWrong()" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold transition">
                🎯 Latih Ulang ${wrongList.length} Soal yang Salah (Tanpa Waktu)
              </button>
            ` : ""}
            <button onclick="App.startUas()" class="px-4 py-2.5 rounded-xl border border-indigo-500 text-indigo-600 dark:text-indigo-400 text-sm font-extrabold hover:bg-indigo-500/10 transition">
              🔄 Ulangi Simulasi UAS
            </button>
          </div>
        </section>

        <!-- ANALYTICS: PER CHAPTER & PER TYPE -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 class="font-extrabold text-base">📈 Penguasaan Per Bab (Prioritas Belajar Ulang)</h3>
            ${Object.entries(stats.byChapter).map(([chap, info]) => {
              const pct = Math.round((info.earned / info.total) * 100);
              const barCol = pct >= 80 ? "bg-emerald-500" : pct >= 60 ? "bg-amber-500" : "bg-rose-500";
              return `
                <div class="space-y-1">
                  <div class="flex items-center justify-between text-xs sm:text-sm">
                    <span class="font-bold">${chap} <span class="font-normal text-slate-500">· ${info.title}</span></span>
                    <div class="flex items-center gap-2">
                      <span class="font-extrabold">${pct}%</span>
                      <button onclick="App.openNotesModal('${chap}')" class="text-[11px] font-bold text-indigo-500 hover:underline">Ringkasan</button>
                    </div>
                  </div>
                  <div class="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div class="h-full ${barCol} rounded-full" style="width:${pct}%"></div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h3 class="font-extrabold text-base">🧩 Analisis Per Tipe Soal</h3>
            ${["pg", "match", "short"].filter((t) => stats.byType[t].total > 0).map((t) => {
              const info = stats.byType[t];
              const pct = Math.round((info.earned / info.total) * 100);
              return `
                <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between">
                  <div>
                    <div class="font-bold text-sm">${typeLabel(t)}</div>
                    <div class="text-xs text-slate-500">Skor: ${info.earned.toFixed(1).replace(/\.0$/, "")} / ${info.total}</div>
                  </div>
                  <div class="text-lg font-extrabold ${pct >= 75 ? "text-emerald-500" : pct >= 55 ? "text-amber-500" : "text-rose-500"}">${pct}%</div>
                </div>
              `;
            }).join("")}
          </div>
        </section>

        <!-- FULL REVIEW LIST -->
        <section class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <h3 class="font-extrabold text-lg">🔍 Pembahasan Lengkap Semua Soal &amp; Rujukan Bab</h3>
            <div class="flex flex-wrap gap-1.5">
              ${[
                { k: "all", l: `Semua (${state.questions.length})` },
                { k: "wrong", l: `Salah (${wrongList.length})` },
                { k: "correct", l: `Benar (${stats.correctFull})` },
                { k: "bookmarked", l: "Ditandai" }
              ].map((f) => `
                <button onclick="App.setReviewFilter('${f.k}')" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  state.reviewFilter === f.k
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800"
                }">${f.l}</button>
              `).join("")}
            </div>
          </div>

          <div class="space-y-4">
            ${reviewQuestions.map((q) => {
              const idx = state.questions.indexOf(q);
              const ans = state.answers[q.id] || {};
              const letters = ["A", "B", "C", "D"];
              return `
                <div class="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2 py-0.5 rounded-md text-xs font-extrabold bg-slate-900 dark:bg-white text-white dark:text-slate-900">#${idx + 1}</span>
                    <span class="px-2 py-0.5 rounded-md text-xs font-bold ${typeBadgeClass(q.type)}">${typeLabel(q.type)}</span>
                    <span class="px-2 py-0.5 rounded-md text-xs font-bold bg-slate-100 dark:bg-slate-800">${q.chapter}</span>
                    <span class="ml-auto text-xs font-extrabold ${ans.correct ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}">
                      ${ans.correct ? "✅ Benar" : ans.timedOut ? "⏱️ Waktu Habis" : "❌ Salah"}
                    </span>
                  </div>
                  <div class="font-bold text-sm sm:text-base">${esc(q.question)}</div>
                  ${q.type === "pg" ? `
                    <div class="text-xs text-slate-500">
                      Jawaban Anda: <strong>${typeof ans.userVal === "number" ? `${letters[ans.userVal]}. ${esc(q.options[ans.userVal])}` : "(Tidak dijawab)"}</strong>
                      · Kunci: <strong class="text-emerald-600 dark:text-emerald-400">${letters[q.answer]}. ${esc(q.options[q.answer])}</strong>
                    </div>
                  ` : ""}
                  ${q.type === "short" ? `
                    <div class="text-xs text-slate-500">
                      Jawaban Anda: <strong>${esc(ans.userVal || "(Tidak dijawab)")}</strong>
                      · Kunci: <strong class="text-emerald-600 dark:text-emerald-400">${esc(q.canonicalAnswer)}</strong>
                    </div>
                  ` : ""}
                  ${renderExplanationCard(q, ans)}
                </div>
              `;
            }).join("")}
          </div>
        </section>
      </div>
    `;
  }

  // --- Modals (Study Notes & History) ---
  function openNotesModal(chapter = "Bab 9") {
    const modal = $("notes-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    renderNotesContent(chapter);
  }

  function renderNotesContent(activeChap) {
    const tabs = $("notes-tabs");
    const body = $("notes-body");
    const note = window.STUDY_NOTES.find((n) => n.chapter === activeChap) || window.STUDY_NOTES[0];

    tabs.innerHTML = window.STUDY_NOTES.map((n) => `
      <button onclick="App.renderNotesContent('${n.chapter}')" class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${
        n.chapter === note.chapter
          ? "bg-indigo-600 text-white"
          : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-indigo-400"
      }">${n.chapter}</button>
    `).join("");

    body.innerHTML = `
      <div class="space-y-4">
        <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/30">
          <div class="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">${note.pages}</div>
          <h3 class="text-lg font-extrabold mt-0.5">${note.title}</h3>
          <p class="text-sm text-slate-600 dark:text-slate-300 mt-1">${note.summary}</p>
        </div>
        <ul class="space-y-2.5">
          ${note.bullets.map((b) => {
            const [head, ...rest] = b.split(":");
            return `
              <li class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 text-sm leading-relaxed">
                <strong class="text-indigo-600 dark:text-indigo-400">${esc(head)}:</strong>${esc(rest.join(":"))}
              </li>
            `;
          }).join("")}
        </ul>
      </div>
    `;
  }

  function closeNotesModal() {
    const modal = $("notes-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  function openHistoryModal() {
    const modal = $("history-modal");
    const body = $("history-body");
    const hist = getHistory();
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    if (hist.length === 0) {
      body.innerHTML = `<div class="text-center py-8 text-sm text-slate-500">Belum ada riwayat sesi. Yuk mulai simulasi UAS atau latihan pertamamu!</div>`;
      return;
    }
    body.innerHTML = hist.map((h) => `
      <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-4">
        <div>
          <div class="font-bold text-sm">${esc(h.mode)} · ${h.total} Soal</div>
          <div class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${esc(h.date)} · Durasi ${esc(h.duration)} · Benar ${h.correctCount}/${h.total}</div>
        </div>
        <div class="text-right">
          <div class="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">${h.score}</div>
          <div class="text-xs font-bold text-slate-500">Grade ${esc(h.grade)}</div>
        </div>
      </div>
    `).join("");
  }

  function closeHistoryModal() {
    const modal = $("history-modal");
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }

  // --- Theme & Keyboard Shortcuts ---
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME) || "dark";
    document.documentElement.classList.toggle("dark", saved === "dark");
    $("theme-icon").textContent = saved === "dark" ? "☀️" : "🌙";
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem(STORAGE_THEME, isDark ? "dark" : "light");
    $("theme-icon").textContent = isDark ? "☀️" : "🌙";
  }

  document.addEventListener("keydown", (e) => {
    if (state.view !== "quiz") return;
    if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    const q = state.questions[state.currentIndex];
    if (!q) return;
    const submitted = !!state.answers[q.id]?.submitted;

    if (q.type === "pg" && !submitted) {
      const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
      const k = e.key.toLowerCase();
      if (k in map) {
        selectPg(map[k]);
        return;
      }
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (!submitted) submitCurrent();
      else nextQuestion();
    }
  });

  // Expose public API
  window.App = {
    goHome() { clearTimer(); state.view = "home"; render(); },
    startUas: startUasSimulation,
    startPractice: () => startPracticeMode(),
    startWrongReview,
    startBookmarkedReview,
    retryCurrentWrong() {
      const wrongList = state.questions.filter((q) => !state.answers[q.id]?.correct);
      if (wrongList.length > 0) startPracticeMode(wrongList);
    },
    setUasLimit(v) { state.uasQuestionLimit = Number(v); render(); },
    setInstantUas(v) { state.instantFeedbackInUas = v; },
    setShuffle(v) { state.shuffleQuestions = v; },
    setSound(v) { state.soundEnabled = v; },
    setFilterChapter(c) { state.filterChapter = c; render(); },
    setFilterType(t) { state.filterType = t; render(); },
    setReviewFilter(f) { state.reviewFilter = f; render(); },
    selectPg,
    updateMatch,
    updateShort,
    submitCurrent,
    overrideShortCorrect,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    toggleBookmark,
    confirmFinish() {
      if (confirm("Yakin ingin mengakhiri sesi sekarang dan melihat skor + pembahasan lengkap?")) {
        finishSession();
      }
    },
    openNotesModal,
    renderNotesContent,
    closeNotesModal,
    openHistoryModal,
    closeHistoryModal,
    toggleTheme
  };

  initTheme();
  render();
})();
