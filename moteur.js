'use strict';
let J = null; const $ = i => document.getElementById(i), px = v => parseFloat(v) || 0, minuteurs = [];
/* Langue de la page affichée : les mots du moteur suivent J.langue. Sans elle, tout est en français. */
const EN = { 'Félicitations !': 'Congratulations!', 'Refaire le puzzle': 'Do the puzzle again', 'Code erroné. ': 'Wrong code. ', 'Vérification…': 'Checking…', 'Code de déverrouillage': 'Unlock code', 'Effacer': 'Clear', 'Valider': 'Confirm', 'Entrer': 'Enter', 'Identifiant': 'Username', 'Mot de passe': 'Password', 'Cadenas ouvert !': 'Unlocked!', 'Continuer': 'Continue', 'Refermer': 'Close', 'Ouvrir une fenêtre': 'Open a window', 'Bouton': 'Button', 'Fermer': 'Close', 'Numéro': 'Number', 'Réponse': 'Answer', 'Réponse incorrecte.': 'Wrong answer.', 'Choisissez un mois': 'Choose a month', 'Changer de mois': 'Change month', 'Trois chiffres': 'Three digits', 'Appeler': 'Call', 'Lancer le dé': 'Roll the die', 'Vous': 'You', 'vraie': 'real', 'blanche': 'blank', 'EN ATTENTE.': 'STANDING BY.', 'RIEN.': 'NOTHING.', 'Calculer': 'Compute',
  'Faire demi-tour': 'Turn back', 'Porte de gauche': 'Left door', 'Porte d\'en face': 'Door ahead', 'Porte de droite': 'Right door', 'Mur': 'Wall', 'à gauche': 'left', 'devant': 'ahead', 'à droite': 'right', 'Trois murs pleins.': 'Three solid walls.', 'Retirer': 'Remove', 'Remettre': 'Put back', 'Tourner': 'Rotate', 'Retourner': 'Flip', 'Quatre feuilles transparentes superposées sur une table lumineuse': 'Four transparent sheets stacked on a light table', 'Analyse de la séquence…': 'Analysing the sequence…', 'Recommencer': 'Start over', 'Calcul en cours…': 'Computing…', 'Ce n\'est pas la bonne combinaison.': 'That is not the right combination.', 'Nombre, de 0 à 99': 'Number, from 0 to 99', 'Choisissez maintenant le sens.': 'Now choose the direction.', 'Tapez d\'abord un nombre.': 'Type a number first.', 'Le mécanisme tourne…': 'The mechanism is turning…', 'Le coffre reste fermé.': 'The safe stays shut.', 'Gauche': 'Left', 'Droite': 'Right', '▶ Voir sur YouTube': '▶ Watch on YouTube', 'Vidéo non disponible hors connexion': 'Video not available offline', 'Chargement…': 'Loading…', 'La page n\'a pas pu se charger.': 'The page could not be loaded.', 'Réessayer': 'Try again' };
const enAnglais = () => J?.langue === 'en', tr = t => (enAnglais() && EN[t]) || t, bil = (fr, en) => enAnglais() ? en : fr;
const cree = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) Object.assign(e.style, s); return e; };
const VITESSE = { vel1: 2, vel2: 1.5, vel3: 1, vel4: .67, vel5: .5 };
const ENTREE = { 'fade-in': [1.2, 'cubic-bezier(.39,.575,.565,1)'], 'fade-in-bottom': [.6, 'cubic-bezier(.39,.575,.565,1)'], 'fade-in-top': [.6, 'cubic-bezier(.39,.575,.565,1)'], 'fade-in-left': [.6, 'cubic-bezier(.39,.575,.565,1)'], 'fade-in-right': [.6, 'cubic-bezier(.39,.575,.565,1)'], 'slide-in-top': [.5, 'cubic-bezier(.25,.46,.45,.94)'], 'slide-in-bottom': [.5, 'cubic-bezier(.25,.46,.45,.94)'], 'slide-in-left': [.5, 'cubic-bezier(.25,.46,.45,.94)'], 'slide-in-right': [.5, 'cubic-bezier(.25,.46,.45,.94)'], 'scale-in-center': [.5, 'cubic-bezier(.25,.46,.45,.94)'], 'rotate-in-center': [.6, 'cubic-bezier(.25,.46,.45,.94)'], 'swirl-in-fwd': [.6, 'ease-out'], 'swirl-in-bck': [.6, 'ease'], 'focus-in': [1, 'cubic-bezier(.55,.085,.68,.53)'], 'bounce-in-left': [1.1, 'linear'], 'bounce-in-fwd': [1.1, 'linear'], 'text-flicker-in-glow': [4, 'linear'], rotateInUpRight: [1, 'ease'], rotateInDownLeft: [1, 'ease'] };
const SORTIE = { 'fade-out': [1, 'ease-out'], 'text-blur-out': [1.2, 'cubic-bezier(.55,.085,.68,.53)'], 'flicker-out-1': [2, 'linear'], 'scale-out-center': [.5, 'cubic-bezier(.55,.085,.68,.53)'] };
const BOUCLE = { 'flicker-1': 'flicker-1 2s linear infinite', 'blink-2': 'blink-2 5.8s ease-in-out infinite', 'pulsate-bck': 'pulsate-bck .5s ease-in-out infinite', heartbeat: 'heartbeat 1.5s ease-in-out infinite', rotateright: 'tourne 10s linear infinite', rotateleft: 'tourne 10s linear infinite reverse', 'float-vert': 'float-vert 2s ease-in-out infinite', 'small-buzz': 'small-buzz .8s linear infinite', random: 'hasard 4s ease-in-out infinite' };
const actif = v => v && v !== 'none';

function texte(e) {                                  // texte d'origine : paragraphes, gras, couleurs, surlignage
  const hote = document.createDocumentFragment();
  for (const p of e.Content?.content || []) {
    const d = cree('p'); if (p.attrs?.nodeIndent) d.style.marginLeft = p.attrs.nodeIndent * 40 + 'px';
    const l = p.content || []; let dernier = null;
    for (const n of l) {
      if (n.type === 'hardBreak') { d.append(dernier = cree('br')); continue; }
      if (n.type !== 'text') continue;
      const s = cree('span'); s.textContent = n.text; dernier = s;
      for (const m of n.marks || []) {
        if (m.type === 'bold') s.style.fontWeight = 'bold'; if (m.type === 'italic') s.style.fontStyle = 'italic'; if (m.type === 'underline') s.style.textDecoration = 'underline';
        if (m.type === 'textColor') s.style.color = m.attrs.color; if (m.type === 'textHighlight') s.style.backgroundColor = m.attrs.highlight;
      }
      d.append(s);
    }
    hote.append(d);
  }
  return hote;
}
/* Vidéos : le site cherche d'abord un fichier dans le dossier « videos », nommé d'après l'identifiant de la vidéo.
   S'il n'y est pas, il affiche la vidéo d'origine, qui demande alors une connexion. */
