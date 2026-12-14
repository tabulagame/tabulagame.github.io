'use strict';

/* ============ CONFIG ============ */
// DAILY: a new table every day, counting from LAUNCH (table No. 1). Once the tables run out
// they start again from No. 1. Past tables can be played from the Archive.
const DAILY = true;
const LAUNCH = new Date(2026, 11, 9); // the date of table No. 1
// Fridays also get a second, lighter "side table" (SIDES in content.js), each with its own ribbon.
// Side table No. 1 is on SIDE_LAUNCH, No. 2 the Friday after, and so on; they cycle once they run out.
const SIDE_LAUNCH = new Date(2026, 11, 18);
const SAVE_KEY = 'tabula.v1';
const SEAT_ORDER = ['left', 'back', 'right'];

/* ============ DEV MODE ============ */
// Unlocked from the Dev button on the home screen. Lets you play any table with ?table=N.
// Dev plays are never saved, so they don't touch your real streak or twin.
// This is a convenience lock, not security: anyone can read the game's code.
const DEV_FLAG = 'tabula.dev';
const DEV_HASH = '787600ebe6d6c75b6bc0b2db0bfd6aeec78897b67d3192e2208bc8b714237841'; // SHA-256 of the code
const devUnlocked = (() => { try { return localStorage.getItem(DEV_FLAG) === '1'; } catch (e) { return false; } })();
const devTable = (() => {
  if (!devUnlocked) return 0;
  const n = parseInt(new URLSearchParams(location.search).get('table'), 10);
  return n >= 1 && n <= DAYS.length ? n : 0;
})();
// ?table=sN plays Friday side table N in dev mode.
const devSide = (() => {
  if (!devUnlocked) return 0;
  const m = /^s(\d+)$/i.exec(new URLSearchParams(location.search).get('table') || '');
  const n = m ? +m[1] : 0;
  return n >= 1 && n <= SIDES.length ? n : 0;
})();
const devPlay = !!(devTable || devSide); // dev plays are never saved or counted

/* ============ DATE + SAVE ============ */
const today = new Date();
const liveNo = DAILY ? Math.max(1, Math.round((startOfDay(today) - LAUNCH) / 864e5) + 1) : 1;
// The latest side table that has opened (0 before the first Friday), and whether today is a side-table Friday.
const sinceSide = Math.round((startOfDay(today) - SIDE_LAUNCH) / 864e5);
const liveSideNo = DAILY && sinceSide >= 0 ? Math.floor(sinceSide / 7) + 1 : 0;
const sideToday = liveSideNo > 0 && today.getDay() === 5;
// ?side=N plays side table N once its Friday has come. Played on a later day, it's an archive play.
const pubSide = (() => {
  if (devPlay) return 0;
  const n = parseInt(new URLSearchParams(location.search).get('side'), 10);
  return n >= 1 && n <= liveSideNo ? n : 0;
})();
const sideNo = devSide || pubSide;
const sideArchive = !!pubSide && !(pubSide === liveSideNo && sideToday);
// An archive table: ?no=N plays any table before today's. Future tables stay locked (dev mode aside).
const archiveNo = (() => {
  if (devPlay || sideNo) return 0;
  const n = parseInt(new URLSearchParams(location.search).get('no'), 10);
  return n >= 1 && n < liveNo ? n : 0;
})();
const dayNo = devTable || archiveNo || liveNo;
// Every result is saved under its table number, so each table is played once.
const todayKey = devTable ? `dev-${devTable}` : devSide ? `dev-s${devSide}` : sideNo ? `side-${sideNo}` : `table-${dayNo}`;
const tableFor = (no) => DAYS[(no - 1) % DAYS.length];
const sideFor = (no) => SIDES[(no - 1) % SIDES.length];
const isArchive = !!(archiveNo || sideArchive);

// Counts a started or finished table on the GoatCounter dashboard (tabula.goatcounter.com).
// Dev-mode tables are never counted, and nothing breaks if an ad blocker stops the counter.
function track(what) {
  if (devPlay) return;
  const name = (isArchive ? 'archive-' : '') + (sideNo ? 'side-' : '') + what;
  try {
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: name, title: sideNo ? `Tabula side table ${sideNo}` : `Tabula No. ${dayNo}`, event: true });
  } catch (e) { /* ignore */ }
}
const day = sideNo ? sideFor(sideNo) : tableFor(dayNo);
const panel = SEAT_ORDER.map((s) => day.panel.find((p) => p.seat === s)).filter(Boolean);

function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
function tableDate(no) { const d = new Date(LAUNCH); d.setDate(d.getDate() + no - 1); return d; }
function sideDate(no) { const d = new Date(SIDE_LAUNCH); d.setDate(d.getDate() + 7 * (no - 1)); return d; }
function dateKey(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

function loadSave() {
  try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.days) return s; } catch (e) { /* ignore */ }
  return { days: {} };
}
function writeSave() { if (devPlay) return; try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ } }
let save = devPlay ? { days: {} } : loadSave();
// Early saves were keyed by date and were all table No. 1. Re-key them so they still count.
if (!devPlay) {
  Object.keys(save.days).filter((k) => /^\d{4}-\d\d-\d\d$/.test(k)).forEach((k) => {
    const rec = save.days[k];
    delete save.days[k];
    if (!save.days[`table-${rec.no || 1}`]) save.days[`table-${rec.no || 1}`] = Object.assign({ date: k }, rec);
  });
}

