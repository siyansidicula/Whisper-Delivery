/* ==========================================================================
   WHISPER DELIVERY — Full 3-Level Cozy Anime Christmas Game
   Sections:
     1. Settings & 3 Escalating Levels (Gifts, Creaky Boards, Stirring)
     2. Web Audio API Music Box & Sound Effects
     3. Snowfall + Dreamy Warm Bokeh Canvas
     4. Gift SVG Builder & Type Badges
     5. Game State & Visual FX Helpers
     6. Mouse & Touch Drag-and-Drop (with Gift Types & Creaky Boards)
     7. Game Loop (Noise, Stirring/FREEZE Events, Wish Stars, Timer)
     8. Screens, Scoring, Stars & Final Victory
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   1. SETTINGS & 3 ESCALATING LEVELS
   Logical stage coordinates are always 1000 x 600.
   -------------------------------------------------------------------------- */
const STAGE_W = 1120;
const STAGE_H = 630;

const TREE_DROP_ZONE = {
  cx: 862,
  cy: 530,
  rx: 174,
  ry: 64,
};

const NOISE_CONFIG = {
  baseGentleSpeed: 220, // Safe speed for normal gifts
  jingleGentleSpeed: 150, // Jingle gifts ring if moved faster than this!
  heavyGentleSpeed: 235, // Heavy gifts glide comfortably...
  riseFactor: 0.085,
  jingleRiseMult: 1.55,
  decayWhileHolding: 16,
  decayWhileIdle: 24,
  fastDropSpeed: 400,
  normalThud: 12,
  heavyThud: 24, // ...but thud loudly if dropped fast!
  stirThreshold: 55,
  dangerThreshold: 80,
};

const TREE_LAND_SPOTS = [
  { x: 786, y: 528 },
  { x: 938, y: 526 },
  { x: 862, y: 548 },
  { x: 816, y: 556 },
  { x: 912, y: 554 },
  { x: 862, y: 514 },
];

const LEVELS = [
  {
    id: 1,
    name: "Midnight Whisper",
    hint: "Tip: Avoid the glowing creaky board & freeze on blue alerts!",
    starTimeFast: 42,
    starTimeGood: 65,
    starPeakQuiet: 78,
    stirInterval: 15.0,
    stirWarnSec: 1.8,
    freezeSec: 2.0,
    creakyBoards: [
      { x: 522, y: 530, w: 122, h: 42 },
    ],
    gifts: [
      { id: "1a", type: "normal", x: 108, y: 532, boxColor: "#e03131", lidColor: "#ff5c5c", ribbonColor: "#ffd86b", stripe: "cross" },
      { id: "1b", type: "normal", x: 168, y: 556, boxColor: "#2b6e50", lidColor: "#3f916c", ribbonColor: "#ff5c5c", stripe: "cross" },
      { id: "1c", type: "jingle", x: 222, y: 526, boxColor: "#f4c44e", lidColor: "#ffe082", ribbonColor: "#c92a37", stripe: "dot" },
      { id: "1d", type: "normal", x: 160, y: 510, boxColor: "#638cb8", lidColor: "#89b2de", ribbonColor: "#fff3c4", stripe: "dot" },
    ],
  },
  {
    id: 2,
    name: "Creaky Hallway",
    hint: "Watch the zigzag creaky planks — and move slowly with 🔔 gifts!",
    starTimeFast: 54,
    starTimeGood: 80,
    starPeakQuiet: 82,
    stirInterval: 11.5,
    stirWarnSec: 1.6,
    freezeSec: 2.2,
    creakyBoards: [
      { x: 428, y: 500, w: 120, h: 40 },
      { x: 572, y: 574, w: 124, h: 40 },
      { x: 672, y: 486, w: 112, h: 38 },
    ],
    gifts: [
      { id: "2a", type: "normal", x: 96, y: 536, boxColor: "#e03131", lidColor: "#ff5c5c", ribbonColor: "#ffd86b", stripe: "cross" },
      { id: "2b", type: "jingle", x: 152, y: 562, boxColor: "#f4c44e", lidColor: "#ffe082", ribbonColor: "#c92a37", stripe: "dot" },
      { id: "2c", type: "heavy", x: 214, y: 544, boxColor: "#783f32", lidColor: "#9c5644", ribbonColor: "#ffd86b", stripe: "cross" },
      { id: "2d", type: "jingle", x: 128, y: 506, boxColor: "#638cb8", lidColor: "#89b2de", ribbonColor: "#fff3c4", stripe: "dot" },
      { id: "2e", type: "normal", x: 190, y: 506, boxColor: "#2b6e50", lidColor: "#3f916c", ribbonColor: "#ff5c5c", stripe: "cross" },
    ],
  },
  {
    id: 3,
    name: "Silent Starlight",
    hint: "Final night! Catch golden Wish Stars to keep her dreaming!",
    starTimeFast: 68,
    starTimeGood: 95,
    starPeakQuiet: 85,
    stirInterval: 9.2,
    stirWarnSec: 1.5,
    freezeSec: 2.4,
    creakyBoards: [
      { x: 392, y: 530, w: 114, h: 40 },
      { x: 522, y: 472, w: 120, h: 38 },
      { x: 576, y: 582, w: 122, h: 38 },
      { x: 686, y: 524, w: 110, h: 38 },
    ],
    gifts: [
      { id: "3a", type: "jingle", x: 96, y: 542, boxColor: "#f4c44e", lidColor: "#ffe082", ribbonColor: "#c92a37", stripe: "dot" },
      { id: "3b", type: "heavy", x: 150, y: 564, boxColor: "#783f32", lidColor: "#9c5644", ribbonColor: "#ffd86b", stripe: "cross" },
      { id: "3c", type: "normal", x: 208, y: 558, boxColor: "#e03131", lidColor: "#ff5c5c", ribbonColor: "#fff3c4", stripe: "cross" },
      { id: "3d", type: "jingle", x: 120, y: 506, boxColor: "#638cb8", lidColor: "#89b2de", ribbonColor: "#ffd86b", stripe: "dot" },
      { id: "3e", type: "heavy", x: 178, y: 512, boxColor: "#2b6e50", lidColor: "#3f916c", ribbonColor: "#ffd86b", stripe: "cross" },
      { id: "3f", type: "normal", x: 234, y: 518, boxColor: "#b84562", lidColor: "#d96a86", ribbonColor: "#fff3c4", stripe: "dot" },
    ],
  },
];

