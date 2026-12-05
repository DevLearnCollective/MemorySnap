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
      avatar: AVATARS.some(a => a.src === avatar) ? avatar : AVATARS[0].src,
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

const AVATARS = [
  ['img/apples.png', 'Apples'], ['img/banana.png', 'Bananas'], ['img/bean.png', 'Bean'],
  ['img/caterpillar.png', 'Caterpillar'], ['img/chickenwing.png', 'Chicken Wing'], ['img/drum.png', 'Drum'],
  ['img/honey.png', 'Honey'], ['img/house.png', 'House'], ['img/log.png', 'Log'],
  ['img/pencil.png', 'Pencil'], ['img/sailboat.png', 'Sailboat'], ['img/scissors.png', 'Scissors'],
].map(([src, name]) => ({ src, name }));
