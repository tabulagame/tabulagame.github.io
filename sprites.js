'use strict';

/*
  Pixel sprites for TABULA.
  Every character is drawn from text grids: one letter = one pixel.
  Sprites are 16 px wide and 35 px tall standing. Heads are 14 px wide.
  Bodies are shared and recoloured per thinker; each thinker has their own head (front + side),
  and robed thinkers get robe legs instead of trousers.

  Letters
    .  transparent   o  outline        S  skin         s  skin shade    G  skin highlight
    E  pupil         w  eye white      M  mouth        H  hair          h  brows / hair shade
    j  hair light    B  beard          c  beard shade  C  cap           k  cap highlight
    R  coat / robe   r  robe shade     q  robe light   T  collar/lapel  W  shirt / inner robe
    K  cravat/band   X  sash / belt    Y  hem line     L  legs          F  shoes
*/

const INK = '#1a1420';

const LOOKS = {
  // Thomas Hobbes, after John Michael Wright's portrait: long white hair parted in the middle,
  // thin white moustache and a tuft under the lip, black coat with a broad white falling-band collar.
  hobbes: {
    robe: false,
    colors: {
      S: '#e2b08c', s: '#c08a6a', G: '#efc8a4', E: '#2a1e1c', w: '#efe7d8', M: '#8a4a3e',
      H: '#d9d4c7', h: '#a39c8e', j: '#f2eee5', B: '#efebe2', c: '#bdb6a8',
      R: '#27252f', r: '#1a1922', q: '#3b3848', T: '#f2efe6', W: '#e6e1d4', K: '#cfc9bb', X: '#27252f',
      Y: INK, L: '#27252f', F: '#2b1d16', o: INK,
    },
    front: [
      '....oooooo....',
      '...oHHjHHHo...',
      '..oHHjHHHHHo..',
      '.oHHjSSSSSHHo.',
      '.oHjSSGSSSSHo.',
      '.oHShhSShhSHo.',
      '.oHSwESSEwSHo.',
      '.oHSSSSsSSSHo.',
      '.oHSSSSssSsHo.',
      '.oHHSBBBBSHHo.',
      '.oHHBSMMSBHHo.',
      '.oHHHsSBSsHHo.',
      '.oHHHoBBoHHHo.',
      '.oHHo....oHHo.',
      '.ohHo....oHho.',
      '..oo......oo..',
    ],
    side: [
      '.....ooooo....',
      '...ooHHHHHo...',
      '..oHHjHHHHHo..',
      '.oHHjHHHHSSSo.',
      '.oHHHHHHSGSSo.',
      '.oHHHHHSShhSo.',
      '.oHHHHHSSSwEo.',
      '.oHHhHHSSSSSSo',
      '.oHHHHHsSSSSo.',
      '.oHHHHHsSBBBo.',
      '.oHHHHHHsSMBo.',
      '.oHHHHHHosSBo.',
      '.oHHHHHo..oBo.',
      '.ohHHHHo......',
      '..ohHHo.......',
      '...oo.........',
    ],
  },

  // John Stuart Mill, after the 1860s photographs and G. F. Watts' portrait: bald domed head,
  // greying brown hair at the sides, clean-shaven, thin face; black frock coat, white collar, black cravat.
  mill: {
    robe: false,
    colors: {
      S: '#ebbd98', s: '#c9967a', G: '#f8dcc0', E: '#2a1e1c', w: '#f3ece0', M: '#9a5a4a',
      H: '#6e5848', h: '#40312a', j: '#8c7464', B: '#6e5848', c: '#40312a',
      R: '#1f2537', r: '#151a27', q: '#2f3752', T: '#2b3249', W: '#f2efe6', K: '#141218', X: '#1f2537',
      Y: INK, L: '#2a2a34', F: '#141018', o: INK,
    },
    front: [
      '....oooooo....',
      '...oSSGGSSo...',
      '..oSSGSSSSSo..',
      '.oSSSSSSSSSSo.',
      '.oHSSSSSSSSHo.',
      '.oHShhSShhSHo.',
      '.oHSwESSEwSHo.',
      'oSHSSSSsSSSHSo',
      'osHsSSSssSSHso',
      '.oHsSSSSSSsHo.',
      '.ohSsSMMSsSho.',
      '..osSSSSSSso..',
      '...osSSSSso...',
    ],
    side: [
      '.....ooooo....',
      '...ooSSGSSo...',
      '..oSSSGSSSSo..',
      '.oSSSSSSSSSSo.',
      '.oHHSSSSSSSSo.',
      '.oHHHSSSShhSo.',
      '.oHHHSSSSSwEo.',
      '.oHsSsSSSSSSSo',
      '.oHsSsSSSSSsso',
      '.oHHsSSSSSSSo.',
      '.ohHSSSSSSMSo.',
      '..oHsSSSSSSo..',
      '...osSSSSSo...',
    ],
  },

  // Confucius, after the Tang-era portrait tradition: black scholar's cap over a topknot,
  // heavy brows, long grey beard, robe with a crossed cream collar and a sash.
  confucius: {
    robe: true,
    colors: {
      S: '#dfab7e', s: '#bb865e', G: '#eec59c', E: '#241a18', w: '#efe6d2', M: '#7a3e34',
      H: '#2a2326', h: '#8f887f', j: '#3a3236', B: '#bdb7ae', c: '#8f887f', C: '#1e1a1d', k: '#3d3539',
      R: '#6e2f2a', r: '#52221e', q: '#874039', T: '#e3d6b4', W: '#d2c29a', K: '#e3d6b4', X: '#c99a4a',
      Y: '#52221e', L: '#6e2f2a', F: '#1e1a1d', o: INK,
    },
    front: [
      '......oo......',
      '.....oCCo.....',
      '....oCkCCo....',
      '..ooCCCCCCoo..',
      '.oCkCCCCCCCCo.',
      '.oHSSSGSSSSHo.',
      '.oShhhSShhhSo.',
      '.oSwESSSSEwSo.',
      'oSsSSSssSSSsSo',
      '.oSBBBBBBBBSo.',
      '.oBBcBMMBcBBo.',
      '.oBBBcBBcBBBo.',
      '..oBBcBBcBBo..',
      '..oBBBcBBBBo..',
      '...oBBcBBBo...',
      '...oBBBcBBo...',
      '....oBBBBo....',
      '.....oBBo.....',
      '......oo......',
    ],
    side: [
      '.....oo.......',
      '....oCCo......',
      '...oCkCCo.....',
      '..oCCCCCCoo...',
      '.oCkCCCCCCCCo.',
      '.oHHHHSSGSSSo.',
      '.oHHHSSSShhSo.',
      '.oHHsSSSSSwEo.',
      '.oHsSsSSSSSSSo',
      '.oHHsSSSBBBBo.',
      '.oHHHsSBBBMBo.',
      '..oHHsBBBcBBo.',
      '...oHBBcBBBBo.',
      '....oBBBcBBBo.',
      '.....oBBBcBo..',
      '......oBBBBo..',
      '.......oBBo...',
      '........oo....',
    ],
  },
};

