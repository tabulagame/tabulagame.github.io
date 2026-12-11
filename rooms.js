'use strict';

/*
  The other rooms. Each keeps the library's layout (door on the left, window in the middle, a shelf
  either side, a wall hanging, a picture and a statue on the right, the rug, the table and chairs)
  and swaps the palette and the drawing of each piece. Anything a room leaves out falls back to
  the library's version in scene.js.
*/

// ---------- shared pieces ----------

// A rectangular door that swings inward, used by rooms whose doorway is square-topped.
function drawSquareDoor(g, open, paint) {
  const w = Math.round(20 - open * 16);
  if (w <= 0) return;
  paint(g, w);
  if (open > 0.05) rect(g, 12 + w - 1, 21, 1, 37, PX.ink);
}

// Darker upper wall on tall screens, as in the library.
function shadeUpperWall(g, L, R, T, rgb) {
  for (let y = T; y < 0; y++) {
    const a = Math.min(0.55, (-y / Math.max(1, -T)) * 0.55);
    g.fillStyle = `rgba(${rgb},${a.toFixed(2)})`; g.fillRect(L, y, R - L, 1);
  }
}

// ============================================================
//  THE STOA: a painted hall in Athens at sunset
// ============================================================
const ST = {
  plaster: '#5a221e', plasterHi: '#66291f', plasterLo: '#4c1c19', panelIn: '#521f1b',
  ochre: '#c9a060', ochreDark: '#8a6430', black: '#1e1816', blackHi: '#2a2220',
  marble: '#d8ccb4', marbleHi: '#ece4d2', marbleShade: '#b0a48c', marbleDark: '#857a66',
  terra: '#b4602e', terraHi: '#d07a3e', terraDark: '#7e3e1e',
  tileA: '#7a6a56', tileC: '#83725c', slateA: '#4a3a32', slateB: '#5a4a3e', grout: '#33281f', vein: '#94826a',
  mosaic: '#8a4428', bronze: '#9a7238', bronzeHi: '#c49a50', bronzeDark: '#5e4220',
};

// A Greek key (meander) band, 6 pixels tall, repeating every 6 pixels.
const KEY = ['######', '.....#', '.###.#', '.#...#', '.#####', '......'];
function drawKey(g, L, R, y, c) {
  for (let x = 6 * Math.floor(L / 6); x < R; x += 6) {
    for (let r = 0; r < KEY.length; r++) for (let i = 0; i < 6; i++) if (KEY[r][i] === '#') rect(g, x + i, y + r, 1, 1, c);
  }
}

function stoaWall(g, L, R, T) {
  rect(g, L, T, R - L, 58 - T, ST.plaster);
  // brushed plaster
  for (let y = 12; y < 43; y += 2) for (let x = 3 * Math.floor(L / 3); x < R; x += 3) {
    const h = hash(x, y);
    if (h > 0.86) rect(g, x + (y % 4 ? 1 : 0), y, 2, 1, ST.plasterHi);
    else if (h < 0.08) rect(g, x, y, 1, 1, ST.plasterLo);
  }
  // painted panels framed in ochre, with a thin painted candelabrum between them
  for (let x = -24 + 40 * Math.floor((L + 24) / 40); x < R; x += 40) {
    rect(g, x, 15, 34, 26, ST.ochreDark);
    rect(g, x + 1, 16, 32, 24, ST.panelIn);
    rect(g, x + 3, 18, 28, 20, ST.ochreDark);
    rect(g, x + 4, 19, 26, 18, ST.plaster);
    rect(g, x + 16, 27, 2, 2, ST.ochre); rect(g, x + 15, 28, 4, 1, ST.ochreDark);
    // candelabrum
    rect(g, x + 37, 18, 1, 21, ST.ochreDark); rect(g, x + 36, 18, 3, 1, ST.ochre); rect(g, x + 36, 38, 3, 1, ST.ochre);
    rect(g, x + 35, 25, 5, 1, ST.ochreDark); rect(g, x + 37, 16, 1, 2, ST.ochre);
  }
  if (T < 0) {
    shadeUpperWall(g, L, R, T, '12,6,10');
    // cornice with dentils above the frieze
    rect(g, L, -7, R - L, 3, ST.marbleShade); rect(g, L, -7, R - L, 1, ST.marbleHi);
    for (let x = 2 * Math.floor(L / 2); x < R; x += 3) rect(g, x, -4, 2, 2, ST.marbleShade);
    rect(g, L, -2, R - L, 2, ST.marbleDark);
  }
  // architrave and a frieze with the Greek key
  rect(g, L, 0, R - L, 4, ST.marble); rect(g, L, 0, R - L, 1, ST.marbleHi); rect(g, L, 3, R - L, 1, ST.marbleShade);
  rect(g, L, 4, R - L, 8, ST.black);
  drawKey(g, L, R, 5, ST.ochre);
  rect(g, L, 11, R - L, 1, ST.marbleShade);
  rect(g, L, 12, R - L, 1, 'rgba(0,0,0,0.35)');
}

function stoaDado(g, L, R) {
  rect(g, L, 43, R - L, 15, ST.black);
  rect(g, L, 43, R - L, 2, ST.marble); rect(g, L, 43, R - L, 1, ST.marbleHi); rect(g, L, 45, R - L, 1, ST.marbleDark);
  for (let x = 3 + 20 * Math.floor((L - 3) / 20); x < R; x += 20) {
    rect(g, x, 47, 16, 7, ST.ochreDark);
    rect(g, x + 1, 48, 14, 5, ST.blackHi);
    rect(g, x + 7, 50, 2, 1, ST.terra);
  }
  rect(g, L, 55, R - L, 3, ST.marbleShade); rect(g, L, 55, R - L, 1, ST.marbleHi); rect(g, L, 57, R - L, 1, ST.marbleDark);
}

function stoaFloor(g, L, R, B) {
  // a checkerboard of warm marble squares, each with a vein
  for (let y = 58, row = 0; y < B; y += 6, row++) {
    for (let k = Math.floor(L / 16) - 1; k * 16 < R; k++) {
      const x = k * 16;
      const h = hash(k, row + 300);
      const dark = (k + row) % 2 === 1;
      rect(g, x + 1, y + 1, 15, 5, dark ? ST.slateA : (h < 0.5 ? ST.tileA : ST.tileC));
      rect(g, x + 1, y + 1, 15, 1, dark ? 'rgba(255,240,210,0.05)' : 'rgba(255,240,210,0.1)');
      const vx = x + 2 + ((h * 9) | 0);
      if (h > 0.35) { rect(g, vx, y + 2, 3, 1, dark ? ST.slateB : ST.vein); rect(g, vx + 3, y + 3, 3, 1, dark ? ST.slateB : ST.vein); }
      rect(g, x, y, 1, 6, ST.grout);
    }
    rect(g, L, y, R - L, 1, ST.grout);
  }
  rect(g, L, 58, R - L, 2, 'rgba(0,0,0,0.3)');
  rect(g, L, 60, R - L, 2, 'rgba(0,0,0,0.15)');
}

// A fluted Doric column.
function stoaPillar(g, x) {
  rect(g, x - 2, 12, 16, 2, ST.marbleHi); rect(g, x - 2, 14, 16, 1, ST.marbleShade);
  rect(g, x - 1, 15, 14, 2, ST.marble); rect(g, x, 17, 12, 1, ST.marbleShade);
  rect(g, x, 18, 12, 36, ST.marble);
  rect(g, x, 18, 2, 36, ST.marbleHi);
  rect(g, x + 9, 18, 3, 36, ST.marbleShade);
  for (let i = 3; i < 10; i += 2) rect(g, x + i, 19, 1, 34, ST.marbleShade);
  rect(g, x - 2, 54, 16, 4, ST.marbleHi); rect(g, x - 2, 57, 16, 1, ST.marbleDark);
}

