"use strict";
// ===== 單字大冒險：自由玩法模組（閃電配對 / 例句挑戰 / 勇者對決 / 閃卡暖身 / 拼字大師） =====

const PLAY_MODES = [
  { id: "zap",    e: "⚡", n: "閃電配對", hot: true,  d: "明牌連連看！不扣血、節奏快、連擊超爽！" },
  { id: "cloze",  e: "📝", n: "例句挑戰", hot: true,  d: "看例句選單字（四選一免打字），大考必備！" },
  { id: "battle", e: "⚔️", n: "勇者對決", hot: false, d: "真實攻擊力打怪＋技能三選一，答錯可復仇！" },
  { id: "flash",  e: "🃏", n: "閃卡暖身", hot: false, d: "聽發音翻卡片看例句，先記熟最輕鬆！" },
  { id: "spell",  e: "✍️", n: "拼字大師", hot: false, d: "點字母或打字皆可，漸進提示零壓力！" },
];
const PLAY_MODE = Object.fromEntries(PLAY_MODES.map(m => [m.id, m]));
const MINI_KINDS = ["zap", "cloze", "flash", "spell"]; // 不走 RPG 競技場畫面的玩法

// ---------- 技能三選一（勇者對決每打倒 3 隻觸發） ----------
const SKILL_EVERY = 3;
const SKILLS = [
  { id: "fire",   e: "🔥", n: "烈焰之劍",   d: "攻擊傷害 +50%，打怪超痛！",       ok: () => true,                    use: () => { B.dmgMul += .5; } },
  { id: "rage",   e: "💥", n: "狂暴之力",   d: "基礎攻擊力 +6，一刀更有機會秒殺！", ok: () => true,                    use: () => { B.atk += 6; } },
  { id: "crit",   e: "⚡", n: "雷電暴擊",   d: "每 2 連擊就暴擊（原本要 3 連擊）", ok: () => B.critEvery > 2,         use: () => { B.critEvery = 2; } },
  { id: "shield", e: "🛡️", n: "魔法護盾",   d: "護盾 +2，幫你擋下答錯不中斷！",    ok: () => true,                    use: () => { B.shield += 2; } },
  { id: "scroll", e: "📜", n: "智慧卷軸",   d: "提示次數 +2",                      ok: () => true,                    use: () => { B.scrolls += 2; } },
  { id: "guard",  e: "🔗", n: "連擊護符",   d: "下一次答錯時，連擊不會中斷",       ok: () => true,                    use: () => { B.guard++; } },
  { id: "eye",    e: "👁️", n: "透視之眼",   d: "接下來 3 題選擇題，自動刪掉 1 個錯的", ok: () => !B.boss,               use: () => { B.eye += 3; } },
  { id: "magnet", e: "🧲", n: "金幣磁鐵",   d: "這一關拿到的金幣 +50%",            ok: () => true,                    use: () => { B.goldMul += .5; } },
  { id: "clover", e: "🍀", n: "幸運四葉草", d: "寶箱更容易開出史詩、傳說裝備",     ok: () => true,                    use: () => { B.luck += 2; } },
  { id: "gem",    e: "💎", n: "寶箱獵人",   d: "這一關過關一定掉寶箱",             ok: () => !B.chestSure && !B.boss, use: () => { B.chestSure = true; } },
];
const SKILL = Object.fromEntries(SKILLS.map(s => [s.id, s]));

function showSkillPick() {
  B.locked = true;
  const opts = sample(SKILLS.filter(s => s.ok()), 3);
  B.skillOpts = opts.map(s => s.id);
  $("skill-cards").innerHTML = opts.map(s => `<button class="skill-card" onclick="pickSkill('${s.id}')">
      <span class="sk-e">${s.e}</span><b>${s.n}</b><span class="sk-d">${s.d}</span></button>`).join("");
  $("skill-modal").classList.add("show");
  beep([[523, .08, "triangle"], [784, .08, "triangle"], [1047, .16, "triangle"]]);
}
function pickSkill(id) {
  if (!B.skillOpts || !B.skillOpts.includes(id)) return;
  B.skillOpts = null;
  const s = SKILL[id];
  s.use();
  B.skills.push(id);
  $("skill-modal").classList.remove("show");
  toast(`${s.e} 學會了「${s.n}」！`);
  SFX.loot();
  renderArena();
  nextQuestion();
}