// ---- Shared bodies (16 wide) ----
const FRONT_BODY = [
  '.....oTTTTo.....',
  '...ooTTWWTToo...',
  '..oRTTWKKWTTRo..',
  '.oqRTTWWWWTTRro.',
  '.oqRRTWWWWTRRro.',
  '.oqRoRTWWTRoRro.',
  '.oqRoRRTTRRoRro.',
  '.oqRoRRXXRRoRro.',
  '.oqRoXXXXXXoRro.',
  '.oqRoRRRRRRoRro.',
  '.oSSoRRRRRRoSSo.',
  '.osSoRRrRRRosSo.',
  '..oooRRrRRRooo..',
  '...oRRRrRRRRo...',
  '...oRRRrRRRRo...',
  '...oqRRrRRRro...',
  '...oYYYYYYYYo...',
];
const mirrorRow = (r) => r.split('').reverse().join('');

const LEGS = {
  stand: ['....oLLooLLo....', '....oLLooLLo....', '....oLLooLLo....', '...oFFFooFFFo...', '...oooo..oooo...'],
  walkA: ['....oLLooLLo....', '....oLLooFFFo...', '...oFFFo.oooo...', '...oooo.........', '................'],
};
LEGS.walkB = LEGS.walkA.map(mirrorRow);

