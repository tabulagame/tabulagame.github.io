'use strict';

/*
  The room: a 256x144 pixel canvas, scaled up by whole numbers so every pixel stays crisp.
  Static parts (walls, shelves, window, floor, rug) are drawn once into an offscreen canvas.
  Moving parts (door, candles, chairs, table, thinkers, light) are drawn every frame.
*/

const W = 256, H = 144;
const WALK_SPEED = 54; // pixels per second

const PX = {
  ink: INK,
  wall: '#2e2540', wallLine: '#261f36', wallDark: '#1f182b',
  panel: '#3a2618', panelHi: '#53361f', panelLine: '#24160d',
  woodDark: '#3e2618', wood: '#6e4026', woodMid: '#87512f', woodHi: '#a86c3c',
  floorA: '#4a3226', floorB: '#432d22', floorLine: '#2c1c16',
  rug: '#7a2633', rugDark: '#561a25', rugGold: '#c99a4a',
  sky: '#16223f', skyLow: '#22325a', moon: '#f4ecd0', moonShade: '#d6caa6', star: '#cfd8f0',
  stone: '#6a6070', stoneHi: '#8a8090', stoneDark: '#4a4256',
  gold: '#e0b050', goldDark: '#a07830',
  flame: '#ffd36a', flameHot: '#fff4c0', flameRed: '#ff8a3a', wax: '#efe3c4',
  red: '#8a2a33', redHi: '#a83a42', redDark: '#5e1b23',
  marble: '#d8d2c8', marbleShade: '#a8a098', marbleDark: '#7e776f',
  parchment: '#e8dcb8', parchmentShade: '#c9b98e',
  doorway: '#0e0a14',
};
let BOOKS = ['#7a2633', '#2e4a6b', '#3f6b3a', '#a07830', '#5a3d6b', '#6b4a2e', '#8a5a3a', '#2f5a5a'];

function rng(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rect(g, x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
function ellipse(g, cx, cy, rx, ry, c) {
  g.fillStyle = c;
  for (let dy = -ry; dy <= ry; dy++) {
    const hw = Math.round(rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / (ry * ry))));
    g.fillRect(cx - hw, cy + dy, hw * 2 + 1, 1);
  }
}
function arch(g, x, y, w, h, c) {
  g.fillStyle = c;
  const r = w / 2, cx = x + r;
  for (let dy = 0; dy < h; dy++) {
    let hw = r;
    if (dy < r) hw = Math.sqrt(Math.max(0, r * r - (r - dy - 0.5) * (r - dy - 0.5)));
    const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    g.fillRect(x0, y + dy, x1 - x0, 1);
  }
}

// ---------- static background ----------
// The room is designed at 256x144 ("the core"). On wider or taller screens the walls and floor
// simply continue past the core's edges, so the canvas can fill any screen at a whole-number scale.
const mod = (a, n) => ((a % n) + n) % n;
// Stable pseudo-random value per brick/plank, so the texture never shifts when the window resizes.
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };

Object.assign(PX, {
  mortar: '#1f182b', brickA: '#2e2540', brickB: '#2a2239', brickC: '#332946', brickHi: '#3c3150', chip: '#231b30',
  floorC: '#4f362a', grain: '#3a271d',
  iron: '#2a2a31', ironHi: '#55555f',
  velvet: '#6e1f2c', velvetHi: '#8f2a3a', velvetDark: '#4a1420',
  banner: '#25365e', bannerDark: '#1b2848',
  bone: '#e6dcc2', boneShade: '#b8ab8c',
  ocean: '#2a5a7a', oceanHi: '#3a7a9a', land: '#6a8a4a', landDark: '#4f6a36',
  bronze: '#8a6a3a', bronzeDark: '#5a4224', terracotta: '#a0522d', terracottaHi: '#c0703f',
  wicker: '#8a6a3a', wickerDark: '#5e4626',
});

function buildBackground(VW, VH, OX, OY) {
  const c = document.createElement('canvas');
  c.width = VW; c.height = VH;
  const g = c.getContext('2d');
  g.translate(OX, OY);
  const L = -OX, R = VW - OX, T = -OY, B = VH - OY;
  const P = roomPart;

  P('wall')(g, L, R, T);
  P('wainscot')(g, L, R);
  P('floor')(g, L, R, B);

  // pillars, lamps and more shelves just outside the core, seen on wide screens
  [-16, 260].forEach((x) => { if (x + 12 > L && x < R) P('pillar')(g, x); });
  [-44, 296].forEach((x) => { if (x + 3 > L && x - 3 < R) P('sconce')(g, x, 22); });
  P('shelves')(g, L, R);
  P('window')(g);
  P('shelfProps')(g);
  P('banner')(g, 37, 6);
  P('chart')(g, 210, 14);
  P('bust')(g, 233, 28);
  P('doorFrame')(g);
  P('sconce')(g, 98, 22);
  P('sconce')(g, 158, 22);
  P('rug')(g);
  P('floorProps')(g);
  return c;
}

function drawShelves(g, L, R) {
  if (L < -60) drawShelf(g, -110, 12, 46, 46, 31);
  if (R > 316) drawShelf(g, 320, 12, 46, 46, 53);
  drawShelf(g, 48, 12, 46, 46, 7, [[0, 76, 92], [2, 51, 64]]);
  drawShelf(g, 162, 12, 46, 46, 19, [[1, 165, 176], [0, 192, 205], [2, 194, 205]]);
}

function drawWall(g, L, R, T) {
  rect(g, L, T, R - L, 58 - T, PX.mortar);
  for (let r = Math.floor((T - 3) / 7) - 1; 3 + r * 7 < 44; r++) {
    const y = 3 + r * 7;
    const off = mod(r, 2) ? 0 : 9;
    for (let k = Math.floor((L - off) / 18) - 1; off + k * 18 < R; k++) {
      const x = off + k * 18;
      const h = hash(k, r);
      rect(g, x + 1, y + 1, 17, 6, h < 0.33 ? PX.brickA : h < 0.66 ? PX.brickB : PX.brickC);
      rect(g, x + 1, y + 1, 17, 1, PX.brickHi);
      rect(g, x + 1, y + 6, 17, 1, PX.chip);
      if (h > 0.78) { const cx = x + 3 + ((h * 1000) | 0) % 11; rect(g, cx, y + 3, 2, 1, PX.chip); rect(g, cx + 1, y + 4, 1, 1, PX.chip); }
      const h2 = hash(r, k + 7);
      if (h2 > 0.9) { const cx = x + 5 + ((h2 * 1000) | 0) % 8; rect(g, cx, y + 2, 1, 1, PX.mortar); rect(g, cx + 1, y + 3, 1, 1, PX.mortar); rect(g, cx + 1, y + 4, 1, 1, PX.mortar); rect(g, cx + 2, y + 5, 1, 1, PX.mortar); }
      if (h2 < 0.08) rect(g, x + 2, y + 2, 1, 1, PX.brickHi);
    }
  }
  if (T < 0) {
    // darker upper wall and a ceiling beam
    for (let y = T; y < 0; y++) { const a = Math.min(0.55, (-y / Math.max(1, -T)) * 0.55); g.fillStyle = `rgba(10,7,18,${a.toFixed(2)})`; g.fillRect(L, y, R - L, 1); }
    rect(g, L, -8, R - L, 4, PX.woodDark); rect(g, L, -8, R - L, 1, PX.wood);
  }
  // ceiling beam with brackets
  rect(g, L, 0, R - L, 4, PX.woodDark);
  rect(g, L, 0, R - L, 1, PX.wood);
  rect(g, L, 4, R - L, 1, 'rgba(0,0,0,0.35)');
  for (let x = 8 + 64 * Math.floor((L - 8) / 64); x < R; x += 64) {
    if (x > 92 && x < 164) continue;
    rect(g, x, 4, 5, 2, PX.woodDark); rect(g, x + 1, 6, 3, 1, PX.woodDark); rect(g, x + 2, 7, 1, 1, PX.woodDark);
    rect(g, x, 4, 5, 1, PX.woodMid);
  }
}

