# Memory Snap 2

**A free, ad-free memory matching game for kids.** Flip two cards at a time and find all the matching pairs!

### ▶️ [Play it now](https://tehbillis.github.io/memory-snap-2/)

Works in any modern browser on computers, tablets and phones. There's nothing to install and no account is needed.

![The game board in the Trees theme](docs/screenshots/game-trees.png)

Memory Snap 2 builds on the original [Memory Snap](https://github.com/DevLearnCollective/MemorySnap), made by the DevLearnCollective to help children practice memory and color skills in a game with no ads.

---

## Features

### Choose what to match
| Theme | What's on the cards |
| --- | --- |
| 🎨 **Colors** | 18 named colors, from Red and Blue to Maroon, Teal and Lavender |
| 🐾 **Animals** | 22 animals: dog, panda, octopus, giraffe and more |
| 🌳 **Trees** | 17 illustrated trees: oak, palm, cherry blossom, baobab and more |
| 🥕 **Vegetables** | 18 vegetables: carrot, broccoli, corn, eggplant and more |
| 🎲 **Mixed** | All of the above in one deck |

Names can appear under each picture, which helps early readers. You can turn them off for an extra challenge.

### Two ways to play
**⭐ Adventure:** 15 levels that start easy and get harder. Each level awards 1–3 stars and unlocks the next one.

**🎯 Free Play:** pick how many cards to play with and try to beat your best score. Every theme and difficulty has its own top-10 scoreboard.

| Difficulty | Cards |
| --- | --- |
| Easy | 8 |
| Medium | 12 |
| Hard | 16 |
| Expert | 24 |
| Master | 32 |

<table>
  <tr>
    <td><img src="docs/screenshots/menu.png" alt="Main menu with theme picker and Adventure levels"></td>
    <td><img src="docs/screenshots/level-complete.png" alt="Level complete screen with three stars"></td>
  </tr>
</table>

### Made for kids
- **Players:** each child picks a name and an emoji avatar. Progress and scores are saved separately for each player.
- **Friendly feedback:** cards bounce on a match, shake on a miss, and confetti falls when you win. Sound effects are optional.
- **Phones and tablets:** the board resizes so the cards are as big as possible on any screen.
- **Private:** no ads, no accounts and no tracking. Everything is saved only in your browser.

### Accessible
- Play with the keyboard: Tab or the arrow keys to move, Enter or Space to flip.
- Screen readers announce each card and every match.
- If your device is set to reduce motion, the animations are turned down.

<p align="center"><img src="docs/screenshots/mobile.png" alt="Memory Snap 2 on a phone" width="260"></p>

---

## How to play

1. **Pick your player**, or tap **+ New player** and choose a name and avatar.
2. **Choose what to match**: Colors, Animals, Trees, Vegetables or Mixed.
3. **Pick a mode**: start an **Adventure** level, or choose a **Free Play** difficulty.
4. **Flip two cards.** If they match, they stay found. If not, they flip back, so remember where they were!
5. **Find every pair** in as few moves as you can. Each pair of cards you flip counts as one move.

### Stars
| Stars | Moves needed |
| --- | --- |
| ⭐⭐⭐ | About 1.6 × the number of pairs or fewer |
| ⭐⭐ | About 2.2 × the number of pairs or fewer |
| ⭐ | Any finish |

### Adventure levels
At the start of some levels you get a **peek**: every card is shown face up for a moment, then they all flip over.

| Level | Cards | Peek | Move limit | Time limit |
| --- | --- | --- | --- | --- |
| 1 | 8 | 3 s | – | – |
| 2 | 10 | 2.5 s | – | – |
| 3 | 12 | 2 s | – | – |
| 4 | 12 | 1 s | – | – |
| 5 | 16 | 1.5 s | – | – |
| 6 | 16 | – | – | – |
| 7 | 16 | – | 20 | – |
| 8 | 20 | 1 s | – | – |
| 9 | 20 | – | 24 | – |
| 10 | 24 | 1 s | – | – |
| 11 | 24 | – | 28 | – |
| 12 | 24 | – | 26 | 2:00 |
| 13 | 28 | – | 32 | – |
| 14 | 28 | – | 30 | 2:30 |
| 15 | 32 | – | 36 | 3:00 |

---

## Running it locally

There's no build step and nothing to install. Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

The live site is published with **GitHub Pages** from the `main` branch, so every push to `main` updates https://tehbillis.github.io/memory-snap-2/ within a minute or two.

## Project structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup for every screen: players, new player, menu, game |
| `css/style.css` | All styling: colors, layout, card flip and animations |
| `css/reset.css` | Browser style reset |
| `js/themes.js` | Card themes: colors, animal and vegetable emoji, hand-drawn tree SVGs |
| `js/levels.js` | Free Play difficulties, Adventure levels and the star rating |
| `js/storage.js` | Players, progress and scores in `localStorage`, emoji avatars and the import from Memory Snap 1 |
| `js/sound.js` | Small sound effects generated in code (no audio files) |
| `js/app.js` | Screens, game logic and board layout |
| `img/favicon.svg` | Browser tab icon |
| `docs/screenshots/` | Screenshots used in this README |

## Customizing

**Add a new theme:** add an entry to `THEMES` in `js/themes.js` with an `id`, `name`, `icon`, `kind` (`color`, `emoji` or `svg`) and a list of `items`. Each item needs a unique `key` and a `name`. Add the theme's id to `THEME_ORDER`, and to the Mixed theme's list if it should appear there. A theme needs at least 16 items to support the Master difficulty and the last levels.

**Change the difficulty:** edit `DIFFICULTIES` and `LEVELS` in `js/levels.js`. Each level sets `pairs`, `peek` (milliseconds), and optionally `moveLimit` and `timeLimit` (seconds).

## Saved data

Everything is saved in the browser's `localStorage` under the key `memorySnap2`. Nothing is sent to a server. Players and scores from the original Memory Snap (saved under `users`) are imported the first time the game loads, and the original data is left untouched. Clearing your browser's site data resets the game.

---

## History

Memory Snap began as a team project at the DevLearnCollective in December 2023. The original team's planning documents are still in this repo:

- [Software requirements](requirements.md)
- [Domain model](img/Domain%20Model.png)
- Wireframes: [intro](img/Screenshot%202023-12-06%20at%204.54.22%20PM.png), [game](img/Screenshot%202023-12-06%20at%204.54.00%20PM.png), [scores](img/Screenshot%202023-12-06%20at%204.53.36%20PM.png)
- [Lighthouse report](img/Lighthouse%20Report%202023-12-19%20Memory%20Snap.png)

### Original team
- [Trevor Ingram](https://github.com/T-Ingram)
- [Will Green](https://github.com/tehbillis)

## Credits

- **Animal, vegetable and avatar pictures** are standard emoji, drawn by your device's emoji font, so they look a little different on each device.
- **Tree illustrations** are original SVG drawings made for this project (`js/themes.js`).
- **Font:** [Fredoka](https://fonts.google.com/specimen/Fredoka), SIL Open Font License, loaded from Google Fonts.

## License

[MIT](LICENSE) © 2023 DevLearnCollective