const ROBE_LEGS = {
  stand: ['...oqRRrRRRRo...', '...oqRRrRRRRo...', '..oqRRRrRRRRro..', '..ooFFooooFFoo..', '................'],
  walkA: ['...oqRRrRRRRo...', '..oqRRRrRRRRo...', '..oqRRRrRRRRro..', '..oFFFoooooFFo..', '..oooo..........'],
};
ROBE_LEGS.walkB = ROBE_LEGS.walkA.map(mirrorRow);

const SIDE_BODY = [
  '......oTTo......',
  '.....oRTWTo.....',
  '....oRRTWKTo....',
  '....oRRRTWTRo...',
  '....oRrrRTWRo...',
  '....oRrqrRTRo...',
  '....oRrqrRRRo...',
  '....oRrqrXXXo...',
  '....oXrqrXXXo...',
  '....oRrqrRRRo...',
  '....oRoSSoRRo...',
  '....oRosSoRRo...',
  '....oRRooRRRo...',
  '....oRRRrRRRo...',
  '....oRRRrRRRo...',
  '....oqRRrRRro...',
  '....oYYYYYYYo...',
];
const SIDE_LEGS = {
  stand: ['.....oLLLLo.....', '.....oLLLLo.....', '.....oLLLLo.....', '.....oLLFFFFo...', '.....ooooooo....'],
  walk: ['....oLLooLLo....', '...oLLo..oLLo...', '..oLLo....oLLo..', '..oFFFo...oFFFo.', '..oooo....ooooo.'],
};
const ROBE_SIDE_LEGS = {
  stand: ['....oqRRrRRRo...', '....oqRRrRRRo...', '....oqRRrRRRRo..', '....ooFFooFFFFo.', '................'],
  walk: ['....oqRRrRRRo...', '...oqRRRrRRRRo..', '..oqRRRRrRRRRRo.', '..oFFoooooooFFFo', '................'],
};

const SIT_SIDE = SIDE_BODY.slice(0, 10).concat([
  '....oRRRRRSSo...',
  '....oRRRRRRRRRo.',
  '....oRRRRRLLLLo.',
  '.....oooooooLLo.',
  '...........oLLo.',
  '...........oLLo.',
  '...........oLFFo',
  '...........ooooo',
]);

// Seated behind the table: arms run down to the tabletop instead of hanging at the sides.
const SIT_FRONT = FRONT_BODY.slice(0, 16).map((r, i) => {
  if (i === 10) return '.oqRoRRRRRRoRro.';
  if (i === 11) return '.oqRoRRrRRRoRro.';
  return r;
});

function bodyRows(look, body) {
  const legs = look.robe ? ROBE_LEGS : LEGS;
  const sideLegs = look.robe ? ROBE_SIDE_LEGS : SIDE_LEGS;
  switch (body) {
    case 'frontStand': return FRONT_BODY.concat(legs.stand);
    case 'frontWalkA': return FRONT_BODY.concat(legs.walkA);
    case 'frontWalkB': return FRONT_BODY.concat(legs.walkB);
    case 'sideStand': return SIDE_BODY.concat(sideLegs.stand);
    case 'sideWalk': return SIDE_BODY.concat(sideLegs.walk);
    case 'sitFront': return SIT_FRONT;
    case 'sitSide': return SIT_SIDE;
  }
  return FRONT_BODY;
}

const HEAD_ANCHOR = 13; // head rows above the body's first row
const SPRITE_W = 16;

