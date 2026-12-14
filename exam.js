'use strict';

/*
  CROSS-EXAMINATION: a daily one-on-one in the same room as the main table (a Tabula+ game).
  A thinker from that day's table sits across from you and asks a short run of questions (exams.js).
  Every answer goes on the record. When two answers clash, the examiner catches you, and you either
  draw a distinction (one of three holds) or take an answer back.

  Candles: you start with CANDLES. Taking an answer back costs 1; a weak distinction costs 1 and you
  must still take one back. A distinction that holds costs nothing, and changing your mind when merely
  pressed (no contradiction) is free. If the last candle goes out, the examination ends.
*/

/* ============ CONFIG ============ */
const EXAM_LAUNCH = new Date(2026, 11, 15); // the date of Cross-Examination No. 1
const EXAM_SAVE = 'tabula.exam.v1';
const CANDLES = 5;
const DEV_FLAG = 'tabula.dev';
const DEV_HASH = '787600ebe6d6c75b6bc0b2db0bfd6aeec78897b67d3192e2208bc8b714237841'; // same code as the main game
// Tabula+ only (premium.js): no password gets in, only a Tabula+ unlock (dev mode counts as Tabula+).

const params = new URLSearchParams(location.search);
const devUnlocked = (() => { try { return localStorage.getItem(DEV_FLAG) === '1'; } catch (e) { return false; } })();
const examUnlocked = () => Premium.has();
const devExam = (() => {
  if (!devUnlocked) return 0;
  const n = parseInt(params.get('exam'), 10);
  return n >= 1 && n <= EXAMS.length ? n : 0;
})();

function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function dateKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function examDate(no) { const d = new Date(EXAM_LAUNCH); d.setDate(d.getDate() + no - 1); return d; }

const today = new Date();
const liveNo = Math.max(1, Math.round((startOfDay(today) - EXAM_LAUNCH) / 864e5) + 1);
const archiveNo = (() => {
  if (devExam) return 0;
  const n = parseInt(params.get('no'), 10);
  return n >= 1 && n < liveNo && n <= EXAMS.length ? n : 0;
})();
const examNo = devExam || archiveNo || liveNo;
// Once the written examinations run out, the chair stays empty until new ones are added.
const exam = EXAMS[examNo - 1] || null;
const saveKey = devExam ? `dev-${devExam}` : `exam-${examNo}`;

function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(EXAM_SAVE)); if (s && s.days) return s; } catch (e) { /* ignore */ }
  return { days: {} };
}
const save = devExam ? { days: {} } : loadSave();
function writeSave() { if (devExam) return; try { localStorage.setItem(EXAM_SAVE, JSON.stringify(save)); } catch (e) { /* ignore */ } }

function track(what) {
  if (devExam) return;
  const name = (archiveNo ? 'archive-' : '') + 'exam-' + what;
  try {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: `Cross-Examination No. ${examNo}`, event: true });
  } catch (e) { /* ignore */ }
}

/* ============ STATE ============ */
const rec = save.days[saveKey] || null;
const S = {
  phase: 'home', // home | entering | board | done
  ans: rec ? { ...rec.ans } : {},          // question id -> 0 / 1 (as it stands now)
  struck: rec ? rec.struck.slice() : [],   // answers taken back (each can be taken back once)
  qi: rec ? rec.qi : 0,                    // the next question to ask
  fired: rec ? rec.fired.slice() : [],     // traps already sprung
  events: rec ? rec.events.slice() : [],   // { t: trap id, res: held | weak | back | stand | change }
  pend: rec ? rec.pend : null,             // a trap waiting on the player: { id, sub: 'ask' | 'pick', why }
  candles: rec ? rec.candles : CANDLES,
  done: rec ? !!rec.done : false,
  busy: false,
};
const QS = exam ? Object.fromEntries(exam.qs.map((q) => [q.id, q])) : {};
const TRAP = exam ? Object.fromEntries(exam.traps.map((t) => [t.id, t])) : {};
const answersOf = (q) => q.a || ['Yes', 'No'];
const said = (id) => answersOf(QS[id])[S.ans[id]];
const agreeCount = () => exam.qs.filter((q) => S.ans[q.id] === q.their).length;

function persist() {
  if (!exam) return;
  save.days[saveKey] = { no: examNo, date: dateKey(today), ans: S.ans, struck: S.struck, qi: S.qi, fired: S.fired, events: S.events, pend: S.pend, candles: S.candles, done: S.done };
  if (archiveNo) save.days[saveKey].archive = true;
  writeSave();
}

/* ============ DOM ============ */
const $ = (sel) => document.querySelector(sel);
const stage = $('#stage');
const modal = $('#modal');
const tagsEl = $('#tags');
const homeEl = $('#home');
const board = $('#board');
const card = $('#x-card');
const canvas = $('#scene');
const TOUCH = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = (id) => THINKERS[id];
const ME = exam ? T(exam.examiner) : null;
const portrait = (id, cls = '') => `<img class="pix portrait ${cls}" src="${portraitURL(id, T(id).color)}" alt="${esc(T(id).name)}">`;
const arrow = '<i class="arr"></i>';
const candle = (cls = '') => `<i class="cd ${cls}"></i>`;

