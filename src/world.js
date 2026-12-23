// World: who is on the set, what has happened so far, and the building blocks every performance uses.
import * as T from 'three';
import { Actor, STARS } from './actor.js'; import { Creature } from './creature.js'; import { makeProp, PROPS } from './props.js';
import { Timeline, cams as K, out, back, ease } from './stage.js'; import { pose } from './poses.js';
import { NOUNS, COLORS, SIZE } from './words.js'; import { clayMat, clayMesh, Kit, canvasTex } from './clay.js';
export const PI = Math.PI, V = (x, y, z) => new T.Vector3(x, y, z), rr = (a, b) => a + Math.random() * (b - a), S = Math.sin, one = a => a[Math.random() * a.length | 0];
export const SCARY = ['shark', 'lion', 'tiger', 'wolf', 'crocodile', 'dinosaur', 'dragon', 'ghost', 'snake', 'spider', 'gorilla', 'bear', 'polar bear'];
export const SKYT = ['star', 'moon', 'rainbow', 'rocket', 'airplane'];
const MOODS = { hungry: 'hungry', sleepy: 'sleepy', angry: 'angry', happy: 'happy', sad: 'sad', scary: 'angry', cute: 'love', cool: 'cool', funny: 'laugh', strong: 'brave' };
export const H = a => a.h || a.userData?.h || 1;
// where a scene happens when the film has not said "went to ~" yet
const SPORTY = { soccer: 'stadium', baseball: 'stadium', basketball: 'park', tennis: 'park', dodgeball: 'school', volleyball: 'beach', badminton: 'park', golf: 'park', tag: 'park', 'hide-and-seek': 'house', cards: 'house', 'video games': 'house' };
const HOBBY = { swimming: 'beach', surfing: 'beach', fishing: 'beach', camping: 'forest', hiking: 'mountain', skiing: 'mountain', skateboarding: 'park', shopping: 'supermarket', dancing: 'studio', singing: 'studio' };
export const HABITAT = { lion: 'savanna', elephant: 'savanna', zebra: 'savanna', giraffe: 'savanna', hippo: 'savanna', camel: 'desert', snake: 'desert', monkey: 'rain forest', gorilla: 'rain forest', tiger: 'rain forest', crocodile: 'rain forest', frog: 'rain forest', koala: 'Australia', kangaroo: 'Australia', panda: 'China', bear: 'forest', fox: 'forest', wolf: 'forest', deer: 'forest', owl: 'forest', spider: 'forest', bird: 'forest', dragon: 'castle', unicorn: 'forest', 'polar bear': 'mountain', penguin: 'mountain', snowman: 'mountain', shark: 'beach', dolphin: 'beach', whale: 'beach', crab: 'beach', octopus: 'beach', jellyfish: 'beach', 'sea turtle': 'beach', seahorse: 'beach', fish: 'beach', cow: 'farm', pig: 'farm', sheep: 'farm', horse: 'farm', chicken: 'farm', duck: 'farm', ghost: 'haunted house', alien: 'space', dinosaur: 'rain forest' };
function autoPlace(l) { const n = NOUNS[l.o]; if (l.p === 'played') return SPORTY[l.o] || 'studio'; if (l.p === 'enjoyed' || l.p === 'youdo') return HOBBY[l.o]; if (l.p === 'saw') { if (/^(moon|star|rainbow|airplane|rocket|balloon|tree|flower|see fireworks|sandcastle)$/.test(l.o)) return 'park'; if (/^(car|bus|taxi|train|bike|unicycle)$/.test(l.o)) return 'town'; if (n?.cls === 'job') return 'town'; return HABITAT[l.o]; } if (l.p === 'had' || l.p === 'made') return PROPS[n?.en]?.big && !/piano|bed|sofa/.test(l.o) ? 'park' : (l.s && l.s !== 'I' && l.s !== 'We') ? null : 'house'; if (l.p === 'watched') return l.o === 'see fireworks' ? 'park' : 'house'; if (l.p === 'stunt') return { swam: 'beach', flew: 'town', sang: 'studio', danced: 'studio' }[l.w] || 'park'; if (l.p === 'wasw') return 'park'; return null; }
export const FREE4 = ['max', 'luna', 'zoe', 'betty'];
const CAST = { king: 'buzz', queen: 'pearl', farmer: 'duke', scientist: 'doc', singer: 'kiki', cook: 'finn', astronaut: 'zoe', doctor: 'finn', artist: 'ruby', teacher: 'betty', 'police officer': 'ace', pilot: 'ruby' };
export class World {
  constructor(stage) { this.st = stage; this.acts = null; this.reset({ star: 'max', type: 'big', lines: [] }); }
  reset(film) {
    const st = this.st; st.stop(); st.clear(); this.film = film; this.star = this.pal = null; this.cre = {}; this.ppl = {}; this.mine = {}; this.place = null; this.eaten = null; this.slime = 0; this.temp = []; this.job = film.job || ''; this.fixed = 0; this.wx = null; this.stolen = 0; this.hue = null; this.prod = null; this.pos = null;
    this.home = { test: 'studio', star: 'studio', travel: 'studio', day: 'house', nature: 'savanna', big: 'house', riddle: 'quiz', party: 'house', treasure: 'map', cm: 'shop', me: 'studio', mem: 'house' }[film.type] || 'studio'; st.place && st.night(false);
  }
  palId() { if (this.film.pal) return this.film.pal; const i = FREE4.indexOf(this.film.star); return FREE4[(i + 1) % 4]; }
  me() { if (!this.star) { this.star = new Actor(this.film.star, this.job); this.star.at(-.5, .7, 0); } return this.star; }
  friend() { if (!this.pal) { const id = this.palId(); if (id === 'meow') { const c = this.pal = new Creature('meow'); c.k *= 1.2; c.h *= 1.2; c.g.scale.setScalar(c.k); } else this.pal = new Actor(id); this.pal.at(.9, .55, 0); } return this.pal; }
  dress(job) { const o = this.me(), n = new Actor(this.film.star, job); n.at(o.x, o.z, o.ry); n.t = o.t; if (this.st.cast.has(o)) { this.off(o); this.st.add(n); } this.star = n; this.job = job; if (this.slime) this.paint(n, 0xb4f07c); return n; }
  paint(a, c, amt) { a.g.traverse(m => { if (m.material?.isMeshPhongMaterial && m.material.vertexColors) { m._m ||= m.material; m.material = c ? clayMat(c === 0xb4f07c ? { mix: 0x9be04a, amt: .55, shine: 80, spec: 0x667755 } : { mix: c, amt: amt ?? .8 }) : m._m; } }); }
  creature(key, adj, fresh) { if (this.cre[key] && !fresh) return this.cre[key]; if (this.cre[key]) this.off(this.cre[key]); const c = new Creature(NOUNS[key].en, { tint: COLORS[adj], scale: SIZE[adj] || 1 }); c.key = key; c.mood = MOODS[adj] || 'ok'; this.cre[key] = c; return c; }
  person(key, adj) { if (this.ppl[key]) return this.ppl[key]; const w = NOUNS[key].en, ks = Object.keys(STARS).filter(k => k !== this.film.star && k !== this.palId()); let id = CAST[w] || ks[w.length % ks.length]; if (!ks.includes(id)) id = ks[w.length % ks.length]; const a = new Actor(id, w); a.key = key; a.mood = MOODS[adj] || 'happy'; this.ppl[key] = a; return a; }
  thing(key, adj, o = {}) { const w = NOUNS[key]; return makeProp(w ? w.en : key, { tint: COLORS[adj], scale: (SIZE[adj] || 1) * (o.scale || 1) }); }
  extra(id, x, z = .2, ry = 0, o = {}) { const c = new Creature(id, o); c.at(x, z, ry); this.st.add(c); this.temp.push(c); return c; }
  isCre(k) { return NOUNS[k]?.cls === 'animal'; } isJob(k) { return NOUNS[k]?.cls === 'job'; }
  who(l) { const s = l.s || 'I'; return s === 'I' ? [this.me()] : s === 'We' ? [this.me(), this.friend()] : [this.isJob(s) ? this.person(s) : this.creature(s)]; }
  on(a, x, z = .5, ry = 0) { if (!this.st.cast.has(a)) this.st.add(a); a.at(x ?? a.x, z, ry); a.look = null; a.g.scale.setScalar(a.k); a.g.visible = true; pose(a, 'idle'); return a; }
  off(a) { if (a) { this.st.cast.delete(a); a.g.removeFromParent(); } }
  add(o, x, y, z, ry = 0) { this.st.put(o, x, y, z, ry); this.temp.push(o); return o; }
  only(...k) { for (const a of [...this.st.cast]) if (!k.includes(a)) this.off(a); }
  set(p) { this.place = p; this.st.setPlace(p); const a = this.star; if (p !== 'space' && a?.keepHat) { a.keepHat = 0; a.hatSlot.clear(); const h = STARS[a.id].hat; if (!a.L.job && h) a.wear(h); } }
  go(p) { if (this.place !== p) this.only(); this.set(p); }
  attach(a, obj, part = 'head') { const g = part === 'head' ? (a.head || a.hd) : (a.body?.isGroup ? a.body : a.b); g.add(obj); this.temp.push(obj); return obj; }
  held(a, obj, big) { const h = Math.max(H(obj), (obj.userData?.w || 0) * .8), cap = big || (a.star ? .72 : .66); if (h > cap) obj.scale.multiplyScalar(cap / h); const hh = Math.min(H(obj), cap * H(obj) / h); a.hold(obj, 'both', a.star ? [0, -hh * .42, .1] : [0, -hh * .3, .08]); return obj; }
  inHand(a, obj, side = 'R', off = [0, -.05, .06]) { if (a.star) a.hold(obj, side, off); else this.held(a, obj); return obj; }
  pic(id, cre) { return (this.pics ||= {})[id] ||= this.st.thumb(() => cre ? new Creature(id).g : makeProp(id)); }
  // set everything up for one sentence and return its timeline
  prepare(l, i = 0) {
    const st = this.st, tl = new Timeline(); this.i = i; st.stop(); this.tidy(); st.wx = this.wx; if (!this.place) this.go(this.home); if (/^(big|mem)$/.test(this.film.type) && !this.fixed) { const p = autoPlace(l); if (p && p !== this.place && !this.eaten) { this.set(p); } else if (i === 0) this.set(p || this.home); } if (l.p === 'lets' && SPORTY[l.o]) this.set(SPORTY[l.o]); if (this.slime && ++this.slime > 4) { this.slime = 0; this.paint(this.me(), 0); } st.night(false); const me = this.me(); me.mood = me.mood || 'ok';
    if (this.eaten && (!l.s || l.s === 'I' || l.s === 'We') && !/^was/.test(l.p)) this.spit(tl);
    this.acts[l.p](this, l, tl); if (l.m && l.o !== 'me' && !this.isJob(l.o)) this.crowd(l, tl); return tl;
  }
  // "I saw lions.": a few more come along
  crowd(l, tl) { const n = NOUNS[l.o]; [[-2.7, -.9], [3.4, -1.1], [.3, -1.6]].forEach(([x, z], i) => tl.at(1.1 + i * .22, () => { if (n.cls === 'animal') { const c = this.extra(n.en, x, z, x > 0 ? -.3 : .3, { tint: COLORS[l.adj], scale: (SIZE[l.adj] || 1) * .85 }); pose(c, 'cheer'); } else this.add(this.thing(l.o, l.adj), x, 0, z, .3); this.st.burst('star', V(x, .8, z + .6), 6); this.st.sfx('pop'); })); }
  tidy() { const st = this.st; for (const o of this.temp) st.remove(o); this.temp = []; st.bits.forEach(b => b.clear()); st.crewShow(false); for (const a of [this.star, this.pal, ...Object.values(this.cre), ...Object.values(this.ppl)]) if (a) { a.look = null; pose(a, 'idle'); a.g.scale.setScalar(a.k); a.drop(); if (a.star) { a.head.scale.setScalar(1); if (a.bigM) a.bigM.visible = false; const h = a.L.job ? null : STARS[a.id].hat; if (!a.L.job && !a.keepHat) { a.hatSlot.clear(); if (h) a.wear(h); } } } }
  play(l, i) { return this.st.play(this.prepare(l, i)); }
  spit(tl) {
    const c = this.eaten, me = this.me(), st = this.st; this.eaten = null; this.slime = 1; this.only(c); this.on(c, .9, .2, -.2);
    tl.now(() => { st.cut(K.wide(0, Math.max(6.6, H(c) * 3), Math.max(1.1, H(c) * .5))); pose(c, 'sick'); st.sfx('cough'); }).wait(.8).now(() => { pose(c, 'gulp'); st.sfx('pop'); this.on(me, .5, .9, .1); this.paint(me, 0xb4f07c); st.burst('slime', V(c.x - .4, 1, .8), 26); });
    const t = tl.c; tl.span(t, t + .55, k => { me.x = .5 - 1.5 * k; me.act = p => { p.y = S(k * PI) * 1.1; p.roll = k * 6.28; p.face = 'dizzy'; p.rate = 60; }; }); tl.wait(.55).now(() => { pose(me, 'dizzy'); st.sfx('thud'); st.burst('slime', V(-.9, .5, 1), 14); pose(c, 'idle'); st.sfx('eww'); }).wait(.9);
  }
}
// ---- building blocks ------------------------------------------------------------------------------------
export const walkTo = (w, tl, a, x, d = 1.2, o = {}) => { const t = tl.c; let x0, z0, n = -1; tl.at(t, () => { x0 = a.x; z0 = a.z; pose(a, o.p || 'walk'); a.ry = Math.atan2(x - x0, (o.z ?? a.z) - z0 || .001); }); tl.span(t, t + d, k => { a.x = x0 + (x - x0) * k; if (o.z !== undefined) a.z = z0 + (o.z - z0) * k; const m = Math.floor(k * d * 3); if (m !== n) { n = m; w.st.sfx('step', { v: .25 }); } }); tl.at(t + d, () => { a.x = x; pose(a, 'idle'); a.ry = o.ry ?? 0; }); tl.wait(d); };
export const react = (w, tl, a, p, d = 1.3, cam) => tl.now(() => { pose(a, p); if (cam) w.st.cut(cam); }).wait(d);
export const face = (a, b) => { a.look = b.g ? { get x() { return b.x; }, get z() { return b.z; }, get y() { return H(b) * .75; } } : b; };
export const solo = (w, x = 0) => { const a = w.me(); w.only(a); w.on(a, x, .8, 0); return a; };
export const setup = (w, l, alone) => { const all = w.who(l), a = all[0], rest = [...w.st.cast].filter(c => !all.includes(c) && c !== w.pal); if (alone) w.only(...all); else w.only(...all, ...rest); all.forEach((q, i) => w.on(q, all.length > 1 ? -.75 + i * 1.4 : q.star ? -.5 : 0, .7 - i * .1, 0)); if (!alone) rest.forEach((c, i) => { w.on(c, (i % 2 ? -1 : 1) * (2.2 + H(c) * .3 + Math.floor(i / 2) * 1.3), -.6, i % 2 ? .4 : -.4); }); return { a, b: all[1], all }; };
export const boom = (w, x, y, n = 10) => { w.st.burst('star', V(x, y, .8), n); w.st.burst('puff', V(x, y, .4), n); };
// swallow something enormous
export function gulpBig(w, tl, a, tgt) {
  const st = w.st, g = tgt.g || tgt, t = tl.c; let p0, s0;
  tl.now(() => { pose(a, 'gulp'); st.sfx('whoosh'); a.look = null; if (a.star) { if (!a.bigM) { a.bigM = clayMesh(new Kit().sph(.2, '#7a1f26', 0, 0, 0, [1, 1.15, .4]).sph(.11, '#ff7d8a', 0, -.12, .05, [1, .6, .4]).geo()); a.bigM.position.set(0, .25, .36); a.head.add(a.bigM); } a.bigM.visible = true; } });
  tl.at(t + .3, () => { p0 = g.position.clone(); s0 = g.scale.x; st.cast.delete(tgt); });
  tl.span(t, t + .9, k => { if (a.star) { a.head.scale.setScalar(1 + .65 * ease(k * 2)); a.bigM.scale.setScalar(1 + ease(k * 2) * .25); } });
  tl.span(t + .3, t + .95, k => { const m = a.mouthPos(), e = k * k; g.position.lerpVectors(p0, m, e); g.position.y += S(k * PI) * .4; g.scale.setScalar(Math.max(.01, s0 * (1 - e * .97))); g.rotation.z = e * 3; });
  tl.at(t + .97, () => { st.remove(tgt); g.scale.setScalar(s0); g.rotation.z = 0; if (a.bigM) a.bigM.visible = false; pose(a, 'full'); st.sfx('gulp'); st.bump(.25); });
  tl.span(t + .97, t + 2.6, k => { if (a.star) a.head.scale.setScalar(1 + .65 * (1 - out(k * 5))); a.fat = 1 + .45 * S(Math.min(1, k * 1.2) * PI); });
  tl.at(t + 2, () => { st.sfx('burp'); st.burst('puff', a.mouthPos(), 7, { s: .6 }); st.burst('star', a.mouthPos(), 5); }); tl.at(t + 2.62, () => { a.fat = 1; }); tl.wait(2.7);
}
export const CRUMB = { cake: ['#fff3ec', '#ff8fae'], apple: ['#fff6d8', '#e8322f'], watermelon: ['#f2404f'], carrot: ['#ff8a1f'], 'rice ball': ['#ffffff'], banana: ['#fff6c0'], chocolate: ['#7a4424'], tomato: ['#ee3a2a'], salad: ['#7fcf4f'], 'green pepper': ['#3f9f3a'], 'ice cream': ['#ff9ec2', '#fff4d9'], donut: ['#ff7fb0', '#dc9b52'] };
export function munch(w, a, item, tl, o = {}) { const st = w.st, t = tl.c; let s0; tl.now(() => { s0 = item.scale.x; pose(a, o.drink ? 'drink' : 'eat'); }); if (o.drink) { for (let i = 0; i < 3; i++) tl.at(t + .3 + i * .35, () => st.sfx('sip')); tl.at(t + 1.5, () => a.drop('both')); tl.wait(1.5); return; } for (let i = 0; i < 3; i++) tl.at(t + .3 + i * .5, () => { st.sfx('crunch'); item.scale.setScalar(s0 * [.72, .42, .001][i]); st.burst('crumb', a.mouthPos(), 10, { c: o.col }); if (i === 2) a.drop('both'); }); tl.wait(1.55); }
// wear it, hold it, or stand next to it.  returns [object, x, isBig]
export function haveIt(w, tl, a, key, adj) {
  const st = w.st, nm = NOUNS[key].en, P = PROPS[nm], it = w.thing(key, adj), big = P.big || H(it) > 1.35 || /desk|chair|xylophone|treasure/.test(nm);
  if (big) { const x = a.x + 1.35 + (it.userData.w || 1) * .38, sky = /moon|rainbow/.test(nm); w.add(it, x, 4, sky ? -1 : -.1, P.side ? -1.1 : -.25); if (sky) it.scale.multiplyScalar(.6); const s = it.scale.x, t = tl.c; tl.span(t, t + .5, k => { it.position.y = 4 * (1 - k * k); }); tl.at(t + .5, () => { st.sfx('thud'); st.bump(.35); st.burst('puff', V(x, .1, .4), 14); }); tl.span(t + .5, t + .85, k => it.scale.set(s * (1 + .18 * S(k * PI)), s * (1 - .22 * S(k * PI)), s)); return [it, x, 1]; }
  if (P.wear) a.hold(it, 'head', a.star ? [0, .7, -.02] : [0, 0, 0]); else if (nm === 'umbrella') w.inHand(a, it, 'R', [0, -.1, .02]); else w.held(a, it); return [it, a.x, 0];
}
// something or someone arrives on the set
export function bring(w, tl, key, adj, x) {
  const st = w.st, t = tl.c;
  if (w.isCre(key) || w.isJob(key)) { const c = w.isCre(key) ? w.creature(key, adj) : w.person(key, adj), X = x + H(c) * .25, nm = NOUNS[key].en, air = /ghost|^bird|owl|dragon|alien/.test(nm); w.on(c, 6, .1, -.4); tl.now(() => { pose(c, air ? 'fly' : 'walk'); c.ry = -PI / 2; st.sfx(H(c) > 2 ? 'stomp' : 'boing'); }); let n = 0; tl.span(t, t + 1.15, k => { c.x = 6 + (X - 6) * out(k); if (H(c) > 2 && k * 4 > n) { n++; st.sfx('stomp'); st.bump(.25); } }); tl.at(t + 1.15, () => { c.ry = -.45; pose(c, 'idle'); }); tl.wait(1.15); return c; }
  const nm = NOUNS[key].en, P = PROPS[nm], it = w.thing(key, adj), X = x + (it.userData.w || .5) * .3; w.add(it, X, 4, .3, P.side ? -1.1 : -.3); if (H(it) < .8 && !P.big) it.scale.multiplyScalar(1.5); const s = it.scale.x; tl.span(t, t + .45, k => { it.position.y = 4 * (1 - k * k); }); tl.at(t + .45, () => { st.sfx('thud'); st.burst('puff', V(X, .1, .5), 10); }); tl.span(t + .45, t + .8, k => it.scale.set(s * (1 + .2 * S(k * PI)), s * (1 - .25 * S(k * PI)), s)); tl.wait(.85); return it;
}
export function meet(w, tl, a, c, key, adj) {
  const st = w.st, scary = (SCARY.includes(NOUNS[key].en) && !/cute|small|happy|funny|sleepy|sad|pink/.test(adj || '')) || adj === 'scary' || adj === 'angry';
  tl.now(() => { face(a, c); if (scary) { pose(c, 'roar'); st.sfx(NOUNS[key].en === 'ghost' ? 'spooky' : 'roar'); st.bump(.4); st.cut(K.low(c, -1)); } else { pose(c, { sad: 'cry', sleepy: 'sleepy', hungry: 'hungry', cool: 'cool', funny: 'dance', strong: 'brave' }[adj] || 'wave'); st.sfx('squeak'); st.cut(K.mid(c, -.4, 4.2)); } }).wait(1.05)
    .now(() => { pose(a, scary ? 'scared' : 'love'); st.sfx(scary ? 'gasp' : 'heart'); st.cut(K.two(a, c)); st.burst(scary ? 'sweat' : 'heart', a.headPos(), 7); }).wait(1.15);
}
export const signCard = (text, w, h, bg) => { const t = canvasTex(512, Math.round(512 * h / w), (g, a, b) => { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, a, b, 40); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 9; g.beginPath(); g.roundRect(14, 14, a - 28, b - 28, 30); g.stroke(); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let s = b * .5; do { g.font = `${s}px "Bowlby One",sans-serif`; s -= 2; } while (g.measureText(text).width > a - 70); g.fillText(text, a / 2, b * .54); }); return new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, transparent: true })); };
export const slab = (pts, d, col) => { const s = new T.Shape(); pts(s); return clayMesh(new Kit().ext(s, d, col, 0, 0, 0, 0, 0, 0, 0).geo()); };
export const water = (r = 3, rim = 1) => { const k = new Kit().cyl(r, r, .1, '#4fc3ee', 0, 0, 0, 0, 0, 0, 40); if (rim) k.tor(r, .16, '#ffffff', 0, .05, 0, PI / 2, 0, 0, PI * 2, 40); const m = clayMesh(k.geo()); m.castShadow = false; return m; };
export const cape = () => { const m = clayMesh(new Kit().box(.62, .8, .03, '#e8402f', 0, -.4, 0).geo(), { two: 1 }); m.position.set(0, .44, -.2); m.rotation.x = .3; return m; };
