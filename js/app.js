// Memory Snap 2: screens, menus and game logic.

const $ = id => document.getElementById(id);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const App = {
  player: null,
  mode: 'levels', // 'levels' | 'free'
  pendingAvatar: AVATARS[0].id,
};

// ---------- Helpers ----------
function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else if (key === 'html') node.innerHTML = value; // only ever used with our own static markup
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key in node && typeof value !== 'string') node[key] = value;
    else node.setAttribute(key, value);
  }
  for (const child of [].concat(children)) if (child != null) node.append(child);
  return node;
}

function avatarEl(id, className = '') {
  const avatar = findAvatar(id);
  const node = el('span', { class: `avatar ${className}`.trim(), 'aria-hidden': 'true', text: avatar.char });
  node.style.setProperty('--avatar-bg', avatar.bg);
  return node;
}

function shuffle(array) {
  const a = [...array];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatTime(seconds) {
  if (seconds == null || !Number.isFinite(seconds)) return '–';
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function starString(n, total = 3) {
  return '★'.repeat(n) + '☆'.repeat(total - n);
}

function announce(text) {
  $('announcer').textContent = text;
}

function showScreen(id) {
  for (const screen of document.querySelectorAll('.screen')) screen.hidden = screen.id !== id;
  window.scrollTo({ top: 0 });
}

// ---------- Modal ----------
function openModal({ title, body, actions }) {
  $('modalTitle').textContent = title;
  const bodyEl = $('modalBody');
  bodyEl.replaceChildren(...[].concat(body));
  const actionsEl = $('modalActions');
  actionsEl.replaceChildren(...actions.map(a =>
    el('button', { type: 'button', class: `btn ${a.primary ? 'btn-primary' : 'btn-ghost'}`, text: a.label, onclick: () => { closeModal(); a.onClick?.(); } })));
  $('modal').hidden = false;
  (actionsEl.querySelector('.btn-primary') || actionsEl.firstChild)?.focus();
}

function closeModal() {
  $('modal').hidden = true;
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('modal').hidden) {
    // Escape picks the non-primary action (e.g. "Cancel" or "Menu").
    $('modalActions').querySelector('.btn-ghost')?.click();
  }
});

// ---------- Players screen ----------
function renderPlayers() {
  const grid = $('playerGrid');
  grid.replaceChildren();

  for (const player of Store.data.players) {
    const tile = el('div', { class: 'player-tile' }, [
      el('button', {
        type: 'button', class: 'player-pick', 'aria-label': `Play as ${player.name}`,
        onclick: () => selectPlayer(player),
      }, [
        avatarEl(player.avatar),
        el('span', { class: 'player-name', text: player.name }),
        el('span', { class: 'player-meta', text: `Level ${Store.highestUnlocked(player)} · ★ ${Store.totalStars(player)}` }),
      ]),
      el('button', {
        type: 'button', class: 'player-delete', 'aria-label': `Remove ${player.name}`, text: '×',
        onclick: () => confirmDelete(player),
      }),
    ]);
    grid.append(tile);
  }

  grid.append(el('button', { type: 'button', class: 'player-tile player-new', onclick: openNewPlayer }, [
    el('span', { class: 'player-new-plus', text: '+' }),
    el('span', { class: 'player-name', text: 'New player' }),
  ]));
}

function confirmDelete(player) {
  openModal({
    title: `Remove ${player.name}?`,
    body: el('p', { text: 'Their levels and scores will be deleted from this device.' }),
    actions: [
      { label: 'Cancel' },
      { label: 'Remove', primary: true, onClick: () => { Store.deletePlayer(player); renderPlayers(); } },
    ],
  });
}

function goToPlayers() {
  stopGame();
  App.player = null;
  renderPlayers();
  showScreen('playersScreen');
}

