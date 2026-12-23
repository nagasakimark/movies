// Digital clay: soft shapes are blended together and turned into one smooth mesh with painted colours.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const cc = {}; const tmpC = new T.Color();
export const lin = h => cc[h] || (tmpC.set(h), cc[h] = [tmpC.r, tmpC.g, tmpC.b]);
export const mixHex = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();

const rotInv = r => { const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(r[0], r[1], r[2])).transpose().elements; return m; };
function wrap(f, cx, cy, cz, o, ext, col) {
  const m = o.m, r = o.rot && rotInv(o.rot);
  const g = r ? (x, y, z) => { if (m && x < 0) x = -x; x -= cx; y -= cy; z -= cz; return f(r[0] * x + r[4] * y + r[8] * z, r[1] * x + r[5] * y + r[9] * z, r[2] * x + r[6] * y + r[10] * z); }
    : (x, y, z) => { if (m && x < 0) x = -x; return f(x - cx, y - cy, z - cz); };
  return { f: g, c: lin(col), k: o.k ?? .05, op: o.op, e: o.e ?? .012, bb: [cx, cy, cz, ext, m] };
}
// shapes -------------------------------------------------------------------
export const el = (x, y, z, a, b, c, col, o = {}) => wrap((X, Y, Z) => { const p = X / a, q = Y / b, s = Z / c, k0 = Math.sqrt(p * p + q * q + s * s); if (k0 < 1e-4) return -Math.min(a, b, c); const u = p / a, v = q / b, w = s / c; return k0 * (k0 - 1) / Math.sqrt(u * u + v * v + w * w); }, x, y, z, o, Math.max(a, b, c), col);
export const sp = (x, y, z, r, col, o = {}) => wrap((X, Y, Z) => Math.sqrt(X * X + Y * Y + Z * Z) - r, x, y, z, o, r, col);
export const cap = (x, y, z, x2, y2, z2, r1, r2, col, o = {}) => { const bx = x2 - x, by = y2 - y, bz = z2 - z, L = bx * bx + by * by + bz * bz || 1e-6; return wrap((X, Y, Z) => { let h = (X * bx + Y * by + Z * bz) / L; h = h < 0 ? 0 : h > 1 ? 1 : h; const p = X - bx * h, q = Y - by * h, s = Z - bz * h; return Math.sqrt(p * p + q * q + s * s) - (r1 + (r2 - r1) * h); }, x, y, z, { ...o, rot: null }, Math.sqrt(L) + Math.max(r1, r2), col); };
export const bx = (x, y, z, a, b, c, r, col, o = {}) => wrap((X, Y, Z) => { const p = Math.abs(X) - a + r, q = Math.abs(Y) - b + r, s = Math.abs(Z) - c + r, P = p > 0 ? p : 0, Q = q > 0 ? q : 0, S = s > 0 ? s : 0; return Math.sqrt(P * P + Q * Q + S * S) + Math.min(Math.max(p, q, s), 0) - r; }, x, y, z, o, Math.hypot(a, b, c), col);
export const tor = (x, y, z, R, r, col, o = {}) => wrap((X, Y, Z) => { const q = Math.sqrt(X * X + Z * Z) - R; return Math.sqrt(q * q + Y * Y) - r; }, x, y, z, o, R + r, col);
export const cyl = (x, y, z, R, h, r, col, o = {}) => wrap((X, Y, Z) => { const p = Math.sqrt(X * X + Z * Z) - R + r, q = Math.abs(Y) - h + r, P = p > 0 ? p : 0, Q = q > 0 ? q : 0; return Math.sqrt(P * P + Q * Q) + Math.min(Math.max(p, q), 0) - r; }, x, y, z, o, Math.hypot(R, h), col);
export const paint = p => (p.op = 'paint', p);
export const cut = p => (p.op = 'cut', p);

