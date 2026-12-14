'use strict';

/*
  The butler. On the home screen he waits in the back-right corner of the room, holding a candle.
  Click him and he shares the fun fact of the day in a speech bubble (a new fact every day).
  When the player takes their seat he snuffs his candle and walks off into the dark.

  scene.js calls Butler.update/draw if this file is loaded; game.js wires up the click and calls
  Butler.leave() from begin().
*/

// ---------- the look: an HD sprite on the shared coat body ----------
HD.butler = resolveHD({
  base: '_coat',
  colors: {
    o: '#1a1420', S: '#e8b894', G: '#f6d6b8', s: '#c48e70', d: '#a06a50', p: '#dc9c84',
    E: '#2a1e1c', w: '#f3ece0', M: '#8a4a3e', m: '#e8b894',
    // silver fringe and a proper moustache
    H: '#b4b0bc', h: '#77737f', j: '#d8d4de', B: '#cfcbd4', b: '#8e8a96',
    // black tailcoat, satin lapels, white shirt, black bow tie
    R: '#24202c', q: '#37323f', r: '#17141d', v: '#0d0b11', T: '#3b3546', t: '#2a2533',
    W: '#f4f1ea', K: '#121016', U: '#57506a', L: '#24222c', N: '#17151d', F: '#0e0c12', f: '#3c3846',
    // white gloves
    Y: '#f4f1ea', y: '#c9c3b8',
  },
  talk: { M: '#3a1a18', m: '#5a2a26' },
  blink: { E: '#c48e70', w: '#c48e70' },
  parts: {
    headFront: { rows: [
      '.....|..ooo|ooo..|.....',
      '.....|ooSGG|SSSoo|.....',
      '....o|SSGGS|SSSSS|o....',
      '...oS|SGGSS|SSSSS|so...',
      '..oSS|GGSSS|SSSSS|sso..',
      '..ojS|GSSSS|SSSSS|sjo..',
      '.ojHH|SSSSS|SSSSS|HHho.',
      '.ojHS|hhhSS|SShhh|sHho.',
      'osHHS|wESSS|SSSEw|sHHso',
      'osHHS|ssSSS|sSSss|sHHso',
      'osHhS|SSSSS|sSSSS|shHso',
      '.ohSs|SbBBB|BBBBb|sSho.',
      '..oSs|SSbMM|MMbSS|sSo..',
      '...os|SSSmm|mmSSs|so...',
      '....o|sSSSS|SSSSs|o....',
      '.....|ooooo|ooooo|.....',
    ] },
    headSide: { rows: [
      '.....|..ooo|ooo..|.....',
      '.....|ooSSG|GGSoo|.....',
      '....o|SSSSS|GGGSS|o....',
      '...oj|SSSSS|SGGSS|So...',
      '..ojH|SSSSS|SSSSS|SSo..',
      '..ojH|SSSSS|SSSSS|SSo..',
      '.ojHH|SSSSS|SSSSS|hhSo.',
      '.ojHH|HsdsS|SSSSS|wESo.',
      '.ohHH|HsddS|SSSSS|ssSSo',
      '..ohH|hssSS|SSSSS|SSSSo',
      '..ohh|SSSSS|SSSSS|BBBbo',
      '...oS|SSSSS|SSSSS|MMo..',
      '...os|SSSSS|SSSSS|mSo..',
      '....o|sSSSS|SSSSS|So...',
      '.....|ossSS|SSSSs|o....',
      '.....|.oooo|ooooo|.....',
    ] },
    // wing collar and a bow tie
    collarFront: { off: [0, 15], rows: [
      '......|..oWWo|oWWo..|......',
      '......|.oKKKW|WKKKo.|......',
      '......|.oKKKK|KKKKo.|......',
      '......|..ooKW|WKoo..|......',
    ] },
    collarSide: { off: [0, 15], rows: [
      '......|....oW|Wo....|......',
      '......|.....o|KKo...|......',
    ] },
    // the coat front with a white shirt-front and white gloves
    coatFront: { rows: [
      '......|...oTT|TTo...|......',
      '......|.ooTWW|WWToo.|......',
      '....oo|qRTWWW|WWWTRr|oo....',
      '...oqq|RRTTWW|WWTTRR|rro...',
      '..oqqR|RRRTTW|WTTRRR|Rrro..',
      '..oqRR|oRRRTW|WTRRRo|RRro..',
      '..oqRR|oqRRTW|WTRRro|RRro..',
      '..oqRR|oqRRRT|TRRRro|RRro..',
      '..oqRR|oqRRRU|URRRro|RRro..',
      '..oqRR|oqRRRR|RRRRro|RRro..',
      '..oqRR|oqRRRU|URRRro|Rrro..',
      '..oWWW|oqRRRR|RRRRro|WWWo..',
      '..oYYY|oqRRRR|RRRrro|YYyo..',
      '..oYYy|oqRRRv|RRRrro|Yyyo..',
      '...ooo|oqRRrv|vRrrro|ooo...',
      '......|ovvvvv|vvvvvo|......',
    ] },
    sideCoat: { rows: [
      '......|....oT|To....|......',
      '......|..ooRT|WKo...|......',
      '......|.oqRRR|TWKo..|......',
      '......|oqRRRR|RTWo..|......',
      '.....o|qRRrrR|RRRo..|......',
      '.....o|qRrqqr|RRRo..|......',
      '.....o|qRrqqr|RRRo..|......',
      '.....o|qRrqqr|RRRo..|......',
      '.....o|qRrqqr|RRUo..|......',
      '.....o|qRrqqr|RRRo..|......',
      '....oq|qRrWWr|RRUo..|......',
      '...oqR|qRoYYo|RRRo..|......',
      '..oqRR|qRoyyo|RRRo..|......',
      '..oqRr|RRRooR|RRRo..|......',
      '...oqr|RRRRRR|RRro..|......',
      '....ov|vvvvvv|vvvo..|......',
    ] },
  },
});