function drawWainscot(g, L, R) {
  rect(g, L, 43, R - L, 15, PX.panel);
  rect(g, L, 43, R - L, 2, PX.woodMid);
  rect(g, L, 43, R - L, 1, PX.woodHi);
  rect(g, L, 45, R - L, 1, PX.panelLine);
  for (let x = 3 + 20 * Math.floor((L - 3) / 20); x < R; x += 20) {
    const h = hash(x, 43);
    rect(g, x, 47, 16, 8, PX.panelLine);
    rect(g, x + 1, 48, 14, 6, '#432c1b');
    rect(g, x + 1, 48, 14, 1, PX.panelHi);
    rect(g, x + 1, 53, 14, 1, '#2e1e12');
    rect(g, x + 3 + ((h * 6) | 0), 50, 5, 1, PX.panel);
    rect(g, x + 2 + ((h * 9) | 0), 52, 3, 1, PX.panel);
    rect(g, x - 2, 46, 1, 1, PX.goldDark);
  }
  rect(g, L, 55, R - L, 3, '#2a1a10');
  rect(g, L, 55, R - L, 1, PX.woodMid);
}

function drawFloor(g, L, R, B) {
  for (let y = 58, row = 0; y < B; y += 6, row++) {
    const off = (row * 23) % 41;
    for (let k = Math.floor((L - off) / 41) - 1; off + k * 41 < R; k++) {
      const x = off + k * 41;
      const h = hash(k, row + 100);
      rect(g, x + 1, y + 1, 40, 5, h < 0.33 ? PX.floorA : h < 0.66 ? PX.floorB : PX.floorC);
      rect(g, x + 1, y + 1, 40, 1, 'rgba(255,220,180,0.05)');
      rect(g, x + 3 + ((h * 20) | 0), y + 2 + ((h * 3) | 0), 6 + ((h * 10) | 0), 1, PX.grain);
      const h2 = hash(row, k + 50);
      rect(g, x + 2 + ((h2 * 25) | 0), y + 4, 4 + ((h2 * 8) | 0), 1, PX.grain);
      if (h2 > 0.82) { rect(g, x + 12 + ((h2 * 15) | 0), y + 3, 2, 1, PX.floorLine); }
      rect(g, x + 2, y + 3, 1, 1, PX.floorLine);
      rect(g, x + 39, y + 3, 1, 1, PX.floorLine);
      rect(g, x, y, 1, 6, PX.floorLine);
    }
    rect(g, L, y, R - L, 1, PX.floorLine);
  }
  // shadow where the floor meets the wall
  rect(g, L, 58, R - L, 2, 'rgba(0,0,0,0.3)');
  rect(g, L, 60, R - L, 2, 'rgba(0,0,0,0.15)');
}

function drawPillar(g, x) {
  rect(g, x - 1, 4, 14, 4, PX.stoneHi);
  rect(g, x, 8, 12, 46, PX.stone);
  rect(g, x, 8, 3, 46, PX.stoneHi);
  rect(g, x + 9, 8, 3, 46, PX.stoneDark);
  for (let i = 5; i < 9; i += 2) rect(g, x + i, 10, 1, 42, PX.stoneDark);
  rect(g, x - 2, 54, 16, 4, PX.stoneHi);
  rect(g, x - 2, 57, 16, 1, PX.stoneDark);
}

function insideArch(x, y, ax, ay, w) {
  const r = w / 2, cx = ax + r;
  const dy = y - ay;
  if (dy < 0) return false;
  let hw = r;
  if (dy < r) hw = Math.sqrt(Math.max(0, r * r - (r - dy - 0.5) * (r - dy - 0.5)));
  return x >= Math.round(cx - hw) && x < Math.round(cx + hw);
}

function drawWindow(g) {
  // stone surround with a keystone
  arch(g, 105, 4, 46, 44, PX.stoneDark);
  arch(g, 106, 5, 44, 43, PX.stone);
  arch(g, 106, 5, 44, 2, PX.stoneHi);
  for (let i = 1; i < 8; i++) {
    const a = Math.PI * (i / 8);
    rect(g, Math.round(128 - Math.cos(a) * 19), Math.round(27 - Math.sin(a) * 19), 2, 2, PX.stoneDark);
  }
  [32, 39].forEach((y) => { rect(g, 106, y, 6, 1, PX.stoneDark); rect(g, 144, y, 6, 1, PX.stoneDark); });
  rect(g, 125, 2, 6, 6, PX.stoneDark); rect(g, 126, 2, 4, 5, PX.stoneHi);

  // night sky in bands, with a dithered seam between them
  arch(g, 112, 10, 32, 35, PX.sky);
  rect(g, 112, 26, 32, 8, '#1a2848');
  rect(g, 112, 34, 32, 11, PX.skyLow);
  for (let x = 112; x < 144; x += 2) { rect(g, x + (x % 4 ? 1 : 0), 25, 1, 1, '#1a2848'); rect(g, x, 33, 1, 1, PX.skyLow); }
  // moon with a halo, and a thin cloud
  ellipse(g, 135, 18, 7, 7, '#1f3260');
  ellipse(g, 135, 18, 5, 5, '#28407a');
  ellipse(g, 135, 18, 4, 4, PX.moon);
  rect(g, 133, 16, 2, 2, PX.moonShade); rect(g, 136, 20, 2, 1, PX.moonShade); rect(g, 137, 16, 1, 1, PX.moonShade);
  rect(g, 129, 22, 14, 2, '#2a3c68'); rect(g, 132, 21, 7, 1, '#2a3c68'); rect(g, 129, 22, 14, 1, '#3a4f82');
  rect(g, 113, 15, 9, 1, '#22355f'); rect(g, 115, 14, 4, 1, '#22355f');
  // leaded diamond lattice and glass glints
  for (let y = 10; y < 45; y++) for (let x = 112; x < 144; x++) {
    if (!insideArch(x, y, 112, 10, 32)) continue;
    if ((x + y) % 6 === 0 || mod(x - y, 6) === 0) { g.fillStyle = 'rgba(8,12,26,0.45)'; g.fillRect(x, y, 1, 1); }
  }
  for (let i = 0; i < 5; i++) { rect(g, 116 + i, 40 - i, 1, 1, 'rgba(255,255,255,0.12)'); rect(g, 139 + i, 31 - i, 1, 1, 'rgba(255,255,255,0.1)'); }
  // stone mullion and transom
  rect(g, 127, 10, 2, 35, PX.stoneDark); rect(g, 127, 10, 1, 35, PX.stone);
  rect(g, 112, 28, 32, 2, PX.stoneDark); rect(g, 112, 28, 32, 1, PX.stone);
  // sill
  rect(g, 103, 44, 50, 3, PX.stoneHi);
  rect(g, 103, 47, 50, 1, PX.stoneDark);

  // curtain rod and velvet curtains tied back with gold cord
  rect(g, 100, 3, 57, 2, PX.goldDark); rect(g, 100, 3, 57, 1, PX.gold);
  rect(g, 99, 2, 2, 4, PX.gold); rect(g, 156, 2, 2, 4, PX.gold);
  drawCurtain(g, 101, 5, 'left');
  drawCurtain(g, 146, 5, 'right');
}

function drawCurtain(g, x, y, side) {
  const len = 45;
  for (let dy = 0; dy < len; dy++) {
    let w = 10;
    if (dy > 16 && dy <= 26) w = 10 - Math.round((dy - 16) * 0.5);
    if (dy > 26) w = 5 + Math.min(6, Math.round((dy - 26) * 0.4));
    const x0 = side === 'left' ? x : x + 10 - w;
    for (let i = 0; i < w; i++) {
      const fi = side === 'left' ? i : w - 1 - i;
      const fold = (fi + (dy > 26 ? 1 : 0)) % 3;
      g.fillStyle = fold === 0 ? PX.velvetHi : fold === 1 ? PX.velvet : PX.velvetDark;
      g.fillRect(x0 + i, y + dy, 1, 1);
    }
    // inner edge in shadow
    g.fillStyle = PX.ink;
    g.fillRect(side === 'left' ? x0 + w : x0 - 1, y + dy, 1, 1);
  }
  // valance gathers at the top
  for (let i = 0; i < 10; i += 2) rect(g, x + i, y, 1, 2, PX.velvetDark);
  // gold tie-back with a tassel
  const tx = side === 'left' ? x : x + 4;
  rect(g, tx, y + 24, 6, 2, PX.gold); rect(g, tx, y + 25, 6, 1, PX.goldDark);
  const ex = side === 'left' ? tx + 5 : tx;
  rect(g, ex, y + 26, 1, 3, PX.gold); rect(g, ex - (side === 'left' ? 0 : 0), y + 29, 1, 2, PX.goldDark);
}

