"use strict";
// ===== 單字大冒險：自由闖關 + 寵物養成 + 例句挑戰 + 成就徽章 =====

const $ = id => document.getElementById(id);
const rand = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rand(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuffle(a).slice(0, n);

// ---------- 世界設定 ----------
const THEMES = [
  { name: "迷霧沼澤", mons: ["🐸", "🐌", "🦎"], boss: "🐊", color: "linear-gradient(135deg,#059669,#34d399)" },
  { name: "蝙蝠洞窟", mons: ["🦇", "🕷️", "🐀"], boss: "🧛", color: "linear-gradient(135deg,#4b5563,#9ca3af)" },
  { name: "狼嚎森林", mons: ["🐺", "🦉", "🐻"], boss: "🦍", color: "linear-gradient(135deg,#166534,#4ade80)" },
  { name: "野豬草原", mons: ["🐗", "🐂", "🦬"], boss: "🦏", color: "linear-gradient(135deg,#a16207,#facc15)" },
  { name: "毒蠍沙漠", mons: ["🦂", "🐍", "🦅"], boss: "🐫", color: "linear-gradient(135deg,#c2410c,#fdba74)" },
  { name: "幽靈古堡", mons: ["👻", "💀", "🦇"], boss: "🧟", color: "linear-gradient(135deg,#5b21b6,#a78bfa)" },
  { name: "恐龍山谷", mons: ["🦕", "🦖", "🐢"], boss: "🦖", color: "linear-gradient(135deg,#15803d,#a3e635)" },
  { name: "深海迷宮", mons: ["🐙", "🦑", "🐡"], boss: "🦈", color: "linear-gradient(135deg,#1d4ed8,#38bdf8)" },
  { name: "冰雪王國", mons: ["🐧", "🦭", "⛄"], boss: "🐻‍❄️", color: "linear-gradient(135deg,#0e7490,#a5f3fc)" },
  { name: "龍之火山", mons: ["🔥", "🦎", "🐲"], boss: "🐉", color: "linear-gradient(135deg,#b91c1c,#fb923c)" },
];
const FINAL_THEME = { name: "魔王城", mons: ["👹"], boss: "😈", color: "linear-gradient(135deg,#7f1d1d,#f43f5e)" };

// ===== 教材 → 小範圍 =====
const BOOKS = [
  { name: "🎙️ 空中英語教室", sections: [
    { id: "DEC1", label: "12月・第 1 頁 🆕", units: ["DEC1"] },
    { id: "DEC2", label: "12月・第 2 頁 🆕", units: ["DEC2"] },
    { id: "DEC-ALL", label: "12月・整月總複習", units: ["DEC1", "DEC2"], final: true },
    { id: "NOV1", label: "11月・第 1 頁", units: ["NOV1"] },
    { id: "NOV2", label: "11月・第 2 頁", units: ["NOV2"] },
    { id: "NOV-ALL", label: "11月・整月總複習", units: ["NOV1", "NOV2"], final: true },
  ] },
  { name: "📘 Level 4 課本", sections: ["17", "16", "15", "14", "13", "12", "11", "10", "09", "08", "07", "06", "05"].flatMap(u => [
    { id: u, label: `Unit ${u}${Number(u) >= 15 ? " 🆕" : ""}`, units: [u] },
    { id: u + "-ext", label: `Unit ${u} 延伸單字`, units: [u + "-ext"], extra: true },
  ]) },
];

const SEC = {};
BOOKS.forEach(b => {
  b.sections = b.sections.filter(s => s.units.every(u => typeof WORDS_BY_UNIT !== "undefined" && (WORDS_BY_UNIT[u] || []).length));
  let t = 0;
  b.sections.forEach(s => {
    s.theme = s.final ? FINAL_THEME : THEMES[(s.extra ? Math.max(0, t - 1) : t++) % THEMES.length];
    s.words = s.units.flatMap(u => WORDS_BY_UNIT[u]).slice(s.from || 0, s.to || undefined);
    SEC[s.id] = s;
  });
});

const STAGE_SIZE = 8;
const BOSS_SIZE = 10;
const FINAL_SIZE = 15;
const CHEST_PRICE = 150;
const DAILY_GOAL = 15;

// ---------- 寵物夥伴 ----------
const PETS = {
  dragon:  { name: "小火龍",   stages: ["🥚", "🐣", "🦎", "🐉"], lines: ["一起背單字變超強！", "噴火啦！再背幾個字！", "好強！我們快進化了！", "傳說神龍守護你！"] },
  unicorn: { name: "獨角獸",   stages: ["🥚", "🐴", "🦄", "🌟"], lines: ["魔法力量準備好了！", "閃閃發光的一天！", "彩虹跑道全力衝刺！", "神聖獨角獸為你加油！"] },
  fox:     { name: "智慧小狐", stages: ["🥚", "🦊", "🦊", "👑"], lines: ["聰明的勇者你好呀！", "連擊起來超帥的！", "單字全都記在腦袋裡囉！", "狐狸王就是你！"] },
  cat:     { name: "太空貓咪", stages: ["🥚", "🐱", "🦁", "🚀"], lines: ["喵～今天要玩哪一關？", "喵嗚！節奏剛剛好！", "百獸之王模式啟動！", "宇宙貓咪衝向滿分！"] },
};
const PET_KEYS = Object.keys(PETS);
function petStage(xp) { return xp >= 350 ? 3 : xp >= 150 ? 2 : xp >= 50 ? 1 : 0; }
function petNextXp(xp) { return xp >= 350 ? 350 : xp >= 150 ? 350 : xp >= 50 ? 150 : 50; }

// ---------- 裝備 ----------
const RARITY = {
  common: { name: "普通", w: 60, dup: 25 },
  rare:   { name: "稀有", w: 28, dup: 45 },
  epic:   { name: "史詩", w: 10, dup: 90 },
  legend: { name: "傳說", w: 2,  dup: 180 },
};
const SLOTS = { weapon: "武器", helmet: "頭盔", armor: "護甲", pet: "隨行寵" };
const ITEMS = [
  { id: "w1", slot: "weapon", r: "common", e: "🪵", n: "木棒",       s: { atk: 3 } },
  { id: "w2", slot: "weapon", r: "common", e: "🗡️", n: "鐵匕首",     s: { atk: 6 } },
  { id: "w3", slot: "weapon", r: "rare",   e: "🏹", n: "獵人之弓",   s: { atk: 10 } },
  { id: "w4", slot: "weapon", r: "epic",   e: "🔨", n: "雷神之鎚",   s: { atk: 15 } },
  { id: "w5", slot: "weapon", r: "legend", e: "⚔️", n: "星光雙劍",   s: { atk: 22, luck: 1 } },
  { id: "h1", slot: "helmet", r: "common", e: "🧢", n: "冒險帽",     s: { scroll: 1 } },
  { id: "h2", slot: "helmet", r: "rare",   e: "⛑️", n: "騎士頭盔",   s: { atk: 3, shield: 1 } },
  { id: "h3", slot: "helmet", r: "epic",   e: "🎩", n: "魔術師帽",   s: { scroll: 2, atk: 4 } },
  { id: "h4", slot: "helmet", r: "legend", e: "👑", n: "勇者王冠",   s: { atk: 6, luck: 2 } },
  { id: "a1", slot: "armor",  r: "common", e: "👕", n: "布衣",       s: { shield: 1 } },
  { id: "a2", slot: "armor",  r: "rare",   e: "🥋", n: "武道服",     s: { shield: 2, atk: 2 } },
  { id: "a3", slot: "armor",  r: "epic",   e: "🛡️", n: "鋼鐵大盾",   s: { shield: 3, atk: 3 } },
  { id: "a4", slot: "armor",  r: "legend", e: "🐲", n: "龍鱗戰甲",   s: { shield: 4, atk: 6 } },
  { id: "p1", slot: "pet",    r: "common", e: "🐥", n: "小雞嗶嗶",   s: { scroll: 1 } },
  { id: "p2", slot: "pet",    r: "common", e: "🐱", n: "貓咪喵喵",   s: { luck: 1 } },
  { id: "p3", slot: "pet",    r: "rare",   e: "🦊", n: "聰明狐狸",   s: { scroll: 1, luck: 1 } },
  { id: "p4", slot: "pet",    r: "epic",   e: "🦄", n: "彩虹獨角獸", s: { scroll: 2, luck: 1 } },
  { id: "p5", slot: "pet",    r: "legend", e: "🐉", n: "火龍寶寶",   s: { scroll: 2, luck: 2, atk: 6 } },
];
const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));
const STAT_NAMES = { atk: "⚔️ 攻擊", shield: "🛡️ 能量護盾", scroll: "📜 提示卷軸", luck: "🍀 幸運" };
const statText = s => Object.entries(s).filter(([k]) => STAT_NAMES[k]).map(([k, v]) => `${STAT_NAMES[k].split(" ")[0]}+${v}`).join(" ");