// Fixes are shown in a fixed shuffle for each trap, so the one that holds isn't always first.
function order(id, n) {
  let h = 2166136261;
  for (const ch of id) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 13), 1103515245) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}

/* ============ LAYOUT ============ */
let scale = 4;
let homeLift = 0;
function layout() {
  const vw = window.innerWidth, vh = window.innerHeight;
  if (!vw || !vh) return; // a hidden tab has no size yet
  const tall = vw / vh < 1.15;
  document.body.classList.toggle('stack', tall);
  let s = tall ? vw / 200 : Math.min(vw / W, vh / H);
  if (s >= 2) s = Math.floor(s);
  scale = s;
  stage.style.width = `${vw}px`;
  stage.style.height = `${vh}px`;
  Scene.resize(vw, vh, s, tall, tall ? homeLift : 0);
  document.documentElement.style.setProperty('--u', `${s}px`);
  positionBoard();
  positionTags();
  positionHome();
}
window.addEventListener('resize', layout);

// Phones: the stand fills the screen below the examiner (never above their chest, so the face and bubble stay in view).
function positionBoard() {
  if (!document.body.classList.contains('stack')) { board.style.top = ''; return; }
  const vh = window.innerHeight;
  const chest = Scene.toScreen(0, 62).y;
  const table = Scene.toScreen(0, 98).y;
  board.style.top = `${Math.round(Math.max(chest, Math.min(table, vh - 560)))}px`;
}

/* ============ NAME TAG + SPEECH BUBBLE ============ */
let bubble = null;
function renderTags() {
  if (!exam || S.phase === 'home') { tagsEl.innerHTML = ''; return; }
  tagsEl.innerHTML = `<div class="tag" data-seat="back">${bubble ? `<div class="bubble say ${bubble.cls}" id="say"></div>` : ''}<span class="tag-name" style="--c:${ME.color}">${esc(ME.short)}</span></div>`;
  positionTags();
}
function positionTags() {
  tagsEl.querySelectorAll('.tag').forEach((el) => {
    const s = SEATS.back;
    const a = Scene.actors[0];
    const top = a && a.restTop != null ? a.restTop - 2 : s.tag.y;
    const p = Scene.toScreen(s.tag.x, Math.min(s.tag.y, top));
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
    // wide screens: the examiner's lines are long, so keep the bubble clear of the stand on the right
    const say = el.querySelector('.bubble');
    if (say) {
      const open = !document.body.classList.contains('stack') && !board.classList.contains('hidden');
      say.style.maxWidth = open ? `${Math.max(200, Math.floor(2 * (board.getBoundingClientRect().left - p.x - 12)))}px` : '';
    }
  });
}

let sayTimer = 0;
function say(text, cls = '') {
  clearInterval(sayTimer);
  bubble = { text, cls };
  renderTags();
  const el = $('#say');
  if (!el) return;
  const a = Scene.actors[0];
  let i = 0;
  // The whole line sits in one span from the start, the untyped part hidden, so the bubble is
  // its final size from the first letter and each letter appears in place. (The bubble is a flex
  // box: typed text and the hidden rest as separate children would wrap apart and jump around.)
  const line = document.createElement('span');
  line.className = 'say-line';
  const shown = document.createTextNode('');
  const ghost = document.createElement('span');
  ghost.className = 'ghost';
  ghost.textContent = text;
  line.append(shown, ghost);
  el.replaceChildren(line);
  sayTimer = setInterval(() => {
    i++;
    shown.data = text.slice(0, i);
    ghost.textContent = text.slice(i);
    const ch = text[i - 1];
    if (/[A-Za-z]/.test(ch) && i % 2) Sound.voice(exam.examiner, ch);
    if (a) a.talkUntil = Math.max(a.talkUntil, Scene.t + 0.25);
    if (i >= text.length) clearInterval(sayTimer);
  }, 32);
}

/* ============ HOME ============ */
function renderHome() {
  $('#home-no').textContent = examNo;
  const meta = $('#home-meta');
  const date = (archiveNo || devExam ? examDate(examNo) : today).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  if (!exam) {
    $('#begin-btn').hidden = true;
    $('#tagline').textContent = 'The chair is empty tonight.';
    meta.innerHTML = `${date} · New examinations are on the way`;
  } else {
    $('#tagline').innerHTML = `${esc(ME.short)} asks: <b>${esc(exam.topic)}</b>`;
    if (S.done) {
      $('#begin-btn').textContent = 'See the verdict';
      meta.innerHTML = archiveNo || devExam
        ? `${date} · ${S.candles} of ${CANDLES} candles kept`
        : `${S.candles} of ${CANDLES} candles kept · next examination in <b class="countdown">--:--:--</b>`;
    } else {
      $('#begin-btn').textContent = !examUnlocked() ? '🔒 Take the stand' : S.qi || S.pend ? 'Return to the stand' : 'Take the stand';
      meta.innerHTML = !examUnlocked()
        ? `${date} · A ${Premium.NAME} game`
        : `${archiveNo ? 'From the archive · ' : ''}${date} · ${exam.qs.length} questions · keep your candles lit`;
    }
  }
  const done = Object.values(save.days).filter((r) => r.done);
  const unshaken = done.filter((r) => r.candles === CANDLES).length;
  $('#home-stats').innerHTML = `
    <div class="stat px-panel" title="Examinations finished"><i class="ico ico-scroll"></i><b>${done.length}</b><span>Examined</span></div>
    <div class="stat px-panel" title="Finished with every candle lit"><i class="ico ico-flame"></i><b>${unshaken}</b><span>Unshaken</span></div>`;
  positionHome();
  tickCountdown();
}

