// Digital clay: soft shapes are blended together and turned into one smooth mesh with painted colours.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const cc = {}; const tmpC = new T.Color();
export const lin = h => cc[h] || (tmpC.set(h), cc[h] = [tmpC.r, tmpC.g, tmpC.b]);
export const mixHex = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();

const rotInv = r => { const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(r[0], r[1], r[2])).transpose().elements; return m; };
// every shape knows its exact surface (geo) as well as its distance field (f)
function wrap(f, cx, cy, cz, o, ext, col, geo, min, thin) {
  const m = o.m, r = o.rot && rotInv(o.rot);
  const g = r ? (x, y, z) => { if (m && x < 0) x = -x; x -= cx; y -= cy; z -= cz; return f(r[0] * x + r[4] * y + r[8] * z, r[1] * x + r[5] * y + r[9] * z, r[2] * x + r[6] * y + r[10] * z); }
    : (x, y, z) => { if (m && x < 0) x = -x; return f(x - cx, y - cy, z - cz); };
  return { f: g, c: lin(col), k: o.k ?? .05, op: o.op, nc: o.nc, bb: [cx, cy, cz, ext, m], min, thin, geo: cell => { const q = geo(cell); if (o.rot) q.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(...o.rot))); q.translate(cx, cy, cz); return q; } };
}
const segs = (r, cell, lo = 10, hi = 44) => Math.max(lo, Math.min(hi, 2 * Math.round(r * 3.1416 / Math.max(.012, cell * .95))));
const lathe = (pts, n) => new T.LatheGeometry(pts.map(p => new T.Vector2(Math.max(0, p[0]), p[1])), n);
const arc = (cx, cy, r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; });
// shapes -------------------------------------------------------------------
export const el = (x, y, z, a, b, c, col, o = {}) => wrap((X, Y, Z) => { const p = X / a, q = Y / b, s = Z / c, k0 = Math.sqrt(p * p + q * q + s * s); if (k0 < 1e-4) return -Math.min(a, b, c); const u = p / a, v = q / b, w = s / c; return k0 * (k0 - 1) / Math.sqrt(u * u + v * v + w * w); }, x, y, z, o, Math.max(a, b, c), col, cell => { const n = segs(Math.max(a, b, c), cell); return new T.SphereGeometry(1, n, Math.round(n * .6)).scale(a, b, c); }, Math.min(a, b, c), Math.min(a, b, c) < .23 * Math.max(a, b, c));
export const sp = (x, y, z, r, col, o = {}) => wrap((X, Y, Z) => Math.sqrt(X * X + Y * Y + Z * Z) - r, x, y, z, o, r, col, cell => { const n = segs(r, cell); return new T.SphereGeometry(r, n, Math.round(n * .6)); }, r);
export const cap = (x, y, z, x2, y2, z2, r1, r2, col, o = {}) => { const bx = x2 - x, by = y2 - y, bz = z2 - z, L = bx * bx + by * by + bz * bz || 1e-6; return wrap((X, Y, Z) => { let h = (X * bx + Y * by + Z * bz) / L; h = h < 0 ? 0 : h > 1 ? 1 : h; const p = X - bx * h, q = Y - by * h, s = Z - bz * h; return Math.sqrt(p * p + q * q + s * s) - (r1 + (r2 - r1) * h); }, x, y, z, { ...o, rot: null }, Math.sqrt(L) + Math.max(r1, r2), col, cell => { const H = Math.sqrt(L), n = segs(Math.max(r1, r2), cell), m = Math.max(3, Math.round(n / 5)), k = Math.max(1, Math.min(14, Math.round(H / Math.max(.03, cell * 1.6)))); const g = lathe([...arc(0, 0, r1, -Math.PI / 2, 0, m), ...Array.from({ length: k - 1 }, (_, i) => [r1 + (r2 - r1) * (i + 1) / k, H * (i + 1) / k]), ...arc(0, H, r2, 0, Math.PI / 2, m)], n); return g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(bx, by, bz).normalize())); }, Math.max(r1, r2) * .8); };
export const bx = (x, y, z, a, b, c, r, col, o = {}) => wrap((X, Y, Z) => { const p = Math.abs(X) - a + r, q = Math.abs(Y) - b + r, s = Math.abs(Z) - c + r, P = p > 0 ? p : 0, Q = q > 0 ? q : 0, S = s > 0 ? s : 0; return Math.sqrt(P * P + Q * Q + S * S) + Math.min(Math.max(p, q, s), 0) - r; }, x, y, z, o, Math.hypot(a, b, c), col, () => new RoundedBoxGeometry(a * 2, b * 2, c * 2, r > .03 ? 4 : 2, Math.min(r, Math.min(a, b, c) * .98)), Math.min(a, b, c));
export const tor = (x, y, z, R, r, col, o = {}) => wrap((X, Y, Z) => { const q = Math.sqrt(X * X + Z * Z) - R; return Math.sqrt(q * q + Y * Y) - r; }, x, y, z, o, R + r, col, cell => new T.TorusGeometry(R, r, Math.max(8, segs(r, cell, 8, 14)), Math.max(24, segs(R, cell, 24, 48))).rotateX(Math.PI / 2), r);
export const cyl = (x, y, z, R, h, r, col, o = {}) => wrap((X, Y, Z) => { const p = Math.sqrt(X * X + Z * Z) - R + r, q = Math.abs(Y) - h + r, P = p > 0 ? p : 0, Q = q > 0 ? q : 0; return Math.sqrt(P * P + Q * Q) + Math.min(Math.max(p, q), 0) - r; }, x, y, z, o, Math.hypot(R, h), col, cell => { const q = Math.min(r, R * .98, h * .98); return lathe([[0, -h], ...arc(R - q, -h + q, q, -Math.PI / 2, 0, 3), ...arc(R - q, h - q, q, 0, Math.PI / 2, 3), [0, h]], segs(R, cell, 14, 40)); }, Math.min(R, h));
// a flared shape such as a skirt: bottom y0 (r0) to top y1 (r1), rounded hem
export const cone = (y0, r0, y1, r1, e, col, o = {}) => { const h = (y1 - y0) / 2, R0 = r0 - e, R1 = Math.max(.01, r1 - e), hh = h - e; return { ...wrap((X, Y, Z) => { const qx = Math.sqrt(X * X + Z * Z), kx = R1 - R0, ky = 2 * hh, ax = qx - Math.min(qx, Y < 0 ? R0 : R1), ay = Math.abs(Y) - hh; let t = ((R1 - qx) * kx + (hh - Y) * ky) / (kx * kx + ky * ky); t = t < 0 ? 0 : t > 1 ? 1 : t; const bx = qx - R1 + kx * t, by = Y - hh + ky * t; return (bx < 0 && ay < 0 ? -1 : 1) * Math.sqrt(Math.min(ax * ax + ay * ay, bx * bx + by * by)) - e; }, 0, (y0 + y1) / 2, 0, o, Math.hypot(Math.max(r0, r1), h), col, () => lathe([[0, -h], [r0 * .5, -h], ...arc(R0, -hh, e, -Math.PI / 2, .1, 5), ...[.25, .5, .75].map(t => [r0 + (r1 - r0) * t, -h + 2 * h * t]), [r1, h - e], [0, h]], 36), .1), thin: 1 }; };
// a five-pointed star, for painting on clothes
export const star5 = (x, y, z, R, d, col, rf = .45) => wrap((X, Y, Z) => { const kx = .809017, ky = -.587785; let p = Math.abs(X), q = Y, m = 2 * Math.max(kx * p + ky * q, 0); p -= m * kx; q -= m * ky; m = 2 * Math.max(-kx * p + ky * q, 0); p += m * kx; q -= m * ky; p = Math.abs(p); q -= R; const bx = rf * -ky, by = rf * kx - 1, h = Math.max(0, Math.min(R, (p * bx + q * by) / (bx * bx + by * by))), u = p - bx * h, v = q - by * h; return Math.max(Math.hypot(u, v) * Math.sign(q * bx - p * by), Math.abs(Z) - d); }, x, y, z, {}, Math.hypot(R, d), col, null, R * .35);
export const paint = p => (p.op = 'paint', p);
export const cut = p => (p.op = 'cut', p);