// An open arch onto the Acropolis at sunset.
function stoaWindow(g) {
  arch(g, 105, 4, 46, 44, ST.marbleDark);
  arch(g, 106, 5, 44, 43, ST.marble);
  arch(g, 106, 5, 44, 2, ST.marbleHi);
  for (let i = 1; i < 8; i++) {
    const a = Math.PI * (i / 8);
    rect(g, Math.round(128 - Math.cos(a) * 19), Math.round(27 - Math.sin(a) * 19), 2, 2, ST.marbleShade);
  }
  rect(g, 125, 2, 6, 6, ST.marbleShade); rect(g, 126, 2, 4, 5, ST.marbleHi);
  // sky in bands: violet above, rose, then gold at the horizon (the back chair hides the lower half)
  const bands = [[10, '#2e2450'], [13, '#4a2c5c'], [16, '#7a3858'], [18, '#b04a48'], [20, '#d86e3e'], [22, '#eea050']];
  bands.forEach(([y, c], i) => {
    for (let yy = y; yy < 25; yy++) for (let x = 112; x < 144; x++) if (insideArch(x, yy, 112, 10, 32)) { g.fillStyle = c; g.fillRect(x, yy, 1, 1); }
    if (i) for (let x = 112 + (i % 2); x < 144; x += 2) if (insideArch(x, y, 112, 10, 32)) { g.fillStyle = bands[i - 1][1]; g.fillRect(x, y, 1, 1); }
  });
  // the setting sun, half under the sea
  ellipse(g, 120, 24, 5, 4, '#f4b860');
  ellipse(g, 120, 24, 3, 3, '#ffe0a0');
  // thin streaks of cloud
  rect(g, 113, 17, 9, 1, '#c45c50'); rect(g, 116, 16, 4, 1, '#c45c50');
  rect(g, 130, 13, 10, 1, '#8a4460'); rect(g, 133, 12, 5, 1, '#8a4460');
  // the sea, catching the light
  rect(g, 112, 25, 32, 20, '#3a3a62');
  rect(g, 112, 25, 32, 1, '#5a4a6e');
  for (let i = 0; i < 4; i++) rect(g, 116 + ((i * 3) % 5), 26 + i, 5 - i, 1, i % 2 ? '#e89050' : '#c87048');
  // the Acropolis rock with the Parthenon on top, in silhouette
  const sil = '#3a2236', silHi = '#6a3444';
  rect(g, 128, 24, 16, 2, sil); rect(g, 130, 23, 14, 1, sil); rect(g, 131, 22, 13, 1, sil); rect(g, 126, 25, 2, 1, sil);
  rect(g, 132, 21, 11, 1, sil);
  for (let x = 133; x < 143; x += 2) rect(g, x, 18, 1, 3, sil);
  rect(g, 132, 17, 11, 1, sil); rect(g, 133, 16, 9, 1, sil); rect(g, 135, 15, 5, 1, sil); rect(g, 137, 14, 1, 1, sil);
  rect(g, 132, 21, 11, 1, silHi); rect(g, 134, 16, 1, 1, silHi);
  // a cypress on the near shore
  rect(g, 113, 20, 2, 6, '#2a2230'); rect(g, 113, 18, 1, 2, '#2a2230'); rect(g, 115, 22, 1, 4, '#2a2230');
  // sill
  rect(g, 103, 44, 50, 3, ST.marbleHi);
  rect(g, 103, 47, 50, 1, ST.marbleDark);
  // bronze rod and purple drapes
  rect(g, 100, 3, 57, 2, ST.bronzeDark); rect(g, 100, 3, 57, 1, ST.bronzeHi);
  rect(g, 99, 2, 2, 4, ST.bronzeHi); rect(g, 156, 2, 2, 4, ST.bronzeHi);
  drawCurtain(g, 101, 5, 'left');
  drawCurtain(g, 146, 5, 'right');
}

// Pigeonholes of scrolls, with a jar or a stack of wax tablets in some of them.
function scrollShelf(g, x, y, w, h, seed) {
  const r = rng(seed);
  rect(g, x - 2, y - 4, w + 4, 2, PX.woodMid); rect(g, x - 2, y - 4, w + 4, 1, PX.woodHi);
  rect(g, x - 1, y - 2, w + 2, 2, PX.wood);
  for (let i = 0; i < w; i += 4) { rect(g, x + i, y - 1, 2, 1, PX.woodDark); }
  rect(g, x, y, w, h, PX.woodDark);
  rect(g, x, y, 3, h, PX.wood); rect(g, x, y, 1, h, PX.woodHi);
  rect(g, x + w - 3, y, 3, h, PX.wood); rect(g, x + w - 1, y, 1, h, PX.woodDark);
  const cols = 4, rows = 3, cw = Math.floor((w - 6) / cols), chh = 12;
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    const cx = x + 3 + col * cw, cy = y + 1 + row * chh;
    rect(g, cx, cy, cw, chh, PX.woodMid);
    rect(g, cx + 1, cy + 1, cw - 1, chh - 2, '#24160e');
    const pick = r();
    const floor = cy + chh - 1;
    if (pick < 0.12) {
      // a little amphora
      rect(g, cx + 4, floor - 7, 3, 1, ST.terraDark); rect(g, cx + 3, floor - 6, 5, 4, ST.terra); rect(g, cx + 3, floor - 6, 1, 4, ST.terraHi);
      rect(g, cx + 4, floor - 2, 3, 1, ST.terraDark); rect(g, cx + 4, floor - 4, 3, 1, ST.black);
    } else if (pick < 0.22) {
      // wax tablets, tied with string
      [[0, '#6a4a2a'], [2, '#7a5634'], [4, '#6a4a2a']].forEach(([d, c]) => { rect(g, cx + 2, floor - 2 - d, cw - 4, 2, c); rect(g, cx + 2, floor - 2 - d, cw - 4, 1, '#8a6a44'); });
      rect(g, cx + 5, floor - 6, 1, 6, PX.red);
    } else {
      // a pyramid of scrolls, seen end-on
      const n = pick < 0.5 ? 3 : pick < 0.8 ? 2 : 1;
      for (let lvl = 0; lvl < n; lvl++) for (let k = 0; k < n - lvl; k++) {
        const sx = cx + 1 + k * 3 + lvl * 1.5 + (3 - n) * 1.5, sy = floor - 3 - lvl * 3;
        rect(g, sx, sy, 3, 3, PX.parchmentShade); rect(g, sx, sy, 2, 2, PX.parchment); rect(g, sx + 1, sy + 1, 1, 1, '#8a7656');
      }
      if (r() < 0.45) rect(g, cx + 2 + ((r() * 5) | 0), floor - 2, 1, 3, r() < 0.5 ? PX.red : ST.terra);
    }
  }
  const by = y + h - 8;
  rect(g, x + 3, by, w - 6, 7, PX.wood);
  const dw = Math.floor((w - 8) / 2);
  [x + 4, x + 5 + dw].forEach((dx) => { rect(g, dx, by + 1, dw - 1, 5, PX.woodDark); rect(g, dx + 1, by + 2, dw - 3, 3, PX.woodMid); });
  rect(g, x + w / 2 - 2, by + 3, 1, 1, ST.bronzeHi); rect(g, x + w / 2 + 1, by + 3, 1, 1, ST.bronzeHi);
}
function stoaShelves(g, L, R) {
  if (L < -60) scrollShelf(g, -110, 12, 46, 46, 31);
  if (R > 316) scrollShelf(g, 320, 12, 46, 46, 53);
  scrollShelf(g, 48, 12, 46, 46, 11);
  scrollShelf(g, 162, 12, 46, 46, 23);
}

function stoaShelfProps(g) {
  const K = { a: ST.terra, A: ST.terraHi, d: ST.terraDark, k: ST.black, z: ST.bronze, Z: ST.bronzeDark, e: '#f0c040', o: '#5a7a3a', O: '#7a9a4a' };
  // on the left shelf: a black-figure amphora and a drinking cup
  paintGrid(g, ['.dd.', 'a..a', '.aa.', 'aAak', 'akAa', 'aAaa', '.aa.', '.dd.'], 58, 0, K);
  paintGrid(g, ['dkkkkd', '.aAaa.', '..aa..', '.dddd.'], 68, 4, K);
  rect(g, 78, 4, 9, 2, '#6a4a2a'); rect(g, 79, 2, 7, 2, '#7a5634'); rect(g, 78, 4, 9, 1, '#8a6a44');
  // on the right shelf: the owl of Athena, in bronze, and an olive sprig in a jar
  paintGrid(g, ['z.....z', 'zzzzzzz', 'zezzzez', 'zzzZzzz', 'zZzzzZz', 'zZzzzZz', '.zzzzz.', 'ZZZZZZZ'], 196, 0, K);
  rect(g, 197, 2, 1, 1, PX.ink); rect(g, 201, 2, 1, 1, PX.ink);
  paintGrid(g, ['O.o.O', '.oOo.', 'o.z.o', '..z..', '.aaa.', '.aAa.', '.ddd.'], 176, 1, K);
}

