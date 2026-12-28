# Whisper Delivery

A cozy Christmas stealth game built with plain HTML, CSS, and JavaScript. Guide Santa Claus across a warm, firelit anime bedroom to place every grand present beneath the glowing tree without waking the family sleeping together in bed under their knitted blanket or disturbing the cat.

## Features

- **Personalised Family Gift Delivery**
  - Every gift carries a family name tag (`Mom`, `Dad`, `Leo`, `Mia`, plus `Whiskers` for the cat and `Family` on Level 3) matching a labeled spot beneath the Christmas tree.
  - Correct first-try matches earn a bonus and chime; dropping on the wrong spot triggers a warning, bumps the noise meter, highlights the right spot, and returns the gift to the mat.
- **Silent Mode Power-Up**
  - Glowing crystal snowflakes drift through the room — tap/click one directly or brush a gift across it to activate **Silent Mode** (6 seconds, stackable up to 8s) with a live countdown bar.
  - While active, moving never raises the noise meter.
- **3 Distinct Levels**
  - **Level 1 — Fireside Delivery:** Match gifts for Mom, Dad, Leo, and Mia while dodging creaky floorboards and the sleeping ginger cat on the green floor rug (90s timer).
  - **Level 2 — Hearth Embers:** Watch for popping fireplace spark rings and periods when the cat turns restless (115s timer).
  - **Level 3 — Midnight Starlight:** Time your route across alternating quiet and creaky floorboards, carry the calming Starlight Gift, and collect 3 golden stars to trigger **Deep Slumber** (140s timer).
- **Animated Family, Reactions & Atmosphere**
  - Matching snowy fireplace bedroom scenes showing the father, mother, son, and daughter sleeping under a cozy knitted blanket in bed, lightly stirring, and startled wide awake.
  - Articulated anime Santa Claus with moving legs while walking, frost shimmer during Silent Mode, and a kneeling pose to place each gift beneath the tree.
  - Organic sleeping animations: blanket breathing speed adapts to noise, occasional calm shifts, `"hmm..."` micro-stirs, urgent `"About to Wake!"` high-noise warnings, and soft cat ear-twitches with `"purr..."` cues.
- **3 Unique Endings & 3-Star Rating System**
  - **Perfect Delivery** (or **Great Delivery**): Finish all 3 levels without waking the family — enjoy the 3-frame animated blinking and talking family celebration beside the tree, fireplace, and gifts with accuracy stats.
  - **Incomplete Delivery:** Time runs out before every gift is placed beneath the tree.
  - **Mission Failed:** Excessive noise wakes the family up before Christmas morning.
  - Each cleared level awards **1–3 golden stars** based on first-try correct gifts, low final noise, and time taken.
- **Audio**
  - Start screen: instrumental *Carol of the Bells* (`music/menu.mp3`).
  - Gameplay: instrumental *Joy to the World* (`music/game.mp3`).
  - Looping tracks with smooth crossfading, mute toggle, and Web Audio sound effects (pickups, matches, wrong-tag warnings, Silent Mode chimes, thuds, creaks, bells, cat meow, stars, low-time warning, alerts, and endings).

## How to Play

1. **Match every family gift name tag:** Drag each present from the left mat past the cozy family bed to the matching name spot beneath the Christmas tree.
2. **Keep the family asleep under the blanket:** Move gently to stay quiet. Wrong drops warn you and add noise, and at 100% the whole family wakes up.
3. **Watch the gift badges:**
   - **Bell gifts** ring if moved too fast.
   - **Heavy gifts** thud louder if dropped quickly.
   - **Starlight gifts** (Level 3) calm the noise meter when carried gently.
4. **Avoid hazards:** Steer around creaky wooden planks, hot embers (Level 2), and the sleeping cat on the green floor rug beside the bed.
5. **Freeze on blue alerts:** When the family stirs and the alert banner turns blue, stop moving completely until it clears for bonus calm and points.
6. **Collect golden stars & glowing snowflakes:** Stars calm noise and boost score (3 stars in Level 3 trigger Deep Slumber). Snowflakes activate **Silent Mode** so moving adds zero noise while the countdown runs.
7. **Beat the clock for 3 stars:** Earn all 3 stars by matching every gift on the first try, keeping final noise low, and finishing within the fast time target.

### Controls

- **Mouse or Touch:** Click/touch and drag gifts across the room. Tap or click drifting snowflakes directly (or brush a gift over them) to activate Silent Mode. On touch screens, gifts lift slightly above your finger so you can clearly see boards, the cat, and the tree spots.
- **Mobile & Tablet:** Plays cleanly in both portrait and landscape (with safe-area spacing for notches and a gentle tip to rotate sideways for a larger view).
- **Pause:** Press `P` or `Esc`, or use the pause button in the top HUD bar.
- **Mute:** Click **Sound On / Muted** in the top-right corner (start screen or gameplay HUD).

## Folder Structure

```text
whisper-delivery/
├── index.html
├── style.css
├── script.js
├── favicon.ico
├── README.md
├── images/
│   ├── family_celebrating_blink.jpg
│   ├── family_celebrating_closed.jpg
│   ├── family_celebrating_open.jpg
│   ├── room_family_awake.jpg
│   ├── room_family_sleepy.jpg
│   ├── room_family_stirring.jpg
│   ├── santa_leg_back.png
│   ├── santa_leg_front.png
│   ├── santa_place.png
│   └── santa_upper.png
└── music/
    ├── game.mp3
    └── menu.mp3
```

## Running Locally

No frameworks, dependencies, or build step are required.

- **Quickest option:** Double-click `index.html` to open it in any modern browser.
- **Optional local server** (recommended if your browser restricts local audio playback):
  ```bash
  # Using Python 3
  python3 -m http.server 8000
  ```
  Then open `http://localhost:8000`.

## Deploying Online

Because every asset uses relative paths, you can upload the contents of this folder directly to any static host:

- **GitHub Pages:** Upload the files to a repository, go to **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
- **Netlify Drop:** Drag and drop the `whisper-delivery` folder onto Netlify Drop for an instant public link.
- **Vercel / Cloudflare Pages:** Upload or deploy the folder as a static site with no build command and `.` as the output directory.