function positionHome() {
  if (!homeEl || homeEl.classList.contains('gone')) return;
  const stack = document.body.classList.contains('stack');
  const cta = $('#home-cta'), foot = $('#home-foot');
  const chair = Scene.toScreen(128, 128);
  let top = chair.y - $('#begin-btn').offsetHeight / 2;
  if (!stack) top = Math.min(top, foot.offsetTop - cta.offsetHeight - Math.max(12, scale * 4));
  cta.style.top = `${Math.round(top)}px`;
  foot.style.top = stack ? `${Math.round(top + cta.offsetHeight + 22)}px` : '';
  if (stack && S.phase === 'home' && !positionHome.busy) {
    const logo = homeEl.querySelector('.home-logo');
    const above = Scene.toScreen(0, 6).y - (logo.offsetTop + logo.offsetHeight);
    const below = window.innerHeight - (foot.offsetTop + foot.offsetHeight) - 12;
    const lift = Math.max(0, homeLift + Math.floor((below - above) / 2 / scale));
    if (lift !== homeLift) { homeLift = lift; positionHome.busy = true; layout(); positionHome.busy = false; }
  }
}
function slideLift(target, ms = 700) {
  const from = homeLift, t0 = performance.now();
  if (from === target) return;
  const step = (now) => {
    const k = Math.min(1, (now - t0) / ms);
    homeLift = Math.round(from + (target - from) * (1 - (1 - k) * (1 - k)));
    layout();
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// Phones: once the stand leaves for the verdict, slide the room down to the middle of the screen.
function centreRoom() {
  if (!document.body.classList.contains('stack')) return;
  const VH = Math.max(H, Math.ceil(window.innerHeight / scale));
  const base = Math.min(Math.floor((VH - H) / 2), 18);
  slideLift(Math.max(0, Math.floor((VH - H) / 2) - base - 20));
}

function begin() {
  if (S.phase !== 'home' || !exam) return;
  if (!examUnlocked()) { Sound.unlock(); Sound.play('click'); Premium.open('main', 'exam'); return; }
  S.phase = 'entering';
  Sound.unlock();
  Sound.play('begin');
  Sound.enterRoom();
  if (!S.qi && !S.pend && !S.done) track('started');
  homeEl.classList.add('leaving');
  setTimeout(() => Sound.play('whoosh'), 120);
  slideLift(0);
  setTimeout(() => { Scene.lightTarget = 1; Scene.spotTarget = 0; Sound.play('ignite'); }, 450);
  setTimeout(() => { homeEl.classList.add('gone'); }, 1100);
  setTimeout(() => {
    if (S.done) {
      S.phase = 'done';
      centreRoom();
      renderTags();
      say(closeLine());
      setTimeout(showResults, 900);
      return;
    }
    S.phase = 'board';
    board.classList.remove('hidden');
    renderTop();
    renderRecord();
    positionBoard();
    if (!S.qi && !S.pend) {
      say(exam.open);
      card.innerHTML = `<div class="x-kick">${esc(exam.topic)}</div><p class="x-text">${esc(ME.short)} will ask you ${exam.qs.length} questions. Answer honestly: your answers go on the record, and ${esc(ME.short)} will hold you to them.</p><div class="x-row"><span></span><button class="btn" data-x="go">Begin ${arrow}</button></div>`;
    } else {
      advance(true);
    }
  }, 1000);
}

/* ============ THE STAND ============ */
function renderTop() {
  $('#b-no').textContent = `Cross-Examination No. ${examNo}`;
  renderCandles();
}
let snuffed = -1;
function renderCandles() {
  $('#x-candles').innerHTML = Array.from({ length: CANDLES }, (_, i) => candle(i < S.candles ? '' : `out${i === snuffed ? ' snuff' : ''}`)).join('');
  snuffed = -1;
}
function loseCandle() {
  S.candles = Math.max(0, S.candles - 1);
  snuffed = S.candles;
  Sound.play('wrong');
  renderCandles();
}

function renderRecord(hot = []) {
  const box = $('#x-record');
  const asked = exam.qs.filter((q) => q.id in S.ans);
  if (!asked.length) { box.innerHTML = '<li class="empty">Nothing yet. Your answers will appear here.</li>'; return; }
  box.innerHTML = asked.map((q) => {
    const a = S.ans[q.id];
    const was = S.struck.includes(q.id) ? `<s class="was">${esc(answersOf(q)[1 - a])}</s>` : '';
    return `<li class="${hot.includes(q.id) ? 'hot' : ''}" data-q="${q.id}"><span>${esc(q.q)}</span><span class="gl-ans">${was}<b class="ans a${a}">${esc(answersOf(q)[a])}</b></span></li>`;
  }).join('');
  const first = box.querySelector('.hot') || box.lastElementChild;
  if (first) box.scrollTop = Math.max(0, first.offsetTop - box.offsetTop - 4);
}

// What happens next: a sprung trap, the next question, or the verdict.
function advance(resume) {
  if (S.pend) { showTrap(TRAP[S.pend.id], resume); return; }
  if (S.candles <= 0) { finish(); return; }
  const t = exam.traps.find((x) => !S.fired.includes(x.id) && Object.entries(x.when).every(([k, v]) => k in S.ans && S.ans[k] === v));
  if (t) {
    S.fired.push(t.id);
    S.pend = { id: t.id, sub: 'ask' };
    persist();
    showTrap(t);
    return;
  }
  if (S.qi < exam.qs.length) { showQuestion(resume); return; }
  finish();
}

function showQuestion(resume) {
  const q = exam.qs[S.qi];
  renderRecord();
  card.innerHTML = `
    <div class="x-kick">Question ${S.qi + 1} of ${exam.qs.length}</div>
    <p class="x-text x-q">${esc(q.q)}</p>
    <div class="x-opts">${answersOf(q).map((a, i) => `<button class="x-opt ans-btn" data-x="answer" data-i="${i}">${esc(a)}</button>`).join('')}</div>`;
  say(resume ? `Where were we? ${q.q}` : q.q);
}

function answer(i) {
  const q = exam.qs[S.qi];
  S.ans[q.id] = i;
  S.qi++;
  if (S.qi === 1) track('answered');
  Sound.play('select');
  persist();
  renderRecord([q.id]);
  S.busy = true;
  setTimeout(() => { S.busy = false; advance(); }, 350);
}

const CATCH_SAYS = ['Wait.', 'Hold on.', 'A moment.', 'Now, then.', 'Not so fast.'];
const PRESS_SAYS = ['Are you sure?', 'Consider this.', 'Follow that through.'];
function showTrap(t, resume) {
  const keys = Object.keys(t.when);
  renderRecord(keys);
  const k = exam.traps.indexOf(t);
  if (S.pend.sub === 'pick') { showPick(t); return; }
  if (t.press) {
    const can = keys.filter((id) => !S.struck.includes(id));
    card.innerHTML = `
      <div class="x-kick press">Pressed</div>
      <p class="x-text">${esc(t.text)}</p>
      <div class="x-opts col">
        <button class="x-opt" data-x="stand">Stand by ${keys.length > 1 ? 'my answers' : 'my answer'}</button>
        ${can.length ? `<button class="x-opt" data-x="change">Take ${keys.length > 1 ? 'one' : 'it'} back <span class="x-cost">free</span></button>` : ''}
      </div>
      <p class="x-sub">No contradiction here, so changing your mind costs nothing.</p>`;
    say(PRESS_SAYS[k % PRESS_SAYS.length]);
    Sound.play('paper');
  } else {
    const can = keys.some((id) => !S.struck.includes(id));
    const ord = order(t.id, t.fixes.length);
    card.innerHTML = `
      <div class="x-kick caught">Caught!</div>
      <p class="x-text">${esc(t.text)}</p>
      <div class="x-sub">Draw a distinction that makes both answers true:</div>
      <div class="x-opts col">${ord.map((j) => `<button class="x-opt" data-x="fix" data-i="${j}">${esc(t.fixes[j].t)}</button>`).join('')}</div>
      <div class="x-or">or</div>
      <button class="x-opt" data-x="back" ${can ? '' : 'disabled'}>Take one answer back <span class="x-cost">−1 ${candle()}</span></button>
      <p class="x-sub">A distinction that holds costs nothing. A weak one costs a candle, and you still have to take one back.</p>`;
    if (!resume) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); Sound.play('wrong'); }
    const a = Scene.actors[0]; if (a && !resume) a.hop = 0.35;
    say(CATCH_SAYS[k % CATCH_SAYS.length], 'n');
  }
}