// A lyre hung on a nail, with a sprig of laurel.
function stoaLyre(g, x, y) {
  x += 2;
  const K = { z: ST.bronzeHi, Z: ST.bronzeDark, s: '#e8dcc0', t: '#7a5030', T: '#9a6a3a', h: '#c4945a' };
  rect(g, x + 3, y, 1, 2, PX.ink);
  rect(g, x + 3, y + 2, 1, 4, ST.ochre);
  paintGrid(g, [
    'z.....z',
    'zz...zz',
    '.zzzzz.',
    '.ZsZsZ.',
    '.zs.sz.',
    '.zs.sz.',
    '.zs.sz.',
    '..zsz..',
    '.ttttt.',
    'tTtTtTt',
    'tThThTt',
    '.ttttt.',
  ], x, y + 6, K);
  // laurel
  [[0, 20], [5, 20], [1, 22], [4, 22]].forEach(([dx, dy]) => rect(g, x + dx, y + dy, 2, 1, '#5a7a3a'));
  rect(g, x + 2, y + 21, 3, 1, '#3e5a2a'); rect(g, x + 3, y + 22, 1, 3, '#a03030');
}

// A red-figure plate: an owl on a black ground.
function stoaPlate(g, x, y) {
  rect(g, x + 6, y - 5, 1, 1, PX.ink);
  for (let i = 1; i < 5; i++) { rect(g, x + 6 - i, y - 5 + i, 1, 1, ST.ochreDark); rect(g, x + 6 + i, y - 5 + i, 1, 1, ST.ochreDark); }
  ellipse(g, x + 6, y + 7, 8, 8, PX.ink);
  ellipse(g, x + 6, y + 7, 7, 7, ST.terra);
  ellipse(g, x + 6, y + 7, 6, 6, ST.black);
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; rect(g, Math.round(x + 6 + Math.cos(a) * 6), Math.round(y + 7 + Math.sin(a) * 6), 1, 1, i % 2 ? ST.terra : ST.terraDark); }
  paintGrid(g, ['a...a', 'aaaaa', 'akaka', 'aaAaa', 'aAaAa', 'aaaaa', '.a.a.'], x + 4, y + 3, { a: ST.terraHi, A: ST.terraDark, k: ST.black });
  rect(g, x + 1, y + 7, 2, 1, ST.terra); rect(g, x + 10, y + 7, 2, 1, ST.terra);
}

// A doorway with a pediment, and a bronze-studded door.
function stoaDoorFrame(g) {
  // pediment
  for (let i = 0; i < 8; i++) rect(g, 22 - 2 - i * 2, 8 + i, 5 + i * 4, 1, ST.marble);
  for (let i = 0; i < 8; i++) { rect(g, 22 - 2 - i * 2, 8 + i, 2, 1, ST.marbleHi); rect(g, 22 + 1 + i * 2, 8 + i, 2, 1, ST.marbleShade); }
  for (let i = 2; i < 7; i++) rect(g, 22 - i * 2 + 1, 9 + i, i * 4 - 1, 1, ST.plasterLo);
  rect(g, 20, 13, 5, 2, ST.ochre);
  rect(g, 5, 16, 34, 5, ST.marble); rect(g, 5, 16, 34, 1, ST.marbleHi);
  for (let x = 6; x < 37; x += 3) rect(g, x, 19, 2, 1, ST.marbleShade);
  rect(g, 5, 20, 34, 1, ST.marbleDark);
  // jambs
  [7, 32].forEach((jx) => { rect(g, jx, 21, 5, 37, ST.marble); rect(g, jx, 21, 1, 37, ST.marbleHi); rect(g, jx + 4, 21, 1, 37, ST.marbleShade); });
  rect(g, 12, 21, 20, 37, PX.doorway);
  // the courtyard beyond: a far column, catching the last light
  rect(g, 12, 52, 20, 6, '#2a1a18'); rect(g, 12, 52, 20, 1, '#3a2420');
  rect(g, 19, 30, 4, 22, '#3a2a28'); rect(g, 19, 30, 1, 22, '#6a4a3a'); rect(g, 18, 29, 6, 1, '#4a3430');
  rect(g, 26, 34, 1, 2, '#ff9a3a'); rect(g, 26, 33, 1, 1, '#ffd36a'); rect(g, 25, 32, 3, 5, 'rgba(255,150,60,0.12)');
  rect(g, 5, 56, 35, 2, ST.marbleHi); rect(g, 5, 57, 35, 1, ST.marbleDark);
}
function stoaDoor(g, open) {
  drawSquareDoor(g, open, (g, w) => {
    for (let px = 12; px < 12 + w; px++) {
      const plank = Math.floor((px - 12) / 5);
      rect(g, px, 21, 1, 37, (px - 12) % 5 === 4 ? PX.woodDark : plank % 2 ? PX.wood : PX.woodMid);
    }
    // two recessed panels and bronze studs
    if (w > 8) {
      rect(g, 14, 24, w - 4, 13, PX.woodDark); rect(g, 15, 25, w - 6, 11, PX.wood);
      rect(g, 14, 40, w - 4, 14, PX.woodDark); rect(g, 15, 41, w - 6, 12, PX.wood);
    }
    [22, 38, 55].forEach((y) => { for (let x = 13; x < 12 + w - 1; x += 3) rect(g, x, y, 1, 1, ST.bronzeHi); });
    if (w > 10) { const hx = 12 + w - 5; rect(g, hx, 37, 3, 1, ST.bronzeHi); rect(g, hx, 40, 3, 1, ST.bronzeHi); rect(g, hx - 1, 38, 1, 2, ST.bronzeHi); rect(g, hx + 3, 38, 1, 2, ST.bronzeHi); rect(g, hx + 1, 36, 1, 1, ST.bronzeDark); }
  });
}

// A clay oil lamp on a bronze bracket; the flame burns at its nozzle.
function stoaLamp(g, x, y) {
  rect(g, x - 1, y + 9, 3, 6, ST.bronzeDark); rect(g, x, y + 10, 1, 4, ST.bronzeHi);
  rect(g, x + 1, y + 3, 1, 6, ST.bronzeDark); rect(g, x - 2, y + 3, 6, 1, ST.bronze);
  rect(g, x - 1, y, 6, 3, ST.terraDark);
  rect(g, x - 1, y, 6, 2, ST.terra); rect(g, x, y, 4, 1, ST.terraHi);
  rect(g, x - 1, y, 2, 1, ST.terraDark);
  rect(g, x + 5, y + 1, 1, 1, ST.terraDark);
}

// A mosaic floor: a black-and-white checker border, a Greek key, and a field of terracotta.
function stoaMosaic(g) {
  ellipse(g, 128, 100, 86, 26, 'rgba(0,0,0,0.28)');
  ellipse(g, 128, 98, 84, 25, ST.black);
  ellipse(g, 128, 98, 82, 24, '#b4a68a');
  ellipse(g, 128, 98, 76, 22, ST.black);
  ellipse(g, 128, 98, 75, 21, '#a8997c');
  ellipse(g, 128, 98, 66, 18, ST.black);
  ellipse(g, 128, 98, 65, 17, ST.mosaic);
  ellipse(g, 128, 98, 58, 15, ST.terraDark);
  ellipse(g, 128, 98, 57, 14, ST.mosaic);
  ellipse(g, 128, 98, 40, 10, '#a8997c');
  // checker band of tesserae
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    const x = Math.round(128 + Math.cos(a) * 79), y = Math.round(98 + Math.sin(a) * 23);
    rect(g, x, y, 2, 1, i % 2 ? ST.black : '#c8bb9e');
  }
  // a running wave of dark tesserae on the pale band
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const x = Math.round(128 + Math.cos(a) * 71), y = Math.round(98 + Math.sin(a) * 19.5);
    rect(g, x, y, 2, 1, ST.black); rect(g, x + 1, y - 1, 1, 1, '#5a4a40');
  }
  // tesserae texture over the terracotta field
  for (let y = 80; y < 116; y++) for (let x = 64; x < 192; x += 2) {
    const dx = (x - 128) / 64, dy = (y - 98) / 17;
    if (dx * dx + dy * dy > 1) continue;
    if (hash(x, y) > 0.9) rect(g, x + (y % 2), y, 1, 1, ST.terra);
  }
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    rect(g, Math.round(128 + Math.cos(a) * 61), Math.round(98 + Math.sin(a) * 16), 2, 1, ST.ochre);
  }
}

