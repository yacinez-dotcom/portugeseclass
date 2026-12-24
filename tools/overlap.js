/* Mots du vocabulaire d'un niveau déjà présents dans les niveaux précédents.
   Usage : node tools/overlap.js B1 */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = {};
const load = f => { const p = path.join(root, f); if (!fs.existsSync(p)) return;
  new Function('window', fs.readFileSync(p, 'utf8').replace(/'use strict';/, '') +
    ['A1','A2','B1','B2'].map(l => `\ntry{window.${l}_TEXTS=${l}_TEXTS}catch(e){}\ntry{window.${l}_VOCAB_THEMATIC=${l}_VOCAB_THEMATIC}catch(e){}`).join(''))(ctx); };
const order = ['A1','A2','B1','B2'];
const target = (process.argv[2] || 'B1').toUpperCase();
const k = s => s.toLowerCase().normalize('NFC').replace(/[?!.,;:«»]/g, '').trim();
const before = new Map();
for (const L of order.slice(0, order.indexOf(target))) {
  load(`js/data/${L.toLowerCase()}.js`); load(`js/vocab/${L.toLowerCase()}_thematic.js`);
  (ctx[L + '_TEXTS'] || []).forEach(t => t.vocabulary.forEach(v => before.set(k(v.w), t.id)));
  (ctx[L + '_VOCAB_THEMATIC'] || []).forEach(t => t.words.forEach(v => before.set(k(v.w), L + ' thème')));
}
load(`js/data/${target.toLowerCase()}.js`); load(`js/vocab/${target.toLowerCase()}_thematic.js`);
const hits = [];
(ctx[target + '_TEXTS'] || []).forEach(t => t.vocabulary.forEach(v => { if (before.has(k(v.w))) hits.push(`${t.id} « ${v.w} » (déjà en ${before.get(k(v.w))})`); }));
(ctx[target + '_VOCAB_THEMATIC'] || []).forEach(T => T.words.forEach(v => { if (before.has(k(v.w))) hits.push(`thème « ${T.theme} » « ${v.w} » (déjà en ${before.get(k(v.w))})`); }));
console.log(hits.length ? 'Déjà vus :\n  ' + hits.join('\n  ') : 'Aucun mot déjà vu dans les niveaux précédents.');
