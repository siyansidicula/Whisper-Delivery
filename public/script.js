/* ==========================================================================
   WHISPER DELIVERY — 3 Distinct Levels + Animated Anime Santa + Fireplace
   Sections:
     1. Settings & 3 Unique Levels (Classic, Hearth Embers, Starlight Finale)
     2. Audio Engine (music/menu.mp3 & music/game.mp3 crossfade + SFX)
     3. Snowfall + Subtle Warm Bokeh Canvas
     4. Grand Luxury Gift SVG Builder (4 shapes, metallic gold trim, bows)
     5. Articulated Anime Santa Claus Rig (moving legs + kneeling placement)
     6. Drag & Drop, Cat, Embers, Alternating Boards & Wish Stars
     7. Game Loop, Deep Slumber Bonus & HUD
     8. Screens, Fullscreen, Victory Portrait Dialogue & Bindings
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   1. SETTINGS & 3 DISTINCT LEVELS
   Logical stage coordinates are always 1120 x 630 (16:9 matching artwork).
   -------------------------------------------------------------------------- */
const STAGE_W = 1120;
const STAGE_H = 630;

const TREE_DROP_ZONE = {
  cx: 866,
  cy: 520,
  rx: 162,
  ry: 68,
};

const CAT_ZONE = {
  cx: 570,
  cy: 562,
  rx: 72,
  ry: 34,
};

const SANTA_HOME = { x: 184, y: 582 };

const NOISE_CONFIG = {
  baseGentleSpeed: 220,
  jingleGentleSpeed: 150,
  heavyGentleSpeed: 235,
  starlightGentleSpeed: 265,
  riseFactor: 0.085,
  jingleRiseMult: 1.55,
  decayWhileHolding: 16,
  decayWhileIdle: 24,
  fastDropSpeed: 400,
  normalThud: 12,
  heavyThud: 24,
  stirThreshold: 55,
  microStirThreshold: 40,
  dangerThreshold: 80,
  catTouchNoise: 16,
  emberTouchNoise: 13,
  wrongSpotNoise: 8,
  silentDuration: 6.0,
  silentMaxDuration: 8.0,
};

/* Each level has its own distinct theme, time limit, star targets & personalised family name tags */
const LEVELS = [
  {
    id: 1,
    name: "Fireside Delivery",
    introBanner: "Level 1: Fireside Delivery — Match each gift name tag under the tree!",
    hint: "Drag each gift to its matching family member's name spot beneath the tree.",
    nextPreview: "Next: Level 2 introduces popping Hearth Embers & a restless cat!",
    timeLimit: 90,
    starTimeFast: 52,
    starFinalNoise: 32,
    stirInterval: 15.0,
    stirWarnSec: 1.8,
    freezeSec: 2.0,
    hasEmbers: false,
    restlessCat: false,
    alternatingBoards: false,
    starlightSlumber: false,
    creakyBoards: [
      { x: 668, y: 516, w: 94, h: 34, group: 0 },
    ],
    gifts: [
      { id: "1a", recipient: "Mom", spotX: 768, spotY: 476, type: "normal", shape: "royal", x: 106, y: 476, boxA: "#9e1c28", boxB: "#d6333f", ribbon: "#f6cf6c", accent: "#fff3cc", pattern: "damask" },
      { id: "1b", recipient: "Dad", spotX: 892, spotY: 476, type: "normal", shape: "hatbox", x: 190, y: 476, boxA: "#164e39", boxB: "#2b7a5b", ribbon: "#e84a4f", accent: "#ffd875", pattern: "stripes" },
      { id: "1c", recipient: "Leo", spotX: 768, spotY: 558, type: "jingle", shape: "royal", x: 106, y: 564, boxA: "#d8a428", boxB: "#fae082", ribbon: "#a61c28", accent: "#fff6da", pattern: "dots" },
      { id: "1d", recipient: "Mia", spotX: 892, spotY: 558, type: "normal", shape: "tall", x: 190, y: 564, boxA: "#274775", boxB: "#4e7db8", ribbon: "#f6cf6c", accent: "#e9f3ff", pattern: "damask" },
    ],
  },
  {
    id: 2,
    name: "Hearth Embers",
    introBanner: "Level 2: Hearth Embers — Match tags & watch for sparks, snowflakes & the cat!",
    hint: "Tap or brush glowing snowflakes for Silent Mode before crossing hot embers!",
    nextPreview: "Next: Level 3 Finale brings alternating planks, a Star Gift & Deep Slumber!",
    timeLimit: 115,
    starTimeFast: 68,
    starFinalNoise: 38,
    stirInterval: 11.8,
    stirWarnSec: 1.6,
    freezeSec: 2.2,
    hasEmbers: true,
    emberInterval: 3.4,
    emberSlots: [
      { x: 374, y: 528 },
      { x: 468, y: 492 },
      { x: 646, y: 488 },
      { x: 682, y: 556 },
      { x: 446, y: 576 },
    ],
    restlessCat: true,
    catRestlessInterval: 8.8,
    catRestlessDur: 2.4,
    alternatingBoards: false,
    starlightSlumber: false,
    creakyBoards: [
      { x: 356, y: 540, w: 92, h: 34, group: 0 },
      { x: 668, y: 500, w: 92, h: 34, group: 0 },
    ],
    gifts: [
      { id: "2a", recipient: "Mom", spotX: 756, spotY: 476, type: "normal", shape: "tall", x: 72, y: 476, boxA: "#a31e2c", boxB: "#de3a48", ribbon: "#ffd972", accent: "#fff3cc", pattern: "stripes" },
      { id: "2b", recipient: "Dad", spotX: 868, spotY: 472, type: "jingle", shape: "hatbox", x: 152, y: 476, boxA: "#d8a428", boxB: "#ffea9a", ribbon: "#9e1c28", accent: "#fff9e5", pattern: "dots" },
      { id: "2c", recipient: "Leo", spotX: 978, spotY: 478, type: "heavy", shape: "chest", x: 232, y: 476, boxA: "#5e291e", boxB: "#8f4534", ribbon: "#f4cb66", accent: "#ffe8ab", pattern: "damask" },
      { id: "2d", recipient: "Mia", spotX: 794, spotY: 558, type: "jingle", shape: "royal", x: 112, y: 564, boxA: "#224670", boxB: "#4f7fb5", ribbon: "#ffdf82", accent: "#e8f3ff", pattern: "damask" },
      { id: "2e", recipient: "Whiskers", spotX: 926, spotY: 558, type: "heavy", shape: "chest", x: 192, y: 564, boxA: "#164e39", boxB: "#2d8260", ribbon: "#f4cb66", accent: "#ffdf82", pattern: "stripes" },
    ],
  },
  {
    id: 3,
    name: "Midnight Starlight",
    introBanner: "Level 3: Midnight Starlight — Match all 6 tags before morning light!",
    hint: "Green dashed boards are silent! Catch 3 golden stars for Deep Slumber.",
    nextPreview: "",
    timeLimit: 140,
    starTimeFast: 86,
    starFinalNoise: 42,
    stirInterval: 9.8,
    stirWarnSec: 1.5,
    freezeSec: 2.3,
    hasEmbers: false,
    restlessCat: false,
    alternatingBoards: true,
    boardToggleSec: 4.0,
    starlightSlumber: true,
    creakyBoards: [
      { x: 358, y: 516, w: 90, h: 34, group: 0 },
      { x: 668, y: 492, w: 90, h: 34, group: 1 },
      { x: 394, y: 580, w: 92, h: 34, group: 1 },
      { x: 672, y: 568, w: 90, h: 34, group: 0 },
    ],
    gifts: [
      { id: "3a", recipient: "Mom", spotX: 754, spotY: 476, type: "starlight", shape: "royal", x: 72, y: 476, boxA: "#1a5275", boxB: "#56b4d9", ribbon: "#ffe68c", accent: "#e8fbff", pattern: "dots" },
      { id: "3b", recipient: "Dad", spotX: 866, spotY: 472, type: "heavy", shape: "chest", x: 152, y: 476, boxA: "#5e291e", boxB: "#964636", ribbon: "#ffd972", accent: "#ffefc0", pattern: "damask" },
      { id: "3c", recipient: "Leo", spotX: 978, spotY: 478, type: "normal", shape: "tall", x: 232, y: 476, boxA: "#9e1c28", boxB: "#dc3545", ribbon: "#fff0b8", accent: "#ffd66b", pattern: "stripes" },
      { id: "3d", recipient: "Mia", spotX: 754, spotY: 560, type: "jingle", shape: "hatbox", x: 72, y: 564, boxA: "#d8a428", boxB: "#ffe896", ribbon: "#9e1c28", accent: "#fff8de", pattern: "dots" },
      { id: "3e", recipient: "Whiskers", spotX: 866, spotY: 560, type: "heavy", shape: "chest", x: 152, y: 564, boxA: "#164e39", boxB: "#2d8260", ribbon: "#ffd972", accent: "#e0fff0", pattern: "damask" },
      { id: "3f", recipient: "Family", spotX: 978, spotY: 560, type: "normal", shape: "royal", x: 232, y: 564, boxA: "#6e2144", boxB: "#b34473", ribbon: "#ffe7a3", accent: "#ffeef6", pattern: "dots" },
    ],
  },
];

/* --------------------------------------------------------------------------
   2. AUDIO ENGINE — music/menu.mp3 (Carol of the Bells) &
      music/game.mp3 (Joy to the World) with looping, smooth fade, mutual
      exclusion, start on first click/key press, and all Web Audio SFX.
   -------------------------------------------------------------------------- */