// ---------- 成就徽章（每個解鎖獎勵 +50 金幣） ----------
const ACHIEVEMENTS = [
  { id: "first_win",   e: "🐣", n: "初試啼聲",   d: "完成第 1 次單字闖關",          check: () => Object.keys(P.stars || {}).length >= 1 },
  { id: "combo_10",    e: "🔥", n: "連擊大師",   d: "單局達成 8 連擊以上",          check: ctx => ctx && ctx.maxCombo >= 8 },
  { id: "zap_3star",   e: "⚡", n: "閃電快手",   d: "在閃電配對拿到 3 顆星",        check: ctx => ctx && ctx.kind === "zap" && ctx.stars === 3 },
  { id: "cloze_win",   e: "📝", n: "語感達人",   d: "完成 1 次例句挑戰模式",        check: ctx => ctx && ctx.kind === "cloze" },
  { id: "boss_win",    e: "👑", n: "魔王剋星",   d: "完成任一隨機或整月總挑戰",      check: ctx => ctx && ctx.boss },
  { id: "revenge_win", e: "🧠", n: "復仇成功",   d: "完成 1 次錯題／星號複習關",     check: ctx => ctx && ctx.revenge },
  { id: "pet_lv2",     e: "🐉", n: "進化夥伴",   d: "將寵物養成進化到 Lv.2 以上",    check: () => petStage(P.pet.xp) >= 1 },
  { id: "gear_6",      e: "💎", n: "裝備收藏家", d: "收集滿 6 件不同的裝備",         check: () => (P.items || []).length >= 6 },
];

// ---------- 存檔 ----------
const SAVE_PREFIX = "wordhero_";
const LAST_KEY = "wordhero_last";
let P = null;

function newSave(name) {
  return {
    name, gold: 0, xp: 0, lvl: 1, stars: {}, items: [], eq: {},
    streak: { last: "", n: 0 }, wrong: {},
    pet: { type: "dragon", xp: 0 },
    daily: { date: "", count: 0, claimed: false },
    pity: 0,
    ach: []
  };
}
function load(name) {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_PREFIX + name));
    if (d) {
      const base = newSave(name);
      const merged = Object.assign(base, d);
      merged.pet = Object.assign(base.pet, d.pet || {});
      merged.daily = Object.assign(base.daily, d.daily || {});
      merged.ach = Array.isArray(d.ach) ? d.ach : [];
      return merged;
    }
  } catch (e) {}
  return newSave(name);
}
function save() {
  try {
    localStorage.setItem(SAVE_PREFIX + P.name, JSON.stringify(P));
    localStorage.setItem(LAST_KEY, P.name);
    localStorage.setItem("vocab_last_name", P.name);
  } catch (e) {}
}

function checkAchievements(ctx) {
  P.ach = P.ach || [];
  const newly = [];
  ACHIEVEMENTS.forEach(a => {
    if (!P.ach.includes(a.id) && a.check(ctx)) {
      P.ach.push(a.id);
      P.gold += 50;
      newly.push(a);
    }
  });
  return newly;
}

function stats() {
  const s = { atk: 12 + (P.lvl - 1) * 3, shield: 1, scroll: 2, luck: 0 };
  Object.values(P.eq).forEach(id => {
    const it = ITEM[id];
    if (it) for (const k in it.s) { if (s[k] !== undefined) s[k] += it.s[k]; }
  });
  return s;
}
const xpNeed = lvl => 80 + lvl * 40;
const today = () => new Date().toLocaleDateString("sv");
function syncDaily() {
  const t = today();
  if (!P.daily || P.daily.date !== t) P.daily = { date: t, count: 0, claimed: false };
}

// ---------- 音效 / 發音（與主測驗站共用偏好設定） ----------
let AC = null;
let sfxOn = true;
let speechRate = 0.85;
try {
  const savedSfx = localStorage.getItem("vocab_sfx_on");
  if (savedSfx !== null) sfxOn = savedSfx !== "0";
  const savedRate = parseFloat(localStorage.getItem("vocab_speech_rate"));
  if (savedRate === 0.72 || savedRate === 0.85) speechRate = savedRate;
} catch (e) {}

