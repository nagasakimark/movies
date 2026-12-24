// More textbook data: days, dates, body words, school events, subjects, prices, animal facts and the treasure maps.
const D = s => Object.fromEntries(s.trim().split('\n').map(l => { const [en, ja, x = ''] = l.split('|').map(q => q.trim()); return [en, { en, ja, x }]; }));
export const DAYS = D(`Sundays|にちようび
Mondays|げつようび
Tuesdays|かようび
Wednesdays|すいようび
Thursdays|もくようび
Fridays|きんようび
Saturdays|どようび`);
export const MONTHS = D(`January|1がつ
February|2がつ
March|3がつ
April|4がつ
May|5がつ
June|6がつ
July|7がつ
August|8がつ
September|9がつ
October|10がつ
November|11がつ
December|12がつ`);
const O = 'first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth twenty-first twenty-second twenty-third twenty-fourth twenty-fifth twenty-sixth twenty-seventh twenty-eighth twenty-ninth thirtieth thirty-first'.split(' ');
export const DATES = Object.fromEntries(O.map((en, i) => [en, { en, ja: `${i + 1}にち`, n: i + 1 }]));
export const HUE = D(`red|あか
blue|あお
green|みどり
yellow|きいろ
pink|ピンク
orange|オレンジ
purple|むらさき
black|くろ
white|しろ
brown|ちゃいろ`);
export const SUBJ = D(`English|えいご
Japanese|こくご
math|さんすう
science|りか
social studies|しゃかい
music|おんがく
P.E.|たいいく
arts and crafts|ずこう
home economics|かていか
calligraphy|しょしゃ`);
export const PRICE = D(`ten|10|10
fifty|50|50
one hundred|100|100
two hundred|200|200
three hundred|300|300
five hundred|500|500
eight hundred|800|800`);
export const EVENT = D(`the school trip|しゅうがくりょこう
the field trip|えんそく
the sports day|うんどうかい
the music festival|おんがくかい
the swimming meet|すいえいたいかい
the drama festival|がくげいかい
the school festival|がっこうの おまつり
my summer vacation|なつやすみ`);
export const PARTY = D(`eat cake|ケーキを たべよう
dance|おどろう
sing|うたおう
play cards|トランプを しよう
play tag|おにごっこを しよう
play video games|テレビゲームを しよう`);
export const BLOCKS = D(`two blocks|2ブロック
three blocks|3ブロック`);
export const TURN = D(`right|みぎ
left|ひだり`);
export const BE = D(`big|おおきい
small|ちいさい
cute|かわいい
scary|こわい
strong|つよい
funny|おもしろい
red|あかい
blue|あおい
green|みどりいろ
yellow|きいろい
pink|ピンクいろ
orange|オレンジいろ
brown|ちゃいろい
black|くろい
white|しろい`);
export const BODY = D(`long ears|ながい みみ
big ears|おおきい みみ
big eyes|おおきい め
a big mouth|おおきい くち
big teeth|おおきい は
a long nose|ながい はな
a long neck|ながい くび
long legs|ながい あし
two legs|2ほんの あし
four legs|4ほんの あし
eight legs|8ほんの あし`);
export const WKDAY = Object.fromEntries(Object.values(DAYS).map(d => [d.en.slice(0, -1), { en: d.en.slice(0, -1), ja: d.ja }]));
export const SHAPE = D(`star|ほし
heart|ハート
circle|まる
square|しかく
triangle|さんかく
diamond|ひしがた`);
export const FROM = D(`Japan|にほん
America|アメリカ
China|ちゅうごく
France|フランス
Italy|イタリア
Germany|ドイツ
India|インド
Finland|フィンランド
Egypt|エジプト
Australia|オーストラリア
Brazil|ブラジル
the U.K.|イギリス`);
export const SEASON = D(`spring|はる
summer|なつ
fall|あき
winter|ふゆ`);
export const ECO = D(`plant trees|きを うえる
reduce plastic|プラスチックを へらす
use eco-friendly bags|エコバッグを つかう
save energy|でんきを せつやくする
recycle|リサイクルする`);
export const CLUB = D(`the soccer team|サッカーぶ|soccer
the baseball team|やきゅうぶ|baseball
the basketball team|バスケットボールぶ|basketball
the tennis team|テニスぶ|tennis
the dance team|ダンスぶ|dance
the brass band|すいそうがくぶ|band
the art club|びじゅつぶ|art
the cooking club|りょうりぶ|cook`);
export const MYDAY = D(`wake up|おきる|get up
wash my face|かおを あらう|wash my face
brush my teeth|はを みがく|brush my teeth
put away my futon|ふとんを かたづける|futon
have breakfast|あさごはんを たべる|have breakfast
check my schoolbag|かばんを チェックする|schoolbag
leave my house|いえを でる|leave
go to school|がっこうへ いく|go to school
go home|いえに かえる|go home
do my homework|しゅくだいを する|do my homework
take out the garbage|ゴミを だす|take out the garbage
finish my dinner|ばんごはんを たべおわる|have dinner
take a bath|おふろに はいる|take a bath
go to bed|ねる|go to bed`);
export const YN = { yes: { en: 'Yes, I do.', ja: 'はい、すきです。' }, no: { en: "No, I don't.", ja: 'いいえ、すきでは ありません。' } }, YN2 = { yes: { en: 'Yes, I do.', ja: 'はい、もっています。' }, no: { en: "No, I don't.", ja: 'いいえ、もっていません。' } };
export const RCAN = D(`swim|およぐ
run fast|はやく はしる
jump high|たかく ジャンプする
fly|とぶ
dance|おどる
climb trees|きに のぼる`);
export const CMIS = D(`cool|かっこいい
cute|かわいい
big|おおきい
small|ちいさい
delicious|おいしい
amazing|すごい
fun|たのしい
popular|にんきが ある`);
const fav = (cat, cja, s) => s.split(',').map(x => { const [en, ja] = x.split('|'); return [en, { en, ja, cat, cja }]; });
export const FAV = Object.fromEntries([...fav('sport', 'スポーツ', 'soccer|サッカー,baseball|やきゅう,basketball|バスケットボール,tennis|テニス,dodgeball|ドッジボール,volleyball|バレーボール,badminton|バドミントン'), ...fav('food', 'たべもの', 'pizza|ピザ,sushi|おすし,ramen|ラーメン,curry and rice|カレーライス,spaghetti|スパゲッティ,ice cream|アイスクリーム,chocolate|チョコレート'), ...fav('color', 'いろ', Object.values(HUE).map(h => h.en + '|' + h.ja).join(',')), ...fav('subject', 'きょうか', Object.values(SUBJ).map(h => h.en + '|' + h.ja).join(',')), ...fav('season', 'きせつ', Object.values(SEASON).map(h => h.en + '|' + h.ja).join(','))]);
export const CATS = D(`sport|スポーツ
food|たべもの
color|いろ
subject|きょうか
season|きせつ`);
export const DIM = { February: 29, April: 30, June: 30, September: 30, November: 30 };
// what is true for each animal: be / have / can / like / live.  used by "Who Am I?" and its hints
const F = `dog|small,brown,cute|four legs|run fast,swim,jump high|steak|my house
cat|small,cute|four legs,big eyes|climb trees,jump high,run fast|milk|my house
lion|big,strong,scary,yellow,brown|four legs,big teeth,a big mouth|run fast|steak|the savanna
elephant|big,strong|big ears,a long nose,four legs|swim|banana,apple|the savanna
monkey|small,funny,brown|long legs|climb trees,jump high|banana|the rain forest,the forest
rabbit|small,cute,white|long ears,four legs|jump high,run fast|carrot|the forest
penguin|small,cute,black,white|two legs|swim|sushi|the sea
shark|big,scary,strong,blue|big teeth,a big mouth|swim|sushi|the sea
bear|big,strong,scary,brown|four legs,big teeth|climb trees,swim,run fast|steak|the forest,the mountains
panda|big,cute,black,white|four legs|climb trees||the mountains,the forest
fish|small|big eyes|swim||the sea
tiger|big,strong,scary,orange,black|four legs,big teeth,a big mouth|run fast,swim,jump high|steak|the rain forest,the forest
fox|small,orange,brown|four legs,big ears|run fast,jump high|egg|the forest
wolf|big,scary,strong|four legs,big teeth,a big mouth|run fast,jump high|steak|the forest,the mountains
horse|big,strong,brown|four legs,long legs|run fast,jump high|carrot,apple|
zebra|big,black,white|four legs,long legs|run fast,jump high||the savanna
giraffe|big,yellow,brown|a long neck,long legs,four legs|run fast||the savanna
camel|big,brown,yellow,strong|four legs,long legs,a long neck|run fast||the desert
cow|big,black,white|four legs||corn|
pig|big,pink,cute|four legs|swim|corn,apple|
sheep|white,cute|four legs||salad|
deer|brown,cute|four legs,long legs|run fast,jump high||the forest,the mountains
hippo|big,strong|a big mouth,big teeth,four legs|swim,run fast|watermelon|the savanna
polar bear|big,white,strong|four legs,big teeth|swim,run fast|steak|
koala|small,cute|big ears|climb trees|salad|the forest
gorilla|big,strong,black|big teeth,two legs|climb trees|banana|the rain forest,the forest
mouse|small,cute|big ears,four legs|run fast,climb trees|cheese|my house
hamster|small,cute|four legs,big eyes||carrot|my house
kangaroo|big,brown,strong|big ears,long legs,two legs|jump high,run fast|salad|the desert,the savanna
frog|small,green|big eyes,a big mouth,four legs|swim,jump high||the rain forest,the forest
dolphin|big,blue,cute|big teeth|swim,jump high|sushi|the sea
whale|big,blue,strong|a big mouth|swim|sushi|the sea
seahorse|small,yellow,orange|a long nose|swim||the sea
owl|small,brown,cute|big eyes,two legs|fly||the forest
chicken|small,white|two legs|run fast|corn|
duck|small,yellow,cute|two legs|swim,fly|corn|
bird|small,cute|two legs|fly|corn|the forest,the mountains
crocodile|big,green,scary,strong|big teeth,a big mouth,four legs|swim,run fast|steak|the rain forest,the savanna
snake|green,scary|a big mouth|swim,climb trees|egg|the desert,the rain forest,the forest
sea turtle|big,green,cute|four legs|swim|salad|the sea
crab|small,red,orange||swim|| the sea
octopus|red,funny|eight legs,big eyes|swim|sushi|the sea
jellyfish|white,blue,pink|| swim||the sea
spider|small,black,scary|eight legs|climb trees||the forest,the rain forest
dinosaur|big,green,strong,scary|big teeth,a big mouth,two legs|run fast,swim|steak|
dragon|big,red,scary,strong|big teeth,a big mouth,four legs|fly|steak|the mountains
unicorn|white,cute|four legs,long legs|run fast,jump high|apple|the forest
snowman|white,big,cute|a long nose||ice cream|the mountains
ghost|white,scary,funny|big eyes,a big mouth|fly|pudding|the haunted house
robot|strong,funny|two legs|dance||
alien|small,green,funny|big eyes|dance,fly||space`;
export const FACTS = Object.fromEntries(F.split('\n').map(l => { const [k, ...r] = l.split('|').map(s => s.trim()); return [k, r.map(x => x.split(',').map(s => s.trim()).filter(Boolean))]; }));
// is this hint true for the hidden animal?  1 true, 0 not sure, -1 false
export function truth(l, key) { const f = FACTS[key]; if (!f) return 0; const has = (i, v) => f[i].includes(v); switch (l.p) { case 'rbe': return has(0, l.w) ? 1 : /cute|funny|strong/.test(l.w) ? 0 : -1; case 'rhave': return has(1, l.w) ? 1 : l.w === 'big eyes' ? 0 : -1; case 'rcan': return has(2, l.w) ? 1 : l.w === 'dance' ? 0 : -1; case 'rlike': return has(3, l.o) ? 1 : 0; case 'rlive': return has(4, l.w) ? 1 : -1; } return 0; }
// a nature film tells the truth: where animals live, what they can do and what they eat.  1 true, 0 not sure, -1 false
const FANTASY = /^(dragon|ghost|alien|robot|unicorn|snowman|dinosaur)$/, PLANT = /^(apple|banana|strawberry|carrot|salad|watermelon|orange|grapes|pineapple|peach|melon|tomato|onion|corn|mushroom|green pepper)$/, MEAT = /^(steak|sushi|fried chicken|egg)$/, HUNT = /^(lion|tiger|wolf|shark|crocodile|polar bear|snake|owl|dolphin|whale|penguin|octopus|frog|spider|seahorse|jellyfish|cat)$/, BOTH = /^(dog|bear|fox|pig|monkey|mouse|hamster|chicken|duck|bird|crab|fish)$/;
const PREY = { lion: 'zebra deer giraffe cow sheep pig rabbit', tiger: 'deer pig rabbit cow monkey', wolf: 'sheep deer rabbit pig', shark: 'fish dolphin octopus crab', crocodile: 'zebra deer fish frog duck bird', 'polar bear': 'fish', snake: 'mouse frog rabbit bird hamster', owl: 'mouse frog bird hamster', dolphin: 'fish octopus', whale: 'fish octopus', penguin: 'fish', octopus: 'crab fish', frog: 'spider', cat: 'mouse fish bird', bear: 'fish', fox: 'rabbit mouse chicken bird duck', bird: 'spider fish', duck: 'fish frog', 'sea turtle': 'jellyfish crab', dog: 'fish' };
export function nature(l) { const f = FACTS[l.o]; if (!f) return 0; if (l.p === 'live') return f[4].length ? f[4].includes(l.w) ? 1 : -1 : 0; if (l.p === 'ncan') return f[2].length ? f[2].includes(l.w) ? 1 : -1 : 0; if (l.p === 'neat') { if (f[3].includes(l.x)) return 1; if (FANTASY.test(l.o)) return 0; if ((PREY[l.o] || '').split(' ').includes(l.x)) return 1; if (PLANT.test(l.x)) return HUNT.test(l.o) ? -1 : 1; if (MEAT.test(l.x)) return HUNT.test(l.o) || BOTH.test(l.o) ? 1 : -1; return -1; } return 0; }
// ---- treasure maps: 5 x 4 crossings, 4 x 3 blocks ----------------------------------------------------------
// b: what stands on each block (letters below), s: start [col,row,dir], t: treasure crossing, x: crossing with trouble. dir 0 up 1 right 2 down 3 left
const LET = { c: 'castle', s: 'school', h: 'hospital', z: 'zoo', l: 'library', p: 'park', r: 'restaurant', u: 'supermarket', f: 'farm', d: 'stadium', '.': '' };
export const MAPS = [
  { b: 'p.s. ..c. l..z', s: [0, 3, 0], t: [2, 1], x: null },
  { b: '.h.p r..s .z.c', s: [2, 3, 0], t: [4, 1], x: null },
  { b: 'c..u .p.. s..l', s: [4, 3, 3], t: [1, 1], x: [2, 3], beast: 'bear' },
  { b: 'z.d. ..r. f..h', s: [0, 0, 1], t: [3, 2], x: [2, 0], beast: 'lion' },
  { b: '.s.c u..p ..z.', s: [0, 3, 1], t: [3, 0], x: [2, 2], beast: 'crocodile' },
  { b: 'l..f .d.. c.p.', s: [4, 0, 2], t: [1, 2], x: [4, 2], beast: 'dinosaur' },
].map(m => ({ ...m, b: m.b.split(' ').map(r => [...r].map(c => LET[c])) }));
export const LAND = Object.values(LET).filter(Boolean); export const LANDJA = { castle: 'おしろ', school: 'がっこう', hospital: 'びょういん', zoo: 'どうぶつえん', library: 'としょかん', park: 'こうえん', restaurant: 'レストラン', supermarket: 'スーパー', farm: 'のうじょう', stadium: 'スタジアム' };
export const mapOf = f => MAPS[(f.map | 0) % MAPS.length], landsOf = m => [...new Set(m.b.flat().filter(Boolean))];
// blocks that touch a crossing
export const near = (m, c, r) => [[c - 1, r - 1], [c, r - 1], [c - 1, r], [c, r]].map(([x, y]) => m.b[y]?.[x]).filter(Boolean);
export const DIR = [[0, -1], [1, 0], [0, 1], [-1, 0]];
// walk through the script.  returns the state before line i, and what each line does
export function walk(film, upto = film.lines.length) {
  const m = mapOf(film); let [c, r, d] = m.s, beast = !!m.x, found = false; const log = [];
  film.lines.slice(0, upto).forEach(l => {
    const e = { from: [c, r, d], path: [], end: 'ok' }; if (l.p === 'turn') d = (d + (l.w === 'right' ? 1 : 3)) % 4;
    if (l.p === 'go') { const n = l.w === 'two blocks' ? 2 : l.w === 'three blocks' ? 3 : 1; for (let i = 0; i < n; i++) { const [x, y] = [c + DIR[d][0], r + DIR[d][1]]; if (x < 0 || y < 0 || x > 4 || y > 3) { e.end = 'fall'; e.path.push([x, y]); break; } if (beast && m.x[0] === x && m.x[1] === y) { e.end = 'beast'; e.path.push([x, y]); break; } c = x; r = y; e.path.push([c, r]); } }
    const on = c === m.t[0] && r === m.t[1]; if (l.p === 'here') e.ok = near(m, c, r).includes(l.w); if (l.p === 'hby') { e.ok = near(m, ...m.t).includes(l.w); e.on = on; if (e.ok && on) found = true; } e.at = on; e.to = [c, r, d]; e.found = found; log.push(e);
  }); return { c, r, d, on: c === m.t[0] && r === m.t[1], found, log };
}