const AudioEngine = {
  ctx: null,
  masterGain: null,
  sfxGain: null,
  muted: false,
  unlocked: false,
  lastWarningTime: 0,
  lastJingleTime: 0,

  activeTrack: null,
  tracks: { menu: null, game: null },
  targetVol: { menu: 0, game: 0 },
  fadeRaf: null,

  MUSIC_VOLUME: 0.42,

  init(initialTrack) {
    if (initialTrack) this.activeTrack = initialTrack;

    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.sfxGain = this.ctx.createGain();

        this.sfxGain.gain.value = 0.34;
        this.masterGain.gain.value = this.muted ? 0 : 1;

        this.sfxGain.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }
    }

    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }

    if (!this.tracks.menu) {
      this.tracks.menu = this.createTrack("music/menu.mp3", "menu");
      this.tracks.game = this.createTrack("music/game.mp3", "game");
    }

    this.unlocked = true;
    this.startMusic(this.activeTrack || "menu");
  },

  createTrack(src, name) {
    const audio = new Audio();
    audio.src = src;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;

    audio.addEventListener("canplay", () => {
      if (this.activeTrack === name && this.unlocked && !this.muted && audio.paused) {
        audio.play().catch(() => {});
        this.scheduleFade();
      }
    });

    return audio;
  },

  setTrack(name) {
    if (this.activeTrack === name && this.unlocked) return;
    this.activeTrack = name;
    if (!this.unlocked) return;
    this.startMusic(name);
  },

  startMusic(name) {
    const other = name === "menu" ? "game" : "menu";
    this.targetVol[name] = this.muted ? 0 : this.MUSIC_VOLUME;
    this.targetVol[other] = 0;

    const activeEl = this.tracks[name];
    if (activeEl && !this.muted && activeEl.paused) {
      activeEl.play().catch(() => {});
    }

    this.scheduleFade();
  },

  scheduleFade() {
    if (this.fadeRaf) return;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(0.08, (now - last) / 1000);
      last = now;
      const rate = 0.85;
      let stillMoving = false;

      ["menu", "game"].forEach((key) => {
        const el = this.tracks[key];
        if (!el) return;
        const target = this.targetVol[key];
        const diff = target - el.volume;
        if (Math.abs(diff) > 0.006) {
          el.volume = Math.max(0, Math.min(1, el.volume + Math.sign(diff) * Math.min(Math.abs(diff), rate * dt)));
          stillMoving = true;
        } else {
          el.volume = target;
          if (target === 0 && !el.paused) el.pause();
        }
      });

      this.fadeRaf = stillMoving ? requestAnimationFrame(step) : null;
    };

    this.fadeRaf = requestAnimationFrame(step);
  },

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(isMuted ? 0 : 1, this.ctx.currentTime, 0.04);
    }
    if (this.activeTrack) {
      const other = this.activeTrack === "menu" ? "game" : "menu";
      this.targetVol[this.activeTrack] = isMuted ? 0 : this.MUSIC_VOLUME;
      this.targetVol[other] = 0;
      const activeEl = this.tracks[this.activeTrack];
      if (!isMuted && activeEl && activeEl.paused) {
        activeEl.play().catch(() => {});
      }
      this.scheduleFade();
    }
  },

  toggleMute() {
    if (!this.unlocked) this.init();
    this.setMuted(!this.muted);
    return this.muted;
  },

  playTone(freqStart, freqEnd, duration, type = "sine", volume = 0.2, delay = 0) {
    if (!this.ctx || this.muted) return;
    const start = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), start + duration);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(volume, start + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  },

  playPickup() { this.playTone(420, 560, 0.12, "triangle", 0.18); },
  playThud(heavy = false) { this.playTone(heavy ? 105 : 135, 48, heavy ? 0.24 : 0.16, "triangle", heavy ? 0.36 : 0.26); },

  playJingle() {
    const now = performance.now();
    if (now - this.lastJingleTime < 340) return;
    this.lastJingleTime = now;
    this.playTone(1320, 1480, 0.14, "sine", 0.15, 0);
    this.playTone(1760, 1860, 0.12, "sine", 0.12, 0.05);
  },

  playCreak() {
    this.playTone(210, 92, 0.22, "sawtooth", 0.14, 0);
    this.playTone(270, 145, 0.16, "triangle", 0.14, 0.05);
  },

  playEmberPop() {
    this.playTone(620, 200, 0.14, "sawtooth", 0.11, 0);
    this.playTone(360, 120, 0.18, "triangle", 0.13, 0.04);
  },

  playCatMeow() {
    this.playTone(540, 820, 0.14, "triangle", 0.16, 0);
    this.playTone(820, 460, 0.24, "sine", 0.15, 0.12);
  },

  playDeliver() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      this.playTone(n, n, 0.35, "sine", 0.22, i * 0.065);
    });
  },

  playWish() {
    [659.25, 880, 1174.66, 1567.98].forEach((n, i) => {
      this.playTone(n, n, 0.4, "sine", 0.2, i * 0.05);
    });
  },

  playSlumber() {
    [523.25, 659.25, 783.99, 987.77, 1318.5].forEach((n, i) => {
      this.playTone(n, n, 0.55, "sine", 0.22, i * 0.08);
    });
  },

  playStirWarning() {
    this.playTone(440, 392, 0.18, "triangle", 0.22, 0);
    this.playTone(392, 349, 0.2, "triangle", 0.22, 0.18);
  },

  playFreezeCue() {
    this.playTone(880, 987, 0.14, "sine", 0.2, 0);
    this.playTone(1174, 1046, 0.22, "sine", 0.18, 0.1);
  },

  playCalmSuccess() {
    [440, 554.37, 659.25].forEach((n, i) => {
      this.playTone(n, n, 0.32, "sine", 0.18, i * 0.06);
    });
  },

  playWarning() {
    const now = performance.now();
    if (now - this.lastWarningTime < 750) return;
    this.lastWarningTime = now;
    this.playTone(300, 260, 0.18, "triangle", 0.2);
    this.playTone(250, 220, 0.18, "triangle", 0.18, 0.14);
  },

  playWin() {
    [523.25, 659.25, 783.99, 987.77, 1046.5].forEach((n, i) => {
      this.playTone(n, n, 0.55, "sine", 0.24, i * 0.09);
    });
  },

  playWake() {
    this.playTone(620, 880, 0.16, "sawtooth", 0.16, 0);
    this.playTone(760, 220, 0.45, "square", 0.14, 0.14);
    this.playTone(180, 90, 0.35, "triangle", 0.24, 0.16);
  },

  playCorrectMatch() {
    [783.99, 1046.5, 1318.5].forEach((n, i) => {
      this.playTone(n, n * 1.01, 0.24, "sine", 0.18, i * 0.045);
    });
  },

  playWrongSpot() {
    this.playTone(250, 190, 0.16, "sawtooth", 0.12, 0);
    this.playTone(195, 140, 0.22, "triangle", 0.16, 0.1);
  },

  playSilentActivate() {
    [880, 1174.66, 1567.98, 1760].forEach((n, i) => {
      this.playTone(n, n * 1.02, 0.38, "sine", 0.17, i * 0.055);
    });
  },

  playSilentEnd() {
    this.playTone(987.77, 659.25, 0.28, "sine", 0.14, 0);
    this.playTone(659.25, 493.88, 0.3, "triangle", 0.12, 0.12);
  },

  playTimeLow() {
    this.playTone(587.33, 587.33, 0.12, "triangle", 0.17, 0);
    this.playTone(493.88, 493.88, 0.16, "triangle", 0.17, 0.14);
  },

  playIncomplete() {
    [440, 392, 329.63, 261.63].forEach((n, i) => {
      this.playTone(n, n * 0.96, 0.36, "triangle", 0.18, i * 0.11);
    });
  },
};