function drawShelf(g, x, y, w, h, seed, gaps = []) {
  const r = rng(seed);
  // crown moulding with dentils
  rect(g, x - 2, y - 4, w + 4, 2, PX.woodMid); rect(g, x - 2, y - 4, w + 4, 1, PX.woodHi);
  rect(g, x - 1, y - 2, w + 2, 2, PX.wood);
  for (let i = 0; i < w; i += 3) rect(g, x + i, y - 1, 2, 1, PX.woodDark);
  // carcass, back boards, side pilasters
  rect(g, x, y, w, h, PX.woodDark);
  rect(g, x + 3, y + 2, w - 6, h - 10, '#24160e');
  for (let i = x + 8; i < x + w - 4; i += 7) rect(g, i, y + 2, 1, h - 10, '#1c100a');
  rect(g, x, y, 3, h, PX.wood); rect(g, x, y, 1, h, PX.woodHi);
  rect(g, x + w - 3, y, 3, h, PX.wood); rect(g, x + w - 1, y, 1, h, PX.woodDark);
  const shelfH = 10;
  for (let sy = y + 2, row = 0; sy + shelfH <= y + h - 8; sy += shelfH + 2, row++) {
    const rowGaps = gaps.filter((gp) => gp[0] === row);
    let bx = x + 4;
    while (bx < x + w - 5) {
      const gap = rowGaps.find((gp) => bx >= gp[1] && bx < gp[2]);
      if (gap) { bx = gap[2]; continue; }
      const bw = 2 + ((r() * 3) | 0);
      if (bx + bw > x + w - 4) break;
      if (rowGaps.some((gp) => bx + bw > gp[1] && bx < gp[2])) { bx++; continue; }
      if (r() < 0.07) { bx += 2; continue; }
      const bh = 5 + ((r() * 5) | 0);
      const col = BOOKS[(r() * BOOKS.length) | 0];
      const top = sy + shelfH - bh;
      if (r() < 0.1 && bx + 7 < x + w - 4 && !rowGaps.some((gp) => bx + 7 > gp[1] && bx < gp[2])) {
        // a book lying flat, with a smaller one on top
        rect(g, bx, sy + shelfH - 2, 7, 2, col); rect(g, bx, sy + shelfH - 2, 7, 1, 'rgba(255,255,255,0.15)');
        rect(g, bx + 6, sy + shelfH - 2, 1, 2, PX.parchment);
        rect(g, bx + 1, sy + shelfH - 4, 5, 2, BOOKS[(r() * BOOKS.length) | 0]);
        bx += 8; continue;
      }
      rect(g, bx, top, bw, bh, col);
      rect(g, bx, top, 1, bh, 'rgba(255,255,255,0.14)');
      if (bw > 2) rect(g, bx + bw - 1, top, 1, bh, 'rgba(0,0,0,0.25)');
      if (bh > 6) { rect(g, bx, top + 1, bw, 1, 'rgba(224,176,80,0.6)'); rect(g, bx, top + bh - 2, bw, 1, 'rgba(224,176,80,0.6)'); }
      if (bw >= 3 && bh > 7) rect(g, bx + 1, top + 3, bw - 2, 2, 'rgba(240,225,190,0.35)');
      bx += bw + (r() < 0.2 ? 1 : 0);
    }
    rect(g, x + 3, sy + shelfH, w - 6, 2, PX.wood); rect(g, x + 3, sy + shelfH, w - 6, 1, PX.woodHi);
  }
  // cupboard base with two doors
  const by = y + h - 8;
  rect(g, x + 3, by, w - 6, 7, PX.wood);
  const dw = Math.floor((w - 8) / 2);
  [x + 4, x + 5 + dw].forEach((dx) => { rect(g, dx, by + 1, dw - 1, 5, PX.woodDark); rect(g, dx + 1, by + 2, dw - 3, 3, PX.woodMid); });
  rect(g, x + w / 2 - 2, by + 3, 1, 1, PX.gold); rect(g, x + w / 2 + 1, by + 3, 1, 1, PX.gold);
}

// Little things on and above the shelves: a skull, scrolls, an hourglass, a jar, a globe, an owl.
function drawShelfProps(g) {
  const K = { b: PX.bone, s: PX.boneShade, k: PX.ink, g: PX.gold, d: PX.goldDark, l: '#9ab8d8', y: '#e8c47a',
    a: PX.terracotta, A: PX.terracottaHi, z: PX.bronze, Z: PX.bronzeDark, e: '#f0c040', w: PX.wax };
  // left shelf, top row: skull and a candle stub
  paintGrid(g, ['.bbbb.', 'bbbbbs', 'bkbbks', 'bbbkbs', '.bsbs.', '.s.s..'], 78, 18, K);
  rect(g, 87, 20, 3, 4, PX.wax); rect(g, 87, 20, 1, 4, '#fff8e6'); rect(g, 88, 19, 1, 1, PX.ink); rect(g, 86, 23, 5, 1, PX.goldDark);
  // left shelf, bottom row: scroll ends
  [[52, 45], [56, 45], [60, 45], [54, 42], [58, 42], [56, 39]].forEach(([sx, sy]) => {
    rect(g, sx, sy, 3, 3, PX.parchment); rect(g, sx + 1, sy + 1, 1, 1, PX.parchmentShade); rect(g, sx + 2, sy, 1, 3, PX.parchmentShade);
  });
  rect(g, 58, 43, 1, 2, PX.red);
  // right shelf, middle row: hourglass
  paintGrid(g, ['ddddd', '.lll.', '.lyl.', '..y..', '.l.l.', '.yyy.', 'ggggg'], 168, 29, K);
  rect(g, 167, 30, 1, 5, PX.goldDark); rect(g, 173, 30, 1, 5, PX.goldDark);
  // right shelf, top row: an amphora
  paintGrid(g, ['.aa.', 'a..a', '.aa.', 'aAaa', 'aAaa', 'aAaa', '.aa.', '.aa.'], 196, 16, K);
  rect(g, 196, 19, 4, 1, PX.ink); rect(g, 197, 19, 2, 1, PX.terracotta);
  rect(g, 202, 20, 2, 4, PX.parchment); rect(g, 202, 19, 2, 1, PX.parchmentShade);
  // right shelf, bottom row: a stack of books lying flat
  [['#2e4a6b', 194, 46, 10], ['#7a2633', 195, 44, 9], ['#3f6b3a', 194, 42, 10], ['#a07830', 196, 40, 7]].forEach(([c, bx, by, bw]) => {
    rect(g, bx, by, bw, 2, c); rect(g, bx, by, bw, 1, 'rgba(255,255,255,0.15)'); rect(g, bx + bw - 1, by, 1, 2, PX.parchment);
  });
  // on top of the left shelf: a globe
  ellipse(g, 60, 3, 3, 3, PX.ocean);
  rect(g, 58, 1, 2, 2, PX.land); rect(g, 61, 3, 2, 2, PX.land); rect(g, 59, 0, 1, 1, PX.oceanHi);
  rect(g, 56, 1, 1, 5, PX.goldDark); rect(g, 57, 6, 6, 1, PX.goldDark); rect(g, 59, 7, 3, 1, PX.gold);
  // stacked books + candle on top of the left shelf
  rect(g, 70, 5, 10, 2, '#5a3d6b'); rect(g, 71, 3, 8, 2, '#2f5a5a'); rect(g, 79, 3, 1, 4, PX.parchment);
  // on top of the right shelf: the owl of Minerva, in bronze
  paintGrid(g, ['z.....z', 'zzzzzzz', 'zezzzez', 'zzzZzzz', 'zZzzzZz', 'zZzzzZz', '.zzzzz.', 'ZZZZZZZ'], 196, 0, K);
  rect(g, 197, 2, 1, 1, PX.ink); rect(g, 201, 2, 1, 1, PX.ink);
  // and a rolled map
  rect(g, 172, 5, 14, 3, PX.parchment); rect(g, 172, 7, 14, 1, PX.parchmentShade); rect(g, 171, 5, 1, 3, PX.parchmentShade); rect(g, 186, 5, 1, 3, PX.parchmentShade);
  rect(g, 178, 5, 1, 3, PX.red);
}