function reply(kick, cls, text, next = 'next') {
  card.innerHTML = `
    <div class="x-kick ${cls}">${kick}</div>
    <p class="x-quote" style="--c:${ME.color}">${esc(text)}</p>
    <div class="x-row"><span></span><button class="btn" data-x="${next}">${next === 'pick' ? 'Take one back' : S.candles <= 0 ? 'The verdict' : 'Continue'} ${arrow}</button></div>`;
}

function chooseFix(j) {
  const t = TRAP[S.pend.id];
  const f = t.fixes[j];
  if (f.ok) {
    S.events.push({ t: t.id, res: 'held' });
    S.pend = null;
    persist();
    Sound.play('correct');
    say('Let it stand.', 'y');
    reply('The distinction holds', 'held', f.r);
    renderRecord();
    return;
  }
  S.events.push({ t: t.id, res: 'weak' });
  loseCandle();
  const can = Object.keys(t.when).filter((id) => !S.struck.includes(id));
  if (can.length && S.candles > 0) S.pend = { id: t.id, sub: 'pick', why: 'weak' };
  else S.pend = null;
  persist();
  say('That will not do.', 'n');
  reply('A weak distinction', 'caught', f.r, S.pend ? 'pick' : 'next');
}

function showPick(t) {
  const why = S.pend.why;
  const keys = Object.keys(t.when);
  const can = keys.filter((id) => !S.struck.includes(id));
  renderRecord(keys);
  const free = why === 'change';
  card.innerHTML = `
    <div class="x-kick ${free ? 'press' : 'caught'}">Take one back</div>
    <p class="x-text">Which answer do you take back? It will be reversed on the record${free ? '' : `, for one ${candle()}`}.</p>
    <div class="x-opts col">${can.map((id) => `<button class="x-opt" data-x="retract" data-q="${id}"><span>${esc(QS[id].q)} <b>${esc(said(id))}</b> → <b>${esc(answersOf(QS[id])[1 - S.ans[id]])}</b></span></button>`).join('')}</div>
    ${why === 'weak' ? '' : '<button class="link-btn" data-x="unpick">‹ Back</button>'}`;
  say('Well? Which is it?');
}

