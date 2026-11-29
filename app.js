"use strict";

// ===== 語音（Web Speech API，iPad 免費內建） =====
function pickVoice() {
  const voices = speechSynthesis.getVoices();
  return voices.find(v => v.lang && /^en[-_]US$/i.test(v.lang))
      || voices.find(v => v.lang && v.lang.toLowerCase().startsWith("en"))
      || null;
}
function primeSpeech() {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(" ");
    u.voice = pickVoice();
    speechSynthesis.speak(u);
  } catch (e) {}
}
function speak(text) {
  if (!("speechSynthesis" in window)) { alert("此裝置不支援語音發音"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.82;
  const v = pickVoice();
  if (v) u.voice = v;
  setTimeout(() => { try { speechSynthesis.speak(u); } catch (e) {} }, 60);
}
if ("speechSynthesis" in window) {
  speechSynthesis.getVoices();
  speechSynthesis.onvoiceschanged = () => {};
}

// ===== 狀態 =====
const MIX_TYPES = ["listen", "en2zh", "zh2en", "sentence"];
const MODE_NAMES = { listen: "聽音寫字", en2zh: "英→中", zh2en: "中→英填空", sentence: "句子填空", mixed: "混合題型" };
let selectedModes = new Set(["listen"]); // 題型可複選，至少一項
let mode = "listen";    // 相容舊變數（單選時的首個）
function syncModeVar() {
  const arr = Array.from(selectedModes);
  if (arr.includes("mixed")) mode = "mixed";
  else mode = arr[0];
}
function getSelectedModes() {
  if (selectedModes.has("mixed")) return MIX_TYPES.slice();
  if (MIX_TYPES.every(m => selectedModes.has(m))) return MIX_TYPES.slice();
  return Array.from(selectedModes).filter(m => MIX_TYPES.includes(m));
}
function getModeLabel() {
  const ms = getSelectedModes();
  if (ms.length === 4) return "混合四種題型";
  if (ms.length === 1) return MODE_NAMES[ms[0]] || ms[0];
  return ms.map(m => MODE_NAMES[m]).join("＋");
}
function getKK(en, unit) {
  if (!en) return "";
  if (typeof KK_BY_UNIT !== "undefined") {
    if (unit && KK_BY_UNIT[unit] && KK_BY_UNIT[unit][en]) return KK_BY_UNIT[unit][en];
    for (const u in KK_BY_UNIT) { if (KK_BY_UNIT[u][en]) return KK_BY_UNIT[u][en]; }
  }
  return "";
}
let questionCount = 0;  // 0 = 全部
let questions = [];
let qIndex = 0;
let score = 0;
let wrong = [];
let hintLevel = 0;
let hintUsed = false;
let reviewMode = false;
let autoTimer = null;
let lastReviewIdx = -1;

const $ = id => document.getElementById(id);

function fmtScore(n) {
  return Number.isInteger(n) ? n.toString() : n.toFixed(1);
}

// ===== 範圍選擇 =====
const HS0710_UNITS = ["05","06","07","08","09","10","11","12","13","14","15","16","17"];
const JUL_UNITS = ["JUL"];
const G5UNITS = ["高2"];
const SUBJECT_UNITS = ["國文","數學","自然","社會","英文"];
const HSEXAM_UNITS = ["國文","數學","自然","社會","英文","B1","B2"];
const JH_UNITS = ["會考國文","會考英文","會考數學","會考社會","會考自然"];
const SEP_UNITS = [];
const NOV_UNITS = ["NOV1","NOV2"];
const DEC_UNITS = ["DEC1","DEC2"];
const ALL_UNITS = [...HS0710_UNITS, ...JH_UNITS, ...SEP_UNITS, ...NOV_UNITS, ...DEC_UNITS];
const EXT_UNITS = ["05-ext", "06-ext", "11-ext", "12-ext", "13-ext", "14-ext", "15-ext", "16-ext", "17-ext"];

let selectedUnits = new Set();

function getActiveUnits() {
  const units = Array.from(selectedUnits);
  const expanded = [];
  units.forEach(u => {
    if (u === "ALL") return;
    if (u === "HS0710") expanded.push(...HS0710_UNITS);
    else if (u === "JH") expanded.push(...JH_UNITS);
    else expanded.push(u);
  });
  return [...new Set(expanded)];
}

function unitQuestionCount(u) {
  if (typeof SUBJECT_QUESTIONS !== "undefined" && SUBJECT_QUESTIONS[u]) return SUBJECT_QUESTIONS[u].length;
  let n = 0;
  if (typeof WORDS_BY_UNIT !== "undefined" && WORDS_BY_UNIT[u]) n += WORDS_BY_UNIT[u].length;
  if (typeof SENTENCES_BY_UNIT !== "undefined" && SENTENCES_BY_UNIT[u]) n += SENTENCES_BY_UNIT[u].length;
  return n;
}

function getFilteredWords() {
  const units = getActiveUnits();
  let out = [];
  units.forEach(u => { if (WORDS_BY_UNIT[u]) out = out.concat(WORDS_BY_UNIT[u].map(w => ({ w, unit: u }))); });
  return out;
}

function getFilteredSentences() {
  const units = getActiveUnits();
  let out = [];
  units.forEach(u => { if (SENTENCES_BY_UNIT[u]) out = out.concat(SENTENCES_BY_UNIT[u].map(s => ({ s, unit: u }))); });
  return out;
}

function updateRangeCounts() {
  const perUnit = u => unitQuestionCount(u);
  [...HS0710_UNITS, ...SEP_UNITS, ...NOV_UNITS, ...DEC_UNITS, ...JH_UNITS].forEach(u => {
    const e = document.getElementById("cnt-" + u);
    if (e) e.textContent = perUnit(u) + " 題";
  });

  const hs0710Count = HS0710_UNITS.reduce((a, u) => a + perUnit(u), 0);
  const e0710 = document.getElementById("cnt-HS0710");
  if (e0710) e0710.textContent = hs0710Count + " 題";

  const jhCount = JH_UNITS.reduce((a, u) => a + perUnit(u), 0);
  const ejh = document.getElementById("cnt-JH");
  if (ejh) ejh.textContent = jhCount + " 題";

  const allCount = ALL_UNITS.reduce((a, u) => a + perUnit(u), 0);
  const eall = document.getElementById("cnt-ALL");
  if (eall) eall.textContent = allCount + " 題";

  document.querySelectorAll(".range-btn[data-unit]").forEach(b => {
    const u = b.dataset.unit;
    if (u === "ALL") return;
    if (unitQuestionCount(u) === 0) {
      b.disabled = true;
      b.title = "此單元尚未建置";
    } else {
      b.disabled = false;
      b.title = "";
    }
  });
  updateFooter();
}

function updateFooter() {
  const w = getFilteredWords().length;
  const s = getFilteredSentences().length;
  let subj = 0;
  getActiveUnits().forEach(u => { if (typeof SUBJECT_QUESTIONS !== "undefined" && SUBJECT_QUESTIONS[u]) subj += SUBJECT_QUESTIONS[u].length; });
  const el = document.querySelector(".footer");
  if (el) {
    if (w === 0 && s === 0 && subj === 0) {
      el.textContent = "請先點選上方範圍（可複選或用快捷鈕），再背單字或開始測驗";
      return;
    }
    let txt = `已選範圍：單字 ${w} 題・句子 ${s} 題`;
    if (subj > 0) txt += `・科目 ${subj} 題`;
    txt += `・點喇叭可發音`;
    el.textContent = txt;
  }
}

const rangeContainer = document.getElementById("range-options");

function updateRangeUI() {
  const hs0710Btn = document.querySelector('.category-toggle[data-category="HS0710"]');
  if (hs0710Btn) {
    const hasSubunits = HS0710_UNITS.some(u => selectedUnits.has(u));
    hs0710Btn.classList.toggle("selected", hasSubunits);
    const subEl = document.getElementById("sub-HS0710");
    if (subEl) subEl.style.display = hs0710Btn.classList.contains("expanded") ? "grid" : "none";
  }
  const jhBtn = document.querySelector('.category-toggle[data-category="JH"]');
  if (jhBtn) {
    const hasSubunits = JH_UNITS.some(u => selectedUnits.has(u));
    jhBtn.classList.toggle("selected", hasSubunits);
    const subEl = document.getElementById("sub-JH");
    if (subEl) subEl.style.display = jhBtn.classList.contains("expanded") ? "grid" : "none";
  }
  document.querySelectorAll(".sub-btn").forEach(btn => {
    btn.classList.toggle("selected", selectedUnits.has(btn.dataset.unit));
  });
  document.querySelectorAll(".solo-unit").forEach(btn => {
    btn.classList.toggle("selected", selectedUnits.has(btn.dataset.unit));
  });
  const allBtn = document.querySelector('.range-btn[data-unit="ALL"]');
  if (allBtn) allBtn.classList.toggle("selected", selectedUnits.has("ALL"));
}

function syncCategoryFlags() {
  if (HS0710_UNITS.every(x => selectedUnits.has(x))) selectedUnits.add("HS0710");
  else selectedUnits.delete("HS0710");

  if (JH_UNITS.every(x => selectedUnits.has(x))) selectedUnits.add("JH");
  else selectedUnits.delete("JH");

  if (ALL_UNITS.every(x => selectedUnits.has(x))) selectedUnits.add("ALL");
  else selectedUnits.delete("ALL");
}

function toggleSubUnit(u) {
  if (selectedUnits.has(u)) selectedUnits.delete(u);
  else selectedUnits.add(u);
  syncCategoryFlags();
}

function toggleAll() {
  if (selectedUnits.has("ALL")) {
    selectedUnits.clear();
  } else {
    selectedUnits.clear();
    selectedUnits.add("ALL");
    selectedUnits.add("HS0710");
    HS0710_UNITS.forEach(u => selectedUnits.add(u));
    selectedUnits.add("JH");
    JH_UNITS.forEach(u => selectedUnits.add(u));
    SEP_UNITS.forEach(u => selectedUnits.add(u));
    NOV_UNITS.forEach(u => selectedUnits.add(u));
    DEC_UNITS.forEach(u => selectedUnits.add(u));
  }
}

function selectQuickUnits(units, expandCategory) {
  selectedUnits.clear();
  units.forEach(u => selectedUnits.add(u));
  syncCategoryFlags();
  if (expandCategory) {
    const catBtn = document.querySelector(`.category-toggle[data-category="${expandCategory}"]`);
    if (catBtn && !catBtn.classList.contains("expanded")) catBtn.classList.add("expanded");
  }
  updateRangeUI();
  updateRangeCounts();
}

$("quick-dec")?.addEventListener("click", () => selectQuickUnits(["DEC1", "DEC2"]));
$("quick-u1517")?.addEventListener("click", () => selectQuickUnits(["15", "16", "17"], "HS0710"));
$("quick-nov")?.addEventListener("click", () => selectQuickUnits(["NOV1", "NOV2"]));
$("quick-clear")?.addEventListener("click", () => selectQuickUnits([]));

rangeContainer.addEventListener("click", (e) => {
  const btn = e.target.closest(".range-btn");
  if (!btn) return;
  const cat = btn.dataset.category;
  const unit = btn.dataset.unit;
  if (cat) {
    if (cat === "HS0710" || cat === "JH") {
      btn.classList.toggle("expanded");
      const subEl = document.getElementById("sub-" + cat);
      if (subEl) subEl.style.display = btn.classList.contains("expanded") ? "grid" : "none";
      updateFooter();
      return;
    }
  } else if (unit === "ALL") {
    toggleAll();
  } else if (unit) {
    toggleSubUnit(unit);
  }
  updateRangeUI();
  updateRangeCounts();
});

// 姓名記憶初始化
const NAME_KEY = "vocab_last_name";
const nameInput = $("name-input");
if (nameInput) {
  try {
    nameInput.value = localStorage.getItem(NAME_KEY) || localStorage.getItem("wordhero_last") || "";
    nameInput.addEventListener("input", () => {
      const v = nameInput.value.trim();
      try {
        localStorage.setItem(NAME_KEY, v);
        if (v) localStorage.setItem("wordhero_last", v);
      } catch (e) {}
    });
  } catch (e) {}
}

// 初始預設
setTimeout(() => {
  updateRangeUI();
  updateRangeCounts();
}, 60);

// ===== 首頁 UI =====
const modeBtns = document.querySelectorAll(".mode-btn");
document.querySelector('.mode-btn[data-mode="listen"]')?.classList.add("selected");
modeBtns.forEach(b => b.addEventListener("click", () => {
  const m = b.dataset.mode;
  if (m === "mixed") {
    const isSelected = b.classList.contains("selected");
    if (isSelected) {
      b.classList.remove("selected");
      selectedModes.delete("mixed");
      if (selectedModes.size === 0) {
        selectedModes.add("listen");
        document.querySelector('.mode-btn[data-mode="listen"]')?.classList.add("selected");
      }
    } else {
      MIX_TYPES.forEach(t => selectedModes.add(t));
      selectedModes.add("mixed");
      modeBtns.forEach(x => x.classList.add("selected"));
    }
  } else {
    if (selectedModes.has("mixed")) {
      selectedModes.delete("mixed");
      document.querySelector('.mode-btn[data-mode="mixed"]')?.classList.remove("selected");
    }
    if (selectedModes.has(m)) {
      if (selectedModes.size === 1) return;
      selectedModes.delete(m);
      b.classList.remove("selected");
    } else {
      selectedModes.add(m);
      b.classList.add("selected");
      if (MIX_TYPES.every(t => selectedModes.has(t))) {
        selectedModes.add("mixed");
        document.querySelector('.mode-btn[data-mode="mixed"]')?.classList.add("selected");
      }
    }
  }
  syncModeVar();
}));

const countBtns = document.querySelectorAll(".count-btn");
countBtns.forEach(b => b.addEventListener("click", () => {
  countBtns.forEach(x => x.classList.remove("selected"));
  b.classList.add("selected");
  questionCount = parseInt(b.dataset.count, 10);
}));

$("start-btn").addEventListener("click", () => {
  primeSpeech();
  startQuiz();
});

$("study-btn").addEventListener("click", () => {
  primeSpeech();
  startStudy();
});

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ===== 單字卡預習模式 =====
let studyState = null;

function findSentenceForWord(en, unit) {
  const baseUnit = unit ? unit.replace(/-ext$/, "") : "";
  if (unit && SENTENCES_BY_UNIT[unit]) {
    const f = SENTENCES_BY_UNIT[unit].find(s => s.base === en || s.blank === en);
    if (f) return f;
  }
  if (baseUnit && SENTENCES_BY_UNIT[baseUnit]) {
    const f = SENTENCES_BY_UNIT[baseUnit].find(s => s.base === en || s.blank === en);
    if (f) return f;
  }
  for (const s of SENTENCES) {
    if (s.base === en || s.blank === en) return s;
  }
  return null;
}

function startStudy() {
  const fWords = getFilteredWords();
  if (fWords.length === 0) {
    alert(selectedUnits.size === 0 ? "請先選擇要背的英文單字範圍" : "閃卡預習僅支援英文單字範圍喔！");
    return;
  }
  const list = questionCount > 0 && questionCount < fWords.length
    ? shuffle(fWords).slice(0, questionCount)
    : fWords.slice();
  studyState = {
    queue: list,
    total: list.length,
    learned: 0,
    flipped: false
  };
  $("fc-stage").style.display = "";
  $("fc-done").style.display = "none";
  show("screen-study");
  renderStudyCard();
}

function renderStudyCard() {
  const S = studyState;
  if (!S || S.queue.length === 0) {
    $("fc-stage").style.display = "none";
    $("fc-done").style.display = "";
    $("fc-done-sub").textContent = `已完成 ${S ? S.learned : 0} 個單字預習，現在考考看效果最好！`;
    $("fc-bar").style.width = "100%";
    return;
  }
  const cur = S.queue[0];
  const [en, zh] = cur.w;
  const kk = getKK(en, cur.unit);
  const sent = findSentenceForWord(en, cur.unit);

  S.flipped = false;
  $("fc-card").classList.remove("flipped");
  $("fc-progress").textContent = `剩餘 ${S.queue.length} 張（共 ${S.total} 張）`;
  $("fc-learned").textContent = `✅ 已熟記 ${S.learned}`;
  $("fc-bar").style.width = (S.learned / S.total * 100) + "%";

  $("fc-word").textContent = en;
  $("fc-kk").textContent = kk || "";
  $("fc-zh").textContent = zh;
  $("fc-zh").style.display = "none";

  const sentEl = $("fc-sent");
  if (sent) {
    const enHtml = sent.s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace("{blank}", `<b>${sent.blank}</b>`);
    const zhHtml = sent.zh.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    sentEl.innerHTML = `<div>${enHtml}</div><div class="fc-sent-zh">${zhHtml}</div>`;
  } else {
    sentEl.innerHTML = "";
  }
  sentEl.style.display = "none";
  $("fc-tip").textContent = "👆 點一下卡片翻面看中文與例句";
  setTimeout(() => speak(en), 150);
}

$("fc-speak-btn")?.addEventListener("click", (e) => {
  e.stopPropagation();
  if (studyState && studyState.queue.length > 0) speak(studyState.queue[0].w[0]);
});

$("fc-card")?.addEventListener("click", () => {
  if (!studyState || studyState.queue.length === 0) return;
  studyState.flipped = !studyState.flipped;
  $("fc-card").classList.toggle("flipped", studyState.flipped);
  $("fc-zh").style.display = studyState.flipped ? "" : "none";
  const hasSent = $("fc-sent").innerHTML !== "";
  $("fc-sent").style.display = (studyState.flipped && hasSent) ? "" : "none";
  $("fc-tip").textContent = studyState.flipped ? "👆 再點一下翻回正面" : "👆 點一下卡片翻面看中文與例句";
});

$("fc-again-btn")?.addEventListener("click", () => {
  if (!studyState || studyState.queue.length === 0) return;
  const cur = studyState.queue.shift();
  const insertPos = Math.min(studyState.queue.length, 3);
  studyState.queue.splice(insertPos, 0, cur);
  renderStudyCard();
});

$("fc-know-btn")?.addEventListener("click", () => {
  if (!studyState || studyState.queue.length === 0) return;
  studyState.queue.shift();
  studyState.learned++;
  renderStudyCard();
});

$("fc-home-btn")?.addEventListener("click", () => {
  try { speechSynthesis.cancel(); } catch (e) {}
  show("screen-home");
});
$("fc-restart-btn")?.addEventListener("click", () => startStudy());
$("fc-to-quiz-btn")?.addEventListener("click", () => {
  primeSpeech();
  startQuiz();
});

// ===== 出題引擎 =====
function startQuiz() {
  clearTimeout(autoTimer);
  qIndex = 0; score = 0; wrong = [];
  reviewMode = false;
  let fWords = getFilteredWords();
  const fSents = getFilteredSentences();

  const active = getActiveUnits();
  const subjActive = active.filter(u => typeof SUBJECT_QUESTIONS !== "undefined" && SUBJECT_QUESTIONS[u]);
  const hasEnglish = fWords.length > 0 || fSents.length > 0;

  EXT_UNITS.forEach(ext => {
    const base = ext.split("-")[0];
    if (active.includes(base) && WORDS_BY_UNIT[ext]) {
      const extWords = WORDS_BY_UNIT[ext].map(w => ({ w, unit: ext }));
      fWords = fWords.concat(extWords);
    }
  });

  const stuName = ($("name-input")?.value || "").trim();
  const wrongPool = getWrongWordsByName(stuName);

  const modes = getSelectedModes();
  if (!hasEnglish && subjActive.length === 0) {
    alert(selectedUnits.size === 0 ? "請先在上方選擇要考的範圍" : "此範圍尚未有題目");
    return;
  }
  if (subjActive.length > 0 && hasEnglish) {
    const N = questionCount === 0 ? 0 : questionCount;
    const nSubj = N === 0 ? 0 : Math.ceil(N / 2);
    const nEng = N === 0 ? 0 : N - nSubj;
    const picks = shuffle([...buildSubjectPicks(subjActive, stuName, nSubj), ...buildEnglishPicks(fWords, fSents, modes, wrongPool, nEng)]);
    questions = N === 0 ? picks : picks.slice(0, N);
    if (questions.length === 0) { alert("此範圍尚未有題目"); return; }
    show("screen-quiz");
    renderQuestion();
    return;
  }
  if (subjActive.length > 0) {
    questions = buildSubjectPicks(subjActive, stuName, questionCount);
    if (questions.length === 0) { alert("此科目尚未有題目"); return; }
    show("screen-quiz");
    renderQuestion();
    return;
  }
  if (!modes.includes("sentence") && fWords.length === 0) { alert("此範圍沒有單字題"); return; }
  if (modes.length === 1 && modes[0] === "sentence" && fSents.length === 0) { alert("此範圍沒有句子題"); return; }

  questions = buildEnglishPicks(fWords, fSents, modes, wrongPool, questionCount);
  show("screen-quiz");
  renderQuestion();
}

function buildEnglishPicks(fWords, fSents, modes, wrongPool, budget) {
  const wrongSet = new Set(wrongPool.map(w => w.base));

  function weightedPick(pool, n, isSent) {
    if (n >= pool.length) return shuffle(pool.slice());
    let weighted = [];
    pool.forEach((item, i) => {
      const base = isSent ? item.s.blank : item.w[0];
      const baseTimes = wrongSet.has(base) ? 3 : 1;
      const isExt = !isSent && EXT_UNITS.includes(item.unit);
      const mult = isExt ? 1 : 4;
      for (let t = 0; t < baseTimes * mult; t++) weighted.push(i);
    });
    weighted = shuffle(weighted);
    const picked = new Set();
    const result = [];
    for (const idx of weighted) {
      if (picked.has(idx)) continue;
      picked.add(idx);
      result.push(pool[idx]);
      if (result.length >= n) break;
    }
    return result;
  }

  if (modes.length > 1) {
    const per = budget === 0 ? Infinity : Math.ceil(budget / modes.length);
    let all = [];
    modes.forEach(t => {
      const isSent = t === "sentence";
      const pool = isSent ? fSents : fWords;
      const take = Math.min(per, pool.length);
      const picked = weightedPick(pool, take, isSent);
      picked.forEach(item => {
        const entry = isSent ? item.s : item.w;
        all.push({ type: t, entry, unit: item.unit });
      });
    });
    const n = budget === 0 ? all.length : Math.min(budget, all.length);
    return shuffle(all).slice(0, n);
  } else if (modes[0] === "sentence") {
    const n = (budget === 0) ? fSents.length : Math.min(budget, fSents.length);
    const picked = weightedPick(fSents, n, true);
    return picked.map(item => ({ type: modes[0], entry: item.s, unit: item.unit }));
  } else {
    const n = (budget === 0) ? fWords.length : Math.min(budget, fWords.length);
    const picked = weightedPick(fWords, n, false);
    return picked.map(item => ({ type: modes[0], entry: item.w, unit: item.unit }));
  }
}

function curEntry() {
  const q = questions[qIndex];
  if (q.snap) return q.snap;
  if (q.entry) return q.entry;
  return q.type === "sentence" ? SENTENCES[q.idx] : WORDS[q.idx];
}

function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
}

// ===== 題目渲染 =====
// 選項：優先從已選範圍挑選並以 Set 去重，不足再由全庫補足
function buildChoices(en, zh, isZh) {
  const correct = isZh ? zh : en;
  const fieldIdx = isZh ? 1 : 0;
  const seen = new Set([correct]);
  const dist = [];

  const scoped = shuffle(getFilteredWords().map(x => x.w));
  for (const w of scoped) {
    const val = w[fieldIdx];
    if (!seen.has(val)) {
      seen.add(val);
      dist.push(val);
      if (dist.length >= 3) break;
    }
  }
  if (dist.length < 3) {
    const global = shuffle(WORDS);
    for (const w of global) {
      const val = w[fieldIdx];
      if (!seen.has(val)) {
        seen.add(val);
        dist.push(val);
        if (dist.length >= 3) break;
      }
    }
  }
  return shuffle([correct, ...dist]);
}

function renderQuestion() {
  const q = questions[qIndex];
  if (q.type === "subject") { renderSubjectQuestion(); return; }
  const entry = curEntry();
  const en = entry.base !== undefined ? entry.base : entry[0];
  const zh = entry.zh !== undefined ? entry.zh : entry[1];

  clearTimeout(autoTimer);
  const nbEl = $("next-btn");
  nbEl.classList.remove("pulse");

  hintLevel = 0;
  hintUsed = false;
  const hintBtn = $("hint-btn");
  hintBtn.classList.remove("used");
  hintBtn.textContent = "💡 不會";
  hintBtn.style.display = "";
  $("hint-box").textContent = "";

  const imgWrap = document.querySelector(".word-img-wrap");
  imgWrap.classList.remove("show");

  $("progress-text").textContent = `第 ${qIndex + 1} / ${questions.length} 題`;
  $("score-text").textContent = `✓ ${fmtScore(score)}`;
  $("bar-fill").style.width = ((qIndex) / questions.length * 100) + "%";
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("next-btn").style.display = "none";

  // 重置 #zh-hint 樣式避免殘留
  const zhHint = $("zh-hint");
  zhHint.textContent = "";
  zhHint.style.color = "";
  zhHint.style.fontSize = "";
  zhHint.style.fontFamily = "";

  const box = $("options");
  box.innerHTML = "";
  $("type-wrap").style.display = "none";
  $("speak-btn").style.display = "";
  $("speak-hint").textContent = "點一下聽發音";

  if (q.type === "listen") {
    $("qtype-tag").textContent = "👂 聽音寫字";
    $("qword").textContent = zh;
    $("speak-btn").style.display = "";
    $("speak-hint").textContent = "點一下再聽一次";
    setupTyping(en, en);
    setTimeout(() => speak(en), 200);
  } else if (q.type === "en2zh") {
    $("qtype-tag").textContent = "🇬🇧 英 → 中";
    $("qword").textContent = en;
    const kk = getKK(en, q.unit);
    zhHint.textContent = kk || "";
    if (kk) {
      zhHint.style.color = "#64748b";
      zhHint.style.fontSize = "1.05rem";
      zhHint.style.fontFamily = "'Times New Roman', serif";
    }
    $("hint-btn").style.display = "none";
    const choices = buildChoices(en, zh, true);
    choices.forEach(c => {
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = c;
      b.addEventListener("click", () => answer(b, c, zh));
      box.appendChild(b);
    });
  } else if (q.type === "zh2en") {
    $("qtype-tag").textContent = "⌨️ 中 → 英（填空）";
    $("qword").textContent = zh;
    $("speak-btn").style.display = "none";
    $("speak-hint").textContent = "";
    setupTyping(en, en);
  } else {
    $("qtype-tag").textContent = "📝 句子填空";
    const s = q.snap ? q.snap : (q.entry ? q.entry : SENTENCES[q.idx]);
    const display = s.s.replace("{blank}", '<span class="blank">＿＿＿＿</span>');
    $("qword").innerHTML = display;
    zhHint.textContent = "💡 " + s.zh;
    setupTyping(s.blank, s.base);
  }
}

function setupTyping(blankWord, baseWord) {
  const wrap = $("type-wrap");
  const input = $("type-input");
  wrap.style.display = "block";
  input.value = "";
  input.className = "type-input";
  input.disabled = false;
  input.placeholder = "輸入英文單字…";
  input.focus();
  $("check-btn").onclick = () => checkTyping(input, blankWord, baseWord);
  input.onkeydown = e => {
    if (e.key === "Enter") checkTyping(input, blankWord, baseWord);
  };
}

function norm(s) {
  return String(s || "")
    .replace(/\(.*?\)/g, "")
    .replace(/[’‘]/g, "'")
    .trim()
    .toLowerCase()
    .replace(/[.,!?'"]+$/, "")
    .replace(/\s+/g, " ");
}

function typedOk(raw, blankWord, baseWord) {
  const val = norm(raw);
  if (!val) return false;
  const targets = [blankWord, baseWord].flatMap(t => String(t || "").split("/"));
  return targets.some(t => norm(t) === val);
}

function checkTyping(input, blankWord, baseWord) {
  if (input.disabled) return;
  if (!input.value.trim()) {
    const fb = $("feedback");
    fb.className = "feedback no";
    fb.textContent = "💡 請先輸入英文單字再送出喔！";
    input.focus();
    return;
  }
  const ok = typedOk(input.value, blankWord, baseWord);
  const correctLabel = blankWord === baseWord ? baseWord : `${baseWord}（${blankWord}）`;
  input.disabled = true;
  if (ok) {
    input.className = "type-input ok";
    finalize(true, "✓ 答對了！", "");
  } else {
    input.className = "type-input no";
    finalize(false, `✗ 正確答案：${correctLabel}`, input.value);
  }
  try { input.blur(); } catch (e) {}
}

function answer(btn, chosen, correctLabel) {
  const optBtns = document.querySelectorAll(".opt");
  if ([...optBtns].some(b => b.classList.contains("disabled"))) return;
  optBtns.forEach(b => b.classList.add("disabled"));
  const isRight = chosen === correctLabel;
  optBtns.forEach(b => {
    if (b.textContent === correctLabel) b.classList.add("correct");
  });
  if (!isRight) btn.classList.add("wrong");
  if (isRight) {
    finalize(true, "✓ 答對了！", "");
  } else {
    finalize(false, `✗ 正確答案是「${correctLabel}」`, "");
  }
}

function finalize(isRight, fbText, rawAnswer) {
  const q = questions[qIndex];
  const stuName = ($("name-input")?.value || "").trim();
  let correctCountKey = null;
  let wrongSnap = null;
  let speakWord = null;

  if (q.type === "subject") {
    correctCountKey = q.unit + "::" + q.q.q;
    if (!isRight) wrongSnap = { type: "subject", unit: q.unit, q: q.q };
  } else {
    const entry = curEntry();
    const en = entry.base !== undefined ? entry.base : entry[0];
    speakWord = en;
    correctCountKey = en;
    if (!isRight) {
      const zh = entry.base !== undefined ? entry.zh : entry[1];
      wrongSnap = q.type === "sentence"
        ? { type: q.type, base: entry.base, zh: entry.zh, s: entry.s, blank: entry.blank }
        : { type: q.type, base: en, zh };
    }
  }

  if (isRight) {
    score += hintUsed ? 0.5 : 1;
    if (stuName && correctCountKey) {
      const key = (q.type === "subject" ? `correct_subj_${stuName}` : `correct_${stuName}`);
      try {
        const counts = JSON.parse(localStorage.getItem(key)) || {};
        counts[correctCountKey] = (counts[correctCountKey] || 0) + 1;
        localStorage.setItem(key, JSON.stringify(counts));
      } catch (e) {}
    }
  } else if (wrongSnap) {
    wrong.push(wrongSnap);
  }

  const fb = $("feedback");
  fb.className = isRight ? "feedback ok" : "feedback no";
  fb.textContent = fbText;
  $("score-text").textContent = `✓ ${fmtScore(score)}`;
  $("bar-fill").style.width = ((qIndex + 1) / questions.length * 100) + "%";

  const last = qIndex === questions.length - 1;
  const nb = $("next-btn");
  nb.textContent = last ? "看結果 🎉" : (isRight ? "下一題 ▶" : "記住了，下一題 ▶");
  nb.style.display = "block";
  nb.classList.add("pulse");

  clearTimeout(autoTimer);
  if (isRight) {
    autoTimer = setTimeout(() => {
      nb.classList.remove("pulse");
      goNext();
    }, 1000);
  } else if (speakWord) {
    setTimeout(() => speak(speakWord), 250);
  }
}

// ===== 科目測驗引擎（國文/數學/自然/社會/英文） =====
function buildSubjectPicks(subjActive, stuName, budget) {
  const pool = [];
  subjActive.forEach(subj => {
    (SUBJECT_QUESTIONS[subj] || []).forEach(q => pool.push({ type: "subject", q, unit: subj }));
  });
  if (pool.length === 0) return [];
  const wrongSubj = getWrongSubjectByName(stuName);
  const wrongSet = new Set(wrongSubj.map(w => w.key));
  let weighted = [];
  pool.forEach((item, i) => {
    const key = item.unit + "::" + item.q.q;
    const times = wrongSet.has(key) ? 3 : 1;
    for (let t = 0; t < times; t++) weighted.push(i);
  });
  weighted = shuffle(weighted);
  const picked = new Set();
  const chosen = [];
  const limit = budget === 0 ? Infinity : budget;
  for (const idx of weighted) {
    if (picked.has(idx)) continue;
    picked.add(idx);
    chosen.push(pool[idx]);
    if (chosen.length >= limit) break;
  }
  return chosen;
}

function renderSubjectQuestion() {
  const q = questions[qIndex];
  const item = q.q;
  clearTimeout(autoTimer);
  $("next-btn").classList.remove("pulse");

  $("progress-text").textContent = `第 ${qIndex + 1} / ${questions.length} 題`;
  $("score-text").textContent = `✓ ${fmtScore(score)}`;
  $("bar-fill").style.width = ((qIndex) / questions.length * 100) + "%";

  hintLevel = 0; hintUsed = false;
  const hintBtn = $("hint-btn");
  hintBtn.classList.remove("used");
  hintBtn.textContent = "💡 不會";
  hintBtn.style.display = "none";
  $("hint-box").textContent = "";

  $("speak-btn").style.display = "none";
  $("speak-hint").textContent = "";
  document.querySelector(".word-img-wrap").classList.remove("show");
  $("type-wrap").style.display = "none";
  $("options").innerHTML = "";
  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("next-btn").style.display = "none";
  $("zh-hint").textContent = "";
  $("zh-hint").style.color = "";
  $("zh-hint").style.fontSize = "";
  $("zh-hint").style.fontFamily = "";

  const typeName = { single: "☝️ 單選題", multi: "✋ 多選題", fill: "✍️ 填空題", calc: "🧮 計算題" }[item.type] || "題目";
  $("qtype-tag").textContent = `📘 ${q.unit}｜${typeName}`;
  let html = "";
  if (item.passage) html += `<div class="subj-passage">${item.passage}</div>`;
  if (item.image) html += `<div class="subj-image"><img src="${item.image}" alt="示意圖"></div>`;
  html += `<div class="qword">${item.q}</div>`;
  $("qword").innerHTML = html;

  const box = $("options");
  if (item.type === "single" || item.type === "multi") {
    const order = shuffle(item.options.map((_, i) => i));
    q._optOrder = order;
    order.forEach((oi, k) => {
      const b = document.createElement("button");
      b.className = "opt";
      b.textContent = String.fromCharCode(65 + k) + ". " + item.options[oi];
      if (item.type === "multi") {
        b.addEventListener("click", () => b.classList.toggle("chosen"));
      } else {
        b.addEventListener("click", () => checkSubjectSingle(b, k));
      }
      box.appendChild(b);
    });
    if (item.type === "multi") {
      const submit = document.createElement("button");
      submit.className = "check-btn";
      submit.textContent = "送出 ✓";
      submit.style.marginTop = "10px";
      submit.addEventListener("click", () => {
        if (submit.disabled) return;
        submit.disabled = true;
        checkSubjectMulti();
      });
      box.appendChild(submit);
    }
  } else {
    const wrap = $("type-wrap");
    wrap.style.display = "block";
    const input = $("type-input");
    input.value = "";
    input.className = "type-input";
    input.disabled = false;
    input.focus();
    input.placeholder = "輸入答案…";
    $("check-btn").onclick = () => checkSubjectFill(input);
    input.onkeydown = e => { if (e.key === "Enter") checkSubjectFill(input); };
  }
}

function checkSubjectSingle(btn, k) {
  const optBtns = document.querySelectorAll(".opt");
  if ([...optBtns].some(b => b.classList.contains("disabled"))) return;
  optBtns.forEach(b => b.classList.add("disabled"));
  const qq = questions[qIndex];
  const order = qq._optOrder;
  const correct = qq.q.answer;
  const chosenOrig = order[k];
  const isRight = chosenOrig === correct;
  const correctDisplay = order.indexOf(correct);
  optBtns.forEach((b, i) => { if (i === correctDisplay) b.classList.add("correct"); });
  if (!isRight) btn.classList.add("wrong");
  if (isRight) finalize(true, "✓ 答對了！", "");
  else finalize(false, `✗ 正確答案是 ${String.fromCharCode(65 + correctDisplay)}`, "");
}

function checkSubjectMulti() {
  const optBtns = document.querySelectorAll(".opt");
  optBtns.forEach(b => b.classList.add("disabled"));
  const qq = questions[qIndex];
  const order = qq._optOrder;
  const correct = qq.q.answer.slice().sort();
  const chosen = [];
  optBtns.forEach((b, i) => { if (b.classList.contains("chosen")) chosen.push(order[i]); });
  chosen.sort();
  const isRight = chosen.length === correct.length && chosen.every((v, i) => v === correct[i]);
  const correctDisplays = correct.map(orig => order.indexOf(orig));
  optBtns.forEach((b, i) => { if (correctDisplays.includes(i)) b.classList.add("correct"); });
  if (!isRight) optBtns.forEach((b, i) => { if (b.classList.contains("chosen") && !correctDisplays.includes(i)) b.classList.add("wrong"); });
  if (isRight) finalize(true, "✓ 全部選對了！", "");
  else finalize(false, `✗ 正確答案：${correctDisplays.sort((a, b) => a - b).map(i => String.fromCharCode(65 + i)).join("、")}`, "");
}

function checkSubjectFill(input) {
  if (input.disabled) return;
  if (!input.value.trim()) {
    const fb = $("feedback");
    fb.className = "feedback no";
    fb.textContent = "💡 請先輸入答案再送出喔！";
    input.focus();
    return;
  }
  const item = questions[qIndex].q;
  const val = norm(input.value);
  const ans = norm(item.answerText);
  let isRight = (val === ans);
  const numVal = parseFloat(val.replace(/[^\d.\-]/g, ""));
  const numAns = parseFloat(ans.replace(/[^\d.\-]/g, ""));
  if (!isNaN(numVal) && !isNaN(numAns) && val !== ans) isRight = (numVal === numAns);
  input.disabled = true;
  if (isRight) {
    input.className = "type-input ok";
    finalize(true, "✓ 答對了！", "");
  } else {
    input.className = "type-input no";
    finalize(false, `✗ 正確答案：${item.answerText}`, input.value);
  }
}

function goNext() {
  clearTimeout(autoTimer);
  qIndex++;
  if (qIndex >= questions.length) { showResult(); return; }
  renderQuestion();
}

$("quiz-quit-btn")?.addEventListener("click", () => {
  if (confirm("要結束這次測驗回到首頁嗎？")) {
    clearTimeout(autoTimer);
    try { speechSynthesis.cancel(); } catch (e) {}
    show("screen-home");
  }
});

$("speak-btn").addEventListener("click", () => {
  const q = questions[qIndex];
  if (!q || q.type === "zh2en") return;
  const entry = curEntry();
  if (q.type === "sentence") {
    const s = entry.s !== undefined ? entry.s : (q.entry ? q.entry.s : SENTENCES[q.idx].s);
    speak(s.replace("{blank}", "blank"));
  } else {
    speak(entry.base !== undefined ? entry.base : entry[0]);
  }
});

// ===== 提醒（分階：先首字母/遮罩，再完整答案） =====
function maskHint(word) {
  const chars = String(word).split("");
  const pos = chars.map((c, i) => i).filter(i => i > 0 && /[a-zA-Z]/.test(chars[i]));
  const n = Math.max(1, Math.floor(pos.length / 3));
  const showIdx = new Set(shuffle(pos).slice(0, n));
  return chars.map((c, i) => c === " " ? "　" : /[a-zA-Z]/.test(c) && !showIdx.has(i) ? "_" : c).join(" ");
}

function getHintText(q, level) {
  const entry = q.snap ? q.snap : (q.entry ? q.entry : (q.type === "sentence" ? SENTENCES[q.idx] : WORDS[q.idx]));
  const en = q.type === "sentence" ? entry.blank : (entry.base !== undefined ? entry.base : entry[0]);
  const zh = entry.zh !== undefined ? entry.zh : entry[1];
  if (q.type === "listen") {
    if (level !== 1) return `答案是「${en}」`;
    if (!q._mask) q._mask = maskHint(en);
    return `共 ${en.replace(/[^a-zA-Z]/g, "").length} 個字母：${q._mask}`;
  }
  if (q.type === "en2zh") {
    return level === 1 ? `中文意思開頭是「${zh[0]}」` : `答案是「${zh}」`;
  }
  if (q.type === "zh2en") {
    return level === 1 ? `英文開頭是「${en[0].toUpperCase()}」` : `答案是「${en}」`;
  }
  return level === 1 ? `答案開頭是「${en[0].toUpperCase()}」` : `答案是「${en}」`;
}

$("hint-btn").addEventListener("click", () => {
  const q = questions[qIndex];
  if (qIndex >= questions.length) return;
  hintLevel = (hintLevel + 1) % 3;
  const btn = $("hint-btn");
  const box = $("hint-box");
  if (hintLevel === 0) {
    btn.classList.remove("used");
    btn.textContent = "💡 不會";
    box.textContent = "";
    const input = $("type-input");
    if (input && !input.disabled) { input.value = ""; input.placeholder = "輸入英文單字…"; }
    return;
  }
  hintUsed = true;
  btn.classList.add("used");
  box.textContent = getHintText(q, hintLevel);
  btn.textContent = hintLevel === 1 ? "💡 再看完整答案" : "✨ 收回提示";

  if (q.type === "zh2en" || q.type === "sentence" || q.type === "listen") {
    const entry = q.snap ? q.snap : (q.entry ? q.entry : (q.type === "sentence" ? SENTENCES[q.idx] : WORDS[q.idx]));
    const en = q.type === "sentence" ? entry.blank : (entry.base !== undefined ? entry.base : entry[0]);
    const input = $("type-input");
    if (input && !input.disabled) {
      if (hintLevel === 1 && q.type === "listen") {
        input.placeholder = "照著提示拼拼看…";
      } else if (hintLevel === 1) {
        input.value = en[0];
        input.placeholder = "繼續輸入剩下的字母…";
      } else {
        input.value = en;
        input.placeholder = "按「送出」檢查";
      }
    }
  }
});

$("next-btn").addEventListener("click", () => goNext());
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && $("screen-quiz").classList.contains("active") && $("next-btn").style.display === "block") {
    e.preventDefault();
    goNext();
  }
});