/* --------------------------------------------------------------------------
   3. SNOWFALL + SUBTLE WARM GOLDEN BOKEH CANVAS
   -------------------------------------------------------------------------- */
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  const flakes = [];
  const FLAKE_COUNT = 74;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createFlake(startRandomY = true) {
    const isBokeh = Math.random() < 0.14;
    return {
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : -18,
      radius: isBokeh ? 5 + Math.random() * 9 : 1.5 + Math.random() * 2.8,
      speedY: isBokeh ? 8 + Math.random() * 14 : 18 + Math.random() * 34,
      driftX: -12 + Math.random() * 24,
      wobble: Math.random() * Math.PI * 2,
      opacity: isBokeh ? 0.06 + Math.random() * 0.11 : 0.35 + Math.random() * 0.5,
      isGold: isBokeh || Math.random() < 0.18,
    };
  }

  resize();
  for (let i = 0; i < FLAKE_COUNT; i++) flakes.push(createFlake(true));
  window.addEventListener("resize", resize);

  let last = performance.now();
  function draw(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, width, height);

    for (const f of flakes) {
      f.wobble += dt * 1.25;
      f.y += f.speedY * dt;
      f.x += (f.driftX + Math.sin(f.wobble) * 14) * dt;
      if (f.y > height + 20) Object.assign(f, createFlake(false));
      if (f.x < -20) f.x = width + 20;
      if (f.x > width + 20) f.x = -20;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      ctx.fillStyle = f.isGold
        ? `rgba(255, 224, 130, ${f.opacity})`
        : `rgba(255, 246, 230, ${f.opacity})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* --------------------------------------------------------------------------
   4. GRAND LUXURY GIFT SVG BUILDER (Ornate Velvet, Gold Foil, Satin Bows)
   -------------------------------------------------------------------------- */
const STATUS_ICONS = {
  sleep: `<path d="M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z" fill="currentColor"/>`,
  warn: `<path d="M12 3L2.6 20h18.8L12 3zm0 5.5v5.5m0 3h.01" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>`,
  danger: `<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.1"/><path d="M12 7.5v5.5m0 3.2h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
  freeze: `<path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
  slumber: `<path d="M12 2l2.2 6.2L20 11l-5.8 2.8L12 20l-2.2-6.2L4 11l5.8-2.8L12 2z" fill="currentColor"/>`,
};

const WISH_STAR_SVG = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" fill="currentColor" stroke="#fff9de" stroke-width="1"/>
  </svg>
`;

const SILENT_SNOWFLAKE_SVG = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1M12 2l-2.4 3.2M12 2l2.4 3.2M12 22l-2.4-3.2M12 22l2.4-3.2M2 12l3.2-2.4M2 12l3.2 2.4M22 12l-3.2-2.4M22 12l-3.2 2.4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="12" cy="12" r="2.2" fill="#ffffff"/>
  </svg>
`;

function buildGrandGiftBodySVG(gift) {
  const gid = `g_${gift.id}`;
  const patternMarkup =
    gift.pattern === "dots"
      ? `<circle cx="24" cy="48" r="2.6" fill="${gift.accent}" opacity="0.65"/>
         <circle cx="56" cy="56" r="2.6" fill="${gift.accent}" opacity="0.65"/>
         <circle cx="24" cy="64" r="2.2" fill="${gift.accent}" opacity="0.5"/>
         <circle cx="56" cy="42" r="2.2" fill="${gift.accent}" opacity="0.5"/>`
      : gift.pattern === "stripes"
      ? `<path d="M16 36v36M26 36v36M54 36v36M64 36v36" stroke="${gift.accent}" stroke-width="2" opacity="0.32"/>`
      : `<path d="M22 44l4 4-4 4-4-4zM58 44l4 4-4 4-4-4zM22 60l4 4-4 4-4-4zM58 60l4 4-4 4-4-4z" fill="${gift.accent}" opacity="0.35"/>`;

  const bow = `
    <path d="M40 24 C24 3, 7 12, 16 24 C22 28, 33 26, 40 24 Z" fill="url(#${gid}_rib)" stroke="#240a0e" stroke-width="2.4"/>
    <path d="M40 24 C56 3, 73 12, 64 24 C58 28, 47 26, 40 24 Z" fill="url(#${gid}_rib)" stroke="#240a0e" stroke-width="2.4"/>
    <path d="M40 24 C27 11, 18 15, 22 22 C26 26, 35 25, 40 24 Z" fill="${gift.accent}" opacity="0.45"/>
    <path d="M40 24 C53 11, 62 15, 58 22 C54 26, 45 25, 40 24 Z" fill="${gift.accent}" opacity="0.45"/>
    <path d="M36 25 Q30 34 26 37 L31 39 Q36 33 39 27 Z" fill="url(#${gid}_rib)" stroke="#240a0e" stroke-width="1.5"/>
    <path d="M44 25 Q50 34 54 37 L49 39 Q44 33 41 27 Z" fill="url(#${gid}_rib)" stroke="#240a0e" stroke-width="1.5"/>
    <circle cx="40" cy="23" r="5.5" fill="url(#${gid}_rib)" stroke="#240a0e" stroke-width="2.2"/>
    <circle cx="38.5" cy="21.5" r="2" fill="#fff8e1" opacity="0.8"/>
  `;

  if (gift.shape === "hatbox") {
    return `
      <svg class="gift-box-svg" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}_box" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="${gift.boxA}"/>
            <stop offset="38%" stop-color="${gift.boxB}"/>
            <stop offset="100%" stop-color="${gift.boxA}"/>
          </linearGradient>
          <linearGradient id="${gid}_rib" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${gift.accent}"/>
            <stop offset="55%" stop-color="${gift.ribbon}"/>
            <stop offset="100%" stop-color="#8c5a18"/>
          </linearGradient>
        </defs>
        <ellipse cx="40" cy="72" rx="28" ry="6" fill="#18050a" opacity="0.4"/>
        <path d="M14 34 L66 34 L66 64 Q40 74 14 64 Z" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.8"/>
        ${patternMarkup}
        <rect x="34" y="34" width="12" height="35" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.8"/>
        <ellipse cx="40" cy="34" rx="29" ry="7.5" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.6"/>
        <path d="M11 28 L69 28 L69 34 Q40 42 11 34 Z" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.4"/>
        <ellipse cx="40" cy="28" rx="29" ry="6.5" fill="${gift.boxB}" stroke="#f8d87b" stroke-width="1.8"/>
        <rect x="34" y="22" width="12" height="16" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.6"/>
        ${bow}
      </svg>
    `;
  }

  if (gift.shape === "chest") {
    return `
      <svg class="gift-box-svg" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}_box" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${gift.boxB}"/>
            <stop offset="100%" stop-color="${gift.boxA}"/>
          </linearGradient>
          <linearGradient id="${gid}_rib" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${gift.accent}"/>
            <stop offset="50%" stop-color="${gift.ribbon}"/>
            <stop offset="100%" stop-color="#8d5d1a"/>
          </linearGradient>
        </defs>
        <ellipse cx="40" cy="72" rx="31" ry="6" fill="#18050a" opacity="0.42"/>
        <rect x="9" y="34" width="62" height="36" rx="5" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.8"/>
        ${patternMarkup}
        <rect x="9" y="34" width="62" height="4" fill="url(#${gid}_rib)" opacity="0.9"/>
        <rect x="9" y="65" width="62" height="5" fill="url(#${gid}_rib)" opacity="0.9"/>
        <rect x="34" y="34" width="12" height="36" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.8"/>
        <path d="M8 34 Q8 22 40 22 Q72 22 72 34 Z" fill="url(#${gid}_box)" stroke="#f8d87b" stroke-width="2.2"/>
        <rect x="34" y="21" width="12" height="14" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.6"/>
        <circle cx="40" cy="49" r="6" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.8"/>
        ${bow}
      </svg>
    `;
  }

  if (gift.shape === "tall") {
    return `
      <svg class="gift-box-svg" viewBox="0 0 80 80" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}_box" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${gift.boxB}"/>
            <stop offset="100%" stop-color="${gift.boxA}"/>
          </linearGradient>
          <linearGradient id="${gid}_rib" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${gift.accent}"/>
            <stop offset="50%" stop-color="${gift.ribbon}"/>
            <stop offset="100%" stop-color="#8c5a18"/>
          </linearGradient>
        </defs>
        <ellipse cx="40" cy="73" rx="23" ry="5.5" fill="#18050a" opacity="0.42"/>
        <rect x="18" y="28" width="44" height="44" rx="5" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.8"/>
        ${patternMarkup}
        <rect x="34" y="28" width="12" height="44" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.8"/>
        <rect x="14" y="21" width="52" height="12" rx="4" fill="url(#${gid}_box)" stroke="#f8d87b" stroke-width="2.2"/>
        <rect x="34" y="21" width="12" height="12" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.6"/>
        <rect x="18" y="48" width="44" height="6" fill="url(#${gid}_rib)" opacity="0.92"/>
        ${bow}
      </svg>
    `;
  }

  /* Default ornate Royal Square heirloom gift */
  return `
    <svg class="gift-box-svg" viewBox="0 0 80 80" aria-hidden="true">
      <defs>
        <linearGradient id="${gid}_box" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${gift.boxB}"/>
          <stop offset="100%" stop-color="${gift.boxA}"/>
        </linearGradient>
        <linearGradient id="${gid}_rib" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${gift.accent}"/>
          <stop offset="50%" stop-color="${gift.ribbon}"/>
          <stop offset="100%" stop-color="#8c5a18"/>
        </linearGradient>
      </defs>
      <ellipse cx="40" cy="72" rx="28" ry="6" fill="#18050a" opacity="0.4"/>
      <rect x="12" y="32" width="56" height="39" rx="6" fill="url(#${gid}_box)" stroke="#22070c" stroke-width="2.8"/>
      ${patternMarkup}
      <rect x="12" y="48" width="56" height="7" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.3"/>
      <rect x="34" y="32" width="12" height="39" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.8"/>
      <rect x="8" y="22" width="64" height="13" rx="4" fill="url(#${gid}_box)" stroke="#f8d87b" stroke-width="2.2"/>
      <rect x="34" y="22" width="12" height="13" fill="url(#${gid}_rib)" stroke="#22070c" stroke-width="1.6"/>
      <rect x="13" y="25" width="14" height="3.5" rx="1.8" fill="#ffffff" opacity="0.45"/>
      <circle cx="40" cy="51.5" r="5" fill="#fff3c4" stroke="#8a5a18" stroke-width="1.5"/>
      ${bow}
    </svg>
  `;
}

function buildGiftBadgeMarkup(gift) {
  if (gift.type === "jingle") {
    return `<span class="gift-badge jingle" title="Bell gift — move slowly!">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a6 6 0 0 0-6 6v4.2L4.2 16v1h15.6v-1L18 13.2V9a6 6 0 0 0-6-6zm0 18a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 21z" fill="currentColor"/>
      </svg>
    </span>`;
  }
  if (gift.type === "heavy") {
    return `<span class="gift-badge heavy" title="Heavy gift — set down softly!">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-4.5 5h9l2.5 12h-14L7.5 8z" fill="currentColor"/>
      </svg>
    </span>`;
  }
  if (gift.type === "starlight") {
    return `<span class="gift-badge starlight" title="Starlight gift — calms noise while carried!">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2l2.4 6.2L20 11l-5.6 2.8L12 20l-2.4-6.2L4 11l5.6-2.8L12 2z" fill="currentColor"/>
      </svg>
    </span>`;
  }
  return "";
}

function buildGiftTagMarkup(gift) {
  return `<span class="gift-name-tag">${gift.recipient}</span>`;
}

function buildGiftSVG(gift) {
  return buildGrandGiftBodySVG(gift) + buildGiftBadgeMarkup(gift) + buildGiftTagMarkup(gift);
}

/* --------------------------------------------------------------------------
   5. DOM REFERENCES & GAME STATE
   -------------------------------------------------------------------------- */
const dom = {
  startScreen: document.getElementById("start-screen"),
  gameScreen: document.getElementById("game-screen"),
  howtoOverlay: document.getElementById("howto-overlay"),
  pauseOverlay: document.getElementById("pause-overlay"),
  winOverlay: document.getElementById("win-overlay"),
  incompleteOverlay: document.getElementById("incomplete-overlay"),
  gameoverOverlay: document.getElementById("gameover-overlay"),
  victoryOverlay: document.getElementById("victory-overlay"),

  muteBtn: document.getElementById("mute-btn"),
  hudMuteBtn: document.getElementById("hud-mute-btn"),
  startBtn: document.getElementById("start-btn"),
  howtoBtn: document.getElementById("howto-btn"),
  howtoCloseBtn: document.getElementById("howto-close-btn"),
  howtoPlayBtn: document.getElementById("howto-play-btn"),

  hudLevel: document.getElementById("hud-level"),
  hudGifts: document.getElementById("hud-gifts"),
  hudTimerBox: document.getElementById("hud-timer-box"),
  hudTimer: document.getElementById("hud-timer"),
  hudScore: document.getElementById("hud-score"),
  hudStarsChip: document.getElementById("hud-stars-chip"),
  hudWishCount: document.getElementById("hud-wish-count"),
  noiseStatusIcon: document.getElementById("noise-status-icon"),
  noiseStatusText: document.getElementById("noise-status-text"),
  noisePercent: document.getElementById("noise-percent"),
  noiseFill: document.getElementById("noise-fill"),
  retryHudBtn: document.getElementById("retry-hud-btn"),
  pauseBtn: document.getElementById("pause-btn"),

  stage: document.getElementById("game-stage"),
  sceneBreathing: document.getElementById("scene-breathing"),
  sceneStirring: document.getElementById("scene-stirring"),
  sceneAwake: document.getElementById("scene-awake"),
  catSleepMotion: document.getElementById("cat-sleep-motion"),
  catZoneHint: document.getElementById("cat-zone-hint"),
  boardsLayer: document.getElementById("boards-layer"),
  embersLayer: document.getElementById("embers-layer"),
  treeSpotsLayer: document.getElementById("tree-spots-layer"),
  wishLayer: document.getElementById("wish-layer"),
  snowflakeLayer: document.getElementById("snowflake-layer"),
  giftsLayer: document.getElementById("gifts-layer"),
  fxLayer: document.getElementById("fx-layer"),
  dropZoneRing: document.getElementById("drop-zone-ring"),
  dangerVignette: document.getElementById("danger-vignette"),
  freezeVignette: document.getElementById("freeze-vignette"),
  slumberVignette: document.getElementById("slumber-vignette"),
  silentVignette: document.getElementById("silent-vignette"),
  freezeBanner: document.getElementById("freeze-banner"),
  freezeBannerText: document.getElementById("freeze-banner-text"),
  freezeBarFill: document.getElementById("freeze-bar-fill"),
  highNoiseAlert: document.getElementById("high-noise-alert"),
  levelToast: document.getElementById("level-toast"),
  comboBadge: document.getElementById("combo-badge"),
  slumberBadge: document.getElementById("slumber-badge"),
  silentBadge: document.getElementById("silent-badge"),
  silentCountdown: document.getElementById("silent-countdown"),
  silentBarFill: document.getElementById("silent-bar-fill"),
  sleeperGroup: document.getElementById("sleeper-group"),
  coachHint: document.getElementById("coach-hint"),

  santaActor: document.getElementById("santa-actor"),
  santaBodyBob: document.querySelector(".santa-body-bob"),
  santaLegBack: document.getElementById("santa-leg-back"),
  santaLegFront: document.getElementById("santa-leg-front"),
  santaCarriedGift: document.getElementById("santa-carried-gift"),
  santaPlaceGift: document.getElementById("santa-place-gift"),

  resumeBtn: document.getElementById("resume-btn"),
  pauseRetryBtn: document.getElementById("pause-retry-btn"),
  pauseMenuBtn: document.getElementById("pause-menu-btn"),

  winSubtitle: document.getElementById("win-subtitle"),
  winStars: document.getElementById("win-stars"),
  winCorrect: document.getElementById("win-correct"),
  winNoise: document.getElementById("win-noise"),
  winTime: document.getElementById("win-time"),
  critGifts: document.getElementById("crit-gifts"),
  critNoise: document.getElementById("crit-noise"),
  critNoiseLabel: document.getElementById("crit-noise-label"),
  critTime: document.getElementById("crit-time"),
  critTimeLabel: document.getElementById("crit-time-label"),
  winPeak: document.getElementById("win-peak"),
  winScore: document.getElementById("win-score"),
  winNextPreview: document.getElementById("win-next-preview"),
  winStarHint: document.getElementById("win-star-hint"),
  winRetryBtn: document.getElementById("win-retry-btn"),
  nextLevelBtn: document.getElementById("next-level-btn"),

  incDelivered: document.getElementById("inc-delivered"),
  incRemaining: document.getElementById("inc-remaining"),
  incScore: document.getElementById("inc-score"),
  incMenuBtn: document.getElementById("inc-menu-btn"),
  incRetryBtn: document.getElementById("inc-retry-btn"),

  gameoverReason: document.getElementById("gameover-reason"),
  failDelivered: document.getElementById("fail-delivered"),
  failTime: document.getElementById("fail-time"),
  failPeak: document.getElementById("fail-peak"),
  overMenuBtn: document.getElementById("over-menu-btn"),
  overRetryBtn: document.getElementById("over-retry-btn"),

  animatedFamilyStage: document.getElementById("animated-family-stage"),
  familyFrameClosed: document.getElementById("family-frame-closed"),
  familyFrameBlink: document.getElementById("family-frame-blink"),
  victoryTitle: document.getElementById("victory-title"),
  victoryQuote: document.getElementById("victory-quote"),

  victoryStarsText: document.getElementById("victory-stars-text"),
  victoryAccuracy: document.getElementById("victory-accuracy"),
  victoryScore: document.getElementById("victory-score"),
  victoryTime: document.getElementById("victory-time"),
  victoryMenuBtn: document.getElementById("victory-menu-btn"),
  victoryReplayBtn: document.getElementById("victory-replay-btn"),
};

const state = {
  mode: "menu", // menu | playing | paused | won | incomplete | lost | victory
  levelIndex: 0,
  elapsedSeconds: 0,
  timeLeft: 90,
  lowTimeWarned: false,
  lastLowTickSec: -1,
  finishingLevel: false,
  levelScore: 0,
  combo: 0,
  noise: 0,
  peakNoise: 0,
  deliveredCount: 0,
  correctFirstTry: 0,
  totalGifts: 0,
  pointerSpeed: 0,
  activeDrag: null,
  lastRippleTime: 0,
  lastCreakTime: 0,
  lastCatTime: 0,
  lastEmberHitTime: 0,
  lastStatusKey: "",
  lastFrameTime: 0,
  lastWakeReason: "Moving too fast made too much noise!",

  levelStars: [0, 0, 0],
  levelScores: [0, 0, 0],
  levelTimes: [0, 0, 0],
  levelCorrectCounts: [0, 0, 0],
  levelGiftTotals: [4, 5, 6],
  levelMistakes: [0, 0, 0],
  currentLevelMistakes: 0,

  stirPhase: "calm",
  stirTimer: 12,
  freezeDuration: 2,
  freezeFailed: false,

  // Sleeping ambient animation timers
  nextCalmShiftTimer: 6.5,
  nextCatPurrTimer: 5.0,

  // Level-specific twist state
  treeSpots: [],
  boards: [],
  boardToggleTimer: 4.0,
  activeBoardGroup: 0, // alternating boards on Level 3

  embers: [],
  emberSpawnTimer: 2.2,

  catRestlessTimer: 7.0,
  catRestlessActive: false,

  wishCooldown: 4.0,
  activeWish: null,
  wishCollectedLevel: 0,
  slumberTimer: 0,

  // Silent Mode snowflake power-up
  snowflakeCooldown: 7.0,
  activeSnowflake: null,
  silentTimer: 0,
  silentDuration: NOISE_CONFIG.silentDuration,

  // Articulated anime Santa Claus state
  santa: {
    x: SANTA_HOME.x,
    y: SANTA_HOME.y,
    targetX: SANTA_HOME.x,
    targetY: SANTA_HOME.y,
    facingLeft: false,
    stridePhase: 0,
    placingTimer: 0, // >0 while kneeling to place a gift under the tree
    returning: false,
  },
};

function layoutStage() {
  const vw = window.visualViewport ? window.visualViewport.width : window.innerWidth;
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
  const hudEl = document.querySelector(".game-hud");
  const hudH = hudEl && dom.gameScreen.classList.contains("active") ? Math.ceil(hudEl.getBoundingClientRect().height) : 70;
  document.documentElement.style.setProperty("--hud-h", `${hudH}px`);

  const isPortrait = vw < vh;
  const isCompactMobile = isPortrait || vh <= 520 || vw <= 900;

  let scale;
  let verticalOffset = 0;

  if (isCompactMobile) {
    // Keep 100% of gifts, Santa, cat, boards, embers & tree visible on phones/tablets!
    const padX = isPortrait ? 8 : 6;
    const reserveTop = hudH + (isPortrait ? 8 : 2);
    const reserveBottom = isPortrait ? 92 : 34;
    const availW = Math.max(240, vw - padX * 2);
    const availH = Math.max(160, vh - reserveTop - reserveBottom);
    scale = Math.min(availW / STAGE_W, availH / STAGE_H);
    verticalOffset = Math.round((reserveTop - reserveBottom) / 2);
    dom.stage.classList.add("fitted");
  } else {
    // Full-bleed cover scaling on desktop/laptop screens
    scale = Math.max(vw / STAGE_W, vh / STAGE_H);
    dom.stage.classList.remove("fitted");
  }

  dom.stage.style.width = `${STAGE_W}px`;
  dom.stage.style.height = `${STAGE_H}px`;
  dom.stage.style.transform = `translate3d(0, ${verticalOffset}px, 0) scale(${scale.toFixed(4)})`;
}

function enterFullscreen() {
  const docEl = document.documentElement;
  if (!document.fullscreenElement && docEl.requestFullscreen) {
    docEl.requestFullscreen().catch(() => {});
  }
}

function formatTime(totalSeconds) {
  const whole = Math.floor(totalSeconds);
  const mins = Math.floor(whole / 60);
  const secs = whole % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function clientToStage(clientX, clientY) {
  const rect = dom.stage.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_W,
    y: ((clientY - rect.top) / rect.height) * STAGE_H,
  };
}

function placeElementAt(el, x, y) {
  el.style.left = `${(x / STAGE_W) * 100}%`;
  el.style.top = `${(y / STAGE_H) * 100}%`;
}

function isInsideEllipse(x, y, zone, pad = 0) {
  const rx = zone.rx + pad;
  const ry = zone.ry + pad;
  const dx = (x - zone.cx) / rx;
  const dy = (y - zone.cy) / ry;
  return dx * dx + dy * dy <= 1;
}

function isInsideTreeZone(x, y) {
  return isInsideEllipse(x, y, TREE_DROP_ZONE);
}

function spawnRipple(x, y, isLoud = false) {
  const el = document.createElement("div");
  el.className = isLoud ? "sound-ripple loud" : "sound-ripple";
  el.style.width = isLoud ? "54px" : "36px";
  el.style.height = isLoud ? "54px" : "36px";
  placeElementAt(el, x, y);
  dom.fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 580);
}

function spawnSparkles(x, y, count = 10) {
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "sparkle-dot";
    el.style.background = i % 2 === 0 ? "#ffd86b" : "#fff6e6";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 32 + Math.random() * 44;
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    placeElementAt(el, x, y);
    dom.fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 750);
  }
}

function spawnFloatText(x, y, text, kind = "good") {
  const el = document.createElement("span");
  el.className = `float-text ${kind}`;
  el.textContent = text;
  placeElementAt(el, x, y);
  dom.fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 980);
}

function showLevelToast(message) {
  dom.levelToast.textContent = message;
  dom.levelToast.classList.remove("hidden");
  dom.levelToast.style.animation = "none";
  void dom.levelToast.offsetWidth;
  dom.levelToast.style.animation = "";
}

function showComboBadge(combo) {
  if (combo < 2) {
    dom.comboBadge.classList.add("hidden");
    return;
  }
  dom.comboBadge.textContent = `x${combo} Quiet Streak`;
  dom.comboBadge.classList.remove("hidden");
}

/* --------------------------------------------------------------------------
   6. ARTICULATED ANIME SANTA CLAUS MOVEMENT & LEG ANIMATION
   -------------------------------------------------------------------------- */
function updateSanta(dt) {
  const s = state.santa;

  if (s.placingTimer > 0) {
    s.placingTimer = Math.max(0, s.placingTimer - dt);
    dom.santaActor.classList.add("placing");
    dom.santaLegBack.style.transform = "rotate(0deg)";
    dom.santaLegFront.style.transform = "rotate(0deg)";
    dom.santaBodyBob.style.transform = "translateY(0px)";
    if (s.placingTimer === 0) {
      dom.santaActor.classList.remove("placing");
      dom.santaPlaceGift.innerHTML = "";
      s.returning = true;
      s.targetX = SANTA_HOME.x;
      s.targetY = SANTA_HOME.y;
    }
    placeElementAt(dom.santaActor, s.x, s.y);
    return;
  }

  dom.santaActor.classList.remove("placing");

  // Follow target smoothly: while carrying, target tracks slightly behind the gift
  const dx = s.targetX - s.x;
  const dy = s.targetY - s.y;
  const dist = Math.hypot(dx, dy);

  let speed = 0;
  if (dist > 2) {
    const moveRate = state.activeDrag ? 11.5 : 4.2;
    const step = Math.min(dist, dist * Math.min(1, moveRate * dt) + (state.activeDrag ? 40 : 120) * dt);
    s.x += (dx / dist) * step;
    s.y += (dy / dist) * step;
    speed = step / Math.max(dt, 0.008);

    if (Math.abs(dx) > 4) {
      s.facingLeft = dx < 0;
    }
    if (!state.activeDrag && s.returning && dist < 12) {
      s.returning = false;
      s.facingLeft = false;
    }
  }

  // Clamp Santa cleanly to walkable room floor (sized for larger 196x246 rig)
  s.x = Math.max(84, Math.min(STAGE_W - 84, s.x));
  s.y = Math.max(440, Math.min(STAGE_H - 12, s.y));

  dom.santaActor.classList.toggle("facing-left", s.facingLeft);
  placeElementAt(dom.santaActor, s.x, s.y);

  // Smooth swinging leg animation synced to real walking movement!
  if (speed > 26) {
    const cadence = Math.min(14, 5 + speed * 0.02);
    s.stridePhase += dt * cadence;
    const swing = Math.sin(s.stridePhase) * 24;
    const lift = Math.abs(Math.sin(s.stridePhase)) * 5.5;
    dom.santaLegBack.style.transform = `rotate(${-swing}deg)`;
    dom.santaLegFront.style.transform = `rotate(${swing}deg)`;
    dom.santaBodyBob.style.transform = `translateY(${-lift}px) rotate(${Math.sin(s.stridePhase * 0.5) * 1.6}deg)`;
  } else {
    // Gentle settled standing idle breathing
    s.stridePhase += dt * 1.8;
    dom.santaLegBack.style.transform = "rotate(0deg)";
    dom.santaLegFront.style.transform = "rotate(0deg)";
    dom.santaBodyBob.style.transform = `translateY(${Math.sin(s.stridePhase) * 1.5}px)`;
  }
}

/* --------------------------------------------------------------------------
   7. DRAG & DROP + CAT, BOARDS, EMBERS & GOLDEN STARS
   -------------------------------------------------------------------------- */
function attachGiftListeners(el, giftObj) {
  el.addEventListener("pointerdown", (e) => {
    if (state.mode !== "playing" || giftObj.delivered || state.activeDrag) return;
    e.preventDefault();
    AudioEngine.init();
    AudioEngine.playPickup();

    // Cancel kneeling pose if user immediately picks up the next gift
    state.santa.placingTimer = 0;
    state.santa.returning = false;
    dom.santaActor.classList.remove("placing");
    dom.santaPlaceGift.innerHTML = "";

    const pos = clientToStage(e.clientX, e.clientY);
    const touchOffsetY = e.pointerType === "touch" ? -26 : 0;
    state.activeDrag = {
      giftObj,
      el,
      pointerId: e.pointerId,
      touchOffsetY,
      lastX: pos.x,
      lastY: pos.y + touchOffsetY,
      lastTime: performance.now(),
    };
    el.setPointerCapture(e.pointerId);
    el.classList.remove("waiting");
    el.classList.add("in-hands");

    // Put the grand gift right inside Santa's outstretched white-gloved hands (with its name tag)!
    dom.santaCarriedGift.innerHTML = buildGrandGiftBodySVG(giftObj) + buildGiftTagMarkup(giftObj);
    state.santa.targetX = giftObj.x;
    state.santa.targetY = Math.max(440, giftObj.y + 52);

    // Highlight the matching family member's spot beneath the Christmas tree
    state.treeSpots.forEach((s) => {
      s.el.classList.toggle("target-match", !s.filled && s.recipient === giftObj.recipient);
    });

    dom.dropZoneRing.classList.add("visible");
    dom.coachHint.classList.add("hidden");
  });

  el.addEventListener("pointermove", (e) => {
    const drag = state.activeDrag;
    if (!drag || drag.pointerId !== e.pointerId || state.mode !== "playing") return;
    e.preventDefault();

    const now = performance.now();
    const pos = clientToStage(e.clientX, e.clientY);
    const clampedX = Math.max(54, Math.min(STAGE_W - 54, pos.x));
    const clampedY = Math.max(330, Math.min(STAGE_H - 36, pos.y + drag.touchOffsetY));

    const dt = Math.max(0.008, (now - drag.lastTime) / 1000);
    const dist = Math.hypot(clampedX - drag.lastX, clampedY - drag.lastY);
    const instantSpeed = dist / dt;
    state.pointerSpeed = state.pointerSpeed * 0.55 + instantSpeed * 0.45;

    drag.lastX = clampedX;
    drag.lastY = clampedY;
    drag.lastTime = now;
    drag.giftObj.x = clampedX;
    drag.giftObj.y = clampedY;
    placeElementAt(drag.el, clampedX, clampedY);

    // Santa walks carrying the gift at his hands offset!
    const handOffset = state.santa.facingLeft ? 56 : -56;
    state.santa.targetX = clampedX + handOffset;
    state.santa.targetY = Math.max(440, Math.min(STAGE_H - 12, clampedY + 56));

    dom.dropZoneRing.classList.toggle("hovered", isInsideTreeZone(clampedX, clampedY));

    checkWishStarPickup(clampedX, clampedY);
    checkSnowflakePickup(clampedX, clampedY);
    checkCatCollision(clampedX, clampedY, now);
    checkCreakyBoards(clampedX, clampedY, now);
    checkEmberCollision(clampedX, clampedY, now);

    // Sound ripple when dragging too fast for this gift type (suppressed visually if Silent Mode is active)
    const limit = getGiftSpeedLimit(drag.giftObj);
    if (state.silentTimer <= 0 && state.pointerSpeed > limit && now - state.lastRippleTime > 180) {
      const loud = state.pointerSpeed > limit * 1.85;
      spawnRipple(clampedX, clampedY, loud);
      state.lastRippleTime = now;
      if (drag.giftObj.type === "jingle") {
        AudioEngine.playJingle();
        spawnFloatText(clampedX, clampedY - 40, "JINGLE!", "bad");
      }
    }
  });

  function finishDrag(e) {
    const drag = state.activeDrag;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const { giftObj, el } = drag;
    el.classList.remove("in-hands");
    dom.santaCarriedGift.innerHTML = "";
    dom.dropZoneRing.classList.remove("visible", "hovered");
    state.treeSpots.forEach((s) => s.el.classList.remove("target-match"));
    if (!state.catRestlessActive) {
      dom.catZoneHint.classList.remove("near", "triggered");
    }
    state.boards.forEach((b) => b.el.classList.remove("active-creak"));
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);

    if (state.pointerSpeed > NOISE_CONFIG.fastDropSpeed && state.mode === "playing" && state.silentTimer <= 0) {
      const isHeavy = giftObj.type === "heavy";
      addNoise(isHeavy ? NOISE_CONFIG.heavyThud : NOISE_CONFIG.normalThud);
      AudioEngine.playThud(isHeavy);
      spawnRipple(giftObj.x, giftObj.y, true);
      spawnFloatText(giftObj.x, giftObj.y - 38, isHeavy ? "BIG THUD!" : "THUD!", "bad");
      state.lastWakeReason = isHeavy
        ? "That heavy gift hit the floor too hard!"
        : "Dropping the gift too fast woke the family up!";
    }

    const nearestSpot = findNearestOpenTreeSpot(giftObj.x, giftObj.y);
    if (state.mode === "playing" && nearestSpot && (isInsideTreeZone(giftObj.x, giftObj.y) || nearestSpot.dist <= 86)) {
      if (nearestSpot.spot.recipient === giftObj.recipient) {
        deliverGift(giftObj, el, nearestSpot.spot);
      } else {
        handleWrongSpotDrop(giftObj, el, nearestSpot.spot);
      }
    } else if (!giftObj.delivered) {
      el.classList.add("waiting");
      state.santa.returning = true;
      state.santa.targetX = SANTA_HOME.x;
      state.santa.targetY = SANTA_HOME.y;
    }

    state.activeDrag = null;
    state.pointerSpeed = 0;
  }

  el.addEventListener("pointerup", finishDrag);
  el.addEventListener("pointercancel", finishDrag);
}

function getGiftSpeedLimit(giftObj) {
  if (giftObj.type === "jingle") return NOISE_CONFIG.jingleGentleSpeed;
  if (giftObj.type === "heavy") return NOISE_CONFIG.heavyGentleSpeed;
  if (giftObj.type === "starlight") return NOISE_CONFIG.starlightGentleSpeed;
  return NOISE_CONFIG.baseGentleSpeed;
}

function checkCatCollision(x, y, now) {
  const extraPad = state.catRestlessActive ? 34 : 8;
  const near = isInsideEllipse(x, y, CAT_ZONE, extraPad + 36);
  const touching = isInsideEllipse(x, y, CAT_ZONE, extraPad);
  dom.catZoneHint.classList.toggle("near", near && !touching && !state.catRestlessActive);
  dom.catZoneHint.classList.toggle("triggered", touching);

  if (touching && now - state.lastCatTime > 640) {
    state.lastCatTime = now;
    addNoise(state.catRestlessActive ? NOISE_CONFIG.catTouchNoise + 6 : NOISE_CONFIG.catTouchNoise);
    state.combo = 0;
    showComboBadge(0);
    AudioEngine.playCatMeow();
    spawnRipple(CAT_ZONE.cx, CAT_ZONE.cy, true);
    spawnFloatText(CAT_ZONE.cx, CAT_ZONE.cy - 44, "MEOW!", "bad");
    state.lastWakeReason = state.catRestlessActive
      ? "Santa brushed past the restless cat!"
      : "You disturbed the sleeping cat on the green rug!";
  }
}

function checkCreakyBoards(x, y, now) {
  let triggered = false;
  for (const b of state.boards) {
    // Level 3 alternating quiet boards are completely silent!
    if (b.isQuiet) {
      b.el.classList.remove("active-creak");
      continue;
    }
    const inside = Math.abs(x - b.x) < b.w / 2 + 12 && Math.abs(y - b.y) < b.h / 2 + 12;
    b.el.classList.toggle("active-creak", inside);
    if (inside) triggered = true;
  }
  if (triggered && now - state.lastCreakTime > 480) {
    state.lastCreakTime = now;
    addNoise(14);
    state.combo = 0;
    showComboBadge(0);
    AudioEngine.playCreak();
    spawnRipple(x, y, true);
    spawnFloatText(x, y - 42, "CREAK!", "bad");
    state.lastWakeReason = "A creaky floorboard gave you away!";
  }
}

function checkEmberCollision(x, y, now) {
  if (!state.embers.length) return;
  let hit = false;
  for (const e of state.embers) {
    if (e.phase !== "hot") continue;
    const dx = (x - e.x) / 36;
    const dy = (y - e.y) / 24;
    if (dx * dx + dy * dy <= 1) hit = true;
  }
  if (hit && now - state.lastEmberHitTime > 600) {
    state.lastEmberHitTime = now;
    addNoise(NOISE_CONFIG.emberTouchNoise);
    state.combo = 0;
    showComboBadge(0);
    AudioEngine.playEmberPop();
    spawnRipple(x, y, true);
    spawnFloatText(x, y - 40, "SIZZLE!", "bad");
    state.lastWakeReason = "Hot fireplace embers popped loudly!";
  }
}

function findNearestOpenTreeSpot(x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const s of state.treeSpots) {
    if (s.filled) continue;
    const d = Math.hypot(x - s.x, y - s.y);
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return best ? { spot: best, dist: bestDist } : null;
}

function handleWrongSpotDrop(giftObj, el, wrongSpot) {
  giftObj.hadMistake = true;
  state.currentLevelMistakes += 1;
  state.combo = 0;
  showComboBadge(0);

  wrongSpot.el.classList.remove("wrong-flash");
  void wrongSpot.el.offsetWidth;
  wrongSpot.el.classList.add("wrong-flash");
  setTimeout(() => wrongSpot.el.classList.remove("wrong-flash"), 650);

  const rightSpot = state.treeSpots.find((s) => s.recipient === giftObj.recipient && !s.filled);
  if (rightSpot) {
    rightSpot.el.classList.add("target-match");
    setTimeout(() => {
      if (!state.activeDrag || state.activeDrag.giftObj.recipient !== rightSpot.recipient) {
        rightSpot.el.classList.remove("target-match");
      }
    }, 950);
  }

  addNoise(NOISE_CONFIG.wrongSpotNoise);
  state.lastWakeReason = `Mixing up ${giftObj.recipient}'s gift tag woke the family up!`;
  AudioEngine.playWrongSpot();
  spawnRipple(wrongSpot.x, wrongSpot.y, true);
  spawnFloatText(wrongSpot.x, wrongSpot.y - 44, `Wrong tag! For ${giftObj.recipient}`, "bad");

  // Gently bounce the gift back to its home spot on the left pickup mat
  giftObj.x = giftObj.homeX;
  giftObj.y = giftObj.homeY;
  placeElementAt(el, giftObj.homeX, giftObj.homeY);
  el.classList.add("waiting");
  state.santa.returning = true;
  state.santa.targetX = SANTA_HOME.x;
  state.santa.targetY = SANTA_HOME.y;
}