function streak() {
  let n = 0;
  const d = startOfDay(new Date());
  // A day counts if a table was finished on it (records carry the date they were played).
  // Tables played from the archive don't count.
  const days = new Set(Object.entries(save.days).filter(([, r]) => !r.archive).map(([k, r]) => r.date || k));
  if (!days.has(dateKey(d))) d.setDate(d.getDate() - 1);
  while (days.has(dateKey(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// How often your own answer matched each thinker's, across every table you've sat at.
function twinStats() {
  const agg = {};
  Object.values(save.days).forEach((rec) => rec.rounds.forEach((r) => {
    Object.entries(r.rulings).forEach(([id, ans]) => {
      agg[id] = agg[id] || { agree: 0, total: 0 };
      agg[id].total++;
      if (ans === r.you) agg[id].agree++;
    });
  }));
  const list = Object.entries(agg).map(([id, v]) => ({ id, pct: Math.round((v.agree / v.total) * 100), agree: v.agree, total: v.total }));
  list.sort((a, b) => b.pct - a.pct || b.total - a.total);
  return list;
}

/* ============ STATE ============ */
const S = {
  phase: 'home', // home | walkin | intro | answer | predict | reveal | summary | results
  q: 0,
  you: null,
  preds: {},
  revealIdx: 0,
  rounds: [],
};

/* ============ DOM ============ */
const $ = (sel) => document.querySelector(sel);
const stage = $('#stage');
const dialog = $('#dialog');
const modal = $('#modal');
const tagsEl = $('#tags');
const homeEl = $('#home');
const skipHint = $('#skip-hint');
const canvas = $('#scene');

// Phones and tablets say "Tap" instead of "Click", and share through the phone's own share sheet.
const TOUCH = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const CLICK = TOUCH ? 'Tap' : 'Click';
skipHint.textContent = `${CLICK} to skip`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const T = (id) => THINKERS[id];
const portrait = (id, cls = '') => `<img class="pix portrait ${cls}" src="${portraitURL(id, T(id).color)}" alt="${esc(T(id).name)}">`;
const arrow = '<i class="arr"></i>';

/* ============ LAYOUT ============ */
// The room always fills the whole window. It scales by whole numbers so pixels stay square;
// on screens wider or taller than 16:9 the walls and floor simply continue.
let scale = 4;
let booted = false; // set by boot(), once the window has a size
let homeLift = 0; // phones: how far the room is pushed down on the home screen, in scene pixels
function layout() {
  const vw = window.innerWidth, vh = window.innerHeight;
  // Before boot, or while the window has no size (a hidden tab), there is nothing to draw at.
  if (!booted || !vw || !vh) return;
  const tall = vw / vh < 1.15; // phones and tall windows: room sits near the top, dialog below it
  document.body.classList.toggle('stack', tall);
  let s = tall ? vw / 200 : Math.min(vw / W, vh / H);
  if (s >= 2) s = Math.floor(s);
  scale = s;
  stage.style.width = `${vw}px`;
  stage.style.height = `${vh}px`;
  Scene.resize(vw, vh, s, tall, tall ? homeLift : 0);
  document.documentElement.style.setProperty('--u', `${s}px`);
  positionTags();
  if (typeof positionHome === 'function') positionHome();
}
window.addEventListener('resize', layout);

/* ============ TYPEWRITER ============ */
/*
  typeIn(root, opts): types out every [data-type] element inside root, one character at a time,
  with robot voice blips. Untyped text stays in place but invisible, so nothing jumps around.
  Elements with class "pre" pop in one by one once typing finishes. Click to skip.
*/
let typing = null;
function stopTyping() { if (typing && !typing.done) { typing.done = true; cancelAnimationFrame(typing.raf); } typing = null; }
function typeIn(root, { voice = 'narrator', speaker = null, cps = 70 } = {}) {
  stopTyping();
  const jobs = [];
  root.querySelectorAll('[data-type]').forEach((el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      const full = n.data;
      if (!full.trim()) return;
      const ghost = document.createElement('span');
      ghost.className = 'ghost';
      ghost.textContent = full;
      n.data = '';
      n.parentNode.insertBefore(ghost, n.nextSibling);
      jobs.push({ n, ghost, full, i: 0 });
    });
  });
  const pres = [...root.querySelectorAll('.pre')];
  const state = { done: false, raf: 0, typing: true };
  let ji = 0, acc = 0, last = performance.now(), count = 0;

  const popIn = () => {
    state.typing = false;
    pres.forEach((el, i) => setTimeout(() => {
      if (!el.isConnected) return;
      el.classList.remove('pre'); el.classList.add('in');
      Sound.play('appear', i % 4);
    }, 70 + i * 85));
  };
  state.finish = () => {
    if (state.done) return;
    jobs.forEach((j) => { j.n.data = j.full; j.ghost.remove(); });
    state.done = true;
    cancelAnimationFrame(state.raf);
    popIn();
  };
  const tick = (now) => {
    if (state.done) return;
    acc += ((now - last) / 1000) * cps;
    last = now;
    let n = Math.floor(acc);
    acc -= n;
    while (n-- > 0 && ji < jobs.length) {
      const j = jobs[ji];
      const ch = j.full[j.i];
      j.i++;
      j.n.data = j.full.slice(0, j.i);
      j.ghost.textContent = j.full.slice(j.i);
      if (/[A-Za-z0-9]/.test(ch) && count++ % 2 === 0) {
        Sound.voice(voice, ch);
        if (speaker) talk(speaker, 0.22);
      }
      if ('.!?'.includes(ch)) acc -= 6;
      else if (',;:'.includes(ch)) acc -= 3;
      if (j.i >= j.full.length) { j.ghost.remove(); ji++; }
    }
    if (ji >= jobs.length) { state.done = true; popIn(); return; }
    state.raf = requestAnimationFrame(tick);
  };
  typing = state;
  if (!jobs.length) { state.done = true; popIn(); return state; }
  state.raf = requestAnimationFrame(tick);
  return state;
}
function isTyping() { return typing && !typing.done; }

/* ============ TAGS (names + speech bubbles over the thinkers) ============ */
function renderTags() {
  const show = !['home', 'walkin'].includes(S.phase);
  tagsEl.innerHTML = !show ? '' : panel.map((p) => {
    const t = T(p.id);
    let extra = '';
    const dil = day.dilemmas[S.q];
    if (S.phase === 'predict' && S.preds[p.id]) extra = `<span class="tag-guess">${S.preds[p.id]}?</span>`;
    let bubble = '';
    if ((S.phase === 'reveal' || S.phase === 'summary') && dil) {
      const idx = panel.findIndex((x) => x.id === p.id);
      if (S.phase === 'summary' || idx <= S.revealIdx) {
        const ans = dil.rulings[p.id].answer;
        const ok = S.preds[p.id] === ans;
        bubble = `<div class="bubble ${ok ? 'ok' : 'no'} ${idx === S.revealIdx && S.phase === 'reveal' ? 'pop' : ''}">${ans}<span class="bubble-mark">${ok ? '✓' : '✗'}</span></div>`;
      }
    }
    return `<div class="tag" data-seat="${p.seat}">${bubble}<span class="tag-name" style="--c:${t.color}">${esc(t.short)}${extra}</span></div>`;
  }).join('');
  positionTags();
}
function positionTags() {
  tagsEl.querySelectorAll('.tag').forEach((el) => {
    const s = SEATS[el.dataset.seat];
    // Taller (HD) sprites push the label up so it clears the head.
    const a = Scene.actors.find((x) => x.seatName === el.dataset.seat);
    const top = a && a.restTop != null ? a.restTop - 2 : s.tag.y;
    const p = Scene.toScreen(s.tag.x, Math.min(s.tag.y, top));
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
  });
}

/* ============ HOME ============ */
// The home screen is the room itself: the table glows, a place card stands at each empty
// chair, and the big button sits over your own chair.
// A tiny pixel star (the same one as the edition ribbon) for side-table links; the pixel font has no ★.
const PX_STAR = '<i class="px-star"><svg viewBox="0 0 7 7" shape-rendering="crispEdges"><path d="M3 0h1v2H3zM0 2h7v1H0zM1 3h5v1H1zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4zM0 6h2v1H0zM5 6h2v1H5z"/></svg></i>';
function renderHome() {
  $('#home-kind').textContent = sideNo ? 'Friday side table' : 'No.';
  $('#home-no').textContent = sideNo || dayNo;
  // Special editions (e.g. No. 29, America) stamp a tag on the logo and bring their own tagline.
  const tag = $('#edition-tag');
  tag.hidden = !day.edition;
  $('.home-logo').classList.toggle('has-edition', !!day.edition);
  if (day.edition) {
    tag.innerHTML = `<i class="et-star"><svg viewBox="0 0 7 7" shape-rendering="crispEdges"><path d="M3 0h1v2H3zM0 2h7v1H0zM1 3h5v1H1zM2 4h3v1H2zM1 5h2v1H1zM4 5h2v1H4zM0 6h2v1H0zM5 6h2v1H5z"/></svg></i>${esc(day.edition)}`;
  }
  if (day.tagline) $('#tagline').textContent = day.tagline;
  const date = (archiveNo ? tableDate(dayNo) : sideArchive ? sideDate(sideNo) : today).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  $('#home-panel').innerHTML = panel.map((p, i) => `
    <button class="place-card" data-about="${p.id}" data-seat="${p.seat}" style="--c:${T(p.id).color};--i:${i}" title="About ${esc(T(p.id).name)}">
      <span class="pc-fold"></span>
      ${portrait(p.id)}
      <span class="pc-name">${esc(T(p.id).short)}</span>
      <span class="pc-title">${esc(T(p.id).title)}</span>
    </button>`).join('');

  const rec = save.days[todayKey];
  const meta = $('#home-meta');
  if (rec) {
    meta.innerHTML = isArchive || devPlay
      ? `${date} · you predicted <b>${scoreOf(rec)}</b>`
      : `You predicted <b>${scoreOf(rec)}</b> · next table in <b class="countdown">--:--:--</b>`;
  } else {
    meta.innerHTML = `${isArchive ? 'From the archive · ' : ''}${date} · 3 dilemmas · about 4 min`;
  }
  // Fridays: a link from the main table to the side table, and back again.
  const sideLink = $('#home-side');
  if (sideNo && !devPlay) {
    sideLink.innerHTML = `<a class="side-link" href="${location.pathname}">Back to today's main table</a>`;
  } else if (sideToday && !sideNo && !archiveNo && !devPlay) {
    const done = save.days[`side-${liveSideNo}`];
    sideLink.innerHTML = `<a class="side-link side-new" href="?side=${liveSideNo}">${PX_STAR}Friday side table: ${esc(sideFor(liveSideNo).edition)}${done ? ' · played' : ''}</a>`;
  } else sideLink.innerHTML = '';
  sideLink.hidden = !sideLink.innerHTML;
  $('#begin-btn').textContent = rec ? 'Return to the table' : 'Take your seat';

  const played = Object.keys(save.days).length;
  const twin = twinStats()[0];
  $('#home-stats').innerHTML = `
    <div class="stat px-panel" title="Days in a row at the table"><i class="ico ico-flame"></i><b>${streak()}</b><span>Streak</span></div>
    <div class="stat px-panel" title="Tables you have sat at"><i class="ico ico-scroll"></i><b>${played}</b><span>Tables</span></div>
    <div class="stat px-panel stat-twin" title="The thinker you agree with most">${twin ? `${portrait(twin.id, 'mini')}<b>${esc(T(twin.id).short)}</b><span>Twin · ${twin.pct}%</span>` : `<i class="ico ico-q"></i><b>?</b><span>Your twin</span>`}</div>`;

  positionHome();
  tickCountdown();
  const tagline = $('#tagline');
  tagline.setAttribute('data-type', '');
  setTimeout(() => typeIn($('.home-logo'), { cps: 40 }), 500);
}

// Pin the place cards to their chairs and the big button to your chair. Runs on every resize.
const CARD_AT = { left: [66, 80], back: [128, 52], right: [190, 80] };
function positionHome() {
  if (!homeEl || homeEl.classList.contains('gone')) return;
  positionButler();
  homeEl.querySelectorAll('.place-card').forEach((el) => {
    const [x, y] = CARD_AT[el.dataset.seat];
    const p = Scene.toScreen(x, y);
    el.style.left = `${p.x}px`;
    el.style.top = `${p.y}px`;
  });
  // The button's centre lands on your chair, unless that would push the footer off screen.
  const stack = document.body.classList.contains('stack');
  const cta = $('#home-cta'), foot = $('#home-foot');
  const chair = Scene.toScreen(128, 128);
  let top = chair.y - $('#begin-btn').offsetHeight / 2;
  if (!stack) top = Math.min(top, foot.offsetTop - cta.offsetHeight - Math.max(12, scale * 4));
  cta.style.top = `${Math.round(top)}px`;
  foot.style.top = stack ? `${Math.round(top + cta.offsetHeight + 22)}px` : '';
  // On a phone, centre the room (with its button and footer) in the space under the title.
  if (stack && S.phase === 'home' && !positionHome.busy) {
    const logo = homeEl.querySelector('.home-logo');
    const above = Scene.toScreen(0, 6).y - (logo.offsetTop + logo.offsetHeight);
    const below = window.innerHeight - (foot.offsetTop + foot.offsetHeight) - 12;
    const lift = Math.max(0, homeLift + Math.floor((below - above) / 2 / scale));
    if (lift !== homeLift) { homeLift = lift; positionHome.busy = true; layout(); positionHome.busy = false; }
  }
}
// Slide the room back up to its playing position as the home screen leaves.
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

/* ============ THE BUTLER ============ */
// He waits in the back-right corner of the home screen (butler.js). Click him for the fun fact
// of the day, typed into a speech bubble to his left; click again, or anywhere else, to close it.
const butlerBtn = $('#butler-btn'), butlerBubble = $('#butler-bubble');
let butlerTyping = null;
function positionButler() {
  if (typeof Butler === 'undefined') return;
  Butler.place();
  const b = Butler.box();
  Object.assign(butlerBtn.style, { left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` });
  if (butlerBubble.hidden) return;
  // the bubble's right edge sits just left of him, its tail at his head, kept on screen
  butlerBubble.style.maxWidth = `${Math.max(160, Math.min(360, b.left - 24))}px`;
  const head = b.top + b.height * 0.28;
  const h = butlerBubble.offsetHeight;
  const top = Math.max(10 + h / 2, Math.min(window.innerHeight - 10 - h / 2, head));
  butlerBubble.style.left = `${Math.round(b.left - 6)}px`;
  butlerBubble.style.top = `${Math.round(top)}px`;
  butlerBubble.style.setProperty('--tail', `${Math.round(h / 2 + head - top)}px`);
}
function openButler() {
  if (S.phase !== 'home' || Butler.state !== 'home') return;
  Sound.unlock();
  Sound.play('click');
  if (isTyping()) typing.finish();
  butlerBubble.innerHTML = `<div class="bb-kicker">Fun fact of the day</div><p data-type>${esc(Butler.fact())}</p>`;
  butlerBubble.hidden = false;
  butlerBubble.classList.remove('pop'); void butlerBubble.offsetWidth; butlerBubble.classList.add('pop');
  Butler.open = true;
  Butler.markRead();
  butlerBtn.setAttribute('aria-expanded', 'true');
  positionButler();
  butlerTyping = typeIn(butlerBubble, { voice: 'butler', cps: 60 });
}
function closeButler() {
  if (typeof Butler === 'undefined' || !Butler.open) return;
  if (typing && typing === butlerTyping) stopTyping();
  butlerTyping = null;
  Butler.open = false;
  butlerBubble.hidden = true;
  butlerBtn.setAttribute('aria-expanded', 'false');
}
if (typeof Butler !== 'undefined') {
  butlerBtn.addEventListener('click', () => { if (Butler.open) closeButler(); else openButler(); });
  butlerBtn.addEventListener('pointerenter', () => { if (Butler.state === 'home') { Butler.hover = true; Sound.play('hover'); } });
  butlerBtn.addEventListener('pointerleave', () => { Butler.hover = false; });
  butlerBubble.addEventListener('click', () => { if (isTyping() && typing === butlerTyping) typing.finish(); else closeButler(); });
  // a press anywhere else closes the bubble
  document.addEventListener('pointerdown', (e) => {
    if (Butler.open && !butlerBtn.contains(e.target) && !butlerBubble.contains(e.target)) closeButler();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeButler(); });
} else butlerBtn.hidden = true;

// Hovering a place card lights that guest's empty chair.
function hoverSeat(seat) {
  if (Scene.homeSeat === seat) return;
  Scene.homeSeat = seat;
  if (seat) Sound.play('hover');
}

function begin() {
  if (S.phase !== 'home') return;
  stopTyping();
  S.phase = 'walkin';
  if (!save.days[todayKey]) track('started');
  Sound.unlock();
  Sound.play('begin');
  Sound.enterRoom();
  homeEl.classList.add('leaving');
  // the butler snuffs his candle and walks off into the dark
  if (typeof Butler !== 'undefined') { closeButler(); Butler.leave(); }
  setTimeout(() => Sound.play('whoosh'), 120);
  Scene.homeSeat = null;
  dropHomeLift();
  setTimeout(() => { Scene.lightTarget = 1; Scene.spotTarget = 0; Sound.play('ignite'); }, 450);
  setTimeout(() => { homeEl.classList.add('gone'); }, 1100);
  setTimeout(() => {
    skipHint.classList.remove('hidden');
    Scene.walkIn(() => {
      skipHint.classList.add('hidden');
      if (save.days[todayKey]) { S.rounds = save.days[todayKey].rounds; S.phase = 'results'; renderTags(); showResults(); }
      else { S.phase = 'intro'; renderTags(); renderDialog(); }
    });
  }, 650);
}

/* ============ DIALOG ============ */
function kicker(text) { return `<div class="d-kicker">${text}</div>`; }
function dots() {
  return `<div class="q-dots">${day.dilemmas.map((_, i) => `<span class="${i < S.q ? 'done' : i === S.q ? 'now' : ''}"></span>`).join('')}</div>`;
}

function renderDialog() {
  const dil = day.dilemmas[S.q];
  let html = '';
  let voice = 'narrator', speaker = null;

  if (S.phase === 'intro') {
    const names = panel.map((p) => `<b style="color:${T(p.id).color}">${esc(T(p.id).short)}</b>`);
    html = `
      ${kicker('The table is set')}
      <p class="d-lead" data-type>Tonight ${names[0]}, ${names[1]} and ${names[2]} sit with you.</p>
      <p data-type>Each of them sees the world differently. <b>${CLICK} anyone at the table</b> to read how they think.</p>
      <p data-type>For each dilemma, you answer first. Then predict how each thinker would rule.</p>
      <div class="d-foot pre"><span></span><button class="btn" data-act="start">Begin ${arrow}</button></div>`;
  }

  if (S.phase === 'answer') {
    html = `
      <div class="d-head">${kicker(`Dilemma ${S.q + 1} of ${day.dilemmas.length} · ${esc(dil.title)}`)}${dots()}</div>
      <p class="d-prompt" data-type>${esc(dil.prompt)}</p>
      <div class="opts">${dil.options.map((o) => `
        <button class="opt pre" data-act="pick" data-k="${o.k}">
          <span class="opt-k">${o.k}</span><span class="opt-t">${esc(o.text)}</span>
        </button>`).join('')}</div>
      <div class="d-foot pre"><span class="hint">Your view comes first. Only the thinkers can be "right" tonight.</span>
        <button class="btn" data-act="lock" disabled>Lock it in ${arrow}</button></div>`;
  }

  if (S.phase === 'predict') {
    html = `
      <div class="d-head">${kicker(`Dilemma ${S.q + 1} · ${esc(dil.title)} · How would they rule?`)}${dots()}</div>
      <div class="predict">
        <div class="legend">${dil.options.map((o) => `<div class="lg ${S.you === o.k ? 'yours' : ''}"><span class="opt-k sm">${o.k}</span><span>${esc(o.text)}${S.you === o.k ? ' <em>(you)</em>' : ''}</span></div>`).join('')}</div>
        <div class="preds">${panel.map((p) => `
          <div class="pred pre" style="--c:${T(p.id).color}">
            <button class="pred-who" data-act="about" data-id="${p.id}" title="About ${esc(T(p.id).name)}">${portrait(p.id)}<span>${esc(T(p.id).short)}</span><i>?</i></button>
            <div class="pred-btns">${dil.options.map((o) => `<button class="chip" data-act="pred" data-id="${p.id}" data-k="${o.k}">${o.k}</button>`).join('')}</div>
          </div>`).join('')}</div>
      </div>
      <div class="d-foot"><span class="hint">Not sure? ${CLICK} a thinker to read about them.</span>
        <button class="btn" data-act="reveal" disabled>Reveal ${arrow}</button></div>`;
  }

  if (S.phase === 'reveal') {
    const p = panel[S.revealIdx];
    const r = dil.rulings[p.id];
    const opt = dil.options.find((o) => o.k === r.answer);
    const ok = S.preds[p.id] === r.answer;
    const last = S.revealIdx === panel.length - 1;
    voice = p.id; speaker = p.id;
    html = `
      <div class="d-head">${kicker(`Dilemma ${S.q + 1} · ${esc(dil.title)} · The table rules`)}${dots()}</div>
      <div class="rv" style="--c:${T(p.id).color}">
        ${portrait(p.id, 'big')}
        <div class="rv-body">
          <div class="rv-top"><span class="rv-name">${esc(T(p.id).short)}</span> rules <span class="opt-k">${r.answer}</span>
            <span class="verdict ${ok ? 'ok' : 'no'}">${ok ? '✓ You called it' : `✗ You guessed ${S.preds[p.id]}`}</span></div>
          <div class="rv-opt" data-type>"${esc(opt.text)}"</div>
          <p class="rv-why" data-type>${esc(r.why)}</p>
          <p class="src pre">Source: ${esc(r.source)}</p>
        </div>
      </div>
      <div class="d-foot"><span class="hint">${S.revealIdx + 1} of ${panel.length}</span>
        <button class="btn" data-act="next-reveal">${last ? 'See the verdict' : 'Next'} ${arrow}</button></div>`;
  }

  if (S.phase === 'summary') {
    const correct = panel.filter((p) => S.preds[p.id] === dil.rulings[p.id].answer).length;
    const allies = panel.filter((p) => dil.rulings[p.id].answer === S.you).map((p) => T(p.id).short);
    const last = S.q === day.dilemmas.length - 1;
    html = `
      <div class="d-head">${kicker(`Dilemma ${S.q + 1} · ${esc(dil.title)} · Verdict`)}${dots()}</div>
      <div class="sum">
        <div class="sum-score pre"><b>${correct}/${panel.length}</b><span>predicted</span></div>
        <div class="sum-rows">${panel.map((p) => {
          const a = dil.rulings[p.id].answer, g = S.preds[p.id];
          return `<div class="sum-row pre">${portrait(p.id, 'mini')}<span class="sr-name">${esc(T(p.id).short)}</span>
            <span class="sr-cell">ruled <b>${a}</b></span><span class="sr-cell ${g === a ? 'ok' : 'no'}">you guessed ${g} ${g === a ? '✓' : '✗'}</span></div>`;
        }).join('')}</div>
      </div>
      <p class="sum-you" data-type>You chose <b>${S.you}</b>. ${allies.length ? `You sided with <b>${allies.join(' and ')}</b>.` : 'Nobody at the table sided with you tonight.'}</p>
      <div class="d-foot pre"><span></span><button class="btn" data-act="next-q">${last ? 'Final verdict' : 'Next dilemma'} ${arrow}</button></div>`;
  }

  dialog.innerHTML = html;
  dialog.classList.toggle('hidden', !html);
  dialog.scrollTop = 0;
  renderTags();
  if (html) typeIn(dialog, { voice, speaker });
}

function talk(id, secs = 1.6) {
  const a = Scene.actor(id);
  if (a) a.talkUntil = Math.max(a.talkUntil, Scene.t + secs);
}

function setDisabled(sel, off) { const b = dialog.querySelector(sel); if (b) b.disabled = off; }

dialog.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) { if (isTyping()) typing.finish(); return; }
  if (b.disabled) return;
  const act = b.dataset.act;
  const dil = day.dilemmas[S.q];

  // Step events (seated, q1-answered, q1-predicted, ...) show on GoatCounter where players stop.
  if (act === 'start') { track('seated'); Sound.play('confirm'); S.phase = 'answer'; S.you = null; S.preds = {}; renderDialog(); }
  if (act === 'pick') {
    S.you = b.dataset.k;
    Sound.play('select');
    dialog.querySelectorAll('.opt').forEach((o) => o.classList.toggle('sel', o.dataset.k === S.you));
    setDisabled('[data-act="lock"]', false);
  }
  if (act === 'lock') { track(`q${S.q + 1}-answered`); Sound.play('confirm'); S.phase = 'predict'; renderDialog(); }
  if (act === 'pred') {
    const id = b.dataset.id;
    S.preds[id] = b.dataset.k;
    Sound.play('click');
    Scene.selected = id;
    const a = Scene.actor(id); if (a) a.hop = 0.35;
    dialog.querySelectorAll(`.chip[data-id="${id}"]`).forEach((c) => c.classList.toggle('sel', c.dataset.k === S.preds[id]));
    setDisabled('[data-act="reveal"]', !panel.every((p) => S.preds[p.id]));
    renderTags();
  }
  if (act === 'about') openAbout(b.dataset.id);
  if (act === 'reveal') {
    track(`q${S.q + 1}-predicted`);
    S.phase = 'reveal'; S.revealIdx = 0;
    revealOne();
  }
  if (act === 'next-reveal') {
    if (S.revealIdx < panel.length - 1) {
      S.revealIdx++;
      revealOne();
    } else {
      S.phase = 'summary'; Scene.selected = null;
      const rulings = {}; panel.forEach((p) => { rulings[p.id] = dil.rulings[p.id].answer; });
      S.rounds[S.q] = { you: S.you, preds: { ...S.preds }, rulings };
      const allies = panel.filter((p) => rulings[p.id] === S.you);
      allies.forEach((p) => { const a = Scene.actor(p.id); if (a) a.hop = 0.35; });
      Sound.play(allies.length ? 'agree' : 'click');
      renderDialog();
    }
  }
  if (act === 'next-q') {
    Sound.play('confirm');
    if (S.q < day.dilemmas.length - 1) {
      S.q++; S.phase = 'answer'; S.you = null; S.preds = {};
      renderDialog();
    } else {
      save.days[todayKey] = sideNo ? { side: sideNo, date: dateKey(today), rounds: S.rounds } : { no: dayNo, date: dateKey(today), rounds: S.rounds };
      if (isArchive) save.days[todayKey].archive = true;
      writeSave();
      track('finished');
      S.phase = 'results';
      stopTyping();
      dialog.classList.add('hidden');
      renderTags();
      showResults();
    }
  }
});

function revealOne() {
  const p = panel[S.revealIdx];
  const dil = day.dilemmas[S.q];
  Scene.selected = p.id;
  Sound.play('pop');
  const ok = S.preds[p.id] === dil.rulings[p.id].answer;
  setTimeout(() => Sound.play(ok ? 'correct' : 'wrong'), 160);
  renderDialog();
}

/* ============ MODALS ============ */
let showcase = null;
function openModal(html, cls = '') {
  modal.innerHTML = `<div class="modal-card px-panel ${cls}">${html}</div>`;
  modal.classList.remove('hidden');
  Sound.play('paper');
}
function closeModal() {
  if (modal.classList.contains('hidden')) return;
  modal.classList.add('hidden'); modal.innerHTML = '';
  showcase = null;
  Sound.play('close');
  // the dialog's own typing was finished when the modal opened; nothing to resume
}
modal.addEventListener('click', (e) => {
  if (e.target === modal) { if (S.phase !== 'results') closeModal(); return; }
  const b = e.target.closest('[data-act]');
  if (!b) { if (isTyping()) typing.finish(); return; }
  const act = b.dataset.act;
  if (act === 'close') closeModal();
  if (act === 'share') share(b);
  if (act === 'home') { if (devPlay) location.reload(); else location.href = location.pathname; }
  if (act === 'side') location.href = `${location.pathname}?side=${liveSideNo}`;
  if (act === 'arch-side') location.href = `${location.pathname}?side=${b.dataset.n}`;
  if (act === 'replay') { delete save.days[todayKey]; writeSave(); location.reload(); }
  if (act === 'archive') openArchive();
  if (act === 'feedback') openFeedback();
  if (act === 'fb-topic') pickFbTopic(b);
  if (act === 'fb-mail' && fbMail) fbMail();
  if (act === 'fb-back') showResults(true);
  if (act === 'arch-close') { if (S.phase === 'results') showResults(true); else closeModal(); }
  if (act === 'arch-table') { const n = +b.dataset.n; location.href = location.pathname + (n === liveNo ? '' : `?no=${n}`); }
  if (act === 'room') pickRoom(b.dataset.room);
  if (act === 'dev-unlock') devTryCode();
  if (act === 'dev-table') location.search = `?table=${b.dataset.n}`;
  if (act === 'dev-live') location.search = '';
  if (act === 'dev-lock') { try { localStorage.removeItem(DEV_FLAG); } catch (err) { /* ignore */ } location.search = ''; }
});

/* ============ ARCHIVE ============ */
function scoreOf(rec) {
  let got = 0, total = 0;
  rec.rounds.forEach((r) => Object.keys(r.rulings).forEach((id) => { total++; if (r.preds[id] === r.rulings[id]) got++; }));
  return `${got}/${total}`;
}
function openArchive() {
  Sound.unlock();
  const nos = [];
  for (let n = liveNo; n >= 1; n--) nos.push(n);
  const sides = [];
  for (let n = liveSideNo; n >= 1; n--) sides.push(n);
  const close = S.phase === 'results' ? 'arch-close' : 'close';
  openModal(`
    <button class="x" data-act="${close}" aria-label="Close">✕</button>
    <h2 class="howto-h">Archive</h2>
    <p class="howto-p">${liveNo > 1 ? 'Every table so far. Sit at any you missed. Tables played from the archive don\'t count toward your streak.' : 'Past tables will appear here, starting tomorrow.'}</p>
    <div class="dev-tables arch-tables">${nos.map((n) => {
      const rec = save.days[`table-${n}`];
      const names = SEAT_ORDER.map((seat) => tableFor(n).panel.find((p) => p.seat === seat)).filter(Boolean).map((p) => esc(T(p.id).short)).join(' · ');
      return `
      <button class="dev-table arch-table ${n === dayNo && !devPlay && !sideNo ? 'on' : ''}" data-act="arch-table" data-n="${n}">
        <b>No. ${n}${n === liveNo ? ' · Today' : ''}</b>
        <span class="arch-date">${tableDate(n).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <span>${names}</span>
        <span class="arch-status ${rec ? 'done' : ''}">${rec ? `Played · ${scoreOf(rec)}` : 'Not played yet'}</span>
      </button>`;
    }).join('')}
    </div>
    ${liveSideNo ? `<h3 class="arch-h">${PX_STAR}Friday side tables</h3>
    <div class="dev-tables arch-tables">${sides.map((n) => {
      const rec = save.days[`side-${n}`];
      const d = sideFor(n);
      const names = SEAT_ORDER.map((seat) => d.panel.find((p) => p.seat === seat)).filter(Boolean).map((p) => esc(T(p.id).short)).join(' · ');
      return `
      <button class="dev-table arch-table ${n === sideNo && !devPlay ? 'on' : ''}" data-act="arch-side" data-n="${n}">
        <b>${esc(d.edition)}${n === liveSideNo && sideToday ? ' · Today' : ''}</b>
        <span class="arch-date">${sideDate(n).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span>
        <span>${names}</span>
        <span class="arch-status ${rec ? 'done' : ''}">${rec ? `Played · ${scoreOf(rec)}` : 'Not played yet'}</span>
      </button>`;
    }).join('')}
    </div>` : ''}`, 'dev-card arch-card');
}

/* ============ ROOM PICKER ============ */
// The paintbrush in the top-left corner repaints the room. The choice is kept on this device.
const ROOM_KEY = 'tabula.room';
const savedRoom = (() => { try { const r = localStorage.getItem(ROOM_KEY); return ROOMS[r] && !Premium.roomLocked(r) ? r : 'library'; } catch (e) { return 'library'; } })();
let roomNow = savedRoom;
const roomPics = {};
function openRooms() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Choose a room</h2>
    <p class="howto-p">Same table, same thinkers. Pick where tonight's debate happens.</p>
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

/* ============ DEV PANEL ============ */
function openDev() {
  if (!devUnlocked) {
    openModal(`
      <button class="x" data-act="close" aria-label="Close">✕</button>
      <h2 class="howto-h">Dev</h2>
      <p class="howto-p">Enter the code to unlock future tables.</p>
      <form class="dev-form" id="dev-form" autocomplete="off">
        <input class="dev-input" id="dev-code" type="password" aria-label="Code" spellcheck="false">
        <button class="btn" type="submit" data-act="dev-unlock">Unlock</button>
      </form>
      <p class="dev-msg" id="dev-msg" role="alert"></p>`, 'dev-card');
    const input = $('#dev-code');
    $('#dev-form').addEventListener('submit', (e) => { e.preventDefault(); devTryCode(); });
    setTimeout(() => input.focus(), 50);
    return;
  }
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">Dev · choose a table</h2>
    <p class="howto-p">Plays here are not saved.${DAILY ? '' : ' Players see table No. 1 until daily tables are switched on (DAILY in game.js).'}</p>
    <div class="dev-tables">${DAYS.map((d, i) => `
      <button class="dev-table ${i + 1 === dayNo && !sideNo ? 'on' : ''}" data-act="dev-table" data-n="${i + 1}">
        <b>No. ${i + 1}</b><span>${d.panel.map((p) => esc(T(p.id).short)).join(' · ')}</span>
      </button>`).join('')}
    </div>
    <h3 class="arch-h">${PX_STAR}Friday side tables</h3>
    <div class="dev-tables">${SIDES.map((d, i) => `
      <button class="dev-table ${i + 1 === sideNo ? 'on' : ''}" data-act="dev-table" data-n="s${i + 1}">
        <b>Side ${i + 1} · ${esc(d.edition)}</b><span>${sideDate(i + 1).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} · ${d.panel.map((p) => esc(T(p.id).short)).join(' · ')}</span>
      </button>`).join('')}
    </div>
    ${Premium.devRow()}
    <div class="d-foot"><button class="link-btn" data-act="dev-lock">Lock dev mode</button><button class="btn btn-ghost" data-act="dev-live">Back to the live table</button></div>`, 'dev-card');
}

async function devTryCode() {
  const input = $('#dev-code'), msg = $('#dev-msg');
  if (!input) return;
  let hex = '';
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input.value.trim().toLowerCase()));
    hex = [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
  } catch (e) { /* crypto.subtle needs https or localhost */ }
  if (hex === DEV_HASH) {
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
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden') && S.phase !== 'results') closeModal();
});

function openAbout(id) {
  if (isTyping()) typing.finish();
  const t = T(id);
  const ps = Math.max(4, Math.round(scale * 1.6));
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <div class="about" style="--c:${t.color}">
      <div class="about-figure">
        <canvas class="pix showcase" width="32" height="46" style="width:${32 * ps}px;height:${46 * ps}px"></canvas>
        <div class="about-plate">${esc(t.short)}</div>
      </div>
      <div class="about-text">
        <div class="about-title">${esc(t.title)}</div>
        <h2>${esc(t.name)}</h2>
        <div class="about-meta">${esc(t.place)} · ${esc(t.years)}</div>
        <div class="about-tags">${t.tags.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
        <p class="about-idea" data-type>${esc(t.idea)}</p>
        <div class="about-asks pre"><span>Always asks</span>"${esc(t.asks)}"</div>
        <div class="about-work pre">Key work: <b>${esc(t.work)}</b></div>
      </div>
    </div>`, 'about-card');
  const cv = modal.querySelector('.showcase');
  const g = cv.getContext('2d');
  g.imageSmoothingEnabled = false;
  const typer = typeIn(modal, { voice: id, cps: 60 });
  if (Scene.actor(id) && S.phase !== 'home') talk(id, 1.2);
  const start = performance.now();
  showcase = cv;
  const frame = () => {
    if (showcase !== cv) return;
    drawShowcase(g, id, (performance.now() - start) / 1000, typer && typer.typing && !typer.done);
    requestAnimationFrame(frame);
  };
  frame();
}

function openHowTo() {
  openModal(`
    <button class="x" data-act="close" aria-label="Close">✕</button>
    <h2 class="howto-h">How to play</h2>
    <ol class="howto">
      <li class="pre"><b>Every day, three thinkers take their seats.</b> ${CLICK} any of them to read how they see the world.</li>
      <li class="pre"><b>Answer the dilemma yourself.</b> These are real problems leaders face today. There's no wrong answer for you.</li>
      <li class="pre"><b>Predict each thinker.</b> How would Hobbes rule? What about Confucius?</li>
      <li class="pre"><b>Hear the table.</b> Each thinker explains their ruling, with the source it comes from.</li>
    </ol>
    <p class="howto-p" data-type>Three dilemmas a night, plus a lighter side table every Friday. Over time, Tabula finds your philosophical twin: the thinker you agree with most.</p>
    <div class="d-foot"><span></span><button class="btn" data-act="close">Got it</button></div>`);
  typeIn(modal);
}

function shareText() {
  const ed = day.edition === 'America' ? ' · 🇺🇸 America' : day.edition ? ` · ★ ${day.edition}` : '';
  const lines = [sideNo ? `🏛️ TABULA · Friday side table${ed}` : `🏛️ TABULA No. ${dayNo}${ed}`];
  panel.forEach((p) => {
    const row = S.rounds.map((r) => (r.preds[p.id] === r.rulings[p.id] ? '🟩' : '🟥')).join('');
    lines.push(`${row} ${T(p.id).short}`);
  });
  const score = S.rounds.reduce((n, r) => n + panel.filter((p) => r.preds[p.id] === r.rulings[p.id]).length, 0);
  const twin = twinStats()[0];
  lines.push(`${score}/${S.rounds.length * panel.length}${twin ? ` · My twin: ${T(twin.id).short}` : ''}`);
  // The link back to the game, so anyone who sees a shared result can play (no ?table / ?no).
  lines.push(location.origin + location.pathname);
  return lines.join('\n');
}

function share(btn) {
  const text = shareText();
  Sound.play('confirm');
  const done = () => { btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = 'Share'; }, 1600); };
  // On phones, open the share sheet (Messages, Reddit, etc.). Closing it without sharing is fine.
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

/* ============ FEEDBACK ============ */
// A short form, opened from the home screen and from the verdict. Notes are sent through Web3Forms
// (web3forms.com), which forwards them to FEEDBACK_EMAIL. Its access key only lets people send to that
// inbox, so it's fine in public code. With no key, or if sending fails, the note opens in the player's
// own email app instead. The table, score and screen size go along, so a note about a ruling has its context.
const FEEDBACK_EMAIL = 'tabuladaily@gmail.com';
const FEEDBACK_KEY = ''; // the Web3Forms access key
const FB_TOPICS = ['A ruling', 'A bug', 'An idea', 'Something else'];
let fbTopic = '';
let fbMail = null; // sends the note by email instead, if the form can't
function feedbackContext() {
  const where = sideNo ? `Side table ${sideNo} (${day.edition})` : `No. ${dayNo}`;
  const lines = [`Table: ${where}${isArchive ? ' · archive' : ''}${devPlay ? ' · dev' : ''} · ${panel.map((p) => T(p.id).short).join(' / ')}`];
  if (S.rounds.length) {
    const score = S.rounds.reduce((n, r) => n + panel.filter((p) => r.preds[p.id] === r.rulings[p.id]).length, 0);
    lines.push(`Score: ${score}/${S.rounds.length * panel.length}`);
    S.rounds.forEach((r, i) => {
      lines.push(`D${i + 1} ${day.dilemmas[i].title}: you ${r.you} · ${panel.map((p) => `${T(p.id).short} guessed ${r.preds[p.id]}, ruled ${r.rulings[p.id]}`).join(' · ')}`);
    });
  } else {
    lines.push(`Screen: ${S.phase}`);
  }
  lines.push(`Device: ${TOUCH ? 'touch' : 'mouse'} · ${window.innerWidth}×${window.innerHeight}`);
  return lines.join('\n');
}
function openFeedback() {
  Sound.unlock();
  fbTopic = '';
  const close = S.phase === 'results' ? 'fb-back' : 'close';
  openModal(`
    <button class="x" data-act="${close}" aria-label="Close">✕</button>
    <h2 class="howto-h">Feedback</h2>
    <p class="howto-p">A ruling you'd argue with, a bug, an idea for the table: every note is read.</p>
    <form class="fb-form" id="fb-form" autocomplete="off">
      <div class="fb-topics" role="group" aria-label="What is it about?">${FB_TOPICS.map((t) => `<button type="button" class="fb-topic" data-act="fb-topic" data-t="${t}" aria-pressed="false">${t}</button>`).join('')}</div>
      <textarea class="dev-input fb-text" id="fb-text" maxlength="3000" rows="5" aria-label="Your feedback" placeholder="What's on your mind?"></textarea>
      <input class="dev-input fb-email" id="fb-email" type="email" inputmode="email" maxlength="120" aria-label="Your email (optional)" placeholder="Email, if you'd like a reply (optional)">
      <input class="fb-hp" id="fb-hp" type="text" name="botcheck" tabindex="-1" aria-hidden="true">
      <p class="fb-note">${S.rounds.length ? 'Your table and score are sent with it.' : 'The table you\'re on is sent with it.'} Or write to <a href="mailto:${FEEDBACK_EMAIL}">${FEEDBACK_EMAIL}</a>.</p>
      <p class="dev-msg" id="fb-msg" role="alert"></p>
      <div class="d-foot"><span></span><button class="btn" type="submit" id="fb-send">Send</button></div>
    </form>`, 'dev-card fb-card');
  $('#fb-form').addEventListener('submit', (e) => { e.preventDefault(); sendFeedback(); });
  if (!TOUCH) setTimeout(() => { const t = $('#fb-text'); if (t) t.focus(); }, 50);
}
function pickFbTopic(b) {
  fbTopic = fbTopic === b.dataset.t ? '' : b.dataset.t;
  Sound.play('click');
  modal.querySelectorAll('.fb-topic').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.t === fbTopic)));
}
async function sendFeedback() {
  const text = $('#fb-text'), msg = $('#fb-msg'), btn = $('#fb-send');
  const note = text.value.trim();
  if (note.length < 3) { msg.textContent = 'Write a few words first.'; text.focus(); return; }
  if ($('#fb-hp').value) return; // a bot filled the hidden field
  const email = $('#fb-email').value.trim();
  const subject = `Tabula feedback${fbTopic ? `: ${fbTopic.toLowerCase()}` : ''} · ${sideNo ? `side ${sideNo}` : `No. ${dayNo}`}`;
  const body = `${note}\n\n---\n${feedbackContext()}`;
  const viaMail = () => {
    location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Opening your email app. If nothing opens, write to ' + FEEDBACK_EMAIL + '.';
  };
  fbMail = viaMail;
  if (!FEEDBACK_KEY) { viaMail(); return; }
  btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FEEDBACK_KEY, subject, from_name: 'Tabula player', ...(email ? { email } : {}), message: body }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || !out.success) throw new Error(out.message || res.status);
    track('feedback-sent');
    Sound.play('fanfare');
    modal.querySelector('.modal-card').innerHTML = `
      <button class="x" data-act="${S.phase === 'results' ? 'fb-back' : 'close'}" aria-label="Close">✕</button>
      <h2 class="howto-h">Thank you</h2>
      <p class="howto-p">Your note is on its way to the table.${email ? ' If it needs an answer, you\'ll hear back.' : ''}</p>
      <div class="d-foot"><span></span><button class="btn" data-act="${S.phase === 'results' ? 'fb-back' : 'close'}">Back</button></div>`;
  } catch (e) {
    btn.disabled = false; btn.textContent = 'Send';
    msg.innerHTML = `That didn't go through. <button type="button" class="link-btn fb-mail" data-act="fb-mail">Send it by email instead</button>`;
    fbMail = viaMail;
  }
}

function showResults(quiet = false) {
  const total = S.rounds.length * panel.length;
  const score = S.rounds.reduce((n, r) => n + panel.filter((p) => r.preds[p.id] === r.rulings[p.id]).length, 0);
  const rank = score === total ? 'Mind reader' : score >= total * 0.7 ? 'Sharp student' : score >= total * 0.4 ? 'Keen listener' : 'Fresh mind';
  const twins = twinStats();
  const tonight = panel.map((p) => ({ id: p.id, n: S.rounds.filter((r) => r.rulings[p.id] === r.you).length }));
  openModal(`
    <div class="res">
      <div class="d-kicker">${sideNo ? `Tabula · ${esc(day.edition)} side table` : `Tabula No. ${dayNo}`} · Tonight's verdict</div>
      <div class="res-score pre"><b>${score}</b><span>/ ${total}</span></div>
      <div class="res-rank" data-type>${rank}</div>
      <div class="res-grid">
        ${panel.map((p) => `<div class="rg-row pre">${portrait(p.id, 'mini')}<span class="rg-name">${esc(T(p.id).short)}</span>
          ${S.rounds.map((r) => `<span class="sq ${r.preds[p.id] === r.rulings[p.id] ? 'ok' : 'no'}"></span>`).join('')}
          <span class="rg-agree">agreed with you ${tonight.find((x) => x.id === p.id).n}/${S.rounds.length}</span></div>`).join('')}
      </div>
      ${twins.length ? `<div class="res-twin pre">${portrait(twins[0].id, 'mini')}<div>Your philosophical twin so far is <b style="color:${T(twins[0].id).color}">${esc(T(twins[0].id).name)}</b>. You agree <b>${twins[0].pct}%</b> of the time.</div></div>` : ''}
      ${devPlay ? '<div class="res-next pre">Dev mode: this result is not saved</div>'
        : isArchive ? `<div class="res-next pre">From the archive · today's table is No. ${liveNo}</div>`
        : '<div class="res-next pre">Next table in <b class="countdown">--:--:--</b></div>'}
      ${sideToday && !sideNo && !archiveNo && !devPlay && !save.days[`side-${liveSideNo}`]
        ? `<button class="btn btn-ghost res-side pre" data-act="side">${PX_STAR}It's Friday: try the ${esc(sideFor(liveSideNo).edition)} side table</button>` : ''}
      <div class="res-actions pre">
        <button class="btn" data-act="share">Share</button>
        <button class="btn btn-ghost" data-act="archive">Archive</button>
        <button class="btn btn-ghost" data-act="home">${isArchive || sideNo ? 'Today' : 'Home'}</button>
      </div>
      <div class="res-links">
        <button class="link-btn" data-act="feedback">Send feedback</button>
        ${devPlay || isArchive ? '<button class="link-btn" data-act="replay">Play this table again</button>' : ''}
      </div>
    </div>`, 'res-card');
  if (quiet) return tickCountdown();
  Sound.play('fanfare');
  typeIn(modal);
  tickCountdown();
}

// One clock drives every "next table in" readout (home screen and results).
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
// Audio can only start after the first click or key press.
['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, () => Sound.unlock(), { once: false, passive: true }));

/* ============ CANVAS INPUT ============ */
stage.addEventListener('mousemove', (e) => {
  if (S.phase === 'home' || S.phase === 'walkin') { Scene.hovered = null; return; }
  if (e.target !== canvas) { Scene.hovered = null; canvas.style.cursor = ''; return; }
  const a = Scene.hitActor(e.clientX, e.clientY);
  const id = a ? a.id : null;
  if (id && id !== Scene.hovered) Sound.play('hover');
  Scene.hovered = id;
  canvas.style.cursor = a ? 'pointer' : '';
});
stage.addEventListener('mouseleave', () => { Scene.hovered = null; });
canvas.addEventListener('click', (e) => {
  if (S.phase === 'walkin') { Scene.skipWalkIn(); return; }
  if (S.phase === 'home') return;
  const a = Scene.hitActor(e.clientX, e.clientY);
  if (a) openAbout(a.id);
  else if (isTyping()) typing.finish();
});
skipHint.addEventListener('click', () => Scene.skipWalkIn());

/* ============ BOOT ============ */
$('#begin-btn').addEventListener('click', begin);
$('#howto-btn').addEventListener('click', () => { Sound.unlock(); openHowTo(); });
$('#archive-btn').addEventListener('click', () => { Sound.play('click'); openArchive(); });
$('#feedback-btn').addEventListener('click', () => { Sound.play('click'); openFeedback(); });
// Dev button in the top-left corner: shows which table a dev session is playing.
if (devPlay) { $('#dev-btn').textContent = devSide ? `Dev · Side ${devSide}` : `Dev · No. ${devTable}`; $('#dev-btn').classList.add('on'); }
$('#dev-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openDev(); });
$('#room-btn').addEventListener('click', () => { Sound.unlock(); Sound.play('click'); openRooms(); });
$('#home-panel').addEventListener('click', (e) => { const b = e.target.closest('[data-about]'); if (b) { Sound.unlock(); openAbout(b.dataset.about); } });
$('#home-panel').addEventListener('pointerover', (e) => { const b = e.target.closest('[data-seat]'); hoverSeat(b && S.phase === 'home' ? b.dataset.seat : null); });
$('#home-panel').addEventListener('pointerout', (e) => { if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest('[data-seat]')) hoverSeat(null); });
$('#home-panel').addEventListener('focusin', (e) => { const b = e.target.closest('[data-seat]'); if (b) hoverSeat(b.dataset.seat); });
$('#home-panel').addEventListener('focusout', () => hoverSeat(null));

Scene.sound = (name, arg) => Sound.play(name, arg);
Scene.setRoom(savedRoom);
// Start once the window has a real size. A page opened in a hidden or background tab, or in an
// in-app browser that is still sizing itself, can report 0x0 at first, and the room can't be
// drawn at that size. So wait for a resize (checking every so often too, in case none comes).
function boot() {
  booted = true;
  Scene.init(canvas);
  Scene.setPanel(panel);
  layout();
  renderHome();
  renderHud();
  Premium.init();
  // The pixel fonts change the button's height once they load, so pin the home screen again.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionHome);
}
const hasSize = () => window.innerWidth > 0 && window.innerHeight > 0;
if (hasSize()) boot();
else {
  const wait = () => {
    if (booted || !hasSize()) return;
    window.removeEventListener('resize', wait);
    clearInterval(poll);
    boot();
  };
  const poll = setInterval(wait, 250);
  window.addEventListener('resize', wait);
}
