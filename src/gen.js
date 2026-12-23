// Makes whole films by itself: for "Lost script" and for testing.
import { NOUNS } from './words.js'; import { PAT, patsOf, slotList, group, adjFor, finish, story } from './english.js'; import { MAPS, DIR, near, FACTS, truth, walk } from './more.js'; import { STARS } from './stars.js';
const rnd = a => a[Math.random() * a.length | 0], shuffle = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const START = { test: 'hello', star: 'this', travel: 'welcome', big: 'went', party: 'phappy', me: 'mhi', mem: 'mbest', cm: 'clike' };
// the shortest way to the treasure, in words
export const routeFrom = f => { const w = walk(f); return route(f.map, [w.c, w.r, w.d]); };
export function route(map, from) { const m = MAPS[map], s0 = from || m.s, q = [[...s0, []]], seen = new Set([s0.join()]); while (q.length) { const [c, r, d, L] = q.shift(); if (c === m.t[0] && r === m.t[1]) return L; const go = (n, l) => { const k = n.join(); if (!seen.has(k)) { seen.add(k); q.push([...n, [...L, l]]); } }; for (let n = 1, x = c, y = r; n <= 3; n++) { x += DIR[d][0]; y += DIR[d][1]; if (x < 0 || y < 0 || x > 4 || y > 3 || (m.x && m.x[0] === x && m.x[1] === y)) break; go([x, y, d], n === 1 ? { p: 'go' } : { p: 'go', w: n === 2 ? 'two blocks' : 'three blocks' }); } go([c, r, (d + 1) % 4], { p: 'turn', w: 'right' }); go([c, r, (d + 3) % 4], { p: 'turn', w: 'left' }); } return []; }
// one random sentence of this type.  ok(key) = may this word be used?
export function randomLine(f, i, p, ok = () => true) {
  const P = PAT[p], l = { p }, st = story(f, i); for (const s of P.slots) { const [k, , opt, cond, fil] = s; if (cond && !cond(l)) continue; const L = slotList(s); if (k === 'adj') { const a = adjFor(l.o); if (a.length && Math.random() < .5) l.adj = rnd(a); continue; } if (opt && Math.random() < .45) continue; let vs = L.pick ? group(rnd(L.pick)).filter(v => v !== 'me' && ok(v)) : Array.isArray(L) ? L : Object.keys(L); if (fil) vs = vs.filter(v => fil(v, l, f)); if (k === 'x') vs = vs.filter(v => v !== l.o); if (!vs.length) return null; l[k] = rnd(vs); }
  if (P.who && Math.random() < .35) { const kn = st.known.filter(k => k !== l.o); if (kn.length && f.type === 'big' && Math.random() < .6) l.s = kn[0]; else l.s = 'We'; } return finish(l, f, i);
}
export function randomFilm(type, n = 4, o = {}) {
  const ok = o.ok || (() => true), g = o.g || 9, f = { type, star: o.star || rnd(Object.keys(STARS)), lines: [] };
  if (type === 'treasure') { f.map = Math.random() * (g >= 5 ? MAPS.length : 3) | 0; const m = MAPS[f.map]; let R = route(f.map); if (g < 5) R = R.flatMap(l => l.p === 'go' && l.w ? Array(l.w === 'two blocks' ? 2 : 3).fill({ p: 'go' }) : [l]); f.lines = [...R.slice(0, 9), { p: 'hby', w: rnd(near(m, ...m.t)) }].map(l => ({ ...l })); return f; }
  if (type === 'riddle') { f.hide = rnd(Object.keys(FACTS).filter(k => ok(k) && FACTS[k][0].length + FACTS[k][1].length > 3)); const all = shuffle(patsOf('riddle', g).filter(p => !/rno|rwho/.test(p)).flatMap(p => { const s = PAT[p].slots[0], L = slotList(s); return (L.pick ? group(L.pick[0]) : Object.keys(L)).map(v => ({ p, [s[0]]: v })); }).filter(l => truth(l, f.hide) === 1)); for (const l of all) if (f.lines.length < n - 1 && f.lines.filter(x => x.p === l.p).length < 1 + (l.p === 'rbe')) f.lines.push(l); f.lines.push({ p: 'rwho' }); return f; }
  const ps = patsOf(type, g).filter(p => p !== 'stunt' && p !== START[type]); if (START[type]) { let l; while (!l) l = randomLine(f, 0, START[type], ok); f.lines.push(l); } let guard = 0;
  while (f.lines.length < n && guard++ < 90) { const p = rnd(ps), l = randomLine(f, f.lines.length, p, ok); if (!l || (type !== 'day' && f.lines.some(x => x.p === p)) || (type === 'day' && f.lines.some(x => x.w === l.w))) continue; if (/doyou|chave/.test(p) && type === 'cm' && l.q === 'no') l.q = 'yes'; f.lines.push(l); } return f;
}
export { walk };