function drawBanner(g, x, y) {
  rect(g, x - 1, y - 1, 11, 1, PX.goldDark); rect(g, x - 2, y - 2, 1, 2, PX.gold); rect(g, x + 9, y - 2, 1, 2, PX.gold);
  rect(g, x, y, 9, 24, PX.banner);
  rect(g, x + 6, y, 3, 24, PX.bannerDark);
  rect(g, x, y, 1, 24, PX.gold); rect(g, x + 8, y, 1, 24, PX.goldDark);
  // swallowtail end
  rect(g, x, y + 24, 3, 4, PX.banner); rect(g, x + 6, y + 24, 3, 4, PX.bannerDark);
  rect(g, x, y + 24, 1, 4, PX.gold); rect(g, x + 8, y + 24, 1, 4, PX.goldDark);
  rect(g, x + 1, y + 28, 1, 2, PX.gold); rect(g, x + 7, y + 28, 1, 2, PX.gold);
  // the letter Phi, for philosophy
  rect(g, x + 4, y + 5, 1, 12, PX.gold);
  rect(g, x + 2, y + 8, 5, 1, PX.gold); rect(g, x + 2, y + 13, 5, 1, PX.gold);
  rect(g, x + 1, y + 9, 1, 4, PX.gold); rect(g, x + 7, y + 9, 1, 4, PX.gold);
  rect(g, x + 2, y + 19, 5, 1, PX.goldDark);
}

function drawStarChart(g, x, y) {
  // hanging cord
  rect(g, x + 6, y - 5, 1, 1, PX.ink);
  for (let i = 1; i < 5; i++) { rect(g, x + 6 - i, y - 5 + i, 1, 1, PX.goldDark); rect(g, x + 6 + i, y - 5 + i, 1, 1, PX.goldDark); }
  rect(g, x - 1, y - 1, 15, 18, PX.ink);
  rect(g, x, y, 13, 16, PX.gold);
  rect(g, x, y + 15, 13, 1, PX.goldDark); rect(g, x + 12, y, 1, 16, PX.goldDark);
  rect(g, x + 1, y + 1, 11, 14, '#e2d3a8');
  rect(g, x + 2, y + 2, 9, 12, '#1c2a4a');
  // a constellation, joined by faint lines
  const stars = [[3, 4], [5, 6], [8, 5], [9, 9], [6, 10], [4, 12]];
  for (let i = 0; i < stars.length - 1; i++) {
    const [ax, ay] = stars[i], [bx, by] = stars[i + 1];
    const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay));
    for (let s = 1; s < n; s++) rect(g, x + Math.round(ax + ((bx - ax) * s) / n), y + Math.round(ay + ((by - ay) * s) / n), 1, 1, '#3a5080');
  }
  stars.forEach(([sx, sy]) => rect(g, x + sx, y + sy, 1, 1, PX.moon));
  rect(g, x + 10, y + 3, 1, 1, '#8aa0d0'); rect(g, x + 3, y + 8, 1, 1, '#8aa0d0');
}

function drawBust(g, cx, top) {
  // fluted pedestal with a gold name plaque
  rect(g, cx - 9, top + 16, 18, 2, PX.marble); rect(g, cx - 9, top + 17, 18, 1, PX.marbleShade);
  rect(g, cx - 7, top + 18, 14, 10, PX.marbleShade);
  rect(g, cx - 7, top + 18, 4, 10, PX.marble);
  [-4, -1, 2, 5].forEach((i) => rect(g, cx + i, top + 18, 1, 10, PX.marbleDark));
  rect(g, cx - 3, top + 21, 7, 3, PX.goldDark); rect(g, cx - 2, top + 22, 5, 1, PX.gold);
  rect(g, cx - 9, top + 28, 18, 2, PX.marble); rect(g, cx - 9, top + 29, 18, 1, PX.marbleDark);
  // draped shoulders
  ellipse(g, cx, top + 14, 8, 2, PX.marbleShade);
  ellipse(g, cx, top + 13, 6, 2, PX.marble);
  rect(g, cx + 1, top + 12, 1, 4, PX.marbleDark); rect(g, cx + 3, top + 13, 1, 3, PX.marbleDark); rect(g, cx - 4, top + 13, 1, 2, PX.marbleShade);
  // head: curly hair, heavy brow, broad nose, full beard (Socrates)
  ellipse(g, cx, top + 5, 5, 5, PX.marble);
  rect(g, cx + 2, top + 1, 3, 9, PX.marbleShade);
  [[-4, 0], [-2, -1], [0, -1], [2, 0], [4, 1], [-5, 2], [5, 3]].forEach(([dx, dy]) => rect(g, cx + dx, top + dy, 2, 1, PX.marbleShade));
  rect(g, cx - 3, top + 4, 2, 1, PX.marbleDark); rect(g, cx + 1, top + 4, 2, 1, PX.marbleDark);
  rect(g, cx - 1, top + 5, 2, 2, PX.marbleShade);
  ellipse(g, cx, top + 9, 4, 2, PX.marbleShade);
  [[-3, 9], [-1, 10], [1, 9], [3, 10], [0, 11]].forEach(([dx, dy]) => rect(g, cx + dx, top + dy, 1, 1, PX.marbleDark));
  rect(g, cx - 1, top + 8, 3, 1, PX.marbleDark);
}

function drawDoorFrame(g) {
  // stone arch with a keystone, wooden frame, and a dark corridor beyond
  arch(g, 6, 14, 32, 44, PX.stoneDark);
  arch(g, 7, 15, 30, 43, PX.stone);
  for (let i = 1; i < 7; i++) {
    const a = Math.PI * (i / 7);
    rect(g, Math.round(22 - Math.cos(a) * 13), Math.round(29 - Math.sin(a) * 13), 1, 2, PX.stoneDark);
  }
  [36, 44, 51].forEach((y) => { rect(g, 7, y, 4, 1, PX.stoneDark); rect(g, 33, y, 4, 1, PX.stoneDark); });
  rect(g, 19, 12, 6, 6, PX.stoneDark); rect(g, 20, 12, 4, 5, PX.stoneHi);
  arch(g, 10, 19, 24, 39, PX.woodDark);
  arch(g, 11, 20, 22, 38, PX.wood);
  arch(g, 12, 21, 20, 37, PX.doorway);
  // the corridor: a far doorway and a distant torch
  arch(g, 17, 32, 10, 20, '#060409');
  rect(g, 12, 52, 20, 6, '#17101f');
  rect(g, 12, 52, 20, 1, '#22182c');
  rect(g, 15, 37, 1, 2, '#ff9a3a'); rect(g, 15, 36, 1, 1, '#ffd36a');
  rect(g, 14, 35, 3, 5, 'rgba(255,150,60,0.12)');
  rect(g, 6, 56, 32, 2, PX.stoneHi); rect(g, 6, 57, 32, 1, PX.stoneDark);
}

function drawSconce(g, x, y) {
  // iron backplate, gold arm, candle
  rect(g, x - 1, y + 4, 3, 9, PX.iron); rect(g, x, y + 5, 1, 7, PX.ironHi);
  rect(g, x - 2, y + 6, 5, 1, PX.goldDark);
  rect(g, x - 3, y + 5, 7, 1, PX.gold);
  rect(g, x - 2, y + 4, 5, 1, PX.goldDark);
  rect(g, x - 1, y - 1, 3, 5, PX.wax);
  rect(g, x - 1, y - 1, 1, 5, '#fff8e6');
  rect(g, x + 1, y + 1, 1, 2, '#e0d2ae');
}

function drawRug(g) {
  ellipse(g, 128, 100, 86, 26, 'rgba(0,0,0,0.28)');
  // fringe at both ends
  for (let y = 90; y <= 106; y += 2) {
    const hw = Math.round(84 * Math.sqrt(1 - ((y - 98) * (y - 98)) / (25 * 25)));
    rect(g, 128 - hw - 4, y, 5, 1, PX.bone); rect(g, 128 + hw, y, 5, 1, PX.bone);
  }
  ellipse(g, 128, 98, 84, 25, PX.rugDark);
  ellipse(g, 128, 98, 82, 24, PX.rugGold);
  ellipse(g, 128, 98, 80, 23, PX.rug);
  ellipse(g, 128, 98, 74, 21, PX.rugDark);
  ellipse(g, 128, 98, 73, 20, PX.rug);
  ellipse(g, 128, 98, 64, 17, PX.rugGold);
  ellipse(g, 128, 98, 63, 16, PX.rugDark);
  ellipse(g, 128, 98, 60, 15, '#6a2230');
  ellipse(g, 128, 98, 40, 10, PX.rug);
  // border motifs: diamonds and dots
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const x = Math.round(128 + Math.cos(a) * 77), y = Math.round(98 + Math.sin(a) * 22);
    rect(g, x, y - 1, 1, 3, PX.rugGold); rect(g, x - 1, y, 3, 1, PX.rugGold); rect(g, x, y, 1, 1, PX.rugDark);
    const x2 = Math.round(128 + Math.cos(a + 0.16) * 77), y2 = Math.round(98 + Math.sin(a + 0.16) * 22);
    rect(g, x2, y2, 1, 1, '#c9b07a');
  }
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    rect(g, Math.round(128 + Math.cos(a) * 52), Math.round(98 + Math.sin(a) * 13), 2, 1, PX.rugGold);
  }
}

