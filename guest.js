'use strict';

/*
  MYSTERY GUEST: a daily guessing game in the same room as the main table.
  A thinker sits in the back chair as a silhouette. The player asks yes/no questions
  (from guests.js), flips down suspects themselves, and accuses when sure.
  Score = questions asked ("I never spoke on that" is free) + 2 for each wrong accusation.
*/

/* ============ CONFIG ============ */
const GUEST_LAUNCH = new Date(2026, 11, 13); // the date of Mystery Guest No. 1
const GUEST_SAVE = 'tabula.guest.v1';
const ACCUSATIONS = 3;
const WRONG_COST = 2;
const DEV_FLAG = 'tabula.dev';
const DEV_HASH = '787600ebe6d6c75b6bc0b2db0bfd6aeec78897b67d3192e2208bc8b714237841'; // same code as the main game
// Mystery Guest is part of Tabula+ (premium.js). Until Tabula+ opens it is behind a password as well;
// only its SHA-256 is kept here.
const GUEST_KEY = 'tabula.guest.key';
const GUEST_HASH = '787600ebe6d6c75b6bc0b2db0bfd6aeec78897b67d3192e2208bc8b714237841';

const params = new URLSearchParams(location.search);
const devUnlocked = (() => { try { return localStorage.getItem(DEV_FLAG) === '1'; } catch (e) { return false; } })();
const guestUnlocked = () => { if (Premium.has()) return true; try { return localStorage.getItem(GUEST_KEY) === '1'; } catch (e) { return false; } };
const devGuest = (() => {
  if (!devUnlocked) return 0;
  const n = parseInt(params.get('guest'), 10);
  return n >= 1 && n <= GUESTS.length ? n : 0;
})();

function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function dateKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function guestDate(no) { const d = new Date(GUEST_LAUNCH); d.setDate(d.getDate() + no - 1); return d; }

const today = new Date();
const liveNo = Math.max(1, Math.round((startOfDay(today) - GUEST_LAUNCH) / 864e5) + 1);
// Past guests can be played from the archive with ?no=N.
const archiveNo = (() => {
  if (devGuest) return 0;
  const n = parseInt(params.get('no'), 10);
  return n >= 1 && n < liveNo && n <= GUESTS.length ? n : 0;
})();
const guestNo = devGuest || archiveNo || liveNo;
// Once the written guests run out, the chair stays empty until new ones are added.
const guest = GUESTS[guestNo - 1] || null;
const saveKey = devGuest ? `dev-${devGuest}` : `guest-${guestNo}`;

function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(GUEST_SAVE)); if (s && s.days) return s; } catch (e) { /* ignore */ }
  return { days: {} };
}
const save = devGuest ? { days: {} } : loadSave();
function writeSave() { if (devGuest) return; try { localStorage.setItem(GUEST_SAVE, JSON.stringify(save)); } catch (e) { /* ignore */ } }

function track(what) {
  if (devGuest) return;
  const name = (archiveNo ? 'archive-' : '') + 'guest-' + what;
  try {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: `Mystery Guest No. ${guestNo}`, event: true });
  } catch (e) { /* ignore */ }
}

/* ============ STATE ============ */
const rec = save.days[saveKey] || null;
const S = {
  phase: 'home', // home | board | reveal | done
  asked: rec ? rec.asked.slice() : [],
  flips: rec ? rec.flips.slice() : [],
  accused: rec ? rec.accused.slice() : [],
  done: rec ? !!rec.done : false,
  won: rec ? !!rec.won : false,
  tab: 'times',
  accusing: false,
  busy: false,
};
const Q = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
const answerOf = (id) => guest.answers[id][0];
const wrongAccusations = () => S.accused.filter((id) => id !== guest.mystery).length;
const accusationsLeft = () => ACCUSATIONS - S.accused.length;
const counted = () => S.asked.filter((id) => answerOf(id) !== 's').length;
const scoreNow = () => counted() + wrongAccusations() * WRONG_COST;
const dateAsked = () => S.asked.some((id) => Q[id].date);