function deliverGift(giftObj, el, spot) {
  giftObj.delivered = true;
  spot.filled = true;
  spot.el.classList.remove("target-match");
  spot.el.classList.add("filled");

  giftObj.x = spot.x;
  giftObj.y = spot.y - 8;

  // Hide the dropped gift briefly while Santa kneels and places it beneath the tree!
  el.style.opacity = "0";
  placeElementAt(el, giftObj.x, giftObj.y);

  // Move Santa neatly beside the landing spot & trigger kneeling placement pose
  state.santa.facingLeft = false;
  state.santa.x = spot.x - 66;
  state.santa.y = Math.min(STAGE_H - 12, spot.y + 22);
  state.santa.targetX = state.santa.x;
  state.santa.targetY = state.santa.y;
  state.santa.placingTimer = 0.62;
  dom.santaPlaceGift.innerHTML = buildGrandGiftBodySVG(giftObj);
  dom.santaActor.classList.add("placing");

  const isFinalGift = state.deliveredCount + 1 >= state.totalGifts;
  if (isFinalGift) state.finishingLevel = true;

  // Reveal placed grand gift beneath the tree as Santa finishes setting it down
  setTimeout(() => {
    if (giftObj.delivered) {
      el.style.opacity = "";
      el.classList.add("delivered");
      spawnSparkles(spot.x, spot.y - 14, 14);
    }
    if (isFinalGift && state.mode === "playing") {
      handleLevelComplete();
    }
  }, 560);

  if (state.noise < 55) state.combo += 1;
  else state.combo = 1;

  const isFirstTry = !giftObj.hadMistake;
  if (isFirstTry) state.correctFirstTry += 1;

  const slumberMult = state.slumberTimer > 0 ? 2 : 1;
  const matchBonus = isFirstTry ? 100 : 60;
  const typeBonus = giftObj.type === "jingle" ? 80 : giftObj.type === "heavy" ? 60 : giftObj.type === "starlight" ? 100 : 0;
  const points = (150 + matchBonus + typeBonus + (state.combo - 1) * 50) * slumberMult;
  state.levelScore += points;

  addNoise(-8);
  const label = isFirstTry
    ? `Matched ${giftObj.recipient}! +${points}${slumberMult > 1 ? " x2" : ""}`
    : `Placed +${points}${slumberMult > 1 ? " x2" : ""}`;
  spawnFloatText(spot.x, spot.y - 46, label, "good");
  showComboBadge(state.combo);
  AudioEngine.playCorrectMatch();
  AudioEngine.playDeliver();

  state.deliveredCount += 1;
  updateHud();
}