// ===== 結果 =====
function getRangeLabel() {
  const m = {
    "05":"第五回","06":"第六回","07":"第七回","08":"第八回","09":"第九回","10":"第十回",
    "11":"第十一回","12":"第十二回","13":"第十三回","14":"第十四回","15":"第十五回","16":"第十六回","17":"第十七回",
    "JUL":"空中英語","高2":"高2英文小考","B1":"龍騰B1","B2":"龍騰B2",
    "HS0710":"高中Level 4 Unit 05-17","HSEXAM":"高二開學考","國文":"國文","數學":"數學","自然":"自然","社會":"社會","英文":"英文",
    "JH":"國中會考","會考國文":"國中·國文","會考英文":"國中·英文","會考數學":"國中·數學","會考社會":"國中·社會","會考自然":"國中·自然",
    "SEP":"9月空中英語","NOV1":"11月空英①","NOV2":"11月空英②","DEC1":"12月空英①","DEC2":"12月空英②"
  };
  if (selectedUnits.has("ALL")) return "全部";
  const active = getActiveUnits();
  if (active.length === ALL_UNITS.length) return "全部";
  const selected = Array.from(selectedUnits);
  if (selected.length > 0) return selected.map(u => m[u] || u).join("＋");
  return active.sort().map(u => m[u] || u).join("＋");
}