function toggleGameSfx() {
  sfxOn = !sfxOn;
  try { localStorage.setItem("vocab_sfx_on", sfxOn ? "1" : "0"); } catch (e) {}
  if (P) renderHud();
  toast(sfxOn ? "🔔 音效已開啟" : "🔕 音效已靜音（點喇叭仍可發音）");
}

function beep(notes) {
  if (!sfxOn) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    notes.forEach(([f, d, type]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || "square"; o.frequency.value = f;
      g.gain.setValueAtTime(.07, t); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d); t += d * .8;
    });
  } catch (e) {}
}
const SFX = {
  hit:  () => beep([[660, .08], [880, .1]]),
  crit: () => beep([[660, .07], [990, .07], [1320, .14]]),
  hurt: () => beep([[220, .12, "triangle"], [160, .15, "triangle"]]),
  win:  () => beep([[523, .12], [659, .12], [784, .12], [1047, .3]]),
  loot: () => beep([[784, .08, "triangle"], [988, .08, "triangle"], [1175, .08, "triangle"], [1568, .25, "triangle"]]),
};
function pickVoice() {
  const v = speechSynthesis.getVoices();
  return v.find(x => /en[-_]US/i.test(x.lang) && /Samantha|Google|Microsoft/i.test(x.name)) || v.find(x => /^en/i.test(x.lang));
}
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US"; u.rate = speechRate;
  const v = pickVoice(); if (v) u.voice = v;
  setTimeout(() => { try { speechSynthesis.speak(u); } catch (e) {} }, 50);
}
if ("speechSynthesis" in window) speechSynthesis.getVoices();