// Floor props: a stack of books with a candle, a globe on a stand, a basket of scrolls.
function drawFloorProps(g) {
  // book stack with a candle (left, front)
  ellipse(g, 35, 127, 9, 2, 'rgba(0,0,0,0.35)');
  [['#2e4a6b', 27, 123, 16], ['#7a2633', 28, 120, 14], ['#a07830', 29, 117, 13], ['#3f6b3a', 28, 114, 12]].forEach(([c, x, y, w]) => {
    rect(g, x, y, w, 3, PX.ink); rect(g, x, y, w - 1, 2, c); rect(g, x, y, w - 1, 1, 'rgba(255,255,255,0.15)');
    rect(g, x + w - 2, y, 1, 2, PX.parchment);
  });
  rect(g, 32, 112, 6, 2, PX.goldDark); rect(g, 31, 113, 8, 1, PX.gold);
  rect(g, 34, 105, 3, 7, PX.wax); rect(g, 34, 105, 1, 7, '#fff8e6');

  // globe on a wooden stand (right)
  ellipse(g, 233, 93, 10, 2, 'rgba(0,0,0,0.35)');
  rect(g, 225, 84, 2, 9, PX.woodDark); rect(g, 239, 84, 2, 9, PX.woodDark); rect(g, 232, 86, 2, 7, PX.woodDark);
  rect(g, 224, 82, 18, 2, PX.woodMid); rect(g, 224, 82, 18, 1, PX.woodHi);
  ellipse(g, 233, 74, 8, 8, PX.ink);
  ellipse(g, 233, 74, 7, 7, PX.ocean);
  rect(g, 228, 70, 4, 3, PX.land); rect(g, 229, 73, 2, 3, PX.landDark); rect(g, 234, 72, 4, 2, PX.land); rect(g, 235, 76, 3, 4, PX.land); rect(g, 230, 78, 2, 1, PX.landDark);
  rect(g, 228, 69, 2, 1, PX.oceanHi); rect(g, 227, 71, 1, 2, PX.oceanHi);
  for (let a = -1.2; a <= 1.2; a += 0.15) rect(g, Math.round(233 + Math.sin(a) * 9), Math.round(74 - Math.cos(a) * 9), 1, 1, PX.gold);
  rect(g, 233, 64, 1, 2, PX.gold); rect(g, 233, 83, 1, 1, PX.gold);

  // wicker basket of scrolls (right, front)
  ellipse(g, 238, 118, 9, 2, 'rgba(0,0,0,0.35)');
  [[233, 100, 9], [236, 98, 11], [240, 101, 8], [243, 99, 10]].forEach(([x, y, h]) => {
    rect(g, x, y, 3, h, PX.parchment); rect(g, x + 2, y, 1, h, PX.parchmentShade);
    rect(g, x, y, 3, 1, PX.bone); rect(g, x + 1, y, 1, 1, PX.parchmentShade);
  });
  rect(g, 237, 101, 1, 3, PX.red);
  rect(g, 230, 106, 17, 12, PX.ink);
  rect(g, 231, 107, 15, 10, PX.wicker);
  for (let y = 108; y < 117; y += 2) for (let x = 231 + (y % 4 ? 0 : 1); x < 246; x += 2) rect(g, x, y, 1, 1, PX.wickerDark);
  rect(g, 230, 105, 17, 2, PX.wickerDark); rect(g, 230, 105, 17, 1, PX.wicker);
}

// ---------- rooms ----------
// Every room shares one layout (door, window, two shelves, table, chairs); a room swaps the palette
// and any of the drawing functions below. rooms.js adds the other rooms.
const BASE_PX = { ...PX };
const BASE_BOOKS = BOOKS.slice();
const ROOMS = {
  library: {
    name: 'The Library', blurb: 'A candlelit castle library on a starry night.',
    parts: {
      wall: drawWall, wainscot: drawWainscot, floor: drawFloor, pillar: drawPillar, shelves: drawShelves,
      window: drawWindow, shelfProps: drawShelfProps, banner: drawBanner, chart: drawStarChart, bust: drawBust,
      doorFrame: drawDoorFrame, sconce: drawSconce, rug: drawRug, floorProps: drawFloorProps,
      door: (g, open) => drawDoor(g, open), lamp: (g, x, y, t, seed) => drawFlame(g, x, y, t, seed),
      starOk: () => true,
    },
    windowGlow: '70,100,190',
  },
};
let ROOM = ROOMS.library;
const roomPart = (name) => ROOM.parts[name] || ROOMS.library.parts[name];
function useRoom(id) {
  ROOM = ROOMS[id] || ROOMS.library;
  Object.assign(PX, BASE_PX, ROOM.px || {});
  BOOKS.length = 0; BOOKS.push(...(ROOM.books || BASE_BOOKS));
}

// ---------- dynamic pieces ----------
function drawDoor(g, open) {
  // door panel swings inward: full width when closed, a thin sliver when open
  const w = Math.round(20 - open * 16);
  if (w <= 0) return;
  for (let dy = 0; dy < 37; dy++) {
    const r = 10;
    let hw = r;
    if (dy < r) hw = Math.sqrt(Math.max(0, r * r - (r - dy - 0.5) * (r - dy - 0.5)));
    const ax0 = Math.round(22 - hw), ax1 = Math.round(22 + hw);
    const x0 = Math.max(ax0, 12), x1 = Math.min(ax1, 12 + w);
    for (let px = x0; px < x1; px++) {
      const plank = Math.floor((px - 12) / 4);
      g.fillStyle = (px - 12) % 4 === 3 ? PX.woodDark : plank % 2 ? PX.wood : PX.woodMid;
      g.fillRect(px, 21 + dy, 1, 1);
    }
  }
  // iron bands with studs
  [27, 49].forEach((y) => {
    rect(g, 12, y, w, 2, PX.iron); rect(g, 12, y, w, 1, PX.ironHi);
    for (let x = 13; x < 12 + w - 1; x += 3) rect(g, x, y + 1, 1, 1, PX.ironHi);
    rect(g, 12, y - 1, 3, 4, PX.iron);
  });
  if (w > 10) {
    // ring handle
    const hx = 12 + w - 5;
    rect(g, hx, 37, 3, 1, PX.gold); rect(g, hx, 40, 3, 1, PX.gold); rect(g, hx - 1, 38, 1, 2, PX.gold); rect(g, hx + 3, 38, 1, 2, PX.gold);
    rect(g, hx + 1, 36, 1, 1, PX.goldDark);
  }
  if (open > 0.05) rect(g, 12 + w - 1, 21, 1, 37, PX.ink);
}

function drawFlame(g, x, y, t, seed) {
  const f = Math.floor(t * 9 + seed) % 3;
  const lean = f === 1 ? 1 : 0;
  rect(g, x - 1 + lean, y - 3, 3, 3, PX.flameRed);
  rect(g, x - 1, y - 4 + (f === 2 ? 1 : 0), 2, 3, PX.flame);
  rect(g, x + lean, y - 5 + (f === 0 ? 0 : 1), 1, 2, PX.flame);
  rect(g, x, y - 2, 1, 1, PX.flameHot);
}

function drawBackChair(g) {
  // tall carved chair facing the player, behind the table
  rect(g, 109, 31, 38, 42, PX.ink);
  rect(g, 110, 32, 36, 41, PX.woodDark);
  rect(g, 111, 32, 34, 2, PX.woodHi);
  rect(g, 113, 36, 30, 36, PX.redDark);
  rect(g, 114, 37, 28, 35, PX.red);
  rect(g, 115, 38, 5, 33, PX.redHi);
  for (let y = 41; y < 70; y += 7) rect(g, 127, y, 2, 2, PX.redDark);
  // carved crest + finials
  rect(g, 120, 28, 16, 4, PX.ink); rect(g, 121, 28, 14, 3, PX.woodMid); rect(g, 126, 26, 4, 3, PX.gold);
  rect(g, 107, 27, 5, 5, PX.gold); rect(g, 144, 27, 5, 5, PX.gold);
  rect(g, 108, 27, 3, 1, '#f6d27a'); rect(g, 145, 27, 3, 1, '#f6d27a');
}