// ---------- 輕鬆遊戲入口 ----------
function startMini() {
  const info = PLAY_MODE[B.kind] || PLAY_MODE.zap;
  $("m-title").textContent = `${B.sec.label}・${info.e} ${info.n}`;
  show("s-mini");
  if (B.kind === "zap") startZap();
  else if (B.kind === "cloze") startCloze();
  else if (B.kind === "flash") startFlash();
  else startSpell();
}

function updateMiniTop(txt) {
  $("m-hearts").textContent = txt;
}

// ---------- 1. ⚡ 閃電配對（明牌連連看，同義中文自動防撞） ----------
const shortZh = zh => {
  const s = String(zh).split(/[；;]/)[0].trim();
  return s.length > 16 ? s.slice(0, 15) + "…" : s;
};

function startZap() {
  const allWords = B.queue.map(q => q.w);
  const waves = [];
  for (let i = 0; i < allWords.length; i += 5) waves.push(allWords.slice(i, i + 5));
  B.zap = { waves, wi: 0, selEn: null, selZh: null, busy: false, waveMatched: 0 };
  $("m-info").innerHTML = `全部都看得到！點選<b>左邊英文</b>配對<b>右邊中文</b>，拼連擊拿高分！`;
  renderZapWave();
}

function renderZapWave() {
  const Z = B.zap;
  const wave = Z.waves[Z.wi];
  if (!wave) { endBattle(true); return; }
  Z.selEn = null; Z.selZh = null; Z.busy = false; Z.waveMatched = 0;

  const left = shuffle(wave.map((w, idx) => ({ k: idx, en: w[0], zh: w[1] })));
  const right = shuffle(wave.map((w, idx) => ({ k: idx, en: w[0], zh: shortZh(w[1]) })));

  updateMiniTop(`⚡ 第 ${Z.wi + 1}/${Z.waves.length} 波${B.combo >= 2 ? `・🔥 ${B.combo}連擊` : ""}`);
  $("m-area").innerHTML = `
    <div class="zap-cols">
      <div class="zap-col">${left.map(c =>
        `<button class="zcard en" data-side="en" data-k="${c.k}" onclick="tapZap(this)">${esc(c.en)}</button>`).join("")}</div>
      <div class="zap-col">${right.map(c =>
        `<button class="zcard zh" data-side="zh" data-k="${c.k}" onclick="tapZap(this)">${esc(c.zh)}</button>`).join("")}</div>
    </div>
    <div class="muted" id="zap-stat" style="text-align:center;margin-top:12px;font-weight:800;"></div>`;
  updateZapStat();
}

function updateZapStat() {
  const el = $("zap-stat");
  if (el) el.textContent = `已完成 ${B.defeated} / ${B.total} 字${B.combo >= 2 ? `・🔥 ${B.combo} 連擊中！` : ""}`;
}

