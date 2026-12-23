// The rest of the textbook: quiz films, birthdays, treasure hunts, "This is me", commercials and memories.
// (only english.js may import this file: the helpers below come from there and are used later, when a sentence is made)
import { NOUNS, HOMES, CAN, GOOD } from './words.js'; import { STARS } from './stars.js';
import { np, npJa, plural, vowel } from './english.js';
import { DAYS, WKDAY, MONTHS, DATES, DIM, HUE, SUBJ, PRICE, EVENT, PARTY, BLOCKS, TURN, BE, BODY, SHAPE, FROM, SEASON, ECO, CLUB, MYDAY, YN, YN2, RCAN, CMIS, FAV, CATS, LAND, LANDJA, mapOf, landsOf } from './more.js';
const N = (...pick) => ({ pick }), L1 = 'Let\'s Try! 1 Unit ', L2 = 'Let\'s Try! 2 Unit ', H5 = 'New Horizon 5 Unit ', H6 = 'New Horizon 6 Unit ';
const LANDS = Object.fromEntries(LAND.map(k => [k, { en: k, ja: LANDJA[k] }])), HM = Object.fromEntries(Object.entries(HOMES).map(([k, v]) => [k, { en: k, get ja() { return NOUNS[v].ja; } }]));
export const lands = LANDS, homesW = HM;
export const PATS2 = {
  // ---- Who Am I? ----
  rbe: { film: 'riddle', u: L1 + 9, ic: 'nare', en: l => `I'm ${l.w}.`, ja: l => `わたしは ${BE[l.w].ja}です。`, show: "I'm ~.", sj: 'どんな すがた？', slots: [['w', BE]] },
  rhave: { film: 'riddle', u: L1 + 9, ic: 'nare', en: l => `I have ${l.w}.`, ja: l => `わたしは ${BODY[l.w].ja}が あります。`, show: 'I have ~.', sj: 'からだの ヒント', slots: [['w', BODY]] },
  rcan: { film: 'riddle', u: H5 + 3, ic: 'ncan', en: l => `I can ${l.w}.`, ja: l => `わたしは ${RCAN[l.w].ja}ことが できます。`, show: 'I can ~.', sj: 'できること', slots: [['w', RCAN]] },
  rlike: { film: 'riddle', u: L1 + 4, ic: 'neat', en: l => `I like ${plural(l.o)}.`, ja: l => `わたしは ${NOUNS[l.o].ja}が すきです。`, show: 'I like ~.', sj: 'すきな たべもの', slots: [['o', N('eatfood')]] },
  rlive: { film: 'riddle', u: H6 + 6, g: 5, ic: 'live', en: l => `I live in ${l.w}.`, ja: l => `わたしは ${HM[l.w].ja}に すんでいます。`, show: 'I live in ~.', sj: 'すんでいる ところ', slots: [['w', HM]] },
  rno: { film: 'riddle', u: L1 + 9, ic: 'cant', en: l => `Are you ${np(l.o)}? No, I'm not.`, ja: l => `あなたは ${NOUNS[l.o].ja}ですか？ いいえ、ちがいます。`, show: 'Are you ~? No.', sj: 'ちがう こたえ', slots: [['o', N('animal'), 0, 0, (v, l, f) => v !== f?.hide]] },
  rwho: { film: 'riddle', u: L1 + 9, ic: 'whats', end: 1, en: (l, f) => `Who are you? I'm ${np(f.hide)}!`, ja: (l, f) => `あなたは だれ？ わたしは ${NOUNS[f.hide].ja}です！`, show: "Who are you? I'm ~!", sj: 'せいかいは…', slots: [] },
  // ---- Birthday Party ----
  phappy: { film: 'party', u: H5 + 2, ic: 'like', en: (l, f) => `Happy birthday, ${STARS[f.star].en}!`, ja: (l, f) => `おたんじょうび おめでとう、${STARS[f.star].ja}！`, show: 'Happy birthday!', sj: 'おめでとう！', slots: [] },
  pday: { film: 'party', u: L2 + 3, ic: 'time', en: l => `It's ${l.w}.`, ja: l => `${WKDAY[l.w].ja}です。`, show: "It's Monday.", sj: 'なんようび？', slots: [['w', WKDAY]] },
  plday: { film: 'party', u: L2 + 3, ic: 'love', en: l => `I like ${l.w}.`, ja: l => `わたしは ${DAYS[l.w].ja}が すきです。`, show: 'I like Mondays.', sj: 'すきな ようび', slots: [['w', DAYS]] },
  phue: { film: 'party', u: L1 + 4, ic: 'love', en: l => `I like ${l.w}.`, ja: l => `わたしは ${HUE[l.w].ja}が すきです。`, show: 'I like blue.', sj: 'すきな いろ', slots: [['w', HUE]] },
  pfor: { film: 'party', u: L1 + 7, ic: 'have', en: l => `This is for you. It's ${np(l.o, l)}!`, ja: l => `これは あなたに。${npJa(l.o, l)}だよ！`, show: "This is for you. It's ~!", sj: 'プレゼント', slots: [['o', N('thing', 'food', 'animal')], ['adj', 1, 1]] },
  pplease: { film: 'party', u: L1 + 7, ic: 'order', en: l => `${vowel(l.q || l.w) ? 'An' : 'A'} ${l.q ? l.q + ' ' : ''}${l.w}, please.`, ja: l => `${l.q ? HUE[l.q].ja + 'の ' : ''}${SHAPE[l.w].ja}を ください。`, show: 'A ~, please.', sj: 'クッキーを ください', slots: [['w', SHAPE], ['q', HUE, 1]] },
  plets: { film: 'party', u: L2 + 2, ic: 'play', en: l => `Let's ${l.w}.`, ja: l => `${PARTY[l.w].ja}。`, show: "Let's ~.", sj: 'みんなで しよう！', slots: [['w', PARTY]] },
  pbday: { film: 'party', also: ['me'], u: H5 + 2, g: 5, ic: 'time', en: l => `My birthday is ${l.q} ${l.w}.`, ja: l => `わたしの たんじょうびは ${MONTHS[l.q].ja}${DATES[l.w].ja}です。`, show: 'My birthday is ~.', sj: 'たんじょうび', slots: [['q', MONTHS], ['w', DATES, 0, 0, (v, l) => DATES[v].n <= (DIM[l.q] || 31)]] },
  pwant: { film: 'party', u: H5 + 2, g: 5, ic: 'want', en: l => `I want ${np(l.o, l)} for my birthday.`, ja: l => `たんじょうびに ${npJa(l.o, l)}が ほしいです。`, show: 'I want ~ for my birthday.', sj: 'ほしいもの', slots: [['o', N('thing', 'animal', 'food')], ['adj', 1, 1]] },
  // ---- Treasure Hunt ----
  go: { film: 'treasure', u: L2 + 8, ic: 'went', en: l => `Go straight${l.w ? ` for ${l.w}` : ''}.`, ja: l => `${l.w ? BLOCKS[l.w].ja + ' ' : ''}まっすぐ すすんで。`, show: 'Go straight.', sj: 'まっすぐ すすむ', slots: [['w', BLOCKS, 1]] },
  turn: { film: 'treasure', u: L2 + 8, ic: 'went', en: l => `Turn ${l.w}.`, ja: l => `${TURN[l.w].ja}に まがって。`, show: 'Turn ~.', sj: 'まがる', slots: [['w', TURN]] },
  here: { film: 'treasure', u: L2 + 8, ic: 'this', en: l => `This is the ${l.w}.`, ja: l => `ここは ${LANDJA[l.w]}です。`, show: 'This is the ~.', sj: 'ここは どこ？', slots: [['w', LANDS, 0, 0, (v, l, f) => !f || landsOf(mapOf(f)).includes(v)]] },
  hby: { film: 'treasure', u: H5 + 5, ic: 'loc', end: 1, en: l => `Where is the treasure? It's by the ${l.w}!`, ja: l => `たからものは どこ？ ${LANDJA[l.w]}の ちかくです！`, show: "It's by the ~!", sj: 'たからを ほる！', slots: [['w', LANDS, 0, 0, (v, l, f) => !f || landsOf(mapOf(f)).includes(v)]] },
  // ---- This Is Me ----
  mhi: { film: 'me', u: H6 + 1, ic: 'wave', en: (l, f) => `Hi! I'm ${STARS[f.star].en}. Nice to meet you.`, ja: (l, f) => `やあ！ わたしは ${STARS[f.star].ja}です。はじめまして。`, show: "Hi! I'm ~.", sj: 'あいさつ', slots: [] },
  mfrom: { film: 'me', u: H6 + 1, ic: 'live', en: l => `I'm from ${l.w}.`, ja: l => `わたしは ${FROM[l.w].ja}しゅっしんです。`, show: "I'm from ~.", sj: 'どこから きた？', slots: [['w', FROM]] },
  msubj: { film: 'me', u: H5 + 1, ic: 'love', en: l => `I like ${l.w}.`, ja: l => `わたしは ${SUBJ[l.w].ja}が すきです。`, show: 'I like math.', sj: 'すきな きょうか', slots: [['w', SUBJ]] },
  mdo: { film: 'me', u: H6 + 1, ic: 'love', en: l => `I like ${NOUNS[l.o].en}.`, ja: l => `わたしは ${NOUNS[l.o].ja}が すきです。`, show: 'I like fishing.', sj: 'すきな こと', slots: [['o', N('act')]] },
  mfav: { film: 'me', u: H6 + 1, ic: 'star', en: l => `My favorite ${l.q} is ${l.w}.`, ja: l => `わたしの いちばん すきな ${CATS[l.q].ja}は ${FAV[l.w].ja}です。`, show: 'My favorite ~ is ~.', sj: 'いちばん すきなもの', slots: [['q', CATS], ['w', FAV, 0, 0, (v, l) => FAV[v].cat === l.q]] },
  mgood: { film: 'me', u: H6 + 1, ic: 'sing', en: l => `I'm good at ${l.w}.`, ja: l => `わたしは ${GOOD[l.w].ja}が とくいです。`, show: "I'm good at ~.", sj: 'とくいなこと', slots: [['w', GOOD]] },
  mcan: { film: 'me', u: H5 + 3, ic: 'fly', en: l => `I can ${l.w}.`, ja: l => `わたしは ${CAN[l.w].ja}ことが できます。`, show: 'I can ~.', sj: 'できること', slots: [['w', CAN]] },
  mcant: { film: 'me', u: H5 + 3, ic: 'cant', en: l => `I can't ${l.w}.`, ja: l => `わたしは ${CAN[l.w].ja}ことが できません。`, show: "I can't ~.", sj: 'できないこと', slots: [['w', CAN]] },
  // ---- TV Commercial ----
  clike: { film: 'cm', u: H5 + 6, ic: 'order', en: l => `What would you like? I'd like ${np(l.o, l)}, please.`, ja: l => `なにが いいですか？ ${npJa(l.o, l)}を おねがいします。`, show: "I'd like ~, please.", sj: 'ちゅうもん', slots: [['o', N('food', 'thing')], ['adj', 1, 1]] },
  cfrom: { film: 'cm', u: H6 + 5, ic: 'live', en: l => `This ${NOUNS[l.o].en} is from ${l.w}.`, ja: l => `この ${NOUNS[l.o].ja}は ${FROM[l.w].ja}から きました。`, show: 'This ~ is from ~.', sj: 'どこから きた？', slots: [['o', N('onefood', 'onething')], ['w', FROM]] },
  cprice: { film: 'cm', u: H5 + 6, ic: 'count', en: l => `How much is it? It's ${l.w} yen.`, ja: l => `いくらですか？ ${PRICE[l.w].ja}えんです。`, show: "How much is it? It's ~ yen.", sj: 'いくら？', slots: [['w', PRICE]] },
  cis: { film: 'cm', u: H5 + 7, ic: 'star', en: l => `It's ${l.w}.`, ja: l => `${CMIS[l.w].ja}です。`, show: "It's ~.", sj: 'どんな もの？', slots: [['w', CMIS]] },
  ccan: { film: 'cm', u: H5 + 7, ic: 'fly', en: l => `You can ${l.w}.`, ja: l => `${CAN[l.w].ja}ことが できます。`, show: 'You can ~.', sj: 'すごい パワー！', slots: [['w', CAN]] },
  chave: { film: 'cm', u: L2 + 5, ic: 'have', en: l => `Do you have ${np(l.o)}? ${YN2[l.q].en}`, ja: l => `${NOUNS[l.o].ja}を もっていますか？ ${YN2[l.q].ja}`, show: 'Do you have ~?', sj: 'もっている？', slots: [['o', N('thing')], ['q', YN2]] },
  chere: { film: 'cm', u: L1 + 7, ic: 'have', en: () => 'Here you are. Thank you!', ja: () => 'はい、どうぞ。ありがとう！', show: 'Here you are.', sj: 'はい、どうぞ', slots: [] },
  // ---- My Best Memory ----
  mbest: { film: 'mem', u: H6 + 7, ic: 'was', en: l => `My best memory is ${l.w}.`, ja: l => `わたしの いちばんの おもいでは ${EVENT[l.w].ja}です。`, show: 'My best memory is ~.', sj: 'いちばんの おもいで', slots: [['w', EVENT]] },
  mjoin: { film: 'mem', u: H6 + 8, ic: 'dream', en: l => `I want to join ${l.w}.`, ja: l => `わたしは ${CLUB[l.w].ja}に はいりたいです。`, show: 'I want to join ~.', sj: 'ちゅうがっこうで', slots: [['w', CLUB]] },
  // ---- more for the first films ----
  doyou: { film: 'test', also: ['cm'], u: L1 + 4, ic: 'love', en: l => `Do you like ${plural(l.o)}? ${YN[l.q].en}`, ja: l => `${NOUNS[l.o].ja}は すきですか？ ${YN[l.q].ja}`, show: 'Do you like ~?', sj: 'すき？ きらい？', slots: [['o', N('food', 'animal', 'sport')], ['q', YN]] },
  myday: { film: 'day', u: L2 + 9, ic: 'day', en: l => `I ${l.w}.`, ja: l => `わたしは ${MYDAY[l.w].ja}。`, show: 'I ~.', sj: '1にちの こと', slots: [['w', MYDAY]] },
  season: { film: 'travel', u: H5 + 7, ic: 'surf', en: l => `In ${l.q}, you can enjoy ${NOUNS[l.o].en}.`, ja: l => `${SEASON[l.q].ja}には ${NOUNS[l.o].ja}を たのしむことが できます。`, show: 'In summer, you can enjoy ~.', sj: 'きせつの おすすめ', slots: [['q', SEASON], ['o', N('act')]] },
  wecan: { film: 'nature', u: H6 + 6, ic: 'save', en: l => `We can ${l.w}.`, ja: l => `わたしたちは ${ECO[l.w].ja}ことが できます。`, show: 'We can ~.', sj: 'わたしたちに できること', slots: [['w', ECO]] },
};
export const ALSO = { went: ['mem'], saw: ['mem'], ate: ['mem'], played: ['mem'], enjoyed: ['mem'], was: ['mem'], dream: ['mem'] };
// ---- reading a typed sentence -------------------------------------------------------------------------------
const norm = s => s.toLowerCase().replace(/u\.? ?k\.?/g, 'uk').replace(/[.!?,]/g, ' ').replace(/\s+/g, ' ').trim();
const look = (d, x) => Object.keys(d).find(k => norm(k) === x);
export const NEWWORDS = () => [WKDAY, DAYS, MONTHS, DATES, HUE, SUBJ, PRICE, EVENT, PARTY, BLOCKS, TURN, BE, BODY, SHAPE, FROM, SEASON, ECO, CLUB, MYDAY, RCAN, CMIS, FAV, CATS, LANDS, HM].flatMap(d => Object.keys(d)).concat("happy birthday go straight for turn where treasure hi nice meet from favorite how much yen would here thank you yes no do does best memory join who are i'm not my team club the").flatMap(s => norm(s).split(' '));
export function PARSE2({ film, nn, byEn }) {
  const star = STARS[film.star].en.toLowerCase(), one = (p, k, d, x) => { const v = look(d, x); return v && { p, [k]: v }; }, n1 = (x, ok) => (byEn[x] || []).find(ok);
  return {
    rno: [/^are you (.+?)(?: no i'm not)?$/, m => nn('rno', m[1])], rwho: [/^(?:who are you )?i'm ((?:a|an) .+)$/, m => { const r = nn('rno', m[1]); return r.tip ? r : r.o === film.hide ? { p: 'rwho' } : { tip: 'truth' }; }], rbe: [/^i'm (\w+)$/, m => one('rbe', 'w', BE, m[1])], rlike: [/^i like (.+)$/, m => nn('rlike', m[1], { plOnly: 1 })], rhave: [/^i have (.+)$/, m => one('rhave', 'w', BODY, m[1])], rcan: [/^i can (.+)$/, m => one('rcan', 'w', RCAN, m[1])], rlive: [/^i live in (.+)$/, m => one('rlive', 'w', HM, m[1])],
    phappy: [/^happy birthday(?: (\w+))?$/, m => !m[1] || m[1] === star ? { p: 'phappy' } : null], pday: [/^it's (.+)$/, m => one('pday', 'w', WKDAY, m[1])], plday: [/^i like (.+days?)$/, m => one('plday', 'w', DAYS, m[1]) || (look(WKDAY, m[1]) ? { tip: 'pl' } : null)], phue: [/^i like (\w+)$/, m => one('phue', 'w', HUE, m[1])], pfor: [/^this is for you it's (.+)$/, m => nn('pfor', m[1])], pplease: [/^(a|an) (?:(\w+) )?(\w+) please$/, m => { const w = look(SHAPE, m[3]), q = m[2] && look(HUE, m[2]); if (!w || (m[2] && !q)) return null; if (vowel(q || w) !== (m[1] === 'an')) return { tip: vowel(q || w) ? 'an' : 'a2' }; return { p: 'pplease', w, ...(q ? { q } : {}) }; }], plets: [/^let's (.+)$/, m => one('plets', 'w', PARTY, m[1])], pbday: [/^my birthday is (\w+) (.+)$/, m => { const q = look(MONTHS, m[1]), w = look(DATES, norm(m[2].replace(/^the /, ''))); return q && w && DATES[w].n <= (DIM[q] || 31) ? { p: 'pbday', q, w } : null; }], pwant: [/^i want (.+) for my birthday$/, m => nn('pwant', m[1])],
    go: [/^go straight(?: for (.+))?$/, m => m[1] ? one('go', 'w', BLOCKS, m[1]) : { p: 'go' }], turn: [/^turn (\w+)$/, m => one('turn', 'w', TURN, m[1])], here: [/^this is the (.+)$/, m => one('here', 'w', LANDS, m[1])], hby: [/^(?:where is the treasure )?it's by the (.+)$/, m => one('hby', 'w', LANDS, m[1])],
    mhi: [/^(?:hi|hello) i'm (\w+)(?: nice to meet you)?$/, m => m[1] === star ? { p: 'mhi' } : null], mfrom: [/^i'm from (.+)$/, m => one('mfrom', 'w', FROM, m[1])], mgood: [/^i'm good at (.+)$/, m => one('mgood', 'w', GOOD, m[1])], msubj: [/^i like (.+)$/, m => one('msubj', 'w', SUBJ, m[1])], mdo: [/^i like (.+)$/, m => { const n = n1(m[1], n => n.cls === 'act'); return n && { p: 'mdo', o: n.key }; }], mfav: [/^my favorite (\w+) is (.+)$/, m => { const w = look(FAV, m[2]), q = look(CATS, m[1]); return q && w && FAV[w].cat === q ? { p: 'mfav', q, w } : null; }], mcan: [/^i can (.+)$/, m => one('mcan', 'w', CAN, m[1])], mcant: [/^i can't (.+)$/, m => one('mcant', 'w', CAN, m[1])],
    clike: [/^(?:what would you like )?i'd like (.+?)(?: please)?$/, m => nn('clike', m[1])], cfrom: [/^this (.+) is from (.+)$/, m => { const n = n1(m[1], n => /food|thing/.test(n.cls)), w = look(FROM, m[2]); return n && !n.p && !n.the && w ? { p: 'cfrom', o: n.key, w } : null; }], cprice: [/^(?:how much is it )?it's (.+) yen$/, m => one('cprice', 'w', PRICE, m[1])], cis: [/^it's (\w+)$/, m => one('cis', 'w', CMIS, m[1])], ccan: [/^you can (.+)$/, m => one('ccan', 'w', CAN, m[1])], chave: [/^do you have (.+?) (yes i do|no i don't)$/, m => { const r = nn('chave', m[1]); return r.tip ? r : { ...r, q: m[2][0] === 'y' ? 'yes' : 'no' }; }], chere: [/^here you are(?: thank you)?$/, () => ({ p: 'chere' })],
    doyou: [/^do you like (.+?) (yes i do|no i don't)$/, m => { const r = nn('doyou', m[1], { plOnly: 1 }); return r.tip ? r : { ...r, q: m[2][0] === 'y' ? 'yes' : 'no' }; }], mbest: [/^my best memory is (.+)$/, m => one('mbest', 'w', EVENT, m[1])], mjoin: [/^i want to join (.+)$/, m => one('mjoin', 'w', CLUB, m[1])], myday: [/^i ((?!always|usually|sometimes|never).+)$/, m => one('myday', 'w', MYDAY, m[1])], season: [/^in (\w+) you can enjoy (.+)$/, m => { const q = look(SEASON, m[1]), n = n1(m[2], n => n.cls === 'act'); return q && n && { p: 'season', q, o: n.key }; }], wecan: [/^we can (.+)$/, m => one('wecan', 'w', ECO, m[1])],
  };
}