// side chair seen from the side. `face` = direction the sitter faces.
function drawSideChair(g, x, face) {
  // x: the back post's outer edge; the chair extends to the right for face='right', left for 'left'
  const X = (dx, w) => (face === 'right' ? x + dx : x - dx - w + 1);
  rect(g, X(0, 3), 62, 3, 35, PX.ink);
  rect(g, X(1, 1), 63, 1, 33, PX.woodMid);
  rect(g, X(-1, 5), 59, 5, 4, PX.gold);
  rect(g, X(3, 2), 65, 2, 20, PX.red);
  rect(g, X(0, 16), 87, 16, 3, PX.ink);
  rect(g, X(1, 14), 87, 14, 1, PX.woodHi);
  rect(g, X(1, 14), 88, 14, 1, PX.woodMid);
  rect(g, X(13, 2), 90, 2, 7, PX.ink);
  rect(g, X(13, 1), 90, 1, 6, PX.woodMid);
}

function drawTable(g, t, lit) {
  // pedestal + shadow
  ellipse(g, 128, 114, 20, 4, 'rgba(0,0,0,0.35)');
  rect(g, 122, 100, 12, 13, PX.ink);
  rect(g, 123, 100, 10, 13, PX.wood);
  rect(g, 124, 100, 2, 13, PX.woodMid);
  ellipse(g, 128, 113, 11, 2, PX.ink);
  ellipse(g, 128, 112, 10, 2, PX.woodDark);
  // rim (the visible thickness)
  ellipse(g, 128, 88, 48, 15, PX.ink);
  ellipse(g, 128, 88, 47, 14, PX.woodDark);
  // top
  ellipse(g, 128, 84, 48, 15, PX.ink);
  ellipse(g, 128, 84, 47, 14, PX.wood);
  ellipse(g, 128, 83, 44, 12, PX.woodMid);
  ellipse(g, 128, 84, 43, 11, PX.wood);
  // inlaid ring
  ellipse(g, 128, 84, 31, 8, PX.woodDark);
  ellipse(g, 128, 84, 30, 7, PX.woodMid);
  ellipse(g, 128, 84, 29, 6, PX.wood);
  rect(g, 98, 80, 10, 1, PX.woodMid); rect(g, 150, 88, 12, 1, PX.woodMid);

  // papers at each seat
  rect(g, 92, 83, 9, 5, PX.parchmentShade); rect(g, 92, 83, 9, 4, PX.parchment);
  rect(g, 155, 83, 9, 5, PX.parchmentShade); rect(g, 155, 83, 9, 4, PX.parchment);
  // your place: a scroll and a quill
  rect(g, 121, 91, 14, 5, PX.parchmentShade); rect(g, 121, 91, 14, 4, PX.parchment);
  rect(g, 120, 91, 2, 5, PX.parchmentShade); rect(g, 134, 91, 2, 5, PX.parchmentShade);
  rect(g, 123, 93, 7, 1, PX.parchmentShade);
  rect(g, 137, 89, 1, 1, PX.ink); rect(g, 138, 88, 1, 1, '#f2efe6'); rect(g, 139, 87, 2, 1, '#f2efe6');

  // candle
  ellipse(g, 128, 87, 4, 1, PX.goldDark);
  rect(g, 126, 86, 5, 1, PX.gold);
  rect(g, 127, 80, 3, 6, PX.wax);
  rect(g, 127, 80, 1, 6, "#fff8e6");
  if (lit) drawFlame(g, 128, 80, t, 0);
  else rect(g, 128, 79, 1, 1, PX.ink);
}

function drawPlayerChair(g) {
  // big chair back seen from behind, at the front edge of the screen
  rect(g, 108, 116, 40, 28, PX.ink);
  rect(g, 109, 117, 38, 27, PX.woodDark);
  rect(g, 110, 117, 36, 2, PX.woodHi);
  rect(g, 112, 121, 32, 23, PX.wood);
  rect(g, 112, 121, 32, 1, PX.woodMid);
  rect(g, 116, 125, 24, 19, PX.woodDark);
  rect(g, 117, 126, 22, 18, PX.woodMid);
  // finials
  rect(g, 106, 112, 5, 5, PX.gold); rect(g, 145, 112, 5, 5, PX.gold);
  rect(g, 107, 112, 3, 1, '#f6d27a'); rect(g, 146, 112, 3, 1, '#f6d27a');
  // nameplate
  rect(g, 122, 130, 12, 5, PX.goldDark);
  rect(g, 123, 131, 10, 3, PX.gold);
}

// ---------- home spotlight ----------
// A dark veil over the whole view with an oval of candlelight around the table. The edge is
// stepped and dithered (4x4 Bayer) so it reads as pixel art rather than a smooth gradient.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function buildSpotMask(VW, VH, OX, OY) {
  const c = document.createElement('canvas');
  c.width = VW; c.height = VH;
  const g = c.getContext('2d');
  const img = g.createImageData(VW, VH);
  const LEVELS = [0.18, 0.4, 0.6, 0.78]; // inner pool -> far walls
  for (let y = 0; y < VH; y++) {
    for (let x = 0; x < VW; x++) {
      const lx = x - OX, ly = y - OY;
      // the pool is centred on the table and stretched to take in all four chairs
      const d = Math.hypot((lx - 128) / 92, (ly - 88) / 62);
      const f = Math.max(0, Math.min(LEVELS.length - 1.001, (d - 0.62) * 2.6));
      const band = Math.floor(f);
      // only the last fifth of each band is dithered, so the light falls off in clean rings
      const frac = Math.max(0, (f - band - 0.8) / 0.2);
      const lvl = frac * 16 > BAYER[(y & 3) * 4 + (x & 3)] ? band + 1 : band;
      const a = LEVELS[Math.min(LEVELS.length - 1, lvl)];
      const i = (y * VW + x) * 4;
      img.data[i] = 8; img.data[i + 1] = 5; img.data[i + 2] = 18; img.data[i + 3] = Math.round(a * 255);
    }
  }
  g.putImageData(img, 0, 0);
  return c;
}

// ---------- seats and actors ----------
const DOOR = { x: 22, y: 60 };
const SEATS = {
  // ax, ay: the seat point (a sprite's fx/fy pixel lands here). tag: point above the head for labels.
  left:  { body: 'sitSide',  facing: 'right', ax: 66,  ay: 93, tag: { x: 66,  y: 60 }, path: [[22, 94], [64, 94]] },
  back:  { body: 'sitFront', facing: 'front', ax: 128, ay: 71, tag: { x: 128, y: 40 }, path: [[128, 62]] },
  right: { body: 'sitSide',  facing: 'left',  ax: 190, ay: 93, tag: { x: 190, y: 60 }, path: [[214, 62], [214, 94], [192, 94]] },
};
const ENTRY_DELAY = { right: 0.6, back: 1.7, left: 2.8 };