/* --------------------------------------------------------------------------
   2. WEB AUDIO API — Original Gentle Christmas Music Box + SFX
   -------------------------------------------------------------------------- */
const AudioEngine = {
  ctx: null,
  masterGain: null,
  musicGain: null,
  sfxGain: null,
  muted: false,
  started: false,
  musicTimer: null,
  noteIndex: 0,
  lastWarningTime: 0,
  lastJingleTime: 0,

  melody: [
    523.25, 0, 659.25, 587.33, 523.25, 0, 440.0, 0,
    466.16, 0, 587.33, 523.25, 466.16, 0, 392.0, 0,
    440.0, 523.25, 659.25, 0, 698.46, 0, 587.33, 0,
    523.25, 0, 392.0, 440.0, 349.23, 0, 0, 0,
  ],
  bass: [
    174.61, 130.81, 146.83, 196.0,
    233.08, 174.61, 130.81, 174.61,
  ],

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    this.musicGain.gain.value = 0.15;
    this.sfxGain.gain.value = 0.34;
    this.masterGain.gain.value = this.muted ? 0 : 1;

    this.musicGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.started = true;
    this.startMusicLoop();
  },

  setMuted(isMuted) {
    this.muted = isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(isMuted ? 0 : 1, this.ctx.currentTime, 0.04);
    }
  },

  toggleMute() {
    if (!this.started) this.init();
    this.setMuted(!this.muted);
    return this.muted;
  },

  playMusicBoxNote(freq, startTime, duration, volume = 0.24) {
    if (!this.ctx || !freq) return;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.14, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.musicGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  },

  playBassNote(freq, startTime, duration) {
    if (!this.ctx || !freq) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.16, startTime + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(env);
    env.connect(this.musicGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.08);
  },

  startMusicLoop() {
    if (this.musicTimer) return;
    this.musicTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== "running" || this.muted) return;
      const now = this.ctx.currentTime + 0.02;
      const step = this.noteIndex % this.melody.length;
      const freq = this.melody[step];
      if (freq > 0) this.playMusicBoxNote(freq, now, 0.9, 0.24);
      if (step % 4 === 0) {
        const bassFreq = this.bass[Math.floor(step / 4) % this.bass.length];
        this.playBassNote(bassFreq, now, 1.4);
      }
      this.noteIndex += 1;
    }, 360);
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
    this.playTone(210, 92, 0.22, "sawtooth", 0.15, 0);
    this.playTone(270, 145, 0.16, "triangle", 0.15, 0.05);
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
    this.playTone(620, 880, 0.16, "sawtooth", 0.18, 0);
    this.playTone(760, 220, 0.45, "square", 0.16, 0.14);
    this.playTone(180, 90, 0.35, "triangle", 0.25, 0.16);
  },
};

/* --------------------------------------------------------------------------
   3. SNOWFALL + DREAMY WARM GOLDEN BOKEH CANVAS
   -------------------------------------------------------------------------- */
