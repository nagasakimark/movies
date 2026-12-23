// Star faces: painted once onto a sheet, then each star shows one square of it.
import * as T from 'three';
import { canvasTex } from './clay.js';
//          eyes    brow(height,tilt)  mouth     extra
const F = {
  ok: ['open', 0, 0, 'smile'], happy: ['open', 6, -4, 'grin'], laugh: ['arc', 12, -6, 'big'], sad: ['sad', 6, -26, 'frown'], cry: ['arcd', 4, -30, 'wail', 'tears'],
  angry: ['open', -14, 30, 'grit'], sleepy: ['half', 0, -8, 'tiny'], sleep: ['shut', 4, -4, 'o1', 'zz'], wow: ['wide', 26, -4, 'o2'], scared: ['wide', 18, -30, 'wavy', 'sweat'],
  yum: ['arc', 8, -4, 'tongue'], yuck: ['squint', -4, -22, 'yuck', 'green'], cool: ['half', 4, 14, 'smirk'], love: ['heart', 10, -6, 'grin'], star: ['star', 12, -6, 'big'],
  dizzy: ['spiral', 8, -18, 'wavy'], hungry: ['open', 6, -20, 'drool'], chew: ['arc', 4, -4, 'chew'], talk: ['open', 4, -2, 'talk'], blink: ['shut', 0, 0, 'smile'],
  brave: ['open', -8, 22, 'smirk2'], gulp: ['wide', 16, -10, 'full'], effort: ['squint', -8, 20, 'grit'], shy: ['side', 6, -16, 'tiny', 'blush'], calm: ['shut', 2, -4, 'smile'],
};
export const FACES = Object.keys(F); const N = 5, C = 384;
function eye(g, x, y, t, s) {
  g.save(); g.translate(x, y); g.fillStyle = '#2b1d1a'; g.strokeStyle = '#2b1d1a'; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round';
  const oval = (a, b) => { g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, 7); g.fill(); }, shine = (a = 1) => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-8, -16 * a, 11, 14 * a, .3, 0, 7); g.ellipse(10, 14 * a, 5, 6 * a, 0, 0, 7); g.fill(); };
  if (t === 'open') { oval(31, 42); shine(); } else if (t === 'side') { oval(28, 36); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(9, -10, 10, 12, 0, 0, 7); g.fill(); }
  else if (t === 'wide') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 46, 54, 0, 0, 7); g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = '#2b1d1a'; g.beginPath(); g.arc(0, 0, 19, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-6, -7, 7, 0, 7); g.fill(); }
  else if (t === 'arc') { g.beginPath(); g.arc(0, 16, 32, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); } else if (t === 'arcd') { g.beginPath(); g.arc(0, -24, 32, Math.PI * .14, Math.PI * .86); g.stroke(); }
  else if (t === 'shut') { g.beginPath(); g.arc(0, -16, 34, Math.PI * .2, Math.PI * .8); g.stroke(); } else if (t === 'squint') { g.beginPath(); g.moveTo(-26 * s, -20); g.lineTo(20 * s, 0); g.lineTo(-26 * s, 20); g.stroke(); }
  else if (t === 'half') { g.save(); g.beginPath(); g.rect(-60, -4, 120, 80); g.clip(); oval(31, 42); g.restore(); g.lineWidth = 11; g.beginPath(); g.moveTo(-35, -4); g.lineTo(35, -4); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(-9, 10, 8, 7, 0, 0, 7); g.fill(); }
  else if (t === 'sad') { oval(30, 38); shine(.9); g.fillStyle = 'rgba(150,215,255,.9)'; g.beginPath(); g.ellipse(0, 28, 21, 9, 0, 0, 7); g.fill(); }
  else if (t === 'spiral') { g.lineWidth = 8; g.beginPath(); for (let a = 0; a < 15; a += .2) g.lineTo(Math.cos(a * s) * a * 2.7, Math.sin(a * s) * a * 2.7); g.stroke(); }
  else if (t === 'heart' || t === 'star') { g.beginPath(); if (t === 'heart') { g.fillStyle = '#f0325c'; g.moveTo(0, 42); g.bezierCurveTo(-68, -4, -40, -54, 0, -22); g.bezierCurveTo(40, -54, 68, -4, 0, 42); } else { g.fillStyle = '#ffb400'; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 21 : 47; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); } g.fill(); g.lineWidth = 7; g.strokeStyle = '#2b1d1a'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(-14, -14, 7, 10, .5, 0, 7); g.fill(); }
  g.restore();
}
function mouth(g, t) {
  g.save(); g.translate(C / 2, 268); g.strokeStyle = '#5a2020'; g.fillStyle = '#7a1f26'; g.lineWidth = 11; g.lineCap = g.lineJoin = 'round';
  const arc = (r, y, a, b) => { g.beginPath(); g.arc(0, y, r, a * Math.PI, b * Math.PI); g.stroke(); };
  const D = (w, h, teeth, tongue) => { g.save(); g.beginPath(); g.moveTo(-w, -8); g.quadraticCurveTo(0, 4, w, -8); g.bezierCurveTo(w * .95, h, w * .4, h * 1.25, 0, h * 1.25); g.bezierCurveTo(-w * .4, h * 1.25, -w * .95, h, -w, -8); g.closePath(); g.fill(); g.clip(); if (tongue) { g.fillStyle = '#ff7d8a'; g.beginPath(); g.ellipse(0, h * 1.25, w * .55, h * .5, 0, 0, 7); g.fill(); } if (teeth) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-w, -14); g.lineTo(w, -14); g.lineTo(w * .8, 9); g.quadraticCurveTo(0, 18, -w * .8, 9); g.fill(); } g.restore(); g.lineWidth = 7; g.beginPath(); g.moveTo(-w, -8); g.quadraticCurveTo(0, 4, w, -8); g.bezierCurveTo(w * .95, h, w * .4, h * 1.25, 0, h * 1.25); g.bezierCurveTo(-w * .4, h * 1.25, -w * .95, h, -w, -8); g.closePath(); g.stroke(); };
  if (t === 'smile') arc(38, -26, .2, .8); else if (t === 'tiny') arc(16, -8, .15, .85); else if (t === 'grin') D(46, 32, 1, 1); else if (t === 'big') D(62, 50, 1, 1); else if (t === 'talk') D(30, 26, 1, 1);
  else if (t === 'frown') arc(32, 28, 1.2, 1.8); else if (t === 'wail') { g.scale(1, -1); g.translate(0, -22); D(48, 34, 0, 0); } else if (t === 'o1') { g.beginPath(); g.ellipse(0, 4, 12, 14, 0, 0, 7); g.fill(); } else if (t === 'o2') { g.beginPath(); g.ellipse(0, 14, 25, 36, 0, 0, 7); g.fill(); g.fillStyle = '#ff7d8a'; g.beginPath(); g.ellipse(0, 36, 15, 11, 0, 0, 7); g.fill(); }
  else if (t === 'wavy') { g.beginPath(); g.moveTo(-42, 4); for (let i = -42; i <= 42; i += 3) g.lineTo(i, 4 + Math.sin(i * .2) * 8); g.stroke(); } else if (t === 'grit') { g.beginPath(); g.roundRect(-44, -14, 88, 36, 14); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 7; g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(-42, 4); g.lineTo(42, 4); for (const x of [-22, 0, 22]) { g.moveTo(x, -12); g.lineTo(x, 20); } g.stroke(); }
  else if (t === 'tongue') { arc(40, -28, .16, .84); g.fillStyle = '#ff7d8a'; g.beginPath(); g.ellipse(24, 10, 14, 19, -.5, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); } else if (t === 'yuck') { g.beginPath(); g.moveTo(-36, 6); g.quadraticCurveTo(0, -20, 36, 6); g.stroke(); g.fillStyle = '#ff7d8a'; g.beginPath(); g.ellipse(6, 20, 16, 26, 0, 0, 7); g.fill(); g.lineWidth = 6; g.stroke(); }
  else if (t === 'smirk' || t === 'smirk2') { g.beginPath(); g.moveTo(-26, 4); g.quadraticCurveTo(12, 14, 36, -14); g.stroke(); } else if (t === 'drool') { arc(30, -16, .1, .9); g.fillStyle = '#9fe0ff'; g.beginPath(); g.ellipse(27, 14, 8, 17, 0, 0, 7); g.fill(); } else if (t === 'chew') { g.beginPath(); g.ellipse(0, 2, 22, 8, 0, 0, 7); g.stroke(); } else if (t === 'full') { g.lineWidth = 9; g.beginPath(); g.moveTo(-14, 0); g.lineTo(14, 0); g.stroke(); }
  g.restore();
}
const sheets = {};
function sheet(lash) {
  return sheets[lash] ||= canvasTex(N * C, N * C, g => FACES.forEach((name, i) => {
    const [e, bh, bt, m, x] = F[name]; g.save(); g.translate(i % N * C, Math.floor(i / N) * C); g.beginPath(); g.rect(0, 0, C, C); g.clip();
    const cheek = (a, c) => { for (const s of [-1, 1]) { const q = g.createRadialGradient(C / 2 + s * 118, 236, 2, C / 2 + s * 118, 236, 42); q.addColorStop(0, c); q.addColorStop(1, 'rgba(255,90,90,0)'); g.fillStyle = q; g.globalAlpha = a; g.fillRect(C / 2 + s * 118 - 45, 190, 90, 92); g.globalAlpha = 1; } };
    if (x === 'green') { g.fillStyle = 'rgba(120,190,60,.35)'; g.beginPath(); g.ellipse(C / 2, 220, 165, 110, 0, 0, 7); g.fill(); } cheek(x === 'blush' ? .85 : .42, 'rgba(255,95,95,.9)');
    if (x === 'tears') for (const s of [-1, 1]) { g.fillStyle = '#8fdcff'; g.beginPath(); g.roundRect(C / 2 + s * 82 - 13, 190, 26, 170, 13); g.fill(); g.fillStyle = '#d8f4ff'; g.beginPath(); g.roundRect(C / 2 + s * 82 - 7, 196, 7, 150, 4); g.fill(); }
    for (const s of [-1, 1]) {
      eye(g, C / 2 + s * 80, 176, e, s); g.strokeStyle = '#3a2520'; g.lineWidth = 14; g.lineCap = 'round';
      g.save(); g.translate(C / 2 + s * 82, 108 - bh); g.rotate(s * -bt * Math.PI / 180 * -1 * -1); g.beginPath(); g.moveTo(-27, 5); g.quadraticCurveTo(0, -9, 27, 5); g.stroke(); g.restore();
      if (lash && /open|wide|half|sad|side/.test(e)) { g.lineWidth = 8; g.beginPath(); for (const [a, b, c, d] of [[25, -24, 44, -38], [30, -8, 50, -14]]) { g.moveTo(C / 2 + s * (80 + a), 176 + b); g.lineTo(C / 2 + s * (80 + c), 176 + d); } g.stroke(); }
    }
    mouth(g, m);
    if (x === 'sweat') { g.fillStyle = '#8fdcff'; g.beginPath(); g.moveTo(330, 84); g.quadraticCurveTo(358, 130, 330, 138); g.quadraticCurveTo(302, 130, 330, 84); g.fill(); }
    g.restore();
  }));
}
const patch = {};
export function faceMesh(lash, rx = .42, ry = .39, rz = .39, cy = .4) {
  const k = [rx, ry, rz, cy].join(); const geo = patch[k] ||= (() => { const g = new T.PlaneGeometry(.68, .6, 14, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) - .035, q = 1 - (x / rx) ** 2 - (y / ry) ** 2; p.setXYZ(i, x, y + cy, rz * Math.sqrt(Math.max(.02, q)) * 1.0 + .008); } g.computeVertexNormals(); return g; })();
  const t = sheet(lash ? 1 : 0).clone(); t.repeat.set(1 / N, 1 / N); t.needsUpdate = true;
  const m = new T.Mesh(geo, new T.MeshLambertMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.receiveShadow = false; m.renderOrder = 2;
  m.set = n => { const i = Math.max(0, FACES.indexOf(n)); if (m.cur === i) return; m.cur = i; t.offset.set(i % N / N, 1 - (Math.floor(i / N) + 1) / N); }; m.set('ok'); return m;
}
