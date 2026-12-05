# Memory Snap 2

A free, ad-free memory matching game for kids. Flip two cards at a time and find all the matching pairs!

Memory Snap 2 builds on the original [Memory Snap](https://github.com/DevLearnCollective/MemorySnap) by the DevLearnCollective.

## What's new in version 2

- **Choose what to match:** Colors (18 named colors), Animals, Trees, Vegetables, or a Mixed deck of everything.
- **Free Play difficulties:** Easy (8 cards), Medium (12), Hard (16), Expert (24) and Master (32), with a top-10 scoreboard for every theme and difficulty.
- **Adventure mode:** 15 levels that start easy and get harder. Boards get bigger, the opening peek gets shorter and then disappears, and later levels add move limits and a countdown clock. Each level awards 1–3 stars and unlocks the next.
- **Refined look:** the original mint-and-blue design with its "SNAP!" card backs, updated with smoother animations, sticker-style card art, confetti and a layout that works on phones and tablets.
- **Kinder to young players:** a picture-grid avatar picker, names on cards (they can be turned off), friendly error messages and optional sound effects.
- **Accessible:** cards are real buttons, you can play with the keyboard (Tab and the arrow keys, then Enter or Space), screen readers announce matches, and the game respects your system's reduced-motion setting.
- **Players carry over:** players and scores saved by the original Memory Snap in the same browser are imported automatically.

## How to play

1. Pick your player, or make a new one.
2. Choose what you want to match.
3. Play **Adventure** levels in order, or pick a **Free Play** difficulty.
4. Flip two cards. If they match, they stay found. If not, they flip back. Find every pair in as few moves as you can!

## Running it

There is no build step. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup and screens |
| `css/style.css` | All styling |
| `js/themes.js` | Card themes: colors, animal and vegetable emoji, hand-drawn tree SVGs |
| `js/levels.js` | Free Play difficulties, Adventure levels and star rating |
| `js/storage.js` | Players, progress and scores in `localStorage`, plus the import from Memory Snap 1 |
| `js/sound.js` | Small synthesized sound effects (no audio files) |
| `js/app.js` | Screens, game logic, board layout |

## Original team

[Trevor Ingram](https://github.com/T-Ingram)
[Will Green](https://github.com/tehbillis)

## Attributions

Player avatar images: <a href="https://www.freepik.com/free-vector/sticker-set-mixed-daily-objects_26348429.htm">Image by brgfx</a> on Freepik.
Font: [Fredoka](https://fonts.google.com/specimen/Fredoka) (SIL Open Font License).