// ---------- New player form ----------
function renderAvatarPicker() {
  const picker = $('avatarPicker');
  picker.replaceChildren(...AVATARS.map(avatar => {
    const selected = avatar.id === App.pendingAvatar;
    return el('button', {
      type: 'button', role: 'radio', class: 'avatar-option', 'aria-checked': String(selected),
      'aria-label': avatar.name, tabindex: selected ? '0' : '-1',
      onclick: () => { App.pendingAvatar = avatar.id; renderAvatarPicker(); picker.querySelector('[aria-checked="true"]').focus(); },
    }, avatarEl(avatar.id));
  }));
}

function openNewPlayer() {
  $('playerName').value = '';
  $('formError').textContent = '';
  App.pendingAvatar = AVATARS[Math.floor(Math.random() * AVATARS.length)].id;
  renderAvatarPicker();
  showScreen('newPlayerScreen');
  $('playerName').focus();
}

$('newPlayerForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('playerName').value.trim().replace(/\s+/g, ' ');
  if (!name) {
    $('formError').textContent = 'Please type a name first.';
  } else if (Store.findPlayer(name)) {
    $('formError').textContent = `"${name}" is already playing here. Try another name!`;
  } else {
    selectPlayer(Store.addPlayer(name, App.pendingAvatar));
    return;
  }
  $('playerName').focus();
});

$('cancelNewPlayer').addEventListener('click', goToPlayers);

// ---------- Menu ----------
function selectPlayer(player) {
  App.player = player;
  App.mode = 'levels';
  renderMenu();
  showScreen('menuScreen');
}

function renderMenu() {
  const p = App.player;
  $('menuAvatar').replaceWith(avatarEl(p.avatar, 'player-bar-avatar'));
  document.querySelector('.player-bar .avatar').id = 'menuAvatar';
  $('menuName').textContent = p.name;
  const stars = Store.totalStars(p);
  $('menuStats').textContent = `Level ${Store.highestUnlocked(p)} of ${LEVELS.length} · ★ ${stars} of ${LEVELS.length * 3} stars`;

  // Theme chips
  $('themePicker').replaceChildren(...THEME_ORDER.map(id => {
    const theme = THEMES[id];
    const selected = p.theme === id;
    return el('button', {
      type: 'button', role: 'radio', class: 'chip', 'aria-checked': String(selected),
      onclick: () => { p.theme = id; Store.save(); renderMenu(); },
    }, [el('span', { class: 'chip-icon', text: theme.icon }), theme.name]);
  }));

  // Tabs
  const levels = App.mode === 'levels';
  $('tabLevels').setAttribute('aria-selected', String(levels));
  $('tabFree').setAttribute('aria-selected', String(!levels));
  $('levelsPanel').hidden = !levels;
  $('freePanel').hidden = levels;

  // Level map
  const unlocked = Store.highestUnlocked(p);
  $('levelGrid').replaceChildren(...LEVELS.map(level => {
    const record = p.levels[level.number];
    const locked = level.number > unlocked;
    return el('button', {
      type: 'button',
      class: `level-tile${locked ? ' locked' : ''}${record ? ' done' : ''}${level.number === unlocked && !record ? ' current' : ''}`,
      disabled: locked,
      'aria-label': `Level ${level.number}${locked ? ', locked' : ''}${record ? `, ${record.stars} stars` : ''}. ${describeLevel(level)}`,
      onclick: () => startGame({ mode: 'levels', level }),
    }, [
      el('span', { class: 'level-number', text: locked ? '🔒' : level.number }),
      el('span', { class: 'level-stars', text: record ? starString(record.stars) : '☆☆☆' }),
      el('span', { class: 'level-desc', text: describeLevel(level) }),
    ]);
  }));

  // Free play difficulties
  $('difficultyGrid').replaceChildren(...DIFFICULTIES.map(d => {
    const best = p.scores[`${p.theme}|${d.id}`]?.[0];
    return el('button', {
      type: 'button', class: `difficulty-tile diff-${d.id}`,
      onclick: () => startGame({ mode: 'free', difficulty: d }),
    }, [
      el('span', { class: 'difficulty-name', text: d.name }),
      el('span', { class: 'difficulty-cards', text: `${d.pairs * 2} cards` }),
      el('span', { class: 'difficulty-best', text: best ? `Best: ${best.moves} moves` : 'No score yet' }),
    ]);
  }));

  $('soundToggle').checked = Store.data.settings.sound;
  $('namesToggle').checked = Store.data.settings.showNames;
}

