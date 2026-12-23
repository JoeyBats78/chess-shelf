// Replays every game used in the hall and fails on the first illegal move.
import { Chess } from 'chess.js';
import { GAMES, HERO_GAME, STAGE_GAME } from '../src/games.js';
let bad = 0;
for (const g of [HERO_GAME, STAGE_GAME, ...GAMES]) {
  const c = new Chess(), mv = g.moves.split(' '), n = g.stop ?? mv.length;
  try {
    if (n > mv.length) throw new Error(`stop ${n} > ${mv.length} moves`);
    mv.slice(0, n).forEach(m => c.move(m, { strict: true }));
    console.log('ok ', (g.id ?? 'opera').padEnd(11), n, c.isCheckmate() ? 'mate' : '    ', c.fen());
  } catch (e) { bad++; console.log('BAD', g.id, e.message, c.fen()); }
}
process.exit(bad ? 1 : 0);