// ---------- the facts: one a day, in order, then round again ----------
const BUTLER_FACTS = [
  "The word \"butler\" comes from the Old French bouteillier: the servant in charge of the wine bottles.",
  "Pythagoras is said to have forbidden his followers to eat beans.",
  "Diogenes the Cynic lived in a large clay storage jar in the marketplace of Athens.",
  "The story goes that when Alexander the Great asked Diogenes what he could do for him, Diogenes said: \"Stand out of my sunlight.\"",
  "Socrates never wrote a word of philosophy. Nearly all we know of him comes from his students Plato and Xenophon.",
  "One ancient writer says Plato's real name was Aristocles, and \"Plato\" was a nickname meaning \"broad\".",
  "Aristotle was tutor to the young Alexander the Great.",
  "Aristotle's followers were called Peripatetics, after the covered walkway (peripatos) at the Lyceum where they met.",
  "The Stoics are named after the Stoa Poikile, the Painted Porch in Athens where Zeno of Citium taught.",
  "Epicurus taught in a garden, and his school was known simply as \"the Garden\".",
  "Thomas Hobbes was born early, as the Spanish Armada neared England. He joked that his mother gave birth to twins: himself and fear.",
  "Jeremy Bentham's skeleton, dressed in his own clothes and topped with a wax head, sits in a glass case at University College London.",
  "John Stuart Mill began learning Ancient Greek at the age of three.",
  "\"I think, therefore I am\" first appeared in French: \"Je pense, donc je suis\", in Descartes' Discourse on Method (1637).",
  "Descartes liked to stay in bed until late morning. He died in Stockholm after Queen Christina had him teach her at 5 a.m. in winter.",
  "Immanuel Kant spent nearly his whole life in and around his home city of Königsberg.",
  "Kant's afternoon walks were said to be so regular that his neighbours could set their clocks by them.",
  "Ludwig Wittgenstein gave away a vast family fortune and spent six years as a village schoolteacher in rural Austria.",
  "As boys, Ludwig Wittgenstein and Adolf Hitler attended the same school in Linz, Austria, at the same time.",
  "Marcus Aurelius wrote his Meditations in Greek, as private notes to himself. He never meant them to be published.",
  "Seneca was tutor and adviser to the emperor Nero, who later ordered him to take his own life.",
  "\"Confucius\" is a Latin form of Kong Fuzi: \"Master Kong\".",
  "The name Laozi simply means \"Old Master\".",
  "The philosopher Zhuangzi dreamed he was a butterfly, and woke unsure whether he was a man who had dreamed of a butterfly, or a butterfly now dreaming he was a man.",
  "A famous Chinese tale says Mencius' mother moved house three times to find the right neighbourhood to raise him in.",
  "Sun Tzu's The Art of War has just 13 chapters.",
  "Machiavelli was jailed and tortured in 1513, the same year he wrote The Prince.",
  "Henry David Thoreau's cabin at Walden Pond cost him $28.12½ to build.",
  "Thoreau spent a night in jail for refusing to pay a poll tax. Someone, probably his aunt, paid it, and he was let out the next morning.",
  "Friedrich Nietzsche became a professor at the University of Basel at 24, before he had even finished his doctorate.",
  "Mary Wollstonecraft was the mother of Mary Shelley, who wrote Frankenstein.",
  "Jean-Jacques Rousseau was also a composer. His opera The Village Soothsayer was performed for King Louis XV.",
  "Adam Smith used the phrase \"invisible hand\" only once in The Wealth of Nations.",
  "David Hume was best known in his own day as a historian. His History of England was a bestseller.",
  "Spinoza earned part of his living grinding glass lenses.",
  "Blaise Pascal built one of the first mechanical calculators when he was still a teenager.",
  "Leibniz built a calculating machine, the Stepped Reckoner, that could multiply and divide.",
  "Søren Kierkegaard's surname means \"churchyard\" in Danish.",
  "Isaac Newton wrote more about religion and alchemy than about physics.",
  "Galileo's middle finger is on display at a museum in Florence.",
  "Benjamin Franklin invented the glass armonica, an instrument Mozart wrote music for.",
  "Thomas Jefferson and John Adams both died on July 4, 1826: fifty years to the day after the Declaration of Independence.",
  "Thomas Jefferson made his own Bible by cutting the miracles out of the Gospels with a razor.",
  "George Washington's false teeth were not wooden. They were made from ivory, metal, and human and animal teeth.",
  "Abraham Lincoln is the only U.S. president to hold a patent, for a device to lift boats over sandbars.",
  "Abraham Lincoln is in the National Wrestling Hall of Fame.",
  "Frederick Douglass is thought to be the most photographed American of the 19th century.",
  "Martin Luther King Jr. was born Michael King. His father changed both their names after a trip to Germany in 1934.",
  "Gandhi was nominated for the Nobel Peace Prize five times, but never won it.",
  "Gandhi wrote to Leo Tolstoy, and named his commune in South Africa \"Tolstoy Farm\".",
  "Winston Churchill won the Nobel Prize, but for Literature, not Peace.",
  "Albert Einstein won his Nobel Prize for explaining the photoelectric effect, not for relativity.",
  "In 1952 Albert Einstein was offered the presidency of Israel. He turned it down.",
  "Marie Curie is the only person to win Nobel Prizes in two different sciences: physics and chemistry.",
  "Marie Curie's notebooks are still radioactive, and are kept in lead-lined boxes.",
  "Napoleon was not unusually short. At about 5 feet 7 inches (170 cm), he was average for a Frenchman of his time.",
  "Karl Marx spent years writing for the New York Daily Tribune as its London correspondent.",
  "Hannah Arendt coined the phrase \"the banality of evil\" while reporting on the Eichmann trial for The New Yorker.",
  "Emperor Ashoka carved his edicts on stone pillars across India. The lions from one of them are India's national emblem today.",
  "The word \"philosophy\" comes from the Greek for \"love of wisdom\".",
  "To the ancient Greeks an idiōtēs, the root of \"idiot\", was simply a private person who kept out of public life.",
  "Socrates was tried by a jury of about 500 Athenian citizens.",
  "The word \"boycott\" comes from Captain Charles Boycott, an Irish land agent whom his whole town refused to deal with in 1880.",
];