function initSnowfall() {
  const canvas = document.getElementById("snow-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  const flakes = [];
  const FLAKE_COUNT = 78;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createFlake(startRandomY = true) {
    const isBokeh = Math.random() < 0.16;
    return {
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : -18,
      radius: isBokeh ? 6 + Math.random() * 10 : 1.5 + Math.random() * 3.2,
      speedY: isBokeh ? 8 + Math.random() * 14 : 18 + Math.random() * 36,
      driftX: -12 + Math.random() * 24,
      wobble: Math.random() * Math.PI * 2,
      opacity: isBokeh ? 0.08 + Math.random() * 0.14 : 0.35 + Math.random() * 0.55,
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
      f.wobble += dt * 1.3;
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
   4. GIFT SVG ARTWORK BUILDER
   -------------------------------------------------------------------------- */
function buildGiftSVG(gift) {
  const stripeMarkup =
    gift.stripe === "dot"
      ? `<circle cx="24" cy="46" r="3.5" fill="#fff6e6" opacity="0.72" />
         <circle cx="56" cy="54" r="3.5" fill="#fff6e6" opacity="0.72" />
         <circle cx="30" cy="64" r="3" fill="#fff6e6" opacity="0.58" />`
      : `<rect x="12" y="47" width="56" height="8" fill="${gift.ribbonColor}" opacity="0.92" />`;

  const badgeMarkup =
    gift.type === "jingle"
      ? `<span class="gift-badge jingle" title="Jingle Gift — move extra slow!">🔔</span>`
      : gift.type === "heavy"
      ? `<span class="gift-badge heavy" title="Heavy Gift — set down softly!">📦</span>`
      : "";

  return `
    <svg viewBox="0 0 80 80" aria-hidden="true">
      <ellipse cx="40" cy="72" rx="28" ry="6" fill="#1d050c" opacity="0.35" />
      <rect x="12" y="32" width="56" height="40" rx="6" fill="${gift.boxColor}" stroke="#22050d" stroke-width="4" />
      <path d="M54 34 L66 34 L66 66 Q66 70 62 70 L54 70 Z" fill="#000000" opacity="0.16" />
      ${stripeMarkup}
      <rect x="34" y="32" width="12" height="40" fill="${gift.ribbonColor}" stroke="#22050d" stroke-width="3" />
      <rect x="7" y="21" width="66" height="15" rx="5" fill="${gift.lidColor}" stroke="#22050d" stroke-width="4" />
      <rect x="34" y="21" width="12" height="15" fill="${gift.ribbonColor}" stroke="#22050d" stroke-width="3" />
      <rect x="14" y="25" width="14" height="4" rx="2" fill="#ffffff" opacity="0.45" />
      <path d="M40 21 C24 3, 12 10, 18 20 C22 25, 34 23, 40 21 Z" fill="${gift.ribbonColor}" stroke="#22050d" stroke-width="3.5" stroke-linejoin="round" />
      <path d="M40 21 C56 3, 68 10, 62 20 C58 25, 46 23, 40 21 Z" fill="${gift.ribbonColor}" stroke="#22050d" stroke-width="3.5" stroke-linejoin="round" />
      <circle cx="40" cy="20" r="5.5" fill="${gift.ribbonColor}" stroke="#22050d" stroke-width="3" />
    </svg>
    ${badgeMarkup}
  `;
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
  gameoverOverlay: document.getElementById("gameover-overlay"),
  victoryOverlay: document.getElementById("victory-overlay"),

  muteBtn: document.getElementById("mute-btn"),
  startBtn: document.getElementById("start-btn"),
  howtoBtn: document.getElementById("howto-btn"),
  howtoCloseBtn: document.getElementById("howto-close-btn"),
  howtoPlayBtn: document.getElementById("howto-play-btn"),

  hudLevel: document.getElementById("hud-level"),
  hudGifts: document.getElementById("hud-gifts"),
  hudTimer: document.getElementById("hud-timer"),
  hudScore: document.getElementById("hud-score"),
  noiseStatusText: document.getElementById("noise-status-text"),
  noisePercent: document.getElementById("noise-percent"),
  noiseFill: document.getElementById("noise-fill"),
  retryHudBtn: document.getElementById("retry-hud-btn"),
  pauseBtn: document.getElementById("pause-btn"),

  stage: document.getElementById("game-stage"),
  boardsLayer: document.getElementById("boards-layer"),
  wishLayer: document.getElementById("wish-layer"),
  giftsLayer: document.getElementById("gifts-layer"),
  fxLayer: document.getElementById("fx-layer"),
  dropZoneRing: document.getElementById("drop-zone-ring"),
  dangerVignette: document.getElementById("danger-vignette"),
  freezeVignette: document.getElementById("freeze-vignette"),
  freezeBanner: document.getElementById("freeze-banner"),
  freezeBannerText: document.getElementById("freeze-banner-text"),
  freezeBarFill: document.getElementById("freeze-bar-fill"),
  comboBadge: document.getElementById("combo-badge"),
  sleeperGroup: document.getElementById("sleeper-group"),
  faceStirring: document.getElementById("face-patch-stirring"),
  faceAwake: document.getElementById("face-patch-awake"),
  coachHint: document.getElementById("coach-hint"),

  resumeBtn: document.getElementById("resume-btn"),
  pauseRetryBtn: document.getElementById("pause-retry-btn"),
  pauseMenuBtn: document.getElementById("pause-menu-btn"),

  winSubtitle: document.getElementById("win-subtitle"),
  winStars: document.getElementById("win-stars"),
  winTime: document.getElementById("win-time"),
  winPeak: document.getElementById("win-peak"),
  winScore: document.getElementById("win-score"),
  winStarHint: document.getElementById("win-star-hint"),
  winRetryBtn: document.getElementById("win-retry-btn"),
  nextLevelBtn: document.getElementById("next-level-btn"),

  gameoverReason: document.getElementById("gameover-reason"),
  overMenuBtn: document.getElementById("over-menu-btn"),
  overRetryBtn: document.getElementById("over-retry-btn"),

  victoryStarsText: document.getElementById("victory-stars-text"),
  victoryScore: document.getElementById("victory-score"),
  victoryTime: document.getElementById("victory-time"),
  victoryMenuBtn: document.getElementById("victory-menu-btn"),
  victoryReplayBtn: document.getElementById("victory-replay-btn"),
};

const state = {
  mode: "menu", // menu | playing | paused | won | lost | victory
  levelIndex: 0,
  elapsedSeconds: 0,
  levelScore: 0,
  combo: 0,
  noise: 0,
  peakNoise: 0,
  deliveredCount: 0,
  totalGifts: 0,
  pointerSpeed: 0,
  activeDrag: null,
  lastRippleTime: 0,
  lastCreakTime: 0,
  lastFrameTime: 0,
  lastWakeReason: "Moving too fast made too much noise!",

  // Campaign totals across the 3 levels
  levelStars: [0, 0, 0],
  levelScores: [0, 0, 0],
  levelTimes: [0, 0, 0],

  // Stirring / FREEZE mini-challenge state
  stirPhase: "calm", // calm | warning | freeze
  stirTimer: 12,
  freezeDuration: 2,
  freezeFailed: false,

  // Active creaky boards for current level
  boards: [], // [{ x, y, w, h, el }]

  // Floating golden bonus Wish Star
  wishCooldown: 5.5,
  activeWish: null, // { x, y, vx, vy, life, el }
};

/* Helpers */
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

function isInsideTreeZone(x, y) {
  const dx = (x - TREE_DROP_ZONE.cx) / TREE_DROP_ZONE.rx;
  const dy = (y - TREE_DROP_ZONE.cy) / TREE_DROP_ZONE.ry;
  return dx * dx + dy * dy <= 1;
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
  const symbols = ["✦", "★", "❄", "✧"];
  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "sparkle-dot";
    el.textContent = symbols[i % symbols.length];
    el.style.color = i % 2 === 0 ? "#ffd86b" : "#fff6e6";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 34 + Math.random() * 48;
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

function showComboBadge(combo) {
  if (combo < 2) {
    dom.comboBadge.classList.add("hidden");
    return;
  }
  dom.comboBadge.textContent = `×${combo} QUIET COMBO!`;
  dom.comboBadge.classList.remove("hidden");
  // Restart pop animation
  dom.comboBadge.style.animation = "none";
  void dom.comboBadge.offsetWidth;
  dom.comboBadge.style.animation = "";
}

/* --------------------------------------------------------------------------
   6. DRAG & DROP (Mouse + Touch via Pointer Events)
   -------------------------------------------------------------------------- */
function attachGiftListeners(el, giftObj) {
  el.addEventListener("pointerdown", (e) => {
    if (state.mode !== "playing" || giftObj.delivered || state.activeDrag) return;
    e.preventDefault();
    AudioEngine.init();
    AudioEngine.playPickup();

    const pos = clientToStage(e.clientX, e.clientY);
    state.activeDrag = {
      giftObj,
      el,
      pointerId: e.pointerId,
      lastX: pos.x,
      lastY: pos.y,
      lastTime: performance.now(),
    };
    el.setPointerCapture(e.pointerId);
    el.classList.remove("waiting");
    el.classList.add("dragging");
    dom.dropZoneRing.classList.add("visible");
    dom.coachHint.classList.add("hidden");
  });

  el.addEventListener("pointermove", (e) => {
    const drag = state.activeDrag;
    if (!drag || drag.pointerId !== e.pointerId || state.mode !== "playing") return;
    e.preventDefault();

    const now = performance.now();
    const pos = clientToStage(e.clientX, e.clientY);
    const clampedX = Math.max(44, Math.min(STAGE_W - 44, pos.x));
    const clampedY = Math.max(76, Math.min(STAGE_H - 44, pos.y));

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

    dom.dropZoneRing.classList.toggle("hovered", isInsideTreeZone(clampedX, clampedY));

    // Check bonus Wish Star pickup!
    if (state.activeWish) {
      const dWish = Math.hypot(clampedX - state.activeWish.x, clampedY - state.activeWish.y);
      if (dWish < 54) {
        collectWishStar();
      }
    }

    // Check Creaky Floorboard collision!
    checkCreakyBoards(clampedX, clampedY, now);

    // Emit sound ripple when dragging too fast for this gift type
    const limit = getGiftSpeedLimit(drag.giftObj);
    if (state.pointerSpeed > limit && now - state.lastRippleTime > 170) {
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
    el.classList.remove("dragging");
    dom.dropZoneRing.classList.remove("visible", "hovered");
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);

    // Thud if dropped while moving fast (heavier thud for Heavy gifts!)
    if (state.pointerSpeed > NOISE_CONFIG.fastDropSpeed && state.mode === "playing") {
      const isHeavy = giftObj.type === "heavy";
      addNoise(isHeavy ? NOISE_CONFIG.heavyThud : NOISE_CONFIG.normalThud);
      AudioEngine.playThud(isHeavy);
      spawnRipple(giftObj.x, giftObj.y, true);
      spawnFloatText(giftObj.x, giftObj.y - 38, isHeavy ? "BIG THUD!" : "THUD!", "bad");
      state.lastWakeReason = isHeavy
        ? "That heavy gift hit the floor too hard!"
        : "Dropping the gift too fast woke her up!";
    }

    if (state.mode === "playing" && isInsideTreeZone(giftObj.x, giftObj.y)) {
      deliverGift(giftObj, el);
    } else if (!giftObj.delivered) {
      el.classList.add("waiting");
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
  return NOISE_CONFIG.baseGentleSpeed;
}

function checkCreakyBoards(x, y, now) {
  let triggered = false;
  for (const b of state.boards) {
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
    spawnFloatText(x, y - 44, "CREAK!", "bad");
    state.lastWakeReason = "A creaky floorboard gave you away!";
  }
}

function deliverGift(giftObj, el) {
  giftObj.delivered = true;
  const spot = TREE_LAND_SPOTS[state.deliveredCount % TREE_LAND_SPOTS.length];
  giftObj.x = spot.x;
  giftObj.y = spot.y;
  placeElementAt(el, spot.x, spot.y);
  el.classList.add("delivered");

  // Score & stealth combo calculation
  if (state.noise < 55) {
    state.combo += 1;
  } else {
    state.combo = 1;
  }
  const typeBonus = giftObj.type === "jingle" ? 80 : giftObj.type === "heavy" ? 60 : 0;
  const points = 150 + typeBonus + (state.combo - 1) * 50;
  state.levelScore += points;

  // Reward calm relief on delivery!
  addNoise(-8);
  spawnSparkles(spot.x, spot.y - 18, 12);
  spawnFloatText(spot.x, spot.y - 46, `+${points}${state.combo >= 2 ? ` (×${state.combo})` : ""}`, "good");
  showComboBadge(state.combo);
  AudioEngine.playDeliver();

  state.deliveredCount += 1;
  updateHud();

  if (state.deliveredCount >= state.totalGifts) {
    handleLevelComplete();
  }
}

/* --------------------------------------------------------------------------
   7. WISH STAR BONUS & STIRRING / FREEZE MINI-CHALLENGE
   -------------------------------------------------------------------------- */
function spawnWishStar() {
  if (state.activeWish) return;
  const x = 360 + Math.random() * 340;
  const y = 430 + Math.random() * 140;
  const el = document.createElement("div");
  el.className = "wish-star";
  el.textContent = "✦";
  placeElementAt(el, x, y);
  dom.wishLayer.appendChild(el);
  state.activeWish = {
    x,
    y,
    vx: (Math.random() < 0.5 ? -1 : 1) * 28,
    vy: (Math.random() - 0.5) * 18,
    life: 7.5,
    el,
  };
}

function collectWishStar() {
  if (!state.activeWish) return;
  const { x, y, el } = state.activeWish;
  el.remove();
  state.activeWish = null;
  state.wishCooldown = 7 + Math.random() * 4;

  state.levelScore += 100;
  addNoise(-18);
  spawnSparkles(x, y, 12);
  spawnFloatText(x, y - 24, "CALM -18% · +100", "calm");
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
  if (w.x < 330 || w.x > 740) w.vx *= -1;
  if (w.y < 410 || w.y > 580) w.vy *= -1;
  placeElementAt(w.el, w.x, w.y);
  if (w.life <= 0) {
    clearWishStar();
    state.wishCooldown = 6 + Math.random() * 3;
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
  const level = LEVELS[state.levelIndex];
  state.stirTimer -= dt;

  if (state.stirPhase === "calm") {
    if (state.stirTimer <= 0) {
      state.stirPhase = "warning";
      state.stirTimer = level.stirWarnSec;
      dom.freezeBannerText.textContent = "⚠️ SHE’S STIRRING... GET READY!";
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
      dom.freezeBannerText.textContent = "❄️ FREEZE! HOLD STILL!";
      dom.freezeBanner.classList.add("freeze-active");
      dom.freezeVignette.classList.add("active");
      AudioEngine.playFreezeCue();
    }
    return;
  }

  if (state.stirPhase === "freeze") {
    dom.freezeBarFill.style.width = `${Math.max(0, (state.stirTimer / state.freezeDuration) * 100)}%`;

    // Moving while dragging during FREEZE spikes noise!
    if (state.activeDrag && state.pointerSpeed > 65) {
      addNoise(44 * dt);
      state.freezeFailed = true;
      state.lastWakeReason = "You moved while she was stirring!";
      if (Math.random() < 0.12) {
        spawnFloatText(state.activeDrag.giftObj.x, state.activeDrag.giftObj.y - 36, "HOLD STILL!", "bad");
      }
    }

    if (state.stirTimer <= 0) {
      if (!state.freezeFailed) {
        addNoise(-15);
        state.levelScore += 150;
        spawnSparkles(335, 310, 10);
        spawnFloatText(335, 255, "SO QUIET! -15% · +150", "calm");
        AudioEngine.playCalmSuccess();
      }
      resetStirCycle();
    }
  }
}

/* --------------------------------------------------------------------------
   8. CORE GAME LOOP & HUD
   -------------------------------------------------------------------------- */
function addNoise(amount) {
  state.noise = Math.max(0, Math.min(100, state.noise + amount));
  if (state.noise > state.peakNoise) state.peakNoise = state.noise;
}

function updateSleeperMood() {
  const g = dom.sleeperGroup;
  g.classList.remove("mood-sleepy", "mood-stirring", "mood-awake");

  const isAwake = state.mode === "lost" || state.noise >= 100;
  const isStirring = !isAwake && (state.stirPhase !== "calm" || state.noise >= NOISE_CONFIG.stirThreshold);

  if (isAwake) {
    g.classList.add("mood-awake");
  } else if (isStirring) {
    g.classList.add("mood-stirring");
  } else {
    g.classList.add("mood-sleepy");
  }

  dom.faceStirring.classList.toggle("visible", isStirring);
  dom.faceAwake.classList.toggle("visible", isAwake);
}

function updateHud() {
  const level = LEVELS[state.levelIndex];
  dom.hudLevel.textContent = `${level.id} / ${LEVELS.length}`;
  dom.hudGifts.textContent = `${state.deliveredCount} / ${state.totalGifts}`;
  dom.hudTimer.textContent = formatTime(state.elapsedSeconds);
  dom.hudScore.textContent = String(state.levelScore);

  dom.noisePercent.textContent = `${Math.round(state.noise)}%`;
  dom.noiseFill.style.width = `${state.noise}%`;

  dom.noiseStatusText.classList.remove("warn", "danger", "freeze");
  if (state.stirPhase === "freeze") {
    dom.noiseStatusText.textContent = "❄️ FREEZE!";
    dom.noiseStatusText.classList.add("freeze");
  } else if (state.noise >= NOISE_CONFIG.dangerThreshold) {
    dom.noiseStatusText.textContent = "🚨 SHHH!! TOO LOUD";
    dom.noiseStatusText.classList.add("danger");
    dom.dangerVignette.classList.add("active");
  } else if (state.noise >= NOISE_CONFIG.stirThreshold || state.stirPhase === "warning") {
    dom.noiseStatusText.textContent = "😟 SHE’S STIRRING";
    dom.noiseStatusText.classList.add("warn");
    dom.dangerVignette.classList.remove("active");
  } else {
    dom.noiseStatusText.textContent = "💤 FAST ASLEEP";
    dom.dangerVignette.classList.remove("active");
  }

  updateSleeperMood();
}

function gameLoop(now) {
  const dt = Math.min(0.05, (now - state.lastFrameTime) / 1000);
  state.lastFrameTime = now;

  if (state.mode === "playing") {
    state.elapsedSeconds += dt;
    state.pointerSpeed = Math.max(0, state.pointerSpeed - 520 * dt);

    if (state.activeDrag) {
      const limit = getGiftSpeedLimit(state.activeDrag.giftObj);
      if (state.pointerSpeed > limit) {
        const excess = state.pointerSpeed - limit;
        const mult = state.activeDrag.giftObj.type === "jingle" ? NOISE_CONFIG.jingleRiseMult : 1;
        addNoise(excess * NOISE_CONFIG.riseFactor * mult * dt);
        state.lastWakeReason =
          state.activeDrag.giftObj.type === "jingle"
            ? "The jingle bell gift rang too loudly!"
            : "Dragging too fast made too much noise!";
      } else {
        addNoise(-NOISE_CONFIG.decayWhileHolding * dt);
      }
    } else {
      addNoise(-NOISE_CONFIG.decayWhileIdle * dt);
    }

    if (state.noise >= NOISE_CONFIG.dangerThreshold) {
      AudioEngine.playWarning();
    }

    updateStirEvents(dt);
    updateWishStar(dt);

    if (state.noise >= 100) {
      handleWakeUp();
    }

    updateHud();
  }

  requestAnimationFrame(gameLoop);
}

/* --------------------------------------------------------------------------
   9. SCREENS, LEVEL LOADING, WIN / VICTORY / RETRY
   -------------------------------------------------------------------------- */
function hideAllOverlays() {
  dom.howtoOverlay.classList.add("hidden");
  dom.pauseOverlay.classList.add("hidden");
  dom.winOverlay.classList.add("hidden");
  dom.gameoverOverlay.classList.add("hidden");
  dom.victoryOverlay.classList.add("hidden");
}

function showScreen(screenName) {
  dom.startScreen.classList.toggle("active", screenName === "start");
  dom.gameScreen.classList.toggle("active", screenName === "game");
}

function loadLevel(index) {
  state.levelIndex = index;
  const level = LEVELS[index];

  state.elapsedSeconds = 0;
  state.levelScore = 0;
  state.combo = 0;
  state.noise = 0;
  state.peakNoise = 0;
  state.deliveredCount = 0;
  state.totalGifts = level.gifts.length;
  state.pointerSpeed = 0;
  state.activeDrag = null;
  state.wishCooldown = 5.5;
  state.mode = "playing";
  state.lastWakeReason = "Moving too fast woke her up!";

  hideAllOverlays();
  clearWishStar();
  resetStirCycle();
  showComboBadge(0);
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.dangerVignette.classList.remove("active");
  dom.fxLayer.innerHTML = "";
  dom.giftsLayer.innerHTML = "";
  dom.boardsLayer.innerHTML = "";

  dom.coachHint.textContent = level.hint;
  dom.coachHint.classList.remove("hidden");

  // Spawn creaky wooden floorboards
  state.boards = level.creakyBoards.map((raw) => {
    const el = document.createElement("div");
    el.className = "creaky-board";
    el.textContent = "CREAK";
    el.style.width = `${(raw.w / STAGE_W) * 100}%`;
    el.style.height = `${(raw.h / STAGE_H) * 100}%`;
    placeElementAt(el, raw.x, raw.y);
    dom.boardsLayer.appendChild(el);
    return { ...raw, el };
  });

  // Spawn gift boxes
  level.gifts.forEach((raw) => {
    const giftObj = { ...raw, delivered: false };
    const el = document.createElement("div");
    el.className = "gift-item waiting";
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", `${raw.type} Christmas gift`);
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
  dom.dropZoneRing.classList.remove("visible", "hovered");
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
  clearWishStar();
  dom.freezeBanner.classList.add("hidden");
  dom.freezeVignette.classList.remove("active");

  const level = LEVELS[state.levelIndex];
  const time = state.elapsedSeconds;
  const peak = Math.round(state.peakNoise);

  let stars = 1;
  if (time <= level.starTimeFast && peak <= level.starPeakQuiet) {
    stars = 3;
  } else if (time <= level.starTimeGood || peak < 90) {
    stars = 2;
  }

  // Save best level results for final victory screen
  state.levelStars[state.levelIndex] = Math.max(state.levelStars[state.levelIndex], stars);
  state.levelScores[state.levelIndex] = Math.max(state.levelScores[state.levelIndex], state.levelScore);
  state.levelTimes[state.levelIndex] = time;

  dom.winSubtitle.textContent = `Level ${level.id}: “${level.name}” cleared silently!`;
  dom.winStars.querySelectorAll(".star").forEach((el, idx) => {
    el.classList.toggle("earned", idx < stars);
  });
  dom.winTime.textContent = formatTime(time);
  dom.winPeak.textContent = `${peak}%`;
  dom.winScore.textContent = String(state.levelScore);
  dom.winStarHint.textContent =
    stars === 3
      ? "Perfect whisper delivery! 3 golden stars!"
      : `For 3 stars: finish under ${level.starTimeFast}s with peak noise ≤ ${level.starPeakQuiet}%.`;

  dom.nextLevelBtn.textContent =
    state.levelIndex < LEVELS.length - 1 ? "Next Level →" : "Final Results ★";

  AudioEngine.playWin();
  dom.winOverlay.classList.remove("hidden");
}

function showFinalVictory() {
  state.mode = "victory";
  hideAllOverlays();
  const totalStars = state.levelStars.reduce((a, b) => a + b, 0);
  const totalScore = state.levelScores.reduce((a, b) => a + b, 0);
  const totalTime = state.levelTimes.reduce((a, b) => a + b, 0);

  dom.victoryStarsText.textContent = `★ ${totalStars} / ${LEVELS.length * 3} Stars`;
  dom.victoryScore.textContent = String(totalScore);
  dom.victoryTime.textContent = formatTime(totalTime);
  AudioEngine.playWin();
  dom.victoryOverlay.classList.remove("hidden");
}

function handleWakeUp() {
  state.mode = "lost";
  state.noise = 100;
  state.activeDrag = null;
  clearWishStar();
  dom.freezeBanner.classList.add("hidden");
  dom.freezeVignette.classList.remove("active");
  dom.dropZoneRing.classList.remove("visible", "hovered");
  dom.gameoverReason.textContent = state.lastWakeReason;
  updateHud();
  AudioEngine.playWake();
  dom.gameoverOverlay.classList.remove("hidden");
}

function returnToMenu() {
  state.mode = "menu";
  state.activeDrag = null;
  clearWishStar();
  hideAllOverlays();
  dom.dangerVignette.classList.remove("active");
  dom.freezeVignette.classList.remove("active");
  dom.freezeBanner.classList.add("hidden");
  showScreen("start");
}

/* --------------------------------------------------------------------------
   10. EVENT BINDINGS & STARTUP
   -------------------------------------------------------------------------- */
function updateMuteButtonUI(isMuted) {
  dom.muteBtn.classList.toggle("muted", isMuted);
  dom.muteBtn.querySelector(".mute-icon").textContent = isMuted ? "✕" : "♪";
  dom.muteBtn.querySelector(".mute-label").textContent = isMuted ? "MUTED" : "SOUND ON";
}

function bindEvents() {
  window.addEventListener("pointerdown", () => AudioEngine.init(), { once: true });

  dom.muteBtn.addEventListener("click", () => {
    updateMuteButtonUI(AudioEngine.toggleMute());
  });

  dom.startBtn.addEventListener("click", () => {
    AudioEngine.init();
    state.levelStars = [0, 0, 0];
    state.levelScores = [0, 0, 0];
    state.levelTimes = [0, 0, 0];
    loadLevel(0);
  });

  dom.howtoBtn.addEventListener("click", () => {
    AudioEngine.init();
    dom.howtoOverlay.classList.remove("hidden");
  });
  dom.howtoCloseBtn.addEventListener("click", () => dom.howtoOverlay.classList.add("hidden"));
  dom.howtoPlayBtn.addEventListener("click", () => {
    AudioEngine.init();
    loadLevel(0);
  });

  dom.retryHudBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.pauseBtn.addEventListener("click", pauseGame);
  dom.resumeBtn.addEventListener("click", resumeGame);
  dom.pauseRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.pauseMenuBtn.addEventListener("click", returnToMenu);

  dom.winRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.nextLevelBtn.addEventListener("click", () => {
    if (state.levelIndex + 1 < LEVELS.length) {
      loadLevel(state.levelIndex + 1);
    } else {
      showFinalVictory();
    }
  });

  dom.overRetryBtn.addEventListener("click", () => loadLevel(state.levelIndex));
  dom.overMenuBtn.addEventListener("click", returnToMenu);

  dom.victoryMenuBtn.addEventListener("click", returnToMenu);
  dom.victoryReplayBtn.addEventListener("click", () => {
    state.levelStars = [0, 0, 0];
    state.levelScores = [0, 0, 0];
    state.levelTimes = [0, 0, 0];
    loadLevel(0);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "p" || e.key === "P" || e.key === "Escape") {
      if (state.mode === "playing") pauseGame();
      else if (state.mode === "paused") resumeGame();
      else if (!dom.howtoOverlay.classList.contains("hidden")) dom.howtoOverlay.classList.add("hidden");
    }
  });
}

initSnowfall();
bindEvents();
state.lastFrameTime = performance.now();
requestAnimationFrame(gameLoop);