export function sculpt(prims, { cell = .035, ao = .12, aoK = .45 } = {}) {
  const solid = prims.filter(p => p.op !== 'paint'), paints = prims.filter(p => p.op === 'paint'), n = solid.length;
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9];
  for (const p of solid) if (p.op !== 'cut') { const [x, y, z, e, m] = p.bb; const E = e + cell * 2.5; lo[0] = Math.min(lo[0], (m ? -Math.abs(x) : x) - E); hi[0] = Math.max(hi[0], (m ? Math.abs(x) : x) + E); lo[1] = Math.min(lo[1], y - E); hi[1] = Math.max(hi[1], y + E); lo[2] = Math.min(lo[2], z - E); hi[2] = Math.max(hi[2], z + E); }
  const sd = (x, y, z) => { let d = 9e9; for (let i = 0; i < n; i++) { const p = solid[i], e = p.f(x, y, z), k = p.k; if (p.op === 'cut') { const h = Math.max(k - Math.abs(d + e), 0) / (k || 1); d = Math.max(d, -e) + h * h * k * .25; } else if (d - e > k || !i) { if (e < d) d = e; } else if (e - d <= k) { const h = Math.max(k - Math.abs(d - e), 0) / (k || 1); d = Math.min(d, e) - h * h * k * .25; } } return d; };
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1, ny = Math.ceil((hi[1] - lo[1]) / cell) + 1, nz = Math.ceil((hi[2] - lo[2]) / cell) + 1;
  const g = new Float32Array(nx * ny * nz).fill(1), B = 4, half = B * cell / 2, lim = half * 1.7321 * 1.25 + .02, X0 = lo[0], Y0 = lo[1], Z0 = lo[2];
  for (let bz = 0; bz < nz; bz += B) for (let by = 0; by < ny; by += B) for (let bX = 0; bX < nx; bX += B) {
    const d = sd(X0 + bX * cell + half, Y0 + by * cell + half, Z0 + bz * cell + half);
    const ex = Math.min(nx, bX + B), ey = Math.min(ny, by + B), ez = Math.min(nz, bz + B);
    if (d > lim) continue;
    if (d < -lim * 1.4) { for (let z = bz; z < ez; z++) for (let y = by; y < ey; y++) g.fill(-1, bX + nx * (y + ny * z), ex + nx * (y + ny * z)); continue; }
    for (let z = bz; z < ez; z++) for (let y = by; y < ey; y++) for (let x = bX; x < ex; x++) g[x + nx * (y + ny * z)] = sd(X0 + x * cell, Y0 + y * cell, Z0 + z * cell);
  }
  const idx = new Int32Array(nx * ny * nz).fill(-1), pos = [], ind = [], sx = nx, sxy = nx * ny, off = [0, 1, sx, sx + 1, sxy, sxy + 1, sxy + sx, sxy + sx + 1];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const i = x + sx * y + sxy * z; let m = 0; for (let c = 0; c < 8; c++) if (g[i + off[c]] < 0) m |= 1 << c; if (!m || m === 255) continue;
    let px = 0, py = 0, pz = 0, ct = 0;
    for (let a = 0; a < 8; a++) for (let b = 1; b < 8; b <<= 1) { if (a & b) continue; const c = a | b; if (((m >> a) & 1) === ((m >> c) & 1)) continue; const ga = g[i + off[a]], gb = g[i + off[c]], t = ga / (ga - gb); px += (a & 1) + (b === 1 ? t : 0); py += ((a >> 1) & 1) + (b === 2 ? t : 0); pz += ((a >> 2) & 1) + (b === 4 ? t : 0); ct++; }
    idx[i] = pos.length / 3; pos.push(X0 + (x + px / ct) * cell, Y0 + (y + py / ct) * cell, Z0 + (z + pz / ct) * cell);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? ind.push(a, b, c, a, c, d) : ind.push(a, c, b, a, d, c); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = x + sx * y + sxy * z, s = g[i] < 0;
    if (s !== g[i + 1] < 0) quad(idx[i], idx[i - sx], idx[i - sx - sxy], idx[i - sxy], s);
    if (s !== g[i + sx] < 0) quad(idx[i], idx[i - sxy], idx[i - 1 - sxy], idx[i - 1], s);
    if (s !== g[i + sxy] < 0) quad(idx[i], idx[i - 1], idx[i - 1 - sx], idx[i - sx], s);
  }
  const N = pos.length / 3, nor = new Float32Array(N * 3), col = new Float32Array(N * 3), h = cell * .35;
  for (let v = 0; v < N; v++) {
    let x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2];
    let a = sd(x + h, y, z) - sd(x - h, y, z), b = sd(x, y + h, z) - sd(x, y - h, z), c = sd(x, y, z + h) - sd(x, y, z - h), l = Math.hypot(a, b, c) || 1; a /= l; b /= l; c /= l;
    const d = Math.max(-cell * .5, Math.min(cell * .5, sd(x, y, z))); x -= a * d; y -= b * d; z -= c * d; pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z; nor[v * 3] = a; nor[v * 3 + 1] = b; nor[v * 3 + 2] = c;
    let D = 9e9, r = 0, G = 0, bl = 0;
    for (let i = 0; i < n; i++) { const p = solid[i]; if (p.op === 'cut') { if (p.f(x, y, z) < cell * .6) { r = p.c[0]; G = p.c[1]; bl = p.c[2]; } continue; } const e = p.f(x, y, z), w = Math.max(p.e, cell * .55); let t = .5 + (D - e) / (2 * w); t = t < 0 ? 0 : t > 1 ? 1 : t; r += (p.c[0] - r) * t; G += (p.c[1] - G) * t; bl += (p.c[2] - bl) * t; if (e < D) D = e; }
    for (const p of paints) { let t = .5 - p.f(x, y, z) / (2 * Math.max(p.e, cell * .5)); t = t < 0 ? 0 : t > 1 ? 1 : t; if (t) { r += (p.c[0] - r) * t; G += (p.c[1] - G) * t; bl += (p.c[2] - bl) * t; } }
    let o = sd(x + a * ao, y + b * ao, z + c * ao) / ao; o = o < 0 ? 0 : o > 1 ? 1 : o; o = 1 - aoK * (1 - o); col[v * 3] = r * o; col[v * 3 + 1] = G * (o * .98 + .02 * o * o); col[v * 3 + 2] = bl * o;
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setIndex(N > 65535 ? new T.BufferAttribute(new Uint32Array(ind), 1) : new T.BufferAttribute(new Uint16Array(ind), 1)); geo.computeBoundingSphere(); return geo;
}

