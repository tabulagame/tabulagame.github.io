// Checks content.js: every day has 3 seats, 3 dilemmas, known thinkers,
// and every dilemma splits the panel three ways. usage: node tools/check_content.js
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'content.js'), 'utf8');
const { THINKERS, DAYS } = new Function(src + '; return { THINKERS, DAYS };')();
let bad = 0;
const fail = (...m) => { console.log('PROBLEM', ...m); bad++; };
DAYS.forEach((d, i) => {
  const no = i + 1;
  const ids = d.panel.map((p) => p.id);
  if (d.panel.map((p) => p.seat).sort().join() !== 'back,left,right') fail(no, 'seats');
  ids.forEach((id) => { if (!THINKERS[id]) fail(no, 'unknown thinker', id); });
  if (d.dilemmas.length !== 3) fail(no, 'needs 3 dilemmas');
  d.dilemmas.forEach((q) => {
    const keys = q.options.map((o) => o.k);
    const ans = ids.map((id) => q.rulings[id] && q.rulings[id].answer);
    if (ans.some((a) => !keys.includes(a))) fail(no, q.title, 'answer not an option');
    if (new Set(ans).size !== ids.length) fail(no, q.title, 'panel does not split', ans.join(''));
    if (Object.keys(q.rulings).length !== ids.length) fail(no, q.title, 'ruling for someone not seated');
    ids.forEach((id) => { const r = q.rulings[id]; if (r && (!r.why || !r.source)) fail(no, q.title, id, 'missing why/source'); });
  });
  console.log(`No. ${no}: ${ids.join(' / ')}  ` + d.dilemmas.map((q) => `${q.title} ${ids.map((id) => q.rulings[id].answer).join('')}`).join(' | '));
});
console.log(bad ? `${bad} problem(s)` : 'all good');
process.exit(bad ? 1 : 0);
