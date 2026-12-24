// Movie stars: sculpted head and body, noodle arms and legs, painted faces.
import * as T from 'three';
import { mixHex, cone, star5, sculpt, el, sp, cap, bx, tor, cyl, paint, cut, clayMesh, clayMat, lin } from './clay.js';
import { faceMesh } from './face.js';

const H = .4; // head centre above the neck
const head = (skin, ...x) => [el(0, H, 0, .42, .385, .39, skin), el(0, H - .055, .392, .046, .04, .038, mixHex(skin, '#e0603c', .16), { k: .01 }), el(.42, H - .03, -.02, .06, .085, .05, skin, { m: 1, k: .03 }), ...x];
// each star: he/she, name in Japanese, colours, hair
const S1 = '#ffd9bd', S2 = '#f3bd94', S3 = '#c98a5c', S4 = '#8d5a3a';
export const STARS = {
  max: { en: 'Max', ja: 'マックス', he: 1, skin: S1, top: '#e8402f', bot: '#2f62c4', shoe: '#ffffff', deco: 'star', hair: s => [el(0, H + .11, -.07, .455, .37, .41, '#7a4522'), ...[[-.3, .16, .24], [-.13, .2, .345], [.06, .19, .36], [.24, .17, .29]].map(([x, y, z]) => cap(x * .55 - .06, H + .37, .08, x + .05, H + y, z, .15, .05, '#7a4522', { k: .035 })), cap(.03, H + .42, -.12, .15, H + .55, -.16, .09, .025, '#7a4522', { k: .06 })] },
  luna: { en: 'Luna', ja: 'ルナ', skin: S1, top: '#ffc52e', bot: '#ffc52e', skirt: 1, shoe: '#e8402f', deco: 'dots', lash: 1, hair: s => [el(0, H + .08, -.07, .46, .39, .42, '#26222e'), el(0, H - .2, -.2, .4, .42, .22, '#26222e'), cap(.41, H + .02, .02, .39, H - .42, -.02, .1, .06, '#26222e', { m: 1 }), el(0, H + .27, .1, .385, .135, .29, '#312c3b'), el(.36, H + .4, .1, .11, .08, .05, '#e8402f', { k: .01, rot: [0, 0, .25] }), el(.2, H + .46, .12, .11, .08, .05, '#e8402f', { k: .01, rot: [0, 0, -.6] }), sp(.28, H + .41, .14, .05, '#ff6a58', { k: .008 })] },
  zoe: { en: 'Zoe', ja: 'ゾーイ', skin: S4, top: '#ff8a1f', bot: '#19a3a0', shoe: '#ffd23e', deco: 'stripe', lash: 1, hair: s => [el(0, H + .07, -.08, .445, .37, .4, '#2a1c1a'), sp(.32, H + .42, -.08, .2, '#2a1c1a', { m: 1, k: .03 }), tor(.25, H + .32, -.06, .1, .03, '#ffd23e', { m: 1, k: .01, rot: [0, 0, -.7] })] },
  betty: { en: 'Betty', ja: 'ベティ', skin: S1, top: '#9a5cc6', bot: '#5d7bb5', skirt: 1, shoe: '#8a4b32', deco: 'button', lash: 1, glasses: '#d8443c', hair: s => [el(0, H + .1, -.08, .45, .36, .4, '#e6e6ee'), sp(0, H + .48, -.12, .19, '#f2f2f8', { k: .04 }), ...[-.27, -.09, .09, .27].map(x => sp(x, H + .29 - Math.abs(x) * .2, .27, .11, '#f2f2f8'))] },
  duke: { en: 'Duke', ja: 'デューク', he: 1, skin: S2, top: '#d9a14a', bot: '#3f6db0', shoe: '#7a4522', deco: 'vest', hair: s => [el(0, H + .06, -.1, .44, .34, .38, '#8a3f1c'), cap(.02, H - .125, .4, .2, H - .19, .33, .062, .025, '#8a3f1c', { m: 1, k: .02 })], hat: 'cowboy' },
  ruby: { en: 'Ruby', ja: 'ルビー', skin: S1, top: '#ffffff', bot: '#2fa85a', shoe: '#ffb02e', deco: 'overall', lash: 1, hair: s => [el(0, H + .1, -.12, .45, .36, .38, '#e2541c'), ...[[-.38, .2, 0], [.38, .2, 0], [-.44, -.05, -.05], [.44, -.05, -.05], [-.22, .4, .06], [.22, .4, .06], [0, .46, -.04], [-.36, -.24, -.12], [.36, -.24, -.12], [0, .3, -.35], [-.13, .34, .27], [.13, .34, .27], [-.3, .24, .24], [.3, .24, .24]].map(([x, y, z]) => sp(x, H + y, z, .15, '#ee6426', { k: .025 }))] },
  finn: { en: 'Finn', ja: 'フィン', he: 1, skin: S3, top: '#3aa7e8', bot: '#f2e6cf', shoe: '#e8402f', deco: 'stripe', hair: s => [bx(0, H + .32, -.05, .35, .18, .32, .15, '#241a18'), el(0, H + .08, -.12, .43, .32, .35, '#241a18')] },
  pearl: { en: 'Pearl', ja: 'パール', skin: S1, top: '#ff5f9e', bot: '#ff5f9e', skirt: 2, shoe: '#ffffff', deco: 'gem', lash: 1, hair: s => [el(0, H + .1, -.08, .46, .37, .41, '#ffd65c'), cap(.4, H + .1, .05, .43, H - .22, .06, .13, .12, '#ffd65c', { m: 1 }), cap(.1, H + .36, .12, -.3, H + .13, .27, .16, .07, '#ffd65c', { k: .03 }), cap(.14, H + .36, .12, .37, H + .13, .2, .15, .07, '#ffd65c', { k: .03 })] },
  ace: { en: 'Ace', ja: 'エース', he: 1, skin: S2, top: '#20304f', bot: '#444a5c', shoe: '#e8402f', deco: 'jacket', hair: s => [el(0, H + .09, -.1, .45, .35, .39, '#1f2b45'), el(.02, H + .4, .16, .33, .17, .25, '#1f2b45', { rot: [0, 0, .16], k: .06 }), cap(.1, H + .5, .12, .34, H + .6, .02, .12, .03, '#1f2b45', { k: .07 })] },
  buzz: { en: 'Buzz', ja: 'バズ', he: 1, skin: S3, top: '#f2c522', bot: '#c2342c', shoe: '#333', deco: 'belt', big: 1.12, hair: s => [cap(.39, H + .02, .06, .33, H - .2, .16, .05, .1, '#3a2620', { m: 1 }), cap(.33, H - .2, .16, .16, H - .32, .25, .1, .11, '#3a2620', { m: 1 }), cap(-.16, H - .32, .25, .16, H - .32, .25, .11, .11, '#3a2620')] },
  kiki: { en: 'Kiki', ja: 'キキ', skin: S2, top: '#36c5b0', bot: '#5a49b8', shoe: '#ff5f9e', deco: 'heart', lash: 1, hair: s => [el(0, H + .09, -.08, .45, .37, .4, '#ff7fb6'), sp(0, H + .42, -.24, .1, '#5a49b8', { k: .01 }), cap(0, H + .5, -.34, .05, H + .1, -.66, .17, .06, '#ff7fb6'), ...[[-.32, .15, .2], [-.18, .19, .3], [-.02, .21, .345], [.14, .2, .33], [.3, .16, .23]].map(([x, y, z]) => cap(x * .45 + .1, H + .37, .08, x - .02, H + y, z, .15, .055, '#ff7fb6', { k: .03 }))] },
  doc: { en: 'Doc', ja: 'ドク', he: 1, skin: S1, top: '#f7f7fb', bot: '#6f7f8f', shoe: '#444', deco: 'coat', glasses: '#444', hair: s => [el(0, H + .05, -.14, .43, .33, .36, '#eceef4'), ...[[.4, .14, -.1, .24], [.42, -.04, -.14, .18], [.34, .32, -.12, .2]].map(([x, y, z, l]) => cap(x, H + y, z, x + l, H + y + .1, z - .05, .11, .02, '#f7f8fc', { m: 1 })), cap(0, H + .38, -.1, .04, H + .62, -.12, .12, .02, '#f7f8fc')] },
  robo: { en: 'Robo', ja: 'ロボ', he: 1, skin: '#9fd6e8', top: '#5fa9c4', bot: '#4a7f97', shoe: '#ffb02e', hand: '#ffb02e', deco: 'panel', bot2: 1, head: () => [bx(0, H, 0, .42, .36, .34, .14, '#9fd6e8'), cyl(.44, H, 0, .1, .07, .03, '#ffb02e', { m: 1, k: .01, rot: [0, 0, Math.PI / 2] }), cap(0, H + .34, 0, 0, H + .52, 0, .025, .025, '#4a7f97', { k: .01 }), sp(0, H + .56, 0, .075, '#e8402f', { k: .01 })] },
  momo: { en: 'Momo', ja: 'モモ', skin: '#b58cf0', top: '#a274e6', bot: '#a274e6', shoe: '#7d4fc4', hand: '#b58cf0', deco: 'belly', head: () => [el(0, H, 0, .44, .4, .4, '#b58cf0'), cap(.24, H + .3, 0, .38, H + .55, -.02, .09, .02, '#fff0c9', { m: 1, k: .02 }), ...Array.from({ length: 22 }, (_, i) => { const a = i * 2.4, y = -.3 + i / 22 * .72, r = Math.sqrt(1 - (y / .43) ** 2) * .4; const z = Math.sin(a) * r; return z > .15 ? null : cap(Math.cos(a) * r, H + y, z, Math.cos(a) * (r + .11), H + y - .1, z * 1.22, .09, .02, '#a274e6'); }).filter(Boolean)] },
};
// hats and work clothes ------------------------------------------------------------------------------
export const HATS = {
  cowboy: c => [el(0, .76, -.02, .64, .045, .5, c || '#9a5b2c', { k: .04 }), el(.55, .81, 0, .1, .05, .3, c || '#9a5b2c', { m: 1, k: .06 }), el(0, .9, -.02, .3, .24, .28, c || '#9a5b2c'), cyl(0, .8, -.02, .31, .035, .02, '#e8402f', { k: .005 })],
  chef: () => [cyl(0, .82, -.02, .3, .1, .04, '#ffffff'), ...[[0, 0], [.18, .08], [-.18, .08], [.12, -.16], [-.12, -.16]].map(([x, z]) => sp(x, 1.02, z - .02, .19, '#ffffff', { k: .05 }))],
  crown: c => [cyl(0, .82, 0, .29, .08, .02, c || '#ffc21a'), ...Array.from({ length: 6 }, (_, i) => cap(Math.sin(i * 1.047) * .27, .86, Math.cos(i * 1.047) * .27, Math.sin(i * 1.047) * .31, 1.04, Math.cos(i * 1.047) * .31, .07, .025, c || '#ffc21a', { k: .02 })), ...Array.from({ length: 6 }, (_, i) => sp(Math.sin(i * 1.047 + .52) * .29, .84, Math.cos(i * 1.047 + .52) * .29, .045, i % 2 ? '#e8402f' : '#2f8fe0', { k: .004 }))],
  police: () => [el(0, .85, -.03, .4, .13, .38, '#28427c'), cyl(0, .74, -.02, .36, .06, .02, '#1c3060', { k: .01 }), el(0, .69, .3, .27, .03, .16, '#141c30', { k: .01 }), el(0, .83, .345, .065, .07, .03, '#ffd23e', { k: .01 })],
  fire: () => [el(0, .72, -.02, .42, .28, .4, '#e8402f'), el(0, .7, -.06, .52, .035, .54, '#c62f22', { k: .03 }), bx(0, .84, .365, .07, .09, .025, .025, '#ffd23e', { k: .01, rot: [-.3, 0, 0] })],
  pilot: () => [el(0, .84, -.03, .42, .13, .39, '#ffffff'), cyl(0, .74, -.02, .36, .06, .02, '#20304f', { k: .01 }), el(0, .69, .3, .27, .03, .16, '#141c30', { k: .01 }), el(0, .77, .355, .06, .07, .03, '#ffc21a', { k: .01 })],
  cap: c => [cut(bx(0, .4, 0, .6, .27, .6, .01, '#fff', { k: .01 })), el(0, .62, -.02, .445, .33, .425, c || '#e8402f'), el(0, .7, .4, .28, .032, .24, c || '#e8402f', { k: .01, nc: 1 }), sp(0, .95, -.02, .04, '#ffffff', { k: .01 })].reverse(),
  farmer: () => [el(0, .76, 0, .66, .04, .62, '#efcf77', { k: .05 }), el(0, .86, 0, .34, .2, .33, '#efcf77'), cyl(0, .8, 0, .35, .035, .02, '#2fa85a', { k: .005 })],
  beret: c => [el(.06, .8, -.03, .42, .13, .4, c || '#d8443c', { rot: [0, 0, -.16] }), cap(.08, .9, -.03, .09, .99, -.03, .025, .02, c || '#d8443c')],
  party: () => [cap(0, .78, 0, 0, 1.2, 0, .24, .03, '#36a9e1'), sp(0, 1.24, 0, .09, '#ffd23e', { k: .01 }), ...[0, 1, 2, 3, 4].map(i => paint(sp(Math.sin(i * 1.3) * .17, .86 + i * .06, Math.cos(i * 1.3) * .17, .05, '#ff5f9e')))],
  helmet: () => [],
  top: () => [el(0, .77, 0, .5, .035, .48, '#2b2b38', { k: .03 }), cyl(0, .98, 0, .3, .22, .04, '#2b2b38'), cyl(0, .84, 0, .31, .045, .02, '#e8402f', { k: .005 })],
  sleep: () => [cap(0, .72, -.05, .1, .98, -.12, .34, .16, '#5aa3e8'), cap(.1, .98, -.12, .5, .86, -.1, .14, .04, '#5aa3e8'), sp(.55, .82, -.08, .09, '#ffffff', { k: .01 }), tor(0, .7, -.02, .385, .085, '#ffffff', { k: .01 })],
};
export const JOBS = {
  pilot: { hat: 'pilot', top: '#20304f', bot: '#20304f', deco: 'tie' }, doctor: { top: '#ffffff', bot: '#7fb7d8', deco: 'coat' }, nurse: { top: '#ffd1dc', bot: '#ffd1dc', deco: 'cross' }, astronaut: { hat: 'helmet', top: '#f4f6fa', bot: '#e2e7ef', shoe: '#d8dee8', deco: 'panel', long: 1 },
  cook: { hat: 'chef', top: '#ffffff', bot: '#4a5568', deco: 'button' }, baker: { hat: 'chef', top: '#ffe2b0', bot: '#b4743c', deco: 'button' }, 'police officer': { hat: 'police', top: '#3f63b8', bot: '#28427c', deco: 'badge' }, 'fire fighter': { hat: 'fire', top: '#f5a623', bot: '#f5a623', deco: 'reflect', long: 1 },
  farmer: { hat: 'farmer', top: '#c94f3d', bot: '#4b74b8', deco: 'overall' }, king: { hat: 'crown', top: '#c62f4c', bot: '#ffffff', deco: 'royal', long: 1 }, queen: { hat: 'crown', top: '#8a4bc4', bot: '#8a4bc4', deco: 'royal', skirt: 2 }, artist: { hat: 'beret', top: '#f4f0e6', bot: '#4b74b8', deco: 'splat' },
  singer: { top: '#ffcf2e', bot: '#e8402f', deco: 'gem' }, scientist: { top: '#ffffff', bot: '#5b6b7b', deco: 'coat' }, 'baseball player': { hat: 'cap', top: '#ffffff', bot: '#ffffff', deco: 'number' }, 'soccer player': { top: '#2f8fe0', bot: '#ffffff', deco: 'number' }, zookeeper: { hat: 'farmer', top: '#8fae5a', bot: '#6b5638', deco: 'button' }, teacher: { top: '#2fa88a', bot: '#4a5568', deco: 'tie' }, comedian: { hat: 'top', top: '#ff8a1f', bot: '#7d4fc4', deco: 'bow' }, vet: { top: '#9fdcc4', bot: '#ffffff', deco: 'cross' },
  pajamas: { hat: 'sleep', top: '#a9d4f7', bot: '#a9d4f7', deco: 'stars', long: 1 },
};
const DECO = {
  star: () => [paint(star5(0, .71, .2, .125, .12, '#ffd23e'))], dots: () => Array.from({ length: 16 }, (_, i) => paint(sp(Math.sin(i * 2.4) * .24, .42 + i * .028, Math.cos(i * 2.4) * .2, .035, '#ffffff'))),
  stripe: () => [paint(cyl(0, .76, 0, .4, .028, .01, '#ffffff')), paint(cyl(0, .64, 0, .4, .028, .01, '#ffffff'))], button: () => [.8, .7, .6].map(y => sp(0, y, .195, .022, '#ffd23e', { k: .003 })), vest: () => [paint(bx(0, .8, .2, .09, .23, .16, .01, '#fff6e0')), tor(0, .885, 0, .15, .05, '#e8402f', { k: .01 }), cap(0, .85, .16, 0, .75, .2, .07, .012, '#e8402f', { k: .01 }), sp(.14, .76, .16, .035, '#ffd23e', { k: .004 })],
  overall: () => [paint(bx(0, .62, .2, .13, .14, .2, .03, '#2fa85a')), paint(bx(.12, .8, 0, .028, .2, .3, .01, '#2fa85a', { m: 1 })), sp(.12, .74, .185, .025, '#ffd23e', { m: 1, k: .003 })], gem: () => [sp(0, .84, .17, .05, '#7fe3ff', { k: .004 }), ...Array.from({ length: 9 }, (_, i) => sp(-.16 + i * .04, .86 - Math.sin(i / 8 * 3.14) * .05, .13 + Math.sin(i / 8 * 3.14) * .05, .02, '#fff', { k: .002 }))],
  jacket: () => [paint(bx(0, .8, .2, .07, .23, .2, .01, '#ffffff')), cap(.1, .92, .1, .05, .7, .2, .035, .02, '#33476e', { m: 1, k: .01 })], belt: () => [cyl(0, .5, 0, .265, .035, .015, '#333', { k: .01 }), bx(0, .5, .262, .065, .05, .025, .015, '#ffd23e', { k: .004 })], heart: () => [paint(sp(.045, .74, .2, .055, '#ff5f9e', { m: 1 })), paint(bx(0, .69, .2, .055, .055, .1, .01, '#ff5f9e', { rot: [0, 0, .78] }))],
  coat: () => [paint(bx(0, .8, .2, .06, .23, .2, .01, '#7fb7d8')), cap(.11, .9, .1, .05, .72, .2, .03, .02, '#e4e8f0', { m: 1, k: .01 }), paint(bx(-.13, .62, .18, .05, .05, .06, .01, '#d5dbe6'))], panel: () => [bx(0, .7, .19, .12, .09, .03, .02, '#36506b', { k: .005 }), sp(-.06, .72, .22, .025, '#e8402f', { k: .003 }), sp(.0, .72, .22, .025, '#ffd23e', { k: .003 }), sp(.06, .72, .22, .025, '#58d06a', { k: .003 })],
  belly: () => [paint(el(0, .62, .22, .17, .2, .16, '#e6d3ff'))], tie: () => [paint(bx(0, .78, .2, .06, .16, .2, .01, '#ffffff')), cap(0, .84, .17, 0, .64, .21, .022, .035, '#e8402f', { k: .004 })], cross: () => [paint(bx(0, .74, .2, .055, .02, .1, .003, '#e8402f')), paint(bx(0, .74, .2, .02, .055, .1, .003, '#e8402f'))], badge: () => [sp(.12, .77, .17, .04, '#ffd23e', { k: .003 }), cyl(0, .5, 0, .262, .03, .01, '#141c30', { k: .008 })],
  reflect: () => [paint(cyl(0, .62, 0, .4, .03, .01, '#f3ffb0')), paint(cyl(0, .5, 0, .4, .02, .01, '#f3ffb0'))], royal: () => [tor(0, .87, 0, .2, .07, '#ffffff', { k: .01 }), paint(bx(0, .6, .2, .035, .3, .2, .01, '#ffd23e')), sp(0, .84, .2, .045, '#36c5e0', { k: .003 })], splat: () => [[-.1, .7, '#e8402f'], [.08, .62, '#2f8fe0'], [.03, .78, '#ffc52e'], [-.06, .61, '#2fa85a']].map(([x, y, c]) => paint(sp(x, y, .2, .05, c))), number: () => [paint(bx(0, .7, .2, .022, .08, .1, .003, '#e8402f')), paint(cyl(0, .5, 0, .4, .02, .01, '#e8402f'))], bow: () => [sp(0, .87, .17, .035, '#e8402f', { k: .003 }), el(.08, .87, .15, .06, .045, .03, '#ffd23e', { m: 1, k: .01 }), ...[.74, .64].map(y => sp(0, y, .2, .024, '#ffffff', { k: .003 }))], stars: () => Array.from({ length: 10 }, (_, i) => paint(sp(Math.sin(i * 2.4) * .24, .45 + i * .045, Math.cos(i * 2.4) * .2, .035, '#fff3a6'))),
};
const cache = {}; const C = (k, f) => cache[k] ||= f();
const bodyGeo = (id, L) => C('b' + id + (L.job || ''), () => sculpt([el(0, .67, 0, .235, .28, .19, L.top), ...(L.skirt ? [cone(L.skirt > 1 ? .19 : .27, L.skirt > 1 ? .37 : .325, .64, .16, .03, L.bot)] : [el(0, .47, 0, .235, .15, .195, L.bot, { k: .03 }), sp(.11, .4, 0, .12, L.bot, { m: 1 })]), ...(DECO[L.deco]?.() || [])], { cell: .02 }));
const headGeo = (id, S, hat) => C('h' + id + !!hat, () => sculpt(S.head ? S.head() : head(S.skin, ...S.hair(S).filter(p => !hat || p.bb[1] < H + .3 || (p.bb[1] < H + .37 && p.bb[2] > .2 && id !== 'ace' && id !== 'pearl'))), { cell: .027 }));
export const hatGeo = (h, c) => C('hat' + h + c, () => sculpt(HATS[h](c), { cell: .03 }));
const handGeo = c => C('hand' + c, () => sculpt([sp(0, 0, 0, .088, c)], { cell: .022 }));
const shoeGeo = c => C('shoe' + c, () => sculpt([el(0, .075, .05, .1, .085, .16, c), cut(bx(0, -.05, 0, .3, .065, .4, .01, '#ffffff', { k: .02 })), sp(0, .1, -.02, .09, c)], { cell: .022 }));
const glassesGeo = c => C('gl' + c, () => sculpt([tor(.17, H + .03, .39, .125, .022, c, { m: 1, k: .01, rot: [Math.PI / 2, 0, 0] }), cap(-.05, H + .05, .4, .05, H + .05, .4, .02, .02, c, { k: .01 }), cap(.29, H + .05, .37, .42, H + .04, .02, .018, .018, c, { m: 1, k: .01 })], { cell: .018 }));