const Butler = (() => {
  const FOOT_Y = 63;                 // he stands on the floor just in front of the back wall
  const EPOCH = new Date(2026, 11, 9);
  const dayNum = (d) => Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 864e5);
  const factNo = () => ((dayNum(new Date()) % BUTLER_FACTS.length) + BUTLER_FACTS.length) % BUTLER_FACTS.length;
  const READ_KEY = 'tabula.butler';
  const store = { get: () => { try { return localStorage.getItem(READ_KEY); } catch (e) { return null; } },
    set: (v) => { try { localStorage.setItem(READ_KEY, v); } catch (e) { /* private mode */ } } };

  const B = {
    state: 'home',     // home -> leaving -> gone
    x: 216,
    hover: false,
    open: false,
    candle: 1,         // 1 = lit, falls to 0 when he snuffs it
    leaveT: 0,
    walkX: 0,
    read: store.get() === String(dayNum(new Date())),

    fact() { return BUTLER_FACTS[factNo()]; },
    markRead() { this.read = true; store.set(String(dayNum(new Date()))); },

    // Stay in the visible back-right corner: on phones the room's right edge is cropped.
    place() {
      const v = Scene.view;
      this.x = Math.min(216, v.VW - v.OX - 16);
    },

    leave() {
      if (this.state !== 'home') return;
      this.state = 'leaving';
      this.leaveT = 0;
      this.hover = false;
      // a puff of smoke as the candle goes out
      const fx = this.x - 8, fy = FOOT_Y - 22;
      for (let i = 0; i < 6; i++) Scene.particles.push({ x: fx + Math.random() * 2 - 1, y: fy - Math.random() * 2, vx: Math.random() * 6 - 3, vy: -6 - Math.random() * 8, life: 0.6 + Math.random() * 0.4 });
    },

    update(dt) {
      if (this.state === 'leaving') {
        this.leaveT += dt;
        this.candle = Math.max(0, this.candle - dt * 6);
        if (this.leaveT > 0.35) this.walkX += 30 * dt;
        if (this.leaveT > 2.2) this.state = 'gone';
      }
    },

    // How far into the dark he has gone: 0 = in his candlelight, 1 = vanished.
    dark() { return this.state === 'leaving' ? Math.min(1, Math.max(0, (this.leaveT - 0.35) / 1.6)) : 0; },

    sprite(t, glow) {
      const blink = (t % 4.1) < 0.13;
      if (this.state === 'leaving' && this.leaveT > 0.35) {
        const f = Math.floor((this.leaveT - 0.35) / 0.14) % 4;
        const body = f % 2 ? 'sideStand' : 'sideWalk';
        return { s: getSprite('butler', body, 'right', { blink }), body, facing: 'right', bob: f % 2 ? -1 : 0 };
      }
      const talk = this.open && typeof isTyping === 'function' && isTyping() && Math.floor(t * 9) % 2 === 0;
      const breath = Math.floor(t * 0.75) % 2 === 1;
      return { s: getSprite('butler', 'frontStand', 'front', { blink, talk, breath, glow }), body: 'frontStand', facing: 'front', bob: 0 };
    },

    // pass 'base': drawn with the room, before the lighting dims it.
    // pass 'light': drawn over the dimmed room, where his own candle lights him up.
    draw(g, t, pass) {
      if (this.state === 'gone') return;
      const glow = this.hover && this.state === 'home' ? '#f6efe0' : '';
      const { s, body, facing, bob } = this.sprite(t, glow);
      const x = Math.round(this.x + this.walkX) - s.fx, y = FOOT_Y - s.fy + bob;
      const d = this.dark();
      // walking off, he turns to a silhouette in steps, then fades out
      const fade = d < 0.6 ? 1 : 1 - Math.ceil(((d - 0.6) / 0.4) * 4) / 4;
      if (fade <= 0) return;
      const shadow = Math.ceil(Math.min(1, d * 2) * 4) / 4;
      if (pass === 'base') {
        ellipse(g, Math.round(this.x + this.walkX), FOOT_Y, 7, 1, 'rgba(0,0,0,0.35)');
        g.globalAlpha = fade;
        g.drawImage(s, x, y);
        if (shadow > 0) {
          g.globalAlpha = fade * shadow;
          g.drawImage(getSprite('butler', body, facing, { shadow: true }), x, y);
        }
        g.globalAlpha = 1;
        return;
      }
      // the candle's light on him and on the wall behind
      const lit = Math.ceil(this.candle * 4) / 4;
      const room = Scene.light; // once the room's candles are lit he no longer needs his own glow
      const k = lit * (1 - room);
      if (k > 0.01) {
        g.globalAlpha = 0.75 * k;
        g.drawImage(s, x, y);
        g.globalAlpha = 1;
      }
      if (this.state === 'home') {
        // a brass chamberstick in his gloved hand
        const hx = this.x - 9, hy = FOOT_Y - 12;
        rect(g, hx - 2, hy, 5, 1, PX.goldDark); rect(g, hx - 2, hy - 1, 5, 1, PX.gold);
        rect(g, hx - 1, hy - 6, 3, 5, PX.wax); rect(g, hx - 1, hy - 6, 1, 5, '#fff8e6');
      }
      if (lit > 0) {
        const hx = this.x - 9, hy = FOOT_Y - 18;
        const flick = Math.floor(t * 7) % 3;
        g.save();
        g.globalCompositeOperation = 'lighter';
        [[18, 20], [12, 14], [7, 8]].forEach(([rx, ry], i) => ellipse(g, hx, hy, rx + (flick === i ? 1 : 0), ry, `rgba(255,150,60,${(0.05 * lit).toFixed(3)})`));
        g.restore();
        if (this.candle > 0.5) drawFlame(g, hx, hy, t, 3);
      }
      // until today's fact has been heard, a little "..." bubble bobs over his head
      if (this.state === 'home' && !this.read && !this.open) {
        const bx = this.x + 5, by = FOOT_Y - 44 + (Math.floor(t * 1.6) % 2 ? -1 : 0);
        rect(g, bx - 1, by - 1, 11, 7, INK);
        rect(g, bx, by, 9, 5, PX.parchment);
        rect(g, bx, by + 4, 9, 1, PX.parchmentShade);
        rect(g, bx - 1, by + 6, 3, 1, INK); rect(g, bx, by + 5, 1, 1, PX.parchment);
        const dot = Math.floor(t * 2.5) % 4;
        [0, 1, 2].forEach((i) => rect(g, bx + 2 + i * 2, by + 2 - (dot === i ? 1 : 0), 1, 1, INK));
      }
    },

    // Screen box of the butler, for the click target and the bubble.
    box() {
      const a = Scene.toScreen(this.x - 9, FOOT_Y - 39);
      const b = Scene.toScreen(this.x + 9, FOOT_Y + 1);
      return { left: a.x, top: a.y, width: b.x - a.x, height: b.y - a.y };
    },
  };
  return B;
})();