// Same-coloured shapes melt together into one smooth piece.  A different colour is always its own piece with a clean edge, and
// painted marks are cut into the surface along their exact outline, so one colour can never run into the next.
const smin = (d, e, k) => { const h = Math.max(k - Math.abs(d - e), 0) / (k || 1); return Math.min(d, e) - h * h * k * .25; };
export function sculpt(prims, { cell = .035, ao = .1, aoK = .28 } = {}) {
  const groups = [];
  prims.forEach((p, i) => { if (p.op) return; if (p.k <= .012 || p.thin) { groups.push({ c: p.c, s: [p], i, cuts: [] }); return; } let g = groups.find(q => q.c === p.c && q.soft); if (!g) groups.push(g = { c: p.c, s: [], soft: 1, i, cuts: [] }); g.s.push(p); g.i = Math.min(g.i, i); });
  prims.forEach((p, i) => { if (p.op === 'cut') for (const g of groups) if (g.i < i && !g.s[0].nc) g.cuts.push(p); });
  const paints = prims.filter((p, i) => (p.i = i, p.op === 'paint'));
  for (const g of groups) {
    const { s, cuts } = g, n = s.length; g.f = (x, y, z) => { let d = s[0].f(x, y, z); for (let i = 1; i < n; i++) { const e = s[i].f(x, y, z), k = s[i].k; d = e - d > k ? d : d - e > k ? e : smin(d, e, k); } for (const p of cuts) { const e = -p.f(x, y, z), k = p.k; d = d - e > k ? d : e - d > k ? e : -smin(-d, -e, k); } return d; };
  }
  const all = (x, y, z, no) => { let d = 9e9; for (const g of groups) if (g !== no) { const e = g.f(x, y, z); if (e < d) d = e; } return d; };
  const P = [], Nn = [], Cc = [], Ix = [];
  for (const g of groups) {
    const cutHit = g.cuts.some(q => g.s.some(p => Math.hypot(Math.abs(p.bb[0]) - Math.abs(q.bb[0]), p.bb[1] - q.bb[1], p.bb[2] - q.bb[2]) < p.bb[3] + q.bb[3]));
    let pos = [], tri = [];
    if (!cutHit && g.s.length === 1) { // one shape: use its exact surface
      const p = g.s[0]; for (const side of p.bb[4] ? [1, -1] : [1]) { const q = p.geo(cell), a = q.attributes.position.array, ix = q.index ? q.index.array : a.map((_, i) => i).subarray(0, a.length / 3), map = new Map(), b = []; for (let i = 0; i < a.length; i += 3) { const x = a[i] * side, k = Math.round(x * 2e4) + ',' + Math.round(a[i + 1] * 2e4) + ',' + Math.round(a[i + 2] * 2e4); let v = map.get(k); if (v === undefined) { map.set(k, v = pos.length / 3); pos.push(x, a[i + 1], a[i + 2]); } b.push(v); } for (let i = 0; i < ix.length; i += 3) { const u = b[ix[i]], v = b[ix[i + 1]], w = b[ix[i + 2]]; if (u !== v && v !== w && u !== w) side > 0 ? tri.push(u, v, w) : tri.push(u, w, v); } }
    } else { const q = net(g, cell > .045 ? cell : Math.min(cutHit ? .024 : cell, Math.max(.017, Math.min(...g.s.map(p => p.min)) * .55))); pos = q.pos; tri = q.tri; }
    const h = cutHit ? .014 : .003, grad = (x, y, z) => { let a = g.f(x + h, y, z) - g.f(x - h, y, z), b = g.f(x, y + h, z) - g.f(x, y - h, z), c = g.f(x, y, z + h) - g.f(x, y, z - h); const l = Math.hypot(a, b, c) || 1; return [a / l, b / l, c / l]; };
    const near = paints.filter(q => g.i < q.i && g.s.some(p => (p.bb[4] || q.bb[4] ? Math.hypot(Math.abs(p.bb[0]) - Math.abs(q.bb[0]), p.bb[1] - q.bb[1], p.bb[2] - q.bb[2]) : Math.hypot(p.bb[0] - q.bb[0], p.bb[1] - q.bb[1], p.bb[2] - q.bb[2])) < p.bb[3] + q.bb[3]));
    // finer triangles near a painted outline
    const mid = (a, b, t, ed, snap) => { const k = a < b ? a * 1048576 + b : b * 1048576 + a; let v = ed.get(k); if (v !== undefined) return v; if (a > b) { [a, b] = [b, a]; t = 1 - t; } let x = pos[a * 3] + (pos[b * 3] - pos[a * 3]) * t, y = pos[a * 3 + 1] + (pos[b * 3 + 1] - pos[a * 3 + 1]) * t, z = pos[a * 3 + 2] + (pos[b * 3 + 2] - pos[a * 3 + 2]) * t; if (snap) { const [u, w, q] = grad(x, y, z), d = Math.max(-.02, Math.min(.02, g.f(x, y, z))); x -= u * d; y -= w * d; z -= q * d; } v = pos.length / 3; pos.push(x, y, z); ed.set(k, v); return v; };
    if (near.length) for (let it = 0; it < 4; it++) {
      const N = pos.length / 3, F = near.map(q => { const a = new Float32Array(N); for (let i = 0; i < N; i++) a[i] = q.f(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); return a; }), lim = near.map(q => Math.max(.009, Math.min(.03, q.min * .3))), ed = new Map(), out = []; let did = 0;
      const long = (a, b) => { const L = Math.hypot(pos[a * 3] - pos[b * 3], pos[a * 3 + 1] - pos[b * 3 + 1], pos[a * 3 + 2] - pos[b * 3 + 2]); for (let i = 0; i < near.length; i++) if (L > lim[i] && Math.min(Math.abs(F[i][a]), Math.abs(F[i][b])) < L * .75) return 1; return 0; };
      for (let i = 0; i < tri.length; i += 3) { const a = tri[i], b = tri[i + 1], c = tri[i + 2], m = long(a, b) | long(b, c) << 1 | long(c, a) << 2; if (!m) { out.push(a, b, c); continue; } did = 1; const u = m & 1 ? mid(a, b, .5, ed, 1) : 0, v = m & 2 ? mid(b, c, .5, ed, 1) : 0, w = m & 4 ? mid(c, a, .5, ed, 1) : 0;
        if (m === 7) out.push(a, u, w, u, b, v, w, v, c, u, v, w); else if (m === 1) out.push(a, u, c, u, b, c); else if (m === 2) out.push(a, b, v, a, v, c); else if (m === 4) out.push(a, b, w, w, b, c); else if (m === 3) out.push(u, b, v, a, u, v, a, v, c); else if (m === 6) out.push(v, c, w, a, b, v, a, v, w); else out.push(a, u, w, u, b, c, u, c, w); }
      tri = out; if (!did || tri.length > 60000) break;
    }
    // cut each mark along its outline
    let lab = new Array(tri.length / 3).fill(g.c);
    for (const q of near) {
      const N = pos.length / 3, F = new Float32Array(N); for (let i = 0; i < N; i++) { const v = q.f(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); F[i] = Math.abs(v) < 1e-4 ? 1e-4 : v; } const ed = new Map(), out = [], L2 = [];
      const zero = (a, b) => { let lo = 0, hi = 1; const s0 = F[a] < 0; for (let i = 0; i < 9; i++) { const t = (lo + hi) / 2; (q.f(pos[a * 3] + (pos[b * 3] - pos[a * 3]) * t, pos[a * 3 + 1] + (pos[b * 3 + 1] - pos[a * 3 + 1]) * t, pos[a * 3 + 2] + (pos[b * 3 + 2] - pos[a * 3 + 2]) * t) < 0) === s0 ? lo = t : hi = t; } return mid(a, b, (lo + hi) / 2, ed, 0); };
      for (let i = 0; i < tri.length; i += 3) { let a = tri[i], b = tri[i + 1], c = tri[i + 2]; const l = lab[i / 3], m = (F[a] < 0) + (F[b] < 0) + (F[c] < 0); if (!m || m === 3) { out.push(a, b, c); L2.push(m ? q.c : l); continue; } const odd = m === 1; if ((F[b] < 0) === odd) [a, b, c] = [b, c, a]; else if ((F[c] < 0) === odd) [a, b, c] = [c, a, b]; const u = zero(a, b), v = zero(a, c); out.push(a, u, v, u, b, c, u, c, v); L2.push(odd ? q.c : l, odd ? l : q.c, odd ? l : q.c); }
      tri = out; lab = L2;
    }
    const N = pos.length / 3, nr = new Float32Array(N * 3), sh = new Float32Array(N), deep = new Uint8Array(N), others = groups.length > 1;
    for (let v = 0; v < N; v++) { const x = pos[v * 3], y = pos[v * 3 + 1], z = pos[v * 3 + 2], [a, b, c] = grad(x, y, z); nr[v * 3] = a; nr[v * 3 + 1] = b; nr[v * 3 + 2] = c; if (others && all(x, y, z, g) < -.012) { deep[v] = 1; continue; } let o = all(x + a * ao, y + b * ao, z + c * ao) / ao; o = o < 0 ? 0 : o > 1 ? 1 : o; sh[v] = 1 - aoK * (1 - o) * (1 - o * .3); }
    const map = new Map();
    for (let i = 0; i < tri.length; i += 3) { if (deep[tri[i]] && deep[tri[i + 1]] && deep[tri[i + 2]]) continue; const c = lab[i / 3]; let m = map.get(c); if (!m) map.set(c, m = new Int32Array(N).fill(-1)); for (let j = 0; j < 3; j++) { const v = tri[i + j]; if (m[v] < 0) { m[v] = P.length / 3; P.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); Nn.push(nr[v * 3], nr[v * 3 + 1], nr[v * 3 + 2]); const o = deep[v] ? .6 : sh[v]; Cc.push(c[0] * o, c[1] * o * (.98 + .02 * o), c[2] * o); } Ix.push(m[v]); } }
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); geo.setAttribute('normal', new T.BufferAttribute(new Float32Array(Nn), 3)); geo.setAttribute('color', new T.BufferAttribute(new Float32Array(Cc), 3)); geo.setIndex(P.length / 3 > 65535 ? new T.BufferAttribute(new Uint32Array(Ix), 1) : new T.BufferAttribute(new Uint16Array(Ix), 1)); geo.computeBoundingSphere(); geo.userData.f = all; return geo;
}
// surface net of one smooth piece
function net(G, cell) {
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9], sd = G.f;
  for (const p of G.s) { const [x, y, z, e, m] = p.bb, E = e + cell * 2.5; lo[0] = Math.min(lo[0], (m ? -Math.abs(x) : x) - E); hi[0] = Math.max(hi[0], (m ? Math.abs(x) : x) + E); lo[1] = Math.min(lo[1], y - E); hi[1] = Math.max(hi[1], y + E); lo[2] = Math.min(lo[2], z - E); hi[2] = Math.max(hi[2], z + E); }
  const nx = Math.ceil((hi[0] - lo[0]) / cell) + 1, ny = Math.ceil((hi[1] - lo[1]) / cell) + 1, nz = Math.ceil((hi[2] - lo[2]) / cell) + 1;
  const g = new Float32Array(nx * ny * nz).fill(1), B = 4, half = B * cell / 2, lim = half * 1.7321 * 1.25 + .02, X0 = lo[0], Y0 = lo[1], Z0 = lo[2];
  for (let bz = 0; bz < nz; bz += B) for (let by = 0; by < ny; by += B) for (let bX = 0; bX < nx; bX += B) {
    const d = sd(X0 + bX * cell + half, Y0 + by * cell + half, Z0 + bz * cell + half);
    const ex = Math.min(nx, bX + B), ey = Math.min(ny, by + B), ez = Math.min(nz, bz + B);
    if (d > lim) continue;
    if (d < -lim * 1.4) { for (let z = bz; z < ez; z++) for (let y = by; y < ey; y++) g.fill(-1, bX + nx * (y + ny * z), ex + nx * (y + ny * z)); continue; }
    for (let z = bz; z < ez; z++) for (let y = by; y < ey; y++) for (let x = bX; x < ex; x++) g[x + nx * (y + ny * z)] = sd(X0 + x * cell, Y0 + y * cell, Z0 + z * cell);
  }
  const idx = new Int32Array(nx * ny * nz).fill(-1), pos = [], tri = [], sx = nx, sxy = nx * ny, off = [0, 1, sx, sx + 1, sxy, sxy + 1, sxy + sx, sxy + sx + 1];
  for (let z = 0; z < nz - 1; z++) for (let y = 0; y < ny - 1; y++) for (let x = 0; x < nx - 1; x++) {
    const i = x + sx * y + sxy * z; let m = 0; for (let c = 0; c < 8; c++) if (g[i + off[c]] < 0) m |= 1 << c; if (!m || m === 255) continue;
    let px = 0, py = 0, pz = 0, ct = 0;
    for (let a = 0; a < 8; a++) for (let b = 1; b < 8; b <<= 1) { if (a & b) continue; const c = a | b; if (((m >> a) & 1) === ((m >> c) & 1)) continue; const ga = g[i + off[a]], gb = g[i + off[c]], t = ga / (ga - gb); px += (a & 1) + (b === 1 ? t : 0); py += ((a >> 1) & 1) + (b === 2 ? t : 0); pz += ((a >> 2) & 1) + (b === 4 ? t : 0); ct++; }
    idx[i] = pos.length / 3; pos.push(X0 + (x + px / ct) * cell, Y0 + (y + py / ct) * cell, Z0 + (z + pz / ct) * cell);
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? tri.push(a, b, c, a, c, d) : tri.push(a, c, b, a, d, c); };
  for (let z = 1; z < nz - 1; z++) for (let y = 1; y < ny - 1; y++) for (let x = 1; x < nx - 1; x++) {
    const i = x + sx * y + sxy * z, s = g[i] < 0;
    if (s !== g[i + 1] < 0) quad(idx[i], idx[i - sx], idx[i - sx - sxy], idx[i - sxy], s);
    if (s !== g[i + sx] < 0) quad(idx[i], idx[i - sxy], idx[i - 1 - sxy], idx[i - 1], s);
    if (s !== g[i + sxy] < 0) quad(idx[i], idx[i - 1], idx[i - 1 - sx], idx[i - sx], s);
  }
  const h = cell * .3; for (let r = 0; r < 2; r++) for (let v = 0; v < pos.length; v += 3) { const x = pos[v], y = pos[v + 1], z = pos[v + 2]; let a = sd(x + h, y, z) - sd(x - h, y, z), b = sd(x, y + h, z) - sd(x, y - h, z), c = sd(x, y, z + h) - sd(x, y, z - h); const l = Math.hypot(a, b, c) || 1, d = Math.max(-cell * .5, Math.min(cell * .5, sd(x, y, z))) / l; pos[v] -= a * d; pos[v + 1] -= b * d; pos[v + 2] -= c * d; }
  return { pos, tri };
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
// a thin dark line that follows the surface of a face
const onto = (F, dy, dz) => { return (x, y) => { let z = .95; while (z > -.1) { const d = F(x, y + dy, z + dz); if (d < .001) break; z -= Math.max(.002, d * .6); } return z; }; };
export const lineOn = (prims, dy, dz, paths, r = .0085, col = '#4a2320') => { const f = onto(prims, dy, dz), q = new Kit(); for (const P of paths) { const pts = P.map(([x, y]) => new T.Vector3(x, y, f(x, y))); q.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts), Math.max(2, pts.length * 2), r, 6), col); for (const e of [pts[0], pts.at(-1)]) q.sph(r, col, e.x, e.y, e.z, 1, 6); } return q.geo(); };
// an open mouth lying on the surface: dark inside, tongue, and small teeth for the fierce ones
export const mouthOn = (prims, dy, dz, x0, y0, w, h, teeth, om, dark = '#6d1822') => {
  const f = onto(prims, dy, dz), q = new Kit(), zt = f(x0, y0), zz = (x, y, o) => Math.max(f(x, y), zt - .035 - Math.abs(x - x0) * .5) + o, top = om ? u => { const x = Math.abs(u * w) - om[1]; return om[0] - Math.sqrt(Math.max(0, om[1] * om[1] - x * x)); } : u => y0 + w * .22 * u * u, bot = om ? u => Math.min(top(u), om[0] - om[1] * .75 - h * Math.sqrt(Math.max(0, 1 - u * u))) : u => top(u) - h * Math.sqrt(Math.max(0, 1 - u * u)) ** .8;
  // lip, inside and tongue share one grid of columns, so their edges meet exactly
  const at = u => { const t = top(u), b = Math.min(bot(u), t), d = (t - b) / 2, t1 = t - Math.min(w * .05, d), b1 = b + Math.min(w * .06, d), v = Math.min(1, Math.abs(u) / .6); return [t, t1, Math.max(b1, Math.min(t1, y0 - h * (.86 - .3 * Math.sqrt(1 - v * v)))), b1, b]; };
  const N = 28, cols = Array.from({ length: N + 1 }, (_, i) => { const u = Math.sin((i / N * 2 - 1) * Math.PI / 2); return [x0 + w * u, at(u)]; });
  [['#3d1016', 0, 1], [dark, 5, 2], ['#ff7d8a', 3, 3], ['#3d1016', 1, 4]].forEach(([col, ny, k]) => { ny = ny || 1; const p = [], ix = []; for (let j = 0; j <= ny; j++) cols.forEach(([x, r], i) => { const y = r[k - 1] + (r[k] - r[k - 1]) * j / ny; p.push(x, y, zz(x, y, .006)); if (i < N && j < ny) { const a = j * (N + 1) + i, b = a + N + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); } }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); q.add(g, col); });
  if (teeth && !om) for (let i = -2; i <= 2; i++) { const u = i * .34, t = w * .13, x = x0 + w * u, y = top(u) - .002; const p = [x - t, y, 0, x, y - t * 1.9, 0, x + t, y, 0]; for (let k = 0; k < 9; k += 3) p[k + 2] = zz(p[k], p[k + 1], .011); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex([0, 1, 2]); g.computeVertexNormals(); q.add(g, '#ffffff'); }
  return q.geo(); };
export const clayMesh = (geo, o) => { const m = new T.Mesh(geo, clayMat(o)); m.castShadow = true; m.receiveShadow = true; return m; };
export const canvasTex = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