function stoaFloorProps(g) {
  // a bronze lampstand over a pile of scrolls (left, front); its flame burns at 35,105
  ellipse(g, 35, 127, 9, 2, 'rgba(0,0,0,0.35)');
  [[26, 123], [29, 123], [27, 120], [32, 125]].forEach(([sx, sy]) => { rect(g, sx, sy, 7, 3, PX.parchment); rect(g, sx + 6, sy, 1, 3, PX.parchmentShade); rect(g, sx, sy + 2, 7, 1, PX.parchmentShade); });
  rect(g, 30, 124, 1, 2, PX.red);
  rect(g, 31, 125, 9, 2, ST.bronzeDark); rect(g, 33, 124, 5, 1, ST.bronze);
  rect(g, 30, 126, 2, 1, ST.bronzeDark); rect(g, 39, 126, 2, 1, ST.bronzeDark);
  rect(g, 35, 108, 1, 16, ST.bronze); rect(g, 34, 108, 1, 16, ST.bronzeDark);
  rect(g, 34, 115, 3, 1, ST.bronzeHi);
  rect(g, 31, 107, 9, 1, ST.bronzeHi); rect(g, 32, 108, 7, 1, ST.bronzeDark);
  rect(g, 33, 105, 5, 2, ST.terra); rect(g, 33, 105, 4, 1, ST.terraHi); rect(g, 37, 106, 2, 1, ST.terraDark);

  // an armillary sphere on a stand (right)
  ellipse(g, 233, 93, 10, 2, 'rgba(0,0,0,0.35)');
  rect(g, 225, 84, 2, 9, PX.woodDark); rect(g, 239, 84, 2, 9, PX.woodDark); rect(g, 232, 86, 2, 7, PX.woodDark);
  rect(g, 224, 82, 18, 2, PX.woodMid); rect(g, 224, 82, 18, 1, PX.woodHi);
  const ring = (rx, ry, tilt, c) => {
    for (let a = 0; a < Math.PI * 2; a += 0.08) {
      const ex = Math.cos(a) * rx, ey = Math.sin(a) * ry;
      rect(g, Math.round(233 + ex * Math.cos(tilt) - ey * Math.sin(tilt)), Math.round(74 + ex * Math.sin(tilt) + ey * Math.cos(tilt)), 1, 1, c);
    }
  };
  ring(8, 8, 0, ST.bronzeDark);
  ring(8, 2.5, 0, ST.bronzeHi);
  ring(8, 2.5, -0.45, ST.bronze);
  ring(2.5, 8, 0, ST.bronze);
  ellipse(g, 233, 74, 2, 2, '#3a6a8a'); rect(g, 232, 73, 1, 1, '#5a8aaa');
  rect(g, 233, 64, 1, 2, ST.bronzeHi); rect(g, 233, 82, 1, 1, ST.bronzeHi);

  // a black-figure amphora full of scrolls (right, front)
  ellipse(g, 238, 119, 9, 2, 'rgba(0,0,0,0.35)');
  [[234, 97], [237, 95], [240, 98]].forEach(([sx, sy]) => { rect(g, sx, sy, 3, 6, PX.parchment); rect(g, sx + 2, sy, 1, 6, PX.parchmentShade); rect(g, sx, sy, 3, 1, PX.bone); });
  rect(g, 234, 101, 9, 2, PX.ink); rect(g, 235, 101, 7, 1, ST.terraDark);
  rect(g, 235, 103, 7, 2, ST.terra);
  rect(g, 232, 102, 2, 1, ST.terraDark); rect(g, 231, 103, 1, 4, ST.terraDark); rect(g, 243, 102, 2, 1, ST.terraDark); rect(g, 245, 103, 1, 4, ST.terraDark);
  ellipse(g, 238, 111, 7, 7, PX.ink);
  ellipse(g, 238, 111, 6, 6, ST.terra);
  rect(g, 233, 108, 11, 6, ST.black);
  // two figures in the black band
  rect(g, 235, 109, 1, 4, ST.terraDark); rect(g, 235, 108, 1, 1, ST.terraDark); rect(g, 241, 109, 1, 4, ST.terraDark); rect(g, 241, 108, 1, 1, ST.terraDark); rect(g, 236, 110, 5, 1, ST.terraDark);
  rect(g, 233, 108, 1, 1, ST.terraHi); rect(g, 233, 115, 11, 1, ST.terraHi);
  rect(g, 234, 117, 9, 1, ST.terraDark); rect(g, 235, 118, 7, 1, PX.ink);
}

ROOMS.stoa = {
  name: 'The Stoa', blurb: 'A painted hall in Athens, with the Acropolis at sunset.',
  px: {
    woodDark: '#4a3020', wood: '#7a5634', woodMid: '#946a40', woodHi: '#b8894f',
    red: '#5a2a5e', redHi: '#7a3a7e', redDark: '#3a1a40',
    velvet: '#5e2a5a', velvetHi: '#7e3a78', velvetDark: '#3e1a3c',
    gold: '#d8a850', goldDark: '#9a7030',
    star: '#fff2c8',
  },
  windowGlow: '255,140,80',
  parts: {
    wall: stoaWall, wainscot: stoaDado, floor: stoaFloor, pillar: stoaPillar, window: stoaWindow,
    shelves: stoaShelves, shelfProps: stoaShelfProps, banner: stoaLyre, chart: stoaPlate,
    doorFrame: stoaDoorFrame, door: stoaDoor, sconce: stoaLamp, rug: stoaMosaic, floorProps: stoaFloorProps,
    // only a few stars, high in the violet sky
    starOk: (s) => s.y < 13 && s.x > 116 && s.x < 140,
  },
};

// ============================================================
//  THE PAVILION: a scholar's study in a Chinese garden, by moonlight
// ============================================================
const PV = {
  plaster: '#1e2a2a', plasterHi: '#253232', plasterLo: '#182222', lattice: '#2c3a38',
  lacquer: '#8a2420', lacquerHi: '#a83428', lacquerDark: '#5a1614',
  jade: '#2e6a5a', jadeHi: '#4a8a72', blue: '#2a4a7a',
  rose: '#3a1a14', roseMid: '#4e241a', roseHi: '#6a3422',
  tileA: '#3a383e', tileB: '#353339', tileC: '#403e44', grout: '#222026',
  porcelain: '#e4e6ea', porcelainShade: '#b8bcc6', cobalt: '#2a4a9a', cobaltDark: '#1a2e6a',
  celadon: '#8ab09a', celadonHi: '#a8c8b4', celadonDark: '#5a7a68',
  paper: '#e0d4b4', paperShade: '#c0b290', inkWash: '#5a5a62',
  pine: '#2a4a32', pineHi: '#3e6a44', bark: '#4a3424',
};