// crisp shapes: a kit that merges coloured primitives into one mesh -------------------------------
export class Kit {
  constructor() { this.g = []; }
  add(geo, col, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1, col2) {
    geo = geo.index ? geo.toNonIndexed() : geo; const S = Array.isArray(s) ? s : [s, s, s];
    if (col2) { geo.computeBoundingBox(); }
    const c = lin(col), d = col2 && lin(col2), p = geo.attributes.position, a = new Float32Array(p.count * 3), bb = geo.boundingBox;
    for (let i = 0; i < p.count; i++) { const t = d ? (p.getY(i) - bb.min.y) / (bb.max.y - bb.min.y || 1) : 0; for (let j = 0; j < 3; j++) a[i * 3 + j] = d ? c[j] + (d[j] - c[j]) * t : c[j]; }
    for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal') geo.deleteAttribute(k);
    geo.setAttribute('color', new T.BufferAttribute(a, 3));
    geo.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(...S)));
    this.g.push(geo); return this;
  }
  box(w, h, d, c, x, y, z, rx, ry, rz, r = .03, c2) { const m = Math.min(w, h, d); return this.add(m < .05 ? new T.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, 2, Math.min(r, m * .45)), c, x, y, z, rx, ry, rz, 1, c2); }
  cyl(r1, r2, h, c, x, y, z, rx, ry, rz, n = 18, c2) { return this.add(new T.CylinderGeometry(r1, r2, h, n), c, x, y, z, rx, ry, rz, 1, c2); }
  sph(r, c, x, y, z, s = 1, n = 16, c2) { return this.add(new T.SphereGeometry(r, n, Math.ceil(n * .7)), c, x, y, z, 0, 0, 0, s, c2); }
  tor(R, r, c, x, y, z, rx, ry, rz, arc = Math.PI * 2, n = 24) { return this.add(new T.TorusGeometry(R, r, 8, n, arc), c, x, y, z, rx, ry, rz); }
  lathe(pts, c, x, y, z, rx, ry, rz, n = 20, c2) { return this.add(new T.LatheGeometry(pts.map(p => new T.Vector2(p[0], p[1])), n), c, x, y, z, rx, ry, rz, 1, c2); }
  ext(shape, d, c, x, y, z, rx, ry, rz, bev = .02, s) { return this.add(new T.ExtrudeGeometry(shape, { depth: d, bevelEnabled: bev > 0, bevelSize: bev, bevelThickness: bev, bevelSegments: 2, curveSegments: 10 }), c, x, y, z, rx, ry, rz, s); }
  put(geo, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) { const g = geo.index ? geo.toNonIndexed() : geo.clone(); const S = Array.isArray(s) ? s : [s, s, s]; g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), new T.Vector3(...S))); this.g.push(g); return this; }
  geo() { const g = mergeGeometries(this.g); g.computeBoundingSphere(); return g; }
}
export const shape = (pts, f) => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); f && f(s); return s; };
export const starShape = (R, r, n = 5) => shape(Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / n, q = i % 2 ? r : R; return [Math.cos(a) * q, Math.sin(a) * q]; }));
export const heartShape = s => { const h = new T.Shape(); h.moveTo(0, -.9 * s); h.bezierCurveTo(-1.3 * s, .1 * s, -.8 * s, 1.1 * s, 0, .45 * s); h.bezierCurveTo(.8 * s, 1.1 * s, 1.3 * s, .1 * s, 0, -.9 * s); return h; };