/* --------------------------------------------------------------------------
   8. LEVEL-SPECIFIC MECHANICS (Embers, Restless Cat, Alternating Boards,
      Golden Stars & Level 3 Deep Slumber)
   -------------------------------------------------------------------------- */
function updateEmbers(dt) {
  const level = LEVELS[state.levelIndex];
  if (!level.hasEmbers) return;

  state.emberSpawnTimer -= dt;
  if (state.emberSpawnTimer <= 0 && state.embers.length < 2) {
    state.emberSpawnTimer = level.emberInterval;
    const occupied = new Set(state.embers.map((e) => e.slotIdx));
    const free = level.emberSlots.map((_, idx) => idx).filter((idx) => !occupied.has(idx));
    if (free.length > 0) {
      const slotIdx = free[Math.floor(Math.random() * free.length)];
      const raw = level.emberSlots[slotIdx];
      const el = document.createElement("div");
      el.className = "ember-spot warning";
      el.textContent = "SPARK";
      placeElementAt(el, raw.x, raw.y);
      dom.embersLayer.appendChild(el);
      state.embers.push({ slotIdx, x: raw.x, y: raw.y, phase: "warning", timer: 1.25, el });
    }
  }

  for (let i = state.embers.length - 1; i >= 0; i--) {
    const e = state.embers[i];
    e.timer -= dt;
    if (e.phase === "warning" && e.timer <= 0) {
      e.phase = "hot";
      e.timer = 2.6;
      e.el.classList.remove("warning");
      e.el.classList.add("hot");
      e.el.textContent = "HOT";
    } else if (e.phase === "hot" && e.timer <= 0) {
      e.el.remove();
      state.embers.splice(i, 1);
    }
  }

  if (state.activeDrag) {
    checkEmberCollision(state.activeDrag.giftObj.x, state.activeDrag.giftObj.y, performance.now());
  }
}

function updateRestlessCat(dt) {
  const level = LEVELS[state.levelIndex];
  if (!level.restlessCat) return;

  state.catRestlessTimer -= dt;
  if (!state.catRestlessActive && state.catRestlessTimer <= 0) {
    state.catRestlessActive = true;
    state.catRestlessTimer = level.catRestlessDur;
    dom.catZoneHint.classList.add("restless");
    spawnFloatText(CAT_ZONE.cx, CAT_ZONE.cy - 44, "Cat stirring...", "bad");
    AudioEngine.playCatMeow();
  } else if (state.catRestlessActive && state.catRestlessTimer <= 0) {
    state.catRestlessActive = false;
    state.catRestlessTimer = level.catRestlessInterval;
    dom.catZoneHint.classList.remove("restless");
  }
}

function updateAlternatingBoards(dt) {
  const level = LEVELS[state.levelIndex];
  if (!level.alternatingBoards) return;

  state.boardToggleTimer -= dt;
  if (state.boardToggleTimer <= 0) {
    state.boardToggleTimer = level.boardToggleSec;
    state.activeBoardGroup = state.activeBoardGroup === 0 ? 1 : 0;
    applyBoardStates();
  }
}

function applyBoardStates() {
  const level = LEVELS[state.levelIndex];
  state.boards.forEach((b) => {
    const isQuiet = level.alternatingBoards && b.group !== state.activeBoardGroup;
    b.isQuiet = isQuiet;
    b.el.classList.toggle("board-quiet", isQuiet);
    b.el.textContent = isQuiet ? "QUIET" : "CREAK";
  });
}

function spawnWishStar() {
  if (state.activeWish) return;
  const x = 350 + Math.random() * 380;
  const y = 320 + Math.random() * 145;
  const el = document.createElement("div");
  el.className = "wish-star";
  el.innerHTML = WISH_STAR_SVG;
  placeElementAt(el, x, y);
  dom.wishLayer.appendChild(el);
  state.activeWish = {
    x,
    y,
    vx: (Math.random() < 0.5 ? -1 : 1) * 28,
    vy: (Math.random() - 0.5) * 18,
    life: 8.5,
    el,
  };
}

function checkWishStarPickup(x, y) {
  if (!state.activeWish) return;
  const dWish = Math.hypot(x - state.activeWish.x, y - state.activeWish.y);
  if (dWish < 60) {
    collectWishStar();
  }
}