function pavWall(g, L, R, T) {
  rect(g, L, T, R - L, 58 - T, PV.plaster);
  for (let y = 8; y < 43; y += 2) for (let x = 3 * Math.floor(L / 3); x < R; x += 3) {
    const h = hash(x + 5, y);
    if (h > 0.9) rect(g, x + (y % 4 ? 1 : 0), y, 2, 1, PV.plasterHi);
    else if (h < 0.06) rect(g, x, y, 1, 1, PV.plasterLo);
  }
  // timber posts with lattice screens between them
  for (let x = 8 + 64 * Math.floor((L - 8) / 64); x < R; x += 64) {
    // a screen of fretwork in the bay to the right of each post
    const sx = x + 6, sw = 52;
    rect(g, sx, 10, sw, 30, PV.roseMid);
    rect(g, sx + 1, 11, sw - 2, 28, PV.lattice);
    for (let yy = 11; yy < 39; yy++) for (let xx = sx + 1; xx < sx + sw - 1; xx++) {
      const u = (xx - sx) % 8, v = (yy - 11) % 8;
      if (u === 0 || v === 0 || (u === 4 && v > 2 && v < 6) || (v === 4 && u > 2 && u < 6)) rect(g, xx, yy, 1, 1, PV.rose);
    }
    rect(g, x, 5, 4, 38, PV.rose); rect(g, x, 5, 1, 38, PV.roseHi);
  }
  if (T < 0) {
    shadeUpperWall(g, L, R, T, '6,10,12');
    // painted rafters above the beam
    for (let x = 4 * Math.floor(L / 4); x < R; x += 4) { rect(g, x, -8, 3, 4, PV.lacquerDark); rect(g, x, -8, 3, 1, PV.jade); }
    rect(g, L, -4, R - L, 4, PV.rose);
  }
  // a red lacquered beam painted with a band of jade and gold
  rect(g, L, 0, R - L, 6, PV.lacquer);
  rect(g, L, 0, R - L, 1, PV.lacquerHi);
  rect(g, L, 2, R - L, 2, PV.jade);
  for (let x = 6 * Math.floor(L / 6); x < R; x += 6) { rect(g, x, 2, 1, 2, PV.jadeHi); rect(g, x + 3, 3, 1, 1, PX.gold); }
  rect(g, L, 5, R - L, 1, PV.lacquerDark);
  rect(g, L, 6, R - L, 1, 'rgba(0,0,0,0.35)');
  // bracket sets under the beam at each post
  for (let x = 8 + 64 * Math.floor((L - 8) / 64); x < R; x += 64) {
    if (x > 92 && x < 164) continue;
    rect(g, x - 3, 6, 10, 2, PV.lacquer); rect(g, x - 3, 6, 10, 1, PV.jade); rect(g, x - 1, 8, 6, 2, PV.lacquerDark);
  }
}

function pavWainscot(g, L, R) {
  rect(g, L, 43, R - L, 15, PV.rose);
  rect(g, L, 43, R - L, 2, PV.lacquer); rect(g, L, 43, R - L, 1, PV.lacquerHi); rect(g, L, 45, R - L, 1, PV.lacquerDark);
  for (let x = 3 + 20 * Math.floor((L - 3) / 20); x < R; x += 20) {
    rect(g, x, 47, 16, 7, '#24100c');
    rect(g, x + 1, 48, 14, 5, PV.roseMid);
    rect(g, x + 1, 48, 14, 1, PV.roseHi);
    // a carved cloud (ruyi) at the centre of each panel
    rect(g, x + 6, 50, 4, 1, PV.roseHi); rect(g, x + 5, 51, 2, 1, PV.roseHi); rect(g, x + 9, 51, 2, 1, PV.roseHi); rect(g, x + 7, 51, 2, 1, PV.rose);
  }
  rect(g, L, 55, R - L, 3, '#1a0c08'); rect(g, L, 55, R - L, 1, PV.roseHi);
}

function pavFloor(g, L, R, B) {
  // square fired-clay tiles laid in a grid
  for (let y = 58, row = 0; y < B; y += 6, row++) {
    for (let k = Math.floor(L / 14) - 1; k * 14 < R; k++) {
      const x = k * 14;
      const h = hash(k, row + 500);
      rect(g, x + 1, y + 1, 13, 5, h < 0.33 ? PV.tileA : h < 0.66 ? PV.tileB : PV.tileC);
      rect(g, x + 1, y + 1, 13, 1, 'rgba(200,220,255,0.05)');
      if (h > 0.8) rect(g, x + 3 + ((h * 40) | 0) % 8, y + 3, 2, 1, PV.grout);
      rect(g, x, y, 1, 6, PV.grout);
    }
    rect(g, L, y, R - L, 1, PV.grout);
  }
  rect(g, L, 58, R - L, 2, 'rgba(0,0,0,0.3)');
  rect(g, L, 60, R - L, 2, 'rgba(0,0,0,0.15)');
}

// A red lacquered column on a stone drum.
function pavPillar(g, x) {
  rect(g, x - 1, 6, 14, 3, PV.jade); rect(g, x - 1, 6, 14, 1, PV.jadeHi); rect(g, x, 9, 12, 1, PX.gold);
  rect(g, x + 1, 10, 10, 44, PV.lacquer);
  rect(g, x + 1, 10, 2, 44, PV.lacquerHi);
  rect(g, x + 8, 10, 3, 44, PV.lacquerDark);
  rect(g, x - 2, 54, 16, 4, '#5a5a5e'); rect(g, x - 2, 54, 16, 1, '#7a7a7e'); rect(g, x - 2, 57, 16, 1, '#3a3a40');
}

// A round moon window: a pagoda on the hills, the full moon, a lake and bamboo.
function pavWindow(g) {
  const cx = 128, cy = 26, r = 21;
  ellipse(g, cx, cy, r + 2, r + 2, PV.rose);
  ellipse(g, cx, cy, r + 1, r + 1, PV.roseHi);
  ellipse(g, cx, cy, r, r, PV.roseMid);
  ellipse(g, cx, cy, r - 1, r - 1, PX.gold);
  const inside = (x, y, rr = r - 2) => (x - cx) * (x - cx) + (y - cy) * (y - cy) <= rr * rr;
  const fill = (y0, y1, c) => { for (let y = y0; y < y1; y++) for (let x = cx - r; x <= cx + r; x++) if (inside(x, y)) rect(g, x, y, 1, 1, c); };
  fill(0, 60, '#1c2a56');
  fill(12, 60, '#24346a');
  fill(19, 60, '#2c3e78');
  for (let x = cx - r; x <= cx + r; x += 2) { if (inside(x, 12)) rect(g, x, 12, 1, 1, '#1c2a56'); if (inside(x + 1, 19)) rect(g, x + 1, 19, 1, 1, '#24346a'); }
  // the full moon with a halo
  ellipse(g, 136, 15, 7, 7, '#2e4280'); ellipse(g, 136, 15, 6, 6, '#3a5090');
  ellipse(g, 136, 15, 4, 4, '#f4ecd0');
  rect(g, 134, 13, 2, 1, '#d6caa6'); rect(g, 137, 16, 2, 2, '#d6caa6');
  // misty far hills, then the near hill with the pagoda
  for (let x = cx - r; x <= cx + r; x++) {
    const far = 21 + Math.round(Math.sin(x * 0.35) * 2 + Math.sin(x * 0.13) * 2);
    for (let y = far; y < 38; y++) if (inside(x, y)) rect(g, x, y, 1, 1, '#1e2a50');
    const near = 24 + Math.round(Math.abs(x - 122) * 0.4);
    for (let y = Math.min(near, 38); y < 38; y++) if (inside(x, y)) rect(g, x, y, 1, 1, '#121a36');
  }
  // the pagoda: five tiers with upturned eaves, on the near hill
  const P = '#0a0e1e', px0 = 122;
  rect(g, px0, 8, 1, 2, P);
  [[10, 2], [12, 3], [15, 4], [18, 5], [21, 6]].forEach(([y, hw]) => {
    rect(g, px0 - hw, y, hw * 2 + 1, 1, P); rect(g, px0 - hw - 1, y - 1, 1, 1, P); rect(g, px0 + hw + 1, y - 1, 1, 1, P);
    const bw = Math.max(0, hw - 3); rect(g, px0 - bw, y + 1, bw * 2 + 1, 2, P);
    if (hw > 3) rect(g, px0, y + 1, 1, 1, '#e8b860');
  });
  rect(g, px0 - 4, 24, 9, 2, P);
  // the lake below, with the moon's reflection
  fill(26, 60, '#1a2648');
  for (let i = 0; i < 4; i++) rect(g, 135 + (i % 2), 26 + i, 4 - (i % 3), 1, i % 2 ? '#b8b0a0' : '#e8e0c8');
  // bamboo leaning in from the left
  const B = '#1e3a2a', BL = '#2e5a3a';
  for (let y = 8; y < 47; y++) { const x = 110 + Math.round((47 - y) * 0.08); if (inside(x, y)) rect(g, x, y, 2, 1, B); if (y % 7 === 0 && inside(x, y)) rect(g, x, y, 2, 1, BL); }
  [[112, 9], [113, 15], [112, 22]].forEach(([lx, ly]) => {
    for (let i = 0; i < 5; i++) if (inside(lx + i, ly + (i >> 1))) rect(g, lx + i, ly + (i >> 1), 1, 1, i < 4 ? BL : B);
    for (let i = 0; i < 4; i++) if (inside(lx + i, ly - 1 - (i >> 1))) rect(g, lx + i, ly - 1 - (i >> 1), 1, 1, B);
  });
  // a carved fretwork corner at the top of the frame
  rect(g, 125, 2, 6, 3, PV.rose); rect(g, 126, 3, 4, 1, PX.gold);
  // hanging couplets either side, in red with gold characters
  [[101, 'l'], [151, 'r']].forEach(([x]) => {
    rect(g, x - 1, 7, 7, 2, PV.rose); rect(g, x - 1, 7, 7, 1, PV.roseHi);
    rect(g, x, 9, 5, 34, PV.lacquerDark);
    rect(g, x, 9, 4, 34, PV.lacquer);
    for (let y = 12; y < 40; y += 5) {
      const h = hash(x, y);
      rect(g, x + 1, y, 2, 1, PX.gold); rect(g, x + 2, y + 1, 1, 2, PX.gold);
      if (h > 0.5) rect(g, x + 1, y + 2, 1, 1, PX.gold); else rect(g, x + 1, y + 1, 1, 1, PX.goldDark);
    }
    rect(g, x - 1, 43, 7, 2, PV.rose); rect(g, x - 1, 43, 7, 1, PV.roseHi);
  });
}