function tapZap(el) {
  const Z = B.zap;
  if (Z.busy || el.classList.contains("done")) return;
  const side = el.dataset.side;
  const prev = side === "en" ? Z.selEn : Z.selZh;
  if (prev === el) {
    el.classList.remove("sel");
    if (side === "en") Z.selEn = null; else Z.selZh = null;
    return;
  }
  if (prev) prev.classList.remove("sel");
  el.classList.add("sel");
  if (side === "en") {
    Z.selEn = el;
    const wave = Z.waves[Z.wi];
    speak(wave[+el.dataset.k][0]);
  } else {
    Z.selZh = el;
  }
  beep([[520, .04, "triangle"]]);

  if (!Z.selEn || !Z.selZh) return;
  const a = Z.selEn, b = Z.selZh; // a = en card, b = zh card
  Z.selEn = null; Z.selZh = null;

  const wave = Z.waves[Z.wi];
  const ka = +a.dataset.k, kb = +b.dataset.k;
  const sameMeaning = ka === kb || shortZh(wave[ka][1]) === shortZh(wave[kb][1]);

  if (sameMeaning) {
    // 若同義字（例如 hardly / barely 皆為「幾乎不」）點到另一張相同中文卡，自動交換剩餘中文卡的 k，確保後續也能正常配對
    if (ka !== kb) {
      const otherZh = [...document.querySelectorAll('.zcard.zh:not(.done)')].find(elZh => elZh !== b && +elZh.dataset.k === ka);
      if (otherZh) otherZh.dataset.k = String(kb);
    }
    const w = wave[ka];
    a.classList.remove("sel"); b.classList.remove("sel");
    a.classList.add("done"); b.classList.add("done");
    Z.waveMatched++;
    B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
    B.defeated++;
    B.dmg += Math.round(B.atk * (1 + Math.min(B.combo, 8) * 0.15));
    B.combo % 3 === 0 ? SFX.crit() : SFX.hit();
    toast(`✅ ${w[0]} = ${w[1]}`);
    updateMiniTop(`⚡ 第 ${Z.wi + 1}/${Z.waves.length} 波${B.combo >= 2 ? `・🔥 ${B.combo}連擊` : ""}`);
    updateZapStat();

    if (Z.waveMatched >= wave.length) {
      Z.busy = true;
      const tk = B.token;
      setTimeout(() => {
        if (B.token !== tk) return;
        Z.wi++;
        if (Z.wi >= Z.waves.length) endBattle(true);
        else renderZapWave();
      }, 480);
    }
  } else {
    Z.busy = true;
    B.combo = 0;
    B.mistakes++;
    const w = wave[ka];
    if (w && !B.missed.some(x => x[0] === w[0])) B.missed.push(w);
    a.classList.remove("sel"); b.classList.remove("sel");
    a.classList.add("bad"); b.classList.add("bad");
    SFX.hurt();
    updateMiniTop(`⚡ 第 ${Z.wi + 1}/${Z.waves.length} 波`);
    updateZapStat();
    const tk = B.token;
    setTimeout(() => {
      if (B.token !== tk) return;
      a.classList.remove("bad"); b.classList.remove("bad");
      Z.busy = false;
    }, 420);
  }
}

// ---------- 2. 📝 例句挑戰（大考必考克漏字，四選一免打字） ----------
function startCloze() {
  $("m-info").innerHTML = `看例句與中文翻譯，選出最適合填入空格的單字！`;
  renderCloze();
}

function renderCloze() {
  if (B.queue.length === 0) { endBattle(true); return; }
  B.locked = false;
  const item = B.queue[0];
  const [en, zh] = item.w;
  const s = findSentence(en);
  updateMiniTop(`📝 第 ${B.defeated + 1} / ${B.total} 題${B.combo >= 2 ? `・🔥 ${B.combo}連擊` : ""}`);

  let answer, headHtml, fullSentenceToSpeak;
  if (s) {
    answer = s.blank;
    fullSentenceToSpeak = s.s.replace("{blank}", s.blank);
    headHtml = `
      <div class="qsent">${esc(s.s).replace("{blank}", "<b>＿＿＿＿</b>")}</div>
      <div class="qsub">💡 ${esc(s.zh)}</div>`;
  } else {
    // 延伸字若無例句，平順降級為中文選英文四選一
    answer = en;
    fullSentenceToSpeak = en;
    headHtml = `
      <div class="qtype">選出符合意思的英文單字</div>
      <div class="qmain zh">${esc(zh)}</div>
      <div class="qsub"></div>`;
  }

  // 建立 3 個不重複英文干擾項（排除原形與詞形變化本身）
  const rawDist = distractors(0, en, 5).filter(d => d.toLowerCase() !== answer.toLowerCase());
  const opts = shuffle([answer, ...rawDist.slice(0, 3)]);
  B.cz = { en, zh, answer, fullSentenceToSpeak, hasSent: !!s };

  $("m-area").innerHTML = `
    <div style="text-align:center;">
      ${headHtml}
      <div class="choices" id="cz-choices">
        ${opts.map((o, i) => `<button class="choice" data-v="${esc(o)}" onclick="pickCloze(this)">${i + 1}. ${esc(o)}</button>`).join("")}
      </div>
      <div class="feedback" id="cz-fb"></div>
    </div>`;
}