// Catch typos in the grids early.
(function validate() {
  const check = (name, rows, w) => rows.forEach((r, i) => { if (r.length !== w) console.warn(`[sprites] ${name} row ${i} is ${r.length} wide, expected ${w}`); });
  check('FRONT_BODY', FRONT_BODY, 16); check('SIDE_BODY', SIDE_BODY, 16); check('SIT_SIDE', SIT_SIDE, 16);
  [LEGS, ROBE_LEGS, SIDE_LEGS, ROBE_SIDE_LEGS].forEach((set, n) => Object.entries(set).forEach(([k, rows]) => check(`legs${n}.${k}`, rows, 16)));
  Object.entries(LOOKS).forEach(([k, l]) => { check(k + '.front', l.front, 14); check(k + '.side', l.side, 14); });
})();

function paintGrid(g, rows, ox, oy, colors) {
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      const c = colors[ch];
      if (!c) continue;
      g.fillStyle = c;
      g.fillRect(ox + x, oy + y, 1, 1);
    }
  }
}

const spriteCache = new Map();

/*
  getSprite(id, body, facing, opts)
    body:   frontStand | frontWalkA | frontWalkB | sideStand | sideWalk | sitFront | sitSide
    facing: 'front' | 'right' | 'left'
    opts:   { blink, talk, glow, gesture, breath, classic }
            gesture/breath only affect HD looks; classic forces the old sprites.js art (for lab.html).
*/
function getSprite(id, body, facing, opts = {}) {
  const key = [id, body, facing, opts.blink ? 1 : 0, opts.talk ? 1 : 0, opts.gesture ? 1 : 0, opts.breath ? 1 : 0, opts.classic ? 1 : 0, opts.glow || '', opts.shadow ? 1 : 0].join('|');
  if (spriteCache.has(key)) return spriteCache.get(key);

  let c;
  if (!opts.classic && typeof hasHD === 'function' && hasHD(id)) {
    c = buildHD(id, body, opts);
  } else {
    const look = LOOKS[id];
    const rows = bodyRows(look, body);
    const colors = Object.assign({}, look.colors);
    if (opts.blink) { colors.E = colors.s; colors.w = colors.s; }
    if (opts.talk) colors.M = INK;

    const side = facing !== 'front';
    const head = side ? look.side : look.front;
    const h = Math.max(HEAD_ANCHOR + rows.length, head.length);

    c = document.createElement('canvas');
    c.width = SPRITE_W; c.height = h;
    const g = c.getContext('2d');
    paintGrid(g, rows, 0, HEAD_ANCHOR, colors);
    paintGrid(g, head, 1, 0, colors);
    c.fx = SPRITE_W / 2; c.fy = h;
  }
  if (opts.shadow) c = silhouette(c);
  const fx = c.fx, fy = c.fy;

  if (facing === 'left') {
    const m = document.createElement('canvas');
    m.width = c.width; m.height = c.height;
    const mg = m.getContext('2d');
    mg.translate(c.width, 0); mg.scale(-1, 1);
    mg.drawImage(c, 0, 0);
    m.fx = c.width - fx; m.fy = fy;
    c = m;
  }

  if (opts.glow) {
    // 1px outline in the glow colour, for hover/selection.
    const o = document.createElement('canvas');
    o.width = c.width + 2; o.height = c.height + 2;
    const og = o.getContext('2d');
    const sil = document.createElement('canvas');
    sil.width = c.width; sil.height = c.height;
    const sg = sil.getContext('2d');
    sg.drawImage(c, 0, 0);
    sg.globalCompositeOperation = 'source-in';
    sg.fillStyle = opts.glow; sg.fillRect(0, 0, sil.width, sil.height);
    [[0, 1], [2, 1], [1, 0], [1, 2]].forEach(([dx, dy]) => og.drawImage(sil, dx, dy));
    og.drawImage(c, 1, 1);
    o.fx = c.fx + 1; o.fy = c.fy + 1;
    c = o;
  }

  spriteCache.set(key, c);
  return c;
}