$('tabLevels').addEventListener('click', () => { App.mode = 'levels'; renderMenu(); });
$('tabFree').addEventListener('click', () => { App.mode = 'free'; renderMenu(); });
$('switchPlayer').addEventListener('click', goToPlayers);
$('homeButton').addEventListener('click', () => {
  if (Game.active && !Game.over) {
    confirmQuit(goToPlayers);
  } else {
    goToPlayers();
  }
});

$('soundToggle').addEventListener('change', e => {
  Store.data.settings.sound = Sound.enabled = e.target.checked;
  Store.save();
  Sound.flip();
});
$('namesToggle').addEventListener('change', e => {
  Store.data.settings.showNames = e.target.checked;
  Store.save();
});

// ---------- Game ----------
const Game = {
  active: false,
  over: false,
  cards: [],
  open: [], // indexes of face-up, unmatched cards (max 2)
  locked: true,
  moves: 0,
  matched: 0,
  pairs: 0,
  startTime: 0,
  elapsed: 0,
  timerId: null,
  timeouts: [],
  config: null,
};

function later(fn, ms) {
  const id = setTimeout(fn, ms);
  Game.timeouts.push(id);
  return id;
}

function stopGame() {
  clearInterval(Game.timerId);
  Game.timeouts.forEach(clearTimeout);
  Game.timeouts = [];
  Game.timerId = null;
  Game.active = false;
}

function startGame(config) {
  stopGame();
  const theme = THEMES[App.player.theme] || THEMES.colors;
  const pairs = config.mode === 'levels' ? config.level.pairs : config.difficulty.pairs;
  const chosen = shuffle(theme.items).slice(0, pairs);
  const deck = shuffle(chosen.flatMap(item => [item, item]));

  Object.assign(Game, {
    active: true,
    over: false,
    config: { ...config, theme, pairs },
    cards: deck.map(item => ({ item, kind: item.kind || theme.kind, matched: false, faceUp: false })),
    open: [],
    locked: true,
    moves: 0,
    matched: 0,
    pairs,
    elapsed: 0,
    startTime: 0,
  });

  $('hudTitle').textContent = config.mode === 'levels'
    ? `Level ${config.level.number} · ${theme.name}`
    : `${config.difficulty.name} · ${theme.name}`;

  buildBoard();
  updateHud();
  showScreen('gameScreen');
  layoutBoard();

  // Deal animation, then optional peek, then play.
  const peek = config.mode === 'levels' ? config.level.peek : 0;
  const dealTime = reducedMotion.matches ? 0 : 450 + deck.length * 25;
  $('board').classList.add('dealing');
  later(() => {
    $('board').classList.remove('dealing');
    if (peek) {
      $('peekBanner').hidden = false;
      Game.cards.forEach((_, i) => setFace(i, true));
      later(() => {
        $('peekBanner').hidden = true;
        Game.cards.forEach((_, i) => setFace(i, false));
        later(beginPlay, 500);
      }, peek);
    } else {
      beginPlay();
    }
  }, dealTime);
}

function beginPlay() {
  Game.locked = false;
  Game.startTime = performance.now();
  Game.timerId = setInterval(tick, 250);
  announce(`Game started. Find ${Game.pairs} pairs.`);
  $('board').querySelector('.card')?.focus({ preventScroll: true });
}

function tick() {
  Game.elapsed = (performance.now() - Game.startTime) / 1000;
  updateHud();
  const limit = Game.config.level?.timeLimit;
  if (limit && Game.elapsed >= limit && !Game.over) endGame(false, "Time's up!");
}

// Perceived brightness of a #rrggbb color, 0 (black) to 1 (white).
function isLight(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b > 0.85;
}