function pickCloze(btn) {
  if (B.locked) return;
  B.locked = true;
  const chosen = btn.dataset.v;
  const ok = chosen === B.cz.answer;
  document.querySelectorAll("#cz-choices .choice").forEach(c => {
    if (c.dataset.v === B.cz.answer) c.classList.add("right");
  });
  if (!ok) btn.classList.add("wrong");

  const item = B.queue.shift();
  const fb = $("cz-fb");
  if (ok) {
    B.defeated++;
    B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
    B.dmg += Math.round(B.atk * (B.combo % 3 === 0 ? 1.8 : 1.1));
    B.combo % 3 === 0 ? SFX.crit() : SFX.hit();
    speak(B.cz.en);
    fb.className = "feedback show ok";
    fb.innerHTML = `✅ 答對了！<b>${esc(B.cz.answer)}</b>（${esc(B.cz.zh)}）`;
    const tk = B.token;
    setTimeout(() => { if (B.token === tk) renderCloze(); }, 950);
  } else {
    B.combo = 0;
    B.mistakes++;
    if (!B.missed.some(w => w[0] === item.w[0])) B.missed.push(item.w);
    B.queue.splice(Math.min(B.queue.length, 2), 0, item);
    SFX.hurt();
    speak(B.cz.en);
    fb.className = "feedback show no";
    fb.innerHTML = `💡 正確答案是 <b>${esc(B.cz.answer)}</b>（原形 ${esc(B.cz.en)}：${esc(B.cz.zh)}）
      <div style="height:10px"></div><button class="btn full" onclick="renderCloze()">記住了，下一題 ▶</button>`;
  }
}

// ---------- 3. 🃏 閃卡暖身（零壓力預習＋拿獎勵） ----------
function startFlash() {
  B.fl = { flipped: false };
  $("m-info").innerHTML = `點卡片翻面看中文與例句，記熟了就點「✅ 我會了！」`;
  renderFlash();
}

function renderFlash() {
  if (B.queue.length === 0) { endBattle(true); return; }
  const item = B.queue[0];
  const [en, zh] = item.w;
  const k = kk(en);
  const s = findSentence(en);
  B.fl.flipped = false;
  updateMiniTop(`🃏 剩 ${B.queue.length} 張・已會 ${B.defeated}`);

  const sentHtml = s
    ? `<div class="g-fc-sent" id="g-fc-sent" style="display:none;">
        <div>${esc(s.s).replace("{blank}", `<b>${esc(s.blank)}</b>`)}</div>
        <div class="muted" style="margin-top:4px">${esc(s.zh)}</div>
      </div>`
    : `<div id="g-fc-sent" style="display:none;"></div>`;

  $("m-area").innerHTML = `
    <div class="g-fc" id="g-fc" onclick="flipGameCard()">
      <div class="g-fc-en">${esc(en)}</div>
      <div class="g-fc-kk">${esc(k)}</div>
      <button class="speaker small" type="button" onclick="event.stopPropagation();speak('${esc(en).replace(/'/g, "\\'")}')">🔊</button>
      <div class="g-fc-zh" id="g-fc-zh" style="display:none;">${esc(zh)}</div>
      ${sentHtml}
      <div class="muted" id="g-fc-tip" style="margin-top:12px;">👆 點一下（或空白鍵）看中文與例句</div>
    </div>
    <div class="row" style="margin-top:14px;">
      <button class="btn ghost" onclick="flashAgain()">🔁 再看一次</button>
      <button class="btn green" onclick="flashKnow()">✅ 我會了！</button>
    </div>`;
  speak(en);
}

function flipGameCard() {
  B.fl.flipped = !B.fl.flipped;
  $("g-fc").classList.toggle("flipped", B.fl.flipped);
  $("g-fc-zh").style.display = B.fl.flipped ? "" : "none";
  const sent = $("g-fc-sent");
  if (sent && sent.innerHTML.trim()) sent.style.display = B.fl.flipped ? "" : "none";
  $("g-fc-tip").textContent = B.fl.flipped ? "👆 再點一下翻回正面" : "👆 點一下（或空白鍵）看中文與例句";
}