function showResult() {
  try {
    const elCorrect = $("rs-correct");
    if (elCorrect) elCorrect.textContent = fmtScore(score);
    const elTotal = $("rs-total");
    if (elTotal) elTotal.textContent = questions.length;
    const pct = questions.length ? Math.round(score / questions.length * 100) : 0;
    let msg;
    if (pct === 100) msg = "🏆 太厲害了，全部答對！";
    else if (pct >= 90) msg = "🌟 超棒！差一點就滿分";
    else if (pct >= 70) msg = "👍 很不錯，繼續加油！";
    else if (pct >= 50) msg = "💪 有進步空間，再試一次！";
    else msg = "📚 再多練習幾次吧！";
    const elMsg = $("rs-message");
    if (elMsg) elMsg.textContent = msg;
    const elRT = $("review-title") || document.querySelector("#screen-result .review-title");
    if (elRT) elRT.textContent = reviewMode ? "📖 錯題複習結果（不會另存成績）" : "📖 答錯的題目（可點喇叭複習）";

    if (!reviewMode) {
      try {
        const name = ($("name-input")?.value || "").trim();
        saveRecord({ name, mode: getModeLabel(), range: getRangeLabel(), score, total: questions.length, ts: Date.now(), wrong: wrong.slice() });
      } catch (e) { console.warn("saveRecord failed", e); }
    }

    const list = $("review-list");
    list.innerHTML = "";
    if (wrong.length === 0) {
      list.innerHTML = '<li class="empty-review">沒有答錯的題目，太棒了！</li>';
    } else {
      wrong.forEach(w => {
        const li = document.createElement("li");
        li.className = "review-item";
        if (w.type === "subject") {
          const ans = w.q.answerText || (Array.isArray(w.q.answer) ? w.q.answer.map(i => String.fromCharCode(65 + i)).join("、") : String.fromCharCode(65 + w.q.answer));
          li.innerHTML = `<span class="tag">${w.unit}</span><span class="w">${w.q.q}</span>` +
            `<div class="sol" style="display:none; color:#475569; font-size:.85rem; margin-top:4px;">正解：${ans}<br>${w.q.solution || ""}</div>`;
          const btn = document.createElement("button");
          btn.className = "spk";
          btn.textContent = "🔍";
          btn.title = "看解析";
          btn.addEventListener("click", () => {
            const sol = li.querySelector(".sol");
            sol.style.display = sol.style.display === "none" ? "block" : "none";
          });
          li.appendChild(btn);
        } else {
          li.innerHTML = `<span class="w">${w.base}</span><span class="c">${w.zh}</span>`;
          const spk = document.createElement("button");
          spk.className = "spk";
          spk.textContent = "🔊";
          spk.addEventListener("click", () => speak(w.base));
          li.appendChild(spk);
        }
        list.appendChild(li);
      });
    }
  } catch (e) {
    console.error("showResult error", e);
    alert("顯示成績時發生錯誤：" + e.message);
  } finally {
    show("screen-result");
    const bar = $("bar-fill");
    if (bar) bar.style.width = "100%";
  }
}

