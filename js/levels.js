// Free Play difficulties: the player picks how many cards are dealt.
const DIFFICULTIES = [
  { id: 'easy', name: 'Easy', pairs: 4 },
  { id: 'medium', name: 'Medium', pairs: 6 },
  { id: 'hard', name: 'Hard', pairs: 8 },
  { id: 'expert', name: 'Expert', pairs: 12 },
  { id: 'master', name: 'Master', pairs: 16 },
];

// Adventure levels. Difficulty ramps up through:
//  - more pairs on the board
//  - a shorter "peek" at the start (all cards shown face up), then none
//  - a move limit, and later a time limit (seconds)
const LEVELS = [
  { pairs: 4, peek: 3000 },
  { pairs: 5, peek: 2500 },
  { pairs: 6, peek: 2000 },
  { pairs: 6, peek: 1000 },
  { pairs: 8, peek: 1500 },
  { pairs: 8, peek: 0 },
  { pairs: 8, peek: 0, moveLimit: 20 },
  { pairs: 10, peek: 1000 },
  { pairs: 10, peek: 0, moveLimit: 24 },
  { pairs: 12, peek: 1000 },
  { pairs: 12, peek: 0, moveLimit: 28 },
  { pairs: 12, peek: 0, moveLimit: 26, timeLimit: 120 },
  { pairs: 14, peek: 0, moveLimit: 32 },
  { pairs: 14, peek: 0, moveLimit: 30, timeLimit: 150 },
  { pairs: 16, peek: 0, moveLimit: 36, timeLimit: 180 },
].map((level, i) => ({ number: i + 1, ...level }));

// Star rating: fewer moves (pair attempts) = more stars.
function starsFor(moves, pairs) {
  if (moves <= Math.round(pairs * 1.6)) return 3;
  if (moves <= Math.round(pairs * 2.2)) return 2;
  return 1;
}

function describeLevel(level) {
  const parts = [`${level.pairs * 2} cards`];
  parts.push(level.peek ? `${level.peek / 1000}s peek` : 'no peek');
  if (level.moveLimit) parts.push(`${level.moveLimit} moves`);
  if (level.timeLimit) parts.push(`${level.timeLimit}s`);
  return parts.join(' · ');
}