function renderFace(card) {
  const { item, kind } = card;
  const showNames = Store.data.settings.showNames;
  const face = el('span', { class: `card-face card-front kind-${kind}` });
  if (kind === 'color') {
    face.style.setProperty('--swatch', item.hex);
    if (isLight(item.hex)) face.classList.add('light');
    face.append(el('span', { class: 'swatch' }));
  } else if (kind === 'emoji') {
    face.append(el('span', { class: 'emoji', text: item.char }));
  } else {
    face.append(el('span', { class: 'art', html: item.svg }));
  }
  if (showNames) face.append(el('span', { class: `card-label${item.name.length > 10 ? ' long' : ''}`, text: item.name }));
  return face;
}

function buildBoard() {
  const board = $('board');
  board.replaceChildren(...Game.cards.map((card, i) => {
    const button = el('button', {
      type: 'button', class: 'card', 'data-index': String(i),
      'aria-label': `Card ${i + 1}, face down`,
      style: `--deal-delay:${i * 25}ms`,
    }, el('span', { class: 'card-inner' }, [
      el('span', { class: 'card-face card-back' }, el('span', { class: 'snap-oval', text: 'SNAP!' })),
      renderFace(card),
    ]));
    return button;
  }));
}

function cardEl(i) {
  return $('board').children[i];
}

function setFace(i, up) {
  const card = Game.cards[i];
  const node = cardEl(i);
  if (card.faceUp !== up) {
    // Restart the flip animation (see .flipping in style.css).
    node.classList.remove('flipping');
    void node.offsetWidth;
    node.classList.add('flipping');
  }
  card.faceUp = up;
  node.classList.toggle('is-flipped', up);
  node.setAttribute('aria-label', card.matched
    ? `${card.item.name}, matched`
    : up ? `${card.item.name}` : `Card ${i + 1}, face down`);
}

function flipCard(i) {
  const card = Game.cards[i];
  if (!Game.active || Game.over || Game.locked || card.matched || card.faceUp) return;

  setFace(i, true);
  Sound.flip();
  Game.open.push(i);

  if (Game.open.length < 2) return;

  Game.moves++;
  Game.locked = true;
  updateHud();
  const [a, b] = Game.open;
  const isMatch = Game.cards[a].item.key === Game.cards[b].item.key;

  if (isMatch) {
    later(() => {
      for (const idx of [a, b]) {
        Game.cards[idx].matched = true;
        setFace(idx, true);
        cardEl(idx).classList.add('is-matched');
      }
      Sound.match();
      Game.matched++;
      Game.open = [];
      updateHud();
      announce(`Match! ${Game.cards[a].item.name}. ${Game.pairs - Game.matched} pairs left.`);
      if (Game.matched === Game.pairs) {
        later(() => endGame(true), 600);
      } else if (outOfMoves()) {
        later(() => endGame(false, 'Out of moves!'), 600);
      } else {
        Game.locked = false;
      }
    }, 450);
  } else {
    later(() => {
      Sound.miss();
      for (const idx of [a, b]) cardEl(idx).classList.add('is-miss');
    }, 500);
    later(() => {
      for (const idx of [a, b]) {
        cardEl(idx).classList.remove('is-miss');
        setFace(idx, false);
      }
      Game.open = [];
      announce('Not a match.');
      if (outOfMoves()) {
        later(() => endGame(false, 'Out of moves!'), 400);
      } else {
        Game.locked = false;
      }
    }, 1200);
  }
}

function outOfMoves() {
  const limit = Game.config.level?.moveLimit;
  return limit && Game.moves >= limit && Game.matched < Game.pairs;
}

