// Checks every Mystery Guest in guests.js. Run: node tools/check_guests.js
// - every question has an answer ('y', 'n' or 's') with a note
// - 10 unique suspects, all real thinkers, the mystery among them
// - the mystery doesn't sit at that day's main table
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const load = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/^const /mg, 'global.');
eval(load('content.js'));
eval(load('guests.js'));

// Keep in step with game.js (LAUNCH) and guest.js (GUEST_LAUNCH).
const LAUNCH = new Date(2026, 11, 9);
const GUEST_LAUNCH = new Date(2026, 11, 13);

let bad = 0;
const fail = (no, msg) => { bad++; console.log(`  ✗ Guest No. ${no}: ${msg}`); };
const ids = new Set(QUESTIONS.map((q) => q.id));
if (ids.size !== QUESTIONS.length) console.log('  ✗ duplicate question ids');
QUESTIONS.forEach((q) => { if (!GUEST_TABS.some((t) => t.id === q.tab)) console.log(`  ✗ question ${q.id} has unknown tab ${q.tab}`); });

GUESTS.forEach((g, i) => {
  const no = i + 1;
  if (!THINKERS[g.mystery]) fail(no, `unknown mystery ${g.mystery}`);
  if (g.suspects.length !== 10) fail(no, `${g.suspects.length} suspects (want 10)`);
  if (new Set(g.suspects).size !== g.suspects.length) fail(no, 'duplicate suspects');
  if (!g.suspects.includes(g.mystery)) fail(no, 'mystery is not among the suspects');
  g.suspects.forEach((id) => { if (!THINKERS[id]) fail(no, `unknown suspect ${id}`); });
  QUESTIONS.forEach((q) => {
    const a = g.answers[q.id];
    if (!a) return fail(no, `no answer for ${q.id}`);
    if (!['y', 'n', 's'].includes(a[0])) fail(no, `bad answer ${a[0]} for ${q.id}`);
    if (!a[1] || a[1].length < 6) fail(no, `no note for ${q.id}`);
  });
  Object.keys(g.answers).forEach((k) => { if (!ids.has(k)) fail(no, `answer for unknown question ${k}`); });
  const date = new Date(GUEST_LAUNCH); date.setDate(date.getDate() + i);
  const tableNo = Math.round((date - LAUNCH) / 864e5) + 1;
  const table = DAYS[(tableNo - 1) % DAYS.length];
  if (table.panel.some((p) => p.id === g.mystery)) fail(no, `${g.mystery} also sits at table No. ${tableNo} that day`);
  const counts = { y: 0, n: 0, s: 0 };
  Object.values(g.answers).forEach((a) => counts[a[0]]++);
  console.log(`  Guest No. ${no} (${date.toDateString()}, table No. ${tableNo}): ${THINKERS[g.mystery].name} · ${counts.y} yes, ${counts.n} no, ${counts.s} silent`);
});
console.log(bad ? `${bad} problem(s)` : `All ${GUESTS.length} guests OK (${QUESTIONS.length} questions)`);
process.exitCode = bad ? 1 : 0;