function flashAgain() {
  const item = B.queue.shift();
  item.tries++;
  B.queue.splice(Math.min(B.queue.length, 2), 0, item);
  renderFlash();
}

function flashKnow() {
  B.queue.shift();
  B.defeated++;
  B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
  B.dmg += B.atk;
  SFX.hit();
  renderFlash();
}

// ---------- 4. ✍️ 拼字大師（點方塊或直接打字，修復提示重複字塊 Bug） ----------
const cleanWord = en => String(en).split("/")[0].replace(/\(.*?\)/g, "").trim();

function startSpell() {
  $("m-info").innerHTML = `聽發音或看中文，<b>點下方字母</b>或<b>直接打字</b>拼出單字！`;
  renderSpell();
}

function renderSpell() {
  if (B.queue.length === 0) { endBattle(true); return; }
  B.locked = false;
  const item = B.queue[0];
  const [en, zh] = item.w;
  const word = cleanWord(en);
  const chars = word.split("");
  const letters = chars.filter(c => /[a-zA-Z]/.test(c)).map(c => c.toLowerCase());
  let order = shuffle(letters);
  for (let k = 0; k < 6 && letters.length > 1 && order.join("") === letters.join(""); k++) order = shuffle(letters);

  B.sp = {
    en, zh, word, chars,
    slots: chars.map(c => /[a-zA-Z]/.test(c) ? null : { ch: c, fixed: true }),
    tiles: order.map((c, id) => ({ c, id, used: false })),
    hinted: 0
  };
  updateMiniTop(`✍️ 第 ${B.defeated + 1} / ${B.total} 字`);
  $("m-area").innerHTML = `
    <div style="text-align:center;">
      <div class="qmain zh">${esc(zh)}</div>
      <button class="speaker small" type="button" onclick="speak('${esc(en).replace(/'/g, "\\'")}')">🔊</button>
      <div class="sc-slots" id="sc-slots"></div>
      <div class="sc-tiles" id="sc-tiles"></div>
      <div style="margin:12px auto 0; max-width:340px;">
        <input type="text" id="sp-input" placeholder="也可以直接打字按 Enter…" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false">
      </div>
      <div class="row" style="margin-top:10px;">
        <button class="btn ghost" type="button" onclick="spClear()">↺ 重來</button>
        <button class="btn ghost" type="button" onclick="spHint()">💡 給一個字母</button>
        <button class="btn" type="button" onclick="spSubmitTyped()">✓ 送出</button>
      </div>
      <div class="feedback" id="sp-fb"></div>
    </div>`;
  renderSpellTiles();
  const inp = $("sp-input");
  inp.addEventListener("keydown", e => { if (e.key === "Enter") spSubmitTyped(); });
  speak(en);
}

function renderSpellTiles(state) {
  $("sc-slots").innerHTML = B.sp.slots.map((s, i) => {
    if (s && s.fixed) return s.ch === " " ? `<span class="sc-gap"></span>` : `<span class="sc-slot fixed">${esc(s.ch)}</span>`;
    const cls = !s ? "" : s.locked ? "locked" : "filled";
    return `<button class="sc-slot ${cls} ${state || ""}" onclick="spUnplace(${i})">${s ? esc(s.ch) : ""}</button>`;
  }).join("");
  $("sc-tiles").innerHTML = B.sp.tiles.map(t =>
    `<button class="sc-tile ${t.used ? "used" : ""}" onclick="spPlace(${t.id})" ${t.used ? "disabled" : ""}>${esc(t.c)}</button>`).join("");
}

function spPlace(id) {
  if (B.locked) return;
  const t = B.sp.tiles[id], i = B.sp.slots.indexOf(null);
  if (!t || t.used || i < 0) return;
  t.used = true;
  B.sp.slots[i] = { ch: t.c, tile: id };
  beep([[540 + rand(160), .05, "triangle"]]);
  renderSpellTiles();
  if (!B.sp.slots.includes(null)) {
    const built = B.sp.slots.map(s => s.ch).join("");
    spFinish(built.toLowerCase() === B.sp.word.toLowerCase());
  }
}

