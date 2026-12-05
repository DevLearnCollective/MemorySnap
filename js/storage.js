// Player data saved in the browser (localStorage).
// A new key is used so Memory Snap 2 never corrupts data from the original game;
// players from the original game are imported once on first load.
const STORAGE_KEY = 'memorySnap2';

const Store = {
  data: null,

  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      this.data = null;
    }
    if (!this.data || !Array.isArray(this.data.players)) {
      this.data = { version: 1, players: [], settings: { sound: true, showNames: true } };
      this.importLegacyPlayers();
      this.save();
    }
    // Convert any picture avatars saved before emoji avatars existed.
    for (const player of this.data.players) player.avatar = resolveAvatar(player.avatar);
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Storage full or blocked (e.g. private mode): the game still works for this session.
    }
  },

  // Original Memory Snap stored [{username, image, scores: [moves...]}] under "users".
  // Those games were always 8 color cards, i.e. Colors / Easy.
  importLegacyPlayers() {
    let legacy;
    try {
      legacy = JSON.parse(localStorage.getItem('users'));
    } catch {
      return;
    }
    if (!Array.isArray(legacy)) return;
    for (const old of legacy) {
      if (!old || typeof old.username !== 'string' || !old.username.trim()) continue;
      if (this.findPlayer(old.username)) continue;
      const player = this.newPlayer(old.username.trim(), old.image);
      const scores = Array.isArray(old.scores) ? old.scores.filter(Number.isFinite) : [];
      if (scores.length) {
        player.scores['colors|easy'] = scores.slice(0, 10).map(moves => ({ moves, time: null, date: null }));
      }
      this.data.players.push(player);
    }
  },

  newPlayer(name, avatar) {
    return {
      name,
      avatar: resolveAvatar(avatar),
      created: Date.now(),
      theme: 'colors',
      levels: {}, // { [levelNumber]: { stars, moves, time } }
      scores: {}, // { "theme|difficulty": [{ moves, time, date }] } top 10
    };
  },

  findPlayer(name) {
    const lower = name.trim().toLowerCase();
    return this.data.players.find(p => p.name.toLowerCase() === lower);
  },

  addPlayer(name, avatar) {
    const player = this.newPlayer(name, avatar);
    this.data.players.push(player);
    this.save();
    return player;
  },

  deletePlayer(player) {
    this.data.players = this.data.players.filter(p => p !== player);
    this.save();
  },

  highestUnlocked(player) {
    let n = 1;
    while (player.levels[n] && n < LEVELS.length) n++;
    return n;
  },

  totalStars(player) {
    return Object.values(player.levels).reduce((sum, l) => sum + (l.stars || 0), 0);
  },

  recordLevel(player, number, result) {
    const prev = player.levels[number];
    player.levels[number] = {
      stars: Math.max(result.stars, prev?.stars || 0),
      moves: Math.min(result.moves, prev?.moves ?? Infinity),
      time: Math.min(result.time, prev?.time ?? Infinity),
    };
    this.save();
    return !prev || result.stars > prev.stars;
  },

  // Returns the 0-based rank of the new score in the top 10, or -1 if it didn't make it.
  recordScore(player, key, result) {
    const list = player.scores[key] || [];
    const entry = { moves: result.moves, time: result.time, date: Date.now() };
    list.push(entry);
    list.sort((a, b) => a.moves - b.moves || (a.time ?? Infinity) - (b.time ?? Infinity));
    player.scores[key] = list.slice(0, 10);
    this.save();
    return player.scores[key].indexOf(entry);
  },
};

// Player avatars: emoji on a pastel circle (no image files).
const AVATARS = [
  // The first 12 match the pictures from the original Memory Snap.
  ['apple', 'Apple', '🍎', '#ffcdd2'], ['banana', 'Banana', '🍌', '#fff9c4'], ['sprout', 'Sprout', '🌱', '#dcedc8'],
  ['caterpillar', 'Caterpillar', '🐛', '#c8e6c9'], ['drumstick', 'Drumstick', '🍗', '#ffe0b2'], ['drum', 'Drum', '🥁', '#ffccbc'],
  ['honey', 'Honey', '🍯', '#ffecb3'], ['house', 'House', '🏠', '#bbdefb'], ['log', 'Log', '🪵', '#d7ccc8'],
  ['pencil', 'Pencil', '✏️', '#fff59d'], ['sailboat', 'Sailboat', '⛵', '#b3e5fc'], ['scissors', 'Scissors', '✂️', '#e1bee7'],
  ['rocket', 'Rocket', '🚀', '#c5cae9'], ['rainbow', 'Rainbow', '🌈', '#b2ebf2'], ['unicorn', 'Unicorn', '🦄', '#f8bbd0'],
  ['dinosaur', 'Dinosaur', '🦖', '#c8e6c9'], ['robot', 'Robot', '🤖', '#cfd8dc'], ['star', 'Star', '⭐', '#fff9c4'],
  ['soccer', 'Soccer Ball', '⚽', '#dcedc8'], ['guitar', 'Guitar', '🎸', '#ffe0b2'], ['crown', 'Crown', '👑', '#ffecb3'],
  ['ghost', 'Ghost', '👻', '#e1bee7'], ['cactus', 'Cactus', '🌵', '#dcedc8'], ['whale', 'Whale', '🐳', '#b3e5fc'],
].map(([id, name, char, bg]) => ({ id, name, char, bg }));

// Image paths saved by the original game (and early Memory Snap 2 builds) -> emoji avatar id.
const LEGACY_AVATARS = {
  'img/apples.png': 'apple', 'img/banana.png': 'banana', 'img/bean.png': 'sprout',
  'img/caterpillar.png': 'caterpillar', 'img/chickenwing.png': 'drumstick', 'img/drum.png': 'drum',
  'img/honey.png': 'honey', 'img/house.png': 'house', 'img/log.png': 'log',
  'img/pencil.png': 'pencil', 'img/sailboat.png': 'sailboat', 'img/scissors.png': 'scissors',
};

function resolveAvatar(value) {
  if (AVATARS.some(a => a.id === value)) return value;
  return LEGACY_AVATARS[value] || AVATARS[0].id;
}

function findAvatar(id) {
  return AVATARS.find(a => a.id === id) || AVATARS[0];
}