function retract(id) {
  const t = TRAP[S.pend.id];
  const why = S.pend.why;
  S.ans[id] = 1 - S.ans[id];
  S.struck.push(id);
  if (why === 'back') S.events.push({ t: t.id, res: 'back' });
  if (why === 'change') S.events.push({ t: t.id, res: 'change' });
  S.pend = null;
  if (why !== 'change') loseCandle(); else Sound.play('paper');
  persist();
  renderRecord([id]);
  const now = answersOf(QS[id])[S.ans[id]];
  if (why === 'change') { say('A fair change of mind.'); reply('You changed your mind', 'press', `The record now says "${now}". Changing your mind is no crime. Contradicting yourself is.`); }
  else { say('Noted.'); reply('Taken back', 'caught', `The record now says "${now}". ${S.candles <= 0 ? 'And with that, your last candle goes out.' : 'Let us see whether the rest of your answers can live with it.'}`); }
}

// When the stand is taller than the screen, keep the newest prompt in view.
new MutationObserver(() => {
  if (board.scrollHeight <= board.clientHeight + 2) return;
  // show the whole card if it fits, else its top (with a little of the record above it)
  const fits = card.offsetHeight <= board.clientHeight - 40;
  board.scrollTop = fits ? card.offsetTop + card.offsetHeight - board.clientHeight + 4 : card.offsetTop - 40;
}).observe(card, { childList: true });

card.addEventListener('click', (e) => {
  if (S.phase !== 'board' || S.busy) return;
  const b = e.target.closest('[data-x]');
  if (!b || b.disabled) return;
  const x = b.dataset.x;
  if (x === 'go') { Sound.play('click'); advance(); }
  if (x === 'answer') answer(+b.dataset.i);
  if (x === 'next') { Sound.play('click'); advance(); }
  if (x === 'fix') chooseFix(+b.dataset.i);
  if (x === 'back') { Sound.play('click'); S.pend = { ...S.pend, sub: 'pick', why: 'back' }; persist(); showPick(TRAP[S.pend.id]); }
  if (x === 'unpick') { Sound.play('close'); S.pend = { id: S.pend.id, sub: 'ask' }; persist(); showTrap(TRAP[S.pend.id], true); }
  if (x === 'pick') { Sound.play('click'); showPick(TRAP[S.pend.id]); }
  if (x === 'retract') retract(b.dataset.q);
  if (x === 'stand') {
    const t = TRAP[S.pend.id];
    S.events.push({ t: t.id, res: 'stand' });
    S.pend = null;
    persist();
    Sound.play('agree');
    say('So be it.');
    reply('You stood by it', 'press', t.stand);
  }
  if (x === 'change') {
    const t = TRAP[S.pend.id];
    const can = Object.keys(t.when).filter((id) => !S.struck.includes(id));
    S.pend = { id: t.id, sub: 'pick', why: 'change' };
    if (can.length === 1) retract(can[0]); else { Sound.play('click'); persist(); showPick(t); }
  }
});

/* ============ VERDICT ============ */
function closeLine() { return exam.close[S.candles >= 4 ? 0 : S.candles >= 2 ? 1 : 2]; }
function rankOf(c) {
  return ['Thoroughly examined', 'Hanging by a thread', 'Shaken', 'Holding firm', 'Steady witness', 'Unshaken'][c];
}

function finish() {
  S.busy = true;
  S.done = true;
  S.pend = null;
  persist();
  track(S.candles > 0 ? 'finished' : 'snuffed');
  board.classList.add('leaving');
  setTimeout(() => { board.classList.add('hidden'); board.classList.remove('leaving'); centreRoom(); }, 400);
  setTimeout(() => {
    S.phase = 'done';
    const a = Scene.actors[0]; if (a) a.hop = 0.35;
    Scene.dust(128, 66);
    say(closeLine());
    if (S.candles >= 4) Sound.play('fanfare'); else Sound.play('paper');
    setTimeout(() => { S.busy = false; showResults(); }, 2200);
  }, 600);
}

