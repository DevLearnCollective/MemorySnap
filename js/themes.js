// Card themes: what the player is trying to match.
// Each item has a unique `key` and a kid-friendly `name`.
// Item kinds: color (hex fill), emoji (character), svg (inline illustration).

// ---------- Tree illustrations (sticker style, 100x100 viewBox) ----------
const SHADOW = '<ellipse cx="50" cy="95" rx="24" ry="3.5" fill="rgba(0,0,0,.15)"/>';
const BARK = '#8b5a2b';

function treeSvg(inner) {
  return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${SHADOW}${inner}</svg>`;
}

function roundCanopy(main, dark, light) {
  return `
    <rect x="44" y="55" width="12" height="40" rx="3" fill="${BARK}"/>
    <path d="M50 72 L38 60 M50 66 L62 56" stroke="${BARK}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="33" cy="46" r="19" fill="${dark}"/>
    <circle cx="67" cy="46" r="19" fill="${dark}"/>
    <circle cx="50" cy="52" r="18" fill="${dark}"/>
    <circle cx="50" cy="30" r="24" fill="${main}"/>
    <circle cx="36" cy="40" r="14" fill="${main}"/>
    <circle cx="64" cy="40" r="14" fill="${main}"/>
    <circle cx="41" cy="22" r="7" fill="${light}" opacity=".8"/>`;
}

const STAR = '<polygon points="50,0 52.06,5.17 57.61,5.53 53.33,9.08 54.70,14.47 50,11.5 45.30,14.47 46.67,9.08 42.39,5.53 47.94,5.17" fill="#ffd54f" stroke="#f9a825" stroke-width="1"/>';

function pineTiers(c1, c2, c3, top = 8) {
  return `
    <rect x="45" y="78" width="10" height="17" rx="2" fill="#7b4a26"/>
    <polygon points="50,${top + 36} 84,80 16,80" fill="${c1}"/>
    <polygon points="50,${top + 18} 78,58 22,58" fill="${c2}"/>
    <polygon points="50,${top} 71,38 29,38" fill="${c3}"/>`;
}

const TREES = [
  { key: 'oak', name: 'Oak', svg: treeSvg(roundCanopy('#4caf50', '#388e3c', '#a5d6a7')) },
  { key: 'pine', name: 'Pine', svg: treeSvg(pineTiers('#1b5e20', '#2e7d32', '#388e3c')) },
  {
    key: 'spruce', name: 'Snowy Spruce', svg: treeSvg(`
      ${pineTiers('#1f6f5c', '#25806a', '#2c9378')}
      <path d="M16 80 Q24 73 32 80 Q41 73 50 80 Q59 73 68 80 Q76 73 84 80 Z" fill="#fff"/>
      <path d="M22 58 Q29 52 36 58 Q43 52 50 58 Q57 52 64 58 Q71 52 78 58 Z" fill="#fff"/>
      <polygon points="50,8 58,20 50,17 42,20" fill="#fff"/>`),
  },
  {
    key: 'christmas', name: 'Christmas Tree', svg: treeSvg(`
      ${pineTiers('#2e7d32', '#388e3c', '#43a047', 12)}
      <path d="M30 50 Q50 58 70 46 M24 70 Q50 80 78 66" stroke="#ffd54f" stroke-width="2.5" fill="none"/>
      <circle cx="40" cy="34" r="3.5" fill="#e53935"/><circle cx="58" cy="44" r="3.5" fill="#1e88e5"/>
      <circle cx="36" cy="60" r="3.5" fill="#fdd835"/><circle cx="62" cy="62" r="3.5" fill="#e53935"/>
      <circle cx="48" cy="74" r="3.5" fill="#8e24aa"/><circle cx="72" cy="76" r="3.5" fill="#1e88e5"/>
      ${STAR}`),
  },
  {
    key: 'palm', name: 'Palm', svg: treeSvg(`
      <path d="M50 95 Q44 70 54 38" stroke="#b07a40" stroke-width="9" fill="none" stroke-linecap="round"/>
      <path d="M46 84 h8 M46 74 h8 M48 64 h8 M50 54 h7" stroke="#8a5a2b" stroke-width="2" stroke-linecap="round"/>
      <path d="M54 38 Q30 26 8 42 Q30 33 54 41 Z" fill="#43a047"/>
      <path d="M54 38 Q36 12 16 14 Q38 22 54 38 Z" fill="#4caf50"/>
      <path d="M54 38 Q72 10 90 16 Q72 23 54 38 Z" fill="#4caf50"/>
      <path d="M54 38 Q80 27 94 46 Q76 36 54 41 Z" fill="#43a047"/>
      <path d="M54 38 Q51 14 60 4 Q61 20 54 38 Z" fill="#66bb6a"/>
      <circle cx="50" cy="43" r="4.5" fill="#6d4c41"/><circle cx="58" cy="44" r="4.5" fill="#5d4037"/><circle cx="54" cy="49" r="4.5" fill="#6d4c41"/>`),
  },
  {
    key: 'birch', name: 'Birch', svg: treeSvg(`
      <rect x="45" y="48" width="10" height="47" rx="3" fill="#fafafa" stroke="#bdbdbd" stroke-width="1"/>
      <path d="M45 58 h4 M51 66 h4 M45 76 h5 M50 86 h5" stroke="#424242" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="50" cy="34" rx="27" ry="28" fill="#9ccc65"/>
      <ellipse cx="40" cy="26" rx="10" ry="12" fill="#c5e1a5" opacity=".8"/>
      <ellipse cx="62" cy="44" rx="10" ry="9" fill="#8bc34a"/>`),
  },
  {
    key: 'willow', name: 'Willow', svg: treeSvg(`
      <rect x="45" y="50" width="10" height="45" rx="3" fill="${BARK}"/>
      <path d="M16 64 Q14 12 50 10 Q86 12 84 64 Z" fill="#7cb342"/>
      <path d="M22 40 v28 M30 34 v34 M38 30 v40 M62 30 v40 M70 34 v34 M78 40 v28" stroke="#558b2f" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="40" cy="22" rx="12" ry="6" fill="#aed581" opacity=".8"/>`),
  },
  {
    key: 'cherry', name: 'Cherry Blossom', svg: treeSvg(`
      <path d="M50 95 L50 60 Q48 52 38 44 M50 64 Q56 54 66 48" stroke="#5d4037" stroke-width="7" fill="none" stroke-linecap="round"/>
      <circle cx="32" cy="40" r="17" fill="#f48fb1"/><circle cx="68" cy="40" r="17" fill="#f48fb1"/>
      <circle cx="50" cy="28" r="22" fill="#f8bbd0"/><circle cx="50" cy="48" r="14" fill="#f48fb1"/>
      <circle cx="40" cy="22" r="2.5" fill="#fff"/><circle cx="58" cy="18" r="2.5" fill="#fff"/><circle cx="28" cy="40" r="2.5" fill="#fff"/>
      <circle cx="70" cy="36" r="2.5" fill="#fff"/><circle cx="52" cy="36" r="2.5" fill="#fff"/><circle cx="62" cy="50" r="2.5" fill="#fff"/>
      <circle cx="22" cy="80" r="2" fill="#f48fb1"/><circle cx="78" cy="86" r="2" fill="#f8bbd0"/>`),
  },
  {
    key: 'apple', name: 'Apple Tree', svg: treeSvg(`
      ${roundCanopy('#66bb6a', '#43a047', '#c8e6c9')}
      <circle cx="38" cy="36" r="4" fill="#e53935"/><circle cx="60" cy="28" r="4" fill="#e53935"/><circle cx="66" cy="48" r="4" fill="#e53935"/>
      <circle cx="46" cy="52" r="4" fill="#e53935"/><circle cx="28" cy="50" r="4" fill="#e53935"/>`),
  },
  {
    key: 'lemon', name: 'Lemon Tree', svg: treeSvg(`
      ${roundCanopy('#558b2f', '#33691e', '#9ccc65')}
      <ellipse cx="38" cy="36" rx="4.5" ry="3.5" fill="#ffeb3b"/><ellipse cx="60" cy="28" rx="4.5" ry="3.5" fill="#ffeb3b"/>
      <ellipse cx="66" cy="48" rx="4.5" ry="3.5" fill="#ffeb3b"/><ellipse cx="46" cy="52" rx="4.5" ry="3.5" fill="#ffeb3b"/>
      <ellipse cx="28" cy="50" rx="4.5" ry="3.5" fill="#ffeb3b"/>`),
  },
  {
    key: 'maple', name: 'Autumn Maple', svg: treeSvg(`
      ${roundCanopy('#fb8c00', '#e53935', '#ffcc80')}
      <circle cx="58" cy="40" r="9" fill="#fdd835" opacity=".7"/>
      <circle cx="20" cy="84" r="3" fill="#fb8c00"/><circle cx="80" cy="78" r="3" fill="#e53935"/><circle cx="70" cy="90" r="2.5" fill="#fdd835"/>`),
  },
  {
    key: 'baobab', name: 'Baobab', svg: treeSvg(`
      <path d="M36 95 Q42 62 40 34 L60 34 Q58 62 64 95 Z" fill="#a1887f"/>
      <path d="M44 40 Q34 30 26 24 M50 36 Q50 24 50 16 M56 40 Q66 30 74 24" stroke="#a1887f" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="24" cy="22" rx="14" ry="6" fill="#7cb342"/><ellipse cx="50" cy="14" rx="14" ry="6" fill="#8bc34a"/>
      <ellipse cx="76" cy="22" rx="14" ry="6" fill="#7cb342"/>
      <path d="M44 60 Q48 66 46 76" stroke="#8d6e63" stroke-width="2" fill="none"/>`),
  },
  {
    key: 'acacia', name: 'Acacia', svg: treeSvg(`
      <path d="M50 95 L50 62 L32 38 M50 62 L68 38 M50 62 L50 40" stroke="#6d4c41" stroke-width="5" fill="none" stroke-linecap="round"/>
      <ellipse cx="50" cy="36" rx="44" ry="10" fill="#689f38"/>
      <ellipse cx="50" cy="30" rx="36" ry="9" fill="#8bc34a"/>
      <ellipse cx="38" cy="27" rx="12" ry="3.5" fill="#aed581"/>`),
  },
  {
    key: 'cypress', name: 'Cypress', svg: treeSvg(`
      <rect x="46" y="82" width="8" height="13" rx="2" fill="#6d4c41"/>
      <path d="M50 4 Q68 40 63 82 Q50 90 37 82 Q32 40 50 4 Z" fill="#33691e"/>
      <path d="M48 16 Q40 44 44 76" stroke="#558b2f" stroke-width="4" fill="none" stroke-linecap="round"/>`),
  },
  {
    key: 'bonsai', name: 'Bonsai', svg: treeSvg(`
      <path d="M50 82 Q38 70 52 60 Q64 52 46 42" stroke="#6d4c41" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="32" cy="50" rx="16" ry="8" fill="#43a047"/><ellipse cx="64" cy="40" rx="17" ry="8" fill="#43a047"/>
      <ellipse cx="44" cy="28" rx="18" ry="9" fill="#66bb6a"/>
      <rect x="24" y="80" width="52" height="5" rx="2" fill="#4e342e"/>
      <path d="M28 85 L72 85 L66 95 L34 95 Z" fill="#1565c0"/>`),
  },
  {
    key: 'redwood', name: 'Redwood', svg: treeSvg(`
      <rect x="44" y="30" width="12" height="65" rx="3" fill="#a0412d"/>
      <path d="M48 44 v40 M53 50 v38" stroke="#7f2f1f" stroke-width="1.5"/>
      <polygon points="50,2 66,40 34,40" fill="#2e7d32"/>
      <polygon points="50,14 70,54 30,54" fill="#1b5e20" opacity=".85"/>
      <polygon points="50,2 60,26 40,26" fill="#388e3c"/>`),
  },
  {
    key: 'aspen', name: 'Golden Aspen', svg: treeSvg(`
      <rect x="46" y="50" width="8" height="45" rx="3" fill="#f5f5f5" stroke="#bdbdbd" stroke-width="1"/>
      <path d="M46 62 h3 M51 74 h3 M46 84 h3" stroke="#616161" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="50" cy="34" rx="22" ry="31" fill="#fbc02d"/>
      <ellipse cx="44" cy="24" rx="8" ry="12" fill="#fff176" opacity=".8"/>
      <ellipse cx="58" cy="46" rx="8" ry="9" fill="#f9a825"/>`),
  },
];

// ---------- Theme definitions ----------
const THEMES = {
  colors: {
    id: 'colors',
    name: 'Colors',
    icon: '🎨',
    kind: 'color',
    items: [
      ['red', 'Red', '#e53935'], ['orange', 'Orange', '#fb8c00'], ['yellow', 'Yellow', '#fdd835'],
      ['green', 'Green', '#43a047'], ['blue', 'Blue', '#1e88e5'], ['purple', 'Purple', '#8e24aa'],
      ['pink', 'Pink', '#f48fb1'], ['brown', 'Brown', '#795548'], ['black', 'Black', '#212121'],
      ['white', 'White', '#ffffff'], ['gray', 'Gray', '#9e9e9e'], ['teal', 'Teal', '#00897b'],
      ['navy', 'Navy', '#1a237e'], ['lime', 'Lime', '#c0ca33'], ['sky', 'Sky Blue', '#81d4fa'],
      ['maroon', 'Maroon', '#880e4f'], ['lavender', 'Lavender', '#b39ddb'], ['gold', 'Gold', '#ffb300'],
    ].map(([key, name, hex]) => ({ key, name, hex })),
  },
  animals: {
    id: 'animals',
    name: 'Animals',
    icon: '🐾',
    kind: 'emoji',
    items: [
      ['dog', 'Dog', '🐶'], ['cat', 'Cat', '🐱'], ['mouse', 'Mouse', '🐭'], ['rabbit', 'Rabbit', '🐰'],
      ['fox', 'Fox', '🦊'], ['bear', 'Bear', '🐻'], ['panda', 'Panda', '🐼'], ['koala', 'Koala', '🐨'],
      ['tiger', 'Tiger', '🐯'], ['lion', 'Lion', '🦁'], ['cow', 'Cow', '🐮'], ['pig', 'Pig', '🐷'],
      ['frog', 'Frog', '🐸'], ['monkey', 'Monkey', '🐵'], ['chicken', 'Chicken', '🐔'], ['penguin', 'Penguin', '🐧'],
      ['owl', 'Owl', '🦉'], ['turtle', 'Turtle', '🐢'], ['elephant', 'Elephant', '🐘'], ['giraffe', 'Giraffe', '🦒'],
      ['octopus', 'Octopus', '🐙'], ['butterfly', 'Butterfly', '🦋'],
    ].map(([key, name, char]) => ({ key, name, char })),
  },
  trees: {
    id: 'trees',
    name: 'Trees',
    icon: '🌳',
    kind: 'svg',
    items: TREES,
  },
  vegetables: {
    id: 'vegetables',
    name: 'Vegetables',
    icon: '🥕',
    kind: 'emoji',
    items: [
      ['carrot', 'Carrot', '🥕'], ['broccoli', 'Broccoli', '🥦'], ['corn', 'Corn', '🌽'], ['eggplant', 'Eggplant', '🍆'],
      ['potato', 'Potato', '🥔'], ['tomato', 'Tomato', '🍅'], ['cucumber', 'Cucumber', '🥒'], ['chili', 'Chili Pepper', '🌶️'],
      ['bellpepper', 'Bell Pepper', '🫑'], ['onion', 'Onion', '🧅'], ['garlic', 'Garlic', '🧄'], ['lettuce', 'Lettuce', '🥬'],
      ['peas', 'Peas', '🫛'], ['mushroom', 'Mushroom', '🍄'], ['avocado', 'Avocado', '🥑'], ['sweetpotato', 'Sweet Potato', '🍠'],
      ['ginger', 'Ginger', '🫚'], ['beans', 'Beans', '🫘'],
    ].map(([key, name, char]) => ({ key, name, char })),
  },
};

// Mixed: every item from every theme, tagged with its own kind.
THEMES.mixed = {
  id: 'mixed',
  name: 'Mixed',
  icon: '🎲',
  kind: 'mixed',
  items: ['colors', 'animals', 'trees', 'vegetables'].flatMap(id =>
    THEMES[id].items.map(item => ({ ...item, key: `${id}:${item.key}`, kind: THEMES[id].kind }))),
};

const THEME_ORDER = ['colors', 'animals', 'trees', 'vegetables', 'mixed'];
