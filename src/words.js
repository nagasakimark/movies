// The word bank.  English | Japanese | plural (if not +s) | flags
// flags: m = no a/an (pizza, milk)   p = always plural (grapes)   an = use "an"   the = always "the"   0 = starts open
import { kana } from './kana.js';
const parse = (cls, s) => s.trim().split('\n').map(l => { const [en, ja, pl, fl = ''] = l.split('|').map(x => x.trim()); const f = fl.split(' '); return { en, ja: kana(ja), cls, m: f.includes('m'), p: f.includes('p'), the: f.includes('the'), an: f.includes('an'), free: f.includes('0'), pl: f.includes('p') ? en : pl || en + 's', id: en, f }; });
const FOOD = parse('food', `
pizza|ピザ|pizzas|m 0
hamburger|ハンバーガー||0
cake|ケーキ||0
ice cream|アイスクリーム|ice creams|m 0
sushi|おすし|sushi|m 0
apple|りんご||an 0
banana|バナナ||0
strawberry|いちご|strawberries|0
carrot|にんじん||0
milk|牛乳|milk|m 0
donut|ドーナツ||
hot dog|ホットドッグ||
pancake|パンケーキ||
sandwich|サンドイッチ|sandwiches|
rice ball|おにぎり||0
curry and rice|カレーライス|curry and rice|m 0
spaghetti|スパゲッティ|spaghetti|m
ramen|ラーメン|ramen|m
salad|サラダ|salad|m
soup|スープ|soup|m
steak|ステーキ|steak|m
egg|たまご||an 0
watermelon|すいか||
orange|オレンジ||an
grapes|ぶどう||p
pineapple|パイナップル||
peach|もも|peaches|
melon|メロン||
tomato|トマト|tomatoes|0
onion|たまねぎ||an
corn|とうもろこし|corn|m
mushroom|きのこ||
green pepper|ピーマン||0
french fries|フライドポテト||p
popcorn|ポップコーン|popcorn|m
chocolate|チョコレート|chocolate|m
cookie|クッキー||
candy|キャンディー|candy|m
pudding|プリン|pudding|m 0
fried chicken|フライドチキン|fried chicken|m
cheese|チーズ|cheese|m
juice|ジュース|juice|m
tea|お茶|tea|m`);
const THING = parse('thing', `
ball|ボール||0
bag|かばん||
book|本||0
hat|ぼうし||0
umbrella|かさ||an 0
bike|自転車||0
unicycle|一輪車||
car|車||0
taxi|タクシー||
bus|バス|buses|0
train|電車||
boat|ボート||
airplane|ひこうき||an
TV|テレビ|TVs|
computer|コンピューター||
smartphone|スマートフォン||
camera|カメラ||
clock|時計||0
chair|いす||0
desk|つくえ||0
bed|ベッド||
box|箱|boxes|0
present|プレゼント||0
doll|人形||
flower|花||0
tree|木||0
key|かぎ||
treasure|たからもの|treasure|m
lamp|ランプ||
sofa|ソファー||
guitar|ギター||0
piano|ピアノ||0
drum|たいこ||0
violin|バイオリン||
recorder|リコーダー||0
triangle|トライアングル||
xylophone|もっきん||
racket|ラケット||
bat|バット||
pencil|えんぴつ||0
eraser|消しゴム||an
letter|手紙||
ticket|チケット||
picture|絵||
star|星||0
moon|月||the 0
rainbow|にじ||0
house|家|houses|
balloon|ふうせん||0
crown|かんむり||
rocket|ロケット||
sandcastle|すなのお城||`);
const ANIMAL = parse('animal', `
dog|犬||0
cat|ねこ||0
lion|ライオン||0
elephant|ぞう||an 0
monkey|さる||0
rabbit|うさぎ||0
penguin|ペンギン||0
shark|サメ||0
bear|くま||0
panda|パンダ||0
fish|魚|fish|
tiger|とら||
fox|きつね|foxes|
wolf|おおかみ|wolves|
horse|馬||
zebra|しまうま||
giraffe|きりん||
camel|らくだ||
cow|牛||
pig|ぶた||0
sheep|ひつじ|sheep|
deer|しか|deer|
hippo|かば||
polar bear|ホッキョクグマ||
koala|コアラ||
gorilla|ゴリラ||0
mouse|ねずみ|mice|
hamster|ハムスター||
kangaroo|カンガルー||
frog|かえる||
dolphin|イルカ||
whale|クジラ||
seahorse|タツノオトシゴ||
owl|ふくろう||an
chicken|にわとり||
duck|あひる||
bird|鳥||
crocodile|ワニ||
snake|へび||
sea turtle|ウミガメ||
crab|カニ||
octopus|タコ|octopuses|an
jellyfish|クラゲ|jellyfish|
spider|くも||
dinosaur|きょうりゅう||0
dragon|ドラゴン||
unicorn|ユニコーン||a
snowman|ゆきだるま|snowmen|
ghost|おばけ||
robot|ロボット||
alien|宇宙人||an`);
const PLACE = parse('place', `
beach|海辺（ビーチ）|beaches|the 0
park|公園||the 0
zoo|動物園||the 0
school|学校||m 0
town|町||m
aquarium|水族館||the
stadium|スタジアム||the
amusement park|遊園地||the
restaurant|レストラン||the 0
supermarket|スーパー||the
library|図書館|libraries|the
hospital|病院||the
house|わたしの家|houses|my 0
mountain|山||the
forest|森||the 0
rain forest|熱帯雨林||the
desert|さばく||the
savanna|サバンナ||the 0
sea|海||the 0
space|宇宙||m
castle|お城||the
haunted house|おばけやしき||the
farm|農場||the
Japan|日本||m 0
Egypt|エジプト||m 0
France|フランス||m
Australia|オーストラリア||m 0
America|アメリカ||m
China|中国||m
Brazil|ブラジル||m
the U.K.|イギリス||m`);
const JOB = parse('job', `
police officer|けいさつかん||0
fire fighter|しょうぼうし||
doctor|医者||0
pilot|パイロット||0
astronaut|宇宙飛行士||an 0
cook|コック||0
baker|パン屋さん||
farmer|農家の人||
singer|歌手||0
artist|画家||an
scientist|科学者||
teacher|先生||0
baseball player|野球せんしゅ||
soccer player|サッカーせんしゅ||0
zookeeper|動物園のしいくいん||
comedian|お笑い芸人||
vet|じゅう医||
king|王さま||
queen|女王さま||`);
const SPORT = parse('sport', `
soccer|サッカー||m 0
baseball|野球||m 0
basketball|バスケットボール||m 0
tennis|テニス||m
dodgeball|ドッジボール||m 0
volleyball|バレーボール||m
badminton|バドミントン||m
golf|ゴルフ||m`);
const GAME = parse('game', `
tag|おにごっこ||m 0
cards|トランプ||p 0
hide-and-seek|かくれんぼ||m
video games|テレビゲーム||p 0`);
const ACT = parse('act', `
swimming|水泳||m 0
dancing|ダンス||m 0
fishing|つり||m 0
singing|歌うこと||m 0
reading|読書||m
drawing|絵をかくこと||m
camping|キャンプ||m
hiking|ハイキング||m
skiing|スキー||m
skateboarding|スケートボード||m
surfing|サーフィン||m
shopping|買い物||m
cooking|料理||m`);
const SHOW = parse('show', `
TV|テレビ||m 0
movie|えいが||0
fireworks|花火||p 0`);
export const NOUNS = {}; for (const L of [FOOD, THING, ANIMAL, PLACE, JOB, SPORT, GAME, ACT, SHOW]) for (const n of L) { n.key = n.cls === 'place' ? 'at ' + n.en : n.cls === 'show' ? 'see ' + n.en : n.en; NOUNS[n.key] = n; }
export const BY = { food: FOOD, thing: THING, animal: ANIMAL, place: PLACE, job: JOB, sport: SPORT, game: GAME, act: ACT, show: SHOW };
export const MUSIC = ['piano', 'guitar', 'drum', 'recorder', 'violin', 'triangle', 'xylophone'];
export const SEES = ['the moon', 'fireworks'];
export const COUNTRY = ['Egypt', 'Japan', 'Australia', 'France', 'America', 'China', 'Brazil', 'the U.K.'];
const ad = s => Object.fromEntries(s.trim().split('\n').map(l => { const [en, ja, x = ''] = l.split('|').map(q => q.trim()); return [en, { en, ja: kana(ja.replace(/を(?=.)/g, 'を ').replace(/([にへ])(?=[^、]{2})/g, '$1 ').replace(/く(?=[走ジ])/g, 'く ')), x }]; }));
export const COLORS = { red: '#f0362e', blue: '#2f7fe8', green: '#3fae4a', yellow: '#ffd21f', pink: '#ff7fb8', orange: '#ff8a1f', purple: '#9a55e0', black: '#33333f', white: '#ffffff', brown: '#8a5230' };
export const ADJ = ad(`big|大きい
small|小さい
red|赤い
blue|青い
yellow|黄色い
pink|ピンクの
green|緑の
black|黒い
white|白い
purple|むらさきの
hungry|おなかがすいた
sleepy|ねむい
angry|おこった
happy|うれしそうな
sad|かなしそうな
scary|こわい
cute|かわいい
cool|かっこいい
funny|おもしろい
strong|強い`);
export const SIZE = { big: 1.7, small: .48 };
export const FEEL = ad(`happy|うれしい
sad|かなしい
hungry|おなかがすいた
sleepy|ねむい
tired|つかれた
angry|おこっている
excited|わくわくしている
surprised|おどろいた
thirsty|のどがかわいた
nervous|きんちょうしている
sick|ぐあいがわるい
great|とても元気`);
export const PERSON = ad(`brave|ゆうかん
kind|親切
funny|おもしろい
strong|強い
smart|かしこい
gentle|やさしい
friendly|フレンドリー
active|活発
cool|かっこいい
cute|かわいい
shy|はずかしがり
popular|人気がある`);
export const WAS = ad(`fun|楽しかった
exciting|わくわくした
delicious|おいしかった
amazing|すごかった
beautiful|きれいだった
great|すばらしかった
scary|こわかった
interesting|おもしろかった
hot|あつかった
cold|さむかった`);
export const WX = ad(`sunny|晴れ
rainy|雨
snowy|雪
windy|風が強い
cloudy|くもり
hot|あつい
cold|さむい`);
export const CAN = ad(`swim|泳ぐ
fly|飛ぶ
sing|歌う
dance|おどる
cook|料理する
run fast|速く走る
jump high|高くジャンプする
play the piano|ピアノをひく
play the guitar|ギターをひく
play soccer|サッカーをする
play tennis|テニスをする
ride a unicycle|一輪車に乗る
ski|スキーをする`);
export const GOOD = ad(`singing|歌うこと
dancing|ダンス
cooking|料理
swimming|水泳
soccer|サッカー
drawing|絵をかくこと
skateboarding|スケートボード
playing the drum|たいこをたたくこと
math|算数
running|走ること`);
export const TIMES = ad(`lunch time|ひるごはんの時間
bath time|おふろの時間
bedtime|ねる時間
snack time|おやつの時間
study time|べんきょうの時間`);
export const LOC = ad(`under|～の下に
on|～の上に
in|～の中に
by|～のそばに`);
export const HABIT = ad(`get up|起きる|t
wash my face|顔をあらう
brush my teeth|歯をみがく
comb my hair|かみをとかす
have breakfast|朝ごはんを食べる|t
go to school|学校へ行く|t
study English|英語を勉強する
play soccer|サッカーをする
go home|家に帰る|t
walk my dog|犬の散歩をする
do my homework|宿題をする
clean my room|部屋をそうじする
take out the garbage|ゴミを出す
wash the dishes|お皿をあらう
have dinner|夕ごはんを食べる|t
watch TV|テレビを見る
take a bath|おふろに入る|t
go to bed|ねる|t`);
export const FREQ = ad(`always|いつも
usually|たいてい
sometimes|ときどき
never|けっして～ない`);
export const CLOCK = ['five', 'six', 'seven', 'eight', 'nine', 'ten', 'three', 'four', 'twelve'];
export const NUM = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 }; const NJ = ['', '', '2', '3', '4', '5', '6', '7', '8', '9', '10']; export const numJa = n => NJ[NUM[n]];
export const STUNT = { ran: ['run', '走った'], jumped: ['jump', 'ジャンプした'], danced: ['dance', 'おどった'], sang: ['sing', '歌った'], swam: ['swim', '泳いだ'], flew: ['fly', '飛んだ'] };
export const HOMES = { 'the savanna': 'at savanna', 'the sea': 'at sea', 'the forest': 'at forest', 'the rain forest': 'at rain forest', 'the desert': 'at desert', 'the mountains': 'at mountain', 'my house': 'at house', 'space': 'at space', 'the haunted house': 'at haunted house' };
