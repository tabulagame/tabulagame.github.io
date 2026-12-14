'use strict';

/*
  TABULA audio: everything is synthesised live with the Web Audio API. There are no sound files.

  Music: "Candlelight", an original loop in D minor at 72 bpm. Plucked lute-like arpeggios,
  a soft bass and a pad; the second half adds a bell melody. 16 bars, then it repeats.
  While the home screen is up the music is muffled, as if heard through the door.

  Sound effects: short synthesised blips, whooshes, footsteps, a creaking door and so on.
  Voices: the robotic "talking" blips that play while text types onto the screen.
*/

const Sound = {
  ctx: null,
  master: null, music: null, musicFilter: null, sfx: null, reverb: null, noise: null,
  musicOn: true,
  sfxOn: true,
  started: false,
  nextBar: 0, bar: 0, timer: null,

  load() {
    try {
      const p = JSON.parse(localStorage.getItem('tabula.audio') || '{}');
      if (p.music === false) this.musicOn = false;
      if (p.sfx === false) this.sfxOn = false;
    } catch (e) { /* ignore */ }
  },
  persist() { try { localStorage.setItem('tabula.audio', JSON.stringify({ music: this.musicOn, sfx: this.sfxOn })); } catch (e) { /* ignore */ } },

  // Browsers only allow audio after the player clicks or presses a key.
  unlock() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();

    this.master = ctx.createGain(); this.master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3;
    this.master.connect(comp); comp.connect(ctx.destination);

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(2.4);
    const rv = ctx.createGain(); rv.gain.value = 0.32;
    this.reverb.connect(rv); rv.connect(this.master);

    this.musicFilter = ctx.createBiquadFilter();
    this.musicFilter.type = 'lowpass'; this.musicFilter.frequency.value = 700;
    this.music = ctx.createGain(); this.music.gain.value = this.musicOn ? 0.45 : 0;
    this.musicFilter.connect(this.music); this.music.connect(this.master);

    this.sfx = ctx.createGain(); this.sfx.gain.value = this.sfxOn ? 0.55 : 0;
    this.sfx.connect(this.master);

    const len = ctx.sampleRate;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    this.startMusic();
  },

  impulse(secs) {
    const ctx = this.ctx, len = Math.floor(ctx.sampleRate * secs);
    const b = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    return b;
  },

  setMusic(on) {
    this.musicOn = on; this.persist();
    if (this.music) this.music.gain.setTargetAtTime(on ? 0.45 : 0, this.ctx.currentTime, 0.2);
  },
  setSfx(on) {
    this.sfxOn = on; this.persist();
    if (this.sfx) this.sfx.gain.setTargetAtTime(on ? 0.55 : 0, this.ctx.currentTime, 0.05);
  },
  // Open the muffling filter when the player enters the room.
  enterRoom() {
    if (!this.ctx) return;
    this.musicFilter.frequency.cancelScheduledValues(this.ctx.currentTime);
    this.musicFilter.frequency.setTargetAtTime(9000, this.ctx.currentTime + 0.3, 0.8);
  },

  /* ---------------- instruments ---------------- */
  hz(m) { return 440 * Math.pow(2, (m - 69) / 12); },

  env(g, t, a, peak, decay, sustain = 0.0001) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001, sustain), t + a + decay);
  },

  pluck(t, m, vol = 0.16, out) {
    const ctx = this.ctx;
    const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
    o1.type = 'triangle'; o2.type = 'square';
    o1.frequency.value = this.hz(m); o2.frequency.value = this.hz(m) * 1.003;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass';
    f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.5);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    const g = ctx.createGain();
    this.env(g, t, 0.004, vol, 1.1);
    o1.connect(f); o2.connect(g2); g2.connect(f); f.connect(g);
    g.connect(out || this.musicFilter); g.connect(this.reverb);
    o1.start(t); o2.start(t); o1.stop(t + 1.3); o2.stop(t + 1.3);
  },

  bass(t, m, dur) {
    const ctx = this.ctx;
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = this.hz(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.08, t + dur * 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.musicFilter);
    o.start(t); o.stop(t + dur + 0.05);
  },

  pad(t, notes, dur) {
    const ctx = this.ctx;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 0.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 0.9);
    g.gain.setValueAtTime(0.035, t + dur - 0.6);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.4);
    f.connect(g); g.connect(this.musicFilter); g.connect(this.reverb);
    notes.forEach((m) => [-6, 6].forEach((det) => {
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.value = this.hz(m); o.detune.value = det;
      o.connect(f); o.start(t); o.stop(t + dur + 0.5);
    }));
  },

  bell(t, m, vol = 0.09, out) {
    const ctx = this.ctx;
    [[1, 1], [2.76, 0.35], [5.4, 0.12]].forEach(([ratio, amp]) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = this.hz(m) * ratio;
      const g = ctx.createGain();
      this.env(g, t, 0.005, vol * amp, ratio === 1 ? 1.8 : 0.6);
      o.connect(g); g.connect(out || this.musicFilter); g.connect(this.reverb);
      o.start(t); o.stop(t + 2);
    });
  },

  /* ---------------- the soundtrack ---------------- */
  // D minor with a raised-third A chord: Dm  C  Bb  A  Dm  F  Gm  A
  CHORDS: [
    { root: 38, tones: [50, 53, 57, 62] },
    { root: 36, tones: [48, 52, 55, 60] },
    { root: 34, tones: [46, 50, 53, 58] },
    { root: 33, tones: [45, 49, 52, 57] },
    { root: 38, tones: [50, 53, 57, 62] },
    { root: 41, tones: [48, 53, 57, 60] },
    { root: 43, tones: [50, 55, 58, 62] },
    { root: 33, tones: [45, 49, 52, 57] },
  ],
  // [beat, midi, length in beats]
  MELODY: [
    [[0, 69, 1.5], [1.5, 72, 0.5], [2, 69, 1], [3, 65, 1]],
    [[0, 67, 2], [2, 64, 1], [3, 67, 1]],
    [[0, 65, 1.5], [1.5, 67, 0.5], [2, 65, 1], [3, 62, 1]],
    [[0, 64, 3], [3, 61, 1]],
    [[0, 62, 1], [1, 65, 1], [2, 69, 1], [3, 72, 1]],
    [[0, 72, 1.5], [1.5, 70, 0.5], [2, 69, 2]],
    [[0, 67, 1], [1, 70, 1], [2, 69, 1], [3, 67, 1]],
    [[0, 69, 4]],
  ],
  ARP: [0, 1, 2, 3, 2, 1, 2, 3],
  BEAT: 60 / 72,

  startMusic() {
    if (this.started) return;
    this.started = true;
    this.nextBar = this.ctx.currentTime + 0.1;
    this.bar = 0;
    this.timer = setInterval(() => this.schedule(), 120);
    this.schedule();
  },

  schedule() {
    const ctx = this.ctx;
    while (this.nextBar < ctx.currentTime + 0.6) {
      const t0 = this.nextBar, B = this.BEAT;
      const i = this.bar % 8, half = Math.floor(this.bar / 8) % 2;
      const ch = this.CHORDS[i];
      this.bass(t0, ch.root, B * 2);
      this.bass(t0 + B * 2, ch.root + (i === 3 || i === 7 ? 7 : 12), B * 2);
      this.pad(t0, ch.tones.slice(0, 3).map((m) => m + 12), B * 4);
      this.ARP.forEach((k, n) => {
        const accent = n === 0 ? 0.17 : n % 2 ? 0.09 : 0.12;
        this.pluck(t0 + n * B * 0.5, ch.tones[k] + 12, accent);
      });
      if (half === 1) this.MELODY[i].forEach(([beat, m]) => this.bell(t0 + beat * B, m + 12, 0.08));
      this.nextBar += B * 4;
      this.bar++;
    }
  },

  /* ---------------- sound effects ---------------- */
  tone(type, f0, f1, dur, vol, t = 0, out) {
    if (!this.ctx) return;
    const ctx = this.ctx, st = ctx.currentTime + t;
    const o = ctx.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, st);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, st + dur);
    const g = ctx.createGain();
    this.env(g, st, 0.004, vol, dur);
    o.connect(g); g.connect(out || this.sfx);
    o.start(st); o.stop(st + dur + 0.05);
  },

  hiss(dur, vol, type, f0, f1, t = 0, q = 1) {
    if (!this.ctx) return;
    const ctx = this.ctx, st = ctx.currentTime + t;
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
    f.frequency.setValueAtTime(f0, st); f.frequency.exponentialRampToValueAtTime(f1, st + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, st);
    g.gain.exponentialRampToValueAtTime(vol, st + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
    src.connect(f); f.connect(g); g.connect(this.sfx);
    src.start(st, Math.random() * 0.5); src.stop(st + dur + 0.05);
  },

  play(name, arg) {
    if (!this.ctx || !this.sfxOn) return;
    const ctx = this.ctx;
    switch (name) {
      case 'hover': this.tone('square', 1400, 1400, 0.025, 0.03); break;
      case 'click': this.tone('square', 880, 660, 0.05, 0.06); break;
      case 'select': this.tone('square', 520, 520, 0.05, 0.06); this.tone('square', 780, 780, 0.07, 0.06, 0.05); break;
      case 'confirm': [523, 659, 784].forEach((f, i) => this.tone('square', f, f, 0.08, 0.06, i * 0.06)); break;
      case 'begin':
        this.hiss(0.7, 0.18, 'bandpass', 300, 3500, 0, 0.8);
        [587, 740, 880, 1175].forEach((f, i) => this.tone('triangle', f, f, 0.25, 0.08, 0.05 + i * 0.07));
        break;
      case 'whoosh': this.hiss(0.5, 0.15, 'bandpass', 2500, 300, 0, 0.9); break;
      case 'ignite': this.hiss(0.35, 0.12, 'highpass', 1500, 4000, 0, 0.7); this.tone('sine', 180, 90, 0.3, 0.05); break;
      case 'doorOpen': case 'doorClose': {
        const st = ctx.currentTime;
        const o = ctx.createOscillator(); o.type = 'sawtooth';
        const lfo = ctx.createOscillator(); lfo.frequency.value = 23;
        const lg = ctx.createGain(); lg.gain.value = 14;
        lfo.connect(lg); lg.connect(o.frequency);
        const up = name === 'doorOpen';
        o.frequency.setValueAtTime(up ? 95 : 150, st);
        o.frequency.linearRampToValueAtTime(up ? 160 : 90, st + 0.6);
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 3;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(0.07, st + 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.65);
        o.connect(f); f.connect(g); g.connect(this.sfx);
        o.start(st); lfo.start(st); o.stop(st + 0.7); lfo.stop(st + 0.7);
        if (!up) { this.tone('sine', 110, 50, 0.25, 0.25, 0.55); this.hiss(0.12, 0.08, 'lowpass', 400, 200, 0.55); }
        break;
      }
      case 'step': {
        const pitch = { hobbes: 1, mill: 1.15, confucius: 0.9 }[arg && arg.id] || 1;
        this.tone('sine', 140 * pitch, 60, 0.07, 0.11);
        this.hiss(0.05, 0.04, 'lowpass', 900, 300);
        break;
      }
      case 'sit': this.tone('sine', 120, 45, 0.18, 0.22); this.hiss(0.15, 0.06, 'lowpass', 1200, 200); this.tone('square', 260, 200, 0.06, 0.02, 0.05); break;
      case 'paper': this.hiss(0.22, 0.12, 'bandpass', 1800, 3200, 0, 1.2); break;
      case 'close': this.hiss(0.15, 0.08, 'bandpass', 2600, 1200, 0, 1.2); break;
      case 'pop': this.tone('sine', 380, 900, 0.09, 0.12); break;
      case 'appear': this.tone('square', 660 + (arg || 0) * 180, 660 + (arg || 0) * 180, 0.04, 0.04); break;
      case 'correct':
        [784, 988, 1319].forEach((f, i) => this.tone('triangle', f, f, 0.16, 0.1, i * 0.07));
        this.bell(ctx.currentTime + 0.21, 88, 0.05, this.sfx);
        break;
      case 'wrong': this.tone('square', 233, 155, 0.28, 0.05); this.tone('square', 220, 147, 0.28, 0.04, 0.02); break;
      case 'agree': [587, 880].forEach((f, i) => this.tone('triangle', f, f, 0.12, 0.07, i * 0.08)); break;
      case 'fanfare': {
        const t = ctx.currentTime + 0.05;
        [[62, 0], [66, 0.12], [69, 0.24], [74, 0.36]].forEach(([m, d]) => this.pluck(t + d, m, 0.18, this.sfx));
        [74, 78, 81].forEach((m) => this.bell(t + 0.5, m, 0.07, this.sfx));
        break;
      }
    }
  },

  /* ---------------- robot voices for typed text ---------------- */
  VOICES: {
    narrator: { base: 560, wave: 'square', spread: 0.18 },
    hobbes: { base: 300, wave: 'square', spread: 0.12 },
    mill: { base: 430, wave: 'square', spread: 0.16 },
    confucius: { base: 250, wave: 'square', spread: 0.1 },
    butler: { base: 210, wave: 'square', spread: 0.07 },
  },
  voice(who, ch) {
    if (!this.ctx || !this.sfxOn) return;
    const v = this.VOICES[who] || this.VOICES.narrator;
    const ctx = this.ctx, st = ctx.currentTime;
    // pitch follows the letter a little, so words get a sing-song "robot speech" contour
    const code = (ch || 'a').toLowerCase().charCodeAt(0);
    const steps = [0, 2, 3, 5, 7, 8, 10, 12];
    const semis = steps[code % steps.length] * v.spread * 3;
    const f = v.base * Math.pow(2, semis / 12) * (1 + (Math.random() - 0.5) * 0.04);
    const o = ctx.createOscillator(); o.type = v.wave;
    o.frequency.setValueAtTime(f, st);
    o.frequency.exponentialRampToValueAtTime(f * 0.82, st + 0.06);
    // ring-modulate for a metallic, robotic edge
    const ring = ctx.createGain(); ring.gain.value = 0;
    const mod = ctx.createOscillator(); mod.type = 'square'; mod.frequency.value = f * 1.5;
    const mg = ctx.createGain(); mg.gain.value = 1;
    mod.connect(mg); mg.connect(ring.gain);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400; bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, st);
    g.gain.exponentialRampToValueAtTime(0.07, st + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, st + 0.065);
    o.connect(ring); ring.connect(bp); bp.connect(g); g.connect(this.sfx);
    o.start(st); mod.start(st); o.stop(st + 0.08); mod.stop(st + 0.08);
  },
};
Sound.load();