// A curio cabinet of open, uneven compartments.
const CURIO = [
  [[0, 0, 22, 12], [22, 0, 18, 12], [0, 12, 14, 12], [14, 12, 26, 12], [0, 24, 26, 12], [26, 24, 14, 12]],
  [[0, 0, 16, 12], [16, 0, 24, 12], [0, 12, 26, 12], [26, 12, 14, 12], [0, 24, 14, 12], [14, 24, 26, 12]],
];
function curioShelf(g, x, y, w, h, seed, layout) {
  const r = rng(seed);
  rect(g, x - 2, y - 4, w + 4, 2, PV.roseHi); rect(g, x - 2, y - 4, w + 4, 1, '#8a4a30');
  rect(g, x - 1, y - 2, w + 2, 2, PV.roseMid);
  rect(g, x, y, w, h, PV.rose);
  const ix = x + 3, iy = y + 1;
  layout.forEach(([dx, dy, cw, ch], n) => {
    const cx = ix + dx, cy = iy + dy;
    rect(g, cx, cy, cw, ch, PV.roseMid);
    rect(g, cx + 1, cy + 1, cw - 2, ch - 2, '#160a06');
    const floor = cy + ch - 1;
    const pick = (n * 0.37 + r()) % 1;
    if (pick < 0.3) {
      // string-bound books lying flat
      let by = floor;
      const k = 2 + ((r() * 3) | 0);
      for (let i = 0; i < k; i++) {
        const bw = Math.min(cw - 4, 9 + ((r() * 3) | 0)); const c = BOOKS[(r() * BOOKS.length) | 0];
        rect(g, cx + 2, by - 2, bw, 2, c); rect(g, cx + 2, by - 2, bw, 1, 'rgba(255,255,255,0.15)');
        rect(g, cx + 2 + bw - 1, by - 2, 1, 2, PV.paper); rect(g, cx + 4, by - 2, 1, 2, PV.paperShade);
        by -= 2;
      }
    } else if (pick < 0.5) {
      // a blue-and-white vase
      const vx = cx + Math.floor(cw / 2) - 2;
      paintGrid(g, ['.pp.', '.pc.', 'pppp', 'pccp', 'pcCp', 'pccp', '.pp.'], vx, floor - 7, { p: PV.porcelain, c: PV.cobalt, C: PV.cobaltDark });
    } else if (pick < 0.65) {
      // a jade disc on a little stand
      const dx2 = cx + Math.floor(cw / 2) - 3;
      paintGrid(g, ['.jjj.', 'jJ.jj', 'j...j', 'jj.jJ', '.jjj.', '..r..', 'rrrrr'], dx2, floor - 7, { j: PV.jadeHi, J: PV.jade, r: PV.roseHi });
    } else if (pick < 0.8) {
      // a teapot
      const tx = cx + Math.floor(cw / 2) - 3;
      paintGrid(g, ['..t..', '.ttt.', 'tttttT', 'tTttt.', '.ttt..'], tx, floor - 5, { t: '#7a4a36', T: '#5a3426' });
    } else {
      // rolled scrolls
      for (let i = 0; i < 3; i++) { rect(g, cx + 2, floor - 2 - i * 2, cw - 4, 2, PV.paper); rect(g, cx + 2, floor - 1 - i * 2, cw - 4, 1, PV.paperShade); rect(g, cx + 2, floor - 2 - i * 2, 1, 2, PV.roseHi); }
    }
  });
  rect(g, x, y, 3, h, PV.roseMid); rect(g, x, y, 1, h, PV.roseHi);
  rect(g, x + w - 3, y, 3, h, PV.roseMid); rect(g, x + w - 1, y, 1, h, PV.rose);
  const by = y + h - 8;
  rect(g, x + 3, by, w - 6, 7, PV.roseMid);
  const dw = Math.floor((w - 8) / 2);
  [x + 4, x + 5 + dw].forEach((dx) => { rect(g, dx, by + 1, dw - 1, 5, PV.rose); rect(g, dx + 1, by + 2, dw - 3, 3, PV.roseHi); });
  rect(g, x + w / 2 - 2, by + 2, 1, 3, PX.gold); rect(g, x + w / 2 + 1, by + 2, 1, 3, PX.gold);
}
function pavShelves(g, L, R) {
  if (L < -60) curioShelf(g, -110, 12, 46, 46, 31, CURIO[1]);
  if (R > 316) curioShelf(g, 320, 12, 46, 46, 53, CURIO[0]);
  curioShelf(g, 48, 12, 46, 46, 5, CURIO[0]);
  curioShelf(g, 162, 12, 46, 46, 17, CURIO[1]);
}

function pavShelfProps(g) {
  // on the left cabinet: a celadon vase with a branch of plum blossom
  paintGrid(g, ['.cc.', '.cC.', 'cccc', 'cCcc', '.cc.'], 60, 3, { c: PV.celadon, C: PV.celadonHi });
  [[61, 2], [60, 1], [59, 0], [62, 1], [63, 0], [64, 0]].forEach(([x, y]) => rect(g, x, y, 1, 1, PV.bark));
  [[58, 0], [60, 0], [63, -1], [65, 0], [62, 2]].forEach(([x, y]) => rect(g, x, y, 1, 1, '#f0b8c8'));
  // a stack of books and a brush rest
  rect(g, 70, 5, 11, 2, PV.blue); rect(g, 71, 3, 9, 2, '#3a5a5a'); rect(g, 79, 3, 1, 4, PV.paper);
  rect(g, 84, 6, 6, 1, PV.jade); rect(g, 85, 5, 1, 1, PV.jade); rect(g, 88, 5, 1, 1, PV.jade); rect(g, 84, 4, 7, 1, '#2a1a14');
  // on the right cabinet: a bronze incense burner with a thread of smoke
  paintGrid(g, ['z...z', 'zzzzz', 'zZzZz', '.zzz.', 'z...z'], 197, 3, { z: '#6a6a4a', Z: '#4a4a32' });
  rect(g, 199, 1, 1, 1, 'rgba(200,200,210,0.35)'); rect(g, 200, -1, 1, 2, 'rgba(200,200,210,0.25)');
  // and a lidded scroll box
  rect(g, 174, 4, 14, 4, PV.lacquerDark); rect(g, 174, 3, 14, 2, PV.lacquer); rect(g, 174, 3, 14, 1, PV.lacquerHi); rect(g, 180, 5, 2, 1, PX.gold);
}

