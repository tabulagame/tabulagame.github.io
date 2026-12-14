'use strict';

/*
  TABULA+ : the paid extras. The daily table stays free and complete; Tabula+ adds things around it.

  Honor system, no server. A Stripe Payment Link sends buyers back to
  https://tabuladaily.com/?unlock=CODE after they pay. This file checks the code against the SHA-256
  hashes in HASHES, keeps it in localStorage, and shows it to the player so they can unlock Tabula+
  in another browser too. (Phones keep each browser apart: buying inside the Reddit app doesn't
  unlock Safari.) Codes are normalised before hashing: lower case, letters and digits only.

  STAGE says what players see:
    'off'    nothing. Dev mode still sees everything, to test it.
    'teaser' the Tabula+ button; tapping it shows a short "coming soon" card (and counts the tap).
             Players who already hold a code see the full panel.
    'live'   the buy button opens BUY_URL, and PLUS_ROOMS are locked for players without Tabula+.
  Dev mode counts as Tabula+. The dev panel can pretend another stage, or show the game as a free player.

  Loaded by index.html and guest.html before game.js / guest.js. It uses their openModal() and closeModal().
*/
const Premium = (() => {
  /* ============ CONFIG ============ */
  const NAME = 'Tabula+';
  const PRICE = '$1';
  const STAGE = 'teaser';
  const BUY_URL = ''; // the Stripe Payment Link
  const HASHES = [
    '02683742867e484f324e253ae52e89934ba76b7c458274bd69ecf7c7e8804112',
  ];
  const PLUS_ROOMS = ['stoa', 'pavilion']; // locked when STAGE is 'live'; the Library is always free
  const CONTACT = 'tabuladaily@gmail.com';
  const PERKS = [
    { name: 'Mystery Guest', text: 'A daily one-on-one. A great mind sits in shadow across the table: find out who in as few questions as you can.', ready: true, href: 'guest.html' },
    { name: 'New rooms', text: 'Hold the debate in the Stoa at sunset or a scholar\'s pavilion at night, plus every room added later.', ready: true },
    { name: 'Cross-Examination', text: 'A daily grilling. One thinker from that day\'s table questions you and catches every contradiction. Keep your candles lit.', ready: true, href: 'exam.html' },
    { name: 'More one-on-one games', text: 'Forged quotes, twisting thought experiments and more, face to face with one thinker.', ready: false },
    { name: 'Your own seat', text: 'Dress the figure in the empty chair.', ready: false },
  ];

  const KEY = 'tabula.plus';              // the player's code, once it checks out
  const DEV_FLAG = 'tabula.dev';
  const TEST_STAGE = 'tabula.plus.stage'; // dev only: pretend STAGE is this
  const TEST_FREE = 'tabula.plus.free';   // dev only: see the game as a player without Tabula+
  const STAGES = ['off', 'teaser', 'live'];

  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { /* ignore */ } };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const dev = get(DEV_FLAG) === '1';
  const stage = (() => { const t = dev && get(TEST_STAGE); return STAGES.includes(t) ? t : STAGE; })();
  const asFree = dev && get(TEST_FREE) === '1';
  const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const pretty = (n) => n.toUpperCase().match(/.{1,4}/g).join('-');
  const here = location.pathname.split('/').pop() || 'index.html';

  async function hash(n) {
    try {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(n));
      return [...new Uint8Array(buf)].map((x) => x.toString(16).padStart(2, '0')).join('');
    } catch (e) { return ''; } // crypto.subtle needs https or localhost
  }

  const has = () => !!get(KEY) || (dev && !asFree);
  const visible = () => dev || stage !== 'off';
  const roomLocked = (id) => stage === 'live' && PLUS_ROOMS.includes(id) && !has();

  function count(what) {
    if (dev) return;
    try {
      if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: `plus-${what}`, title: NAME, event: true });
    } catch (e) { /* ignore */ }
  }

  let onChange = null;
  const changed = () => { renderButton(); if (onChange) onChange(); };

  async function tryCode(raw) {
    const n = norm(raw);
    if (n.length < 4 || !HASHES.includes(await hash(n))) return false;
    const first = !get(KEY);
    set(KEY, pretty(n));
    if (first) count('unlocked');
    changed();
    return true;
  }

  // A code that came back from the checkout page: take it out of the address bar right away, so a
  // shared or bookmarked link doesn't carry it, and check it while the page loads.
  const urlCode = (() => {
    const p = new URLSearchParams(location.search);
    if (!p.has('unlock')) return null;
    const code = p.get('unlock');
    p.delete('unlock');
    const q = p.toString();
    try { history.replaceState(null, '', location.pathname + (q ? `?${q}` : '') + location.hash); } catch (e) { /* ignore */ }
    return tryCode(code);
  })();

  // A kept code that is no longer valid (a retired code) is dropped.
  (async () => {
    const kept = get(KEY);
    if (kept && !HASHES.includes(await hash(norm(kept)))) { set(KEY, null); changed(); }
  })();

  /* ============ THE PANEL ============ */
  let from = '';
  function open(view = 'main', why = '') {
    from = why || from;
    if (view === 'main') count(`open${why ? `-${why}` : ''}`);
    // Until Tabula+ goes live, anyone without a code gets the coming-soon card (dev too; it links to the full panel).
    if (view === 'main' && stage !== 'live' && !get(KEY)) view = 'soon';
    if (view === 'full') view = 'main';
    const page = view === 'code' ? codeView() : view === 'soon' ? soonView() : mainView(view === 'thanks');
    openModal(`<button class="x" data-act="close" aria-label="Close">✕</button>${page}`, 'dev-card plus-card');
    if (view === 'code') {
      const input = document.getElementById('plus-input');
      document.getElementById('plus-form').addEventListener('submit', (e) => { e.preventDefault(); submitCode(); });
      if (!('ontouchstart' in window)) setTimeout(() => input.focus(), 50);
    }
  }

  function mainView(thanks) {
    const member = has();
    const code = get(KEY);
    const perks = PERKS.map((p) => `
      <li class="plus-perk ${p.ready ? '' : 'soon'}">
        <b>${esc(p.name)}</b>${p.ready ? '' : '<em>Coming</em>'}${member && p.href && p.href !== here ? `<a class="plus-go" href="${p.href}">Play ›</a>` : ''}
        <span>${esc(p.text)}</span>
      </li>`).join('');
    const head = thanks ? `Welcome to ${NAME}` : member ? `You have ${NAME}` : 'Pull up a few more chairs';
    const lead = thanks ? 'Thank you for keeping the candle lit. Everything below is now yours, on this browser.'
      : member ? 'Thank you for keeping the candle lit.'
      : `The daily table is free and always will be. ${NAME} is a one-time ${PRICE} thank-you that adds a few extras around it.`;
    let foot;
    if (member) {
      foot = code ? `
        <div class="plus-code">
          <span>Your code</span><code id="plus-code">${esc(code)}</code>
          <button class="btn btn-ghost btn-small" data-act="plus-copy">Copy</button>
        </div>
        <p class="fb-note">Keep it somewhere safe. Each browser keeps its own ${NAME}, so use it to unlock another one, like Safari after buying inside the Reddit app.</p>`
        : '<p class="fb-note">Dev mode counts as Tabula+.</p>';
      foot += `<div class="d-foot"><span></span><button class="btn" data-act="close">${thanks ? 'To the table' : 'Back'}</button></div>`;
    } else {
      foot = `
        <div class="d-foot">
          <button class="link-btn plus-have" data-act="plus-code">Have a code?</button>
          <button class="btn" data-act="plus-buy">${stage === 'live' && BUY_URL ? `Unlock for ${PRICE}` : 'Coming soon'}</button>
        </div>
        <p class="dev-msg plus-msg" id="plus-msg" role="status"></p>
        ${stage === 'live' ? `<p class="fb-note">One payment through Stripe: no account and no subscription. It unlocks this browser, and your code unlocks any other. Questions or a refund: <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>` : ''}`;
    }
    return `
      <div class="plus-badge" aria-hidden="true">TABULA<b>+</b></div>
      <h2 class="howto-h">${head}</h2>
      <p class="howto-p">${lead}</p>
      <ul class="plus-perks">${perks}</ul>
      ${foot}`;
  }

  function soonView() {
    return `
      <div class="plus-soon">
        <div class="plus-badge" aria-hidden="true">TABULA<b>+</b></div>
        <h2 class="howto-h">Coming soon</h2>
        <p class="howto-p">${NAME} is almost ready: one-on-one games with the great thinkers, new rooms to meet in, and more.</p>
        <p class="howto-p">The daily table is free and always will be. ${NAME} will be a small extra around it.</p>
        <div class="d-foot"><button class="btn" data-act="close">Can't wait</button></div>
        <button class="link-btn plus-have" data-act="plus-code">Have a code?</button>
        ${dev ? '<button class="link-btn plus-have" data-act="plus-full">Dev: open the full panel</button>' : ''}
      </div>`;
  }

  function codeView() {
    return `
      <h2 class="howto-h">Enter your code</h2>
      <p class="howto-p">Your ${NAME} code came on the page after you paid. It looks like <span class="nowrap">ABCD-EFGH</span>.</p>
      <form class="dev-form" id="plus-form" autocomplete="off">
        <input class="dev-input" id="plus-input" type="text" aria-label="Code" spellcheck="false" autocapitalize="characters" autocorrect="off" placeholder="ABCD-EFGH">
        <button class="btn" type="submit">Unlock</button>
      </form>
      <p class="dev-msg" id="plus-msg" role="alert"></p>
      <p class="fb-note">Lost it? Write to <a href="mailto:${CONTACT}">${CONTACT}</a>.</p>
      <div class="d-foot"><button class="link-btn" data-act="plus-back">‹ Back</button><span></span></div>`;
  }

  async function submitCode() {
    const input = document.getElementById('plus-input'), msg = document.getElementById('plus-msg');
    if (!input) return;
    if (await tryCode(input.value)) {
      if (window.Sound) Sound.play('fanfare');
      open('thanks');
    } else {
      if (window.Sound) Sound.play('close');
      msg.textContent = 'That code didn\'t work. Check it and try again.';
      input.select();
    }
  }

  function buy() {
    const msg = document.getElementById('plus-msg');
    if (stage === 'live' && BUY_URL) {
      count('buy');
      location.href = BUY_URL; // same tab: in-app browsers handle that best, and Stripe sends them back here
      return;
    }
    count('interest');
    if (window.Sound) Sound.play('click');
    if (msg) msg.textContent = `${NAME} isn't open yet. Thank you for wanting it: it's on the way.`;
  }

  function copy(btn) {
    const text = get(KEY) || '';
    const done = () => { btn.textContent = 'Copied!'; setTimeout(() => { btn.textContent = 'Copy'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => {});
  }

  /* ============ DEV ============ */
  // A row for the dev panel: pretend another stage, or see the game as a free player.
  function devRow() {
    if (!dev) return '';
    return `
      <h3 class="arch-h">${NAME} test</h3>
      <div class="plus-dev">
        <button class="btn btn-ghost btn-small" data-act="plus-dev-stage">Stage: ${stage}${stage !== STAGE ? ' (test)' : ''}</button>
        <button class="btn btn-ghost btn-small" data-act="plus-dev-free">Seeing it as: ${asFree ? 'a free player' : 'a member'}</button>
      </div>`;
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('[data-act^="plus-"]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'plus-buy') buy();
    if (act === 'plus-code') open('code');
    if (act === 'plus-back') open('main');
    if (act === 'plus-full') open('full');
    if (act === 'plus-copy') copy(b);
    if (act === 'plus-dev-stage') {
      const next = STAGES[(STAGES.indexOf(stage) + 1) % STAGES.length];
      set(TEST_STAGE, next === STAGE ? null : next);
      location.reload();
    }
    if (act === 'plus-dev-free') { set(TEST_FREE, asFree ? null : '1'); set(KEY, null); location.reload(); } // a free player starts with no code
  });

  /* ============ THE FOOTER BUTTON ============ */
  function renderButton() {
    const btn = document.getElementById('plus-btn');
    if (!btn) return;
    btn.hidden = !visible();
    btn.classList.toggle('member', has());
  }

  // Called by the page once it has booted. onChange runs whenever Tabula+ is unlocked or dropped.
  function init(opts = {}) {
    onChange = opts.onChange || null;
    const btn = document.getElementById('plus-btn');
    if (btn) btn.addEventListener('click', () => { if (window.Sound) { Sound.unlock(); Sound.play('click'); } open('main', 'home'); });
    renderButton();
    if (urlCode) {
      urlCode.then((ok) => {
        if (window.Sound) Sound.play(ok ? 'fanfare' : 'close');
        if (ok) open('thanks');
        else { open('code'); document.getElementById('plus-msg').textContent = 'The code in that link didn\'t work. Try typing it in.'; }
      });
    }
  }

  return { NAME, has, visible, roomLocked, tryCode, open, devRow, init, get stage() { return stage; } };
})();