const DISPARUES = ['WiFweqPi5E4', '9i1QAtET0ok'], trouvees = new Map();   // DISPARUES : n'existent plus chez YouTube, on n'affiche rien
const ident = u => (/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:embed\/|watch\?v=)|vimeo\.com\/(?:video\/)?)([\w-]{6,})/.exec(u || '') || [])[1];
async function cherche(id) {
  if (trouvees.has(id)) return trouvees.get(id);
  for (const x of ['mp4', 'webm', 'mp3', 'm4a']) {
    const u = `videos/${id}.${x}`, bon = await new Promise(ok => { const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.onloadedmetadata = () => ok(true); v.onerror = () => ok(false); v.src = u; });
    if (bon) { trouvees.set(id, u); return u; }
  }
  return null;
}
function lecteur(u, q) {
  const v = cree('video'), oui = (...n) => n.some(k => q.get(k) === '1'), debut = parseInt(q.get('start') || q.get('t')) || 0, fin = parseInt(q.get('end')) || 0;
  v.controls = q.get('controls') !== '0'; v.playsInline = true; v.muted = oui('mute', 'muted'); v.src = u;
  const auDebut = () => { if (debut && debut < v.duration) v.currentTime = debut; };   // un extrait déjà coupé commence à zéro
  v.onloadedmetadata = auDebut;
  if (oui('loop')) v.onended = () => { v.currentTime = 0; auDebut(); v.play(); };
  if (fin > debut) v.ontimeupdate = () => { if (v.currentTime >= fin) { v.ontimeupdate = null; v.pause(); } };
  if (oui('autoplay')) { v.autoplay = true; v.play().catch(e => { if (e.name === 'NotAllowedError') v.controls = true; }); }
  return v;
}
function videos(h) {
  h.querySelectorAll('iframe').forEach(i => {
    const id = ident(i.src); if (!id) return;
    const place = cree('div', 'place'); place.style.cssText = i.style.cssText; if (!i.style.width && i.width) Object.assign(place.style, { width: i.width + 'px', height: i.height + 'px' });
    i.replaceWith(place);
    cherche(id).then(u => {
      if (!place.isConnected) return;                                       // la page a changé entre-temps
      if (u) { place.append(lecteur(u, new URL(i.src).searchParams)); return; }
      if (DISPARUES.includes(id)) return;
      const yt = /youtube/.test(i.src);
      if (navigator.onLine && !(yt && location.protocol === 'file:')) { i.style.cssText = 'width:100%;height:100%;border:0'; place.append(i); return; }
      const a = cree('a', 'yt'), t = cree('span'); a.href = yt ? 'https://www.youtube.com/watch?v=' + id : 'https://vimeo.com/' + id; a.target = '_blank'; a.rel = 'noopener';   // YouTube refuse de s'afficher dans un fichier ouvert depuis l'ordinateur
      t.textContent = tr(navigator.onLine ? '▶ Voir sur YouTube' : 'Vidéo non disponible hors connexion'); a.append(t); a.onclick = e => e.stopPropagation(); place.append(a);
    });
  });
}
async function ouvreLien(l) {
  const id = ident(l), u = id && await cherche(id); if (!u) return window.open(l, '_blank', 'noopener');
  const q = new URL(l).searchParams.get('t'); fenetre({ size: 'large', padding: '0', html: `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&start=${parseInt(q) || 0}" width="1000" height="562"></iframe>` });
}
/* Puzzle : les pièces se glissent librement et s'accrochent entre elles quand elles sont voisines. */
/* Le « tac » des pièces : un souffle très bref (le choc) et une note étouffée (le corps), calculés à la volée. */
const TACS = { bois: [1700, 1.1, .011, 430, .022, .5], carton: [800, .8, .016, 190, .034, .75], sec: [3300, 1.4, .006, 980, .010, .3] };   // choc : fréquence, étroitesse, durée ; corps : fréquence, durée, force
let audioPuz = null;
function tac(nom, ctx = audioPuz) {
  if (!ctx) return; const [f, q, d, n, dn, fn] = TACS[nom], t = ctx.currentTime + .004, v = .94 + Math.random() * .12, fort = ctx.createGain(); fort.gain.value = .55; fort.connect(ctx.destination);
  const b = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * .08), ctx.sampleRate), o = b.getChannelData(0); for (let i = 0; i < o.length; i++) o[i] = (Math.random() * 2 - 1) * Math.exp(-i / ctx.sampleRate / d);
  const s = ctx.createBufferSource(), p = ctx.createBiquadFilter(); s.buffer = b; p.type = 'bandpass'; p.frequency.value = f * v; p.Q.value = q; s.connect(p).connect(fort); s.start(t);
  const c = ctx.createOscillator(), g = ctx.createGain(); c.frequency.setValueAtTime(n * v * 1.25, t); c.frequency.exponentialRampToValueAtTime(n * v, t + .012); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(fn, t + .0015); g.gain.setTargetAtTime(0, t + .0015, dn); c.connect(g).connect(fort); c.start(t); c.stop(t + .25);
}
function puzzle(hote, adresse, { colonnes: C, lignes: L, titre, cle }) {
  const LB = px(hote.dataset.l), HB = px(hote.dataset.h), z = cree('div', 'puz'), toile = cree('canvas'), g = toile.getContext('2d'), entete = cree('div', 'puz-titre'), bilan = cree('div', 'puz-fin'), img = new Image();
  toile.setAttribute('role', 'img'); toile.setAttribute('aria-label', bil(`Puzzle de ${C * L} pièces à glisser à la souris ou au doigt`, `Puzzle: drag the ${C * L} pieces with the mouse or a finger`)); entete.textContent = titre; bilan.hidden = true; z.append(toile, entete, bilan); hote.append(z);
  let l, h, lc, hc, etat, chemins, dessins, k = 0, son = 'sec', prise = null, fini = 0, eclat = null, prevu = false, depuis = 0;
  const sauve = () => { try { localStorage['puzzle-' + cle] = JSON.stringify(etat); } catch {} };
  const alea = n => () => { n = n + 0x6D2B79F5 | 0; let t = Math.imul(n ^ n >>> 15, 1 | n); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  function decoupe(c, r, a, b, graine) {              // bords communs à deux pièces : la même courbe, lue dans un sens ou dans l'autre
    const f = alea(graine), m = (a + b) / 2, coin = [], hor = [], ver = [];
    for (let y = 0; y <= r; y++) for (let x = 0; x <= c; x++) coin.push([x * a + (x && x < c ? (f() - .5) * .16 * a : 0), y * b + (y && y < r ? (f() - .5) * .16 * b : 0)]);
    const bord = ([x0, y0], [x1, y1], plat) => {
      if (plat) return [[x0, y0], [x0, y0], [x1, y1], [x1, y1]];
      const s = (f() < .5 ? -1 : 1) * m * (.92 + f() * .16), d = (f() - .5) * .1, dx = x1 - x0, dy = y1 - y0, n = Math.hypot(dx, dy), P = (t, v) => [x0 + dx * t - dy / n * v * s, y0 + dy * t + dx / n * v * s];
      return [P(0, 0), P(.2, -.02), P(.45 + d, -.07), P(.41 + d, .07), P(.38 + d, .15), P(.34 + d, .25), P(.5 + d, .25), P(.66 + d, .25), P(.62 + d, .15), P(.59 + d, .07), P(.55 + d, -.07), P(.8, -.02), P(1, 0)];
    };
    const q = (x, y) => coin[y * (c + 1) + x];
    for (let y = 0; y <= r; y++) for (let x = 0; x < c; x++) hor.push(bord(q(x, y), q(x + 1, y), !y || y === r));
    for (let y = 0; y < r; y++) for (let x = 0; x <= c; x++) ver.push(bord(q(x, y), q(x, y + 1), !x || x === c));
    return { hor, ver };
  }
  const suit = (p, b) => { for (let i = 1; i < b.length; i += 3) p.bezierCurveTo(...b[i], ...b[i + 1], ...b[i + 2]); };
  function prepare() {                                 // une image par pièce, à la finesse de l'écran
    k = Math.min(3, (toile.getBoundingClientRect().width || LB) / LB * (window.devicePixelRatio || 1)); toile.width = Math.round(LB * k); toile.height = Math.round(HB * k);
    const { hor, ver } = decoupe(C, L, lc, hc, etat.graine), marge = .4 * Math.max(lc, hc); chemins = []; dessins = [];
    for (let y = 0; y < L; y++) for (let x = 0; x < C; x++) {
      const p = new Path2D(), haut = hor[y * C + x], bas = hor[(y + 1) * C + x], ga = ver[y * (C + 1) + x], dr = ver[y * (C + 1) + x + 1], ox = x * lc - marge, oy = y * hc - marge;
      p.moveTo(...haut[0]); suit(p, haut); suit(p, dr); suit(p, [...bas].reverse()); suit(p, [...ga].reverse()); p.closePath(); chemins.push(p);
      const feuille = () => { const c = cree('canvas'); c.width = Math.ceil((lc + 2 * marge) * k); c.height = Math.ceil((hc + 2 * marge) * k); const t = c.getContext('2d'); t.setTransform(k, 0, 0, k, -ox * k, -oy * k); return [c, t]; };
      const [c, t] = feuille(), [o, u] = feuille(); t.clip(p); t.drawImage(img, 0, 0, l, h);
      for (const [d, coul] of [[1.1, 'rgba(255,255,255,.42)'], [-1.1, 'rgba(0,0,0,.5)']]) { t.save(); t.translate(d, d); t.lineWidth = 2; t.strokeStyle = coul; t.stroke(p); t.restore(); }
      u.shadowColor = 'rgba(0,0,0,.6)'; u.shadowBlur = 6 * k; u.shadowOffsetY = 2 * k; u.fill(p); dessins.push({ c, o, dx: -marge, dy: -marge });
    }
    fond = cree('canvas'); fond.width = toile.width; fond.height = toile.height; const t = fond.getContext('2d'); t.scale(k, k);
    const d = t.createLinearGradient(0, 0, 0, HB); d.addColorStop(0, '#8d8d8d'); d.addColorStop(1, '#525252'); t.fillStyle = d; t.fillRect(0, 0, LB, HB);
    const m = decoupe(26, 15, LB / 26, HB / 15, 7); for (const [dd, coul] of [[.8, 'rgba(255,255,255,.07)'], [0, 'rgba(0,0,0,.13)']]) { t.save(); t.translate(dd, dd); t.strokeStyle = coul; for (const b of [...m.hor, ...m.ver]) { t.beginPath(); t.moveTo(...b[0]); suit(t, b); t.stroke(); } t.restore(); }
    peins();
  }
  let fond;
  const caseX = i => i % C * lc, caseY = i => Math.floor(i / C) * hc;
  function neuf() {                                    // pièces mélangées, rangées sur les deux côtés
    const o = Array.from({ length: C * L }, (_, i) => i); for (let i = o.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const rangs = Math.ceil(o.length / 6), pasY = (HB - 40 - hc - 12) / (rangs - 1), tas = o.map((i, n) => { const col = n % 6, x = col < 3 ? 8 + col * 58 : LB - 8 - lc - (col - 3) * 58, y = 44 + Math.floor(n / 6) * pasY; return { p: [i], x: x + (Math.random() - .5) * 12 - caseX(i), y: y + (Math.random() - .5) * 14 - caseY(i) }; });
    for (let i = tas.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [tas[i], tas[j]] = [tas[j], tas[i]]; }
    etat = { graine: Math.floor(Math.random() * 1e9), tas, temps: 0, commence: false }; fini = 0; bilan.hidden = true; entete.hidden = false;
  }
  function trace() {
    prevu = false; if (!z.isConnected) return; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fond, 0, 0); let encore = false;
    const pose = (c, x, y) => g.drawImage(c, Math.round(x * k), Math.round(y * k));
    for (const t of etat.tas) {
      const leve = prise?.t === t ? 1 : 0;
      if (fini < 1) { for (const i of t.p) { const d = dessins[i]; pose(d.o, t.x + caseX(i) + d.dx + leve * 2, t.y + caseY(i) + d.dy + leve * 4); } for (const i of t.p) { const d = dessins[i]; pose(d.c, t.x + caseX(i) + d.dx, t.y + caseY(i) + d.dy); } }
      if (eclat?.t === t) { const a = 1 - (performance.now() - eclat.d) / 300; if (a > 0) { encore = true; g.save(); g.setTransform(k, 0, 0, k, t.x * k, t.y * k); g.fillStyle = `rgba(255,255,255,${.35 * a})`; for (const i of eclat.p) g.fill(chemins[i]); g.restore(); } else eclat = null; }
    }
    if (fini) { g.globalAlpha = fini; g.shadowColor = '#000a'; g.shadowBlur = 10 * k; g.drawImage(img, etat.tas[0].x * k, etat.tas[0].y * k, l * k, h * k); g.globalAlpha = 1; g.shadowBlur = 0; }
    if (encore) peins();
  }
  function peins() { if (!prevu) { prevu = true; requestAnimationFrame(trace); } }
  const bornes = t => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const i of t.p) { a = Math.min(a, caseX(i)); b = Math.min(b, caseY(i)); c = Math.max(c, caseX(i) + lc); d = Math.max(d, caseY(i) + hc); } return [a, b, c, d]; };
  function dedans(t) { const [a, b, c, d] = bornes(t), m = 4; t.x = Math.max(m - a, Math.min(LB - m - c, t.x)); t.y = Math.max(m - b, Math.min(HB - m - d, t.y)); }
  const ou = e => { const r = toile.getBoundingClientRect(); return [(e.clientX - r.left) * LB / r.width, (e.clientY - r.top) * HB / r.height]; };
  function sous([x, y]) { for (let n = etat.tas.length - 1; n >= 0; n--) { const t = etat.tas[n]; if (t.p.some(i => g.isPointInPath(chemins[i], x - t.x, y - t.y))) return t; } }
  const enClair = f => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const r = f(); g.restore(); return r; };
  function accroche(t) {                               // colle le groupe posé à ses voisins, de proche en proche
    let colle = false;
    for (let suite = true; suite;) {
      suite = false; const dans = new Set(t.p);
      for (const v of etat.tas) {
        if (v === t || Math.abs(v.x - t.x) > 13 || Math.abs(v.y - t.y) > 13) continue;
        if (!v.p.some(i => (i % C && dans.has(i - 1)) || (i % C < C - 1 && dans.has(i + 1)) || dans.has(i - C) || dans.has(i + C))) continue;
        eclat = { t, d: performance.now(), p: [...t.p, ...v.p] }; if (v.p.length > t.p.length || !colle) { t.x = v.x; t.y = v.y; } t.p.push(...v.p); etat.tas.splice(etat.tas.indexOf(v), 1); suite = colle = true; break;
      }
    }
    if (colle) { tac(son); dedans(t); }
  }
  const duree = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const compte = () => { if (depuis) { etat.temps += (performance.now() - depuis) / 1000; depuis = performance.now(); } };
  function gagne(anime) {
    const t = etat.tas[0], x0 = t.x, y0 = t.y, x1 = (LB - l) / 2, y1 = (HB - h) / 2, d = performance.now(); toile.style.cursor = ''; depuis = 0;
    const pas = () => { if (!z.isConnected) return; const a = anime ? Math.min(1, (performance.now() - d) / 600) : 1, q = a * a * (3 - 2 * a); t.x = x0 + (x1 - x0) * q; t.y = y0 + (y1 - y0) * q; fini = Math.max(.01, a); peins(); if (a < 1) requestAnimationFrame(pas); else sauve(); }; pas();
    bilan.textContent = ''; const f = cree('strong'), a = cree('p'), b = cree('button'); f.textContent = tr('Félicitations !'); a.textContent = bil(`Temps : ${duree(etat.temps)}\nPièces : ${C * L}`, `Time: ${duree(etat.temps)}\nPieces: ${C * L}`); b.textContent = tr('Refaire le puzzle'); b.onclick = e => { e.stopPropagation(); neuf(); sauve(); prepare(); }; bilan.append(f, a, b); bilan.hidden = false; entete.hidden = true;
  }
  toile.onpointerdown = e => {
    if (fini || prise || e.button) return; const p = ou(e), t = enClair(() => sous(p)); if (!t) return; e.preventDefault(); toile.setPointerCapture(e.pointerId);
    try { audioPuz ??= new AudioContext(); if (audioPuz.state !== 'running') audioPuz.resume(); } catch {}   // le navigateur n'autorise le son qu'après un geste
    if (!etat.commence) { etat.commence = true; entete.hidden = true; } if (!depuis) depuis = performance.now();
    etat.tas.push(etat.tas.splice(etat.tas.indexOf(t), 1)[0]); prise = { t, id: e.pointerId, dx: p[0] - t.x, dy: p[1] - t.y }; toile.style.cursor = 'grabbing'; peins();
  };
  toile.onpointermove = e => {
    if (!prise) { if (!fini && e.pointerType === 'mouse') toile.style.cursor = enClair(() => sous(ou(e))) ? 'grab' : ''; return; }
    if (e.pointerId !== prise.id) return; const p = ou(e); prise.t.x = p[0] - prise.dx; prise.t.y = p[1] - prise.dy; dedans(prise.t); peins();
  };
  toile.onpointerup = toile.onpointercancel = e => {
    if (!prise || e.pointerId !== prise.id) return; const { t } = prise; prise = null; toile.style.cursor = 'grab'; accroche(t); compte();
    etat.tas.sort((a, b) => b.p.length - a.p.length);  // les grands morceaux passent dessous, pour ne pas cacher les pièces libres
    if (etat.tas.length === 1) gagne(true); sauve(); peins();
  };
  const taillee = () => { if (!z.isConnected) return removeEventListener('resize', taillee); if (etat) prepare(); };
  img.onload = () => {
    l = 610; h = l * img.naturalHeight / img.naturalWidth; if (h > HB - 50) { h = HB - 50; l = h * img.naturalWidth / img.naturalHeight; } lc = l / C; hc = h / L;
    try { etat = JSON.parse(localStorage['puzzle-' + cle] || 'null'); } catch {}
    if (!etat?.tas || etat.tas.reduce((a, t) => a + t.p.length, 0) !== C * L) neuf(); entete.hidden = etat.commence;
    addEventListener('resize', taillee); prepare(); if (etat.tas.length === 1) gagne(false);
  };
  img.src = adresse; return { set son(v) { son = v; }, get etat() { return etat; }, get cases() { return { lc, hc, l, h, C, L }; } };
}
/* Cadenas : le message est chiffré avec le bon code. Le site ne contient donc ni le code ni le message en clair. */
const codeNet = l => l.map(s => s.normalize('NFC').trim().replace(/\s+/g, ' ').replace(/[’‘]/g, "'").replace(/[‐‑‒–—]/g, '-')).join('\n');
async function essaieCode(c, saisie) {
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(codeNet(saisie)), 'PBKDF2', false, ['deriveKey']);
  const cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: octets(c.sel), iterations: c.tours }, base, { name: 'AES-GCM', length: 128 }, false, ['decrypt']);
  try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, cle, octets(c.message)))); } catch { return null; }
}
/* Après une erreur, il faut attendre avant le prochain essai, même en fermant la fenêtre ou en rechargeant la page. */
const PAUSE = 5, pauses = { lis: k => { try { return +sessionStorage['cad-' + k] || 0; } catch { return pauses[k] || 0; } }, note: k => { const t = Date.now() + PAUSE * 1000; pauses[k] = t; try { sessionStorage['cad-' + k] = t; } catch {} } };
function cadenas(hote, c, fermeture) {
  const z = cree('div', 'cad cad-' + c.theme), avis = cree('div', 'cad-avis'); avis.setAttribute('role', 'status'); z.tabIndex = -1; hote.append(z); let code = '', occupe = false, champs = [], ecran = null;
  const bouton = (t, cl, nom, f) => { const b = cree('button', cl); b.type = 'button'; b.textContent = t; if (nom) b.setAttribute('aria-label', nom); b.onclick = e => { e.stopPropagation(); if (e.detail && c.type === 'chiffres') z.focus({ preventScroll: true }); f(); }; return b; };
  const montreCode = () => { ecran.textContent = code || '\u00a0'; }, ajoute = n => { if (occupe || code.length >= 12) return; if (reste() <= 0) { z.classList.remove('faux'); avis.textContent = ''; } code += n; montreCode(); };
  const reste = () => Math.min(PAUSE, Math.ceil((pauses.lis(c.sel) - Date.now()) / 1000));
  function patiente() {
    const n = reste(), b = z.querySelector('.cad-ok'); if (!z.isConnected || z.classList.contains('ouvert') || !b) return;
    if (n > 0) { b.setAttribute('aria-disabled', 'true'); avis.setAttribute('aria-live', 'off'); avis.textContent = (z.classList.contains('faux') ? tr('Code erroné. ') : '') + bil(`Nouvel essai dans ${n} s`, `Try again in ${n} s`); setTimeout(patiente, 200); }
    else { b.removeAttribute('aria-disabled'); avis.removeAttribute('aria-live'); if (/essai|again/.test(avis.textContent)) avis.textContent = ''; z.classList.remove('faux'); }
  }
  async function teste() {
    const saisie = c.type === 'chiffres' ? [code] : champs.map(x => x.value); if (occupe || reste() > 0 || saisie.some(s => !s.trim())) return; occupe = true; avis.textContent = tr('Vérification…');
    const m = await essaieCode(c, saisie); occupe = false; if (!z.isConnected) return; if (m) return ouvert(m);
    code = ''; if (ecran) montreCode(); z.classList.remove('faux'); z.offsetWidth; z.classList.add('faux'); setTimeout(() => z.classList.remove('faux'), 2500); pauses.note(c.sel); patiente(); if (champs.length) champs[champs.length - 1].select();
  }
  function ferme1() {
    z.textContent = ''; code = ''; champs = []; ecran = null; avis.textContent = ''; z.classList.remove('ouvert', 'faux'); const bas = cree('div', 'cad-bas');
    if (c.type === 'chiffres') {
      const t = cree('div', 'cad-titre'), p = cree('div', 'cad-pave'); t.textContent = tr(c.invite || 'Code de déverrouillage'); ecran = cree('div', 'cad-ecran'); ecran.setAttribute('aria-live', 'polite'); montreCode();
      for (const n of '7894561230') p.append(bouton(n, 'cad-t' + (n === '0' ? ' zero' : ''), '', () => ajoute(n))); z.append(t, ecran, p);
      bas.append(bouton(tr('Effacer'), 'cad-eff', '', () => { if (!occupe) { code = ''; montreCode(); } }), bouton(tr('Valider'), 'cad-ok', '', teste));
    } else {
      for (const nom of c.type === 'duo' ? ['Identifiant', 'Mot de passe'] : ['Mot de passe']) { const l = cree('label', 'cad-champ'), s = cree('span'), i = cree('input'); s.textContent = tr(nom); Object.assign(i, { type: 'text', autocomplete: 'off', spellcheck: false }); i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); i.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') ferme(); if (e.key === 'Enter') { const k = champs.indexOf(i); if (champs[k + 1] && !champs[k + 1].value) champs[k + 1].focus(); else teste(); } }; i.oninput = () => { if (reste() <= 0) { z.classList.remove('faux'); avis.textContent = ''; } }; l.append(s, i); champs.push(i); z.append(l); }
      bas.append(bouton(tr('Valider'), 'cad-ok', '', teste));
    }
    z.append(bas, avis); if (reste() > 0) setTimeout(patiente);
  }
  function ouvert(m) {
    const suite = m.find(p => p?.page)?.page; m = m.filter(p => !p?.page); if (suite && !m.length) return va(suite);   // le bon code peut mener à une page, dont le lien est chiffré avec lui
    z.textContent = ''; z.classList.add('ouvert'); const t = cree('div', 'cad-titre'), n = cree('div', 'cad-note'); t.textContent = tr('Cadenas ouvert !'); t.tabIndex = -1;
    for (const p of m) { const d = cree('p'); for (const x of [].concat(p)) { if (typeof x === 'string') d.append(x); else if (x.lettre) { d.className = 'cad-lettre'; d.append(x.lettre); } else if (x.gras) { const b = cree('b'); b.textContent = x.gras; d.append(b); } else if (x.lien) { const a = cree('a'); a.href = x.lien; a.target = '_blank'; a.rel = 'noopener'; a.textContent = x.texte; d.append(a); } } n.append(d); }
    const bas = cree('div', 'cad-bas'); bas.append(suite ? bouton(tr('Continuer'), 'cad-ok', '', () => va(suite)) : bouton(tr('Refermer'), 'cad-ok', '', fermeture || ferme1)); z.append(t, n, bas); t.focus();
  }
  if (c.type === 'chiffres') { const k = e => { if (!z.isConnected) return removeEventListener('keydown', k); if (z.classList.contains('ouvert') || /INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey) return; if (/^\d$/.test(e.key)) ajoute(e.key); else if (e.key === 'Backspace') { code = code.slice(0, -1); montreCode(); } else if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') teste(); }; addEventListener('keydown', k); }
  ferme1(); return { debut: () => (champs[0] || z).focus({ preventScroll: true }) };
}
/* Objet qui s'écarte au survol. Vitesse 1 : une demi-seconde ; vitesse 10 : dix secondes. */
let souris = null; addEventListener('pointermove', e => { souris = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null; }, { passive: true });
function ecartDe(e) { const c = { fois: 1, vitesse: 1, sens: 'auto', bord: false, disparait: false, reste: 5, ...e.Ecart }; c.duree = Math.round(.5 * 20 ** ((Math.min(10, Math.max(1, c.vitesse)) - 1) / 9) * 10) / 10; return c; }
function trajet(e, c) {
  const a = (parseFloat(/rotate\((-?[\d.]+)deg/.exec(e.Rotation?.Rotatione || '')?.[1]) || 0) * Math.PI / 180, l = px(e.Size?.Width), h = px(e.Size?.Height), L = Math.abs(l * Math.cos(a)) + Math.abs(h * Math.sin(a)), H = Math.abs(l * Math.sin(a)) + Math.abs(h * Math.cos(a)), g = e.IdGroup && J.Groups.find(x => x.Id === e.IdGroup);
  const gauche = px(e.Position?.PositionLeft) + (g ? px(g.Position?.PositionLeft) : 0) + (l - L) / 2, haut = px(e.Position?.PositionTop) + (g ? px(g.Position?.PositionTop) : 0) + (h - H) / 2, place = { droite: 1200 - gauche - L, gauche, haut, bas: 675 - haut - H };
  const sens = c.sens !== 'auto' ? c.sens : place.droite >= c.fois * L || place.gauche < c.fois * L ? 'droite' : 'gauche';   // à droite, ou à gauche si l'objet n'y tient que de ce côté
  let d = c.fois * (sens === 'haut' || sens === 'bas' ? H : L); if (c.bord) d = Math.min(d, Math.max(0, place[sens]));
  const x = { droite: d, gauche: -d }[sens] || 0, y = { bas: d, haut: -d }[sens] || 0; return [x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a)].map(v => Math.round(v * 100) / 100);   // le sens est celui de la page, même si l'objet est tourné
}
function dessine(genre, e) {
  const b = cree('div', 'e'), w = cree('div', 'in'), f = cree('div', 'fx'); w.append(f); b.append(w);
  Object.assign(b.style, { left: px(e.Position?.PositionLeft) + 'px', top: px(e.Position?.PositionTop) + 'px', width: px(e.Size?.Width) + 'px', height: px(e.Size?.Height) + 'px', zIndex: e.ZIndex || 0 });
  if (e.Opacity && +e.Opacity !== 1) f.style.opacity = e.Opacity;
  const r = e.Rotation?.Rotatione; if (r && r !== 'rotate(0deg)') b.style.transform = r;
  if (genre === 'Areas') b.classList.add('zone');
  if (genre === 'Images') { const i = cree('img', 'i'); i.alt = ''; i.draggable = false; i.src = J.adresses[e.Source] || ''; f.append(i); if (e.Frame === 'img-circle') b.classList.add('cercle'); }
  if (genre === 'Svgs') { b.classList.add('svg'); f.innerHTML = J.svgRefs[e.SourceSvg] || ''; (e.Colors || []).forEach((c, i) => { f.querySelectorAll('.color' + (i + 1)).forEach(x => { x.style.fill = c; }); f.querySelectorAll('.trait' + (i + 1)).forEach(x => { x.style.stroke = x.style.color = c; }); }); }
  if (genre === 'Texts') {
    b.classList.add('t'); const c = e.Classes || [], al = (c.find(x => x.startsWith('text-align-')) || '').slice(11);
    Object.assign(f.style, { fontFamily: `${(e.FontFamily || 'Lato').replace(/^([^"].*)$/, '"$1"')}, sans-serif`, fontSize: e.FontSize, lineHeight: e.LineHeight, color: e.Color, textAlign: al || 'left', padding: e.Padding, letterSpacing: px(e.LetterSpacing) ? e.LetterSpacing + 'px' : '', textTransform: c.includes('uppercase') ? 'uppercase' : '' });
    if (e.Shadow) f.style.textShadow = '2px 2px 4px #000a'; if (px(e.Espace)) f.style.setProperty('--espace', px(e.Espace) + 'px'); f.append(texte(e));
  }
  if (genre === 'RichContents') { b.classList.add('rc'); if (e.Puzzle) { f.dataset.l = px(e.Size.Width); f.dataset.h = px(e.Size.Height); puzzle(f, J.adresses[e.Puzzle.image], e.Puzzle); } else if (e.Cadenas) { if (e.Cadenas.theme !== 'tablette') f.classList.add('cadp', 'cadf-' + e.Cadenas.theme); cadenas(f, e.Cadenas); } else if (e.Epreuve) epreuve(f, e); else { f.innerHTML = e.Source; if (e.Souvenir) retiens(e); } f.querySelectorAll('iframe').forEach(i => { i.referrerPolicy = 'strict-origin-when-cross-origin'; }); }
  if (genre === 'Videos') {
    b.classList.add('rc'); const yt = /(?:v=|embed\/|youtu\.be\/)([\w-]{11})/.exec(e.Source), vi = /vimeo\.com\/(?:video\/)?(\d+)/.exec(e.Source), i = cree('iframe'), a = e.AutoPlay ? 1 : 0;
    i.allow = 'autoplay; fullscreen; encrypted-media'; i.allowFullscreen = true; i.referrerPolicy = 'strict-origin-when-cross-origin';
    if (yt) i.src = `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=${a}&mute=${e.Mute ? 1 : 0}&start=${e.InitialTime || 0}&loop=${e.Loop ? 1 : 0}`; if (vi) i.src = `https://player.vimeo.com/video/${vi[1]}?autoplay=${a}&muted=${e.Mute ? 1 : 0}&loop=${e.Loop ? 1 : 0}`;
    f.append(i);
  }
  videos(f);
  const debut = px(e.DelayIn), v = VITESSE[e.DurationIn] || 1, an = [];
  if (BOUCLE[e.Effect]) f.style.animation = BOUCLE[e.Effect];
  let fin = 0;
  if (actif(e.EffectIn)) { const [d, c] = ENTREE[e.EffectIn] || [1, 'ease']; an.push(`${ENTREE[e.EffectIn] ? e.EffectIn : 'fade-in'} ${d * v}s ${c} ${debut}s both`); fin = debut + d * v; }
  else if (debut) an.push(`fade-in .01s linear ${debut}s both`);
  if (actif(e.EffectOut)) { const [d, c] = SORTIE[e.EffectOut] || [1, 'ease'], q = fin + px(e.DelayOut); an.push(`${SORTIE[e.EffectOut] ? e.EffectOut : 'fade-out'} ${d}s ${c} ${q}s forwards`); minuteurs.push(setTimeout(() => { b.style.visibility = 'hidden'; }, (q + d) * 1000)); }
  if (an.length) w.style.animation = an.join(',');
  if (debut) { b.style.pointerEvents = 'none'; minuteurs.push(setTimeout(() => { b.style.pointerEvents = ''; }, debut * 1000)); }
  if (/^ed-/.test(e.EffectHover || '')) b.classList.add(e.EffectHover);                 // effets de survol de l'éditeur
  if (e.EffectHover === 'fade-in-hover') b.classList.add('cache');                      // n'apparaît qu'au passage de la souris
  if (e.EffectHover === 'slide-hover') {                                                // s'écarte au passage de la souris, et découvre ce qu'il y a dessous
    const c = ecartDe(e), p = trajet(e, c); b.classList.add('glisse'); b.style.setProperty('--ex', p[0] + 'px'); b.style.setProperty('--ey', p[1] + 'px'); b.style.setProperty('--duree', c.duree + 's'); b.style.setProperty('--eo', c.disparait ? 0 : 1);
    const revient = () => { const r = b.getBoundingClientRect(); if (souris && b.isConnected && souris[0] > r.left && souris[0] < r.right && souris[1] > r.top && souris[1] < r.bottom) minuteurs.push(setTimeout(revient, 300)); else b.classList.remove('ecarte'); };   // il attend que la souris ait quitté sa place
    const ecarte = () => { if (b.classList.contains('ecarte')) return; b.classList.add('ecarte'); minuteurs.push(setTimeout(revient, (c.duree + c.reste) * 1000)); };
    b.addEventListener('pointerenter', ecarte); b.addEventListener('click', ecarte);
  }
  if (genre === 'Texts' && !e.IdGroup && !Object.keys(e.interactivities || {}).length && !f.querySelector('a')) b.classList.add('passe');   // un simple texte ne bloque pas le bouton qu'il recouvre
  branche(b, e, debut); return b;
}
/* Zone découpée en cases : l'action dépend de l'endroit du clic. Toutes les cases ont leur lien, rien ne distingue la bonne. null : endroit sans effet. */
function vise(e, b, ev, ne) {
  const r = b.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width * px(e.Size.Width), y = (ev.clientY - r.top) / r.height * px(e.Size.Height), C = e.Cases, dans = c => x >= c.x && x <= c.x + c.l && y >= c.y && y <= c.y + c.h, t = (performance.now() - ne) / 1000;
  const q = C.retards?.find(c => dans(c) && t >= c.d); if (q) return q.a; if (C.vides?.some(dans)) return null;
  const rang = (l, v) => { let i = 0; while (i < l.length - 2 && v >= l[i + 1]) i++; return i; }; return C.a[rang(C.y, y) * (C.x.length - 1) + rang(C.x, x)];
}
const lisCache = async a => JSON.parse(new TextDecoder().decode(await ouvreColis(a.vers)));   // message ou page : on ne le sait qu'en ouvrant
function branche(b, e) {
  const moi = J, A = J.interactivityActions, c = A[e.interactivities?.click], h = A[e.interactivities?.hover];
  if (c) {
    b.classList.add('clic'); b.tabIndex = 0; b.setAttribute('role', 'button');
    const ne = performance.now(), agit = q => { if (q.son) lanceSon(moi, q.son); if (q.type === 'goToSlide') va(q.vers); if (q.type === 'openLink') ouvreLien(q.link); if (q.type === 'htmlPopup') fenetre(q); if (q.type === 'htmlTooltip') bulle(q, b); };
    const fait = ev => {
      ev.stopPropagation(); const v = e.Cases && ev.type === 'click' ? vise(e, b, ev, ne) : undefined, q = A[v] || c; if (v === null) return; if (q.type !== 'cache') return agit(q);
      const p = J; lisCache(q).then(x => { if (J === p) agit(x); }).catch(x => { if (x.absente && ici) va(ici, true); });
    };
    b.setAttribute('aria-label', e.Etiquette || tr(c.type === 'goToSlide' ? 'Continuer' : c.type === 'htmlPopup' ? 'Ouvrir une fenêtre' : 'Bouton'));
    if (e.Cases) b.onpointermove = ev => { b.style.cursor = vise(e, b, ev, ne) === null ? 'default' : ''; }; b.onclick = fait; b.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fait(ev); } };
  }
  if (h) { b.tabIndex = 0; b.addEventListener('mouseenter', () => bulle(h, b)); b.addEventListener('mouseleave', finBulle); b.addEventListener('focus', () => bulle(h, b)); b.addEventListener('blur', finBulle); }
}
function finBulle() { $('bulle')?.remove(); }
function bulle(a, b) {
  finBulle(); const d = cree('div'); d.id = 'bulle'; d.style.padding = a.padding; d.innerHTML = avecImages(a.html); $('scene').append(d);
  const place = () => {
    const s = $('scene').getBoundingClientRect(), k = s.width / 1200, r = b.getBoundingClientRect(), x = (r.left - s.left + r.width / 2) / k, y = (r.top - s.top) / k, w = d.offsetWidth, h = d.offsetHeight;
    d.style.left = Math.max(8, Math.min(1192 - w, x - w / 2)) + 'px'; const haut = y - h - 12; d.style.top = (haut > 8 ? haut : Math.min(667 - h, y + r.height / k + 12)) + 'px';
  }; place(); d.querySelectorAll('img').forEach(i => { if (!i.complete || !i.naturalWidth) i.onload = place; });   // la taille de la bulle n'est connue qu'une fois l'image arrivée
}
function fenetre(a) {
  ferme(); const v = cree('div'), f = cree('div', a.size || 'medium'), c = cree('div', 'c'), x = cree('button'); v.id = 'voile'; f.id = 'fen'; c.style.padding = a.padding; c.innerHTML = avecImages(a.html); x.textContent = '×'; x.setAttribute('aria-label', tr('Fermer'));
  c.querySelectorAll('iframe').forEach(i => { i.referrerPolicy = 'strict-origin-when-cross-origin'; }); c.querySelectorAll('a').forEach(l => { l.target = '_blank'; l.rel = 'noopener'; });
  videos(c); x.onclick = v.onclick = ferme; f.onclick = e => e.stopPropagation(); f.append(x, c); v.append(f); $('scene').append(v); x.focus(); if (a.cadenas) { f.classList.add('cadf-' + a.cadenas.theme); cadenas(c.querySelector('.cadenas'), a.cadenas, ferme).debut(); }
}
function ferme() { $('voile')?.remove(); }
const avecImages = h => h.replace(/@@(\d+)@@/g, (_, n) => J.adresses[n] || '');
/* Chaque page est chiffrée. Sa clé n'est connue que des pages qui y mènent.
   Un lien vaut [lot, nom, clé, type]. Lots, noms et clés ne changent pas d'une version à l'autre du jeu : une partie commencée reste valable. */