function persist() {
  if (!guest) return;
  save.days[saveKey] = { no: guestNo, date: dateKey(today), asked: S.asked, flips: S.flips, accused: S.accused, done: S.done, won: S.won, score: scoreNow() };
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
const canvas = $('#scene');
const TOUCH = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const CLICK = TOUCH ? 'Tap' : 'Click';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = (id) => THINKERS[id];
const portrait = (id, cls = '') => `<img class="pix portrait ${cls}" src="${portraitURL(id, T(id).color)}" alt="${esc(T(id).name)}">`;
const arrow = '<i class="arr"></i>';
const WORD = { y: 'Yes', n: 'No', s: 'Never spoke' };
const SAY = { y: 'Yes.', n: 'No.', s: 'I never spoke on that.' };

// The guest's voice: low and a little hollow, the same for every guest so it gives nothing away.
Sound.VOICES.shadow = { base: 230, wave: 'square', spread: 0.1 };

/* ============ LAYOUT ============ */
let scale = 4;
let homeLift = 0;
function layout() {
  const vw = window.innerWidth, vh = window.innerHeight;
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

// Phones: the board fills the screen below the guest. It starts at the table's edge, or higher
// on short screens (never above the guest's chest, so the face and the speech bubble stay in view).
function positionBoard() {
  if (!document.body.classList.contains('stack')) { board.style.top = ''; return; }
  const vh = window.innerHeight;
  const chest = Scene.toScreen(0, 62).y;
  const table = Scene.toScreen(0, 98).y;
  board.style.top = `${Math.round(Math.max(chest, Math.min(table, vh - 560)))}px`;
}

/* ============ THE GUEST'S NAME TAG + SPEECH BUBBLE ============ */
let bubble = null; // { text, cls }
function renderTags() {
  if (!guest || S.phase === 'home') { tagsEl.innerHTML = ''; return; }
  const shown = S.phase === 'done';
  const name = shown ? T(guest.mystery).short : '???';
  const col = shown ? T(guest.mystery).color : '#5a5070';
  tagsEl.innerHTML = `<div class="tag" data-seat="back">${bubble ? `<div class="bubble say ${bubble.cls}" id="say"></div>` : ''}<span class="tag-name" style="--c:${col}">${esc(name)}</span></div>`;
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
  });
}

// The guest speaks: the bubble types out with voice blips while the silhouette gestures.
let sayTimer = 0;
function guestSay(text, cls = '') {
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
  const voice = S.phase === 'done' ? guest.mystery : 'shadow';
  sayTimer = setInterval(() => {
    i++;
    shown.data = text.slice(0, i);
    ghost.textContent = text.slice(i);
    const ch = text[i - 1];
    if (/[A-Za-z]/.test(ch) && i % 2) Sound.voice(voice, ch);
    if (a) a.talkUntil = Math.max(a.talkUntil, Scene.t + 0.25);
    if (i >= text.length) clearInterval(sayTimer);
  }, 42);
}