class Actor {
  constructor(id, seat) {
    this.id = id;
    this.seatName = seat;
    this.seat = SEATS[seat];
    this.reset();
    this.blinkOffset = Math.random() * 3;
  }
  reset() {
    this.state = 'out';
    this.x = DOOR.x; this.y = DOOR.y;
    this.path = []; this.pi = 0;
    this.dir = 'front';
    this.walkT = 0; this.settle = 0; this.lastFrame = -1;
    this.talkUntil = 0; this.hop = 0;
  }
  enter(delay) {
    this.reset();
    this.state = 'waiting';
    this.delay = delay;
    this.path = this.seat.path.slice();
  }
  update(dt) {
    if (this.state === 'waiting') {
      this.delay -= dt;
      if (this.delay <= 0) this.state = 'walking';
      return;
    }
    if (this.state === 'walking') {
      this.walkT += dt;
      const f = Math.floor(this.walkT / 0.13) % 4;
      if (f !== this.lastFrame) { this.lastFrame = f; if (f % 2 === 0) Scene.sound('step', this); }
      let step = WALK_SPEED * dt;
      while (step > 0 && this.pi < this.path.length) {
        const [tx, ty] = this.path[this.pi];
        const dx = tx - this.x, dy = ty - this.y;
        const d = Math.hypot(dx, dy);
        if (Math.abs(dx) >= Math.abs(dy)) this.dir = dx >= 0 ? 'right' : 'left';
        else this.dir = 'front';
        if (d <= step) { this.x = tx; this.y = ty; step -= d; this.pi++; }
        else { this.x += (dx / d) * step; this.y += (dy / d) * step; step = 0; }
      }
      if (this.pi >= this.path.length) {
        this.state = 'seated';
        this.settle = 0.24;
        Scene.dust(this.seat.tag.x, this.seat.ay - 4);
        Scene.sound('sit', this);
      }
      return;
    }
    if (this.state === 'seated') {
      if (this.settle > 0) this.settle = Math.max(0, this.settle - dt);
      if (this.hop > 0) this.hop = Math.max(0, this.hop - dt);
    }
  }
  get visible() { return this.state === 'walking' || this.state === 'seated'; }
  draw(g, t, hovered, selected) {
    if (!this.visible) return;
    const blink = ((t + this.blinkOffset) % 3.4) < 0.13;
    const talking = t < this.talkUntil;
    const talk = talking && Math.floor(t * 9) % 2 === 0;
    const glow = selected ? '#ffe28a' : hovered ? '#f6efe0' : '';
    if (this.state === 'walking') {
      const f = Math.floor(this.walkT / 0.13) % 4;
      let body;
      if (this.dir === 'front') body = ['frontWalkA', 'frontStand', 'frontWalkB', 'frontStand'][f];
      else body = ['sideWalk', 'sideStand', 'sideWalk', 'sideStand'][f];
      const bob = f % 2 === 1 ? -1 : 0;
      const s = getSprite(this.id, body, this.dir, { blink });
      g.drawImage(s, Math.round(this.x) - s.fx, Math.round(this.y) - s.fy + bob);
      return;
    }
    const st = this.seat;
    const hd = typeof hasHD === 'function' && hasHD(this.id);
    // HD thinkers raise a hand while they speak and breathe while they listen.
    const gesture = hd && talking;
    const breath = hd && !talking && Math.floor((t + this.blinkOffset) * 0.75) % 2 === 1;
    // Mystery Guest: `shadow` 1 = a dark silhouette, 0 = fully seen. In between, the shadow lifts in steps.
    const sh = this.shadow || 0;
    let s = getSprite(this.id, st.body, st.facing, { blink, talk, glow, gesture, breath });
    const dark = sh > 0 ? getSprite(this.id, st.body, st.facing, { glow, gesture, breath, shadow: true }) : null;
    if (sh >= 1) s = dark;
    const x = st.ax - s.fx;
    this.restTop = st.ay - s.fy + (glow ? 1 : 0);
    let y = st.ay - s.fy - Math.round((this.settle / 0.24) * 3);
    if (talking && Math.floor(t * 9) % 4 === 1) y -= 1;
    if (this.hop > 0) y -= Math.round(Math.sin((1 - this.hop / 0.35) * Math.PI) * 3);
    g.drawImage(s, x, y);
    if (dark && sh < 1) {
      g.globalAlpha = Math.ceil(sh * 4) / 4;
      g.drawImage(dark, st.ax - dark.fx, y + (s.fy - dark.fy));
      g.globalAlpha = 1;
    }
    this.box = { x, y, w: s.width, h: st.ay - y };
  }
  hit(px, py) {
    if (this.state !== 'seated' || !this.box) return false;
    const b = this.box;
    return px >= b.x - 1 && px <= b.x + b.w + 1 && py >= b.y - 2 && py <= b.y + b.h;
  }
}