function updateHud() {
  const limit = Game.config.level?.moveLimit;
  const movesEl = $('hudMoves');
  movesEl.textContent = limit ? `${Game.moves} / ${limit}` : Game.moves;
  movesEl.parentElement.classList.toggle('warn', !!limit && limit - Game.moves <= 3);

  $('hudPairs').textContent = `${Game.matched} / ${Game.pairs}`;

  const timeLimit = Game.config.level?.timeLimit;
  const timeEl = $('hudTime');
  if (timeLimit) {
    const left = Math.max(0, timeLimit - Game.elapsed);
    timeEl.textContent = formatTime(Math.ceil(left));
    timeEl.parentElement.classList.toggle('warn', left <= 15);
    timeEl.previousElementSibling.textContent = 'Time left';
  } else {
    timeEl.textContent = formatTime(Math.floor(Game.elapsed));
    timeEl.parentElement.classList.remove('warn');
    timeEl.previousElementSibling.textContent = 'Time';
  }
}

function endGame(won, reason) {
  if (Game.over) return;
  Game.over = true;
  Game.locked = true;
  clearInterval(Game.timerId);
  Game.elapsed = (performance.now() - Game.startTime) / 1000;
  updateHud();

  const { mode, level, difficulty, theme, pairs } = Game.config;
  const result = { moves: Game.moves, time: Math.round(Game.elapsed), stars: starsFor(Game.moves, pairs) };
  const p = App.player;

  if (!won) {
    Sound.lose();
    announce(`${reason} Try again!`);
    openModal({
      title: reason,
      body: [
        el('p', { class: 'result-emoji', text: '😅' }),
        el('p', { text: `You found ${Game.matched} of ${pairs} pairs. So close. Give it another go!` }),
      ],
      actions: [
        { label: 'Menu', onClick: backToMenu },
        { label: 'Try again', primary: true, onClick: () => startGame(Game.config) },
      ],
    });
    return;
  }

  Sound.win();
  celebrate();
  const stats = el('div', { class: 'result-stats' }, [
    statBlock('Moves', result.moves),
    statBlock('Time', formatTime(result.time)),
  ]);
  const stars = el('p', { class: 'result-stars', 'aria-label': `${result.stars} out of 3 stars` },
    [1, 2, 3].map(n => el('span', { class: n <= result.stars ? 'star on' : 'star', style: `--n:${n}`, text: '★' })));

  if (mode === 'levels') {
    const wasLast = level.number === LEVELS.length;
    const firstClear = !p.levels[level.number];
    Store.recordLevel(p, level.number, result);
    const next = LEVELS[level.number]; // next level (0-based index = number)
    const message = wasLast
      ? 'You beat the final level. You are a Memory Master! 🏆'
      : firstClear ? `Level ${level.number + 1} unlocked!` : 'Nice work!';
    announce(`Level complete with ${result.stars} stars. ${message}`);
    openModal({
      title: `Level ${level.number} complete!`,
      body: [stars, stats, el('p', { class: 'result-note', text: message })],
      actions: [
        { label: 'Menu', onClick: backToMenu },
        { label: 'Replay', onClick: () => startGame(Game.config) },
        ...(next ? [{ label: 'Next level →', primary: true, onClick: () => startGame({ mode: 'levels', level: next }) }] : []),
      ],
    });
  } else {
    const key = `${theme.id}|${difficulty.id}`;
    const rank = Store.recordScore(p, key, result);
    const list = el('ol', { class: 'score-list' }, p.scores[key].map((s, i) =>
      el('li', { class: i === rank ? 'new' : '' }, [
        el('span', { text: `${s.moves} moves` }),
        el('span', { class: 'score-time', text: formatTime(s.time) }),
      ])));
    const note = rank === 0 ? 'New best score! 🎉' : rank > 0 ? `That's #${rank + 1} on your list!` : 'Keep practicing to make the top 10!';
    announce(`You won in ${result.moves} moves. ${note}`);
    openModal({
      title: 'You did it!',
      body: [stars, stats, el('p', { class: 'result-note', text: note }),
        el('h3', { class: 'score-heading', text: `Top 10 · ${theme.name} · ${difficulty.name}` }), list],
      actions: [
        { label: 'Menu', onClick: backToMenu },
        { label: 'Play again', primary: true, onClick: () => startGame(Game.config) },
      ],
    });
  }
}