// A hanging landscape scroll painted in ink.
function pavScroll(g, x, y) {
  rect(g, x + 4, y - 4, 1, 3, PX.ink);
  rect(g, x + 2, y - 2, 1, 2, PV.paperShade); rect(g, x + 6, y - 2, 1, 2, PV.paperShade);
  rect(g, x - 1, y, 11, 2, PV.rose); rect(g, x - 1, y, 11, 1, PV.roseHi);
  rect(g, x, y + 2, 9, 30, '#7a6a4a');
  rect(g, x + 1, y + 5, 7, 23, PV.paper);
  // mountains in ink, mist between them
  const M = PV.inkWash, m = '#8a8a8e';
  rect(g, x + 3, y + 8, 2, 1, M); rect(g, x + 2, y + 9, 4, 2, M); rect(g, x + 1, y + 11, 6, 3, M); rect(g, x + 5, y + 10, 3, 1, m);
  rect(g, x + 1, y + 14, 7, 1, PV.paper);
  rect(g, x + 5, y + 15, 2, 1, m); rect(g, x + 4, y + 16, 4, 2, m); rect(g, x + 1, y + 17, 3, 1, M);
  rect(g, x + 1, y + 21, 7, 1, m); rect(g, x + 2, y + 23, 1, 2, M); rect(g, x + 3, y + 22, 2, 1, PV.pine);
  rect(g, x + 6, y + 6, 1, 2, '#2a2a30'); rect(g, x + 6, y + 24, 1, 1, '#c03030');
  rect(g, x - 1, y + 32, 11, 2, PV.rose); rect(g, x - 2, y + 32, 1, 2, PX.gold); rect(g, x + 10, y + 32, 1, 2, PX.gold);
}

// A round silk fan painted with a branch of plum blossom.
function pavFan(g, x, y) {
  rect(g, x + 6, y - 5, 1, 1, PX.ink);
  for (let i = 1; i < 4; i++) { rect(g, x + 6 - i, y - 5 + i, 1, 1, '#a03030'); rect(g, x + 6 + i, y - 5 + i, 1, 1, '#a03030'); }
  ellipse(g, x + 6, y + 5, 7, 7, PV.roseHi);
  ellipse(g, x + 6, y + 5, 6, 6, '#e6dcc0');
  [[1, 8], [2, 7], [3, 6], [4, 6], [5, 5], [6, 4], [7, 4], [8, 3], [5, 6], [5, 7], [6, 8]].forEach(([dx, dy]) => rect(g, x + dx, y + dy, 1, 1, '#4a3424'));
  [[3, 5], [7, 3], [9, 2], [6, 7], [8, 5], [4, 8]].forEach(([dx, dy]) => { rect(g, x + dx, y + dy, 1, 1, '#e87890'); });
  rect(g, x + 9, y + 8, 1, 1, '#c03030');
  rect(g, x + 6, y + 12, 1, 5, PV.roseHi); rect(g, x + 6, y + 17, 1, 1, PX.gold); rect(g, x + 5, y + 18, 3, 3, '#a03030');
}

// A bonsai pine on a carved stand.
function pavBonsai(g, cx, top) {
  // stand
  rect(g, cx - 9, top + 18, 18, 2, PV.roseHi); rect(g, cx - 9, top + 19, 18, 1, PV.rose);
  rect(g, cx - 8, top + 20, 2, 10, PV.roseMid); rect(g, cx + 6, top + 20, 2, 10, PV.roseMid);
  rect(g, cx - 6, top + 21, 12, 1, PV.rose); rect(g, cx - 6, top + 26, 12, 1, PV.rose);
  rect(g, cx - 9, top + 28, 3, 2, PV.roseHi); rect(g, cx + 6, top + 28, 3, 2, PV.roseHi);
  // a shallow pot
  rect(g, cx - 7, top + 14, 14, 4, PV.cobaltDark); rect(g, cx - 7, top + 14, 14, 1, '#4a6ab0');
  rect(g, cx - 4, top + 16, 2, 1, PV.porcelain); rect(g, cx + 2, top + 16, 2, 1, PV.porcelain);
  rect(g, cx - 6, top + 13, 12, 1, '#2a1a10');
  // a twisting trunk with two branches
  [[0, 12], [0, 11], [-1, 10], [-2, 9], [-2, 8], [-1, 7], [0, 6], [1, 5], [1, 4], [0, 3]].forEach(([dx, dy]) => rect(g, cx + dx, top + dy, 3, 1, PV.bark));
  rect(g, cx - 1, top + 11, 1, 1, '#6a4a34'); rect(g, cx, top + 8, 1, 1, '#6a4a34');
  [[-3, 7], [-4, 6], [-5, 6], [-6, 5]].forEach(([dx, dy]) => rect(g, cx + dx, top + dy, 1, 1, PV.bark));
  [[3, 5], [4, 5], [5, 4], [6, 4]].forEach(([dx, dy]) => rect(g, cx + dx, top + dy, 1, 1, PV.bark));
  // foliage in layered pads
  [[cx - 11, top + 2, 9], [cx - 4, top - 3, 10], [cx + 3, top + 1, 9], [cx - 2, top + 3, 6]].forEach(([px, py, w]) => {
    rect(g, px + 1, py, w - 2, 1, PV.pineHi);
    rect(g, px, py + 1, w, 2, PV.pine);
    rect(g, px + 1, py + 1, w - 3, 1, PV.pineHi);
    rect(g, px + 1, py + 3, w - 2, 1, '#1e3624');
    for (let i = 1; i < w - 1; i += 3) rect(g, px + i, py, 1, 1, '#5a8a5a');
  });
}

function pavDoorFrame(g) {
  // a name plaque under a little tiled eave
  rect(g, 3, 6, 39, 2, '#2a2a32'); for (let x = 3; x < 42; x += 2) rect(g, x, 8, 1, 1, '#2a2a32');
  rect(g, 2, 5, 3, 2, '#2a2a32'); rect(g, 40, 5, 3, 2, '#2a2a32'); rect(g, 1, 4, 1, 1, '#2a2a32'); rect(g, 43, 4, 1, 1, '#2a2a32');
  rect(g, 13, 9, 19, 6, PX.gold); rect(g, 14, 10, 17, 4, '#1a1a22');
  [16, 21, 26].forEach((x) => { rect(g, x, 11, 3, 1, PX.gold); rect(g, x + 1, 12, 1, 1, PX.gold); });
  // lintel and posts
  rect(g, 5, 15, 35, 5, PV.lacquer); rect(g, 5, 15, 35, 1, PV.lacquerHi); rect(g, 5, 17, 35, 1, PV.jade); rect(g, 5, 19, 35, 1, PV.lacquerDark);
  [7, 32].forEach((jx) => { rect(g, jx, 20, 5, 38, PV.lacquer); rect(g, jx, 20, 1, 38, PV.lacquerHi); rect(g, jx + 4, 20, 1, 38, PV.lacquerDark); });
  rect(g, 12, 20, 20, 38, PX.doorway);
  // a garden path beyond, lit by a far lantern
  rect(g, 12, 52, 20, 6, '#141a1c'); rect(g, 12, 52, 20, 1, '#1e2628');
  rect(g, 24, 34, 3, 4, '#c04030'); rect(g, 25, 35, 1, 2, '#ffb060'); rect(g, 22, 32, 7, 8, 'rgba(255,120,60,0.12)');
  rect(g, 5, 56, 35, 2, '#5a5a5e'); rect(g, 5, 57, 35, 1, '#3a3a40');
}
function pavDoor(g, open) {
  drawSquareDoor(g, open, (g, w) => {
    rect(g, 12, 20, w, 38, PV.lacquer);
    rect(g, 12, 20, w, 1, PV.lacquerHi);
    rect(g, 12 + w - 1, 20, 1, 38, PV.lacquerDark);
    // rows of gold studs
    for (let y = 24; y < 56; y += 5) for (let x = 14; x < 12 + w - 2; x += 4) { rect(g, x, y, 2, 2, PX.goldDark); rect(g, x, y, 1, 1, PX.gold); }
    if (w > 10) {
      // a knocker ring
      const hx = 12 + w - 6;
      rect(g, hx, 36, 3, 1, PX.gold); rect(g, hx - 1, 37, 1, 3, PX.gold); rect(g, hx + 3, 37, 1, 3, PX.gold); rect(g, hx, 40, 3, 1, PX.gold);
      rect(g, hx, 35, 3, 1, PX.goldDark);
    }
  });
}