function showResults() {
  const t = ME;
  const n = agreeCount();
  const more = liveNo < EXAMS.length;
  openModal(`
    <div class="gres xres" style="--c:${t.color}">
      <div class="d-kicker">Cross-Examination No. ${examNo} · Verdict</div>
      <div class="gres-who pre">
        ${portrait(exam.examiner, 'big')}
        <div>
          <div class="about-title">${esc(t.title)}</div>
          <h2>${esc(t.name)}</h2>
          <p class="xres-topic">${esc(exam.topic)}</p>
        </div>
      </div>
      <div class="x-candles big pre" aria-label="${S.candles} of ${CANDLES} candles kept">${Array.from({ length: CANDLES }, (_, i) => candle(i < S.candles ? '' : 'out')).join('')}</div>
      <div class="res-rank pre">${rankOf(S.candles)}</div>
      ${S.events.length ? `<div class="moves pre" aria-hidden="true">${S.events.map((e) => `<i class="mv ${e.res}"></i>`).join('')}</div>
      <div class="xres-key pre"><span><i class="mv held"></i>held</span><span><i class="mv back"></i>took back</span><span><i class="mv weak"></i>weak</span><span><i class="mv stand"></i>pressed</span></div>` : ''}
      <p class="xres-close pre">"${esc(closeLine())}"</p>
      <div class="xres-agree pre">You and ${esc(t.short)} agree on <b>${n}</b> of ${exam.qs.filter((q) => q.id in S.ans).length}</div>
      <div class="gres-log pre">
        <div class="gl-h">The record, and what ${esc(t.short)} said</div>
        ${exam.qs.filter((q) => q.id in S.ans).map((q) => { const a = S.ans[q.id]; const same = a === q.their; return `
          <div class="gl-row ${same ? 'agree' : ''}">
            <div class="gl-q"><span>${esc(q.q)}</span><span class="gl-ans"><small>you</small><b class="ans a${a}">${esc(answersOf(q)[a])}</b><small>${esc(t.short)}</small><b class="ans a${q.their}">${esc(answersOf(q)[q.their])}</b></span></div>
            <div class="gl-why">${esc(q.note)}</div>
          </div>`; }).join('')}
      </div>
      ${devExam ? '<div class="res-next pre">Dev mode: this result is not saved</div>'
        : archiveNo ? `<div class="res-next pre">From the archive · today's examination is No. ${Math.min(liveNo, EXAMS.length)}</div>`
        : more ? '<div class="res-next pre">Next examination in <b class="countdown">--:--:--</b></div>'
        : '<div class="res-next pre">More examinations are on the way</div>'}
      <div class="res-actions pre">
        <button class="btn" data-act="share">Share</button>
        <button class="btn btn-ghost" data-act="archive">Archive</button>
        <a class="btn btn-ghost" href="./">The Table</a>
      </div>
      ${devExam || archiveNo ? '<button class="link-btn" data-act="replay">Take this examination again</button>' : ''}
    </div>`, 'res-card gres-card');
  popIns(modal);
  tickCountdown();
}

function popIns(root) {
  [...root.querySelectorAll('.pre')].forEach((el, i) => setTimeout(() => {
    if (!el.isConnected) return;
    el.classList.remove('pre'); el.classList.add('in');
    Sound.play('appear', i % 4);
  }, 80 + i * 110));
}

function shareText() {
  const sq = { held: '🟩', back: '🟨', weak: '🟥', stand: '⬜', change: '⬜' };
  return [
    `🕯️ TABULA · Cross-Examination No. ${examNo}`,
    `${ME.short}: ${exam.topic}`,
    `${'🕯️'.repeat(S.candles)}${'▪️'.repeat(CANDLES - S.candles)} ${rankOf(S.candles)}`,
    S.events.map((e) => sq[e.res]).join(''),
    `${location.origin}${location.pathname}`,
  ].filter(Boolean).join('\n');
}
function share(btn) {
  const text = shareText();
  Sound.play('confirm');
  const done = () => { btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = 'Share'; }, 1600); };
  if (TOUCH && navigator.share) {
    navigator.share({ text }).catch((e) => { if (e && e.name !== 'AbortError') fallbackCopy(text, done); });
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea');
  ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
  ta.remove();
}

/* ============ MODALS ============ */
function openModal(html, cls = '') {
  modal.innerHTML = `<div class="modal-card px-panel ${cls}">${html}</div>`;
  modal.classList.remove('hidden');
  modal.firstElementChild.scrollTop = 0;
  Sound.play('paper');
}
function closeModal(quiet) {
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden'); modal.innerHTML = '';
  if (!quiet) Sound.play('close');
}
modal.addEventListener('click', (e) => {
  if (e.target === modal) { if (S.phase !== 'done') closeModal(); return; }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'close') closeModal();
  if (act === 'share') share(b);
  if (act === 'archive') openArchive();
  if (act === 'arch-close') { if (S.phase === 'done') showResults(); else closeModal(); }
  if (act === 'arch-exam') { const n = +b.dataset.n; location.href = location.pathname + (n === liveNo ? '' : `?no=${n}`); }
  if (act === 'replay') { delete save.days[saveKey]; writeSave(); location.reload(); }
  if (act === 'room') pickRoom(b.dataset.room);
  if (act === 'dev-unlock') devTryCode();
  if (act === 'dev-exam') location.search = `?exam=${b.dataset.n}`;
  if (act === 'dev-live') location.search = '';
  if (act === 'dev-lock') { try { localStorage.removeItem(DEV_FLAG); } catch (err) { /* ignore */ } location.search = ''; }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden') && S.phase !== 'done') closeModal();
});

function openHowTo() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Cross-Examination</h2>
    <ol class="howto">
      <li class="pre"><b>A great thinker questions you.</b> Each day it's one of the minds from that day's table.</li>
      <li class="pre"><b>Answer honestly.</b> Every answer goes on the record, and there are no right answers, only consistent ones.</li>
      <li class="pre"><b>Contradict yourself and you're caught.</b> Find the distinction that makes both answers true (one of three holds), or take an answer back.</li>
      <li class="pre"><b>You start with ${CANDLES} candles.</b> Taking an answer back snuffs one. A weak distinction snuffs one, and you still have to take one back. A distinction that holds costs nothing.</li>
      <li class="pre"><b>Sometimes you're only pressed:</b> no contradiction, just a hard consequence. Stand by it, or change your mind for free.</li>
    </ol>
    <p class="howto-p">At the end, see how your answers compare with the examiner's own, and where each of their answers comes from.</p>
    <div class="d-foot"><span></span><button class="btn" data-act="close">Got it</button></div>`);
  popIns(modal);
}