const lots = {}, attente = {}, clair = new Map(), rafraichis = new Set(), VERSION = document.currentScript?.src.split('?')[1] || '';
window.LOT = (n, d) => { lots[n] = d; attente[n]?.ok(); };
function lot(n, neuf) {
  if (neuf) { delete lots[n]; delete attente[n]; }
  if (lots[n]) return Promise.resolve(lots[n]);
  if (!attente[n]) { const a = attente[n] = {}; a.p = new Promise((ok, non) => { a.ok = () => ok(lots[n]); const s = cree('script'), rate = t => { delete attente[n]; s.remove(); non(new Error(t)); }; s.src = `donnees/${n}.js?${neuf ? Date.now() : VERSION}`; s.onerror = () => rate('fichier ' + n + ' introuvable'); s.onload = () => { if (lots[n]) ok(lots[n]); else rate('fichier ' + n + ' illisible'); }; document.head.append(s); }); }
  return attente[n].p;
}
const octets = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
async function ouvreColis([n, i, k, t]) {
  let d = (await lot(n))[i]; if (!d && !rafraichis.has(n + i)) { rafraichis.add(n + i); d = (await lot(n, true))[i]; }   // le jeu a été mis à jour pendant la partie : on relit le fichier
  if (!d) throw Object.assign(new Error('page retirée du jeu'), { absente: true });
  const b = octets(d), cle = await crypto.subtle.importKey('raw', octets(k), 'AES-GCM', false, ['decrypt']);
  const o = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, cle, b.subarray(12));
  return t === 'r' ? ouvreColis(JSON.parse(new TextDecoder().decode(o))) : o;   // « r » : un relais vers la vraie page
}
async function image(m) {                            // m : [lot, colis, clé, type]
  const id = m[0] + '/' + m[1]; if (clair.has(id)) return clair.get(id);
  const u = URL.createObjectURL(new Blob([await ouvreColis(m)], { type: m[3] })); clair.set(id, u);
  await new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = u; }); return u;
}
const PARTIE = 'partie:' + location.pathname.replace(/[^/]*$/, ''), PARTIE_LANGUE = 'langue:' + PARTIE;   // une partie par jeu, même si plusieurs jeux partagent la même adresse de base
let demande = 0, ici = null;
const vraiLien = async l => { while (l[3] === 'r') { const [n, i, k] = l, b = octets((await lot(n))[i]), c = await crypto.subtle.importKey('raw', octets(k), 'AES-GCM', false, ['decrypt']); l = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12) }, c, b.subarray(12)))); } return l; };   // on retient la page, pas le bouton
async function va(lien, repli) {
  const moi = ++demande, patience = setTimeout(() => { $('charge').hidden = false; }, 400);
  try {
    const p = JSON.parse(new TextDecoder().decode(await ouvreColis(lien))); p.adresses = {};
    await Promise.all(p.images.map(async (m, i) => { if (m) try { p.adresses[i] = await image(m); } catch { p.adresses[i] = ''; } }));
    if (moi !== demande) return; J = p; ici = lien; montre(); try { localStorage[PARTIE] = JSON.stringify(ici = await vraiLien(lien)); if (p.langue) localStorage[PARTIE_LANGUE] = p.langue; else localStorage.removeItem(PARTIE_LANGUE); } catch {}
    prepare(p);
  } catch (e) {
    if (moi === demande && e.absente && !repli) { Object.keys(lots).forEach(n => { delete lots[n]; delete attente[n]; }); return ici ? va(ici, true) : window.auDebut?.(); }   // le bouton a changé : on recharge la page où l'on est
    if (moi === demande) { $('erreur').hidden = false; $('erreur').querySelector('button').onclick = () => { $('erreur').hidden = true; va(lien); }; } console.error(e); }
  finally { clearTimeout(patience); if (moi === demande) $('charge').hidden = true; }
}
async function prepare(p) {                            // charge d'avance les pages suivantes, chacune une seule fois
  if (p.sons?.length) prepareSons(p);
  const vus = new Set(); for (const a of Object.values(p.interactivityActions)) { if (J !== p) return; if (a.vers) try { const v = a.type === 'cache' ? (await lisCache(a)).vers : a.vers, l = v && await vraiLien(v); if (l && !vus.has(l[1])) { vus.add(l[1]); ouvreColis(l).catch(() => {}); } } catch {} }
}
function langueDePage() {                              // la langue suit la page : mots du navigateur, chargement, titre de l'onglet
  document.documentElement.lang = J.langue || 'fr'; const c = $('charge'), e = $('erreur'); if (c) c.textContent = tr('Chargement…'); if (e) { e.querySelector('span').textContent = tr('La page n\'a pas pu se charger.'); e.querySelector('button').textContent = tr('Réessayer'); } if (window.TITRES) document.title = TITRES[J.langue || 'fr'];
}
function montre() { langueDePage(); minuteurs.splice(0).forEach(clearTimeout); peint($('scene')); sonsDePage(J); }
/* Sons : p.sons donne les fichiers (chiffrés comme les images), p.Sons ceux qui partent à l'ouverture de la page, action.son celui d'un clic.
   { n: rang dans p.sons, v: volume de 0 à 100, b: en boucle, s: se poursuit sur les pages suivantes }
   Un navigateur ne laisse jouer aucun son avant le premier geste du joueur : jusque-là le contexte reste suspendu, et le son part au premier clic. */