// ===== 成績紀錄（存本機 localStorage + 雲端自動同步） =====
const REC_KEY = "vocab_quiz_records";
const SYNC_KEY = "vocab_sync_id";
const NPOINT_BASE = "https://api.npoint.io";

function loadRecords() {
  try { return JSON.parse(localStorage.getItem(REC_KEY)) || []; }
  catch (e) { return []; }
}
function saveRecord(entry) {
  const recs = loadRecords();
  recs.unshift(entry);
  if (recs.length > 200) recs.length = 200;
  localStorage.setItem(REC_KEY, JSON.stringify(recs));
  syncUpload().catch(() => {});
}
function deleteRecord(idx) {
  const recs = loadRecords();
  if (idx < 0 || idx >= recs.length) return;
  recs.splice(idx, 1);
  localStorage.setItem(REC_KEY, JSON.stringify(recs));
  syncUpload().catch(() => {});
  renderRecords();
}
function getWrongWordsByName(name) {
  if (!name) return [];
  const recs = loadRecords();
  const wrongMap = {};
  recs.forEach(r => {
    if (r.name !== name || !r.wrong) return;
    r.wrong.forEach(w => {
      if (w.type === "subject" || !w.base) return;
      const key = w.base;
      if (!wrongMap[key]) wrongMap[key] = { base: w.base, zh: w.zh, type: w.type, wrongCount: 0 };
      wrongMap[key].wrongCount++;
    });
  });
  const correctKey = `correct_${name}`;
  const correctCounts = JSON.parse(localStorage.getItem(correctKey)) || {};
  return Object.entries(wrongMap)
    .map(([base, w]) => {
      const correct = correctCounts[base] || 0;
      const effectiveWrong = Math.max(0, w.wrongCount - Math.floor(correct / 3));
      return { base: w.base, zh: w.zh, type: w.type, count: effectiveWrong };
    })
    .filter(w => w.count > 0)
    .sort((a, b) => b.count - a.count);
}
function getWrongSubjectByName(name) {
  if (!name) return [];
  const recs = loadRecords();
  const wrongMap = {};
  recs.forEach(r => {
    if (r.name !== name || !r.wrong) return;
    r.wrong.forEach(w => {
      if (w.type !== "subject" || !w.q) return;
      const key = w.unit + "::" + w.q.q;
      if (!wrongMap[key]) wrongMap[key] = { key, unit: w.unit, q: w.q, wrongCount: 0 };
      wrongMap[key].wrongCount++;
    });
  });
  const correctKey = `correct_subj_${name}`;
  const correctCounts = JSON.parse(localStorage.getItem(correctKey)) || {};
  return Object.values(wrongMap)
    .map(w => {
      const correct = correctCounts[w.key] || 0;
      const effectiveWrong = Math.max(0, w.wrongCount - Math.floor(correct / 3));
      return { key: w.key, unit: w.unit, q: w.q, count: effectiveWrong };
    })
    .filter(w => w.count > 0)
    .sort((a, b) => b.count - a.count);
}

