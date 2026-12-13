(() => {
  let booted = false;
  window.SfidaPastoreBoot = function() {
    if (booted) {
      render();
      return;
    }
    booted = true;
'use strict';
/* =====================================================================
   SFIDA CALCIO — quiz da spogliatoio. Motore unico: in locale il browser
   fa da conduttore; online il browser di chi crea la stanza è il
   conduttore e manda lo stato agli altri via WebRTC (PeerJS).
   ===================================================================== */
const D = window.DOMANDE;
if (!D) {
  const why = String(window.ERR_DOMANDE || 'il file non si carica').replace(/[<>&]/g, '');
  document.getElementById('app').innerHTML = `<div style="max-width:640px;margin:60px auto;padding:24px;background:#3a1414;border-radius:14px;color:#fff;font-family:sans-serif">
    <h2>Il file delle domande ha un errore</h2><p>In <b>domande.js</b> c'è un errore di scrittura (${why}).</p>
    <p>Di solito è una virgola o una virgoletta mancante in quella riga o alla fine della riga prima. Correggila e ricarica la pagina.</p></div>`;
  throw new Error('domande.js non valido');
}
/* domande scritte male (campo mancante, opzione giusta inesistente…) vengono scartate invece di bloccare il gioco */
const SCARTATE = [];
(function controllaDomande(){
  const ok = {
    secche: x => x.q && x.a, dettaglio: x => x.q && x.a, dove: x => x.q && x.a,
    identikit: x => x.a && Array.isArray(x.clues) && x.clues.length >= 3,
    carriera: x => x.a && Array.isArray(x.clubs) && x.clubs.length >= 3,
    formazioni: x => x.title && Array.isArray(x.slots) && x.slots.every(y => y && y.a),
    rigori: x => x.title && Array.isArray(x.slots) && x.slots.every(y => y && y.a),
    titolari: x => x.title && Array.isArray(x.slots) && x.slots.every(y => y && y.a),
    dinne: x => x.title && Array.isArray(x.slots) && x.slots.length && x.slots.every(y => typeof y === 'string' || (y && y.a)),
    aste: x => x.title && Array.isArray(x.slots) && x.slots.length && x.slots.every(y => typeof y === 'string' || (y && y.a)),
    multipla: x => x.q && Array.isArray(x.o) && x.o.length >= 2 && x.o[x.c] !== undefined,
    sopra: x => x.q && Array.isArray(x.o) && x.o.length === 2 && x.o[x.c] !== undefined,
    intruso: x => x.q && Array.isArray(x.o) && x.o.length === 4 && x.o[x.c] !== undefined,
    scrivi: x => x.q && x.a, filo: x => x.q && x.a && Array.isArray(x.k) && x.k.length,
    crono: x => x.q && Array.isArray(x.ev) && x.ev.length === 4 && x.ev.every(e => e && e[0] && typeof e[1] === 'number')
  };
  const clean = (arr, test, name) => (Array.isArray(arr) ? arr : []).filter((x, i) => { let good = false; try { good = !!(x && test(x)); } catch(e){} if (!good) SCARTATE.push(name + ' n. ' + (i + 1)); return good; });
  for (const k in ok) D[k] = clean(D[k], ok[k], k);
  D.ncs = D.ncs || {};
  for (const c of ['Nomi','Città','Stadi']) D.ncs[c] = clean(D.ncs[c], x => x.q && x.a, 'ncs ' + c);
  if (SCARTATE.length) console.warn('Domande scartate perché incomplete:', SCARTATE);
})();
const app = document.getElementById('app');
const PREFIX = 'sfidacalcio-v1-';
let ROLE = null;            // 'local' | 'host' | 'client'
let S = null;               // stato pubblico (inviato a tutti)
let H = null;               // stato privato del conduttore (risposte)
let ME = {pid:null, side:null};
let VIEW = 'home';          // schermate fuori partita
let peer = null, conns = new Map(), hostConn = null, roomCode = null;
let timer = null, clockOffset = 0, lastMsgId = 0, uiOrder = [], uiOrderKey = '';
let netState = '';          // messaggi di connessione

/* ---------------- utilità ---------------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
function norm(s){
  return String(s).toLowerCase().replace(/ß/g,'ss').replace(/[øœ]/g,'o').replace(/æ/g,'ae').replace(/ł/g,'l').replace(/[đð]/g,'d')
    .normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(il|lo|la|l|i|gli|le) /,'');
}
function lev(a,b){
  if (Math.abs(a.length-b.length) > 3) return 9;
  let p = Array.from({length:b.length+1},(_,i)=>i);
  for (let i=1;i<=a.length;i++){ const c=[i]; for(let j=1;j<=b.length;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; }
  return p[b.length];
}
const asItem = s => typeof s === 'string' ? {a:s} : s;
function accepted(item){
  const out = new Set();
  for (const x of [item.a, ...(item.alt||[])]) {
    const n = norm(x); if (!n) continue; out.add(n);
    const w = n.split(' ');
    if (w.length > 1 && !/^\d/.test(n)) {
      if (w[w.length-1].length >= 4) out.add(w[w.length-1]);
      if (w.length > 2) out.add(w.slice(-2).join(' '));
    }
  }
  return [...out];
}
/* risposte con più nomi («Rooney e Van Nistelrooy», «Vialli, Di Matteo e Zola») */
const parts = s => String(s).split(/\s*,\s*|\s+e\s+/).map(norm).filter(Boolean);
function isMatch(guess, item){
  const g = norm(guess); if (!g) return false;
  const ps = parts(item.a);
  if (ps.length > 1) {
    /* valgono le forme scritte nel file, oppure tutti i nomi in qualunque ordine: uno solo non basta */
    if ([item.a, ...(item.alt||[])].some(x => norm(x) === g)) return true;
    const gw = g.split(' '), near = (k, w) => k === w || (k.length >= 5 && lev(k, w) <= 1);
    if (ps.every(p => { const k = p.split(' ').pop(); return gw.some(w => near(k, w)); })) return true;
    /* le varianti brevi scritte nel file («del duca» per lo stadio dell'Ascoli) valgono con la solita tolleranza */
    return (item.alt || []).some(x => parts(x).length === 1 && isMatch(guess, {a: x}));
  }
  for (const n of accepted(item)) {
    if (g === n) return true;
    if (/^\d/.test(n)) continue;
    const tol = n.length >= 10 ? 2 : n.length >= 5 ? 1 : 0;
    if (tol && lev(g, n) <= tol) return true;
  }
  // nome e cognome in qualunque ordine, con parole di contorno ("stadio", "il"...) ignorate
  const gt = g.split(' ').filter(w => w.length > 1 && !FILLER.has(w));
  if (!gt.length || !gt.some(w => w.length >= 4)) return false;
  for (const x of [item.a, ...(item.alt||[])]) {
    const ft = norm(x).split(' '), last = ft[ft.length-1], same = (f, w) => f === w || (f.length >= 5 && lev(f, w) <= 1);
    if (gt.some(w => same(last, w)) && gt.every(w => ft.some(f => f === w || (f.length >= 5 && lev(f, w) <= 1)))) return true;
  }
  return false;
}
const FILLER = new Set(['stadio','squadra','citta','calcio','fc','ac','as','ssc','di','il','lo','la','e']);
const spell = s => norm(s).replace(/ /g,'');
const sideName = i => S.sides[i].name;
const lettersOf = s => spell(s).length;

/* ---------------- suoni ---------------- */
let AC = null;
function beep(kind){
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = {ok:[[660,.09],[880,.16]], ko:[[180,.32]], buzz:[[990,.12]], info:[[520,.08]]}[kind] || [[520,.08]];
    let t = AC.currentTime;
    for (const [f,d] of seq){ const o=AC.createOscillator(), g=AC.createGain(); o.type = kind==='ko'?'sawtooth':'sine'; o.frequency.value=f;
      g.gain.setValueAtTime(.18,t); g.gain.exponentialRampToValueAtTime(.001,t+d); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t+d); t+=d; }
  } catch(e){}
}

/* ---------------- catalogo manche ---------------- */
const M = {
  secche:    {t:'Domande secche', tag:'Pastore', mech:'buzz', n:8, pts:1, steal:true, src:()=>D.secche,
              p:'1 punto a risposta · rubata: 1 punto · 8 domande (max 8)',
              r:'Domande secche a prenotazione: chi è più veloce si prenota e risponde. Se sbagli, l\'altra squadra può rispondere e prendersi il punto.'},
  dettaglio: {t:'Indovina il dettaglio', tag:'Pastore', mech:'buzz', n:5, pts:2, steal:true, src:()=>D.dettaglio,
              p:'2 punti · rubata: 2 punti · 5 scene (max 10)',
              r:'Una scena famosa raccontata in poche parole: chi ne è il protagonista? A prenotazione. Se sbagli, l\'altra squadra può rispondere.'},
  identikit: {t:'Identikit', tag:'Pastore', mech:'buzz', n:2, prog:'clues', src:()=>D.identikit,
              p:'da 5 a 1 punto · 2 personaggi (max 10)',
              r:'Cinque indizi, dal più difficile al più facile. Ti prenoti quando vuoi: al primo indizio vale 5 punti, poi 4, 3, 2, 1. Chi sbaglia è fuori per quel personaggio; l\'altra squadra può rispondere subito o aspettare altri indizi, ma il valore continua a scendere.'},
  formazione:{t:'Indovina la formazione', tag:'Pastore', mech:'lista', n:2, src:()=>D.formazioni,
              p:'1 punto a giocatore · 2 formazioni da 4 buchi (max 8)',
              r:'Una formazione storica con 4 buchi. Si risponde un giocatore a testa, comincia chi è sotto. Due errori di fila e sei fuori: l\'altra squadra continua da sola.'},
  rigori:    {t:'Calci di rigore', tag:'Pastore', mech:'lista', n:1, src:()=>D.rigori,
              p:'1 punto a nome · classifica da 8-10 (max 10)',
              r:'Una classifica da completare, un «rigore» a testa: ogni nome giusto è un gol. Comincia chi è sotto. Due errori di fila e sei fuori: l\'altra squadra continua da sola.'},
  dinne:     {t:'Dinne 20', tag:'Pastore', mech:'lista', n:1, src:()=>D.dinne,
              p:'1 punto a nome · fino a 15-20 nomi (max 20)',
              r:'Un elenco lungo, un nome a testa, fino a raggiungere il numero richiesto. Un nome già detto conta come errore. Due errori di fila e sei fuori: l\'altra squadra continua da sola.'},
  carriera:  {t:'Indovinalo dalla carriera', tag:'Torneo', mech:'buzz', n:3, prog:'clubs', src:()=>D.carriera,
              p:'da 6 a 1 punto · 3 giocatori (max 18)',
              r:'Appaiono, una alla volta, sei squadre consecutive della carriera di un giocatore. Prenotati appena lo riconosci: 6 punti alla prima squadra, poi 5, 4… Chi sbaglia è fuori e lascia campo libero all\'altro, che può aspettare altre squadre.'},
  ncs:       {t:'Nomi, città, stadi', tag:'Torneo', mech:'turni', per:3, pts:2, cats:true, input:'text',
              p:'2 punti a domanda · 3 a testa · niente rubate (max 6 a squadra)',
              r:'Chi è sotto sceglie una categoria tra Nomi (dal cognome al nome), Città (dalla squadra alla città) e Stadi; l\'altra squadra sceglie tra le due rimaste. Se sbagli, l\'altra squadra non può rispondere.'},
  multipla:  {t:'Risposta multipla', tag:'Torneo', mech:'turni', per:3, pts:2, input:'opt', src:()=>D.multipla,
              p:'2 punti a domanda · 3 a testa · niente rubate (max 6 a squadra)',
              r:'Tre domande a testa con quattro opzioni. Se sbagli, l\'altra squadra non può rispondere.'},
  scrivi:    {t:'Come si scrive', tag:'Torneo', mech:'turni', per:1, pts:5, input:'spell', src:()=>D.scrivi,
              p:'5 punti · un nome a testa · niente rubate (max 5 a squadra)',
              r:'Ti diciamo come si pronuncia un nome difficile: devi scriverlo giusto, lettera per lettera (accenti esclusi). Omaggio a Zubizarreta.'},
  titolari:  {t:'Formazione uno a testa', tag:'Torneo', mech:'lista', n:1, src:()=>D.titolari,
              p:'1 punto a giocatore · fino a 22 (max 22)',
              r:'Una finale storica: dite i 22 titolari, un giocatore a testa. Due errori di fila e sei fuori: l\'altra squadra continua da sola.'},
  sopra:     {t:'Sopra o sotto', tag:'Novita', mech:'turni', per:4, pts:1, input:'opt', src:()=>D.sopra,
              p:'1 punto · 4 a testa · niente rubate (max 4 a squadra)',
              r:'Due nomi, un numero: chi ne ha di più? Vale poco perché si può tirare a indovinare.'},
  intruso:   {t:'L\'intruso', tag:'Novita', mech:'buzz', n:4, pts:2, stealPts:1, steal:true, opts:true, src:()=>D.intruso,
              p:'2 punti · rubata: 1 punto · 4 domande (max 8)',
              r:'Quattro nomi, uno non c\'entra. A prenotazione. Se sbagli, l\'altra squadra può scegliere tra le tre opzioni rimaste, ma la rubata vale solo 1 punto.'},
  filo:      {t:'Il filo rosso', tag:'Novita', mech:'buzz', n:3, pts:3, steal:true, filo:true, src:()=>D.filo,
              p:'3 punti · rubata: 3 punti · 3 domande (max 9)',
              r:'Tre nomi: cosa li unisce? Scrivi il collegamento in poche parole. A prenotazione. In caso di dubbio decide il VAR del conduttore.'},
  crono:     {t:'Cronologia', tag:'Novita', mech:'turni', per:2, pts:3, input:'order', sec:45, src:()=>D.crono,
              p:'3 punti se l\'ordine è tutto giusto · 2 a testa · niente rubate (max 6 a squadra)',
              r:'Quattro eventi da mettere in ordine, dal più vecchio al più recente. Basta un errore e la sequenza non vale.'},
  asta:      {t:'All\'asta', tag:'Novita', mech:'lista', n:1, asta:true, maxBid:12, src:()=>D.aste,
              p:'punti = offerta (max 12) · se fallisci, l\'altra squadra prende metà offerta',
              r:'Un elenco, un\'asta: «ne dico 5», «ne dico 7»… Comincia chi è sotto. Chi offre di più deve dirne almeno quanti ha promesso, con 3 errori in tutto al massimo. Se ce la fa prende tanti punti quanto l\'offerta; se fallisce, l\'altra squadra ne prende la metà (arrotondata per eccesso).'},
  dove:      {t:'Ma dove giocava?', tag:'Novita', mech:'buzz', n:5, pts:2, steal:true, src:()=>D.dove,
              p:'2 punti · rubata: 2 punti · 5 domande (max 10)',
              r:'Un giocatore e una stagione: in quale squadra giocava? A prenotazione. Se sbagli, l\'altra squadra può rispondere. Omaggio al libro di Giuseppe Pastore.'},
  spareggio: {t:'Spareggio', tag:'Pastore', mech:'buzz', n:1, pts:1, steal:true, special:true, key:'secche', src:()=>D.secche,
              p:'1 punto · si ripete finché qualcuno risponde giusto',
              r:'Parità! Una domanda secca a prenotazione: chi risponde giusto vince la partita.'}
};
const ICON = {secche:'⚡', dettaglio:'🎬', identikit:'🕵️', formazione:'📋', rigori:'🥅', dinne:'🗣️', carriera:'🧭', ncs:'🏙️', multipla:'🔢',
  scrivi:'✍️', titolari:'👥', sopra:'↕️', intruso:'🚫', filo:'🧵', crono:'⏳', asta:'💰', dove:'📍', spareggio:'⚔️'};
const TAGNAME = {Pastore:'Sfida Pastore', Torneo:'Sfida Pastore · Torneo', Novita:'Novità'};
const PLAYABLE = Object.keys(M).filter(k => !M[k].special);

/* scelta delle domande: mai una domanda già uscita finché nell'archivio ce ne sono di nuove.
   Il livello scelto decide solo l'ordine di preferenza:
   «Di Pastore» = prima quelle prese dalle puntate (pastore:1), poi le difficili (dif:1), poi le altre;
   «Difficili» = prima le difficili; «Facili» = prima le facili; «Miste» = tutte alla pari.
   Quando le domande di un livello finiscono si passa alle altre invece di ripetere le stesse. */
function pick(pool, n, key){
  const liv = (S && S.cfg && S.cfg.liv) || 'tutte';
  const tier = liv === 'pastore' ? (x => x.pastore ? 0 : x.dif ? 1 : 2)
             : liv === 'difficili' ? (x => x.dif ? 0 : 1)
             : liv === 'facili' ? (x => x.dif ? 1 : 0)
             : (() => 0);
  return pickFrom(pool, n, key, tier);
}
/* impronta di una domanda: il testo da solo non basta, perché in Cronologia e in Sopra o sotto
   molte domande hanno lo stesso testo e cambiano solo eventi o nomi */
function qid(key, x){
  const s = [x.q || x.title || x.a, x.o && x.o.join('/'), x.ev && x.ev.map(e => e[0]).join('/'), x.clues && x.clues[0], x.clubs && x.clubs.join('/')].filter(Boolean).join('|');
  let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0;
  return key + ':' + h.toString(36) + s.length.toString(36);
}
function pickFrom(pool, n, key, tier){
  if (n <= 0 || !pool.length) return [];
  let used = {}; try { used = JSON.parse(localStorage.getItem('sc_usate2')||'{}'); } catch(e){}
  const id = x => qid(key, x);
  const order = list => shuffle(list).sort((x, y) => tier(x) - tier(y));   /* sort è stabile: dentro ogni fascia resta casuale */
  let fresh = order(pool.filter(x => !used[id(x)]));
  if (fresh.length < n) {
    /* archivio finito: si ricomincia da capo, ma prima si usano le ultime domande nuove rimaste */
    const left = new Set(fresh);
    pool.forEach(x => delete used[id(x)]);
    fresh = fresh.concat(order(pool.filter(x => !left.has(x))));
  }
  const out = fresh.slice(0, n);
  out.forEach(x => used[id(x)] = 1);
  try { localStorage.setItem('sc_usate2', JSON.stringify(used)); localStorage.removeItem('sc_usate'); } catch(e){}
  return shuffle(out);
}
/* una manche entra in partita solo se ha abbastanza domande */
function enough(k){
  const d = M[k];
  if (d.cats) return Object.values(D.ncs).every(a => a.length >= d.per);
  return (d.src() || []).length >= (d.n || d.per * 2 || 1);
}

/* ---------------- motore (solo conduttore) ---------------- */
let msgSeq = 0;
function msg(text, kind='info'){ S.msg = {id:++msgSeq, text, kind}; }
function addScore(side, d){ S.sides[side].score += d; }
function trailing(){
  const [a,b] = [S.sides[0].score, S.sides[1].score];
  if (a !== b) return a < b ? 0 : 1;
  S.tieStart = 1 - (S.tieStart ?? 1); return S.tieStart;
}
function nextPlayer(side){
  const sd = S.sides[side]; const p = sd.players.length ? sd.players[sd.rot % sd.players.length] : null; sd.rot++; return p;
}
function tf(){ return S.cfg.tempo === 'lento' ? 1.6 : 1; }
function setDL(sec, fn, always){
  clearDL();
  if (S.cfg.tempo === 'off' && !always) return;
  const ms = sec * 1000 * tf();
  S.dl = {end: Date.now() + ms, tot: ms};
  timer = setTimeout(() => { timer = null; S.dl = null; fn(); sync(); }, ms);
}
function clearDL(){ if (timer) clearTimeout(timer); timer = null; if (S) S.dl = null; }
const mech = () => MECH[H.m.d.mech];

function newGame(){
  const ids = shuffle(PLAYABLE.filter(k => (S.cfg.nuove || M[k].tag !== 'Novita') && enough(k))).slice(0, S.cfg.n);
  const first = ids.includes('secche') ? ['secche'] : [], last = ids.includes('dinne') ? ['dinne'] : [];
  S.order = [...first, ...ids.filter(k => k !== 'secche' && k !== 'dinne'), ...last];
  S.sides.forEach(s => { s.score = 0; s.rot = 0; });
  S.mi = 0; S.winner = null;
  startManche(S.order[0]);
}
function startManche(id){
  clearDL();
  const d = M[id];
  H = {m:{id, d}};
  S.phase = 'mintro';
  S.m = {id, t:d.t, tag:d.tag, r:d.r, p:d.p, k:S.mi+1, of:S.order.length, special:!!d.special, v:null};
}
function endManche(){
  clearDL();
  const id = H.m.id;
  if (id === 'spareggio') return finale();
  S.phase = 'mend';
}
function nextManche(){
  S.mi++;
  if (S.mi < S.order.length) startManche(S.order[S.mi]); else finale();
}
function finale(){
  const [a,b] = [S.sides[0].score, S.sides[1].score];
  if (a === b) { startManche('spareggio'); S.m.k = 'Extra'; return; }
  S.winner = a > b ? 0 : 1;
  S.phase = 'over';
}

const MECH = {};
/* ----- A PRENOTAZIONE (domande secche, dettaglio, identikit, carriera, intruso, filo rosso) ----- */
MECH.buzz = {
  begin(){ const d = H.m.d; H.items = pick(d.src(), d.n, d.key || H.m.id); H.i = -1; this.next(); },
  next(){
    const d = H.m.d; H.i++;
    if (H.i >= H.items.length) return endManche();
    const it = H.items[H.i];
    const v = {kind:'buzz', i:H.i+1, n:H.items.length, buzz:null, locked:[false,false], reveal:null, last:null, wrongOpt:[], tries:[]};
    if (d.prog) {
      v.prog = d.prog; v.tot = it[d.prog].length; v.clues = [it[d.prog][0]];
      v.q = d.prog === 'clubs' ? 'Di chi è questa carriera?' : 'Chi è?';
      v.pts = v.tot;
    } else {
      v.q = it.q; v.pts = d.pts;
      if (d.opts) v.opts = it.o;
      if (d.filo) v.q = it.q; v.filo = !!d.filo;
    }
    S.m.v = v; this.arm();
  },
  arm(){
    const v = S.m.v, d = H.m.d;
    if (d.prog) {
      if (v.clues.length < v.tot) setDL(7, () => this.clue());
      else setDL(10, () => this.reveal(null));
    } else setDL(v.locked[0] || v.locked[1] ? 15 : 25, () => this.reveal(null));
  },
  clue(){
    const v = S.m.v; if (!v || v.reveal || v.buzz !== null) return;
    const all = H.items[H.i][H.m.d.prog];
    if (v.clues.length < all.length) { v.clues.push(all[v.clues.length]); v.pts = v.tot - v.clues.length + 1; this.arm(); }
    else this.reveal(null);
  },
  act(side, a){
    const v = S.m.v; if (!v || v.reveal) return;
    const d = H.m.d, it = H.items[H.i];
    if (a.t === 'buzz') {
      if (v.buzz !== null || v.locked[side]) return;
      v.buzz = side; v.who = nextPlayer(side);
      msg(`${sideName(side)} si prenota!`, 'buzz');
      setDL(d.opts ? 12 : 20, () => this.wrong(side, 'Tempo scaduto'));
      return;
    }
    if (v.buzz !== side) return;
    if (a.t === 'pass') return this.wrong(side, 'Passa', true);
    let ok;
    if (d.opts) { if (a.t !== 'opt' || v.wrongOpt.includes(a.i)) return; ok = a.i === it.c; if (!ok) v.wrongOpt.push(a.i); v.last = {side, text:it.o[a.i], ok}; }
    else {
      const txt = String(a.text||'').slice(0,80);
      ok = d.filo ? it.k.some(g => g.every(w => norm(txt).includes(norm(w)))) : isMatch(txt, it);
      v.last = {side, text:txt, ok};
    }
    if (ok) {
      addScore(side, v.pts); msg(`Giusto! +${v.pts} a ${sideName(side)}`, 'ok'); this.reveal(side);
    } else { if (!d.opts && v.last.text.trim()) v.tries.push({side, text:v.last.text, pts:v.pts}); this.wrong(side, 'Sbagliato'); }
  },
  wrong(side, why, passed){
    const v = S.m.v, d = H.m.d;
    if (!v || v.reveal || v.buzz !== side) return;
    if (!passed && d.pen) addScore(side, -d.pen);
    v.locked[side] = true; v.buzz = null;
    if (d.stealPts && !v.locked[1-side]) v.pts = d.stealPts;
    msg(`${why}: ${sideName(side)} è fuori${v.locked[1-side] ? '' : ', tocca a ' + sideName(1-side)}`, passed ? 'info' : 'ko');
    if (v.locked[0] && v.locked[1]) return this.reveal(null);
    this.arm();
  },
  reveal(by){
    clearDL(); const v = S.m.v, it = H.items[H.i];
    v.buzz = null;
    v.reveal = {a: H.m.d.opts ? it.o[it.c] : it.a, n: it.n || (H.m.d.prog==='clubs' ? it.clubs.join(' → ') : ''), by, correctOpt: H.m.d.opts ? it.c : null};
    if (H.m.d.prog) v.clues = H.items[H.i][H.m.d.prog];
    if (by === null) msg('Nessuno ci è arrivato', 'info');
  },
  skip(){ const v = S.m.v; if (v && !v.reveal) this.reveal(null); },
  done(){ return S.m.v && S.m.v.reveal; }
};

/* ----- A TURNO (multipla, sopra/sotto, come si scrive, cronologia, nomi-città-stadi) ----- */
MECH.turni = {
  begin(){
    const d = H.m.d; H.q = []; H.qi = -1;
    if (d.cats) { H.first = trailing(); H.round = 0; S.m.v = {kind:'choose', side:H.first, cats:Object.keys(D.ncs), used:[]}; return; }
    const items = pick(d.src(), d.per * 2, H.m.id), first = trailing();
    items.forEach((it, i) => H.q.push({side: i % 2 === 0 ? first : 1 - first, it}));
    this.next();
  },
  choose(side, cat){
    const v = S.m.v; if (!v || v.kind !== 'choose' || v.side !== side || v.used.includes(cat) || !D.ncs[cat]) return;
    v.used.push(cat); H.used = v.used;
    pick(D.ncs[cat], H.m.d.per, 'ncs-' + cat).forEach(it => H.q.push({side, it, cat}));
    msg(`${sideName(side)} sceglie ${cat}`, 'info');
    this.next();
  },
  next(){
    const d = H.m.d; H.qi++;
    if (H.qi >= H.q.length) {
      if (d.cats && H.round === 0) { H.round = 1; H.qi--; S.m.v = {kind:'choose', side:1-H.first, cats:Object.keys(D.ncs), used:H.used}; clearDL(); return; }
      return endManche();
    }
    const {side, it, cat} = H.q[H.qi];
    const v = {kind:'turni', side, who:nextPlayer(side), i:H.qi+1, n:H.q.length, q:it.q, input:d.input, pts:d.pts, reveal:null, cat};
    if (d.input === 'opt') v.opts = it.o;
    if (d.input === 'spell') { v.pron = it.pron; v.letters = lettersOf(it.a); }
    if (d.input === 'order') { H.ev = shuffle(it.ev); v.ev = H.ev.map(e => e[0]); }
    S.m.v = v;
    setDL(d.sec || (d.input === 'spell' ? 40 : 30), () => this.act(side, {t:'timeout'}));
  },
  act(side, a){
    const v = S.m.v; if (!v) return;
    if (a.t === 'choose') return this.choose(side, a.cat);
    if (v.kind !== 'turni' || v.reveal || v.side !== side) return;
    const d = H.m.d, it = H.q[H.qi].it;
    let ok = false, given = '';
    if (a.t === 'timeout' || a.t === 'pass') { given = a.t === 'pass' ? '(passo)' : '(tempo scaduto)'; }
    else if (d.input === 'opt') { if (a.t !== 'opt') return; ok = a.i === it.c; given = it.o[a.i]; v.chosen = a.i; }
    else if (d.input === 'order') { if (a.t !== 'order' || !Array.isArray(a.o) || a.o.length !== H.ev.length) return;
      const yrs = a.o.map(i => H.ev[i] ? H.ev[i][1] : -1); ok = yrs.every((y, i) => i === 0 || y >= yrs[i-1]); given = a.o.map(i => H.ev[i][0]).join(' → '); }
    else if (d.input === 'spell') { given = String(a.text||'').slice(0,60); ok = [it.a, ...(it.alt||[])].some(x => spell(x) === spell(given)); }
    else { given = String(a.text||'').slice(0,80); ok = isMatch(given, it); }
    clearDL();
    let ans = it.a;
    if (d.input === 'opt') ans = it.o[it.c];
    if (d.input === 'order') ans = [...it.ev].sort((x,y) => x[1]-y[1]).map(e => `${e[0]} (${e[1]})`).join(' → ');
    v.reveal = {a: ans, n: it.n || '', ok, given, correctOpt: d.input === 'opt' ? it.c : null, typed: (d.input === 'text' || d.input === 'spell') && a.t === 'ans' && !!given.trim()};
    if (ok) { addScore(side, d.pts); msg(`Giusto! +${d.pts} a ${sideName(side)}`, 'ok'); }
    else msg(`${a.t === 'timeout' ? 'Tempo scaduto' : 'Sbagliato'} per ${sideName(side)}`, 'ko');
  },
  skip(){ const v = S.m.v; if (v && v.kind === 'turni' && !v.reveal) this.act(v.side, {t:'pass'}); },
  done(){ return S.m.v && S.m.v.kind === 'turni' && S.m.v.reveal; }
};

/* ----- ELENCHI (formazione, calci di rigore, dinne 20, titolari, asta) ----- */
MECH.lista = {
  begin(){ const d = H.m.d; H.lists = pick(d.src(), d.n, H.m.id); H.li = -1; this.nextList(); },
  nextList(){
    const d = H.m.d; H.li++;
    if (H.li >= H.lists.length) return endManche();
    const L = H.lists[H.li];
    H.slots = L.slots.map(asItem);
    const v = {kind:'lista', title:L.title, known:L.known || null, li:H.li+1, ln:H.lists.length,
      slots:H.slots.map(s => ({label:s.label || '', f:null})), target:L.target || H.slots.length, count:0,
      turn:trailing(), misses:[0,0], out:[false,false], last:null, reveal:false};
    if (d.asta) { v.asta = {phase:'bid', bid:0, by:null, turn:v.turn, max:Math.min(H.slots.length, d.maxBid || 99), size:H.slots.length}; v.target = null; }
    v.who = nextPlayer(v.turn);
    S.m.v = v; this.arm();
  },
  arm(){
    const v = S.m.v;
    if (v.asta && v.asta.phase === 'bid') return setDL(25, () => { if (v.asta.bid === 0) this.act(v.asta.turn, {t:'bid', n:1}); else this.act(v.asta.turn, {t:'fold'}); });
    setDL(25, () => this.act(v.turn, {t:'guess', text:'', timeout:true}));
  },
  act(side, a){
    const v = S.m.v; if (!v || v.kind !== 'lista' || v.reveal) return;
    if (v.asta && v.asta.phase === 'bid') {
      const A = v.asta; if (A.turn !== side) return;
      if (a.t === 'bid') { const n = Math.floor(+a.n); if (!(n > A.bid && n <= A.max)) return;
        A.bid = n; A.by = side; msg(`${sideName(side)}: «ne dico ${n}!»`, 'buzz');
        if (n === A.max) return this.startPlay(side);
        A.turn = 1 - side; v.who = nextPlayer(A.turn); return this.arm(); }
      if (a.t === 'fold') { if (A.bid === 0) return; msg(`${sideName(side)} lascia: tocca a ${sideName(A.by)} dirne ${A.bid}`, 'info'); return this.startPlay(A.by); }
      return;
    }
    if (a.t === 'pass') a = {t:'guess', text:''};
    if (a.t !== 'guess' || v.turn !== side || v.out[side]) return;
    const text = String(a.text||'').slice(0,60);
    let hit = -1, dup = false;
    if (text.trim()) {
      const exact = i => [H.slots[i].a, ...(H.slots[i].alt || [])].some(x => norm(x) === norm(text));
      hit = v.slots.findIndex((s, i) => !s.f && exact(i));
      /* un nome già detto per intero resta «già detto»: non vale per un altro elemento che finisce con la stessa parola (Congo / RD Congo) */
      if (hit < 0) dup = v.slots.some((s, i) => s.f && exact(i));
      if (hit < 0 && !dup) hit = v.slots.findIndex((s, i) => !s.f && isMatch(text, H.slots[i]));
      if (hit < 0 && !dup) dup = v.slots.some((s, i) => s.f && isMatch(text, H.slots[i]));
    }
    if (hit >= 0) {
      v.slots[hit].f = {side, a:H.slots[hit].a}; v.count++; if (!v.asta) v.misses[side] = 0;
      if (!v.asta) addScore(side, 1);
      v.last = {side, text, ok:true, a:H.slots[hit].a};
      msg(`Giusto: ${H.slots[hit].a}${v.asta ? '' : ' (+1)'}`, 'ok');
    } else {
      v.misses[side]++;
      v.last = {side, text: text || (a.timeout ? '(tempo scaduto)' : '(passo)'), ok:false, dup};
      const lim = v.asta ? 3 : 2;
      if (v.misses[side] >= lim) v.out[side] = true;
      msg(dup ? `«${text}» è già stato detto!` : `${text ? 'No' : 'Niente'}${v.out[side] ? `: ${sideName(side)} è fuori` : ''}`, 'ko');
    }
    if (v.asta) {
      if (v.count >= v.asta.bid) return this.finishAsta(true);
      if (v.out[side]) return this.finishAsta(false);
      return this.arm();
    }
    if (v.count >= v.target || v.slots.every(s => s.f) || (v.out[0] && v.out[1])) return this.reveal();
    const o = 1 - side; v.turn = v.out[o] ? side : o; v.who = nextPlayer(v.turn);
    this.arm();
  },
  startPlay(side){ const v = S.m.v; v.asta.phase = 'play'; v.turn = side; v.target = v.asta.bid; v.misses = [0,0]; this.arm(); },
  finishAsta(ok){
    const v = S.m.v, A = v.asta, s = A.by;
    if (ok) { addScore(s, A.bid); msg(`Promessa mantenuta! +${A.bid} a ${sideName(s)}`, 'ok'); }
    else { const p = Math.ceil(A.bid / 2); addScore(1 - s, p); msg(`${sideName(s)} non ce la fa: +${p} a ${sideName(1-s)}`, 'ko'); }
    A.result = ok; this.reveal(true);
  },
  reveal(quiet){
    clearDL(); const v = S.m.v; v.reveal = true;
    v.slots.forEach((s, i) => { if (!s.f) s.miss = H.slots[i].a; });
    if (!quiet) msg('Fine elenco', 'info');
  },
  skip(){ const v = S.m.v; if (!v || v.reveal) return; if (v.asta) { v.asta.result = null; msg('Asta annullata dal conduttore: nessun punto', 'info'); return this.reveal(true); } this.reveal(); },
  done(){ return S.m.v && S.m.v.reveal; },
  next(){ this.nextList(); }
};
MECH.turni.nextItem = MECH.turni.next;

/* azioni dei giocatori (arrivano dalla tastiera locale o dalla rete) */
function act(side, a){
  if (!S || S.phase !== 'play' || (side !== 0 && side !== 1)) return;
  mech().act(side, a); sync();
}
/* VAR: il conduttore convalida una risposta che la correzione automatica ha scartato */
function varOk(k){
  const v = S.m && S.m.v; if (!v || S.phase !== 'play') return;
  if (v.kind === 'buzz' && v.reveal && v.tries[k] && !v.tries[k].var) {
    const t = v.tries[k]; t.var = true; addScore(t.side, t.pts);
    msg(`VAR: «${t.text}» era giusta, +${t.pts} a ${sideName(t.side)}`, 'ok');
  }
  if (v.kind === 'turni' && v.reveal && !v.reveal.ok && !v.reveal.var && v.reveal.typed) {
    v.reveal.var = true; v.reveal.ok = true;
    addScore(v.side, v.pts); msg(`VAR: risposta convalidata, +${v.pts} a ${sideName(v.side)}`, 'ok');
  }
}
/* comandi del conduttore */
function ctl(a){
  if (!S) return;
  switch (a.t) {
    case 'begin': if (S.phase === 'mintro') { S.phase = 'play'; mech().begin(); } break;
    case 'next':
      if (S.phase === 'mend') nextManche();
      else if (S.phase === 'play' && mech().done()) { if (H.m.d.mech === 'lista') MECH.lista.nextList(); else mech().next(); }
      break;
    case 'skip': if (S.phase === 'play') mech().skip(); break;
    case 'clue': if (S.phase === 'play' && H.m.d.prog) MECH.buzz.clue(); break;
    case 'var': varOk(a.k); break;
    case 'adj': S.sides[a.s].score += a.d; msg(`VAR: ${a.d > 0 ? '+' : ''}${a.d} a ${sideName(a.s)}`, 'info'); break;
    case 'end': clearDL(); finale(); break;
    case 'again': newGame(); break;
  }
  sync();
}

/* ---------------- rete ---------------- */
function sync(){
  if (!S) return render();
  S.now = Date.now();
  if (ROLE === 'host') {
    const pkt = {t:'state', s:S};
    for (const c of conns.values()) if (c.open) try { c.send(pkt); } catch(e){}
  }
  render();
}
function randCode(){ const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s=''; for (let i=0;i<5;i++) s += ch[Math.random()*ch.length|0]; return s; }
/* Indirizzo del gioco pubblicato: se la stanza nasce da questo PC, gli amici entrano da qui */
const SITO_PUBBLICO = 'https://antonio129426-cloud.github.io/sfida-calcio/';
const isLocalPage = () => /^(localhost|127\.|192\.168\.|10\.)/.test(location.hostname) || location.protocol === 'file:';
function inviteLink(){ return (isLocalPage() && SITO_PUBBLICO ? SITO_PUBBLICO : location.origin + location.pathname) + '?stanza=' + roomCode; }

function startHost(){
  if (!window.Peer) { alert('Non riesco a caricare il modulo online (PeerJS). Controlla la connessione a Internet.'); return; }
  ROLE = 'host'; roomCode = randCode(); netState = 'Creo la stanza…';
  S = {phase:'lobby', cfg:{n:7, nuove:true, tempo:'normale', liv:'pastore'}, sides:[{name:'Squadra Azzurra', players:[], score:0, rot:0},{name:'Squadra Rossa', players:[], score:0, rot:0}],
       players:[], hostName:'Conduttore'};
  ME = {pid:'host', side:null};
  peer = new Peer(PREFIX + roomCode, {debug:1});
  peer.on('open', () => { netState = ''; render(); });
  peer.on('error', e => {
    if (e.type === 'unavailable-id') { peer.destroy(); return startHost(); }
    netState = 'Errore di rete: ' + e.type + '. ' + (e.type === 'network' || e.type === 'server-error' ? 'Riprovo…' : '');
    render();
  });
  peer.on('disconnected', () => { netState = 'Connessione al servizio persa, riprovo…'; render(); setTimeout(() => { try { peer.reconnect(); } catch(e){} }, 2000); });
  peer.on('connection', c => {
    c.on('open', () => { c.send({t:'state', s:S}); });
    c.on('data', d => onClientMsg(c, d));
    c.on('close', () => { for (const [pid, cc] of conns) if (cc === c) { conns.delete(pid); const p = S.players.find(p => p.id === pid); if (p) p.online = false; } sync(); });
  });
  VIEW = 'game'; render();
}
function onClientMsg(c, d){
  if (!d || typeof d !== 'object') return;
  if (d.t === 'join') {
    const cid = String(d.cid||'').slice(0,40), name = String(d.name||'Giocatore').trim().slice(0,20) || 'Giocatore', side = d.side === 1 ? 1 : 0;
    if (!cid) return;
    let p = S.players.find(p => p.id === cid);
    if (p) { p.name = name; p.side = side; p.online = true; } else { p = {id:cid, name, side, online:true}; S.players.push(p); }
    conns.set(cid, c); c.pid = cid;
    refreshTeams();
    c.send({t:'you', pid:cid, side});
    if (S.phase === 'lobby') msg(`${name} è entrato in ${sideName(side)}`, 'info');
    return sync();
  }
  if (d.t === 'act' && c.pid) {
    const p = S.players.find(p => p.id === c.pid); if (!p) return;
    act(p.side, d.a || {});
  }
}
function refreshTeams(){
  if (ROLE !== 'host') return;
  [0,1].forEach(i => {
    const names = S.players.filter(p => p.side === i).map(p => p.name);
    if (ME.side === i) names.unshift(S.hostName);
    S.sides[i].players = names;
  });
}
function cid(){ let c = sessionStorage.getItem('sc_cid'); if (!c) { c = Math.random().toString(36).slice(2,12); sessionStorage.setItem('sc_cid', c); } return c; }
let joinInfo = null, retryT = null;
function startClient(code){
  ROLE = 'client'; roomCode = code.toUpperCase(); VIEW = 'game';
  try { const j = JSON.parse(sessionStorage.getItem('sc_join')||'null'); if (j && j.room === roomCode) joinInfo = {name:j.name, side:j.side}; } catch(e){}
  netState = 'Mi collego alla stanza ' + roomCode + '…'; render();
  if (!window.Peer) { netState = 'Non riesco a caricare il modulo online (PeerJS). Controlla Internet e ricarica.'; return render(); }
  peer = new Peer({debug:1});
  peer.on('open', connectHost);
  peer.on('error', e => {
    netState = e.type === 'peer-unavailable' ? 'Stanza ' + roomCode + ' non trovata: il conduttore ha chiuso la pagina? Riprovo…' : 'Errore di rete: ' + e.type + '. Riprovo…';
    render(); clearTimeout(retryT); retryT = setTimeout(connectHost, 3000);
  });
}
function connectHost(){
  if (hostConn && hostConn.open) return;
  try { if (peer.disconnected) peer.reconnect(); } catch(e){}
  const c = peer.connect(PREFIX + roomCode, {reliable:true, serialization:'json'});
  hostConn = c;
  c.on('open', () => { netState = ''; if (joinInfo) c.send({t:'join', cid:cid(), ...joinInfo}); render(); });
  c.on('data', d => {
    if (d.t === 'state') { S = d.s; clockOffset = Date.now() - S.now; render(); }
    if (d.t === 'you') { ME = {pid:d.pid, side:d.side}; render(); }
  });
  c.on('close', () => { netState = 'Connessione con il conduttore persa, riprovo…'; render(); clearTimeout(retryT); retryT = setTimeout(connectHost, 2500); });
}
function joinAs(name, side){
  joinInfo = {name, side}; localStorage.setItem('sc_nome', name);
  sessionStorage.setItem('sc_join', JSON.stringify({room:roomCode, name, side}));
  if (hostConn && hostConn.open) hostConn.send({t:'join', cid:cid(), name, side});
}
function send(a){
  if (ROLE === 'client') { if (hostConn && hostConn.open) hostConn.send({t:'act', a}); }
  else if (ROLE === 'host') { if (ME.side === 0 || ME.side === 1) act(ME.side, a); }
}
/* chi può fare cosa */
const isCtl = () => ROLE === 'local' || ROLE === 'host';
const canAct = side => ROLE === 'local' || ME.side === side;
function doAct(side, a){ if (ROLE === 'local') act(side, a); else send(a); }

/* ---------------- interfaccia ---------------- */
function h(strings, ...vals){ return strings.reduce((s, x, i) => s + x + (i < vals.length ? vals[i] : ''), ''); }
let toastT = null, lastPhase = null;
function render(){
  // conserva il testo che si sta scrivendo
  const ae = document.activeElement, keep = ae && ae.id ? {id:ae.id, val:ae.value, key:ae.dataset.key, s:ae.selectionStart} : null;
  let html = '';
  if (VIEW === 'home') html = vHome();
  else if (VIEW === 'rules') html = vRules();
  else if (VIEW === 'setup') html = vSetup();
  else if (VIEW === 'game') html = vGame();
  app.innerHTML = html;
  const ph = VIEW === 'game' && S ? S.phase : null;
  if (ph === 'over' && lastPhase !== 'over' && (S.winner === 0 || S.winner === 1)) confetti(S.winner ? ['#ff4b4b', '#ffd23f', '#ffffff'] : ['#2f7cff', '#ffd23f', '#ffffff']);
  lastPhase = ph;
  if (keep) { const el = document.getElementById(keep.id); if (el && el.dataset.key === keep.key && 'value' in el) { el.value = keep.val; el.focus(); try { el.setSelectionRange(keep.s, keep.s); } catch(e){} } }
  const af = document.querySelector('[data-autofocus]'); if (af && (!keep || !document.getElementById(keep.id))) af.focus();
  if (S && S.msg && S.msg.id !== lastMsgId) { lastMsgId = S.msg.id; showToast(S.msg); }
  tick();
}
function showToast(m){
  const t = document.getElementById('toast'); t.innerHTML = `<div class="${m.kind}">${esc(m.text)}</div>`; beep(m.kind);
  clearTimeout(toastT); toastT = setTimeout(() => t.innerHTML = '', 2600);
}
function tick(){
  const bar = document.getElementById('tbar'); if (!bar) return;
  const box = bar.parentElement;
  if (!S || !S.dl) { box.classList.add('hide'); return; }
  box.classList.remove('hide');
  const end = S.dl.end + (ROLE === 'client' ? clockOffset : 0);
  const left = Math.max(0, end - Date.now());
  bar.style.width = (100 * left / S.dl.tot) + '%';
  bar.style.background = left < 5000 ? '#ff6b6b' : '';
}
setInterval(tick, 200);
  window.SfidaPastoreCountQuestions = countQuestions;

function vHome(){
  const nq = countQuestions();
  return h`<div class="wrap">
  <div class="hero">
    <div class="ball" aria-hidden="true">⚽</div>
    <h1 class="logo">Sfida <span>calcio</span></h1>
    <p class="sub">Il quiz da spogliatoio per sfidare gli amici · ispirato a «Sfida Pastore»</p>
    <div class="stats"><span><b>${PLAYABLE.length}</b> manche</span><span><b>${nq}</b> domande</span><span><b>1</b> vincitore</span></div>
  </div>
  <div class="grid2">
    <div class="card col mode"><div class="mode-ic">🏟️</div><h2>In locale</h2><p class="mut">Uno schermo, 1 contro 1 o 2 contro 2. Pulsanti da tastiera: <kbd>A</kbd> e <kbd>L</kbd>.</p>
      <button class="btn y big" onclick="VIEW='setup';render()">Gioca in locale</button></div>
    <div class="card col mode"><div class="mode-ic">🌍</div><h2>Online</h2><p class="mut">Crei la stanza, mandi il link di invito, ognuno gioca dal suo telefono o PC.</p>
      <button class="btn y big" onclick="startHost()">Crea partita online</button>
      <div class="row"><input type="text" id="codice" placeholder="oppure inserisci il codice stanza" style="flex:1;text-transform:uppercase" maxlength="5">
      <button class="btn" onclick="const c=document.getElementById('codice').value.trim();if(c)startClient(c)">Entra</button></div></div>
  </div>
  <div class="center"><button class="btn ghost" onclick="VIEW='rules';render()">📖 Le manche e le regole</button></div>
  ${SCARTATE.length ? `<div class="warn" style="margin-top:16px">Attenzione: ${SCARTATE.length} domand${SCARTATE.length > 1 ? 'e sono state saltate perché scritte' : 'a è stata saltata perché scritta'} in modo incompleto in domande.js (${esc(SCARTATE.slice(0, 6).join(', '))}${SCARTATE.length > 6 ? '…' : ''}). Il gioco funziona lo stesso.</div>` : ''}
  </div>`;
}
function vRules(){
  const cards = PLAYABLE.map(k => `<div class="card"><div class="row" style="justify-content:space-between;flex-wrap:nowrap"><b class="mt"><span class="mi">${ICON[k] || '⚽'}</span>${esc(M[k].t)}</b><span class="tag ${M[k].tag}">${TAGNAME[M[k].tag]}</span></div><p class="mut" style="margin:8px 0 0">${esc(M[k].r)}</p><p class="pts small" style="margin:6px 0 0">Punti: ${esc(M[k].p)}</p></div>`).join('');
  return h`<div class="wrap"><h1 class="logo sm">Le <span>manche</span></h1>
  <div class="card"><p style="margin:0">Ogni partita estrae a caso alcune manche: le domande secche aprono, il «Dinne 20» chiude. Le domande già uscite non tornano finché l'archivio non è finito. Le risposte scritte vengono corrette in automatico (gli errori di battitura piccoli si perdonano). Il conduttore ha il <b>VAR</b> per correggere i punteggi.</p></div>
  <div class="mlist">${cards}</div>
  <p class="center"><button class="btn y" onclick="VIEW='home';render()">← Indietro</button></p></div>`;
}
let SETUP = {fmt:'1v1', names:['Squadra Azzurra','Squadra Rossa'], pl:[['',''],['','']], n:7, nuove:true, tempo:'normale', liv:'pastore'};
function vSetup(){
  const st = SETUP, two = st.fmt === '2v2';
  const team = i => `<div class="card" style="border-color:${i?'var(--b)':'var(--a)'}"><label>Nome squadra</label>
    <input type="text" value="${esc(st.names[i])}" oninput="SETUP.names[${i}]=this.value">
    <label style="margin-top:10px">Giocatore${two?'i':''}</label>
    <input type="text" placeholder="Nome giocatore" value="${esc(st.pl[i][0])}" oninput="SETUP.pl[${i}][0]=this.value">
    ${two ? `<input type="text" style="margin-top:8px" placeholder="Nome secondo giocatore" value="${esc(st.pl[i][1])}" oninput="SETUP.pl[${i}][1]=this.value">` : ''}
    <p class="small mut" style="margin:8px 0 0">Pulsante: <kbd>${i ? 'L' : 'A'}</kbd></p></div>`;
  return h`<div class="wrap"><h1 class="logo sm">Partita <span>in locale</span></h1>
  <div class="card col">
   <div><label>Formato</label><div class="seg">${['1v1','2v2'].map(f => `<button class="${st.fmt===f?'on':''}" onclick="SETUP.fmt='${f}';render()">${f==='1v1'?'1 contro 1':'2 contro 2'}</button>`).join('')}</div></div>
  </div>
  <div class="grid2">${team(0)}${team(1)}</div>
  ${vSettings('SETUP')}
  <div class="row" style="justify-content:space-between"><button class="btn" onclick="VIEW='home';render()">← Indietro</button>
  <button class="btn y big" style="width:auto" onclick="startLocal()">Fischio d'inizio ⚽</button></div></div>`;
}
function vSettings(obj){
  const st = obj === 'SETUP' ? SETUP : S.cfg, set = (k, v) => `${obj === 'SETUP' ? 'SETUP' : 'S.cfg'}.${k}=${v};${obj === 'SETUP' ? 'render()' : 'sync()'}`;
  return `<div class="card grid2">
   <div><label>Numero di manche</label><div class="seg">${[5,7,9].map(n => `<button class="${st.n===n?'on':''}" onclick="${set('n', n)}">${n}</button>`).join('')}</div></div>
   <div><label>Tempo per rispondere</label><div class="seg">${[['normale','Normale'],['lento','Lento'],['off','Senza timer']].map(([k,l]) => `<button class="${st.tempo===k?'on':''}" onclick="${set('tempo', `'${k}'`)}">${l}</button>`).join('')}</div></div>
   <div><label>Domande</label><div class="seg">${[['pastore','Di Pastore'],['difficili','Difficili'],['tutte','Miste'],['facili','Facili']].map(([k,l]) => `<button class="${st.liv===k?'on':''}" onclick="${set('liv', `'${k}'`)}">${l}</button>`).join('')}</div></div>
   <div><label>Manche nuove (Ma dove giocava?, Sopra o sotto, L'intruso, Il filo rosso, Cronologia, All'asta)</label><div class="seg">${[[true,'Sì'],[false,'Solo Sfida Pastore']].map(([k,l]) => `<button class="${st.nuove===k?'on':''}" onclick="${set('nuove', k)}">${l}</button>`).join('')}</div></div>
  </div>`;
}
function startLocal(){
  ROLE = 'local'; ME = {pid:null, side:null};
  const st = SETUP, two = st.fmt === '2v2';
  S = {phase:'mintro', cfg:{n:st.n, nuove:st.nuove, tempo:st.tempo, liv:st.liv, fmt:st.fmt}, players:[],
       sides:[0,1].map(i => ({name:(st.names[i]||'').trim() || ['Squadra Azzurra','Squadra Rossa'][i], players:st.pl[i].slice(0, two?2:1).map(x=>x.trim()).filter(Boolean), score:0, rot:0}))};
  VIEW = 'game'; newGame(); sync();
}

/* punteggi mostrati l'ultima volta: se cambiano, il numero «salta» */
let shownScore = [null, null];
function vScoreboard(active){
  const side = i => { const s = S.sides[i], bump = shownScore[i] !== null && shownScore[i] !== s.score; shownScore[i] = s.score;
    return `<div class="side s${i} ${active===i?'act':''}"><div class="sc ${bump?'bump':''}">${s.score}</div><div style="min-width:0"><div class="nm">${esc(s.name)}</div><div class="pl">${esc(s.players.join(' · ') || '—')}</div></div></div>`; };
  if (S.phase === 'over') return `<div class="sb">${side(0)}<div class="mid"><div class="k">Fischio finale</div><div class="t">🏁 Risultato finale</div></div>${side(1)}</div>`;
  const k = S.m ? (typeof S.m.k === 'number' ? `Manche ${S.m.k}/${S.m.of}` : S.m.k) : '';
  const dots = S.order && S.order.length > 1 ? `<div class="dots">${S.order.map((_, i) => `<i class="${i < S.mi ? 'd' : i === S.mi && S.phase !== 'over' ? 'c' : ''}"></i>`).join('')}</div>` : '';
  return `<div class="sb">${side(0)}<div class="mid"><div class="k">${esc(k)}</div><div class="t">${S.m && ICON[S.m.id] ? ICON[S.m.id] + ' ' : ''}${esc(S.m ? S.m.t : 'Sfida calcio')}</div>${dots}</div>${side(1)}</div>`;
}
function bigScore(){
  return `<div class="big-score"><div><div class="n s0">${S.sides[0].score}</div><b>${esc(S.sides[0].name)}</b></div><div class="vs">–</div><div><div class="n s1">${S.sides[1].score}</div><b>${esc(S.sides[1].name)}</b></div></div>`;
}
function countQuestions(){
  let n = 0;
  for (const k in D) { const x = D[k]; if (Array.isArray(x)) n += x.length; else if (x && typeof x === 'object') for (const c in x) if (Array.isArray(x[c])) n += x[c].length; }
  return n;
}
/* coriandoli per il vincitore */
function confetti(colors){
  const box = document.createElement('div'); box.className = 'confetti';
  for (let i = 0; i < 140; i++) {
    const p = document.createElement('i');
    p.style.left = (Math.random() * 100) + 'vw';
    p.style.background = colors[i % colors.length];
    p.style.animationDuration = (2.6 + Math.random() * 2.4) + 's';
    p.style.animationDelay = (Math.random() * .9) + 's';
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    p.style.width = (6 + Math.random() * 6) + 'px'; p.style.height = (10 + Math.random() * 8) + 'px';
    box.appendChild(p);
  }
  document.body.appendChild(box); setTimeout(() => box.remove(), 6500);
}
function vGame(){
  if (!S) return `<div class="wrap"><div class="card center"><h2>Sfida calcio</h2><p>${esc(netState || 'Caricamento…')}</p></div></div>`;
  const ban = netState ? `<div class="banner">${esc(netState)}</div>` : '';
  if (S.phase === 'lobby') return vLobby() + ban;
  if (ROLE === 'client' && !ME.pid) return vJoin() + ban;
  let body = '', active = null;
  if (S.phase === 'mintro') body = vIntro();
  else if (S.phase === 'mend') body = vMend();
  else if (S.phase === 'over') body = vOver();
  else if (S.phase === 'play') { const r = vPlay(); body = r.html; active = r.active; }
  return `<div class="wrap">${vScoreboard(active)}<div class="card stage">${body}</div>${vCtl()}</div>${ban}`;
}
function vIntro(){
  const m = S.m;
  return `<div class="center intro"><div class="intro-ic">${ICON[m.id] || '⚽'}</div><span class="tag ${m.tag}">${TAGNAME[m.tag]}</span>
    <h2 class="intro-t">${esc(m.t)}</h2>
    <p class="intro-r">${esc(m.r)}</p>
    <p class="chip-pts">${esc(m.p || '')}</p>
    ${isCtl() ? `<button class="btn y big" style="max-width:360px" onclick="ctl({t:'begin'})" data-autofocus>Inizia la manche</button>` : '<p class="mut">Il conduttore sta per iniziare…</p>'}</div>`;
}
function vMend(){
  const nx = S.order[S.mi+1];
  return `<div class="center"><div class="kicker">Fine manche</div><h2 class="intro-t" style="margin-top:4px">${esc(S.m.t)}</h2>
    ${bigScore()}
    <p class="mut">${nx ? 'Prossima: <b>' + (ICON[nx] || '') + ' ' + esc(M[nx].t) + '</b>' : 'Era l\'ultima manche!'}</p>
    ${isCtl() ? `<button class="btn y big" style="max-width:360px" onclick="ctl({t:'next'})" data-autofocus>${nx ? 'Prossima manche' : 'Vai al verdetto'}</button>` : '<p class="mut">In attesa del conduttore…</p>'}</div>`;
}
function vOver(){
  const w = S.winner, sw = S.sides[w], gap = Math.abs(S.sides[0].score - S.sides[1].score);
  const line = gap >= 15 ? 'Partita a senso unico: lezione di calcio.' : gap >= 6 ? 'Vittoria netta, niente da dire.' : gap >= 2 ? 'Partita combattuta fino all\'ultima manche.' : 'Vinta sul filo di lana!';
  return `<div class="center over"><div class="trophy">🏆</div>
   <div class="kicker">Fischio finale</div>
   <h2 class="win s${w}">Vince ${esc(sw.name)}!</h2>
   ${bigScore()}
   <p class="mut">${line}</p>
   ${isCtl() ? `<div class="row" style="justify-content:center"><button class="btn y big" style="max-width:300px" onclick="ctl({t:'again'})">Rivincita</button>
   <button class="btn" onclick="location.href=location.pathname">Torna al menu</button></div>` : '<p class="mut">Grazie di aver giocato!</p>'}</div>`;
}
function vCtl(){
  if (!isCtl() || S.phase !== 'play') return '';
  const v = S.m.v || {}, prog = H && H.m && H.m.d.prog;
  const done = mech().done();
  const adj = i => `<span class="var"><b style="color:${i?'#ff9d9d':'#8fb8ff'}">${esc(S.sides[i].name)}</b><button class="btn sm" onclick="ctl({t:'adj',s:${i},d:-1})">−1</button><button class="btn sm" onclick="ctl({t:'adj',s:${i},d:1})">+1</button></span>`;
  return `<div class="ctl">${done ? `<button class="btn y" onclick="ctl({t:'next'})" id="avanti" data-autofocus>Avanti ▶</button>` : `<button class="btn" onclick="ctl({t:'skip'})">Salta / mostra risposta</button>`}
   ${prog && !done && v.buzz === null ? `<button class="btn" onclick="ctl({t:'clue'})">Prossimo indizio</button>` : ''}
   ${varBtns(v)}<span class="mut small" style="align-self:center">VAR:</span>${adj(0)}${adj(1)}
   <button class="btn sm" onclick="if(confirm('Chiudere la partita e andare al verdetto?'))ctl({t:'end'})">Fine partita</button></div>`;
}
function varBtns(v){
  if (v.kind === 'buzz' && v.reveal) return v.tries.map((t, k) => t.var ? '' : `<button class="btn sm" onclick="ctl({t:'var',k:${k}})">✓ «${esc(t.text)}» era giusta: +${t.pts} a ${esc(sideName(t.side))}</button>`).join('');
  if (v.kind === 'turni' && v.reveal && !v.reveal.ok && !v.reveal.var && v.reveal.typed) return `<button class="btn sm" onclick="ctl({t:'var'})">✓ «${esc(v.reveal.given)}» era giusta${v.pts ? `: +${v.pts} a ${esc(sideName(v.side))}` : ''}</button>`;
  return '';
}
function ansBox(side, key, ph){
  return `<form class="answer" onsubmit="event.preventDefault();const i=document.getElementById('ans');doAct(${side},{t:'${key}',text:i.value});i.value=''">
   <input type="text" id="ans" data-key="${esc(ph.key)}" autocomplete="off" placeholder="${esc(ph.text)}" data-autofocus>
   <button class="btn y">Rispondi</button><button type="button" class="btn" onclick="doAct(${side},{t:'pass'})">Passo</button></form>`;
}
function timerBar(){ return `<div class="timer hide"><i id="tbar"></i></div>`; }
function revealBox(r, label){
  return `<div class="reveal"><div class="r1">${label || 'Risposta'}</div><div class="r2">${esc(r.a)}</div>${r.n ? `<div class="r3">${esc(r.n)}</div>` : ''}</div>`;
}
function waitNote(){ return isCtl() ? '' : '<p class="mut center">In attesa del conduttore…</p>'; }
function vPlay(){
  const v = S.m.v;
  if (!v) return {html:'<p>…</p>'};
  if (v.kind === 'buzz') return vBuzz(v);
  if (v.kind === 'choose') return vChoose(v);
  if (v.kind === 'turni') return vTurni(v);
  if (v.kind === 'lista') return vLista(v);
  return {html:''};
}
function vBuzz(v){
  let x = `<div class="meta"><span>Domanda ${v.i} di ${v.n}</span><span class="pts">vale ${v.pts} punt${v.pts===1?'o':'i'}</span></div>${timerBar()}`;
  if (v.prog === 'clubs') x += `<div class="clubs">${v.clues.map((c,i) => (i?'<b>→</b>':'') + `<span>${esc(c)}</span>`).join('')}</div><div class="q">${esc(v.q)}</div>`;
  else if (v.prog) x += `<div class="q">${esc(v.q)}</div><ol class="clues">${v.clues.map(c => `<li>${esc(c)}</li>`).join('')}</ol>`;
  else x += `<div class="q">${v.filo ? 'Cosa unisce: <span style="color:var(--y)">' + esc(v.q) + '</span>?' : esc(v.q)}</div>`;
  if (v.opts) {
    const can = v.buzz !== null && canAct(v.buzz) && !v.reveal;
    x += `<div class="opts">${v.opts.map((o,i) => { const cls = v.reveal && v.reveal.correctOpt === i ? 'ok' : v.wrongOpt.includes(i) ? 'ko' : '';
      return `<button class="opt ${cls}" ${can && !v.wrongOpt.includes(i) ? `onclick="doAct(${v.buzz},{t:'opt',i:${i}})"` : 'disabled'}><span class="lt">${'ABCD'[i]}</span>${esc(o)}</button>`; }).join('')}</div>`;
  }
  if (v.last && !v.last.ok && !v.opts) x += `<div class="feedback ko">${esc(sideName(v.last.side))}: «${esc(v.last.text || '—')}» ✗</div>`;
  if (v.reveal) {
    x += revealBox(v.reveal, v.reveal.by !== null ? `Risposta — punti a ${esc(sideName(v.reveal.by))}` : 'Risposta');
    if (v.last && v.last.ok && !v.opts) x += `<p class="mut small">Hanno scritto: «${esc(v.last.text)}»</p>`;
    x += waitNote();
  } else if (v.buzz !== null) {
    x += `<div class="who s${v.buzz}">🔔 Risponde ${esc(sideName(v.buzz))}${v.who ? ' (' + esc(v.who) + ')' : ''}</div>`;
    if (canAct(v.buzz) && !v.opts) x += ansBox(v.buzz, 'ans', {key:`b${S.mi}-${v.i}-${v.buzz}-${v.locked}`, text: v.filo ? 'Cosa li unisce?' : 'La tua risposta'});
    else if (canAct(v.buzz)) x += `<button class="btn" onclick="doAct(${v.buzz},{t:'pass'})">Passo</button>`;
  } else {
    const mine = [0,1].filter(s => canAct(s));
    x += `<div class="buzzers ${mine.length===1?'one':''}">${mine.map(s => `<button class="buzzer s${s}" ${v.locked[s]?'disabled':''} onclick="doAct(${s},{t:'buzz'})">🔔 ${esc(sideName(s))}${ROLE==='local' ? `<small>tasto ${s?'L':'A'}</small>` : '<small>prenotati!</small>'}</button>`).join('')}</div>`;
    if (!mine.length) x += '<p class="mut center">Guardi la partita da conduttore.</p>';
  }
  return {html:x, active:v.buzz};
}
function vChoose(v){
  const can = canAct(v.side);
  let x = `<div class="q">${esc(sideName(v.side))} sceglie la categoria</div>`;
  x += `<div class="opts">${v.cats.map(c => `<button class="opt" ${can && !v.used.includes(c) ? `onclick="doAct(${v.side},{t:'choose',cat:'${c}'})"` : 'disabled'} style="${v.used.includes(c)?'opacity:.35':''}">${esc(c)}<br><span class="small mut">${{Nomi:'dal cognome al nome',Città:'dalla squadra alla città',Stadi:'dalla squadra allo stadio'}[c]||''}</span></button>`).join('')}</div>`;
  if (!can) x += '<p class="mut center">In attesa della scelta…</p>';
  return {html:x, active:v.side};
}
function vTurni(v){
  const can = canAct(v.side) && !v.reveal;
  let x = `<div class="meta"><span>${v.cat ? esc(v.cat) + ' · ' : ''}Domanda ${v.i} di ${v.n}</span>${v.pts ? `<span class="pts">vale ${v.pts} punt${v.pts===1?'o':'i'}</span>` : ''}</div>${timerBar()}`;
  x += `<div class="who s${v.side}">Tocca a ${esc(sideName(v.side))}${v.who ? ' (' + esc(v.who) + ')' : ''}</div>`;
  x += `<div class="q">${esc(v.q)}</div>`;
  if (v.input === 'spell') x += `<p style="font-size:22px;margin:0 0 6px">Si pronuncia: <b style="color:var(--y)">${esc(v.pron)}</b></p><p class="mut">${v.letters} lettere in tutto (senza spazi)</p>`;
  if (v.input === 'opt') x += `<div class="opts">${v.opts.map((o,i) => { const cls = v.reveal ? (v.reveal.correctOpt === i ? 'ok' : v.chosen === i ? 'ko' : '') : '';
      return `<button class="opt ${cls}" ${can ? `onclick="doAct(${v.side},{t:'opt',i:${i}})"` : 'disabled'}>${v.opts.length > 2 ? `<span class="lt">${'ABCD'[i]}</span>` : ''}${esc(o)}</button>`; }).join('')}</div>`;
  if (v.input === 'order') {
    const key = `${S.mi}-${v.i}`; if (uiOrderKey !== key) { uiOrder = []; uiOrderKey = key; }
    x += `<div class="ord">${v.ev.map((e,i) => { const pos = uiOrder.indexOf(i);
      return `<button class="opt" ${can && pos < 0 ? `onclick="uiOrder.push(${i});render()"` : 'disabled'}><span class="n ${pos>=0?'on':''}">${pos>=0?pos+1:'·'}</span>${esc(e)}</button>`; }).join('')}</div>`;
    if (can) x += `<div class="row"><button class="btn y" ${uiOrder.length === v.ev.length ? '' : 'disabled'} onclick="doAct(${v.side},{t:'order',o:uiOrder})">Conferma l'ordine</button><button class="btn" onclick="uiOrder=[];render()">Ricomincia</button><button class="btn" onclick="doAct(${v.side},{t:'pass'})">Passo</button></div>`;
  }
  if (can && (v.input === 'text' || v.input === 'spell')) x += ansBox(v.side, 'ans', {key:`t${S.mi}-${v.i}`, text: v.input === 'spell' ? 'Scrivilo qui, lettera per lettera' : 'La tua risposta'});
  if (can && v.input === 'opt') x += `<button class="btn" onclick="doAct(${v.side},{t:'pass'})">Passo</button>`;
  if (!can && !v.reveal) x += `<p class="mut">${esc(sideName(v.side))} sta rispondendo…</p>`;
  if (v.reveal) {
    if (v.input !== 'opt') x += `<div class="feedback ${v.reveal.ok?'ok':'ko'}">${v.reveal.ok ? '✓' : '✗'} «${esc(v.reveal.given || '—')}»</div>`;
    x += revealBox(v.reveal, v.reveal.ok ? 'Esatto!' : 'La risposta giusta');
    x += waitNote();
  }
  return {html:x, active:v.side};
}
function vLista(v){
  const A = v.asta;
  let x = `<div class="meta"><span>${v.ln > 1 ? `Elenco ${v.li} di ${v.ln}` : ''}</span><span class="pts">${A ? (A.phase==='bid' ? 'Asta in corso' : `Promessa: ${A.bid}`) : `Trovati ${v.count} / ${v.target}`}</span></div>${timerBar()}`;
  x += `<div class="q">${esc(v.title)}</div>`;
  if (v.known) x += `<div class="known">${v.known.map(k => `<span>${esc(k)}</span>`).join('')}</div>`;
  const hideSlots = A && A.phase === 'bid';
  const grid = hideSlots ? '' : `<div class="slots">${v.slots.map(s => `<div class="slot ${s.f ? 'f' + s.f.side : s.miss ? 'miss' : ''}"><div class="l">${esc(s.label || '')}</div><div class="v">${s.f ? esc(s.f.a) : s.miss ? esc(s.miss) : '?'}</div></div>`).join('')}</div>`;
  if (hideSlots) x += `<p class="mut">In tutto sono <b>${A.size}</b>. Quanti ne sai dire? (offerta massima ${A.max})</p>`;
  if (A && A.phase === 'bid' && !v.reveal) {
    x += `<div class="who s${A.turn}">Tocca a ${esc(sideName(A.turn))}${v.who ? ' (' + esc(v.who) + ')' : ''}: rilancia o lascia</div>`;
    x += `<p>Offerta attuale: <b class="pts" style="font-size:22px">${A.bid || 'nessuna'}</b>${A.by !== null ? ' di ' + esc(sideName(A.by)) : ''}</p>`;
    if (canAct(A.turn)) x += `<form class="answer" onsubmit="event.preventDefault();doAct(${A.turn},{t:'bid',n:+document.getElementById('bid').value})">
      <input type="number" id="bid" data-key="bid${A.bid}" min="${A.bid+1}" max="${A.max}" value="${Math.min(A.bid+1, A.max)}" style="max-width:120px" data-autofocus>
      <button class="btn y">Ne dico questi!</button>${A.bid ? `<button type="button" class="btn" onclick="doAct(${A.turn},{t:'fold'})">Lascia: fallo tu</button>` : ''}</form>`;
    return {html:x, active:A.turn};
  }
  const lim = A ? 3 : 2;
  x += `<div class="lives">${[0,1].filter(i => !A || i === A.by).map(i => `<span><b class="s${i}">${esc(sideName(i))}</b> ${v.out[i] ? '— fuori' : '❌'.repeat(v.misses[i]) + '⚪'.repeat(lim - v.misses[i])}</span>`).join('')}</div>`;
  if (v.last) x += `<div class="feedback ${v.last.ok?'ok':'ko'}">${esc(sideName(v.last.side))}: «${esc(v.last.text)}» ${v.last.ok ? '✓' : v.last.dup ? '— già detto' : '✗'}</div>`;
  if (v.reveal) {
    if (A) x += `<div class="reveal"><div class="r2">${A.result === true ? `${esc(sideName(A.by))} ne ha detti ${A.bid}: promessa mantenuta!` : A.result === false ? `${esc(sideName(A.by))} non ce l'ha fatta` : 'Asta annullata'}</div></div>`;
    x += grid + waitNote();
  } else {
    x += `<div class="who s${v.turn}">Tocca a ${esc(sideName(v.turn))}${v.who ? ' (' + esc(v.who) + ')' : ''}</div>`;
    if (canAct(v.turn)) x += ansBox(v.turn, 'guess', {key:`l${S.mi}-${v.li}-${v.turn}-${v.count}-${v.misses}`, text:'Un nome'});
    else x += `<p class="mut">${esc(sideName(v.turn))} sta pensando…</p>`;
    x += grid;
  }
  return {html:x, active:v.reveal ? null : v.turn};
}
/* lobby online */
function vLobby(){
  if (ROLE === 'client') {
    if (!ME.pid) return vJoin();
    return `<div class="wrap"><h1 class="logo sm">Stanza <span>${esc(roomCode)}</span></h1>
      <div class="card"><p>Sei dentro come <b>${esc((S.players.find(p=>p.id===ME.pid)||{}).name)}</b> in <b>${esc(sideName(ME.side))}</b>.</p>
      ${vTeams()}<div class="row"><button class="btn" onclick="joinAs(joinInfo.name, ${1-ME.side})">Passa a ${esc(sideName(1-ME.side))}</button></div>
      <p class="mut">Aspetta che il conduttore dia il fischio d'inizio.</p></div></div>`;
  }
  const local = isLocalPage() && !SITO_PUBBLICO;
  const ready = S.sides.every(s => s.players.length > 0);
  return `<div class="wrap"><h1 class="logo sm">Stanza <span>${esc(roomCode)}</span></h1>
   <div class="card col"><b>Link di invito</b><div class="link" id="lnk">${esc(inviteLink())}</div>
    <div class="row"><button class="btn y" onclick="navigator.clipboard.writeText(inviteLink()).then(()=>{S.msg={id:++msgSeq,text:'Link copiato!',kind:'ok'};render()})">Copia link</button>
    ${navigator.share ? `<button class="btn" onclick="navigator.share({title:'Sfida calcio',text:'Ti sfido a Sfida calcio! Entra qui:',url:inviteLink()})">Condividi…</button>` : ''}
    <a class="btn" target="_blank" href="https://wa.me/?text=${encodeURIComponent('Ti sfido a Sfida calcio! Entra qui: ' + inviteLink())}" style="text-decoration:none">WhatsApp</a></div>
    ${local ? `<div class="warn">Il gioco è aperto da questo PC (${esc(location.host || 'file')}): il link funziona solo qui. Per invitare amici da casa loro apri il gioco dal sito pubblicato (vedi «COME PUBBLICARE.txt»).</div>` : ''}
    <p class="mut small" style="margin:0">Codice stanza: <b>${esc(roomCode)}</b> · Tieni aperta questa pagina: sei il conduttore.</p></div>
   <div class="grid2">${[0,1].map(i => `<div class="card" style="border-color:${i?'var(--b)':'var(--a)'}"><label>Nome squadra</label><input type="text" id="tn${i}" data-key="tn${i}" value="${esc(S.sides[i].name)}" onchange="S.sides[${i}].name=this.value.trim()||S.sides[${i}].name;sync()">
     <ul class="plist">${S.sides[i].players.map(n => `<li>${esc(n)}</li>`).join('') || '<li class="mut">nessuno per ora</li>'}</ul></div>`).join('')}</div>
   <div class="card grid2"><div><label>Il tuo nome</label><input type="text" id="hn" data-key="hn" value="${esc(S.hostName)}" onchange="S.hostName=this.value.trim()||'Conduttore';refreshTeams();sync()"></div>
     <div><label>Tu giochi?</label><div class="seg">${[[null,'Solo conduttore'],[0,esc(S.sides[0].name)],[1,esc(S.sides[1].name)]].map(([k,l]) => `<button class="${ME.side===k?'on':''}" onclick="ME.side=${k};refreshTeams();sync()">${l}</button>`).join('')}</div></div></div>
   ${vSettings('S')}
   <div class="row" style="justify-content:space-between"><button class="btn" onclick="if(confirm('Chiudere la stanza?'))location.href=location.pathname">Chiudi stanza</button>
   <button class="btn y big" style="width:auto" ${ready ? '' : 'disabled'} onclick="newGame();sync()">Fischio d'inizio ⚽</button></div>
   ${ready ? '' : '<p class="mut center">Serve almeno un giocatore per squadra.</p>'}</div>`;
}
function vTeams(){ return `<div class="grid2">${[0,1].map(i => `<div><b style="color:${i?'#ff9d9d':'#8fb8ff'}">${esc(S.sides[i].name)}</b><ul class="plist">${S.sides[i].players.map(n => `<li>${esc(n)}</li>`).join('') || '<li class="mut">nessuno</li>'}</ul></div>`).join('')}</div>`; }
function vJoin(){
  return `<div class="wrap"><h1 class="logo sm">Sfida <span>calcio</span></h1>
   <div class="card col"><p style="margin:0">Sei stato invitato nella stanza <b>${esc(roomCode)}</b>${S.phase !== 'lobby' ? ' (la partita è già iniziata)' : ''}.</p>
   <div><label>Il tuo nome</label><input type="text" id="jn" data-key="jn" maxlength="20" value="${esc(localStorage.getItem('sc_nome')||'')}" data-autofocus></div>
   <label>Scegli la squadra</label><div class="grid2">${[0,1].map(i => `<button class="btn ${i?'b':'a'} big" onclick="const n=document.getElementById('jn').value.trim();if(!n){alert('Scrivi il tuo nome');return}joinAs(n,${i})">${esc(S.sides[i].name)}<br><span class="small">${S.sides[i].players.length} giocator${S.sides[i].players.length===1?'e':'i'}</span></button>`).join('')}</div></div>
   ${vTeams()}</div>`;
}

/* tastiera: A e L come pulsanti in locale */
document.addEventListener('keydown', e => {
  if (ROLE !== 'local' || !S || S.phase !== 'play') return;
  if (e.target.tagName === 'INPUT') return;
  const k = e.key.toLowerCase(), v = S.m.v;
  if (v && v.kind === 'buzz' && (k === 'a' || k === 'l')) { e.preventDefault(); act(k === 'a' ? 0 : 1, {t:'buzz'}); }
});


    render();
  };
})();