function statBlock(label, value) {
  return el('div', { class: 'result-stat' }, [el('span', { class: 'result-stat-value', text: String(value) }), el('span', { class: 'result-stat-label', text: label })]);
}

function backToMenu() {
  stopGame();
  renderMenu();
  showScreen('menuScreen');
}

function confirmQuit(then) {
  const wasLocked = Game.locked;
  const running = Game.timerId !== null && !Game.over;
  const pausedAt = performance.now();
  Game.locked = true;
  if (running) { clearInterval(Game.timerId); Game.timerId = null; }
  openModal({
    title: 'Leave this game?',
    body: el('p', { text: 'Your progress on this board will be lost.' }),
    actions: [
      {
        label: 'Keep playing', onClick: () => {
          Game.locked = wasLocked;
          if (running) {
            Game.startTime += performance.now() - pausedAt; // don't count the paused time
            Game.timerId = setInterval(tick, 250);
          }
        },
      },
      { label: 'Leave', primary: true, onClick: then },
    ],
  });
}

$('quitGame').addEventListener('click', () => {
  if (Game.over || Game.moves === 0) backToMenu();
  else confirmQuit(backToMenu);
});

// Card clicks (one listener for the whole board)
$('board').addEventListener('click', e => {
  const card = e.target.closest('.card');
  if (card) flipCard(Number(card.dataset.index));
});

// Arrow-key navigation between cards
$('board').addEventListener('keydown', e => {
  const card = e.target.closest('.card');
  if (!card) return;
  const cols = Number(getComputedStyle($('board')).getPropertyValue('--cols')) || 4;
  const i = Number(card.dataset.index);
  const moves = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols };
  if (!(e.key in moves)) return;
  e.preventDefault();
  const next = i + moves[e.key];
  if (next >= 0 && next < Game.cards.length) cardEl(next).focus();
});

// ---------- Board layout: choose columns that make the cards as big as possible ----------
function layoutBoard() {
  const wrap = $('boardWrap');
  const board = $('board');
  const n = Game.cards.length;
  if (!n || $('gameScreen').hidden) return;

  const gap = window.innerWidth < 600 ? 8 : 14;
  const width = wrap.clientWidth;
  const height = Math.max(240, window.innerHeight - wrap.getBoundingClientRect().top - 16);
  const aspect = 0.78; // card width / height

  let best = { size: 0, cols: 4 };
  for (let cols = 2; cols <= Math.min(n, 9); cols++) {
    const rows = Math.ceil(n / cols);
    const cardW = Math.min((width - gap * (cols - 1)) / cols, ((height - gap * (rows - 1)) / rows) * aspect);
    // Prefer layouts without a ragged last row.
    const score = cardW * (n % cols === 0 ? 1 : 0.9);
    if (score > best.size) best = { size: score, cols, cardW };
  }

  const cardW = Math.floor(Math.min(best.cardW, 180));
  board.style.setProperty('--cols', best.cols);
  board.style.setProperty('--card-w', `${cardW}px`);
  board.style.setProperty('--gap', `${gap}px`);
}

window.addEventListener('resize', layoutBoard);

// ---------- Confetti ----------
function celebrate() {
  if (reducedMotion.matches) return;
  const box = $('confetti');
  const colors = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#fb8c00', '#f48fb1'];
  const pieces = Array.from({ length: 90 }, () => el('span', {
    style: [
      `left:${Math.random() * 100}%`,
      `background:${colors[Math.floor(Math.random() * colors.length)]}`,
      `animation-duration:${1.8 + Math.random() * 1.6}s`,
      `animation-delay:${Math.random() * 0.4}s`,
      `--drift:${(Math.random() - 0.5) * 200}px`,
      `--spin:${Math.random() * 720}deg`,
    ].join(';'),
  }));
  box.replaceChildren(...pieces);
  setTimeout(() => box.replaceChildren(), 4000);
}

// ---------- Start up ----------
Store.load();
Sound.enabled = Store.data.settings.sound;
goToPlayers();
