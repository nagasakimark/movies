// The sound stage: renderer, lights, sets, camera, particles and the timeline that plays a scene.
import * as T from 'three';
import { clayMesh, clayMat, Kit, canvasTex, starShape, heartShape, lin } from './clay.js';
import { buildSet, SETS, signMesh } from './sets.js';
import { Actor } from './actor.js'; import { Creature, CREATURES } from './creature.js'; import { makeProp, PROPS } from './props.js';
const PI = Math.PI, V3 = (x, y, z) => new T.Vector3(x, y, z);
export const ease = k => k < 0 ? 0 : k > 1 ? 1 : k * k * (3 - 2 * k), out = k => 1 - (1 - Math.min(1, Math.max(0, k))) ** 3, back = k => { k = Math.min(1, Math.max(0, k)) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
// ---- timeline -----------------------------------------------------------------------------------------
export class Timeline {
  constructor() { this.ev = []; this.sp = []; this.t = 0; this.dur = 0; this.c = 0; }
  at(t, fn) { this.ev.push({ t, fn, i: this.ev.length }); this.dur = Math.max(this.dur, t); return this; }
  span(a, b, fn) { this.sp.push({ a, b, fn }); this.dur = Math.max(this.dur, b); return this; }
  now(fn) { return this.at(this.c, fn); } wait(d) { this.c += d; this.dur = Math.max(this.dur, this.c); return this; }
  step(dt) {
    this.t += dt; const t = this.t; if (!this.sorted) { this.ev.sort((a, b) => a.t - b.t || a.i - b.i); this.sorted = 1; this.k = 0; for (const s of this.sp) s.x = 0; }
    const end = (s, u) => { s.x = 1; s.fn(1, dt, s.b - s.a); };
    while (this.k < this.ev.length && this.ev[this.k].t <= t) { const e = this.ev[this.k++]; for (const s of this.sp) if (!s.x && s.b <= e.t) end(s); e.fn(); }
    for (const s of this.sp) if (!s.x && t >= s.a) { if (t >= s.b) end(s); else s.fn((t - s.a) / (s.b - s.a || 1e-3), dt, t - s.a); }
    return t < this.dur; }
}
// ---- particles ----------------------------------------------------------------------------------------
class Bits {
  constructor(scene, geo, n, glow) { this.n = n; this.m = new T.InstancedMesh(geo, new T.MeshBasicMaterial({ transparent: true, opacity: .96 }), n); this.m.frustumCulled = false; this.m.instanceColor = new T.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); this.p = Array.from({ length: n }, () => ({ l: 0 })); this.i = 0; this.o = new T.Object3D(); scene.add(this.m); this.c = new T.Color(); this.step(0); }
  add(x, y, z, vx, vy, vz, o) { const i = this.i = (this.i + 1) % this.n, p = this.p[i]; Object.assign(p, { x, y, z, vx, vy, vz, g: 0, s: .1, l: 1, r: Math.random() * 6, w: 0, drag: 0, grow: 0, face: 1, sx: 1, sy: 1, sz: 1, floor: 0 }, o); p.L = p.l; this.c.set(o.c || '#fff'); this.m.setColorAt(i, this.c); this.m.instanceColor.needsUpdate = true; }
  step(dt) { let any = 0; for (let i = 0; i < this.n; i++) { const p = this.p[i], o = this.o; if (p.l > 0) { any = 1; p.l -= dt; p.vy -= p.g * dt; const d = 1 - p.drag * dt; p.vx *= d; p.vy *= d; p.vz *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += p.w * dt; if (p.floor && p.y < .05) { p.y = .05; p.vy *= -.35; p.vx *= .7; p.vz *= .7; p.w *= .6; } const k = p.l / p.L, s = p.s * (p.grow ? 1 + (1 - k) * p.grow : 1) * Math.min(1, k * 4, (1 - k) * 14 + .1); o.position.set(p.x, p.y, p.z); p.flat ? o.rotation.set(p.r, p.r * 1.3, p.r * .7) : o.rotation.set(0, 0, p.r); o.scale.set(Math.max(.0001, s * p.sx), Math.max(.0001, s * p.sy), Math.max(.0001, s * p.sz)); } else o.scale.setScalar(0); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); } this.m.instanceMatrix.needsUpdate = true; this.m.visible = !!any; }
  clear() { this.p.forEach(p => p.l = 0); }
}
const CONF = ['#ff5f7a', '#ffd23e', '#58d06a', '#3aa7e8', '#a274e6', '#ff8a1f'], rr = (a, b) => a + Math.random() * (b - a), one = a => a[Math.random() * a.length | 0];
export class Stage {
  constructor(canvas) {
    this.R = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); this.R.shadowMap.enabled = true; this.R.shadowMap.type = T.PCFShadowMap; this.q = 1; this.lv = 0;
    const S = this.S = new T.Scene(); this.cam = new T.PerspectiveCamera(30, 2, .1, 90); this.hemi = new T.HemisphereLight(0xf2f7ff, 0xc09a78, 1.75); S.add(this.hemi); const d = this.sun = new T.DirectionalLight(0xfff1dc, 2.35); d.position.set(3.4, 7.5, 7); d.castShadow = true; d.shadow.mapSize.set(1024, 1024); Object.assign(d.shadow.camera, { left: -8, right: 8, top: 7, bottom: -4, near: 1, far: 22 }); d.shadow.bias = -.0009; d.shadow.normalBias = .035; d.shadow.radius = 3; S.add(d, d.target);
    this.world = new T.Group(); S.add(this.world); this.dots = new Bits(S, new T.SphereGeometry(1, 9, 7), 260); const ext = s => new T.ExtrudeGeometry(s, { depth: .25, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 1 }); this.stars = new Bits(S, ext(starShape(1, .48)), 70); this.hearts = new Bits(S, ext(heartShape(.8)), 40); this.paper = new Bits(S, new T.PlaneGeometry(1, .6), 180); this.paper.m.material.side = T.DoubleSide; this.notes = new Bits(S, new Kit().sph(.42, '#fff', -.3, -.6, 0, [1.2, .85, .5]).cyl(.07, .07, 1.5, '#fff', .12, .1, 0).box(.5, .16, .1, '#fff', .32, .78, 0, 0, 0, -.35).geo(), 30); this.bits = [this.dots, this.stars, this.hearts, this.paper, this.notes];
    this.sets = {}; this.cast = new Set(); this.objs = new Set(); this.place = null; this.shot = null; this.shotT = 0; this.shake = 0; this.wx = null; this.t = 0; this.tl = null; this.crew = null; this.sun2 = 0; this.look = V3(0, 1, 0); this.pos = V3(0, 1.6, 9); this.onsound = () => { }; this.ms = []; this.size();
  }
  sfx(n, o) { this.onsound(n, o); }
  size(w, h) { const c = this.R.domElement; w ||= c.clientWidth || innerWidth; h ||= c.clientHeight || innerHeight; this.w = w; this.h = h; this.R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5) * this.q); this.R.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  // ---- sets ----
  setPlace(id) { if (this.place === id) return; const old = this.sets[this.place]; if (old) old.visible = false; this.place = id; if (!id) return; let g = this.sets[id]; if (!g) { const ks = Object.keys(this.sets); if (ks.length > 7) { const k = ks.find(k => k !== this.place && !this.sets[k].visible); if (k) { this.world.remove(this.sets[k]); delete this.sets[k]; } } g = this.sets[id] = buildSet(id, n => new Creature(n)); this.world.add(g); } g.visible = true; const S = SETS[id]; this.hemi.intensity = S.dark ? 1.2 : 1.75; this.hemi.color.set(S.dark ? 0xb9c4ff : 0xf2f7ff); this.hemi.groundColor.set(S.dark ? 0x6a5a9a : 0xc09a78); this.sun.intensity = S.dark ? 1.9 : 2.35; this.sun.color.set(S.under ? 0xcdf3ff : S.dark ? 0xe8e4ff : 0xfff1dc); this.S.background = new T.Color(S.dark ? '#1b1a33' : '#33302f'); this.under = !!S.under; }
  add(a) { this.cast.add(a); this.world.add(a.g); a.g.visible = true; return a; } remove(a) { if (!a) return; this.cast.delete(a); this.objs.delete(a); (a.g || a).removeFromParent(); }
  put(o, x = 0, y = 0, z = 0, ry = 0) { this.world.add(o); this.objs.add(o); o.position.set(x, y, z); o.rotation.set(0, ry, 0); return o; }
  prop(id, o) { return makeProp(id, o); }
  clear() { for (const a of [...this.cast]) this.remove(a); for (const o of [...this.objs]) this.remove(o); this.bits.forEach(b => b.clear()); this.wx = null; this.shake = 0; this.crewShow(false); }
  // ---- effects ----
  burst(kind, p, n = 16, o = {}) {
    const { x, y, z } = p; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, u = Math.random(), s = o.s || 1;
      if (kind === 'confetti') this.paper.add(x + rr(-.3, .3), y, z + rr(-.2, .2), Math.cos(a) * rr(1, 4.5) * s, rr(3, 7) * s, Math.sin(a) * rr(.5, 2.5), { g: 7, drag: 1.1, s: rr(.09, .15), l: rr(1.6, 2.8), w: rr(-9, 9), flat: 1, c: one(CONF), floor: 1 });
      else if (kind === 'crumb') this.dots.add(x + rr(-.08, .08), y, z + .05, Math.cos(a) * rr(.3, 1.4), rr(.6, 2.2), Math.sin(a) * .5 + .5, { g: 9, s: rr(.018, .045), l: rr(.5, .9), c: o.c ? one(o.c) : '#f2c27a', floor: 1 });
      else if (kind === 'puff') this.dots.add(x + Math.cos(a) * u * .35 * s, y + rr(-.2, .5) * s, z + Math.sin(a) * u * .3, Math.cos(a) * rr(.5, 1.8) * s, rr(.2, 1.4) * s, Math.sin(a) * rr(.2, .8), { drag: 2.5, s: rr(.12, .27) * s, l: rr(.5, 1), grow: .8, c: o.c ? one(o.c) : one(['#ffffff', '#f1ede6', '#e6e1da']) });
      else if (kind === 'splash') this.dots.add(x + rr(-.3, .3), y, z + rr(-.2, .2), Math.cos(a) * rr(.5, 2.4), rr(2, 5) * s, Math.sin(a) * 1.2, { g: 10, s: rr(.03, .085) * s, l: rr(.6, 1.1), c: one(o.c || ['#bff0ff', '#7fd8f5', '#ffffff']), sy: 1.4 });
      else if (kind === 'star') this.stars.add(x, y, z + .2, Math.cos(a) * rr(1, 3) * s, Math.sin(a) * rr(1, 3) * s + 1, rr(0, .6), { drag: 2.2, s: rr(.06, .13) * s, l: rr(.6, 1.1), w: rr(-6, 6), c: one(o.c || ['#ffd23e', '#ffe98a', '#ffb02e']) });
      else if (kind === 'spark') this.stars.add(x + rr(-.7, .7) * s, y + rr(-.6, .7) * s, z + rr(.1, .5), 0, rr(.05, .35), 0, { s: rr(.03, .075) * s, l: rr(.4, 1), w: rr(-2, 2), c: one(['#ffffff', '#fff3b0', '#ffd23e']) });
      else if (kind === 'heart') this.hearts.add(x + rr(-.45, .45), y + rr(-.1, .3), z + .3, rr(-.3, .3), rr(.6, 1.4), 0, { s: rr(.07, .14) * s, l: rr(1, 1.7), w: rr(-.6, .6), c: one(['#ff4f7e', '#ff8ab0', '#ff2f5f']) });
      else if (kind === 'note') this.notes.add(x + rr(-.4, .4), y + rr(-.1, .3), z + .25, rr(-.5, .5), rr(.7, 1.3), 0, { s: rr(.11, .17), l: rr(1, 1.6), w: rr(-1, 1), c: one(['#e8402f', '#2f8fe0', '#2fa85a', '#a14fd8', '#ff8a1f']) });
      else if (kind === 'sweat') this.dots.add(x + rr(-.35, .35), y + .25, z + .2, rr(-1.2, 1.2), rr(.8, 1.8), .2, { g: 6, s: rr(.025, .045), l: .6, c: '#9fe4ff', sy: 1.5 });
      else if (kind === 'tear') this.dots.add(x + one([-.2, .2]), y, z + .4, one([-1, 1]) * rr(.4, 1), rr(.8, 1.6), .5, { g: 7, s: rr(.03, .05), l: .7, c: '#9fe4ff', sy: 1.4 });
      else if (kind === 'fire') this.dots.add(x + rr(-.1, .1), y, z, (o.dx || 0) * rr(3, 5) + rr(-.4, .4), rr(-.2, .7), (o.dz ?? 1) * rr(2, 4), { drag: 1, s: rr(.1, .2), l: rr(.4, .8), grow: 1.2, c: one(['#ffd23e', '#ff8a1f', '#ff5a2e']) });
      else if (kind === 'slime') this.dots.add(x + rr(-.2, .2), y, z, Math.cos(a) * rr(.5, 2.6), rr(1, 3.4), rr(.2, 1.6), { g: 9, s: rr(.03, .09), l: rr(.5, 1.1), c: one(['#9be34a', '#7cc832', '#c6f57a']), floor: 1 });
      else if (kind === 'coin') this.dots.add(x, y, z, Math.cos(a) * 1.4, rr(2, 4), Math.sin(a), { g: 8, s: .08, sz: .3, l: 1.2, c: '#ffd23e', floor: 1 }); }
  }
  firework(x, y, c) { for (let i = 0; i < 34; i++) { const a = i / 34 * 6.283 * 2, v = i % 2 ? 3.4 : 2; this.dots.add(x, y, -4.8, Math.cos(a) * v, Math.sin(a) * v, 0, { g: 1.2, drag: 1.3, s: .075, l: rr(1, 1.5), c: i % 2 ? c : '#fff7d0' }); } this.sfx('boom', { v: .4 }); }
  weather(dt) { const w = this.wx; if (!w) { if (this.under && Math.random() < dt * 7) this.dots.add(rr(-5, 5), 0, rr(-3, 1.5), rr(-.1, .1), rr(.6, 1.2), 0, { s: rr(.03, .08), l: 4, c: '#d8f6ff' }); return; } const n = dt * (w === 'rainy' ? 90 : w === 'snowy' ? 42 : w === 'windy' ? 26 : 0), k = Math.floor(n) + (Math.random() < n % 1 ? 1 : 0); for (let i = 0; i < k; i++) { if (w === 'rainy') this.dots.add(rr(-6, 6), 6, rr(-3, 3), -.7, -11, 0, { s: .022, sy: 9, sx: .6, sz: .6, l: .56, c: '#bfe8ff', r: -.06 }); else if (w === 'snowy') this.dots.add(rr(-6, 6), 5.2, rr(-3, 3), rr(-.4, .4), rr(-1.3, -.8), 0, { s: rr(.03, .065), l: 4.4, c: '#ffffff' }); else this.paper.add(-7, rr(.3, 4), rr(-2.5, 2), rr(6, 10), rr(-.5, .8), 0, { s: rr(.1, .17), l: 2, w: 8, flat: 1, c: one(['#8fd45c', '#c9e06a', '#ffb02e']) }); } }
  // ---- camera ----  a shot is a function (k = seconds since the cut) -> { p:[x,y,z], l:[x,y,z], f }
  cut(fn) { this.shot = fn; this.shotT = 0; } bump(v = .3) { this.shake = Math.max(this.shake, v); }
  frameCam(dt) { if (!this.shot) return; this.shotT += dt; const s = this.shot(this.shotT), a = this.cam.aspect, wide = Math.max(1, 1.95 / a); const L = this.look.set(...s.l), P = this.pos.set(...s.p); P.sub(L).multiplyScalar(s.fix ? 1 : wide).add(L); if (this.shake > .002) { P.x += rr(-1, 1) * this.shake * .3; P.y += rr(-1, 1) * this.shake * .3; this.shake *= Math.exp(-6 * dt); } this.cam.position.copy(P); this.cam.up.set(s.roll || 0, 1, 0); this.cam.lookAt(L); const f = s.f || 30; if (this.cam.fov !== f) { this.cam.fov = f; this.cam.updateProjectionMatrix(); } }
  // ---- "Cut!": pull back to see that it is only a film set ----
  crewShow(on) { if (!this.crew && on) this.buildCrew(); if (this.crew) this.crew.visible = on; }
  buildCrew() {
    const g = this.crew = new T.Group(), k = new Kit(); k.box(60, .1, 60, '#6d6470', 0, -.07, 0, 0, 0, 0, 0).box(60, 26, .3, '#5b4b58', 0, 10, -12).box(.3, 26, 50, '#4d404c', -22, 10, 0).box(.3, 26, 50, '#4d404c', 22, 10, 0); for (let i = 0; i < 9; i++) k.box(.5, 26, .3, '#66545f', -18 + i * 4.5, 10, -11.8); k.box(27.6, .3, .3, '#c98f52', 0, 10.05, -6.7).box(.35, 10.4, .3, '#c98f52', -13.7, 5, -4.1).box(.35, 10.4, .3, '#c98f52', 13.7, 5, -4.1);
    for (const x of [-9.5, 9.5]) { k.cyl(.07, .07, 5, '#2b2b38', x, 2.5, 3).cyl(.7, .4, .8, '#2b2b38', x * .97, 5.1, 2.7, .9, 0, x > 0 ? .5 : -.5).cyl(.62, .62, .05, '#fff6cf', x * .945, 4.85, 2.3, .9, 0, x > 0 ? .5 : -.5); for (let i = 0; i < 3; i++) k.cyl(.04, .04, 1.1, '#2b2b38', x + Math.sin(i * 2.1) * .4, .4, 3 + Math.cos(i * 2.1) * .4, Math.cos(i * 2.1) * -.8, 0, Math.sin(i * 2.1) * .8); }
    k.box(.6, .7, 1.1, '#2b2b38', -2.6, 1.75, 7.6, 0, 0, 0, .08).cyl(.2, .26, .5, '#444a5c', -2.6, 1.75, 6.85, PI / 2).cyl(.34, .34, .16, '#444a5c', -2.6, 2.3, 7.35, 0, 0, PI / 2).cyl(.34, .34, .16, '#444a5c', -2.6, 2.3, 7.95, 0, 0, PI / 2); for (let i = 0; i < 3; i++) k.cyl(.05, .05, 1.6, '#2b2b38', -2.6 + Math.sin(i * 2.1) * .4, .75, 7.6 + Math.cos(i * 2.1) * .4, Math.cos(i * 2.1) * -.5, 0, Math.sin(i * 2.1) * .5);
    k.box(.8, .06, .6, '#e8402f', 1.9, .62, 6.6).box(.8, .55, .06, '#e8402f', 1.9, 1.2, 6.92); for (const s of [-.38, .38]) k.cyl(.035, .035, 1, '#c98f52', 1.9 + s, .45, 6.6, .5).cyl(.035, .035, 1, '#c98f52', 1.9 + s, .45, 6.6, -.5); const m = clayMesh(k.geo(), { two: 1 }); m.castShadow = false; g.add(m); const b = this.biff = new Creature('biff'); b.at(1.2, 5.2, PI + .35); g.add(b.g); const meg = clayMesh(new Kit().cyl(.2, .07, .42, '#ffd23e', 0, 0, .1, PI / 2).cyl(.05, .05, .1, '#e8402f', 0, 0, -.15, PI / 2).geo()); b.hold(meg, 'both', [0, .32, .02]); this.world.add(g);
  }
  // ---- loop ----
  play(tl) { this.tl = tl; tl.t = 0; tl.sorted = 0; return new Promise(r => tl.done = r); }
  stop() { if (this.tl) { const t = this.tl; this.tl = null; t.done?.('stop'); } }
  update(dt) { this.t += dt; if (this.tl && !this.tl.step(dt)) { const t = this.tl; this.tl = null; t.done?.(); } const s = this.sets[this.place]; if (s) for (const c of s.userData.cre) c.update(dt); for (const a of this.cast) a.update(dt); if (this.crew?.visible) this.biff.update(dt); this.weather(dt); for (const b of this.bits) b.step(dt); this.frameCam(dt); }
  render() { this.R.render(this.S, this.cam); }
  tune(dt) { if (dt > .25) return; const m = this.ms; m.push(dt); if (m.length < 50) return; const a = m.reduce((x, y) => x + y) / m.length; m.length = 0; if (a > 1 / 27 && this.lv < 4) { this.lv++; const L = this.lv; if (L === 1) this.q = .8; if (L === 2) { this.R.shadowMap.enabled = false; this.sun.castShadow = false; this.S.traverse(o => { if (o.material) o.material.needsUpdate = true; }); } if (L === 3) this.q = .62; if (L === 4) this.q = .5; this.size(this.w, this.h); } }
  // ---- small pictures for the word cards (rendered once, then kept) ----
  thumb(make, { size = 150, ry = -.45, rx = .16, pad = 1.08 } = {}) {
    const S = this.TS ||= (() => { const s = new T.Scene(); s.add(new T.HemisphereLight(0xffffff, 0xd0b090, 2.1)); const d = new T.DirectionalLight(0xfff6e6, 2.1); d.position.set(3, 5, 6); s.add(d); return s; })(), cam = this.TC ||= new T.PerspectiveCamera(22, 1, .1, 60); const o = make(), g = new T.Group(); g.add(o); g.rotation.set(rx, ry, 0); S.add(g); g.updateMatrixWorld(true); const box = new T.Box3().setFromObject(g, false), c = box.getCenter(V3(0, 0, 0)), s = box.getSize(V3(0, 0, 0)), r = Math.max(s.x, s.y, s.z * .6) * .5 * pad; cam.position.set(c.x, c.y, c.z + r / Math.tan(11 * PI / 180) + s.z * .3); cam.lookAt(c);
    const R = this.R, old = R.shadowMap.enabled, pr = R.getPixelRatio(), W = R.domElement.width, H = R.domElement.height, n = Math.min(size, W, H); R.shadowMap.enabled = false; R.setPixelRatio(1); R.setViewport(0, 0, n, n); R.setScissor(0, 0, n, n); R.setScissorTest(true); R.setClearColor(0, 0); R.clear(); R.render(S, cam); const cv = document.createElement('canvas'); cv.width = cv.height = n; cv.getContext('2d').drawImage(R.domElement, 0, H - n, n, n, 0, 0, n, n); R.setScissorTest(false); R.setPixelRatio(pr); R.setViewport(0, 0, W / pr, H / pr); R.shadowMap.enabled = old; S.remove(g); return cv;
  }
  snap(w, h) { const R = this.R, c = this.cam, a = c.aspect, W = R.domElement.width, H = R.domElement.height; const k = Math.min(W / w, H / h, 1), vw = Math.floor(w * k), vh = Math.floor(h * k), pr = R.getPixelRatio(); c.aspect = w / h; c.updateProjectionMatrix(); R.setPixelRatio(1); R.setViewport(0, 0, vw, vh); R.setScissor(0, 0, vw, vh); R.setScissorTest(true); R.clear(); R.render(this.S, c); const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.getContext('2d').drawImage(R.domElement, 0, H - vh, vw, vh, 0, 0, w, h); R.setScissorTest(false); R.setPixelRatio(pr); R.setViewport(0, 0, W / pr, H / pr); c.aspect = a; c.updateProjectionMatrix(); return cv; }
}
// camera helpers ----------------------------------------------------------------------------------------
const hd = a => a.headPos ? a.headPos() : a.isVector3 ? a : a.position, HT = a => a.h || a.userData?.h || 1;
export const cams = {
  wide: (x = 0, d = 9.4, y = 1.35) => k => ({ p: [x + .2 + k * .06, y + .75, d - k * .16], l: [x, y, 0] }),
  arrive: (x = 0) => k => ({ p: [x - 2.2 + ease(k / 3) * 1.8, 2.9 - ease(k / 3) * .9, 11 - ease(k / 3) * 1.6], l: [x * .6, 1.7 - ease(k / 3) * .25, -.5] }),
  mid: (a, s = 0, d = 4.6) => k => { const h = hd(a), y = Math.max(.65, h.y * .78); return { p: [h.x + s + k * .03, y + .32, h.z + d + Math.max(0, HT(a) - 1.7) * 1.7 - k * .1], l: [h.x + s * .25, y, h.z] }; },
  close: (a, s = .35, d = 2.75) => k => { const h = hd(a), r = Math.max(.8, Math.min(1.7, HT(a) / 1.7)); return { p: [h.x + s * r, h.y + .06, h.z + d * r - k * .1], l: [h.x + s * .1, h.y - .1 * r, h.z] }; },
  two: (a, b, d = 5.2, y0) => k => { const A = hd(a), B = hd(b), w = Math.min(4.6, Math.abs(A.x - B.x)), m = Math.max(HT(a), HT(b)), y = y0 ?? Math.max(.95, m * .56), D = Math.max(d, w * 1.7 + 2.2, m * 2.35 + 1.2); return { p: [(A.x + B.x) / 2 + .25 + k * .05, y + .35, Math.max(A.z, B.z) + D - k * .12], l: [(A.x + B.x) / 2, y, (A.z + B.z) / 2] }; },
  low: (a, s = -.7) => k => { const h = hd(a); return { p: [h.x + s, .4, h.z + 3.2 + HT(a) * .9 - k * .15], l: [h.x, h.y * .72, h.z] }; },
  over: (a, b) => k => { const A = hd(a), B = hd(b), dx = Math.sign(B.x - A.x) || 1; return { p: [A.x - dx * 1.4, A.y + .5, A.z + 2.6 - k * .1], l: [B.x - dx * .2, Math.max(.6, B.y * .8), B.z] }; },
  sky: (a) => k => { const h = hd(a), e = ease((k - .3) / 1.3); return { p: [h.x + .3, 1.2, h.z + 7.4], l: [h.x * .5, 1.5 + e * 1.7, -2] }; },
  item: (o, d = 2.6) => k => { const h = o.isVector3 ? o : o.getWorldPosition(V3(0, 0, 0)), H = (o.userData?.h || .6), y = h.y + H * .5; return { p: [h.x + .4, y + .3, h.z + d + H * 1.7 - k * .12], l: [h.x, y, h.z] }; },
  back: () => k => { const e = ease(k / .7); return { p: [2.6 * e, 1.9 + 2.8 * e, 9 + 7.2 * e], l: [.3 * e, 1.35 + .5 * e, -.6], f: 30 + 6 * e }; },
};
Stage.prototype.night = function (on) { const s = this.sets[this.place]; if (s) s.children[0].material.color.set(on ? 0x4a5590 : 0xffffff); const S = SETS[this.place] || {}; this.hemi.intensity = on ? 1.1 : S.dark ? 1.2 : 1.75; this.sun.intensity = on ? 1.35 : S.dark ? 1.9 : 2.35; this.sun.color.set(on ? 0xb9c8ff : S.under ? 0xcdf3ff : S.dark ? 0xe8e4ff : 0xfff1dc); };