// noodle limbs, rebuilt every frame (cheap: 4 tubes).  Each ring: place along the limb, thickness, colour, round shoulder.
const RR = 12;
class Limbs {
  constructor(L) {
    const long = L.long, sk = [lin(L.hand || L.skin), lin(L.skirt ? '#ffffff' : L.bot)], cs = [lin(L.top), lin(L.skirt ? L.skin : L.bot)], full = long || /coat|jacket|panel|belly|badge|tie|vest/.test(L.deco);
    const fr = [full ? .9 : .46, L.skirt ? .62 : .84]; this.rows = [];
    for (let l = 0; l < 4; l++) {
      const a = l < 2 ? 0 : 1, f = fr[a], A = cs[a], B = sk[a], R = this.rows[l] = [], ring = (t, k, c, o = 0) => R.push([t, k, c, o]);
      ring(0, .02, A, 1); ring(0, .5, A, .87); ring(0, .87, A, .5); const bare = a && L.skirt, n = 8;
      for (let i = 0; i <= n; i++) { const t = i / n; if (t < f - .04) ring(t, L.bot2 && i % 2 ? .82 : 1, A); }
      const k = bare ? 1 : a ? 1.12 : 1.1; ring(f - .035, bare ? 1 : 1.04, A); ring(f, k, A); ring(f, k, bare ? B : A); ring(f + .004, bare ? 1.1 : .8, bare ? B : A); const S = bare ? 1.1 : .8; ring(f + .004, S, B); for (let i = 1; i <= 3; i++) ring(f + (1 - f) * i / 3, S * (L.bot2 && i % 2 ? .82 : 1), B);
    }
    const N = this.rows.reduce((a, r) => a + r.length, 0) * RR, ind = [], col = new Float32Array(N * 3); this.p = new Float32Array(N * 3); this.n = new Float32Array(N * 3); let v = 0; this.st = [];
    for (const R of this.rows) { this.st.push(v); R.forEach(([, , c], i) => { for (let j = 0; j < RR; j++, v++) { col.set(c, v * 3); if (i < R.length - 1) { const b = v + RR, r = v - j + (j + 1) % RR, q = r + RR; ind.push(v, r, b, r, q, b); } } }); }
    const g = this.geo = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.BufferAttribute(this.n, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(ind);
    this.mesh = clayMesh(g); this.mesh.frustumCulled = false; this.mesh.receiveShadow = false;
  }
  tube(l, a, c, b, r0, r1, pole) {
    let v = this.st[l] * 3; const P = this.p, N = this.n;
    for (const [t, k, , o] of this.rows[l]) {
      const u = 1 - t, r = (r0 + (r1 - r0) * t) * k;
      let tx = u * (c[0] - a[0]) + t * (b[0] - c[0]), ty = u * (c[1] - a[1]) + t * (b[1] - c[1]), tz = u * (c[2] - a[2]) + t * (b[2] - c[2]), q = Math.hypot(tx, ty, tz) || 1; tx /= q; ty /= q; tz /= q;
      const e = o * r0, x = u * u * a[0] + 2 * u * t * c[0] + t * t * b[0] - tx * e, y = u * u * a[1] + 2 * u * t * c[1] + t * t * b[1] - ty * e, z = u * u * a[2] + 2 * u * t * c[2] + t * t * b[2] - tz * e;
      let nx = ty * pole[2] - tz * pole[1], ny = tz * pole[0] - tx * pole[2], nz = tx * pole[1] - ty * pole[0]; q = Math.hypot(nx, ny, nz); if (q < .05) { nx = ty; ny = -tx; nz = 0; q = Math.hypot(nx, ny) || 1; if (q < .05) { nx = 1; ny = 0; q = 1; } } nx /= q; ny /= q; nz /= q;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx, w = Math.sqrt(1 - o * o * .98);
      for (let j = 0; j < RR; j++, v += 3) { const A = j / RR * 6.2832, co = Math.cos(A), si = Math.sin(A), X = nx * co + bx * si, Y = ny * co + by * si, Z = nz * co + bz * si; N[v] = X * w - tx * o; N[v + 1] = Y * w - ty * o; N[v + 2] = Z * w - tz * o; P[v] = x + X * r; P[v + 1] = y + Y * r; P[v + 2] = z + Z * r; }
    }
  }
  done() { this.geo.attributes.position.needsUpdate = this.geo.attributes.normal.needsUpdate = true; }
}
const REST = () => ({ y: 0, hip: .42, lx: 0, ly: 0, lz: 0, sq: 1, hx: 0, hy: 0, hz: 0, L: [.39, .48, .06], R: [-.39, .48, .06], fl: [.12, 0, 0], fr: [-.12, 0, 0], roll: 0, pitch: 0, face: 'ok', rate: 13, foot: 26 });
const V = new T.Vector3(), M = new T.Matrix4(), Q = new T.Quaternion(), EU = new T.Euler();
export class Actor {
  constructor(id, job) {
    const S = STARS[id], J = job && JOBS[job], L = this.L = { ...S, ...(J || {}), job: J ? job : '' }; if (J && S.skirt && J.skirt === undefined) L.skirt = 0; if (J) L.hand = S.hand;
    this.id = id; this.star = true; this.he = S.he; this.name = S.en; this.g = new T.Group(); this.tilt = new T.Group(); this.g.add(this.tilt); this.body = new T.Group(); this.head = new T.Group(); this.k = L.big || 1;
    this.torso = clayMesh(bodyGeo(id, L)); this.torso.position.y = -.42; this.body.add(this.torso); this.tilt.add(this.body);
    const hat = J ? J.hat : S.hat; this.skull = clayMesh(headGeo(id, S, hat && hat !== 'helmet')); this.head.add(this.skull); this.face = faceMesh(S.lash, ...(S.bot2 ? [9, 9, .345] : id === 'momo' ? [.46, .43, .425] : [.42, .385, .39])); this.head.add(this.face); if (S.glasses && !(J && J.hat === 'helmet')) this.head.add(clayMesh(glassesGeo(S.glasses)));
    this.hatSlot = new T.Group(); this.head.add(this.hatSlot); if (hat) this.wear(hat);
    this.body.add(this.head); this.limbs = new Limbs(L); this.tilt.add(this.limbs.mesh);
    const hc = L.hand || (J && J.hat === 'helmet' ? '#ffb02e' : L.skin); this.hands = {}; this.feet = {};
    for (const s of ['L', 'R']) { const h = this.hands[s] = new T.Group(); h.add(clayMesh(handGeo(hc))); this.tilt.add(h); const f = this.feet[s] = clayMesh(shoeGeo(L.shoe)); this.tilt.add(f); }
    this.p = REST(); this.c = REST(); this.act = null; this.t = Math.random() * 9; this.x = 0; this.z = 0; this.ry = 0; this.look = null; this.mood = 'ok'; this.g.scale.setScalar(this.k); this.items = {}; this.snap = true; this.h = 1.7 * this.k; this.stink = 0; this.update(0);
  }
  wear(hat, col) { this.hatSlot.clear(); if (hat === 'helmet') { const m = new T.Mesh(new T.SphereGeometry(.6, 24, 18), new T.MeshPhongMaterial({ color: 0xe8f8ff, emissive: 0x335566, transparent: true, opacity: .2, shininess: 120, specular: 0xffffff, depthWrite: false })); m.position.y = H + .02; m.renderOrder = 4; this.hatSlot.add(m); const r = clayMesh(C('hring', () => sculpt([tor(0, .02, 0, .34, .07, '#d8dee8')], { cell: .035 }))); this.hatSlot.add(r); } else if (hat && HATS[hat]) this.hatSlot.add(clayMesh(hatGeo(hat, col))); else if (hat) this.hatSlot.add(hat); }
  // give the star something to hold. where: R, L, both, head
  hold(obj, where = 'R', off = [0, 0, 0]) { this.drop(where); if (!obj) return; obj.position.set(...off); (where === 'head' ? this.hatSlot : where === 'both' ? this.two ||= this.tilt.add(this.twoG = new T.Group()) && this.twoG : this.hands[where]).add(obj); this.items[where] = obj; return obj; }
  drop(where) { for (const w of where ? [where] : Object.keys(this.items)) { const o = this.items[w]; if (o) o.removeFromParent(); delete this.items[w]; } }
  at(x, z, ry = this.ry) { this.x = x; this.z = z; this.ry = ry; this.snap = true; return this; }
  headPos(v = new T.Vector3()) { return v.set(this.x, (this.c.y + this.c.hip + .48 + H) * this.k, this.z); }
  mouthPos() { this.g.updateWorldMatrix(true, true); return new T.Vector3(0, H - .12, .42).applyMatrix4(this.head.matrixWorld); }
  update(dt) {
    this.t += dt; const p = this.p, c = this.c, t = this.t, r = REST(); for (const k in r) p[k] = r[k]; p.face = this.mood;
    p.sq = 1 + Math.sin(t * 2.4) * .012; p.hz = Math.sin(t * 1.1) * .025; p.L[1] += Math.sin(t * 2.4) * .008; p.R[1] += Math.sin(t * 2.4) * .008; if ((t * .29) % 1 < .035 && /ok|happy|talk/.test(p.face)) p.face = 'blink';
    if (this.look) { const dx = this.look.x - this.x, dz = this.look.z - this.z, a = Math.atan2(dx, dz) - this.ry, w = Math.atan2(Math.sin(a), Math.cos(a)), d = Math.hypot(dx, dz); p.hy = Math.max(-.9, Math.min(.9, w)); p.ly = p.hy * .25; p.hx = -Math.max(-.6, Math.min(.7, Math.atan2((this.look.y ?? 1.2) - 1.25 * this.k, Math.max(d, .4)))) * .8; }
    if (this.act) this.act(p, t, this);
    const e = this.snap ? 1 : 1 - Math.exp(-p.rate * dt), f = this.snap ? 1 : 1 - Math.exp(-p.foot * dt); this.snap = false;
    for (const k of ['y', 'hip', 'lx', 'ly', 'lz', 'sq', 'hx', 'hy', 'hz', 'roll', 'pitch']) c[k] += (p[k] - c[k]) * (k === 'y' ? f : e); for (const k of ['L', 'R']) for (let i = 0; i < 3; i++) c[k][i] += (p[k][i] - c[k][i]) * e; for (const k of ['fl', 'fr']) for (let i = 0; i < 3; i++) c[k][i] += (p[k][i] - c[k][i]) * f;
    this.g.position.set(this.x, 0, this.z); this.g.rotation.set(0, this.ry, 0); this.tilt.position.y = c.y; this.tilt.rotation.set(c.pitch, 0, c.roll);
    this.body.position.set(0, c.hip, 0); this.body.rotation.set(c.lx, c.ly, c.lz); const w = 1 / Math.sqrt(c.sq) * (this.fat || 1); this.torso.scale.set(w, c.sq, w); this.torso.position.y = -.42 * c.sq; this.head.position.set(0, .47 * c.sq, 0); this.head.rotation.set(c.hx - c.lx * .6, c.hy - c.ly, c.hz - c.lz * .5); this.face.set(p.face);
    EU.set(c.lx, c.ly, c.lz); Q.setFromEuler(EU);
    const limb = (l, s, a, b, len, r0, r1, pole) => { V.set(...a); V.y *= c.sq; V.applyQuaternion(Q); const A = [V.x, V.y + c.hip, V.z], d = Math.hypot(b[0] - A[0], b[1] - A[1], b[2] - A[2]), hgt = d < len ? Math.sqrt(len * len - d * d) * .5 : 0; const m = [(A[0] + b[0]) / 2, (A[1] + b[1]) / 2, (A[2] + b[2]) / 2], pl = Math.hypot(...pole); this.limbs.tube(l, A, [m[0] + pole[0] / pl * hgt * 1.5, m[1] + pole[1] / pl * hgt * 1.5, m[2] + pole[2] / pl * hgt * 1.5], b, r0, r1, [pole[2], pole[0], -pole[1] + .3]); };
    limb(0, 1, [.17, .39, 0], c.L, .47, .088, .062, [.7, -.5, -.35]); limb(1, -1, [-.17, .39, 0], c.R, .47, .088, .062, [-.7, -.5, -.35]);
    const FL = [c.fl[0], c.fl[1] + .1, c.fl[2]], FR = [c.fr[0], c.fr[1] + .1, c.fr[2]]; limb(2, 1, [.11, .02, 0], FL, .4, .1, .072, [.15, 0, 1]); limb(3, -1, [-.11, .02, 0], FR, .4, .1, .072, [-.15, 0, 1]); this.limbs.done();
    this.hands.L.position.set(...c.L); this.hands.R.position.set(...c.R); this.feet.L.position.set(...c.fl); this.feet.R.position.set(...c.fr); if (this.twoG) { this.twoG.position.set((c.L[0] + c.R[0]) / 2, (c.L[1] + c.R[1]) / 2, (c.L[2] + c.R[2]) / 2); }
  }
}