// ---------- the scene controller ----------
const Scene = {
  canvas: null, g: null, bg: null,
  view: { VW: W, VH: H, OX: 0, OY: 0, s: 1, left: 0, top: 0 },
  actors: [],
  t: 0,
  door: 0, doorWas: 0,
  light: 0,        // 0 = dim (home), 1 = candles lit
  lightTarget: 0,
  spot: 1,         // home screen: the table candle burns alone and lights a pool around the table
  spotTarget: 1,
  spotMask: null,
  homeSeat: null,  // home screen: the empty chair whose place card is hovered
  seatGlow: 0,
  hovered: null,
  selected: null,
  particles: [],
  onAllSeated: null,
  stars: [],
  sound: () => {},   // replaced by game.js to play sound effects

  init(canvas) {
    this.canvas = canvas;
    this.g = canvas.getContext('2d');
    const r = rng(42);
    for (let i = 0; i < 16; i++) {
      const x = 113 + ((r() * 30) | 0), y = 11 + ((r() * 22) | 0);
      if (x >= 126 && x <= 129) continue;
      if (y >= 27 && y <= 30) continue;
      if (Math.hypot(x - 135, y - 18) < 6) continue;
      this.stars.push({ x, y, p: r() * 6 });
    }
    let last = performance.now();
    const loop = (now) => {
      // Fixed small steps keep walking smooth even if a frame arrives late.
      let dt = Math.min(0.5, (now - last) / 1000);
      last = now;
      while (dt > 0) { const step = Math.min(dt, 1 / 60); this.update(step); dt -= step; }
      this.draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  },

  // Size the canvas to cover the stage at whole-number scale `s`, keeping the 256x144 core centred.
  // `lift` pushes the room further down (phones use it on the home screen to centre the scene).
  resize(stageW, stageH, s, tall, lift = 0) {
    const VW = Math.ceil(stageW / s);
    const VH = Math.max(H, Math.ceil(stageH / s));
    const OX = Math.floor((VW - W) / 2);
    const OY = Math.min(VH - H, (tall ? Math.min(Math.floor((VH - H) / 2), 18) : Math.floor((VH - H) / 2)) + Math.round(lift));
    this.canvas.width = VW; this.canvas.height = VH;
    this.canvas.style.width = `${VW * s}px`;
    this.canvas.style.height = `${VH * s}px`;
    const left = Math.round((stageW - VW * s) / 2);
    const top = Math.round((stageH - VH * s) / 2);
    this.canvas.style.left = `${left}px`;
    this.canvas.style.top = `${top}px`;
    this.view = { VW, VH, OX, OY, s, left, top };
    this.g = this.canvas.getContext('2d');
    this.g.imageSmoothingEnabled = false;
    this.bg = buildBackground(VW, VH, OX, OY);
    this.spotMask = buildSpotMask(VW, VH, OX, OY);
  },

  // Switch rooms and redraw the static background at the current size.
  setRoom(id) {
    useRoom(id);
    const v = this.view;
    if (this.canvas && this.bg) this.bg = buildBackground(v.VW, v.VH, v.OX, v.OY);
  },

  // A still picture of a room at the core size, for the room picker.
  preview(id) {
    const was = Object.keys(ROOMS).find((k) => ROOMS[k] === ROOM);
    useRoom(id);
    const c = buildBackground(W, H, 0, 0);
    const g = c.getContext('2d');
    roomPart('door')(g, 0);
    drawBackChair(g);
    drawTable(g, 0, true);
    drawSideChair(g, 59, 'right'); drawSideChair(g, 196, 'left');
    drawPlayerChair(g);
    const lamp = roomPart('lamp');
    lamp(g, 98, 22, 0, 1); lamp(g, 158, 22, 0, 2); drawFlame(g, 35, 105, 0, 5);
    g.fillStyle = 'rgba(8,5,18,0.12)'; g.fillRect(0, 0, W, H);
    useRoom(was);
    return c;
  },

  toScreen(x, y) {
    const v = this.view;
    return { x: v.left + (x + v.OX) * v.s, y: v.top + (y + v.OY) * v.s };
  },

  setPanel(panel) {
    this.actors = panel.map((p) => new Actor(p.id, p.seat));
  },

  walkIn(onDone) {
    this.onAllSeated = onDone;
    this.actors.forEach((a) => a.enter(ENTRY_DELAY[a.seatName]));
  },

  skipWalkIn() {
    if (!this.isWalking()) return;
    this.actors.forEach((a) => { a.state = 'seated'; a.settle = 0; });
  },

  isWalking() { return this.actors.some((a) => a.state === 'waiting' || a.state === 'walking'); },

  actor(id) { return this.actors.find((a) => a.id === id); },

  dust(x, y) {
    for (let i = 0; i < 7; i++) {
      this.particles.push({ x: x + (Math.random() * 12 - 6), y: y + Math.random() * 2, vx: Math.random() * 18 - 9, vy: -Math.random() * 10, life: 0.5 + Math.random() * 0.3 });
    }
  },

  update(dt) {
    this.t += dt;
    const doorTarget = this.isWalking() ? 1 : 0;
    if (doorTarget !== this.doorWas) { this.doorWas = doorTarget; this.sound(doorTarget ? 'doorOpen' : 'doorClose'); }
    const ds = dt * 2.6;
    this.door += Math.max(-ds, Math.min(ds, doorTarget - this.door));
    const ls = dt * 1.1;
    this.light += Math.max(-ls, Math.min(ls, this.lightTarget - this.light));
    this.spot += Math.max(-ls, Math.min(ls, this.spotTarget - this.spot));
    this.seatGlow += Math.max(-dt * 6, Math.min(dt * 6, (this.homeSeat ? 1 : 0) - this.seatGlow));
    if (this.homeSeat) this.lastSeat = this.homeSeat;
    this.actors.forEach((a) => a.update(dt));
    if (typeof Butler !== 'undefined') Butler.update(dt);
    this.particles = this.particles.filter((p) => (p.life -= dt) > 0);
    this.particles.forEach((p) => { p.x += p.vx * dt; p.y += p.vy * dt; });
    if (this.onAllSeated && this.actors.length && this.actors.every((a) => a.state === 'seated')) {
      const cb = this.onAllSeated; this.onAllSeated = null;
      setTimeout(cb, 350);
    }
  },

  draw() {
    if (!this.bg) return;
    const g = this.g, t = this.t, v = this.view;
    const lit = this.light > 0.15;
    g.setTransform(1, 0, 0, 1, v.OX, v.OY);
    g.drawImage(this.bg, -v.OX, -v.OY);

    // twinkling stars
    const starOk = roomPart('starOk');
    this.stars.forEach((s) => { if (starOk(s) && Math.floor(t * 1.5 + s.p) % 5 !== 0) rect(g, s.x, s.y, 1, 1, PX.star); });

    roomPart('door')(g, this.door);
    if (lit) {
      const lamp = roomPart('lamp');
      lamp(g, 98, 22, t, 1); lamp(g, 158, 22, t, 2); drawFlame(g, 35, 105, t, 5);
      if (v.OX > 40) { lamp(g, -44, 22, t, 3); lamp(g, 296, 22, t, 4); }
    }

    // the butler waits in the back-right corner on the home screen (butler.js)
    if (typeof Butler !== 'undefined') Butler.draw(g, t, 'base');

    const walkers = this.actors.filter((a) => a.state === 'walking');
    walkers.filter((a) => a.y < 72).sort((a, b) => a.y - b.y).forEach((a) => a.draw(g, t));

    drawBackChair(g);
    const back = this.actors.find((a) => a.seatName === 'back' && a.state === 'seated');
    if (back) back.draw(g, t, this.hovered === back.id, this.selected === back.id);

    drawTable(g, t, lit || this.spot > 0.15);
    if (back && !(typeof hasHD === 'function' && hasHD(back.id))) {
      // hands resting on the table
      const c = LOOKS[back.id].colors;
      rect(g, 118, 70, 6, 4, INK); rect(g, 119, 70, 3, 3, c.R); rect(g, 121, 71, 3, 2, c.S);
      rect(g, 132, 70, 6, 4, INK); rect(g, 134, 70, 3, 3, c.R); rect(g, 132, 71, 3, 2, c.S);
    }

    // side seats and anyone walking in front of the table, back to front
    const front = [];
    ['left', 'right'].forEach((seat) => {
      const a = this.actors.find((x) => x.seatName === seat && x.state === 'seated');
      front.push({ y: 96, draw: () => {
        drawSideChair(g, seat === 'left' ? 59 : 196, seat === 'left' ? 'right' : 'left');
        if (a) a.draw(g, t, this.hovered === a.id, this.selected === a.id);
      } });
    });
    walkers.filter((a) => a.y >= 72).forEach((a) => front.push({ y: a.y + 0.5, draw: () => a.draw(g, t) }));
    front.sort((a, b) => a.y - b.y).forEach((d) => d.draw());

    drawPlayerChair(g);

    // particles
    this.particles.forEach((p) => rect(g, p.x, p.y, 1, 1, `rgba(220,200,170,${Math.min(1, p.life * 2)})`));

    // lighting: dim the whole room, then add warm candle glow
    const dim = 0.62 - this.light * 0.5;
    const spot = Math.max(0, this.spot - this.light);
    g.fillStyle = `rgba(8,5,18,${(dim * (1 - spot)).toFixed(3)})`;
    g.fillRect(-v.OX, -v.OY, v.VW, v.VH);
    if (spot > 0.01 && this.spotMask) {
      g.globalAlpha = spot;
      g.drawImage(this.spotMask, -v.OX, -v.OY);
      g.globalAlpha = 1;
      // the lone table candle and, on hover, a warm pool on a guest's empty chair
      const flick = Math.floor(t * 7) % 3;
      g.save();
      g.globalCompositeOperation = 'lighter';
      [[44, 18], [30, 12], [18, 8], [9, 5]].forEach(([rx, ry], i) => ellipse(g, 128, 80, rx + (flick === i % 3 ? 1 : 0), ry, `rgba(255,150,60,${(0.05 * spot).toFixed(3)})`));
      if (this.seatGlow > 0.01 && this.lastSeat) {
        const st = SEATS[this.lastSeat];
        const cy = this.lastSeat === 'back' ? 52 : 78;
        [[34, 30], [27, 24], [21, 19]].forEach(([rx, ry]) => ellipse(g, st.ax, cy, rx, ry, `rgba(255,190,110,${(0.06 * this.seatGlow * spot).toFixed(3)})`));
      }
      for (let i = 0; i < 14; i++) {
        const h1 = hash(i, 5), h2 = hash(i, 6), h3 = hash(i, 7);
        const x = 88 + h1 * 80 + Math.sin(t * 0.4 + i) * 4;
        const y = 40 + mod(h2 * 56 - t * (1.2 + h3 * 2), 56);
        const tw = 0.35 + 0.35 * Math.sin(t * 2 + i * 1.7);
        g.fillStyle = `rgba(255,214,150,${(tw * spot * 0.45).toFixed(3)})`;
        g.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
      g.restore();
    }
    if (this.light > 0) {
      const flick = Math.floor(t * 9) % 3;
      g.save();
      g.globalCompositeOperation = 'lighter';
      const a = 0.045 * this.light;
      [[64, 30], [50, 23], [36, 16], [22, 10]].forEach(([rx, ry], i) => ellipse(g, 128, 82, rx + (flick === i % 3 ? 1 : 0), ry, `rgba(255,150,60,${a})`));
      [[16, 12], [9, 7]].forEach(([rx, ry]) => { ellipse(g, 98, 20, rx, ry, `rgba(255,150,60,${a})`); ellipse(g, 158, 20, rx, ry, `rgba(255,150,60,${a})`); ellipse(g, 35, 104, rx, ry, `rgba(255,150,60,${a})`); });
      // cool moonlight around the window
      ellipse(g, 132, 20, 22, 18, `rgba(${ROOM.windowGlow || '70,100,190'},${(0.05 * this.light).toFixed(3)})`);
      // dust drifting through the candlelight
      for (let i = 0; i < 22; i++) {
        const h1 = hash(i, 1), h2 = hash(i, 2), h3 = hash(i, 3);
        const x = 64 + h1 * 128 + Math.sin(t * 0.4 + i) * 5;
        const y = 24 + mod(h2 * 70 - t * (1.5 + h3 * 2.5), 70);
        const tw = 0.35 + 0.35 * Math.sin(t * 2 + i * 1.7);
        g.fillStyle = `rgba(255,214,150,${(tw * this.light * 0.5).toFixed(3)})`;
        g.fillRect(Math.round(x), Math.round(y), 1, 1);
      }
      g.restore();
    }
    if (typeof Butler !== 'undefined') Butler.draw(g, t, 'light');
    // vignette toward the screen edges
    const L = -v.OX, T = -v.OY;
    for (let i = 0; i < 4; i++) {
      g.fillStyle = `rgba(8,5,18,${0.12 + i * 0.06})`;
      const e = 10 - i * 3;
      g.fillRect(L, T, e, v.VH); g.fillRect(L + v.VW - e, T, e, v.VH);
      g.fillRect(L, T + v.VH - Math.ceil(e / 2), v.VW, Math.ceil(e / 2));
    }
  },

  toLogical(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const v = this.view;
    return { x: ((clientX - r.left) / r.width) * v.VW - v.OX, y: ((clientY - r.top) / r.height) * v.VH - v.OY };
  },

  hitActor(clientX, clientY) {
    const p = this.toLogical(clientX, clientY);
    return this.actors.find((a) => a.hit(p.x, p.y)) || null;
  },
};