// A red paper lantern hanging on a cord.
function pavLantern(g, x, y) {
  rect(g, x, y - 18, 1, 13, PX.ink);
  rect(g, x - 2, y - 5, 5, 2, PX.goldDark); rect(g, x - 2, y - 5, 5, 1, PX.gold);
  ellipse(g, x, y + 1, 4, 5, PV.lacquerDark);
  ellipse(g, x, y + 1, 3, 5, PV.lacquer);
  rect(g, x - 1, y - 3, 1, 9, PV.lacquerHi);
  rect(g, x - 3, y - 1, 7, 1, PV.lacquerDark); rect(g, x - 3, y + 3, 7, 1, PV.lacquerDark);
  rect(g, x - 2, y + 6, 5, 2, PX.goldDark); rect(g, x - 2, y + 6, 5, 1, PX.gold);
  rect(g, x, y + 8, 1, 2, PX.gold); rect(g, x - 1, y + 10, 3, 4, '#b03028'); rect(g, x, y + 10, 1, 4, '#d04a38');
}
// Lit, the lantern glows from inside.
function pavLanternLit(g, x, y, t, seed) {
  const f = Math.floor(t * 6 + seed) % 3;
  ellipse(g, x, y + 1, 3, 5, '#e05a34');
  ellipse(g, x, y + 1, 2, 4, f === 1 ? '#ffb860' : '#ffa850');
  rect(g, x, y, 1, 3, '#ffe4a8');
  rect(g, x - 3, y - 1, 7, 1, '#9a2a1e'); rect(g, x - 3, y + 3, 7, 1, '#9a2a1e');
  rect(g, x - 2, y - 5, 5, 1, PX.gold); rect(g, x - 2, y + 6, 5, 1, PX.gold);
}

// A round indigo carpet with a fret border and cloud scrolls.
function pavCarpet(g) {
  ellipse(g, 128, 100, 86, 26, 'rgba(0,0,0,0.3)');
  ellipse(g, 128, 98, 84, 25, '#141c34');
  ellipse(g, 128, 98, 82, 24, PV.paperShade);
  ellipse(g, 128, 98, 80, 23, '#22325a');
  ellipse(g, 128, 98, 72, 20, PV.paperShade);
  ellipse(g, 128, 98, 71, 19, '#1a2848');
  ellipse(g, 128, 98, 60, 15, '#22325a');
  ellipse(g, 128, 98, 40, 10, '#2a3c68');
  // a key-fret ring in cream on indigo
  for (let i = 0; i < 44; i++) {
    const a = (i / 44) * Math.PI * 2;
    const x = Math.round(128 + Math.cos(a) * 76), y = Math.round(98 + Math.sin(a) * 21.5);
    rect(g, x, y - 1, 1, 2, PV.paperShade); rect(g, x, y - 1, 2, 1, PV.paperShade);
  }
  // cloud scrolls and red bats for luck around the inner field
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.13;
    const x = Math.round(128 + Math.cos(a) * 64), y = Math.round(98 + Math.sin(a) * 16.5);
    if (i % 2) { rect(g, x - 1, y, 3, 1, '#b03028'); rect(g, x - 2, y - 1, 1, 1, '#b03028'); rect(g, x + 2, y - 1, 1, 1, '#b03028'); }
    else { rect(g, x - 1, y, 3, 1, PV.paper); rect(g, x - 1, y - 1, 1, 1, PV.paper); rect(g, x + 1, y + 1, 1, 1, PV.paper); }
  }
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    rect(g, Math.round(128 + Math.cos(a) * 52), Math.round(98 + Math.sin(a) * 13), 2, 1, PX.goldDark);
  }
}

function pavFloorProps(g) {
  // string-bound books with a candle in a bronze dish (left, front)
  ellipse(g, 35, 127, 9, 2, 'rgba(0,0,0,0.35)');
  [[PV.blue, 27, 123, 16], ['#3a5a5a', 28, 120, 14], ['#6b2a2a', 29, 117, 13], [PV.blue, 28, 114, 12]].forEach(([c, x, y, w]) => {
    rect(g, x, y, w, 3, PX.ink); rect(g, x, y, w - 1, 2, c); rect(g, x, y, w - 1, 1, 'rgba(255,255,255,0.15)');
    rect(g, x + w - 2, y, 1, 2, PV.paper); rect(g, x + 2, y, 1, 2, PV.paperShade); rect(g, x + 5, y, 1, 2, PV.paperShade);
  });
  rect(g, 32, 112, 6, 2, '#5a5a3a'); rect(g, 31, 113, 8, 1, '#7a7a4a');
  rect(g, 34, 105, 3, 7, '#d04a38'); rect(g, 34, 105, 1, 7, '#e86a50');

  // a tall blue-and-white vase on a low stand (right)
  ellipse(g, 233, 93, 10, 2, 'rgba(0,0,0,0.35)');
  rect(g, 225, 89, 17, 4, PV.rose); rect(g, 225, 89, 17, 1, PV.roseHi); rect(g, 226, 92, 2, 1, PV.roseMid); rect(g, 239, 92, 2, 1, PV.roseMid);
  paintGrid(g, [
    '....kkkkk....',
    '....pPppp....',
    '.....pcp.....',
    '.....pcp.....',
    '....ppppp....',
    '..ppcccccpp..',
    '.pccpppppccp.',
    'pcppcpcpcppcp',
    'pcpcccccccpcp',
    'ppccpcpcpccpp',
    'pcppcccccppcp',
    'pcpcpppppcpcp',
    'ppccccccccccp',
    '.pccpppppccp.',
    '.ppccpcpccpp.',
    '..ppppppppp..',
    '...pcccccp...',
    '...ppppppp...',
  ], 227, 71, { k: PV.cobaltDark, p: PV.porcelain, P: '#ffffff', c: PV.cobalt });
  rect(g, 229, 78, 1, 8, 'rgba(255,255,255,0.4)');

  // a celadon jar of scrolls (right, front)
  ellipse(g, 238, 119, 9, 2, 'rgba(0,0,0,0.35)');
  [[233, 99, 8], [236, 97, 10], [240, 100, 7], [243, 98, 9]].forEach(([x, y, h]) => {
    rect(g, x, y, 3, h, PV.paper); rect(g, x + 2, y, 1, h, PV.paperShade); rect(g, x, y, 3, 1, PV.roseHi);
  });
  rect(g, 237, 100, 1, 3, '#b03028');
  rect(g, 230, 105, 17, 13, PX.ink);
  rect(g, 231, 106, 15, 11, PV.celadon);
  rect(g, 231, 106, 15, 1, PV.celadonHi); rect(g, 231, 106, 2, 11, PV.celadonHi); rect(g, 243, 106, 3, 11, PV.celadonDark);
  for (let x = 233; x < 243; x += 3) rect(g, x, 110, 2, 1, PV.celadonDark);
  rect(g, 232, 117, 13, 1, PV.celadonDark);
}

ROOMS.pavilion = {
  name: 'The Pavilion', blurb: 'A scholar\'s study in a Chinese garden, by moonlight.',
  px: {
    woodDark: '#2a1410', wood: '#4a2218', woodMid: '#5e2c1e', woodHi: '#7a3e28',
    red: '#9a2a22', redHi: '#b83a2c', redDark: '#6a1a16',
    gold: '#d8a840', goldDark: '#9a7028',
    star: '#dfe8ff',
  },
  books: ['#2a3e6b', '#3a5a5a', '#6b2a2a', '#8a7a4a', '#2a2a3a', '#4a2a5a'],
  windowGlow: '120,140,220',
  parts: {
    wall: pavWall, wainscot: pavWainscot, floor: pavFloor, pillar: pavPillar, window: pavWindow,
    shelves: pavShelves, shelfProps: pavShelfProps, banner: pavScroll, chart: pavFan, bust: pavBonsai,
    doorFrame: pavDoorFrame, door: pavDoor, sconce: pavLantern, lamp: pavLanternLit,
    rug: pavCarpet, floorProps: pavFloorProps,
    // stars only in the open sky of the moon window
    starOk: (s) => s.y < 17 && s.x > 126 && Math.hypot(s.x - 128, s.y - 26) < 18 && Math.hypot(s.x - 136, s.y - 15) > 7,
  },
};