function collectWishStar() {
  if (!state.activeWish) return;
  const { x, y, el } = state.activeWish;
  el.remove();
  state.activeWish = null;
  state.wishCooldown = LEVELS[state.levelIndex].starlightSlumber ? 4.2 : 6.0;

  state.levelScore += 100;
  addNoise(-18);
  spawnSparkles(x, y, 12);

  if (LEVELS[state.levelIndex].starlightSlumber) {
    state.wishCollectedLevel += 1;
    dom.hudWishCount.textContent = `${Math.min(3, state.wishCollectedLevel)} / 3`;
    if (state.wishCollectedLevel >= 3) {
      state.wishCollectedLevel = 0;
      state.slumberTimer = 6.5;
      dom.slumberVignette.classList.add("active");
      dom.slumberBadge.classList.remove("hidden");
      dom.hudWishCount.textContent = "0 / 3";
      spawnFloatText(x, y - 28, "DEEP SLUMBER!", "calm");
      AudioEngine.playSlumber();
      return;
    }
  }

  spawnFloatText(x, y - 24, "Calm -18% · +100", "calm");
  AudioEngine.playWish();
}

function clearWishStar() {
  if (state.activeWish) {
    state.activeWish.el.remove();
    state.activeWish = null;
  }
}

function updateWishStar(dt) {
  if (!state.activeWish) {
    state.wishCooldown -= dt;
    if (state.wishCooldown <= 0) spawnWishStar();
    return;
  }
  const w = state.activeWish;
  w.life -= dt;
  w.x += w.vx * dt;
  w.y += w.vy * dt;
  if (w.x < 330 || w.x > 750) w.vx *= -1;
  if (w.y < 300 || w.y > 475) w.vy *= -1;
  placeElementAt(w.el, w.x, w.y);

  if (state.activeDrag) {
    checkWishStarPickup(state.activeDrag.giftObj.x, state.activeDrag.giftObj.y);
  }

  if (state.activeWish && w.life <= 0) {
    clearWishStar();
    state.wishCooldown = 5.5;
  }
}

/* Silent Mode Power-Up Snowflakes (tap/click OR brush with a gift!) */
function spawnSnowflake() {
  if (state.activeSnowflake) return;
  const x = 310 + Math.random() * 440;
  const y = 300 + Math.random() * 140;
  const el = document.createElement("button");
  el.type = "button";
  el.className = "silent-snowflake";
  el.setAttribute("aria-label", "Collect Silent Mode Snowflake");
  el.title = "Silent Mode Snowflake — zero noise for 6 seconds!";
  el.innerHTML = SILENT_SNOWFLAKE_SVG;
  placeElementAt(el, x, y);

  el.addEventListener("pointerdown", (e) => {
    if (state.mode !== "playing") return;
    e.preventDefault();
    e.stopPropagation();
    AudioEngine.init();
    collectSnowflake();
  });

  dom.snowflakeLayer.appendChild(el);
  state.activeSnowflake = {
    x,
    y,
    vx: (Math.random() < 0.5 ? -1 : 1) * 22,
    vy: (Math.random() - 0.5) * 14,
    life: 9.5,
    el,
  };
}

function checkSnowflakePickup(x, y) {
  if (!state.activeSnowflake) return;
  const d = Math.hypot(x - state.activeSnowflake.x, y - state.activeSnowflake.y);
  if (d < 64) {
    collectSnowflake();
  }
}

function collectSnowflake() {
  if (!state.activeSnowflake) return;
  const { x, y, el } = state.activeSnowflake;
  el.remove();
  state.activeSnowflake = null;
  state.snowflakeCooldown = 12.5 + Math.random() * 3.5;

  state.silentTimer = Math.min(NOISE_CONFIG.silentMaxDuration, state.silentTimer + NOISE_CONFIG.silentDuration);
  state.silentDuration = Math.max(NOISE_CONFIG.silentDuration, state.silentTimer);
  state.levelScore += 75;

  dom.silentVignette.classList.add("active");
  dom.silentBadge.classList.remove("hidden");
  dom.santaActor.classList.add("silent-active");
  updateSilentBadgeUI();

  spawnSparkles(x, y, 14);
  spawnFloatText(x, y - 28, "SILENT MODE! 6s", "calm");
  AudioEngine.playSilentActivate();
}

function clearSnowflake() {
  if (state.activeSnowflake) {
    state.activeSnowflake.el.remove();
    state.activeSnowflake = null;
  }
}

function resetSilentMode() {
  state.silentTimer = 0;
  state.silentDuration = NOISE_CONFIG.silentDuration;
  dom.silentVignette.classList.remove("active");
  dom.silentBadge.classList.add("hidden");
  dom.santaActor.classList.remove("silent-active");
}

function updateSilentBadgeUI() {
  dom.silentCountdown.textContent = `${state.silentTimer.toFixed(1)}s`;
  const pct = Math.max(0, Math.min(100, (state.silentTimer / Math.max(1, state.silentDuration)) * 100));
  dom.silentBarFill.style.width = `${pct}%`;
}

function updateSnowflake(dt) {
  if (state.silentTimer > 0) {
    state.silentTimer = Math.max(0, state.silentTimer - dt);
    updateSilentBadgeUI();
    if (state.silentTimer === 0) {
      resetSilentMode();
      AudioEngine.playSilentEnd();
      spawnFloatText(state.santa.x, state.santa.y - 120, "Silent Mode ended", "calm");
    }
  }

  if (!state.activeSnowflake) {
    state.snowflakeCooldown -= dt;
    if (state.snowflakeCooldown <= 0) spawnSnowflake();
    return;
  }

  const sf = state.activeSnowflake;
  sf.life -= dt;
  sf.x += sf.vx * dt;
  sf.y += sf.vy * dt;
  if (sf.x < 290 || sf.x > 770) sf.vx *= -1;
  if (sf.y < 275 || sf.y > 460) sf.vy *= -1;
  placeElementAt(sf.el, sf.x, sf.y);

  if (state.activeDrag) {
    checkSnowflakePickup(state.activeDrag.giftObj.x, state.activeDrag.giftObj.y);
  }

  if (state.activeSnowflake && sf.life <= 0) {
    clearSnowflake();
    state.snowflakeCooldown = 9.0;
  }
}

/* Organic sleeping animations: occasional calm shifts & cat ear-twitch/purr */
function updateSleepingBehavior(dt) {
  if (state.noise < NOISE_CONFIG.microStirThreshold && state.stirPhase === "calm") {
    state.nextCalmShiftTimer -= dt;
    if (state.nextCalmShiftTimer <= 0) {
      state.nextCalmShiftTimer = 5.5 + Math.random() * 4.5;
      dom.sceneBreathing.classList.remove("calm-shift");
      void dom.sceneBreathing.offsetWidth;
      dom.sceneBreathing.classList.add("calm-shift");
      setTimeout(() => dom.sceneBreathing.classList.remove("calm-shift"), 1150);
    }
  }

  if (dom.catSleepMotion && !state.catRestlessActive) {
    state.nextCatPurrTimer -= dt;
    if (state.nextCatPurrTimer <= 0) {
      state.nextCatPurrTimer = 4.6 + Math.random() * 4.4;
      const shouldTwitch = Math.random() < 0.45;
      dom.catSleepMotion.classList.add("purring");
      if (shouldTwitch) dom.catSleepMotion.classList.add("twitch");
      setTimeout(() => {
        dom.catSleepMotion.classList.remove("purring", "twitch");
      }, 1550);
    }
  }
}

function resetStirCycle() {
  const level = LEVELS[state.levelIndex];
  state.stirPhase = "calm";
  state.stirTimer = level.stirInterval;
  state.freezeFailed = false;
  dom.freezeBanner.classList.add("hidden");
  dom.freezeBanner.classList.remove("freeze-active");
  dom.freezeVignette.classList.remove("active");
}

function updateStirEvents(dt) {
  // Deep Slumber pauses stirring alerts temporarily!
  if (state.slumberTimer > 0) return;

  const level = LEVELS[state.levelIndex];
  state.stirTimer -= dt;

  if (state.stirPhase === "calm") {
    if (state.stirTimer <= 0) {
      state.stirPhase = "warning";
      state.stirTimer = level.stirWarnSec;
      dom.freezeBannerText.textContent = "THE FAMILY IS STIRRING — GET READY";
      dom.freezeBanner.classList.remove("hidden", "freeze-active");
      AudioEngine.playStirWarning();
    }
    return;
  }

  if (state.stirPhase === "warning") {
    dom.freezeBarFill.style.width = `${Math.max(0, (state.stirTimer / level.stirWarnSec) * 100)}%`;
    if (state.stirTimer <= 0) {
      state.stirPhase = "freeze";
      state.stirTimer = level.freezeSec;
      state.freezeDuration = level.freezeSec;
      state.freezeFailed = false;
      dom.freezeBannerText.textContent = "FREEZE — HOLD STILL";
      dom.freezeBanner.classList.add("freeze-active");
      dom.freezeVignette.classList.add("active");
      AudioEngine.playFreezeCue();
    }
    return;
  }

  if (state.stirPhase === "freeze") {
    dom.freezeBarFill.style.width = `${Math.max(0, (state.stirTimer / state.freezeDuration) * 100)}%`;

    if (state.activeDrag && state.pointerSpeed > 65) {
      addNoise(44 * dt);
      state.freezeFailed = true;
      state.lastWakeReason = "You moved while the family was stirring!";
      if (Math.random() < 0.12) {
        spawnFloatText(state.activeDrag.giftObj.x, state.activeDrag.giftObj.y - 36, "HOLD STILL!", "bad");
      }
    }

    if (state.stirTimer <= 0) {
      if (!state.freezeFailed) {
        addNoise(-15);
        state.levelScore += 150;
        spawnSparkles(330, 320, 10);
        spawnFloatText(330, 260, "So Quiet! -15% · +150", "calm");
        AudioEngine.playCalmSuccess();
      }
      resetStirCycle();
    }
  }
}

/* --------------------------------------------------------------------------
   9. CORE GAME LOOP & HUD
   -------------------------------------------------------------------------- */
function addNoise(amount) {
  // Silent Mode blocks ALL noise increases while still letting noise calm down!
  if (amount > 0 && state.silentTimer > 0) return;
  const scaled = amount > 0 && state.slumberTimer > 0 ? amount * 0.45 : amount;
  state.noise = Math.max(0, Math.min(100, state.noise + scaled));
  if (state.noise > state.peakNoise) state.peakNoise = state.noise;
}

function updateSleeperMood() {
  const g = dom.sleeperGroup;
  g.classList.remove("mood-sleepy", "mood-micro", "mood-stirring", "mood-danger", "mood-awake");
  dom.sceneBreathing.classList.remove("fast-breath", "danger-breath");

  const isAwake = state.mode === "lost" || state.noise >= 100;
  const isDanger = !isAwake && state.slumberTimer <= 0 && state.noise >= NOISE_CONFIG.dangerThreshold;
  const isStirring =
    !isAwake &&
    !isDanger &&
    state.slumberTimer <= 0 &&
    (state.stirPhase !== "calm" || state.noise >= NOISE_CONFIG.stirThreshold);
  const isMicro =
    !isAwake &&
    !isDanger &&
    !isStirring &&
    state.slumberTimer <= 0 &&
    state.noise >= NOISE_CONFIG.microStirThreshold;

  if (isAwake) {
    g.classList.add("mood-awake");
  } else if (isDanger) {
    g.classList.add("mood-danger");
    dom.sceneBreathing.classList.add("danger-breath");
  } else if (isStirring) {
    g.classList.add("mood-stirring");
    dom.sceneBreathing.classList.add("fast-breath");
  } else if (isMicro) {
    g.classList.add("mood-micro");
    dom.sceneBreathing.classList.add("fast-breath");
  } else {
    g.classList.add("mood-sleepy");
  }

  dom.sceneStirring.classList.toggle("visible", isStirring || isDanger);
  dom.sceneAwake.classList.toggle("visible", isAwake);
  dom.sceneBreathing.classList.toggle("paused-breath", isAwake || isStirring || isDanger);
  dom.highNoiseAlert.classList.toggle("hidden", !isDanger || state.silentTimer > 0 || state.mode !== "playing");
}