function spUnplace(i) {
  const s = B.sp.slots[i];
  if (B.locked || !s || s.fixed || s.locked) return;
  if (s.tile !== undefined) B.sp.tiles[s.tile].used = false;
  B.sp.slots[i] = null;
  renderSpellTiles();
}

function spClear() {
  if (B.locked) return;
  B.sp.slots.forEach((s, i) => {
    if (s && !s.fixed && !s.locked) {
      if (s.tile !== undefined) B.sp.tiles[s.tile].used = false;
      B.sp.slots[i] = null;
    }
  });
  if ($("sp-input")) $("sp-input").value = "";
  renderSpellTiles();
}

function spHint() {
  if (B.locked) return;
  const candidates = B.sp.slots.map((s, i) => (s === null || !s.locked) && /[a-zA-Z]/.test(B.sp.chars[i]) ? i : -1).filter(i => i >= 0);
  if (candidates.length === 0) return;
  const pickIdx = candidates.find(i => i > 0) ?? candidates[0];
  const existing = B.sp.slots[pickIdx];
  if (existing && existing.tile !== undefined) {
    B.sp.tiles[existing.tile].used = false;
    B.sp.slots[pickIdx] = null;
  }
  const targetChar = B.sp.chars[pickIdx].toLowerCase();
  let tile = B.sp.tiles.find(t => !t.used && t.c === targetChar);
  // 若該字母已被使用者誤放在其他未鎖定格中，先從該格取回，避免出現重複字母卡死
  if (!tile) {
    const wrongSlotIdx = B.sp.slots.findIndex((s, idx) => idx !== pickIdx && s && !s.fixed && !s.locked && s.ch === targetChar);
    if (wrongSlotIdx >= 0) {
      const moved = B.sp.slots[wrongSlotIdx];
      B.sp.slots[wrongSlotIdx] = null;
      if (moved.tile !== undefined) tile = B.sp.tiles[moved.tile];
    }
  }
  if (tile) tile.used = true;
  B.sp.slots[pickIdx] = { ch: targetChar, locked: true, tile: tile ? tile.id : undefined };
  renderSpellTiles();
  if (!B.sp.slots.includes(null)) {
    const built = B.sp.slots.map(s => s.ch).join("");
    spFinish(built.toLowerCase() === B.sp.word.toLowerCase());
  }
}

function spSubmitTyped() {
  if (B.locked) return;
  const val = ($("sp-input")?.value || "").trim();
  if (!val) {
    const built = B.sp.slots.every(s => s !== null) ? B.sp.slots.map(s => s.ch).join("") : "";
    if (built) spFinish(built.toLowerCase() === B.sp.word.toLowerCase());
    else { toast("先輸入或點字母拼出單字喔"); $("sp-input")?.focus(); }
    return;
  }
  spFinish(typedOk(val, B.sp.en));
}

function spFinish(ok) {
  B.locked = true;
  const item = B.queue.shift();
  const fb = $("sp-fb");
  if (ok) {
    renderSpellTiles("right");
    B.defeated++;
    B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
    B.dmg += B.atk;
    SFX.hit();
    speak(B.sp.en);
    fb.className = "feedback show ok";
    fb.innerHTML = `✅ 太棒了！<b>${esc(B.sp.en)}</b> = ${esc(B.sp.zh)}`;
    const tk = B.token;
    setTimeout(() => { if (B.token === tk) renderSpell(); }, 950);
  } else {
    renderSpellTiles("wrong");
    B.combo = 0;
    B.mistakes++;
    if (!B.missed.some(w => w[0] === item.w[0])) B.missed.push(item.w);
    B.queue.splice(Math.min(B.queue.length, 2), 0, item);
    SFX.hurt();
    speak(B.sp.en);
    fb.className = "feedback show no";
    fb.innerHTML = `💡 正確拼法是：<b>${esc(B.sp.en)}</b>（${esc(B.sp.zh)}）<div style="height:8px"></div><button class="btn full" onclick="renderSpell()">記住了，下一題 ▶</button>`;
  }
}