async function getSyncId(createIfMissing = true) {
  let id = localStorage.getItem(SYNC_KEY);
  if (id) return id;
  if (!createIfMissing) return null;
  try {
    const res = await fetch(NPOINT_BASE, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify([]) });
    if (!res.ok) throw new Error("create failed");
    const data = await res.json();
    id = data.id;
    if (id) localStorage.setItem(SYNC_KEY, id);
    return id;
  } catch (e) { console.warn("getSyncId failed", e); return null; }
}
async function syncUpload() {
  let id = localStorage.getItem(SYNC_KEY);
  if (!id) {
    id = await getSyncId(true);
    if (!id) return;
  }
  const recs = loadRecords();
  try {
    await fetch(`${NPOINT_BASE}/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(recs) });
    const el = document.getElementById("sync-status");
    if (el) { el.textContent = "☁️ 已同步 " + new Date().toLocaleTimeString(); el.style.color = "#059669"; }
  } catch (e) {
    console.warn("syncUpload failed", e);
    const el = document.getElementById("sync-status");
    if (el) { el.textContent = "☁️ 同步失敗（離線）"; el.style.color = "#dc2626"; }
  }
}
async function syncDownload() {
  const id = localStorage.getItem(SYNC_KEY);
  if (!id) return null;
  try {
    const res = await fetch(`${NPOINT_BASE}/${id}`);
    if (!res.ok) throw new Error("fetch failed");
    const cloudRecs = await res.json();
    if (!Array.isArray(cloudRecs)) return null;
    const localRecs = loadRecords();
    const seen = new Set(cloudRecs.map(r => `${r.ts}-${r.name}-${r.score}-${r.total}`));
    let added = 0;
    for (const r of localRecs) {
      const key = `${r.ts}-${r.name}-${r.score}-${r.total}`;
      if (!seen.has(key)) { cloudRecs.push(r); added++; }
    }
    cloudRecs.sort((a, b) => b.ts - a.ts);
    if (cloudRecs.length > 200) cloudRecs.length = 200;
    if (added > 0) {
      localStorage.setItem(REC_KEY, JSON.stringify(cloudRecs));
      fetch(`${NPOINT_BASE}/${id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cloudRecs) }).catch(() => {});
    } else {
      localStorage.setItem(REC_KEY, JSON.stringify(cloudRecs));
    }
    const el = document.getElementById("sync-status");
    if (el) { el.textContent = "☁️ 已同步 " + new Date().toLocaleTimeString(); el.style.color = "#059669"; }
    return cloudRecs;
  } catch (e) {
    console.warn("syncDownload failed", e);
    const el = document.getElementById("sync-status");
    if (el) { el.textContent = "☁️ 同步失敗（離線）"; el.style.color = "#dc2626"; }
    return null;
  }
}
function pad2(n) { return n < 10 ? "0" + n : "" + n; }
function fmtTime(ts) {
  const d = new Date(ts);
  return `${pad2(d.getMonth() + 1)}/${pad2(d.getDate())} ${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
}

async function renderRecords() {
  const syncId = localStorage.getItem(SYNC_KEY);
  if (syncId) {
    const statusEl = document.getElementById("sync-status");
    if (statusEl) { statusEl.textContent = "☁️ 同步中…"; statusEl.style.color = "#64748b"; }
    await syncDownload();
  }
  const recs = loadRecords();
  const list = $("records-list");
  list.innerHTML = "";
  const syncCodeEl = document.getElementById("sync-code");
  if (syncCodeEl) syncCodeEl.textContent = syncId || "（尚未建立）";
  const syncInput = document.getElementById("sync-input");
  if (syncInput && !syncInput.value) syncInput.placeholder = syncId ? "輸入他班同步碼" : "貼上同步碼";
  if (recs.length === 0) {
    list.innerHTML = '<li class="empty-records">還沒有任何成績紀錄。</li>';
    return;
  }
  recs.forEach((r, i) => {
    const li = document.createElement("li");
    li.className = "records-item";
    li.innerHTML =
      `<span class="rn">${r.name || "（未署名）"}</span>` +
      `<span class="rm">${r.mode || ""}${r.range ? "・" + r.range : ""}・${r.total} 題</span>` +
      `<span class="rs">${fmtScore(r.score)} 分</span>` +
      `<span class="rd">${fmtTime(r.ts)}</span>` +
      `<button class="rdel" title="刪除此筆紀錄">✕</button>`;
    li.querySelector(".rdel").addEventListener("click", (e) => {
      e.stopPropagation();
      if (confirm(`確定刪除 ${r.name || "（未署名）"} ${fmtTime(r.ts)} 的成績？`)) {
        deleteRecord(i);
      }
    });
    li.addEventListener("click", () => openRecordDetail(i));
    list.appendChild(li);
  });
}

function openRecordDetail(i) {
  const recs = loadRecords();
  const r = recs[i];
  if (!r) return;
  $("rd-title").textContent = `${r.name || "（未署名）"}・${r.mode || ""}${r.range ? "・" + r.range : ""}・${fmtScore(r.score)} 分`;
  $("rd-sub").textContent = `${r.total} 題・${r.range || ""}・${fmtTime(r.ts)}`;
  const w = r.wrong || [];
  const list = $("rd-list");
  list.innerHTML = "";
  if (w.length === 0) {
    list.innerHTML = '<li class="empty-records">這份紀錄沒有答錯的題目。</li>';
  } else {
    w.forEach(x => {
      const li = document.createElement("li");
      li.className = "review-item";
      if (x.type === "subject") {
        const ans = x.q.answerText || (Array.isArray(x.q.answer) ? x.q.answer.map(idx => String.fromCharCode(65 + idx)).join("、") : String.fromCharCode(65 + x.q.answer));
        li.innerHTML = `<span class="rt">${x.unit}</span><span class="w">${x.q.q}</span>` +
          `<div class="sol" style="display:none; color:#475569; font-size:.85rem; margin-top:4px;">正解：${ans}<br>${x.q.solution || ""}</div>`;
        const btn = document.createElement("button");
        btn.className = "spk";
        btn.textContent = "🔍";
        btn.title = "看解析";
        btn.addEventListener("click", () => {
          const sol = li.querySelector(".sol");
          sol.style.display = sol.style.display === "none" ? "block" : "none";
        });
        li.appendChild(btn);
      } else {
        const tag = { listen: "聽音", en2zh: "英中", zh2en: "中英", sentence: "句子" }[x.type] || "單字";
        li.innerHTML = `<span class="rt">${tag}</span><span class="w">${x.base}</span><span class="c">${x.zh}</span>`;
        const spk = document.createElement("button");
        spk.className = "spk";
        spk.textContent = "🔊";
        spk.addEventListener("click", () => speak(x.base));
        li.appendChild(spk);
      }
      list.appendChild(li);
    });
  }
  const rep = $("rd-replay");
  rep.style.display = w.length > 0 ? "" : "none";
  rep.dataset.idx = i;
  show("screen-record-detail");
}

function startReviewFromRecord(i) {
  const recs = loadRecords();
  const r = recs[i];
  if (!r || !r.wrong || r.wrong.length === 0) return;
  lastReviewIdx = i;
  qIndex = 0; score = 0; wrong = [];
  reviewMode = true;
  questions = r.wrong.map(x => {
    if (x.type === "subject") return { type: "subject", q: x.q, unit: x.unit };
    return {
      type: x.type,
      snap: x.type === "sentence"
        ? { base: x.base, zh: x.zh, s: x.s, blank: x.blank }
        : { base: x.base, zh: x.zh }
    };
  });
  show("screen-quiz");
  renderQuestion();
}

$("records-btn").addEventListener("click", () => {
  renderRecords();
  show("screen-records");
});
$("records-home-btn").addEventListener("click", () => show("screen-home"));
$("rd-home-btn").addEventListener("click", () => show("screen-records"));
$("rd-replay").addEventListener("click", () => {
  const i = parseInt($("rd-replay").dataset.idx, 10);
  if (!isNaN(i)) { primeSpeech(); startReviewFromRecord(i); }
});
$("clear-records-btn").addEventListener("click", () => {
  if (confirm("確定要清空本機成績紀錄嗎？（雲端仍保留）")) {
    localStorage.removeItem(REC_KEY);
    renderRecords();
  }
});
$("create-sync-btn")?.addEventListener("click", async () => {
  const btn = $("create-sync-btn");
  const old = btn.textContent;
  btn.textContent = "建立中…"; btn.disabled = true;
  try {
    localStorage.removeItem(SYNC_KEY);
    const id = await getSyncId(true);
    if (id) {
      await syncUpload();
      alert("已建立同步碼：\n" + id + "\n\n請複製並貼到其他 iPad 的「貼上同步碼」後按加入。");
      renderRecords();
    } else throw new Error("建立失敗");
  } catch (e) { alert("建立失敗：" + e.message); }
  finally { btn.textContent = old; btn.disabled = false; }
});
$("copy-sync-btn")?.addEventListener("click", async () => {
  const id = localStorage.getItem(SYNC_KEY);
  if (!id) { alert("尚未建立同步碼，請先按「建立同步碼」"); return; }
  try { await navigator.clipboard.writeText(id); alert("已複製同步碼"); } catch (e) { prompt("請手動複製同步碼：", id); }
});
$("join-sync-btn")?.addEventListener("click", async () => {
  const input = $("sync-input");
  const id = (input?.value || "").trim();
  if (!id) { alert("請貼上同步碼"); return; }
  try {
    const res = await fetch(`${NPOINT_BASE}/${id}`);
    if (!res.ok) throw new Error("同步碼無效或不存在");
    await res.json();
    localStorage.setItem(SYNC_KEY, id);
    input.value = "";
    alert("已加入同步碼，正在合併成績…");
    await syncDownload();
    renderRecords();
  } catch (e) { alert("加入失敗：" + e.message); }
});
$("manual-sync-btn")?.addEventListener("click", async () => {
  const btn = $("manual-sync-btn");
  const old = btn.textContent;
  btn.textContent = "同步中…"; btn.disabled = true;
  try {
    await syncDownload();
    await syncUpload();
    renderRecords();
  } finally { btn.textContent = old; btn.disabled = false; }
});
$("export-btn")?.addEventListener("click", () => {
  const recs = loadRecords();
  if (recs.length === 0) { alert("沒有可匯出的紀錄"); return; }
  const blob = new Blob([JSON.stringify(recs, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vocab_records_" + new Date().toISOString().slice(0, 10) + ".json";
  a.click();
  URL.revokeObjectURL(url);
});
$("import-btn")?.addEventListener("click", () => { $("import-file")?.click(); });
$("import-file")?.addEventListener("change", async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const text = await file.text();
    const data = JSON.parse(text);
    if (!Array.isArray(data)) throw new Error("格式錯誤");
    const local = loadRecords();
    const seen = new Set(local.map(r => `${r.ts}-${r.name}-${r.score}-${r.total}`));
    let added = 0;
    for (const r of data) {
      const key = `${r.ts}-${r.name}-${r.score}-${r.total}`;
      if (!seen.has(key)) { local.push(r); added++; }
    }
    local.sort((a, b) => b.ts - a.ts);
    if (local.length > 200) local.length = 200;
    localStorage.setItem(REC_KEY, JSON.stringify(local));
    alert(`已匯入 ${added} 筆新紀錄（共 ${local.length} 筆）`);
    if (localStorage.getItem(SYNC_KEY)) await syncUpload();
    renderRecords();
  } catch (err) { alert("匯入失敗：" + err.message); }
  finally { e.target.value = ""; }
});

$("qr-btn").addEventListener("click", () => {
  $("qr-url").textContent = location.href;
  show("screen-qr");
});
$("qr-home-btn").addEventListener("click", () => show("screen-home"));

$("retry-btn").addEventListener("click", () => {
  primeSpeech();
  if (reviewMode && lastReviewIdx >= 0) startReviewFromRecord(lastReviewIdx);
  else startQuiz();
});
$("home-btn").addEventListener("click", () => show("screen-home"));