let contexte = null, avecSons = false; const enCours = new Set(), tampons = new Map(), cleSon = m => typeof m === 'string' ? m : m[0] + '/' + m[1];
function contexteSon() { try { contexte ??= new (window.AudioContext || window.webkitAudioContext)(); } catch {} return contexte; }
for (const t of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, () => { if (avecSons && !document.hidden && contexteSon() && contexte.state !== 'running') contexte.resume().catch(() => {}); }, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (contexte) (document.hidden ? contexte.suspend() : contexte.resume()).catch(() => {}); });   // onglet caché ou tablette en veille : silence
async function litSon(m) { return ouvreColis(m); }
function tampon(m) { const k = cleSon(m); if (!tampons.has(k)) { const t = litSon(m).then(o => contexteSon().decodeAudioData(o)); tampons.set(k, t); t.catch(() => tampons.delete(k)); } return tampons.get(k); }
async function lanceSon(p, x, page) {
  const m = p.sons?.[x.n]; if (!m) return; avecSons = true; const c = contexteSon(), j = { k: cleSon(m), page, x }; if (!c) return; enCours.add(j);
  try {
    const t = await tampon(m); if (j.fini) return; const s = j.source = c.createBufferSource(), g = j.volume = c.createGain(); s.buffer = t; s.loop = !!x.b; g.gain.value = (x.v ?? 100) / 100; s.connect(g).connect(c.destination); s.onended = () => enCours.delete(j); s.start();
  } catch (e) { enCours.delete(j); console.error(e); }
}
function arreteSon(j) { j.fini = true; enCours.delete(j); if (j.source) { const t = contexte.currentTime; j.volume.gain.setTargetAtTime(0, t, .06); j.source.stop(t + .3); } }
function sonsDePage(p) {                                // le son d'un clic va jusqu'au bout ; celui d'une page s'arrête avec elle, sauf s'il doit se poursuivre
  const l = (p.Sons || []).filter(x => p.sons?.[x.n]), suite = new Set();
  for (const j of [...enCours]) {
    const x = j.page && l.find(x => !suite.has(x) && cleSon(p.sons[x.n]) === j.k && x.b && j.x.b);
    if (x) { suite.add(x); j.x = x; if (j.volume) j.volume.gain.setTargetAtTime((x.v ?? 100) / 100, contexte.currentTime, .1); }   // la même boucle sur la page d'arrivée : elle continue sans coupure
    else if (j.page ? l.length || !j.x.s : j.x.b) arreteSon(j);
  }
  const garde = new Set([...(p.sons || []).filter(Boolean).map(cleSon), ...[...enCours].map(j => j.k)]); for (const k of tampons.keys()) if (!garde.has(k)) tampons.delete(k);
  for (const x of l) if (!suite.has(x)) lanceSon(p, x, true);
}
async function prepareSons(p) {                         // les sons des clics sont prêts avant le clic
  avecSons = true; for (const a of Object.values(p.interactivityActions)) { if (J !== p) return; try { const q = a.type === 'cache' ? await lisCache(a) : a; if (q.son && p.sons[q.son.n]) await tampon(p.sons[q.son.n]); } catch {} }
}
function peint(scene) {
  const s = J.page; scene.textContent = ''; scene.style.backgroundColor = s.BackgroundColor || '#fff'; scene.style.animation = 'none'; scene.offsetWidth; scene.style.animation = 'page .5s';
  if (s.Background !== '' && s.Background != null) { const f = cree('div', 'fond', { left: px(s.PositionBackground?.PositionLeft) + 'px', top: px(s.PositionBackground?.PositionTop) + 'px', width: px(s.SizeBackground?.Width) + 'px', height: px(s.SizeBackground?.Height) + 'px', opacity: s.OpacityBackground, backgroundImage: `url("${J.adresses[s.Background]}")`, mixBlendMode: s.Teinte ? 'multiply' : '' }); scene.append(f); }
  const groupes = new Map(), l = [];
  for (const g of J.genres) for (const e of J[g]) l.push([g, e]);
  for (const [g, e] of l) if (g === 'Groups') { const b = dessine(g, e); groupes.set(e.Id, b.querySelector('.fx')); b.querySelector('.fx').style.position = 'relative'; scene.append(b); }
  for (const [g, e] of l) if (g !== 'Groups') (groupes.get(e.IdGroup) || scene).append(dessine(g, e));
}
function taille() {                                     // la largeur de la page, et non celle de la fenêtre : elle ne change pas quand on zoome avec les doigts
  if (!$('cadre')) return; const c = $('cadre'), l = document.documentElement.clientWidth, h = document.documentElement.clientHeight, k = Math.min(l / 1200, h / 675);
  $('scene').style.transform = `scale(${k})`; Object.assign(c.style, { width: 1200 * k + 'px', height: 675 * k + 'px', left: (l - 1200 * k) / 2 + 'px', top: (h - 675 * k) / 2 + 'px' });
}
addEventListener('resize', taille); addEventListener('orientationchange', () => setTimeout(taille, 300)); addEventListener('keydown', e => { if (e.key === 'Escape') ferme(); });
/* Épreuves : réponse à taper, labyrinthe, bras de fer, machine à nourrir, table lumineuse, téléphone, calendrier, dé, carnet.
   c.vers donne la page d'arrivée de chaque issue. Les bonnes réponses d'une saisie ou d'un calendrier sont scellées : elles ne sont écrites nulle part. */
