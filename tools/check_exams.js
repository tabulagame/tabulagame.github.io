'use strict';
// Checks exams.js (Cross-Examination). Run: node tools/check_exams.js
// For every exam: ids, answers and fixes are well formed, and every way of answering springs at least one trap.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(path.join(root, 'content.js'), 'utf8')}\n${fs.readFileSync(path.join(root, 'exams.js'), 'utf8')}\nthis.THINKERS = THINKERS; this.EXAMS = EXAMS;`, ctx);
const { THINKERS, EXAMS } = ctx;

let problems = 0;
const bad = (no, msg) => { problems++; console.log(`  ✗ No. ${no}: ${msg}`); };
const trapIds = new Set();

EXAMS.forEach((ex, i) => {
  const no = i + 1;
  if (!THINKERS[ex.examiner]) bad(no, `unknown examiner ${ex.examiner}`);
  ['topic', 'open'].forEach((k) => { if (!ex[k]) bad(no, `missing ${k}`); });
  if (!Array.isArray(ex.close) || ex.close.length !== 3) bad(no, 'close needs 3 lines');
  const qids = new Set();
  ex.qs.forEach((q) => {
    if (qids.has(q.id)) bad(no, `duplicate question ${q.id}`);
    qids.add(q.id);
    if (q.a && q.a.length !== 2) bad(no, `${q.id}: needs exactly 2 answers`);
    if (q.their !== 0 && q.their !== 1) bad(no, `${q.id}: their must be 0 or 1`);
    if (!q.note) bad(no, `${q.id}: missing note`);
  });
  ex.traps.forEach((t) => {
    if (trapIds.has(t.id)) bad(no, `duplicate trap id ${t.id}`);
    trapIds.add(t.id);
    Object.entries(t.when).forEach(([k, v]) => {
      if (!qids.has(k)) bad(no, `${t.id}: unknown question ${k}`);
      if (v !== 0 && v !== 1) bad(no, `${t.id}: answer for ${k} must be 0 or 1`);
    });
    if (!t.text) bad(no, `${t.id}: missing text`);
    if (t.press) { if (!t.stand) bad(no, `${t.id}: press needs stand`); return; }
    if (!t.fixes || t.fixes.length !== 3) bad(no, `${t.id}: needs 3 fixes`);
    else if (t.fixes.filter((f) => f.ok).length !== 1) bad(no, `${t.id}: exactly one fix must hold`);
    (t.fixes || []).forEach((f) => { if (!f.t || !f.r) bad(no, `${t.id}: a fix is missing t or r`); });
  });

  // every way of answering (before any take-backs)
  const ids = ex.qs.map((q) => q.id);
  const counts = [];
  let none = null;
  for (let m = 0; m < 1 << ids.length; m++) {
    const ans = Object.fromEntries(ids.map((id, j) => [id, (m >> j) & 1]));
    const hit = ex.traps.filter((t) => Object.entries(t.when).every(([k, v]) => ans[k] === v));
    counts.push(hit.length);
    if (!hit.length && !none) none = ans;
  }
  if (none) bad(no, `no trap springs for ${JSON.stringify(none)}`);
  const theirs = Object.fromEntries(ex.qs.map((q) => [q.id, q.their]));
  const own = ex.traps.filter((t) => Object.entries(t.when).every(([k, v]) => theirs[k] === v));
  const avg = counts.reduce((a, b) => a + b, 0) / counts.length;
  const catches = ex.traps.filter((t) => !t.press).length;
  console.log(`No. ${no} ${THINKERS[ex.examiner] ? THINKERS[ex.examiner].short : ex.examiner}: ${ex.qs.length} questions, ${catches} catches + ${ex.traps.length - catches} presses; traps per run ${Math.min(...counts)}–${Math.max(...counts)} (avg ${avg.toFixed(1)}); the examiner's own answers spring: ${own.map((t) => t.id).join(', ') || 'none'}`);
});
console.log(problems ? `\n${problems} problem(s).` : '\nAll good.');
process.exit(problems ? 1 : 0);