/* ============ HOME ============ */
function renderHome() {
  $('#home-no').textContent = guestNo;
  const meta = $('#home-meta');
  const date = (archiveNo || devGuest ? guestDate(guestNo) : today).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  if (!guest) {
    $('#begin-btn').hidden = true;
    $('#tagline').textContent = 'The chair is empty tonight.';
    meta.innerHTML = `${date} · New guests are on the way`;
  } else if (S.done) {
    $('#tagline').textContent = S.won ? 'You unmasked tonight\'s guest.' : 'Tonight\'s guest kept the secret.';
    $('#begin-btn').textContent = 'See who it was';
    meta.innerHTML = archiveNo || devGuest
      ? `${date} · ${S.won ? `solved in <b>${scoreNow()}</b>` : 'not found'}`
      : `${S.won ? `Solved in <b>${scoreNow()}</b>` : 'Not found'} · next guest in <b class="countdown">--:--:--</b>`;
  } else {
    $('#begin-btn').textContent = !guestUnlocked() ? '🔒 Face the guest' : S.asked.length || S.accused.length ? 'Return to the guest' : 'Face the guest';
    meta.innerHTML = `${archiveNo ? 'From the archive · ' : ''}${date} · 10 suspects · yes or no`;
  }
  const done = Object.values(save.days).filter((r) => r.done);
  const solved = done.filter((r) => r.won);
  const best = solved.length ? Math.min(...solved.map((r) => r.score)) : null;
  $('#home-stats').innerHTML = `
    <div class="stat px-panel" title="Guests you have unmasked"><i class="ico ico-mask"></i><b>${solved.length}</b><span>Solved</span></div>
    <div class="stat px-panel" title="Your fewest questions"><i class="ico ico-q2"></i><b>${best == null ? '–' : best}</b><span>Best</span></div>`;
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
function dropHomeLift() {
  if (!homeLift) return;
  const from = homeLift, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 700);
    homeLift = Math.round(from * (1 - k) * (1 - k));
    layout();
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Phones: once the board leaves for the reveal, slide the room down to the middle of the screen.
function centreRoom() {
  if (!document.body.classList.contains('stack')) return;
  const VH = Math.max(H, Math.ceil(window.innerHeight / scale));
  const base = Math.min(Math.floor((VH - H) / 2), 18);
  const target = Math.max(0, Math.floor((VH - H) / 2) - base - 20);
  const from = homeLift, t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 700);
    homeLift = Math.round(from + (target - from) * (1 - (1 - k) * (1 - k)));
    layout();
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function begin() {
  if (S.phase !== 'home' || !guest) return;
  if (!guestUnlocked()) { Sound.unlock(); Sound.play('click'); if (Premium.stage === 'off') openLock(); else Premium.open('main', 'guest'); return; }
  S.phase = 'entering'; // leaves 'home' at once, so the phone layout stops centring the room
  Sound.unlock();
  Sound.play('begin');
  Sound.enterRoom();
  if (!S.asked.length && !S.accused.length && !S.done) track('started');
  homeEl.classList.add('leaving');
  setTimeout(() => Sound.play('whoosh'), 120);
  dropHomeLift();
  setTimeout(() => { Scene.lightTarget = S.done ? 1 : 0.75; Scene.spotTarget = 0; Sound.play('ignite'); }, 450);
  setTimeout(() => { homeEl.classList.add('gone'); }, 1100);
  setTimeout(() => {
    if (S.done) {
      S.phase = 'done';
      centreRoom();
      renderTags();
      guestSay(S.won ? 'Well asked.' : 'You did not find me.', '');
      setTimeout(showResults, 900);
      return;
    }
    S.phase = 'board';
    board.classList.remove('hidden');
    renderBoard();
    positionBoard();
    guestSay(S.asked.length ? 'Ask on.' : 'Ask, and I will answer.');
  }, 1000);
}

/* ============ BOARD ============ */
function renderBoard() {
  $('#b-no').textContent = `Guest No. ${guestNo}`;
  const n = scoreNow();
  $('#b-count').textContent = n;
  $('#b-count-word').textContent = n === 1 ? 'question' : 'questions';
  $('#b-acc').innerHTML = Array.from({ length: ACCUSATIONS }, (_, i) => `<i class="${i < S.accused.length ? 'used' : ''}"></i>`).join('');

  // the last answer, so it's clear what was just asked
  const last = S.asked[S.asked.length - 1];
  $('#b-last').innerHTML = last
    ? `<span class="bl-q">${esc(Q[last].q)}</span> <b class="ans ${answerOf(last)}">${WORD[answerOf(last)]}</b>${answerOf(last) === 's' ? ' <em>free</em>' : ''}`
    : `<span class="bl-q">Pick a question below. ${CLICK} suspects to flip them down.</span>`;

  // suspects
  $('#b-sus').innerHTML = guest.suspects.map((id) => {
    const flipped = S.flips.includes(id);
    const wrong = S.accused.includes(id) && id !== guest.mystery;
    return `<button class="sus ${flipped ? 'down' : ''} ${wrong ? 'wrong' : ''}" data-id="${id}" style="--c:${T(id).color}" aria-pressed="${flipped}" ${wrong ? 'disabled' : ''} title="${esc(T(id).name)}">
      <span class="sus-pic">${portrait(id)}</span><span class="sus-name">${esc(T(id).short)}</span></button>`;
  }).join('');

  // tabs
  const tabs = GUEST_TABS.map((t) => ({ id: t.id, label: t.short }));
  tabs.push({ id: 'asked', label: `Asked${S.asked.length ? ` ${S.asked.length}` : ''}` });
  $('#b-tabs').innerHTML = tabs.map((t) => `<button class="b-tab ${S.tab === t.id ? 'on' : ''}" role="tab" aria-selected="${S.tab === t.id}" data-tab="${t.id}">${esc(t.label)}</button>`).join('');

  renderQuestions();

  // footer
  $('#b-hint').textContent = S.accusing
    ? `${CLICK} the suspect you accuse.`
    : `${accusationsLeft()} ${accusationsLeft() === 1 ? 'accusation' : 'accusations'} left · wrong ones add ${WRONG_COST}`;
  const btn = $('#accuse-btn');
  btn.textContent = S.accusing ? 'Cancel' : 'Accuse';
  btn.classList.toggle('btn-ghost', S.accusing);
  board.classList.toggle('accusing', S.accusing);
}

function renderQuestions() {
  const box = $('#b-qs');
  const keep = box.dataset.tab === S.tab ? box.scrollTop : 0;
  const lockDates = dateAsked();
  let list;
  if (S.tab === 'asked') {
    list = S.asked.slice().reverse().map((id) => Q[id]);
    if (!list.length) { box.innerHTML = '<p class="qs-empty">Questions you ask show up here, newest first.</p>'; box.dataset.tab = S.tab; return; }
  } else {
    list = QUESTIONS.filter((q) => q.tab === S.tab);
  }
  box.innerHTML = (S.tab === 'times' && !lockDates ? '<p class="qs-note"><i class="cal"></i> You may ask only one date question per guest.</p>' : '')
    + list.map((q) => {
      const asked = S.asked.includes(q.id);
      const locked = !asked && q.date && lockDates;
      const a = asked ? answerOf(q.id) : '';
      return `<button class="qb ${asked ? 'asked' : ''} ${locked ? 'locked' : ''}" data-q="${q.id}" ${asked || locked ? 'disabled' : ''}>
        ${q.date ? '<i class="cal" title="Date question"></i>' : ''}<span class="qb-t">${esc(q.q)}</span>
        ${asked ? `<b class="ans ${a}">${WORD[a]}</b>` : locked ? '<span class="qb-lock">Date used</span>' : ''}
      </button>`;
    }).join('');
  box.dataset.tab = S.tab;
  box.scrollTop = keep;
}

function ask(id) {
  if (S.busy || S.done || S.asked.includes(id)) return;
  const q = Q[id];
  if (q.date && dateAsked()) return;
  Sound.play('select');
  S.asked.push(id);
  if (S.accusing) S.accusing = false;
  persist();
  if (S.asked.length === 1) track('asked');
  const a = answerOf(id);
  renderBoard();
  // flash the row that was just answered
  const row = board.querySelector(`.qb[data-q="${id}"]`);
  if (row) row.classList.add('just');
  const el = $('#b-last'); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  setTimeout(() => {
    guestSay(SAY[a], a);
    Sound.play(a === 'y' ? 'agree' : a === 'n' ? 'click' : 'paper');
  }, 180);
}

function flip(id) {
  const i = S.flips.indexOf(id);
  if (i >= 0) S.flips.splice(i, 1); else S.flips.push(id);
  Sound.play(i >= 0 ? 'appear' : 'click', 1);
  persist();
  const el = board.querySelector(`.sus[data-id="${id}"]`);
  if (el) { el.classList.toggle('down', i < 0); el.setAttribute('aria-pressed', String(i < 0)); }
}

board.addEventListener('click', (e) => {
  if (S.phase !== 'board' || S.busy) return;
  const sus = e.target.closest('.sus');
  if (sus && !sus.disabled) {
    if (S.accusing) confirmAccuse(sus.dataset.id);
    else flip(sus.dataset.id);
    return;
  }
  const tab = e.target.closest('.b-tab');
  if (tab) { S.tab = tab.dataset.tab; Sound.play('click'); renderBoard(); $('#b-qs').scrollTop = 0; return; }
  const qb = e.target.closest('.qb');
  if (qb && !qb.disabled) { ask(qb.dataset.q); return; }
  if (e.target.closest('#accuse-btn')) {
    S.accusing = !S.accusing;
    Sound.play(S.accusing ? 'select' : 'close');
    renderBoard();
  }
});

/* ============ ACCUSING ============ */
function confirmAccuse(id) {
  const left = accusationsLeft();
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <div class="acc" style="--c:${T(id).color}">
      ${portrait(id, 'big')}
      <div>
        <div class="d-kicker">Accuse the guest</div>
        <h2 class="acc-h">Are you <span>${esc(T(id).name)}</span>?</h2>
        <p class="howto-p">${left === 1 ? 'This is your <b>last</b> accusation.' : `You have <b>${left}</b> accusations left.`} A wrong one adds ${WRONG_COST} to your count.</p>
      </div>
    </div>
    <div class="d-foot"><button class="btn btn-ghost" data-act="close">Not yet</button><button class="btn btn-accuse" data-act="accuse" data-id="${id}">Accuse ${arrow}</button></div>`, 'acc-card');
}

function accuse(id) {
  closeModal(true);
  S.accusing = false;
  S.accused.push(id);
  if (id === guest.mystery) { finish(true); return; }
  if (!S.flips.includes(id)) S.flips.push(id);
  persist();
  Sound.play('wrong');
  renderBoard();
  const a = Scene.actors[0]; if (a) a.hop = 0.35;
  if (accusationsLeft() <= 0) {
    S.busy = true;
    guestSay(`No. I am not ${T(id).short}.`, 'n');
    setTimeout(() => finish(false), 1700);
  } else {
    guestSay(`No. I am not ${T(id).short}.`, 'n');
  }
}

/* ============ REVEAL + RESULTS ============ */
function finish(won) {
  S.busy = true;
  S.done = true;
  S.won = won;
  persist();
  track(won ? 'solved' : 'stumped');
  board.classList.add('leaving');
  setTimeout(() => { board.classList.add('hidden'); board.classList.remove('leaving'); centreRoom(); }, 400);
  if (won) Sound.play('correct'); else Sound.play('wrong');
  // the candles flare and the shadow lifts in steps
  setTimeout(() => {
    Scene.lightTarget = 1;
    Sound.play('ignite');
    const a = Scene.actors[0];
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / 1400);
      if (a) a.shadow = 1 - k;
      if (k < 1) requestAnimationFrame(step);
      else {
        S.phase = 'done';
        Scene.dust(128, 66);
        if (a) a.hop = 0.35;
        guestSay(won ? `Well asked. I am ${T(guest.mystery).short}.` : `You did not find me. I am ${T(guest.mystery).short}.`);
        if (won) Sound.play('fanfare');
        setTimeout(() => { S.busy = false; showResults(); }, 1900);
      }
    };
    requestAnimationFrame(step);
  }, 500);
}

function rankOf(n) {
  if (n <= 4) return 'Oracle';
  if (n <= 7) return 'Sharp eye';
  if (n <= 11) return 'Keen detective';
  return 'Patient sleuth';
}

// One square per move: a question (yellow), a free answer (grey), a wrong accusation (red), the right one (green).
function moveSquares() {
  const moves = S.asked.map((id) => (answerOf(id) === 's' ? 'free' : 'q'));
  // accusations happened between questions; the save doesn't keep that order, so they go at the end
  S.accused.forEach((id) => moves.push(id === guest.mystery ? 'win' : 'miss'));
  return moves;
}

function showResults() {
  const t = T(guest.mystery);
  const n = scoreNow();
  const asked = S.asked.map((id) => Q[id]);
  const moves = moveSquares();
  const more = liveNo < GUESTS.length;
  openModal(`
    <div class="gres" style="--c:${t.color}">
      <div class="d-kicker">Mystery Guest No. ${guestNo} · Unmasked</div>
      <div class="gres-who pre">
        ${portrait(guest.mystery, 'big')}
        <div>
          <div class="about-title">${esc(t.title)}</div>
          <h2>${esc(t.name)}</h2>
          <div class="about-meta">${esc(t.place)} · ${esc(t.years)}</div>
        </div>
      </div>
      ${S.won
        ? `<div class="res-score pre"><b>${n}</b><span>${n === 1 ? 'question' : 'questions'}</span></div><div class="res-rank pre">${rankOf(n)}</div>`
        : `<div class="res-score pre lost"><b>Not found</b></div><div class="res-rank pre">The guest kept the secret this time</div>`}
      <div class="moves pre" aria-hidden="true">${moves.map((m) => `<i class="mv ${m}"></i>`).join('')}</div>
      <p class="gres-idea pre">${esc(t.idea)}</p>
      ${asked.length ? `
      <div class="gres-log pre">
        <div class="gl-h">What ${esc(t.short)} told you</div>
        ${asked.map((q) => { const [a, why] = guest.answers[q.id]; return `
          <div class="gl-row"><div class="gl-q"><span>${esc(q.q)}</span><b class="ans ${a}">${WORD[a]}</b></div><div class="gl-why">${esc(why)}</div></div>`; }).join('')}
      </div>` : ''}
      ${devGuest ? '<div class="res-next pre">Dev mode: this result is not saved</div>'
        : archiveNo ? `<div class="res-next pre">From the archive · today's guest is No. ${Math.min(liveNo, GUESTS.length)}</div>`
        : more ? '<div class="res-next pre">Next guest in <b class="countdown">--:--:--</b></div>'
        : '<div class="res-next pre">More guests are on the way</div>'}
      <div class="res-actions pre">
        <button class="btn" data-act="share">Share</button>
        <button class="btn btn-ghost" data-act="archive">Archive</button>
        <a class="btn btn-ghost" href="./">The Table</a>
      </div>
      ${devGuest || archiveNo ? '<button class="link-btn" data-act="replay">Play this guest again</button>' : ''}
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
  const sq = { q: '🟨', free: '⬜', miss: '🟥', win: '🟩' };
  const n = scoreNow();
  return [
    `🕯️ TABULA · Mystery Guest No. ${guestNo}`,
    moveSquares().map((m) => sq[m]).join(''),
    S.won ? `Unmasked in ${n} ${n === 1 ? 'question' : 'questions'}` : 'The guest stayed hidden',
    `${location.origin}${location.pathname}`,
  ].join('\n');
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
  if (act === 'accuse') accuse(b.dataset.id);
  if (act === 'share') share(b);
  if (act === 'archive') openArchive();
  if (act === 'arch-close') { if (S.phase === 'done') showResults(); else closeModal(); }
  if (act === 'arch-guest') { const n = +b.dataset.n; location.href = location.pathname + (n === liveNo ? '' : `?no=${n}`); }
  if (act === 'replay') { delete save.days[saveKey]; writeSave(); location.reload(); }
  if (act === 'room') pickRoom(b.dataset.room);
  if (act === 'dev-unlock') devTryCode();
  if (act === 'lock-try') lockTry();
  if (act === 'dev-guest') location.search = `?guest=${b.dataset.n}`;
  if (act === 'dev-live') location.search = '';
  if (act === 'dev-lock') { try { localStorage.removeItem(DEV_FLAG); } catch (err) { /* ignore */ } location.search = ''; }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden') && S.phase !== 'done') closeModal();
});