function openArchive() {
  Sound.unlock();
  const last = Math.min(liveNo, EXAMS.length);
  const nos = [];
  for (let n = last; n >= 1; n--) nos.push(n);
  openModal(`
    <button class="x" data-act="${S.phase === 'done' ? 'arch-close' : 'close'}" aria-label="Close">✕</button>
    <h2 class="howto-h">Examination archive</h2>
    <p class="howto-p">${last > 1 ? 'Every examination so far. Take the stand for any you missed.' : 'Past examinations will appear here, starting tomorrow.'}</p>
    <div class="dev-tables arch-tables">${nos.map((n) => {
      const r = save.days[`exam-${n}`];
      const x = EXAMS[n - 1];
      return `
      <button class="dev-table arch-table ${n === examNo && !devExam ? 'on' : ''}" data-act="arch-exam" data-n="${n}">
        <b>No. ${n}${n === liveNo ? ' · Today' : ''}</b>
        <span class="arch-date">${examDate(n).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <span>${esc(T(x.examiner).short)}: ${esc(x.topic)}</span>
        <span class="arch-status ${r && r.done ? 'done' : ''}">${r && r.done ? `${r.candles} of ${CANDLES} candles` : r ? 'In progress' : 'Not taken yet'}</span>
      </button>`;
    }).join('')}
    </div>`, 'dev-card arch-card');
}

/* ============ ROOM PICKER ============ */
const ROOM_KEY = 'tabula.room';
const savedRoom = (() => { try { const r = localStorage.getItem(ROOM_KEY); return ROOMS[r] && !Premium.roomLocked(r) ? r : 'library'; } catch (e) { return 'library'; } })();
let roomNow = savedRoom;
const roomPics = {};
function openRooms() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Choose a room</h2>
    <p class="howto-p">Same table, same hard questions. Pick where you take the stand.</p>
    <div class="rooms">${Object.keys(ROOMS).map((id) => {
      if (!roomPics[id]) roomPics[id] = Scene.preview(id).toDataURL();
      const r = ROOMS[id];
      const locked = Premium.roomLocked(id);
      return `
      <button class="room-opt ${id === roomNow ? 'on' : ''} ${locked ? 'locked' : ''}" data-act="room" data-room="${id}" aria-pressed="${id === roomNow}">
        <img src="${roomPics[id]}" alt="">
        <b>${esc(r.name)}</b><span>${esc(r.blurb)}</span>
        ${locked ? `<i class="room-lock">${Premium.NAME}</i>` : ''}
      </button>`;
    }).join('')}
    </div>`, 'dev-card room-card');
}
function pickRoom(id) {
  if (!ROOMS[id]) return;
  if (Premium.roomLocked(id)) { Premium.open('main', 'room'); return; }
  roomNow = id;
  try { localStorage.setItem(ROOM_KEY, id); } catch (e) { /* ignore */ }
  Scene.setRoom(id);
  closeModal();
}

/* ============ HASHING (dev code) ============ */
async function sha256(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text.trim().toLowerCase()));
    return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch (e) { return ''; } // crypto.subtle needs https or localhost
}
/* ============ DEV ============ */
function openDev() {
  if (!devUnlocked) {
    openModal(`
      <button class="x" data-act="close" aria-label="Close">✕</button>
      <h2 class="howto-h">Dev</h2>
      <p class="howto-p">Enter the code to unlock future examinations.</p>
      <form class="dev-form" id="dev-form" autocomplete="off">
        <input class="dev-input" id="dev-code" type="password" aria-label="Code" spellcheck="false">
        <button class="btn" type="submit" data-act="dev-unlock">Unlock</button>
      </form>
      <p class="dev-msg" id="dev-msg" role="alert"></p>`, 'dev-card');
    $('#dev-form').addEventListener('submit', (e) => { e.preventDefault(); devTryCode(); });
    setTimeout(() => $('#dev-code').focus(), 50);
    return;
  }
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Dev · choose an examination</h2>
    <p class="howto-p">Plays here are not saved.</p>
    <div class="dev-tables">${EXAMS.map((x, i) => `
      <button class="dev-table ${i + 1 === examNo ? 'on' : ''}" data-act="dev-exam" data-n="${i + 1}">
        <b>No. ${i + 1}</b><span>${esc(T(x.examiner).name)}</span><span class="arch-date">${examDate(i + 1).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
      </button>`).join('')}
    </div>
    ${Premium.devRow()}
    <div class="d-foot"><button class="link-btn" data-act="dev-lock">Lock dev mode</button><button class="btn btn-ghost" data-act="dev-live">Back to today's examination</button></div>`, 'dev-card');
}
async function devTryCode() {
  const input = $('#dev-code'), msg = $('#dev-msg');
  if (!input) return;
  if (await sha256(input.value) === DEV_HASH) {
    try { localStorage.setItem(DEV_FLAG, '1'); } catch (e) { /* ignore */ }
    Sound.play('fanfare');
    location.reload();
  } else {
    Sound.play('close');
    msg.textContent = 'Wrong code.';
    input.value = '';
    input.focus();
  }
}

