// What the stars say about themselves.
import { NOUNS, CAN, GOOD } from './words.js'; import { STARS } from './stars.js'; import { plural } from './english.js';
export const saysOf = (id, g) => { const s = STARS[id]; return [[`I can ${s.can}.`, `${CAN[s.can].ja}ことが できます。`], [`I like ${plural(s.like)}.`, `${NOUNS[s.like].ja}が すきです。`], ...(g >= 5 ? [[`I'm good at ${s.good}.`, `${GOOD[s.good].ja}が とくいです。`]] : []), [`I can't ${s.cant}.`, `${CAN[s.cant].ja}ことが できません。`]]; };
