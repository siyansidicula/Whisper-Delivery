# Whisper Delivery

A cozy Christmas stealth game built with plain HTML, CSS, and JavaScript. Guide Santa Claus across a warm, firelit anime living room to place every grand present beneath the glowing tree without waking the sleeping woman or disturbing the cat.

## Features

- **3 Distinct Levels**
  - **Level 1 — Fireside Delivery:** Learn the ropes with creaky floorboards and the sleeping ginger cat on the green floor rug.
  - **Level 2 — Hearth Embers:** Watch for popping fireplace spark rings and periods when the cat turns restless.
  - **Level 3 — Midnight Starlight:** Time your route across alternating quiet and creaky floorboards, carry the calming Starlight Gift, and collect 3 golden stars to trigger **Deep Slumber**.
- **Animated Characters & Atmosphere**
  - Articulated anime Santa Claus with moving legs while walking and a kneeling pose to place each gift beneath the tree.
  - Matching snowy fireplace living room scenes for sleeping, stirring, and awake states, with crackling firelight, falling snow, and rising ember motes.
  - Animated ending celebration with blinking eyes, gentle motion, firelight sparkles, and lip-synced dialogue.
- **Audio**
  - Start screen: instrumental *Carol of the Bells* (`music/menu.mp3`).
  - Gameplay: instrumental *Joy to the World* (`music/game.mp3`).
  - Looping tracks with smooth crossfading, mute toggle, and Web Audio sound effects (pickups, thuds, creaks, bells, cat meow, stars, alerts, and victory chimes).

## How to Play

1. **Deliver every gift:** Drag each present from the left mat to the glowing drop zone beneath the Christmas tree.
2. **Keep the noise meter low:** Moving gently lowers noise. Dragging too fast raises it — at 100% she wakes up.
3. **Watch the gift badges:**
   - **Bell gifts** ring if moved too fast.
   - **Heavy gifts** thud louder if dropped quickly.
   - **Starlight gifts** (Level 3) calm the noise meter when carried gently.
4. **Avoid hazards:** Steer around creaky wooden planks, hot embers (Level 2), and the sleeping cat on the green floor rug.
5. **Freeze on blue alerts:** When the alert banner turns blue, stop moving completely until it clears for bonus calm and points.
6. **Collect golden stars:** Brush a gift across drifting golden stars to lower noise and earn bonus points (3 stars in Level 3 trigger Deep Slumber).

### Controls

- **Mouse or Touch:** Click/touch and drag gifts across the room.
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
│   ├── girl_smiling_gifts.jpg
│   ├── room_fire_awake.jpg
│   ├── room_fire_sleepy.jpg
│   ├── room_fire_stirring.jpg
│   ├── santa_leg_back.png
│   ├── santa_leg_front.png
│   ├── santa_place.png
│   └── santa_upper.png
└── music/
    ├── game.mp3
    └── menu.mp3