/* ============ COUNTDOWN ============ */
let countdownTimer = 0;
function tickCountdown() {
  clearTimeout(countdownTimer);
  const els = document.querySelectorAll('.countdown');
  if (!els.length) return;
  const now = new Date();
  const next = startOfDay(now); next.setDate(next.getDate() + 1);
  let s = Math.max(0, Math.floor((next - now) / 1000));
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  els.forEach((el) => { el.textContent = [h, m, s].map((x) => String(x).padStart(2, '0')).join(':'); });
  countdownTimer = setTimeout(tickCountdown, 1000);
}

/* ============ SOUND CONTROLS ============ */
function renderHud() {
  $('#music-btn').classList.toggle('off', !Sound.musicOn);
  $('#sfx-btn').classList.toggle('off', !Sound.sfxOn);
  $('#music-btn').setAttribute('aria-pressed', String(Sound.musicOn));
  $('#sfx-btn').setAttribute('aria-pressed', String(Sound.sfxOn));
}
$('#music-btn').addEventListener('click', () => { Sound.unlock(); Sound.setMusic(!Sound.musicOn); renderHud(); Sound.play('click'); });
$('#sfx-btn').addEventListener('click', () => { Sound.unlock(); Sound.setSfx(!Sound.sfxOn); renderHud(); Sound.play('click'); });
$('#full-btn').addEventListener('click', () => {
  Sound.play('click');
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
});
['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, () => Sound.unlock(), { passive: true }));

// Tapping the examiner gets a nudge back to the question.
canvas.addEventListener('click', (e) => {
  if (S.phase !== 'board' || S.busy) return;
  const a = Scene.hitActor(e.clientX, e.clientY);
  if (a) { a.hop = 0.35; say(['Answer the question.', 'I am waiting.', 'Take your time. But answer.'][S.qi % 3]); }
});

/* ============ BOOT ============ */
$('#begin-btn').addEventListener('click', begin);
$('#howto-btn').addEventListener('click', () => { Sound.unlock(); openHowTo(); });
$('#archive-btn').addEventListener('click', () => { Sound.play('click'); openArchive(); });
if (devExam) { $('#dev-btn').textContent = `Dev · Exam ${devExam}`; $('#dev-btn').classList.add('on'); }
$('#dev-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openDev(); });
$('#room-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openRooms(); });

// A page opened in a hidden tab has no size yet: wait for one before drawing (as game.js does).
function boot() {
  Scene.sound = (name, arg) => Sound.play(name, arg);
  Scene.setRoom(savedRoom);
  Scene.init(canvas);
  if (exam) {
    Scene.setPanel([{ id: exam.examiner, seat: 'back' }]);
    Scene.actors[0].state = 'seated';
  }
  layout();
  renderHome();
  renderHud();
  Premium.init({ onChange: () => { if (S.phase === 'home') renderHome(); } });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionHome);
}
(function waitForSize() {
  if (window.innerWidth && window.innerHeight) { boot(); return; }
  let started = false;
  const go = () => { if (started || !window.innerWidth || !window.innerHeight) return; started = true; window.removeEventListener('resize', go); clearInterval(poll); boot(); };
  window.addEventListener('resize', go);
  const poll = setInterval(go, 250);
})();