function setStatusBadge(key, label) {
  if (state.lastStatusKey === key) return;
  state.lastStatusKey = key;
  dom.noiseStatusText.textContent = label;
  dom.noiseStatusText.classList.remove("warn", "danger", "freeze", "slumber");
  dom.noiseStatusIcon.classList.remove("warn", "danger", "freeze", "slumber");
  dom.noiseStatusIcon.innerHTML = STATUS_ICONS[key] || STATUS_ICONS.sleep;
  if (key !== "sleep") {
    dom.noiseStatusText.classList.add(key);
    dom.noiseStatusIcon.classList.add(key);
  }
}

function updateHud() {
  const level = LEVELS[state.levelIndex];
  dom.hudLevel.textContent = `${level.id} / ${LEVELS.length}`;
  dom.hudGifts.textContent = `${state.deliveredCount} / ${state.totalGifts}`;
  dom.hudTimer.textContent = formatTime(Math.max(0, Math.ceil(state.timeLeft)));
  dom.hudTimerBox.classList.toggle("timer-low", state.timeLeft <= 15 && state.mode === "playing" && !state.finishingLevel);
  dom.hudScore.textContent = String(state.levelScore);

  dom.noisePercent.textContent = `${Math.round(state.noise)}%`;
  dom.noiseFill.style.width = `${state.noise}%`;

  if (state.silentTimer > 0) {
    setStatusBadge("freeze", "Silent Mode");
    dom.dangerVignette.classList.remove("active");
  } else if (state.slumberTimer > 0) {
    setStatusBadge("slumber", "Deep Slumber");
    dom.dangerVignette.classList.remove("active");
  } else if (state.stirPhase === "freeze") {
    setStatusBadge("freeze", "Freeze");
  } else if (state.noise >= NOISE_CONFIG.dangerThreshold) {
    setStatusBadge("danger", "About to Wake!");
    dom.dangerVignette.classList.add("active");
  } else if (state.noise >= NOISE_CONFIG.stirThreshold || state.stirPhase === "warning") {
    setStatusBadge("warn", "Stirring");
    dom.dangerVignette.classList.remove("active");
  } else {
    setStatusBadge("sleep", "Fast Asleep");
    dom.dangerVignette.classList.remove("active");
  }

  updateSleeperMood();
}

function gameLoop(now) {
  const dt = Math.min(0.05, (now - state.lastFrameTime) / 1000);
  state.lastFrameTime = now;

  if (state.mode === "playing") {
    state.pointerSpeed = Math.max(0, state.pointerSpeed - 520 * dt);

    if (!state.finishingLevel) {
      state.elapsedSeconds += dt;
      state.timeLeft = Math.max(0, state.timeLeft - dt);

      const wholeLeft = Math.ceil(state.timeLeft);
      if (wholeLeft <= 15 && !state.lowTimeWarned) {
        state.lowTimeWarned = true;
        AudioEngine.playTimeLow();
        spawnFloatText(STAGE_W / 2, 160, "15 seconds left!", "bad");
      }
      if (wholeLeft <= 5 && wholeLeft > 0 && wholeLeft !== state.lastLowTickSec) {
        state.lastLowTickSec = wholeLeft;
        AudioEngine.playTimeLow();
      }
    }

    if (state.slumberTimer > 0) {
      state.slumberTimer = Math.max(0, state.slumberTimer - dt);
      if (state.slumberTimer === 0) {
        dom.slumberVignette.classList.remove("active");
        dom.slumberBadge.classList.add("hidden");
      }
    }

    if (state.activeDrag) {
      const limit = getGiftSpeedLimit(state.activeDrag.giftObj);
      if (state.activeDrag.giftObj.type === "starlight" && state.pointerSpeed <= limit) {
        addNoise(-22 * dt);
      } else if (state.pointerSpeed > limit) {
        const excess = state.pointerSpeed - limit;
        const mult = state.activeDrag.giftObj.type === "jingle" ? NOISE_CONFIG.jingleRiseMult : 1;
        addNoise(excess * NOISE_CONFIG.riseFactor * mult * dt);
        state.lastWakeReason =
          state.activeDrag.giftObj.type === "jingle"
            ? "The bell gift rang too loudly!"
            : "Dragging too fast made too much noise!";
      } else {
        addNoise(-NOISE_CONFIG.decayWhileHolding * dt);
      }
    } else {
      addNoise(-NOISE_CONFIG.decayWhileIdle * dt);
    }

    if (state.noise >= NOISE_CONFIG.dangerThreshold && state.silentTimer <= 0) {
      AudioEngine.playWarning();
    }

    updateSanta(dt);
    updateEmbers(dt);
    updateRestlessCat(dt);
    updateAlternatingBoards(dt);
    updateStirEvents(dt);
    updateWishStar(dt);
    updateSnowflake(dt);
    updateSleepingBehavior(dt);

    if (state.noise >= 100 && !state.finishingLevel) {
      handleWakeUp();
    } else if (state.timeLeft <= 0 && !state.finishingLevel) {
      handleIncompleteDelivery();
    }

    updateHud();
  }

  requestAnimationFrame(gameLoop);
}

/* --------------------------------------------------------------------------
   10. SCREENS, LEVEL LOADING, WIN / VICTORY DIALOGUE & BINDINGS
   -------------------------------------------------------------------------- */
let victoryTypeTimer = null;
let victoryBlinkTimer = null;
let victoryBlinkOffTimer = null;

function setFamilyMouth(frame) {
  if (!dom.familyFrameClosed) return;
  dom.familyFrameClosed.classList.toggle("active", frame === "closed");
}

function setFamilyBlink(isClosed) {
  if (!dom.familyFrameBlink) return;
  dom.familyFrameBlink.classList.toggle("active", isClosed);
}

function stopVictoryAnimation() {
  if (victoryTypeTimer) {
    clearTimeout(victoryTypeTimer);
    victoryTypeTimer = null;
  }
  if (victoryBlinkTimer) {
    clearTimeout(victoryBlinkTimer);
    victoryBlinkTimer = null;
  }
  if (victoryBlinkOffTimer) {
    clearTimeout(victoryBlinkOffTimer);
    victoryBlinkOffTimer = null;
  }
  if (dom.animatedFamilyStage) dom.animatedFamilyStage.classList.remove("talking");
  setFamilyMouth("open");
  setFamilyBlink(false);
}

function startVictoryAnimation() {
  stopVictoryAnimation();
  const fullLine = "“We got all our gifts! Thank you, Santa — Merry Christmas from our whole family!”";
  if (dom.victoryQuote) dom.victoryQuote.textContent = "";
  if (dom.animatedFamilyStage) dom.animatedFamilyStage.classList.add("talking");

  let index = 0;
  let mouthTick = 0;

  const scheduleBlink = () => {
    const delay = 2200 + Math.random() * 1900;
    victoryBlinkTimer = setTimeout(() => {
      if (state.mode !== "victory") return;
      setFamilyBlink(true);
      victoryBlinkOffTimer = setTimeout(() => {
        setFamilyBlink(false);
        if (state.mode === "victory") scheduleBlink();
      }, 220);
    }, delay);
  };

  const stepType = () => {
    if (state.mode !== "victory") return;
    if (index < fullLine.length) {
      const ch = fullLine[index];
      index += 1;
      if (dom.victoryQuote) dom.victoryQuote.textContent = fullLine.slice(0, index);

      const isPause = ch === "!" || ch === "," || ch === "—" || ch === " ";
      if (isPause) {
        setFamilyMouth("closed");
      } else {
        const frames = ["open", "closed", "open", "closed"];
        setFamilyMouth(frames[mouthTick % frames.length]);
        mouthTick += 1;
      }

      const nextDelay = ch === "!" || ch === "—" ? 210 : ch === "," ? 140 : 42;
      victoryTypeTimer = setTimeout(stepType, nextDelay);
    } else {
      if (dom.animatedFamilyStage) dom.animatedFamilyStage.classList.remove("talking");
      setFamilyMouth("open");
      victoryTypeTimer = null;
    }
  };

  setFamilyMouth("closed");
  victoryTypeTimer = setTimeout(stepType, 180);
  scheduleBlink();
}

function hideAllOverlays() {
  stopVictoryAnimation();
  dom.howtoOverlay.classList.add("hidden");
  dom.pauseOverlay.classList.add("hidden");
  dom.winOverlay.classList.add("hidden");
  dom.incompleteOverlay.classList.add("hidden");
  dom.gameoverOverlay.classList.add("hidden");
  dom.victoryOverlay.classList.add("hidden");
}

function showScreen(screenName) {
  const inGame = screenName === "game";
  dom.startScreen.classList.toggle("active", !inGame);
  dom.gameScreen.classList.toggle("active", inGame);
  document.body.classList.toggle("in-game", inGame);
  AudioEngine.setTrack(inGame ? "game" : "menu");
  if (inGame) {
    layoutStage();
    requestAnimationFrame(layoutStage);
  }
}

function loadLevel(index) {
  state.levelIndex = index;
  const level = LEVELS[index];

  state.elapsedSeconds = 0;
  state.timeLeft = level.timeLimit;
  state.lowTimeWarned = false;
  state.lastLowTickSec = -1;
  state.finishingLevel = false;
  state.levelScore = 0;
  state.combo = 0;
  state.noise = 0;
  state.peakNoise = 0;
  state.deliveredCount = 0;
  state.correctFirstTry = 0;
  state.currentLevelMistakes = 0;
  state.totalGifts = level.gifts.length;
  state.pointerSpeed = 0;
  state.activeDrag = null;
  state.wishCooldown = 3.8;
  state.wishCollectedLevel = 0;
  state.snowflakeCooldown = 6.5;
  state.slumberTimer = 0;
  state.emberSpawnTimer = 1.6;
  state.catRestlessTimer = 6.5;
  state.catRestlessActive = false;
  state.nextCalmShiftTimer = 5.8 + Math.random() * 3.2;
  state.nextCatPurrTimer = 4.6 + Math.random() * 3.4;
  state.boardToggleTimer = level.boardToggleSec || 4.0;
  state.activeBoardGroup = 0;
  state.mode = "playing";
  state.lastStatusKey = "";
  state.lastWakeReason = "Moving too fast woke the family up!";

  // Reset Santa at home beside the left mat
  state.santa = {
    x: SANTA_HOME.x,
    y: SANTA_HOME.y,
    targetX: SANTA_HOME.x,
    targetY: SANTA_HOME.y,
    facingLeft: false,
    stridePhase: 0,
    placingTimer: 0,
    returning: false,
  };
  dom.santaActor.classList.remove("placing", "facing-left", "silent-active");
  dom.santaCarriedGift.innerHTML = "";
  dom.santaPlaceGift.innerHTML = "";
  placeElementAt(dom.santaActor, SANTA_HOME.x, SANTA_HOME.y);

  // Switch distinct room lighting class per level
  dom.stage.classList.remove("level-1", "level-2", "level-3");
  dom.stage.classList.add(`level-${level.id}`);
  dom.hudStarsChip.classList.toggle("hidden", !level.starlightSlumber);
  dom.hudWishCount.textContent = "0 / 3";
  dom.hudTimerBox.classList.remove("timer-low");

  hideAllOverlays();
  clearWishStar();
  clearSnowflake();
  resetSilentMode();
  resetStirCycle();
  showComboBadge(0);
  dom.slumberBadge.classList.add("hidden");
  dom.slumberVignette.classList.remove("active");
  dom.highNoiseAlert.classList.add("hidden");
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.catZoneHint.classList.remove("near", "triggered", "restless");
  dom.dangerVignette.classList.remove("active");
  dom.sceneBreathing.classList.remove("calm-shift", "fast-breath", "danger-breath");
  if (dom.catSleepMotion) dom.catSleepMotion.classList.remove("purring", "twitch");
  dom.fxLayer.innerHTML = "";
  dom.giftsLayer.innerHTML = "";
  dom.boardsLayer.innerHTML = "";
  dom.embersLayer.innerHTML = "";
  dom.treeSpotsLayer.innerHTML = "";
  state.embers = [];

  dom.coachHint.textContent = level.hint;
  dom.coachHint.classList.remove("hidden");
  showLevelToast(level.introBanner);

  // Spawn floorboards
  state.boards = level.creakyBoards.map((raw) => {
    const el = document.createElement("div");
    el.className = "creaky-board";
    el.textContent = "CREAK";
    el.style.width = `${(raw.w / STAGE_W) * 100}%`;
    el.style.height = `${(raw.h / STAGE_H) * 100}%`;
    placeElementAt(el, raw.x, raw.y);
    dom.boardsLayer.appendChild(el);
    return { ...raw, isQuiet: false, el };
  });
  applyBoardStates();

  // Spawn personalised family recipient pads beneath the Christmas tree
  state.treeSpots = level.gifts.map((raw) => {
    const el = document.createElement("div");
    el.className = "tree-spot";
    el.dataset.recipient = raw.recipient;
    el.innerHTML = `<span class="tree-spot-tag">${raw.recipient}</span>`;
    placeElementAt(el, raw.spotX, raw.spotY);
    dom.treeSpotsLayer.appendChild(el);
    return { recipient: raw.recipient, x: raw.spotX, y: raw.spotY, filled: false, el };
  });

  // Spawn grand luxury gift boxes cleanly spaced on the left mat with unique name tags
  level.gifts.forEach((raw) => {
    const giftObj = { ...raw, homeX: raw.x, homeY: raw.y, delivered: false, hadMistake: false };
    const el = document.createElement("div");
    el.className = "gift-item waiting";
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `${raw.type} gift for ${raw.recipient}`);
    el.innerHTML = buildGiftSVG(giftObj);
    placeElementAt(el, giftObj.x, giftObj.y);
    attachGiftListeners(el, giftObj);
    dom.giftsLayer.appendChild(el);
  });

  showScreen("game");
  updateHud();
}