function toast(msg) {
  const t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 2000);
}
function show(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- 登入 ----------
function login() {
  const name = $("login-name").value.trim();
  if (!name) { toast("請輸入名字"); return; }
  P = load(name); save(); showMap();
}
function logout() { P = null; $("login-name").value = ""; show("s-login"); }

// ---------- 關卡資料 & 跨模式錯題/星號整合 ----------
function secWords(id) { return SEC[id].words; }
function stageCount(id) { return SEC[id].final ? 0 : Math.ceil(secWords(id).length / STAGE_SIZE); }
function stageWords(id, idx) { return secWords(id).slice(idx * STAGE_SIZE, (idx + 1) * STAGE_SIZE); }
const sKey = (id, idx) => `${id}-${idx}`;

function getExternalWeakSet() {
  const weak = new Set();
  if (!P || !P.name) return weak;
  try {
    const stars = JSON.parse(localStorage.getItem("vocab_stars_" + P.name)) || [];
    stars.forEach(en => weak.add(en));
  } catch (e) {}
  try {
    const recs = JSON.parse(localStorage.getItem("vocab_quiz_records")) || [];
    const correct = JSON.parse(localStorage.getItem("correct_" + P.name)) || {};
    const wCount = {};
    recs.forEach(r => {
      if (r.name !== P.name || !Array.isArray(r.wrong)) return;
      r.wrong.forEach(w => {
        if (w.type !== "subject" && w.base) wCount[w.base] = (wCount[w.base] || 0) + 1;
      });
    });
    for (const [en, cnt] of Object.entries(wCount)) {
      if (cnt - Math.floor((correct[en] || 0) / 3) > 0) weak.add(en);
    }
  } catch (e) {}
  return weak;
}

function unitWrongWords(id) {
  const extWeak = getExternalWeakSet();
  return secWords(id).filter(w => (P.wrong[w[0]] || 0) > 0 || extWeak.has(w[0]));
}

// ---------- 地圖 ----------
function renderHud() {
  const need = xpNeed(P.lvl);
  const st = P.streak.last === today() || isYesterday(P.streak.last) ? P.streak.n : 0;
  $("hud").innerHTML = `
    <div class="hero-mini">🧒</div>
    <div class="who"><b>${esc(P.name)}</b> <span style="opacity:.8">Lv.${P.lvl}・⚔️${stats().atk}</span>
      <div class="xpbar"><i style="width:${Math.min(100, P.xp / need * 100)}%"></i></div></div>
    <span class="pill">🔥 ${st} 天</span>
    <span class="pill">💰 ${P.gold}</span>
    <button class="pill-btn" onclick="toggleGameSfx()" title="切換音效">${sfxOn ? "🔔" : "🔕"}</button>`;
  renderCompanion();
}

function renderCompanion() {
  syncDaily();
  const pet = PETS[P.pet.type] || PETS.dragon;
  const stg = petStage(P.pet.xp);
  const nxt = petNextXp(P.pet.xp);
  const petPct = stg === 3 ? 100 : Math.min(100, Math.round(P.pet.xp / nxt * 100));

  const dPct = Math.min(100, Math.round(P.daily.count / DAILY_GOAL * 100));
  const canClaim = P.daily.count >= DAILY_GOAL && !P.daily.claimed;
  const dailyBtn = P.daily.claimed
    ? `<button class="daily-btn" style="background:#ffffff22;color:#cbd5e1;" disabled>✅ 今日寶箱已領取</button>`
    : canClaim
      ? `<button class="daily-btn btn gold" onclick="claimDaily()">🎁 領取每日寶箱！</button>`
      : `<div style="font-size:.78rem;color:#e0e7ff;">再背 ${DAILY_GOAL - P.daily.count} 個單字就能開每日寶箱！</div>`;

  $("companion-bar").innerHTML = `
    <div class="pet-card">
      <div class="pet-row">
        <div class="pet-avatar" id="pet-avatar" onclick="petTouch()" title="摸摸寵物">${pet.stages[stg]}</div>
        <div class="pet-info">
          <div class="pet-title">
            <span>${pet.name} Lv.${stg + 1}</span>
            <button class="pet-switch" onclick="switchPet()">換夥伴</button>
          </div>
          <div class="pet-say" id="pet-say">${pet.lines[stg]}</div>
          <div class="xpbar" style="margin-top:6px;"><i style="width:${petPct}%;background:#fbbf24;"></i></div>
        </div>
      </div>
    </div>
    <div class="daily-card">
      <div class="daily-head"><span>🎯 今日單字目標</span><span>${Math.min(P.daily.count, DAILY_GOAL)} / ${DAILY_GOAL}</span></div>
      <div class="daily-bar"><i style="width:${dPct}%"></i></div>
      ${dailyBtn}
    </div>`;
}

function petTouch() {
  const av = $("pet-avatar");
  if (av) { av.classList.remove("hop"); void av.offsetWidth; av.classList.add("hop"); }
  beep([[660, .06, "triangle"], [880, .08, "triangle"]]);
  const pet = PETS[P.pet.type] || PETS.dragon;
  const stg = petStage(P.pet.xp);
  const quotes = [pet.lines[stg], "摸摸頭！再玩一輪閃電配對吧！", "每背一個字我就長大一點點！", "你今天超棒的！"];
  const say = $("pet-say");
  if (say) say.textContent = quotes[rand(quotes.length)];
}

function switchPet() {
  const idx = (PET_KEYS.indexOf(P.pet.type) + 1) % PET_KEYS.length;
  P.pet.type = PET_KEYS[idx];
  save();
  renderCompanion();
  beep([[523, .06, "triangle"], [784, .09, "triangle"]]);
}

function claimDaily() {
  syncDaily();
  if (P.daily.count < DAILY_GOAL || P.daily.claimed) return;
  P.daily.claimed = true;
  P.gold += 80;
  const it = rollItem(stats().luck + 1, "rare");
  const note = grantItem(it);
  checkAchievements(null);
  save();
  SFX.loot();
  renderHud();
  $("mm-title").textContent = "🎁 每日寶箱大獎！";
  $("mm-sub").textContent = "每日 15 字達標：💰 +80 金幣 ＋ 裝備！";
  $("mm-grid").innerHTML = `<div style="grid-column:1/-1">${lootHtml(it, note)}</div>`;
  $("mode-modal").classList.add("show");
}

function isYesterday(d) {
  if (!d) return false;
  const y = new Date(); y.setDate(y.getDate() - 1);
  return d === y.toLocaleDateString("sv");
}

function showMap() {
  renderHud();
  const bi = Math.min(P.book || 0, BOOKS.length - 1);
  const book = BOOKS[bi];
  const tabs = `<div class="tabs">${BOOKS.map((b, i) =>
    `<button class="tab ${i === bi ? "on" : ""}" onclick="pickBook(${i})">${b.name}</button>`).join("")}</div>`;

  $("islands").innerHTML = tabs + book.sections.map(sec => {
    const isl = sec.theme, n = stageCount(sec.id);
    let earned = 0, html = "";
    for (let i = 0; i < n; i++) {
      const s = P.stars[sKey(sec.id, i)] || 0; earned += s;
      html += `<button class="stage" onclick="openModePicker('${sec.id}',${i})">
        <span>第 ${i + 1} 關</span><span class="st">${s ? "★".repeat(s) : "☆"}</span></button>`;
    }
    const bs = P.stars[sKey(sec.id, "B")] || 0; earned += bs;
    html += `<button class="stage boss" onclick="openModePicker('${sec.id}','B')">
      <span>${isl.boss} ${sec.final ? "總挑戰" : "隨機"}</span><span class="st">${bs ? "★".repeat(bs) : "10題"}</span></button>`;

    const wrongs = unitWrongWords(sec.id);
    if (wrongs.length > 0 && !sec.final) {
      html += `<button class="stage revenge" onclick="openModePicker('${sec.id}','R')" title="複習考試與遊戲中的錯題及星號收藏">
        <span>🔥 複習</span><span class="st">${wrongs.length}字</span></button>`;
    }

    const meta = sec.final
      ? `整月單字隨機 ${FINAL_SIZE} 題自由挑戰`
      : `${secWords(sec.id).length} 個單字・全部開放自由選`;
    return `<div class="island ${sec.extra ? "extra" : ""}" style="background:${isl.color}">
      <div class="ihead"><span class="iemoji">${sec.final ? isl.boss : isl.mons[0]}</span>
        <div><div class="iname">${sec.label}${sec.extra ? "（選玩）" : ""}</div>
        <div class="imeta">${meta}・⭐ ${earned} / ${(n + 1) * 3}</div></div></div>
      <div class="stages">${html}</div></div>`;
  }).join("");
  show("s-map");
}
function pickBook(i) { P.book = i; save(); showMap(); }

// ---------- 自由選玩法 Modal ----------
let pendingPick = null;
function openModePicker(unit, idx) {
  pendingPick = { unit, idx };
  const sec = SEC[unit];
  const label = idx === "B" ? (sec.final ? "整月總複習" : "隨機 10 題") : idx === "R" ? "弱點＆錯題複習" : `第 ${idx + 1} 關`;
  $("mm-title").textContent = `${sec.label}・${label}`;
  $("mm-sub").textContent = "選一個最喜歡的模式開始玩！";
  $("mm-grid").innerHTML = PLAY_MODES.map(m => `
    <button class="mp-card ${m.hot ? "hot" : ""}" onclick="launchPickedMode('${m.id}')">
      <span class="mp-e">${m.e}</span>
      <span><div class="mp-t">${m.n}${m.hot ? " 👍" : ""}</div><div class="mp-d">${m.d}</div></span>
    </button>`).join("");
  $("mode-modal").classList.add("show");
}
function closeModePicker() {
  $("mode-modal").classList.remove("show");
  pendingPick = null;
}
function launchPickedMode(kind) {
  if (!pendingPick) return;
  const { unit, idx } = pendingPick;
  closeModePicker();
  startStage(unit, idx, kind);
}

// ---------- 關卡啟動 ----------
let B = null;

function startStage(unit, idx, kind = "zap") {
  const sec = SEC[unit], isl = sec.theme;
  const boss = idx === "B";
  const revenge = idx === "R";
  const size = sec.final ? FINAL_SIZE : BOSS_SIZE;
  let words;
  if (revenge) words = sample(unitWrongWords(unit), Math.min(10, unitWrongWords(unit).length));
  else if (boss) words = sample(secWords(unit), Math.min(size, secWords(unit).length));
  else words = stageWords(unit, idx);
  if (!words.length) { toast("目前沒有題目"); return; }

  const S = stats();
  const bossMaxHp = words.length * 18;
  B = {
    unit, idx, boss, revenge, isl, sec, kind,
    queue: shuffle(words).map(w => ({ w, tries: 0 })),
    total: words.length, defeated: 0,
    shield: S.shield, scrolls: S.scroll, atk: S.atk, luck: S.luck,
    bossHp: bossMaxHp, bossMaxHp,
    combo: 0, maxCombo: 0, mistakes: 0, dmg: 0, missed: [],
    monster: boss ? isl.boss : isl.mons[(typeof idx === "number" ? idx : 0) % isl.mons.length],
    locked: false,
    skills: [], dmgMul: 1, goldMul: 1, guard: 0, eye: 0, critEvery: 3, chestSure: false,
    token: (B && B.token || 0) + 1,
  };
  if (MINI_KINDS.includes(kind)) { startMini(); return; }

  $("b-title").textContent = `${sec.label}・` + (boss ? (sec.final ? "😈 總魔王" : "👑 魔王") : revenge ? "🔥 復仇戰" : `第 ${idx + 1} 關`);
  const m = $("b-monster"); m.textContent = B.monster; m.className = "monster" + (boss ? " boss" : "");
  renderHero();
  renderArena();
  nextQuestion();
  show("s-battle");
}

function renderHero() {
  const g = slot => P.eq[slot] ? `<span class="gear g-${slot}">${ITEM[P.eq[slot]].e}</span>` : "";
  $("b-hero").innerHTML = `🧒${g("weapon")}${g("helmet")}${g("armor")}${g("pet")}`;
}

function renderArena() {
  $("b-hearts").textContent = `⚔️ ${B.atk}  🛡️ 護盾×${B.shield}`;
  if (B.boss) {
    $("b-mhp").style.width = Math.max(0, B.bossHp / B.bossMaxHp * 100) + "%";
    $("b-mleft").textContent = `魔王 HP ${Math.max(0, B.bossHp)} / ${B.bossMaxHp}`;
  } else {
    $("b-mhp").style.width = Math.max(0, (B.total - B.defeated) / B.total * 100) + "%";
    $("b-mleft").textContent = `剩 ${B.total - B.defeated} 隻怪物`;
  }
  $("b-combo").textContent = B.combo >= 2 ? `🔥 ${B.combo} 連擊！` : "";
  $("b-skills").innerHTML = B.skills.map(id => `<span title="${SKILL[id].n}">${SKILL[id].e}</span>`).join("");
}

function distractors(field, correct, n) {
  const pool = [...new Set(secWords(B.unit).map(w => w[field]).filter(x => x !== correct))];
  if (pool.length < n) {
    B.sec.units.forEach(u => (WORDS_BY_UNIT[u] || []).forEach(w => { if (w[field] !== correct && !pool.includes(w[field])) pool.push(w[field]); }));
  }
  if (pool.length < n && typeof WORDS !== "undefined") {
    for (const w of shuffle(WORDS)) {
      if (w[field] !== correct && !pool.includes(w[field])) {
        pool.push(w[field]);
        if (pool.length >= n) break;
      }
    }
  }
  return sample(pool, n);
}

// 跨單元查找例句（延伸單元自動回退至主單元與全庫，讓閃卡與例句挑戰皆能顯示完整例句）
function findSentence(en) {
  if (typeof SENTENCES_BY_UNIT === "undefined") return null;
  for (const u of B.sec.units) {
    const f = (SENTENCES_BY_UNIT[u] || []).find(s => s.base === en || s.blank === en);
    if (f) return f;
    const baseU = u.replace(/-ext$/, "");
    if (baseU !== u) {
      const fb = (SENTENCES_BY_UNIT[baseU] || []).find(s => s.base === en || s.blank === en);
      if (fb) return fb;
    }
  }
  if (typeof SENTENCES !== "undefined") {
    return SENTENCES.find(s => s.base === en || s.blank === en) || null;
  }
  return null;
}

// 跨單元查找 KK 音標
function kk(en) {
  if (typeof KK_BY_UNIT === "undefined") return "";
  for (const u of B.sec.units) if (KK_BY_UNIT[u] && KK_BY_UNIT[u][en]) return KK_BY_UNIT[u][en];
  for (const u in KK_BY_UNIT) if (KK_BY_UNIT[u][en]) return KK_BY_UNIT[u][en];
  return "";
}

function nextQuestion() {
  if (B.queue.length === 0) { endBattle(true); return; }
  B.locked = false;
  const item = B.queue[0];
  const [en, zh] = item.w;
  const types = ["en2zh", "zh2en", "listen"].filter(t => t !== item.lastType);
  const type = types[rand(types.length)];
  item.lastType = type;
  B.q = { type, en, zh, item };

  const box = $("b-q");
  const tools = `<div class="tools">
      <button class="btn ghost" id="b-scroll" onclick="useScroll()" ${B.scrolls ? "" : "disabled"}>📜 提示 ×${B.scrolls}</button>
      <span class="muted">${B.defeated + 1} / ${B.total}（鍵盤 1~4）</span></div>
    <div class="feedback" id="b-fb"></div>`;

  const isZh = type === "en2zh";
  const answer = isZh ? zh : en;
  const opts = shuffle([answer, ...distractors(isZh ? 1 : 0, answer, 3)]);
  B.q.answer = answer;

  let head = "";
  if (type === "en2zh") head = `<div class="qtype">這個單字是什麼意思？</div><div class="qmain">${esc(en)}</div><div class="qsub">${esc(kk(en))} <button class="btn ghost" style="padding:4px 10px" onclick="speak('${esc(en).replace(/'/g, "\\'")}')">🔊</button></div>`;
  if (type === "zh2en") head = `<div class="qtype">選出正確的英文</div><div class="qmain zh">${esc(zh)}</div><div class="qsub"></div>`;
  if (type === "listen") head = `<div class="qtype">聽聽看，是哪個單字？</div><button class="speaker" onclick="speak(B.q.en)">🔊</button>`;

  box.innerHTML = head + `<div class="choices">${opts.map((o, i) =>
    `<button class="choice" data-v="${esc(o)}" onclick="pick(this)">${i + 1}. ${esc(o)}</button>`).join("")}</div>` + tools;
  if (type !== "zh2en") speak(en);

  if (B.eye > 0) {
    B.eye--;
    const wrongs = [...box.querySelectorAll(".choice")].filter(c => c.dataset.v !== answer);
    if (wrongs.length) wrongs[rand(wrongs.length)].classList.add("gone");
  }
}

const norm = s => String(s).toLowerCase().replace(/\(.*?\)/g, "").replace(/[’‘]/g, "'").replace(/[^a-z' -]/g, "").replace(/\s+/g, " ").trim();
function typedOk(input, answer) {
  const a = norm(input);
  return !!a && String(answer).split("/").some(x => norm(x) === a);
}

function pick(btn) {
  if (B.locked) return;
  const ok = btn.dataset.v === B.q.answer;
  document.querySelectorAll("#b-q .choice").forEach(c => {
    if (c.dataset.v === B.q.answer) c.classList.add("right");
  });
  if (!ok) btn.classList.add("wrong");
  resolve(ok);
}

function useScroll() {
  if (B.locked || !B.scrolls) return;
  B.scrolls--;
  $("b-scroll").textContent = `📜 提示 ×${B.scrolls}`;
  $("b-scroll").disabled = true;
  const choices = [...document.querySelectorAll("#b-q .choice:not(.gone)")].filter(c => c.dataset.v !== B.q.answer);
  if (choices.length) shuffle(choices).slice(0, 2).forEach(c => c.classList.add("gone"));
}

function floatText(text, cls, target) {
  const arena = $("arena"), r = target.getBoundingClientRect(), ar = arena.getBoundingClientRect();
  const f = document.createElement("div");
  f.className = "float " + cls; f.textContent = text;
  f.style.left = (r.left - ar.left + r.width / 2 - 24) + "px";
  f.style.top = (r.top - ar.top) + "px";
  arena.appendChild(f); setTimeout(() => f.remove(), 900);
}

function resolve(ok) {
  B.locked = true;
  const fb = $("b-fb"), hero = $("b-hero"), mon = $("b-monster");
  const item = B.queue.shift();
  if (ok) {
    B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
    const crit = B.combo % B.critEvery === 0;
    const dmg = Math.round((B.atk * (crit ? 2 : 1) + rand(4)) * B.dmgMul);
    B.dmg += dmg;
    B.defeated++;
    if (B.boss) B.bossHp -= dmg;
    const overkill = !B.boss && dmg >= 25;
    if (overkill) P.gold += 2;

    hero.classList.add("lunge"); setTimeout(() => hero.classList.remove("lunge"), 180);
    mon.classList.remove("shake"); void mon.offsetWidth; mon.classList.add("shake");
    floatText((crit ? "暴擊 " : overkill ? "秒殺 " : "") + dmg, (crit || overkill) ? "crit" : "", mon);
    crit ? SFX.crit() : SFX.hit();
    fb.className = "feedback show ok";
    fb.innerHTML = `✅ ${overkill ? "💥 一擊秒殺（金幣+2）！" : "答對了！"} ${esc(B.q.en)} = ${esc(B.q.zh)}`;
    if (B.q.type === "zh2en") speak(B.q.en);
    renderArena();

    const tk = B.token;
    setTimeout(() => {
      if (B.token !== tk) return;
      if ((B.boss && B.bossHp <= 0) || B.defeated >= B.total || B.queue.length === 0) endBattle(true);
      else if (B.defeated % SKILL_EVERY === 0) showSkillPick();
      else nextQuestion();
    }, 950);
  } else {
    if (B.guard > 0) { B.guard--; toast("🔗 連擊護符生效，連擊沒有中斷！"); } else B.combo = 0;
    B.mistakes++;
    item.tries++;
    if (!B.missed.some(w => w[0] === item.w[0])) B.missed.push(item.w);
    B.queue.splice(Math.min(B.queue.length, 2 + rand(2)), 0, item);
    hero.classList.remove("hurt"); void hero.offsetWidth; hero.classList.add("hurt");
    let note = "";
    if (B.shield > 0) { B.shield--; floatText("🛡️ 擋住了", "miss", hero); note = "護盾擋下了攻擊！"; }
    else { floatText("⚡ 記住它", "miss", hero); note = "沒關係！等一下再打回來！"; }
    SFX.hurt();
    speak(B.q.en);
    fb.className = "feedback show no";
    fb.innerHTML = `💡 ${note}<br>正確答案：<b>${esc(B.q.en)}</b> = ${esc(B.q.zh)}
      <div style="height:10px"></div><button class="btn full" id="b-continue-btn" onclick="nextQuestion()">記住了，繼續戰鬥 ▶（Enter）</button>`;
    renderArena();
  }
}

function quitBattle() {
  if (confirm("確定要離開這一關回到地圖嗎？")) {
    if (B) B.token++;
    try { speechSynthesis.cancel(); } catch (e) {}
    $("skill-modal").classList.remove("show");
    showMap();
  }
}

// 鍵盤快捷鍵（勇者對決 / 例句挑戰 1~4 作答、Enter 繼續；閃卡暖身 空白鍵翻面、左右鍵分類）
document.addEventListener("keydown", e => {
  const tag = (e.target && e.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  if ($("s-battle").classList.contains("active") && B) {
    if (e.key === "Enter" && $("b-continue-btn")) {
      e.preventDefault();
      nextQuestion();
      return;
    }
    if (!B.locked) {
      const k = { "1": 0, "2": 1, "3": 2, "4": 3 }[e.key];
      if (k !== undefined) {
        const opts = document.querySelectorAll("#b-q .choice:not(.gone)");
        if (opts[k]) { e.preventDefault(); opts[k].click(); }
      }
    }
    return;
  }

  if ($("s-mini").classList.contains("active") && B) {
    if (B.kind === "cloze") {
      if (e.key === "Enter" && B.locked && document.querySelector("#cz-fb button")) {
        e.preventDefault();
        renderCloze();
        return;
      }
      if (!B.locked) {
        const k = { "1": 0, "2": 1, "3": 2, "4": 3 }[e.key];
        if (k !== undefined) {
          const opts = document.querySelectorAll("#cz-choices .choice");
          if (opts[k]) { e.preventDefault(); opts[k].click(); }
        }
      }
    } else if (B.kind === "flash") {
      if (e.key === " ") { e.preventDefault(); flipGameCard(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); flashAgain(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); flashKnow(); }
    } else if (B.kind === "spell" && e.key === "Enter" && B.locked && document.querySelector("#sp-fb button")) {
      e.preventDefault();
      renderSpell();
    }
  }
});

// ---------- 結算 & 掉寶（含保底機制與成就檢測） ----------
function rollItem(luck, minRarity) {
  const unowned = ITEMS.filter(i => !P.items.includes(i.id));
  if (P.pity >= 2 && unowned.length > 0) {
    P.pity = 0;
    return sample(unowned, 1)[0];
  }
  const order = ["common", "rare", "epic", "legend"];
  const w = { common: RARITY.common.w, rare: RARITY.rare.w, epic: RARITY.epic.w + luck * 3, legend: RARITY.legend.w + luck * 1.5 };
  const min = order.indexOf(minRarity || "common");
  const allowed = order.filter((_, i) => i >= min);
  let total = allowed.reduce((a, r) => a + w[r], 0), x = Math.random() * total, r = allowed[0];
  for (const k of allowed) { if ((x -= w[k]) < 0) { r = k; break; } }
  return sample(ITEMS.filter(i => i.r === r), 1)[0];
}

function grantItem(it) {
  if (P.items.includes(it.id)) {
    P.pity = (P.pity || 0) + 1;
    const g = RARITY[it.r].dup;
    P.gold += g;
    return `（重複裝備換 💰${g}・保底累積 ${P.pity}/2）`;
  }
  P.pity = 0;
  P.items.push(it.id);
  if (!P.eq[it.slot] || rarityRank(ITEM[P.eq[it.slot]].r) < rarityRank(it.r)) { P.eq[it.slot] = it.id; return "（已自動裝備！）"; }
  return "（已放進背包）";
}

const rarityRank = r => ["common", "rare", "epic", "legend"].indexOf(r);
function lootHtml(it, note) {
  return `<div class="loot r-${it.r}"><div class="le">${it.e}</div>
    <div style="font-weight:900">${it.n}</div>
    <div class="t-${it.r}" style="font-weight:800">${RARITY[it.r].name}・${SLOTS[it.slot]}</div>
    <div class="muted">${statText(it.s)}</div><div class="muted">${note}</div></div>`;
}

function addXp(n) {
  P.xp += n; let ups = 0;
  while (P.xp >= xpNeed(P.lvl)) { P.xp -= xpNeed(P.lvl); P.lvl++; ups++; }
  return ups;
}

function endBattle() {
  const missedHtml = B.missed.length ? `<div class="missed"><b>📝 這次可以再聽一次的單字：</b>${B.missed.map(w =>
    `<div>🔊 <a href="#" onclick="speak('${esc(w[0]).replace(/'/g, "\\'")}');return false"><b>${esc(w[0])}</b></a> ${esc(w[1])}</div>`).join("")}</div>` : "";
  B.missed.forEach(w => { P.wrong[w[0]] = (P.wrong[w[0]] || 0) + 1; });

  // 復仇關做對的字：同步消減遊戲錯題與主測驗錯題權重
  const missedSet = new Set(B.missed.map(w => w[0]));
  if (B.revenge) {
    let cMap = {};
    try { cMap = JSON.parse(localStorage.getItem("correct_" + P.name)) || {}; } catch (e) {}
    secWords(B.unit).forEach(w => {
      if (!missedSet.has(w[0])) {
        if (P.wrong[w[0]]) delete P.wrong[w[0]];
        cMap[w[0]] = (cMap[w[0]] || 0) + 3;
      }
    });
    try { localStorage.setItem("correct_" + P.name, JSON.stringify(cMap)); } catch (e) {}
  }

  const stars = B.mistakes === 0 ? 3 : B.mistakes <= 2 ? 2 : 1;
  let first = false;
  if (!B.revenge) {
    const key = sKey(B.unit, B.idx);
    const prev = P.stars[key] || 0;
    first = !prev;
    P.stars[key] = Math.max(prev, stars);
  }

  const gold = Math.round((Math.round(B.dmg / 6) + stars * 12 + (B.boss ? 50 : 0) + (first ? 25 : 0)) * B.goldMul);
  P.gold += gold;
  const gainedXp = B.defeated * 10 + stars * 10;
  const ups = addXp(gainedXp);

  const oldPetStage = petStage(P.pet.xp);
  const petGain = B.defeated * 5;
  P.pet.xp += petGain;
  const newPetStage = petStage(P.pet.xp);
  const petEvolved = newPetStage > oldPetStage;

  syncDaily();
  P.daily.count += B.defeated;
  if (P.streak.last !== today()) { P.streak.n = isYesterday(P.streak.last) ? P.streak.n + 1 : 1; P.streak.last = today(); }

  const newAchs = checkAchievements({ kind: B.kind, stars, maxCombo: B.maxCombo, boss: B.boss, revenge: B.revenge });

  const dropChest = first || B.boss || B.chestSure || stars === 3 || Math.random() < .6;
  let chest = null;
  if (dropChest) chest = rollItem(B.luck + (stars === 3 ? 1 : 0), B.boss ? "rare" : "common");

  save();
  SFX.win();
  B.pendingChest = chest;

  const petInfo = PETS[P.pet.type] || PETS.dragon;
  const achBanner = newAchs.length
    ? `<div style="background:#fef3c7;border:2px solid #fbbf24;border-radius:14px;padding:10px;margin:10px 0;font-weight:800;color:#92400e;">
        🏆 解鎖新成就：${newAchs.map(a => `${a.e} ${a.n}（💰+50）`).join("、")}！
      </div>`
    : "";

  $("result-body").innerHTML = `<div class="big">${B.boss ? "👑" : "🎉"}</div>
    <h2>${B.boss ? `${B.sec.label} 挑戰完成！` : B.revenge ? "🔥 復仇特訓完成！" : "太棒了，過關！"}</h2>
    <div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? "" : "off"}">⭐</span>`).join("")}</div>
    <p class="muted">${stars === 3 ? "完美！一題都沒錯！" : stars === 2 ? "很棒！只錯了一點點" : "完成挑戰！下次拼三星！"}・最高 ${B.maxCombo} 連擊</p>
    <div class="rewards">
      <span>💰 +${gold}</span>
      <span>✨ 經驗 +${gainedXp}</span>
      <span>${petInfo.stages[newPetStage]} 寵物+${petGain}</span>
      ${ups ? `<span style="color:#16a34a">🆙 升到 Lv.${P.lvl}！</span>` : ""}
      ${petEvolved ? `<span style="color:#d97706">🌟 ${petInfo.name} 進化成 Lv.${newPetStage + 1}！</span>` : ""}
    </div>
    ${achBanner}
    ${missedHtml}
    <div id="chest-area">${chest ? `<div class="chest wiggle" onclick="openChest()">🎁</div><p class="muted">點寶箱打開！</p>` : `<p class="muted">再接再厲，三星過關必掉寶箱喔！</p>`}</div>
    <div class="row" style="margin-top:14px">
      <button class="btn ghost" onclick="showMap()">🗺️ 回地圖</button>
      <button class="btn gold" onclick="startStage(B.unit, B.idx, B.kind)">🔁 再玩一次</button>
      ${nextStageBtn()}
    </div>`;
  show("s-result");
}

function nextStageBtn() {
  if (B.boss || B.revenge) return "";
  const n = stageCount(B.unit);
  if (B.idx + 1 < n) return `<button class="btn" onclick="openModePicker('${B.unit}', ${B.idx + 1})">下一關 ▶</button>`;
  return `<button class="btn" onclick="openModePicker('${B.unit}', 'B')">👑 隨機挑戰</button>`;
}

function openChest() {
  const it = B.pendingChest; if (!it) return;
  B.pendingChest = null;
  const note = grantItem(it);
  const newAchs = checkAchievements(null);
  save(); SFX.loot();
  $("chest-area").innerHTML = lootHtml(it, note);
  if (newAchs.length) toast(`🏆 解鎖成就：${newAchs[0].n}（💰+50）`);
}

// ---------- 背包 & 存檔備份 ----------
function openBag() {
  const S = stats();
  $("bag-slots").innerHTML = Object.entries(SLOTS).map(([k, n]) => {
    const it = ITEM[P.eq[k]];
    return `<div class="slot ${it ? "r-" + it.r : ""}"><span class="se">${it ? it.e : "➕"}</span>${it ? it.n : n}</div>`;
  }).join("");
  $("bag-stats").innerHTML = Object.entries(STAT_NAMES).map(([k, n]) => `<div>${n}：${S[k]}</div>`).join("") + `<div>⭐ 等級：Lv.${P.lvl}</div>`;
  $("bag-count").textContent = `${P.items.length} / ${ITEMS.length}`;
  const owned = ITEMS.filter(i => P.items.includes(i.id)).sort((a, b) => rarityRank(b.r) - rarityRank(a.r));
  $("bag-items").innerHTML = owned.length ? owned.map(it => `<button class="item r-${it.r} ${P.eq[it.slot] === it.id ? "eq" : ""}" onclick="toggleEquip('${it.id}')">
      <span class="ie">${it.e}</span><span><div class="in">${it.n}</div><div class="is t-${it.r}">${RARITY[it.r].name}・${SLOTS[it.slot]}${P.eq[it.slot] === it.id ? "・裝備中" : ""}</div><div class="is">${statText(it.s)}</div></span></button>`).join("")
    : `<p class="muted" style="grid-column:1/-1;text-align:center;padding:12px 0;">還沒有裝備，快去玩閃電配對拿寶箱吧！</p>`;
  show("s-bag");
}
function toggleEquip(id) {
  const it = ITEM[id];
  if (P.eq[it.slot] === id) delete P.eq[it.slot]; else P.eq[it.slot] = id;
  save(); openBag();
}

function exportGameSave() {
  if (!P) return;
  const blob = new Blob([JSON.stringify(P, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `wordhero_${P.name}_${today()}.json`;
  a.click();
  URL.revokeObjectURL(url);
}
async function importGameSave(e) {
  const f = e.target.files[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || typeof d.name !== "string" || typeof d.lvl !== "number") throw new Error("存檔格式不正確");
    const base = newSave(d.name);
    P = Object.assign(base, d);
    P.pet = Object.assign(base.pet, d.pet || {});
    P.daily = Object.assign(base.daily, d.daily || {});
    P.ach = Array.isArray(d.ach) ? d.ach : [];
    save();
    toast(`✅ 已載入「${P.name}」的冒險存檔！`);
    openBag();
  } catch (err) {
    alert("匯入失敗：" + err.message);
  } finally {
    e.target.value = "";
  }
}

// ---------- 商店 ----------
function openShop() {
  $("shop-price").textContent = CHEST_PRICE;
  $("shop-buy").disabled = P.gold < CHEST_PRICE;
  $("shop-buy").textContent = P.gold < CHEST_PRICE ? `金幣不夠（還差 ${CHEST_PRICE - P.gold}）` : `購買並打開（你有 💰${P.gold}）`;
  $("shop-loot").innerHTML = "";
  const luck = stats().luck;
  const w = { common: RARITY.common.w, rare: RARITY.rare.w, epic: RARITY.epic.w + luck * 3, legend: RARITY.legend.w + luck * 1.5 };
  const tot = Object.values(w).reduce((a, b) => a + b, 0);
  const unownedLeft = ITEMS.filter(i => !P.items.includes(i.id)).length;
  $("shop-odds").innerHTML = Object.keys(w).map(r => `<span class="t-${r}" style="font-weight:800">${RARITY[r].name}</span> ${(w[r] / tot * 100).toFixed(1)}%`).join("　") +
    `<br>🍀 幸運 ${luck}・尚未收集 ${unownedLeft} 件裝備・保底計數 ${P.pity || 0}/2`;
  show("s-shop");
}
function buyChest() {
  if (P.gold < CHEST_PRICE) return;
  P.gold -= CHEST_PRICE;
  const it = rollItem(stats().luck);
  const note = grantItem(it);
  const newAchs = checkAchievements(null);
  save(); SFX.loot();
  openShop();
  $("shop-loot").innerHTML = lootHtml(it, note);
  if (newAchs.length) toast(`🏆 解鎖成就：${newAchs[0].n}（💰+50）`);
}

// ---------- 成就徽章館 ----------
function openAch() {
  checkAchievements(null);
  save();
  const unlocked = new Set(P.ach || []);
  $("ach-count").textContent = `${unlocked.size} / ${ACHIEVEMENTS.length}`;
  $("ach-grid").innerHTML = ACHIEVEMENTS.map(a => {
    const ok = unlocked.has(a.id);
    return `<div class="ach-card ${ok ? "done" : "locked"}">
      <span class="ae">${a.e}</span>
      <div>
        <div class="at">${esc(a.n)} ${ok ? "✅" : ""}</div>
        <div class="ad">${esc(a.d)}</div>
      </div>
    </div>`;
  }).join("");
  show("s-ach");
}

// ---------- 啟動 ----------
(function init() {
  if (!Object.keys(SEC).length) { document.body.innerHTML = "<p style='color:#fff'>找不到單字資料（data.js）</p>"; return; }
  $("login-name").addEventListener("keydown", e => { if (e.key === "Enter") login(); });
  let last = null;
  try { last = localStorage.getItem(LAST_KEY) || localStorage.getItem("vocab_last_name"); } catch (e) {}
  if (last) { P = load(last); save(); showMap(); } else show("s-login");
})();