// one shared vinyl-clay material (vertex colours, soft rim light) ------------------------------------
const mats = {};
export function clayMat(o = {}) {
  const key = JSON.stringify(o); if (mats[key]) return mats[key];
  const m = new T.MeshPhongMaterial({ vertexColors: true, specular: o.spec ?? 0x2a2622, shininess: o.shine ?? 28, side: o.two ? T.DoubleSide : T.FrontSide, transparent: !!o.op, opacity: o.op ?? 1, color: o.dye ?? o.mix ?? o.tint ?? 0xffffff, emissive: o.glow ?? 0 });
  if (o.dye !== undefined) m.customProgramCacheKey = () => 'dye'; if (o.mix !== undefined) m.customProgramCacheKey = () => 'mix' + o.amt; m.onBeforeCompile = s => { if (o.mix !== undefined) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `float ml=dot(vColor.rgb,vec3(.3,.55,.15));diffuseColor.rgb=mix(vColor.rgb,diffuseColor.rgb*(.72+ml*.5),${o.amt.toFixed(2)});`); if (o.dye !== undefined) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', 'float dl=dot(vColor.rgb,vec3(.3,.55,.15));vec3 dk=diffuseColor.rgb;diffuseColor.rgb=mix(dk*(dl*.7+.45),vec3(dl)*.98,smoothstep(.25,.95,dl)*.75);'); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*.55+vec3(.06,.05,.04)*rim;\n#include <opaque_fragment>`); };
  return mats[key] = m;
}
export const clayMesh = (geo, o) => { const m = new T.Mesh(geo, clayMat(o)); m.castShadow = true; m.receiveShadow = true; return m; };
export const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