function pauseGame() {
  if (state.mode !== "playing") return;
  state.mode = "paused";
  state.activeDrag = null;
  state.pointerSpeed = 0;
  dom.santaCarriedGift.innerHTML = "";
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.catZoneHint.classList.remove("near", "triggered");
  dom.highNoiseAlert.classList.add("hidden");
  state.treeSpots.forEach((s) => s.el.classList.remove("target-match"));
  dom.pauseOverlay.classList.remove("hidden");
}

function resumeGame() {
  if (state.mode !== "paused") return;
  state.mode = "playing";
  state.lastFrameTime = performance.now();
  dom.pauseOverlay.classList.add("hidden");
}

function handleLevelComplete() {
  state.mode = "won";
  state.finishingLevel = false;
  clearWishStar();
  clearSnowflake();
  resetSilentMode();
  dom.freezeBanner.classList.add("hidden");
  dom.freezeVignette.classList.remove("active");
  dom.slumberVignette.classList.remove("active");
  dom.slumberBadge.classList.add("hidden");
  dom.highNoiseAlert.classList.add("hidden");
  dom.hudTimerBox.classList.remove("timer-low");

  const level = LEVELS[state.levelIndex];
  const time = state.elapsedSeconds;
  const finalNoise = Math.round(state.noise);
  const peak = Math.round(state.peakNoise);

  const metGifts = state.correctFirstTry === state.totalGifts;
  const metNoise = finalNoise <= level.starFinalNoise;
  const metTime = time <= level.starTimeFast;
  const metCount = (metGifts ? 1 : 0) + (metNoise ? 1 : 0) + (metTime ? 1 : 0);
  const stars = Math.max(1, metCount);

  const prevStars = state.levelStars[state.levelIndex];
  state.levelStars[state.levelIndex] = Math.max(prevStars, stars);
  state.levelScores[state.levelIndex] = Math.max(state.levelScores[state.levelIndex], state.levelScore);
  state.levelTimes[state.levelIndex] = time;
  state.levelCorrectCounts[state.levelIndex] = Math.max(
    state.levelCorrectCounts[state.levelIndex],
    state.correctFirstTry
  );
  state.levelGiftTotals[state.levelIndex] = state.totalGifts;
  state.levelMistakes[state.levelIndex] =
    prevStars === 0
      ? state.currentLevelMistakes
      : Math.min(state.levelMistakes[state.levelIndex], state.currentLevelMistakes);

  dom.winSubtitle.textContent = `Level ${level.id}: “${level.name}” cleared!`;

  // Re-trigger sequential star pop-in animation
  dom.winStars.querySelectorAll(".star").forEach((el, idx) => {
    el.classList.remove("earned");
    if (idx < stars) {
      void el.offsetWidth;
      el.classList.add("earned");
    }
  });

  dom.winCorrect.textContent = `${state.correctFirstTry} / ${state.totalGifts}`;
  dom.winNoise.textContent = `${finalNoise}%`;
  dom.winTime.textContent = formatTime(time);
  dom.winPeak.textContent = `${peak}%`;
  dom.winScore.textContent = String(state.levelScore);

  dom.critGifts.classList.toggle("met", metGifts);
  dom.critNoise.classList.toggle("met", metNoise);
  dom.critTime.classList.toggle("met", metTime);
  dom.critNoiseLabel.textContent = `Final noise kept at or below ${level.starFinalNoise}%`;
  dom.critTimeLabel.textContent = `Finished within ${level.starTimeFast}s target`;

  dom.winNextPreview.textContent = level.nextPreview || "";
  dom.winNextPreview.classList.toggle("hidden", !level.nextPreview);
  dom.winStarHint.textContent =
    stars === 3
      ? "Flawless 3-star whisper delivery!"
      : "Meet all 3 criteria above to earn 3 golden stars.";

  dom.nextLevelBtn.textContent =
    state.levelIndex < LEVELS.length - 1 ? "Next Level" : "See Ending";

  AudioEngine.playWin();
  dom.winOverlay.classList.remove("hidden");
}

function showFinalVictory() {
  state.mode = "victory";
  hideAllOverlays();
  const totalStars = state.levelStars.reduce((a, b) => a + b, 0);
  const totalCorrect = state.levelCorrectCounts.reduce((a, b) => a + b, 0);
  const totalAllGifts = state.levelGiftTotals.reduce((a, b) => a + b, 0);
  const totalMistakes = state.levelMistakes.reduce((a, b) => a + b, 0);
  const isPerfectRun = totalMistakes === 0 && totalCorrect === totalAllGifts;
  const perfectBonus = isPerfectRun ? 300 : 0;
  const totalScore = state.levelScores.reduce((a, b) => a + b, 0) + perfectBonus;
  const totalTime = state.levelTimes.reduce((a, b) => a + b, 0);

  if (dom.victoryTitle) {
    dom.victoryTitle.textContent = isPerfectRun ? "Perfect Delivery!" : "Great Delivery!";
  }
  if (dom.victoryAccuracy) {
    dom.victoryAccuracy.textContent = `${totalCorrect} / ${totalAllGifts}`;
  }
  dom.victoryStarsText.textContent = `${totalStars} / ${LEVELS.length * 3} Stars`;
  dom.victoryScore.textContent = String(totalScore);
  dom.victoryTime.textContent = formatTime(totalTime);
  AudioEngine.playWin();
  dom.victoryOverlay.classList.remove("hidden");
  startVictoryAnimation();
}

function handleIncompleteDelivery() {
  state.mode = "incomplete";
  state.timeLeft = 0;
  state.activeDrag = null;
  dom.santaCarriedGift.innerHTML = "";
  clearWishStar();
  clearSnowflake();
  resetSilentMode();
  dom.freezeBanner.classList.add("hidden");
  dom.freezeVignette.classList.remove("active");
  dom.slumberVignette.classList.remove("active");
  dom.slumberBadge.classList.add("hidden");
  dom.highNoiseAlert.classList.add("hidden");
  dom.hudTimerBox.classList.remove("timer-low");
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.catZoneHint.classList.remove("near", "triggered", "restless");
  state.treeSpots.forEach((s) => s.el.classList.remove("target-match"));

  const remaining = Math.max(0, state.totalGifts - state.deliveredCount);
  dom.incDelivered.textContent = `${state.deliveredCount} / ${state.totalGifts}`;
  dom.incRemaining.textContent = String(remaining);
  dom.incScore.textContent = String(state.levelScore);

  updateHud();
  AudioEngine.playIncomplete();
  dom.incompleteOverlay.classList.remove("hidden");
}

function handleWakeUp() {
  state.mode = "lost";
  state.noise = 100;
  state.activeDrag = null;
  dom.santaCarriedGift.innerHTML = "";
  clearWishStar();
  clearSnowflake();
  resetSilentMode();
  dom.freezeBanner.classList.add("hidden");
  dom.freezeVignette.classList.remove("active");
  dom.slumberVignette.classList.remove("active");
  dom.slumberBadge.classList.add("hidden");
  dom.highNoiseAlert.classList.add("hidden");
  dom.hudTimerBox.classList.remove("timer-low");
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.catZoneHint.classList.remove("near", "triggered", "restless");
  state.treeSpots.forEach((s) => s.el.classList.remove("target-match"));

  dom.gameoverReason.textContent = state.lastWakeReason;
  dom.failDelivered.textContent = `${state.deliveredCount} / ${state.totalGifts}`;
  dom.failTime.textContent = formatTime(Math.max(0, Math.ceil(state.timeLeft)));
  dom.failPeak.textContent = `${Math.round(state.peakNoise)}%`;

  updateHud();
  AudioEngine.playWake();
  dom.gameoverOverlay.classList.remove("hidden");
}

function returnToMenu() {
  state.mode = "menu";
  state.activeDrag = null;
  state.finishingLevel = false;
  dom.santaCarriedGift.innerHTML = "";
  clearWishStar();
  clearSnowflake();
  resetSilentMode();
  hideAllOverlays();
  dom.dangerVignette.classList.remove("active");
  dom.freezeVignette.classList.remove("active");
  dom.slumberVignette.classList.remove("active");
  dom.slumberBadge.classList.add("hidden");
  dom.freezeBanner.classList.add("hidden");
  dom.highNoiseAlert.classList.add("hidden");
  dom.hudTimerBox.classList.remove("timer-low");
  showScreen("start");
}

function updateMuteButtonsUI(isMuted) {
  [dom.muteBtn, dom.hudMuteBtn].forEach((btn) => {
    if (!btn) return;
    btn.classList.toggle("muted", isMuted);
    const label = btn.querySelector(".mute-label");
    if (label) label.textContent = isMuted ? "Muted" : "Sound On";
    btn.setAttribute("aria-pressed", String(isMuted));
  });
}

function startFreshGame() {
  enterFullscreen();
  AudioEngine.init("game");
  state.levelStars = [0, 0, 0];
  state.levelScores = [0, 0, 0];
  state.levelTimes = [0, 0, 0];
  state.levelCorrectCounts = [0, 0, 0];
  state.levelGiftTotals = LEVELS.map((l) => l.gifts.length);
  state.levelMistakes = [0, 0, 0];
  state.currentLevelMistakes = 0;
  loadLevel(0);
}

function bindEvents() {
  const unlockOnce = () => {
    if (!AudioEngine.unlocked) AudioEngine.init();
  };
  window.addEventListener("pointerdown", unlockOnce, { once: true });
  window.addEventListener("keydown", unlockOnce, { once: true });
  window.addEventListener("resize", layoutStage);
  window.addEventListener("orientationchange", () => setTimeout(layoutStage, 120));
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", layoutStage);
  }
  document.addEventListener("fullscreenchange", layoutStage);

  const onMuteToggle = () => {
    updateMuteButtonsUI(AudioEngine.toggleMute());
  };
  dom.muteBtn.addEventListener("click", onMuteToggle);
  dom.hudMuteBtn.addEventListener("click", onMuteToggle);

  dom.startBtn.addEventListener("click", startFreshGame);

  dom.howtoBtn.addEventListener("click", () => {
    AudioEngine.init();
    dom.howtoOverlay.classList.remove("hidden");
  });
  dom.howtoCloseBtn.addEventListener("click", () => dom.howtoOverlay.classList.add("hidden"));
  dom.howtoPlayBtn.addEventListener("click", startFreshGame);

  dom.retryHudBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.pauseBtn.addEventListener("click", pauseGame);
  dom.resumeBtn.addEventListener("click", resumeGame);
  dom.pauseRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.pauseMenuBtn.addEventListener("click", returnToMenu);

  dom.winRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.nextLevelBtn.addEventListener("click", () => {
    if (state.levelIndex + 1 < LEVELS.length) loadLevel(state.levelIndex + 1);
    else showFinalVictory();
  });

  dom.incRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.incMenuBtn.addEventListener("click", returnToMenu);

  dom.overRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.overMenuBtn.addEventListener("click", returnToMenu);

  dom.victoryMenuBtn.addEventListener("click", returnToMenu);
  dom.victoryReplayBtn.addEventListener("click", startFreshGame);

  window.addEventListener("keydown", (e) => {
    if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      if (state.mode === "playing") pauseGame();
      else if (state.mode === "paused") resumeGame();
      else if (!dom.howtoOverlay.classList.contains("hidden")) dom.howtoOverlay.classList.add("hidden");
    }
  });
}

initSnowfall();
layoutStage();
AudioEngine.activeTrack = "menu";
bindEvents();
state.lastFrameTime = performance.now();
requestAnimationFrame(gameLoop);