const netSaisie = (v, genre) => { v = v.normalize('NFD').toUpperCase(); if (genre === 'code') return v.replace(/[^A-Z0-9]/g, ''); const d = (v.match(/\d+/g) || []).join(''), l = v.replace(/[^A-Z]/g, '').replace(/^(DR|DOCTEURE?|DOCTOR|INSPECTRICE|INSPECTOR)(?=.)/, ''); return genre === 'nombre' ? d || l : l || d; };
async function ouvreScelles(c, code) {                 // une seule dérivation par essai, puis on essaie chaque enveloppe
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']), cle = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: octets(c.sel), iterations: c.tours }, base, { name: 'AES-GCM', length: 128 }, false, ['decrypt']);
  for (const s of c.scelles) try { return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: new Uint8Array(12) }, cle, octets(s)))); } catch {} return null;
}
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches, svg = (vue, d, plus = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vue}" ${plus}>${d}</svg>`;
const bt = (t, f, cl = '') => { const b = cree('button', 'ep-b ' + cl); b.type = 'button'; b.textContent = tr(t); b.onclick = e => { e.stopPropagation(); f(e); }; return b; };
const statut = (t = '', cl = 'ep-dit') => { const p = cree('p', cl); p.setAttribute('role', 'status'); p.textContent = tr(t); return p; };
const garde = new Map();                               // réglages gardés pendant la partie (table lumineuse)
/* Objets déjà trouvés : gardés dans le navigateur du joueur, pour être relus dans le carnet. */
const SOUVENIR = 'souvenir-', SOUVENIR_EN = 'souvenir-en:', souvenir = () => bil(SOUVENIR, SOUVENIR_EN);   // chaque langue a les siens
function retiens(e) { try { localStorage[souvenir() + e.Souvenir.cle] = JSON.stringify({ titre: e.Souvenir.titre, rang: e.Souvenir.rang || 0, html: e.Source }); } catch {} }
function carnet(z, c) {
  const l = []; try { for (const k of Object.keys(localStorage)) if (k.startsWith(souvenir()) && (enAnglais() || !k.startsWith(SOUVENIR_EN))) l.push(JSON.parse(localStorage[k])); } catch {}
  if (!l.length) return z.append(statut(c.vide)); for (const o of l.sort((a, b) => a.rang - b.rang)) { const s = cree('section'), t = cree('h3'); t.textContent = o.titre; s.append(t); const d = cree('div'); d.innerHTML = o.html; s.append(d); z.append(s); } z.tabIndex = 0;
}
function formule(z, c, champs, envoie) {               // champs de saisie, bouton, message
  const f = cree('form', 'ep-form'), dit = statut(), I = champs.map(([nom, num]) => { const l = cree('label'), s = cree('span'), i = cree('input'); s.textContent = tr(nom); Object.assign(i, { type: 'text', autocomplete: 'off', spellcheck: false }); i.setAttribute('autocapitalize', 'off'); i.setAttribute('autocorrect', 'off'); if (num) i.inputMode = 'numeric'; i.onkeydown = e => { if (e.key !== 'Escape') e.stopPropagation(); }; i.oninput = () => { dit.textContent = ''; }; l.append(s, i); f.append(l); return i; }), b = bt(c.bouton || 'Valider', () => {}, 'fort');
  b.type = 'submit'; b.onclick = e => e.stopPropagation(); f.append(b); let occupe = false; f.onsubmit = async e => { e.preventDefault(); const v = I.map(i => i.value); if (occupe || v.some(x => !x.trim())) return; occupe = true; try { await envoie(v, dit, I); } finally { occupe = false; } }; z.append(f, dit); return { I, dit, f };
}
function saisie(z, c, inerte) {
  if (c.genre === 'code') z.classList.add('ep-code');
  const { I } = formule(z, c, [...(c.num ? [[c.numero || 'Numéro', true]] : []), [c.invite || 'Réponse', c.genre === 'nombre']], async (v, dit, I) => {
    dit.textContent = tr(c.attente || 'Vérification…'); const mot = netSaisie(v.at(-1), c.genre), r = mot && await ouvreScelles(c, (c.num ? netSaisie(v[0], 'nombre') + '|' : '') + mot); if (!z.isConnected) return; if (r?.page) return va(r.page); if (!r && c.vers?.['*']) return va(c.vers['*']); dit.textContent = ''; dit.offsetWidth; dit.textContent = r?.dit || tr(c.faux || 'Réponse incorrecte.'); I.at(-1).select();
  }); if (!inerte && matchMedia('(hover:hover)').matches) I[0].focus({ preventScroll: true });
}
const MOIS = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'], MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], lesMois = () => bil(MOIS, MONTHS);
function calendrier(z, c) {
  const t = cree('div', 'ep-titre'), g = cree('div'), bas = cree('div', 'ep-ligne'), dit = statut(); let occupe = false; z.append(t, g, bas, dit);
  const mois = () => { t.textContent = tr('Choisissez un mois'); g.className = 'ep-mois'; g.replaceChildren(...lesMois().map((m, i) => bt(m, () => jours(i)))); bas.replaceChildren(); };
  const jours = m => { t.textContent = lesMois()[m]; dit.textContent = ''; g.className = 'ep-jours'; g.replaceChildren(...Array.from({ length: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m] }, (_, j) => { const b = bt(j + 1, async () => { if (occupe) return; occupe = true; dit.textContent = '…'; let r; try { r = await ouvreScelles(c, `${m + 1}-${j + 1}`); } finally { occupe = false; } if (!z.isConnected) return; if (r?.page) return va(r.page); dit.textContent = r?.dit || c.faux; }); b.setAttribute('aria-label', bil(`${j + 1} ${MOIS[m].toLowerCase()}`, `${MONTHS[m]} ${j + 1}`)); return b; })); bas.replaceChildren(bt('Changer de mois', () => { dit.textContent = ''; mois(); })); g.querySelector('button').focus({ preventScroll: true }); };
  mois();
}
function telephone(z, c) {
  const rang = [...Array(10)].map((_, i) => { const a = (60 + 30 * i) * Math.PI / 180; return [(i + 1) % 10, 74 * Math.cos(a), -74 * Math.sin(a)].map(v => +v.toFixed(1)); }), chez = v => { const l = c.vers[v]; if (l) va(l); else { dit.textContent = c.faux; I[0].value = ''; } };
  const t = cree('table', 'ob-tableau'), corps = cree('div', 'ep-tel'), cad = cree('div', 'ep-cadran'), droite = cree('div'); { const l = t.insertRow().insertCell(); l.colSpan = 2; l.className = 'tete'; l.textContent = c.titre; } for (const [nom, n] of c.services) { const r = t.insertRow(); r.insertCell().textContent = nom; r.insertCell().textContent = n; }
  cad.innerHTML = svg('-112 -112 224 224', `<circle r="110" fill="#050807"/><circle r="100" fill="#f4eedd"/>${rang.map(([d, x, y]) => `<text x="${x}" y="${y}" class="ch">${d}</text>`).join('')}<g class="disque"><path fill-rule="evenodd" fill="#1d2826" d="M-100 0A100 100 0 1 1 100 0A100 100 0 1 1 -100 0Z${rang.map(([, x, y]) => `M${x - 16} ${y}a16 16 0 1 1 32 0a16 16 0 1 1 -32 0Z`).join('')}"/></g><circle r="38" fill="#f4eedd"/><text class="ch">${c.poste || ''}</text><path d="M46 80L62 108" stroke="#c9bb93" stroke-width="7" stroke-linecap="round"/>${rang.map(([d, x, y]) => `<circle class="trou" data-d="${d}" cx="${x}" cy="${y}" r="19" fill="transparent"/>`).join('')}`, 'aria-hidden="true"');
  droite.append(cad); const { I, dit } = formule(droite, c, [[c.invite || 'Trois chiffres', true]], v => chez(netSaisie(v[0], 'nombre'))); corps.append(t, droite); z.append(corps); let suite = Promise.resolve();
  cad.onclick = e => { e.stopPropagation(); const d = e.target.closest('[data-d]')?.dataset.d; if (d == null) return; const net = I[0].value.replace(/\D/g, ''); if (net.length >= 3) return; I[0].value = net + d; dit.textContent = ''; const plein = net.length === 2, a = 90 + 30 * (+d || 10), q = cad.querySelector('.disque');
    suite = suite.then(() => q.isConnected && !calme() ? q.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${a}deg)`, offset: .4 }, { transform: 'rotate(0deg)' }], { duration: 200 + a * 2 }).finished.catch(() => {}) : 0).then(() => { if (plein && z.isConnected && I[0].value.length === 3) chez(I[0].value); }); };
}
function lanceDe(z, c) {
  const face = n => svg('0 0 64 64', `<rect x="2" y="2" width="60" height="60" rx="9" fill="#f4f1e4" stroke="#0a0f0d" stroke-width="2"/>${[[n % 2, 32, 32], [n > 1, 16, 16], [n > 1, 48, 48], [n > 3, 48, 16], [n > 3, 16, 48], [n > 5, 16, 32], [n > 5, 48, 32]].filter(p => p[0]).map(p => `<circle cx="${p[1]}" cy="${p[2]}" r="5.5" fill="#0a0f0d"/>`).join('')}`, `role="img" aria-label="${bil('Le dé donne', 'The die shows')} ${n}"`);
  const d = cree('div', 'ep-de'), dit = statut(c.avant), bas = cree('div', 'ep-ligne'); d.innerHTML = face(6); d.firstChild.style.opacity = .35; z.append(d, dit, bas);
  bas.append(bt(c.bouton || 'Lancer le dé', () => { bas.replaceChildren(); const n = 1 + crypto.getRandomValues(new Uint32Array(1))[0] % 6; let k = calme() ? 0 : 9; const roule = () => { if (!z.isConnected) return; if (k--) { d.innerHTML = face(1 + Math.floor(Math.random() * 6)); d.firstChild.style.rotate = k * 40 + 'deg'; d.firstChild.setAttribute('aria-hidden', true); return minuteurs.push(setTimeout(roule, 80)); } d.innerHTML = face(n); dit.textContent = c.textes[n] || ''; if (c.vers[n]) { const b = bt(c.suite || 'Continuer', () => va(c.vers[n]), 'fort'); bas.append(b); b.focus({ preventScroll: true }); } }; roule(); }, 'fort'));
}
/* Bras de fer : l'autre commence honnêtement, profite dès le 3e tour tant qu'on ne répond pas, se ferme si on le punit sans raison, et pose une page blanche par accident au 7e tour. */
function adverse(T) {
  let k = 0, etat = 'ok', deux = 0, dette = 0, accident = false;
  return vraie => {
    k++; if (k === 3 && etat === 'ok') etat = 'profite';
    if (etat === 'ok' && k === 7) { if (vraie) { accident = true; return [0, T.accident]; } etat = 'fache'; return [0, T.accidentBlanche]; }
    if (etat === 'ok') { if (vraie) return [1, deux++ % 2 ? T.deuxVraies2 : T.deuxVraies]; etat = 'fache'; if (accident && k === 8) { dette = 1; return [1, T.punie]; } return [1, T.trahie]; }
    if (etat === 'profite') { if (vraie) return [0, k === 3 ? T.profite : T.profiteEncore]; etat = 'ok'; return [0, T.respect]; }
    if (vraie && dette) { dette = 0; return [0, T.boude]; } if (vraie) { etat = 'ok'; return [0, T.pardon]; } return [0, T.deuxBlanches];
  };
}
function bras(z, c) {
  const { tours: N, seuil: S, textes: T } = c, moi = [], elle = [], joue = adverse(T), som = l => l.reduce((a, b) => a + b, 0), t = cree('table', 'ep-pages'), compte = cree('p', 'ep-compte'), dit = statut(), bas = cree('div', 'ep-ligne'); z.append(t, compte, dit, bas);
  const rend = (texte, f) => {
    t.replaceChildren(); for (const [nom, l] of [[tr('Vous'), moi], [c.nom, elle]]) { const r = t.insertRow(), h = cree('th'); h.textContent = nom; r.append(h); for (let i = 0; i < N; i++) { const q = r.insertCell(); if (i < l.length) { q.className = l[i] ? 'v' : 'b'; q.textContent = tr(l[i] ? 'vraie' : 'blanche'); } } }
    const m = som(elle), v = som(moi), ok = m >= S && v >= S; compte.textContent = bil(`Vraies pages reçues : vous ${m}, ${c.nom} ${v}. Il en faut ${S} chacune.`, `Real pages received: you ${m}, ${c.nom} ${v}. You need ${S} each.`); dit.textContent = texte;
    if (ok || moi.length === N) bas.replaceChildren(bt(ok ? T.gagne : T.perdu, () => va(c.vers[ok ? 'reussi' : 'rate']), 'fort')); else bas.replaceChildren(...[[1, T.vraie], [0, T.blanche]].map(([k, nom]) => bt(nom, () => { const [p, d] = joue(k); moi.push(k); elle.push(p); rend(d, k); }))); if (f != null) (bas.children[bas.children.length > 1 && !f ? 1 : 0]).focus({ preventScroll: true });
  }; rend(bil(`Tour 1 sur ${N}.`, `Round 1 of ${N}.`));
}
/* Machine à nourrir : seize cases respirent, décalées. Un calcul rapporte quand la plupart sont sombres, et en détruit quand elles sont claires. */
function machine(z, c, inerte) {
  const ph = [7, 2, 12, 5, 15, 0, 9, 3, 10, 14, 1, 8, 4, 13, 6, 11].map(k => -.9 + 1.8 * k / 15), t0 = Date.now(), val = () => { const t = (Date.now() - t0) / 1e4 - .8; return ph.map(f => Math.sin(t + f)); }, puces = cree('div', 'ep-puces'), P = ph.map(() => puces.appendChild(cree('i'))), ops = cree('p', 'ep-ops'), dit = statut('EN ATTENTE.'), bas = cree('div', 'ep-ligne'), T = c.textes; puces.setAttribute('aria-hidden', true);
  let n = 0, libre = 0, fini = false; const affiche = () => { ops.textContent = bil(`OPÉRATIONS : ${n.toLocaleString('fr-FR')}`, `OPERATIONS: ${n.toLocaleString('en-GB')}`); }, peint = () => { if (fini) return; val().forEach((v, i) => { const g = Math.round(255 * (1 - v) / 2); P[i].style.background = `rgb(${g},${g},${g})`; }); b.style.opacity = Date.now() < libre ? .45 : 1; };
  const b = bt(c.bouton || 'Calculer', () => {
    if (fini || Date.now() < libre) return; libre = Date.now() + 1000; const v = val(), g = Math.round(100 * v.reduce((a, x) => a + x, 0) / v.length), av = n; n = Math.max(0, n + g); affiche();
    const passe = p => av < c.seuil * p && n >= c.seuil * p; dit.textContent = n >= c.seuil ? T.gagne : (g > 0 ? `+ ${g}` : g < 0 ? bil(`CALCUL PERDU : ${-g} OPÉRATIONS DÉTRUITES.`, `COMPUTATION LOST: ${-g} OPERATIONS DESTROYED.`) : tr('RIEN.')) + (passe(.25) ? ' ' + T.quart : passe(.625) ? ' ' + T.moitie : ''); if (n >= c.seuil) { fini = true; P.forEach(p => { p.style.background = '#000'; }); const s = bt(T.suite, () => va(c.vers.reussi), 'fort'); bas.replaceChildren(s); s.focus({ preventScroll: true }); } else peint();
  }, 'fort'); bas.append(b); z.append(puces, ops, dit, bas); affiche(); peint(); if (!inerte) { const h = setInterval(() => { if (!z.isConnected || fini) clearInterval(h); else peint(); }, 100); }
}
/* Labyrinthe vu de l'intérieur. plan : { l, h, passages [[a, b], …], depart, but, gardes }, pièces numérotées ligne par ligne. Une vue : [pièce, côté par lequel on est entré] ; côtés : 0 nord, 1 est, 2 sud, 3 ouest. L'entrée est au sud. */
function pieces({ l, h, passages, depart }) { const P = Array.from({ length: l * h }, () => [-1, -1, -1, -1]); for (const [a, b] of passages) { const d = b === a + 1 ? 1 : 2; P[a][d] = b; P[b][(d + 2) % 4] = a; } return { ouvert: (c, d) => P[c][d] >= 0 || (c === depart && d === 2), suite([c, e], t) { const d = (e + t) % 4; return P[c][d] >= 0 ? [P[c][d], (d + 2) % 4] : c === depart && d === 2 ? 'dehors' : null; } }; }
function labyrinthe(z, c) {
  const L = pieces(c.plan), noms = ['Faire demi-tour', 'Porte de gauche', 'Porte d\'en face', 'Porte de droite'], vue = cree('div', 'ep-piece'), bas = cree('div', 'ep-portes'), dit = statut('', 'ep-lu'); z.append(vue, bas, dit); let v = [c.plan.depart, 2];
  const avance = t => { const n = L.suite(v, t); if (!n) return; if (n === 'dehors') return va(c.vers.sortie); if (n[0] === c.plan.but) return va(c.vers.arrive); if (c.plan.gardes.includes(n[0])) return va(c.vers.garde); v = n; rend(t); };
  const rend = f => {
    vue.classList.toggle('tamise', (v[0] % c.plan.l + Math.floor(v[0] / c.plan.l)) % 2 === 1);   // deux pièces voisines n'ont jamais le même éclairage : on voit qu'on a changé de pièce, même si les portes sont les mêmes
    const [g, d, r] = [1, 2, 3].map(t => !!L.suite(v, t)), p = x => { const T = 80 * x / 150, B = 340 - 90 * x / 150; return [T + (B - T) * .3, B]; }, [a, b] = p(48), [q, k] = p(108), porte = (t, tr) => `<path class="porte" data-m="${t}" d="${tr}"/>`;
    vue.innerHTML = svg('0 0 600 340', `<path class="plafond" d="M0 0H600L450 80H150Z"/><path class="sol" d="M0 340H600L450 250H150Z"/><path class="cote" d="M0 0L150 80V250L0 340ZM600 0L450 80V250L600 340Z"/><path class="fonds" d="M150 80H450V250H150Z"/><path class="neon" d="M262 22H338L330 46H270Z"/><path class="aretes" d="M0 0L150 80V250L0 340M600 0L450 80V250L600 340M150 80H450M150 250H450"/>${g ? porte(1, `M48 ${a}L108 ${q}V${k}L48 ${b}Z`) : ''}${d ? porte(2, 'M258 131H342V250H258Z') : ''}${r ? porte(3, `M552 ${a}L492 ${q}V${k}L552 ${b}Z`) : ''}`, 'aria-hidden="true"');
    dit.textContent = [g && 'à gauche', d && 'devant', r && 'à droite'].some(Boolean) ? `${bil('Ouvertures :', 'Openings:')} ${[g && 'à gauche', d && 'devant', r && 'à droite'].filter(Boolean).map(tr).join(', ')}.` : tr('Trois murs pleins.');
    bas.replaceChildren(...[1, 2, 3, 0].map(t => { const b = bt(noms[t], () => avance(t)); b.dataset.t = t; if (t && ![0, g, d, r][t]) { b.disabled = true; b.textContent = tr('Mur'); } return b; })); if (f != null) bas.querySelector(`[data-t="${f}"]:not(:disabled)`)?.focus({ preventScroll: true });
  }; vue.onclick = e => { const m = e.target.closest('[data-m]'); if (m) { e.stopPropagation(); avance(+m.dataset.m); } }; rend();
}
/* Table lumineuse : le plan du labyrinthe, partagé au hasard (toujours le même) entre quatre feuilles qu'on tourne, retourne ou retire. */
function feuilles(plan, mot) {
  let g = 77; const al = () => { g = g * 16807 % 2147483647; return g % 4; }, C = 60, M = 44, o = 20, { l: W, h: H } = plan, L = pieces(plan), F = [0, 1, 2, 3].map(() => ({ murs: '', signes: '', mot: '' })), trait = (x, y, h, k, ouv) => { for (const [a, b] of ouv ? [[0, o], [C - o, C]] : [[0, o], [o, C - o], [C - o, C]]) F[al()].murs += `M${x + h * a} ${y + k * a}l${h * (b - a)} ${k * (b - a)}`; };
  for (let c = 0; c < W * H; c++) {
    const x = M + c % W * C, y = M + Math.floor(c / W) * C; trait(x + C, y, 0, 1, L.ouvert(c, 1)); trait(x, y + C, 1, 0, L.ouvert(c, 2)); if (c < W) trait(x, y, 1, 0, false); if (c % W === 0) trait(x, y, 0, 1, false);
    if (plan.gardes.includes(c)) F[al()].signes += `<rect x="${x + 24}" y="${y + 24}" width="12" height="12" fill="none" stroke="#1c2a2a" stroke-width="2.5"/>`; if (c === plan.but) F[al()].signes += `<circle cx="${x + 30}" cy="${y + 30}" r="9" fill="#1c2a2a"/>`; if (c === plan.depart) F[al()].signes += `<path d="M${x + 30} ${y + C + 8}l11 18h-22z" fill="#1c2a2a"/>`;
  }
  const w = W * C + 2 * M, h = H * C + 2 * M; for (let y = 132; y < 264; y += 11) for (let x = 22; x < w - 22; x += 11) F[al()].mot += `M${x} ${y}h11v11h-11z`; return { F, w, h, mot };
}
function calques(z, c) {
  const { F, w, h, mot } = feuilles(c.plan, c.mot), cle = 'calques', etat = garde.get(cle) || [[1, 0], [0, 1], [1, 1], [0, 0]].map(([r, m]) => ({ r, m, on: 1 })), id = 'dec' + Math.random().toString(36).slice(2, 7), vue = cree('div', 'ep-table'), bas = cree('div', 'ep-feuilles'); garde.set(cle, etat); z.append(vue, bas);
  const dessin = () => { vue.innerHTML = svg(`0 0 ${w} ${h}`, `<defs>${F.map((k, i) => `<clipPath id="${id}${i}"><path d="${k.mot}"/></clipPath>`).join('')}</defs>${F.map((k, i) => { const s = etat[i], b = s.r ? -1 : 1, a = b * (s.m ? -1 : 1); return s.on ? `<g transform="translate(${w / 2} ${h / 2}) scale(${a} ${b}) translate(${-w / 2} ${-h / 2})"><g clip-path="url(#${id}${i})"><text x="${w / 2}" y="230" text-anchor="middle" textLength="560" lengthAdjust="spacingAndGlyphs" font-family="Oswald,sans-serif" font-weight="700" font-size="104" fill="#e0674f" fill-opacity=".6">${mot}</text></g><path d="${k.murs}" fill="none" stroke="#1c2a2a" stroke-width="4.5"/>${k.signes}</g>` : ''; }).join('')}`, `role="img" aria-label="${tr('Quatre feuilles transparentes superposées sur une table lumineuse')}"`); };
  etat.forEach((s, i) => { const d = cree('div', 'ep-feuille'), t = cree('b'); t.textContent = bil(`Feuille ${i + 1}`, `Sheet ${i + 1}`); const on = bt(s.on ? 'Retirer' : 'Remettre', () => { s.on ^= 1; on.textContent = tr(s.on ? 'Retirer' : 'Remettre'); dessin(); }); d.append(t, bt('Tourner', () => { s.r ^= 1; dessin(); }), bt('Retourner', () => { s.m ^= 1; dessin(); }), on); bas.append(d); }); dessin();
}
/* Tableau périodique : le joueur clique les éléments dans l'ordre, un diamant tourne pour chacun, puis il valide. Une bonne et une mauvaise suite se
   ressemblent jusqu'au bout. La suite attendue n'est pas dans le site : il faut refaire tout le calcul (c.tours) pour chaque essai. */
const ELEMENTS = 'H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ');
const caseDe = n => n === 1 ? [0, 0] : n === 2 ? [17, 0] : n < 5 ? [n - 3, 1] : n < 11 ? [n + 7, 1] : n < 13 ? [n - 11, 2] : n < 19 ? [n - 1, 2] : n < 37 ? [n - 19, 3] : n < 55 ? [n - 37, 4] : n < 57 ? [n - 55, 5] : n < 72 ? [n - 55, 7] : n < 87 ? [n - 69, 5] : n < 89 ? [n - 87, 6] : n < 104 ? [n - 87, 8] : [n - 101, 6];   // colonne et rangée ; 7 et 8 : les deux rangées du bas
function tableau(z, c, inerte, e) {
  const fond = cree('div', 'ep-fond' + (c.dessin ? ' dessin' : '')), rang = cree('div', 'ep-diamants'), dit = statut('', 'ep-analyse'), nb = c.nombre || c.suite.length, choix = []; let occupe = false, dernier = 0;
  fond.style.transform = `scale(${px(e.Size?.Width) / 991 || 1},${px(e.Size?.Height) / 523 || 1})`; z.append(fond);
  // les textes de la page écrits à l'endroit des diamants s'effacent quand le premier apparaît
  const cote = r => ({ x: r.left, x2: r.right, y: r.top, y2: r.bottom }), textes = on => { const l = rang.getBoundingClientRect(); if (l.width) document.querySelectorAll('#scene>.e.t').forEach(t => { const a = cote(l), b = cote(t.getBoundingClientRect()); if (b.x < a.x2 && b.x2 > a.x && b.y < a.y2 && b.y2 > a.y) t.classList.toggle('efface', on); }); };
  const rend = () => {
    textes(choix.length > 0); fond.classList.toggle('plein', choix.length >= nb); while (rang.querySelectorAll('.ep-diamant').length > choix.length) rang.querySelector('.ep-diamant').remove();
    while (rang.querySelectorAll('.ep-diamant').length < choix.length) { const d = cree('span', 'ep-diamant'), u = J.adresses[c.diamant]; if (u) { const i = cree('img'); i.src = u; i.alt = ''; d.append(i); } else d.innerHTML = svg('0 0 40 40', '<path d="M20 2L36 15 20 38 4 15Z" fill="#7fe3ff"/><path d="M4 15H36M20 2L13 15 20 38 27 15Z" fill="none" stroke="#0a5d78" stroke-width="1.4"/>'); rang.prepend(d); }
    efface.hidden = !choix.length; valide.hidden = choix.length < nb; if (!occupe) dit.textContent = choix.length ? bil(`${choix.length} sur ${nb}`, `${choix.length} of ${nb}`) : '';
  };
  const efface = bt('↺', () => { if (occupe) return; choix.length = 0; rend(); fond.querySelector('button').focus({ preventScroll: true }); }, 'ep-efface'), valide = bt('', async () => {
    if (occupe) return; occupe = true; z.classList.add('calcule'); dit.textContent = tr(c.attente || 'Analyse de la séquence…'); let r;
    try { [r] = await Promise.all([ouvreScelles(c, choix.join('-')), new Promise(ok => setTimeout(ok, 1200))]); } finally { occupe = false; z.classList.remove('calcule'); }
    if (!z.isConnected) return; if (r?.page) return va(r.page); if (c.vers?.['*']) return va(c.vers['*']); choix.length = 0; rend();
  }, 'ep-valide'); efface.title = tr('Recommencer'); efface.setAttribute('aria-label', tr('Recommencer')); valide.title = tr('Valider'); valide.setAttribute('aria-label', tr('Valider')); valide.innerHTML = svg('0 0 36.33 40.12', '<path d="M32.07,14.86,9,1.54a6,6,0,0,0-9,5.2V33.38a6,6,0,0,0,9,5.19L32.07,25.25A6,6,0,0,0,32.07,14.86Z"/>', 'aria-hidden="true"');
  ELEMENTS.forEach((s, i) => {
    const [x, y] = caseDe(i + 1), b = cree('button', 'ep-elt'); b.type = 'button'; b.setAttribute('aria-label', s); Object.assign(b.style, { left: x * 991 / 18 + 'px', top: (y < 7 ? y * 55.4 : 414 + (y - 7) * 54.5) + 'px' }); if (c.dessin || inerte) b.append(c.dessin ? s : ''); fond.append(b);
    if (inerte) (c.suite || []).forEach((n, k) => { if (n === i + 1) { const q = cree('i'); q.textContent = k + 1; b.append(q); } });
    b.onclick = ev => { ev.stopPropagation(); if (occupe || choix.length >= nb || (choix.at(-1) === i + 1 && ev.timeStamp - dernier < 500)) return; dernier = ev.timeStamp; choix.push(i + 1); b.classList.remove('vu'); b.offsetWidth; b.classList.add('vu'); rend(); };   // un double-clic ne compte qu'une fois
  });
  const haut = cree('div', 'ep-haut'); haut.append(rang, efface, valide); fond.append(haut); z.append(dit); if (inerte) z.classList.add('inerte'); efface.hidden = valide.hidden = true;
}
/* Combinaison à cliquer, sur une page ou sur plusieurs de suite. Les réponses sont gardées jusqu'à la dernière, qui les essaie toutes à la fois : rien ne dit avant laquelle est fausse. */
const clics = {};
function combinaison(z, c, inerte, e) {
  const fond = cree('div', 'ep-zones'), points = cree('div', 'ep-points'), dit = statut(''), ici = 'combi-' + c.cle, nb = c.coups || c.bon?.length || 1; let choix = [], occupe = false, dernier = 0;
  const lis = () => { try { return JSON.parse(sessionStorage[ici]); } catch { return clics[ici] || []; } }, note = l => { clics[ici] = l; try { sessionStorage[ici] = JSON.stringify(l); } catch {} };
  const rend = () => { [...points.children].forEach((p, i) => p.classList.toggle('mis', i < choix.length)); points.setAttribute('aria-label', bil(`${choix.length} sur ${nb}`, `${choix.length} of ${nb}`)); }; if (nb > 1) for (let i = 0; i < nb; i++) points.append(cree('i'));
  const [l, h] = c.taille; Object.assign(fond.style, { width: l + 'px', height: h + 'px', transform: `scale(${px(e.Size?.Width) / l || 1},${px(e.Size?.Height) / h || 1})` });
  async function finit() {
    if (c.vers?.suite) { note([...lis().slice(0, c.depart), ...choix]); return va(c.vers.suite); }
    occupe = true; z.classList.add('calcule'); dit.textContent = tr(c.attente || 'Vérification…'); const suite = [...Array.from({ length: c.depart }, (_, i) => lis()[i] ?? 'x'), ...choix]; let r;
    try { [r] = await Promise.all([ouvreScelles(c, suite.join('-')), new Promise(ok => setTimeout(ok, 1200))]); } finally { occupe = false; z.classList.remove('calcule'); }
    if (!z.isConnected) return; if (r?.page) return va(r.page); if (c.vers?.['*']) return va(c.vers['*']); choix = []; rend(); dit.textContent = tr(c.faux || 'Ce n\'est pas la bonne combinaison.');
  }
  c.zones.forEach(([x, y, w, k], i) => {
    const b = cree('button', 'ep-elt'); b.type = 'button'; b.setAttribute('aria-label', c.noms?.[i] || bil(`Choix ${i + 1}`, `Choice ${i + 1}`)); Object.assign(b.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: k + 'px' }); fond.append(b); if (inerte) (c.bon || []).forEach((n, j) => { if (n === i) { const q = cree('i'); q.textContent = nb > 1 ? j + 1 : '✓'; b.append(q); } });
    b.onclick = ev => { ev.stopPropagation(); if (inerte || occupe || choix.length >= nb || (choix.at(-1) === i && ev.timeStamp - dernier < 500)) return; dernier = ev.timeStamp; dit.textContent = ''; choix.push(i); b.classList.remove('vu'); b.offsetWidth; b.classList.add('vu'); rend(); if (choix.length >= nb) finit(); };   // un double-clic ne compte qu'une fois
  });
  if (nb > 1) fond.append(points); fond.append(dit); z.append(fond); if (inerte) z.classList.add('inerte'); rend();
}
/* Cadran de coffre : un nombre de 0 à 99, puis un sens, plusieurs fois de suite. Chaque cran vaut deux fois le nombre, plus un vers la droite. Comme pour le tableau, seule la suite entière est essayée. */
function dessinCadran() {
  const id = 'cad' + Math.random().toString(36).slice(2, 8), rond = (r, a) => [200 + r * Math.sin(a), 200 - r * Math.cos(a)].map(v => v.toFixed(1)), or = '#e3c17a'; let d = '';
  for (let i = 0; i < 100; i++) { const a = i * Math.PI / 50, g = i % 10 === 0, m = i % 5 === 0; d += `<path d="M${rond(172, a)}L${rond(g ? 144 : m ? 150 : 157, a)}" stroke="${or}" stroke-width="${g ? 3.6 : m ? 3 : 1.7}"/>`; if (g) d += `<text transform="translate(${rond(127, a)}) rotate(${i * 3.6})" text-anchor="middle" dominant-baseline="central">${i}</text>`; }
  const deg = (n, x2, y2, l) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="${x2}" y2="${y2}">${l.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`, cercle = (r, f, plus = '') => `<circle cx="200" cy="200" r="${r}" fill="${f}" ${plus}/>`, u = n => `url(#${id}${n})`;
  return svg('0 0 400 400', `<defs>${deg('a', .3, 1, [[0, '#4b2c1c'], [.3, '#a07a40'], [.5, '#d9b972'], [.7, '#8a6432'], [1, '#3a2114']])}${deg('b', .25, 1, [[0, '#3b241a'], [.32, '#5b3a29'], [.5, '#7a5139'], [.68, '#4c2f21'], [1, '#22130c']])}${deg('c', .9, .5, [[0, '#8a6432'], [.3, '#e3c17a'], [.55, '#7c5a2c'], [1, '#c39a55']])}<radialGradient id="${id}d" cx=".42" cy=".24" r=".85"><stop offset="0" stop-color="#f3dfae"/><stop offset=".28" stop-color="#c39a55"/><stop offset=".7" stop-color="#7c5628"/><stop offset="1" stop-color="#3a2412"/></radialGradient></defs>
    ${cercle(197, '#0d0705')}${cercle(193, u('a'))}${cercle(181, '#0d0705')}
    <g class="ep-disque">${cercle(177, 'none')}<g fill="${or}" font-family="Old Standard TT,serif" font-weight="700" font-size="28">${d}</g></g>
    ${cercle(104, '#0d0705')}${cercle(100, u('c'))}${cercle(86, '#1a0e08')}${cercle(82, u('b'))}${cercle(81, 'none', `stroke="${or}" stroke-opacity=".5" stroke-width="1.2"`)}${cercle(58, '#0d0705')}${cercle(51, u('d'))}<ellipse cx="193" cy="176" rx="27" ry="15" fill="#fff" fill-opacity=".22"/>
    <path d="M200 31L188 4H212Z" fill="#f3dfae" stroke="#0d0705" stroke-width="2.5"/>`.replace(`<g class="ep-disque">${cercle(177, 'none')}`, `${cercle(177, u('b'))}<g class="ep-disque">`), 'aria-hidden="true"');
}
const nomCran = v => `${v >> 1} à ${v % 2 ? 'droite' : 'gauche'}`;
function coffre(z, c, inerte, e) {
  const fond = cree('div', 'ep-molette'), roue = cree('div', 'ep-roue'), cote = cree('div', 'ep-commande'), sens = cree('div', 'ep-sens'), points = cree('div', 'ep-points'), dit = statut(''), num = cree('input'), nb = c.nombre || c.suite.length; let choix = [], angle = 0, occupe = false;
  roue.innerHTML = dessinCadran(); Object.assign(fond.style, { width: '600px', height: '470px', transform: `scale(${px(e.Size?.Width) / 600 || 1},${px(e.Size?.Height) / 470 || 1})` });
  Object.assign(num, { type: 'text', maxLength: 2, inputMode: 'numeric', autocomplete: 'off', placeholder: '--' }); num.setAttribute('aria-label', tr('Nombre, de 0 à 99')); num.oninput = () => { num.value = num.value.replace(/\D/g, ''); dit.textContent = ''; }; num.onclick = ev => ev.stopPropagation();
  num.onkeydown = ev => { if (ev.key !== 'Escape') ev.stopPropagation(); if (ev.key === 'Enter' && num.value) dit.textContent = tr('Choisissez maintenant le sens.'); };
  const rend = () => { [...points.children].forEach((p, i) => p.classList.toggle('mis', i < choix.length)); points.setAttribute('aria-label', bil(`${choix.length} sur ${nb}`, `${choix.length} of ${nb}`)); efface.style.visibility = choix.length && !occupe ? '' : 'hidden'; }, vise = () => { if (matchMedia('(hover:hover)').matches) num.focus({ preventScroll: true }); };
  const tourne = (v, d) => { const but = -v * 3.6; angle = d ? but + 360 * (Math.floor((angle - but) / 360) + 1) : but + 360 * (Math.ceil((angle - but) / 360) - 1); roue.querySelector('.ep-disque').style.transform = `rotate(${angle}deg)`; };   // vers la gauche, le disque tourne dans le sens inverse des aiguilles
  async function cran(d) {
    if (inerte || occupe || choix.length >= nb) return; if (!num.value) { dit.textContent = tr('Tapez d\'abord un nombre.'); return vise(); }
    const v = +num.value; dit.textContent = ''; choix.push(v * 2 + d); num.value = ''; tourne(v, d); rend(); if (choix.length < nb) return vise();
    occupe = true; rend(); z.classList.add('calcule'); dit.textContent = tr(c.attente || 'Le mécanisme tourne…'); let r; try { [r] = await Promise.all([ouvreScelles(c, choix.join('-')), new Promise(ok => setTimeout(ok, 1400))]); } finally { occupe = false; z.classList.remove('calcule'); }
    if (!z.isConnected) return; if (r?.page) return va(r.page); if (c.vers?.['*']) return va(c.vers['*']); choix = []; rend(); dit.textContent = tr(c.faux || 'Le coffre reste fermé.'); vise();
  }
  for (const [d, nom, trait] of [[0, 'Gauche', 'M30 5L8 22 30 39Z'], [1, 'Droite', 'M14 5L36 22 14 39Z']]) { const b = bt('', () => cran(d)); b.innerHTML = svg('0 0 44 44', `<path d="${trait}" fill="currentColor"/>`, 'aria-hidden="true"'); const t = cree('span'); t.textContent = tr(nom); b.append(t); sens.append(b); }
  const efface = bt('Recommencer', () => { if (occupe) return; choix = []; rend(); dit.textContent = ''; vise(); }, 'ep-reprend'); for (let i = 0; i < nb; i++) points.append(cree('i'));
  cote.append(sens, num, points, efface); fond.append(roue, cote, dit); z.append(fond); rend(); if (inerte) { z.classList.add('inerte'); num.tabIndex = -1; dit.textContent = (c.suite || []).map(nomCran).join(', '); }
}
function epreuve(f, e, inerte) {
  const c = e.Epreuve, z = cree('div', 'ep ep-' + c.type); if (c.couleur) z.style.setProperty('--ac', c.couleur); f.append(z); ({ saisie, calendrier, telephone, de: lanceDe, bras, machine, labyrinthe, calques, carnet, tableau, combinaison, coffre })[c.type]?.(z, c, inerte, e);
}