function openHowTo() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Mystery Guest</h2>
    <ol class="howto">
      <li class="pre"><b>A great thinker sits across from you in shadow.</b> They are one of the ten suspects on your board.</li>
      <li class="pre"><b>Ask yes-or-no questions</b> about their times, their life and their ideas. Each question adds 1 to your count.</li>
      <li class="pre"><b>"I never spoke on that"</b> is a free answer. It doesn't count, but it's still a clue.</li>
      <li class="pre"><b>Only one date question per guest.</b> They're marked with a little calendar.</li>
      <li class="pre"><b>${CLICK} suspects to flip them down</b> as you rule them out. The board won't do it for you: you have to know your thinkers.</li>
      <li class="pre"><b>Accuse when you're sure.</b> You get ${ACCUSATIONS} accusations, and a wrong one adds ${WRONG_COST}.</li>
    </ol>
    <p class="howto-p">The fewer questions, the better. Once the guest is unmasked, you can read the reasoning and source behind every answer they gave.</p>
    <div class="d-foot"><span></span><button class="btn" data-act="close">Got it</button></div>`);
  popIns(modal);
}

function openArchive() {
  Sound.unlock();
  const last = Math.min(liveNo, GUESTS.length);
  const nos = [];
  for (let n = last; n >= 1; n--) nos.push(n);
  openModal(`
    <button class="x" data-act="${S.phase === 'done' ? 'arch-close' : 'close'}" aria-label="Close">✕</button>
    <h2 class="howto-h">Guest archive</h2>
    <p class="howto-p">${last > 1 ? 'Every guest so far. Sit with any you missed.' : 'Past guests will appear here, starting tomorrow.'}</p>
    <div class="dev-tables arch-tables">${nos.map((n) => {
      const r = save.days[`guest-${n}`];
      const g = GUESTS[n - 1];
      return `
      <button class="dev-table arch-table ${n === guestNo && !devGuest ? 'on' : ''}" data-act="arch-guest" data-n="${n}">
        <b>No. ${n}${n === liveNo ? ' · Today' : ''}</b>
        <span class="arch-date">${guestDate(n).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <span>${r && r.done ? esc(T(g.mystery).name) : '??? · in shadow'}</span>
        <span class="arch-status ${r && r.done ? 'done' : ''}">${r && r.done ? (r.won ? `Solved · ${r.score}` : 'Not found') : r ? 'In progress' : 'Not played yet'}</span>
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
    <p class="howto-p">Same table, same shadowy guest. Pick where you meet.</p>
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

/* ============ PASSWORD ============ */
async function sha256(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text.trim().toLowerCase()));
    return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch (e) { return ''; } // crypto.subtle needs https or localhost
}
function openLock() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">The door is locked</h2>
    <p class="howto-p">The guest only sees visitors who know the password.</p>
    <form class="dev-form" id="lock-form" autocomplete="off">
      <input class="dev-input" id="lock-code" type="password" aria-label="Password" spellcheck="false" autocapitalize="off">
      <button class="btn" type="submit" data-act="lock-try">Enter</button>
    </form>
    <p class="dev-msg" id="lock-msg" role="alert"></p>`, 'dev-card');
  $('#lock-form').addEventListener('submit', (e) => { e.preventDefault(); lockTry(); });
  setTimeout(() => $('#lock-code').focus(), 50);
}
async function lockTry() {
  const input = $('#lock-code'), msg = $('#lock-msg');
  if (!input) return;
  const plus = await Premium.tryCode(input.value); // a Tabula+ code opens the door too
  if (plus || await sha256(input.value) === GUEST_HASH) {
    if (!plus) try { localStorage.setItem(GUEST_KEY, '1'); } catch (e) { /* ignore */ }
    track('unlocked');
    closeModal(true);
    Sound.play('fanfare');
    renderHome();
    begin();
  } else {
    Sound.play('close');
    msg.textContent = 'That is not the password.';
    input.value = '';
    input.focus();
  }
}

/* ============ DEV ============ */
function openDev() {
  if (!devUnlocked) {
    openModal(`
      <button class="x" data-act="close" aria-label="Close">✕</button>
      <h2 class="howto-h">Dev</h2>
      <p class="howto-p">Enter the code to unlock future guests.</p>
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
    <h2 class="howto-h">Dev · choose a guest</h2>
    <p class="howto-p">Plays here are not saved.</p>
    <div class="dev-tables">${GUESTS.map((g, i) => `
      <button class="dev-table ${i + 1 === guestNo ? 'on' : ''}" data-act="dev-guest" data-n="${i + 1}">
        <b>No. ${i + 1}</b><span>${esc(T(g.mystery).name)}</span><span class="arch-date">${guestDate(i + 1).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
      </button>`).join('')}
    </div>
    ${Premium.devRow()}
    <div class="d-foot"><button class="link-btn" data-act="dev-lock">Lock dev mode</button><button class="btn btn-ghost" data-act="dev-live">Back to today's guest</button></div>`, 'dev-card');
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

// Tapping the guest just gets a shrug: no peeking.
canvas.addEventListener('click', (e) => {
  if (S.phase !== 'board' || S.busy) return;
  const a = Scene.hitActor(e.clientX, e.clientY);
  if (a) { a.hop = 0.35; guestSay(['Ask, and I will answer.', 'Patience.', 'A question, please.'][S.asked.length % 3]); }
});

/* ============ BOOT ============ */
$('#begin-btn').addEventListener('click', begin);
$('#howto-btn').addEventListener('click', () => { Sound.unlock(); openHowTo(); });
$('#archive-btn').addEventListener('click', () => { Sound.play('click'); openArchive(); });
if (devGuest) { $('#dev-btn').textContent = `Dev · Guest ${devGuest}`; $('#dev-btn').classList.add('on'); }
$('#dev-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openDev(); });
$('#room-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openRooms(); });

Scene.sound = (name, arg) => Sound.play(name, arg);
Scene.setRoom(savedRoom);
Scene.init(canvas);
if (guest) {
  Scene.setPanel([{ id: guest.mystery, seat: 'back' }]);
  const a = Scene.actors[0];
  a.state = 'seated';
  a.shadow = S.done ? 0 : 1;
}
layout();
renderHome();
renderHud();
Premium.init({ onChange: () => { if (S.phase === 'home') renderHome(); } });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionHome);