// Mystery Guest: the figure as a dark shape, with a faint rim of moonlight from the window behind.
// Hats and other headwear are left off (buildHD skips headHat parts) so they don't give the guest away.
const SHADOW = { fill: [13, 9, 20], rim: [58, 62, 104] };
function silhouette(src) {
  const c = document.createElement('canvas');
  c.width = src.width; c.height = src.height;
  const g = c.getContext('2d');
  g.drawImage(src, 0, 0);
  const img = g.getImageData(0, 0, c.width, c.height), d = img.data, w = c.width, h = c.height;
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d[(y * w + x) * 4 + 3] > 0;
  const rim = [];
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!on(x, y)) continue;
      // light catches the top and outer edges of the head and shoulders
      rim.push(!on(x, y - 1) || ((!on(x - 1, y) || !on(x + 1, y)) && y < h * 0.45));
    }
  }
  let k = 0;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const col = rim[k++] ? SHADOW.rim : SHADOW.fill;
    d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  c.fx = src.fx; c.fy = src.fy;
  return c;
}

// Head-and-shoulders portrait for the UI (on a coloured tile), returned as a data URL.
const portraitCache = new Map();
function portraitURL(id, bg) {
  const k = id + bg;
  if (portraitCache.has(k)) return portraitCache.get(k);
  const s = getSprite(id, 'sitFront', 'front');
  const n = s.width + 4 > 20 ? s.width : 20; // HD sprites get a bigger tile
  const c = document.createElement('canvas');
  c.width = n; c.height = n;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, n, n);
  g.fillStyle = 'rgba(0,0,0,0.18)'; g.fillRect(0, n - 5, n, 5);
  // A tall hat (Lincoln's stovepipe) would push the face down, so the crown is cropped instead.
  const lift = (typeof HD !== 'undefined' && HD[id] && HD[id].hatLift) || 0;
  g.drawImage(s, Math.round((n - s.width) / 2), 2 - lift);
  const url = c.toDataURL();
  portraitCache.set(k, url);
  return url;
}

// Full-body standing figure on a little stage, for the profile screen. Redrawn each frame.
function drawShowcase(g, id, t, talking) {
  const W2 = g.canvas.width, H2 = g.canvas.height;
  const col = THINKERS[id].color;
  g.clearRect(0, 0, W2, H2);
  g.fillStyle = '#2e2540'; g.fillRect(0, 0, W2, H2);
  for (let y = 4; y < H2 - 12; y += 6) { g.fillStyle = '#261f36'; g.fillRect(0, y, W2, 1); }
  g.fillStyle = '#3a2618'; g.fillRect(0, H2 - 12, W2, 12);
  g.fillStyle = '#53361f'; g.fillRect(0, H2 - 12, W2, 1);
  // coloured spotlight disc
  const cx = W2 / 2, cy = H2 - 6;
  g.fillStyle = col;
  for (let dy = -3; dy <= 3; dy++) { const hw = Math.round(13 * Math.sqrt(1 - (dy * dy) / 9)); g.fillRect(cx - hw, cy + dy, hw * 2, 1); }
  g.fillStyle = 'rgba(0,0,0,0.35)';
  for (let dy = -2; dy <= 2; dy++) { const hw = Math.round(9 * Math.sqrt(1 - (dy * dy) / 4)); g.fillRect(cx - hw, cy + dy - 1, hw * 2, 1); }
  const blink = (t % 3.2) < 0.14;
  const talk = talking && Math.floor(t * 8) % 2 === 0;
  const breath = Math.floor(t * 1.2) % 2 === 1;
  const s = getSprite(id, 'frontStand', 'front', { blink, talk, breath });
  g.drawImage(s, Math.round(cx - s.fx), cy + 1 - s.fy + (breath && !(typeof hasHD === 'function' && hasHD(id)) ? 1 : 0));
}
