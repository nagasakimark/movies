// What each film should do: the client's wish, language goals, the star they are looking for, and the movie news.
import { NOUNS, CAN, GOOD } from './words.js'; import { STARS } from './stars.js'; import { PAT, FILMS, patsOf, group, plural, placeEn, np, pron, npJa } from './english.js'; import { kana } from './kana.js'; import { tags } from './tags.js';
const has = (f, fn) => f.lines.some(fn), cls = c => f => has(f, l => NOUNS[l.o]?.cls === c || NOUNS[l.x]?.cls === c), patT = p => { const a = p.split('|'); return f => has(f, l => a.includes(l.p)); };
// id → [English, Japanese, test].  ids are short strings, so a half-finished film can be saved with its wish
const X = {
  morning: ['I want to see the morning.', 'あさの ようすが 見たい', f => has(f, l => /get up|wake up|breakfast|teeth|face|hair/.test(l.w))], night: ['I want to see the night.', 'よるの ようすが 見たい', f => has(f, l => /bed|bath|dinner|TV/.test(l.w))], when: ['What time?', 'じかんが わかる えいが', f => has(f, l => l.n)], never: ['What do you never do?', 'never が 出る えいが', f => has(f, l => l.q === 'never')], help: ['Do you help at home?', 'おてつだいの えいが', f => has(f, l => /garbage|dishes|room|dog|futon/.test(l.w))],
  horror: ['I like scary movies.', 'こわい えいが', f => tags(f).includes('horror')], comedy: ['I like funny movies.', 'おもしろい えいが', f => tags(f).includes('comedy')], scifi: ['I like space.', 'うちゅうの えいが', f => tags(f).includes('scifi')], bigger: ['I want to see something big!', 'big が 出る えいが', f => has(f, l => l.adj === 'big' || l.w === 'big')],
  found: ['Where is the treasure?', 'たからものを 見つけて！', f => has(f, l => l.p === 'hby')], place2: ['Where are you?', 'ばしょが わかる えいが', f => has(f, l => l.p === 'here')], left: ['Turn left!', 'left が 出る えいが', f => has(f, l => l.w === 'left')], right: ['Turn right!', 'right が 出る えいが', f => has(f, l => l.w === 'right')],
  hints3: ['Hint, please!', 'ヒントが 3つ いじょう', f => f.lines.filter(l => /^r(be|have|can|like|live)$/.test(l.p)).length >= 3], yes: ['Yes, I do!', 'Yes, I do. が 出る えいが', f => has(f, l => l.q === 'yes')],
};
const R = {
  test: ['c:food|I want to see food.|たべものが 出る えいが', 'c:animal|I want to see animals.|どうぶつが 出る えいが', 'p:count|How many?|かずが 出てくる えいが', "p:lets|Let's play!|みんなで あそぶ えいが", "p:dont|What don't you like?|きらいな ものを 教えて", "p:wx|How's the weather?|てんきが 出てくる えいが", "p:whats|What's this?|「これ、なに？」の えいが", 'p:feel|How are you?|きもちが わかる えいが', 'p:doyou|Do you like pizza?|すきか どうか きいてみよう', 'p:want|What do you want?|ほしい ものが わかる えいが'],
  riddle: ['x:hints3', 'p:rhave|Do you have long ears?|からだの ヒントが 聞きたい', 'p:rlike|What do you like?|すきな たべものが 知りたい', 'p:rcan|Can you swim?|できることが 知りたい', 'p:rno|Are you a tiger?|ちがう こたえも 入れて！'],
  party: ['p:phue|What color do you like?|すきな いろが 知りたい', 'p:pfor|I like presents.|プレゼントが 出る えいが', 'p:pday|What day is it?|なんようびか 教えて', 'p:plday|What day do you like?|すきな ようびが 知りたい', "p:plets|Let's have a party!|みんなで あそぶ えいが", 'p:pplease|I like cookies.|クッキーを たのんで！', 'p:pbday|When is your birthday?|たんじょうびが 知りたい', 'p:pwant|What do you want for your birthday?|ほしい ものが 知りたい'],
  treasure: ['x:found', 'x:left', 'x:right', 'x:place2'],
  star: ['p:can|What can you do?|できることを 見たい', "p:cant|What can't you do?|できないことも 見たい", 'p:job|Who is this?|しごとが わかる えいが', 'p:loc|Where is the star?|かくれんぼみたいな えいが', 'p:good|What are you good at?|とくいなことを 見たい', 'p:hero|I like heroes.|ヒーローの えいが'],
  cm: ['p:cprice|How much is it?|いくらか 教えて', 'p:cfrom|Where is it from?|どこから きたのか 知りたい', 'p:clike|What would you like?|ちゅうもんの シーンが 見たい', 'p:ccan|What can you do?|すごい パワーが 見たい', 'p:chave|Do you have a bag?|もっているか きいてみよう', 'x:yes'],
  travel: ['p:youeat|What can I eat?|おいしい ものが 見たい', 'p:yousee|What can I see?|きれいな ものが 見たい', 'p:youdo,youride|What can I do?|たのしいことが したい', 'p:order|I am hungry.|レストランが 見たい', 'p:season|I like summer. I like winter.|きせつが わかる えいが'],
  me: ['p:mfrom|Where are you from?|しゅっしんが 知りたい', 'p:mfav|What is your favorite food?|いちばん すきなものが 知りたい', 'p:msubj|What subject do you like?|すきな きょうかが 知りたい', 'p:mgood|What are you good at?|とくいなことが 知りたい', 'p:mcan,mcant|Can you ski?|できること・できないこと', 'p:pbday|When is your birthday?|たんじょうびが 知りたい'],
  day: ['x:morning', 'x:night', 'x:when', 'x:never', 'x:help'], nature: ['p:live|Where do they live?|すんでいる ところが わかる えいが', 'p:neat|What do they eat?|たべものが わかる えいが', 'p:ncan|What can they do?|できることが わかる えいが', "p:save,problem|Let's save the animals!|どうぶつを まもる えいが", 'p:wecan|What can we do?|わたしたちに できること'],
  mem: ['p:mbest|What is your best memory?|いちばんの おもいでが 知りたい', 'p:was|How was it?|かんそうが ある えいが', 'p:mjoin|What club do you want to join?|ちゅうがっこうの ことが 知りたい', 'p:dream|What do you want to be?|しょうらいの ゆめが 知りたい', 'c:place|Where did you go?|行った ところが 知りたい'],
  big: ['c:animal|I want to see animals.|どうぶつが 出る えいが', 'c:place|I want to go on a trip.|どこかへ 行く えいが', 'p:ate|I am hungry.|食べる えいが', 'p:was|How was it?|かんそうが ある えいが', 'p:dream|What do you want to be?|ゆめの えいが', "p:played,enjoyed|Let's have fun!|あそぶ えいが", 'x:horror', 'x:comedy', 'x:scifi', 'x:bigger'],
};
const showOf = (p, f) => PAT[p].show.replace(/^S /, 'I ').replace(/^P /, pron(f) + ' ').replace(' / flew ...', ' / flew');
// build a wish or a goal from its id
export function goal(id, type, f = { star: 'max' }, own) {
  const [k, v] = [id[0], id.slice(2)]; let en, ja, t, word; const line = R[type]?.find(r => r === id || r.startsWith(id + '|')); if (line && k !== 'x' && !own) [, en, ja] = line.split('|');
  if (k === 'x') { [en, ja, t] = X[v]; } else if (k === 'c') t = cls(v); else if (k === 'p') { t = patT(v.replace(/,/g, '|')); en ||= showOf(v.split(',')[0], f); ja ||= `この かたちの ぶんを つかう`; }
  else if (k === 'w') { const n = NOUNS[v]; word = v; t = f => has(f, l => [l.o, l.x, l.s, f.hide].includes(v)); en = `I want to see ${n.cls === 'place' ? placeEn(v) : /animal|thing/.test(n.cls) && type !== 'big' ? plural(v) : np(v)}.`; ja = `${n.ja}が 出る えいが`; }
  else if (k === 'n') { const c = +v; t = f => f.lines.length >= c; en = `${c} sentences`; ja = `ぶんを ${c}つ いじょう`; } else if (k === 'a') { t = f => has(f, l => l.adj); en = 'big, red, cute …'; ja = 'ようすの ことばを つかう'; } else if (k === 'v') { const c = +v; t = f => new Set(f.lines.map(l => l.p)).size >= c; en = `${c} kinds of sentences`; ja = `ちがう かたちの ぶんを ${c}つ`; } else if (k === 's') { t = f => has(f, l => l.s && !/^(I|We)$/.test(l.s)); en = 'The shark ate …'; ja = 'どうぶつを 「だれが」に する'; }
  else if (k === 'b') { const c = +v; t = f => f.lines.filter(l => /block|key/.test(l.by)).length >= c; en = `Build ${c} sentences`; ja = `ことばを ならべて ${c}ぶん`; } else if (k === 'k') { const c = +v; t = f => f.lines.filter(l => l.by === 'key').length >= c; en = `Type ${c} sentence${c > 1 ? 's' : ''}`; ja = `タイピングで ${c}ぶん`; }
  return t && { id, en, ja: kana(ja), t, word };
}
const rnd = a => a[Math.random() * a.length | 0], shuffle = a => a.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const TW = { go: 'x:right', turn: 'x:left', here: 'x:place2', hby: 'x:found' };
export const wishFor = (type, p) => { const r = R[type].find(r => r[0] === 'p' && r.split('|')[0].slice(2).split(',').includes(p)); return r ? r.split('|')[0] : (type === 'treasure' && TW[p]) || 'p:' + p; };
export const wishes = (type, g) => R[type].map(r => r.split('|')[0]).filter(id => id[0] !== 'p' || id.slice(2).split(',').some(p => (PAT[p].g || 0) <= g));
// two language goals for this film. `rankOf(p)`: how well the student knows a sentence (0-3)
export function pickGoals(type, g, rankOf, wish, helpLevel, n) {
  const F = FILMS[type], ps = patsOf(type, g).filter(p => PAT[p].slots.length && p !== 'stunt' && !(wish || '').slice(2).split(',').includes(p)), out = []; const low = shuffle(ps).sort((a, b) => rankOf(a) - rankOf(b))[0]; if (low && type !== 'treasure' && ps.length > 2) out.push('p:' + low);
  const L = []; if (n > 0) L.push('n:' + Math.min(F.max, type === 'big' || type === 'mem' ? 6 : 5)); if (/test|big|travel|party|cm|mem/.test(type)) L.push('a:1'); if (type !== 'day' && type !== 'treasure' && n > 1) L.push('v:4'); if (type === 'big' && n > 2) L.push('s:1'); if (n > 2) L.push(helpLevel === 'key' ? 'k:2' : 'b:2'); if (g >= 5 && n > 5) L.push('k:1'); if (type === 'treasure') L.push('n:4'); out.push(rnd(L.length ? L : ['n:4'])); if (out.length < 2) out.push(rnd(L.filter(x => !out.some(o => o[0] === x[0]))) || 'v:2'); return out.slice(0, 2);
}
// ---- the star they are looking for: read what the stars say about themselves --------------------------------------
export const saysOf = (id, g) => { const s = STARS[id]; return [[`I can ${s.can}.`, `${CAN[s.can].ja}ことが できます。`], [`I like ${plural(s.like)}.`, `${NOUNS[s.like].ja}が すきです。`], ...(g >= 5 ? [[`I'm good at ${s.good}.`, `${GOOD[s.good].ja}が とくいです。`]] : []), [`I can't ${s.cant}.`, `${CAN[s.cant].ja}ことが できません。`]]; };
export function pickRole(stars, g) { const id = rnd(stars), L = saysOf(id, g).slice(0, g >= 5 ? 3 : 2), i = Math.random() * L.length | 0; return { star: id, i }; }
export const roleOk = (role, star, g) => role && saysOf(star, g).some(s => s[0] === saysOf(role.star, g)[role.i][0]);
// ---- movie news: what kind of film is popular this week -------------------------------------------------------------
export const NEWS = { comedy: ['Everyone likes funny movies!', 'おもしろい えいがが 大人気！'], action: ['Everyone likes sports and action!', 'スポーツや アクションが 大人気！'], adventure: ['Everyone wants to go on a trip!', 'たびの えいがが 大人気！'], horror: ['Everyone likes scary movies!', 'こわい えいがが 大人気！'], love: ['Everyone likes cute movies!', 'かわいい えいがが 大人気！'], scifi: ['Everyone likes space!', 'うちゅうの えいがが 大人気！'] };
for (const k in NEWS) NEWS[k][1] = kana(NEWS[k][1].replace('大人気', 'だいにんき'));
