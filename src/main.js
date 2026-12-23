import { load, S, T, dec, rnd } from './save.js'; import { init, G, frame } from './game.js'; import { titlePage, guest, hub, make, teacherPage, randomFilm, lost, choose, records, shop, theater, setup } from './hub.js'; import { $, root } from './ui.js'; import { setSound, setMusic, unlock } from './audio.js'; import * as show from './show.js'; import { writeScreen } from './write.js';
async function boot() {
  load(); T.teacher = /[?&]teacher/.test(location.search); if (T.teacher && !S.grade) S.grade = 6; setSound(S.sound); setMusic(S.music); addEventListener('pointerdown', unlock, { passive: true }); addEventListener('keydown', unlock);
  try { await Promise.race([Promise.all(['24px "Bowlby One"', '24px "Baloo 2"', '24px "Pook"'].map(f => document.fonts.load(f, 'Aa!')).concat(document.fonts.load('24px "M PLUS Rounded 1c"', 'あア'))), new Promise(r => setTimeout(r, 5000))]); } catch { }
  try { init(); } catch (e) { console.error(e); $('#boot p').textContent = 'この パソコンでは 3Dが うごかないみたい。せんせいに きいてみてね。'; return; }
  await new Promise(r => setTimeout(r, 30)); const f = location.hash.startsWith('#f=') && dec(location.hash); if (f) guest(f); else titlePage(); requestAnimationFrame(() => requestAnimationFrame(() => { $('#boot').classList.add('out'); setTimeout(() => $('#boot').remove(), 500); }));
  addEventListener('hashchange', () => { const f = dec(location.hash); if (f) guest(f); });
}
document.addEventListener('contextmenu', e => { if (!/INPUT|TEXTAREA/.test(e.target.tagName)) e.preventDefault(); });
window.__a = { G, S: () => S, T, hub, make, randomFilm, lost, choose, records, shop, theater, show, setup, teacherPage, writeScreen, frame }; boot();
