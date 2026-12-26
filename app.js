// L'application : programme, fiches, recherche, j'aime, enregistrement.
{
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ic = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`, img = (p, alt = '') => p ? `<img src="img/${esc(p)}.jpg" alt="${esc(alt)}" loading="lazy">` : '';
const JOURS = [{ n: 'Samedi', long: 'Samedi' }, { n: 'Dimanche', long: 'Dimanche' }, { n: 'Lundi', long: 'Lundi' }];
// Programme proposé. f = heure fixe, o = trois options de repas.
const PROPOSE = () => [
  { d: '12:00', s: [{ id: 'hotel' }, { id: 'cafemusees', f: '12:30', o: ['cafemusees', 'oulette', 'bourguignon'] }, { id: 'vosges' }, { id: 'matieres' }, { id: 'enfantsrouges', dur: 15 }, { id: 'empreintes', dur: 20 }, { id: 'makers' }, { id: 'rosiers', dur: 20 }, { id: 'creare' }, { id: 'pontstlouis' }, { id: 'notredame', dur: 45 }, { id: 'viviani', dur: 25 }, { id: 'trainbleu', f: '19:00', o: ['trainbleu', 'bofinger', 'kong'] }, { id: 'champs' }, { id: 'hotel' }] },
  { d: '09:30', s: [{ id: 'hotel' }, { id: 'abbesses' }, { id: 'funiculaire' }, { id: 'sacrecoeur', dur: 30 }, { id: 'tertre', dur: 15 }, { id: 'vigne', dur: 3 }, { id: 'maisonrose', dur: 3 }, { id: 'dalida', dur: 5 }, { id: 'passemuraille', dur: 5 }, { id: 'bateaulavoir', dur: 5 }, { id: 'edmond', f: '12:00', o: ['edmond', 'chezmarie', 'relaisgascon'] }, { id: 'deuxmoulins', dur: 2 }, { id: 'moulinrouge', dur: 3 }, { id: 'trinite', dur: 2 }, { id: 'mogador', f: '14:15' }, { id: 'lafayette', dur: 40 }, { id: 'printemps', dur: 15 }, { id: 'perruche', f: '19:00', o: ['perruche', 'mollard', 'capucines'] }, { id: 'hotel' }] },
  { d: '09:40', s: [{ id: 'hotel' }, { id: 'jouffroy' }, { id: 'paindepices' }, { id: 'verdeau' }, { id: 'panoramas', dur: 15 }, { id: 'canard', f: '11:45', o: ['canard', 'astair', 'chartier'] }, { id: 'vivienne' }, { id: 'palaisroyal', dur: 15 }, { id: 'buren' }, { id: 'noctambules' }, { id: 'vendome' }, { id: 'noel' }, { id: 'angelina', dur: 40, o: ['angelina', 'valentin', 'kitsune'] }, { id: 'concorde' }, { id: 'hotel' }] }
];
// Deuxième version de chaque jour : on passe de l'une à l'autre sans rien perdre.
const VARS = { 0: ['Marais', 'Rive gauche'], 1: ['Montmartre', 'Rue des Martyrs'], 2: ['Passages', 'Quartier latin'] };
const PROPOSE2 = () => ({
  0: { d: '12:00', s: [{ id: 'hotel' }, { id: 'racine', f: '12:45', o: ['racine', 'balzar', 'polidor'] }, { id: 'luxembourg', dur: 30 }, { id: 'pantheon', dur: 10 }, { id: 'mouffetard', dur: 30 }, { id: 'viviani', dur: 20 }, { id: 'shakespeare', dur: 15 }, { id: 'notredame', dur: 30 }, { id: 'dauphine', dur: 10 }, { id: 'pontneuf', dur: 10 }, { id: 'pontdesarts', dur: 10 }, { id: 'furstemberg', dur: 5 }, { id: 'stgermain', dur: 10 }, { id: 'commerce', dur: 5 }, { id: 'procope', f: '19:00', o: ['procope', 'lipp', 'coupole'] }, { id: 'hotel' }] },
  1: { d: '09:20', s: [{ id: 'hotel' }, { id: 'lorette', dur: 5 }, { id: 'martyrs', dur: 35 }, { id: 'jetaime', dur: 5 }, { id: 'sacrecoeur', dur: 25 }, { id: 'tertre', dur: 10 }, { id: 'maisonrose', dur: 3 }, { id: 'dalida', dur: 5 }, { id: 'passemuraille', dur: 3 }, { id: 'edmond', f: '12:00', o: ['edmond', 'chezmarie', 'pigalle'] }, { id: 'moulinrouge', dur: 3 }, { id: 'trinite', dur: 2 }, { id: 'mogador', f: '14:15' }, { id: 'lafayette', dur: 40 }, { id: 'printemps', dur: 15 }, { id: 'perruche', f: '19:00', o: ['perruche', 'mollard', 'capucines'] }, { id: 'hotel' }] },
  2: { d: '09:30', s: [{ id: 'hotel' }, { id: 'rollin' }, { id: 'contrescarpe', dur: 10 }, { id: 'mouffetard', dur: 15 }, { id: 'potdefer', dur: 3 }, { id: 'estrapade', dur: 10 }, { id: 'pantheon', dur: 5 }, { id: 'descartes', dur: 5 }, { id: 'montagne', dur: 5 }, { id: 'lanneau', dur: 5 }, { id: 'balzar', f: '12:15', o: ['balzar', 'racine', 'polidor'] }, { id: 'bievre' }, { id: 'galande', dur: 15 }, { id: 'stjulien', dur: 10 }, { id: 'shakespeare', dur: 15 }, { id: 'chatpeche', dur: 3 }, { id: 'standre', dur: 10 }, { id: 'commerce', dur: 5 }, { id: 'hotel' }] }
});
const origine = k => S.opt[k] ? PROPOSE2()[k] : PROPOSE()[k];
// Rues choisies exprès entre deux étapes (sinon : chemin le plus court).
const VIA = { 'matieres>enfantsrouges': [[2.36345, 48.8620]], 'makers>rosiers': [[2.3612, 48.8610]], 'rosiers>creare': [[2.3587, 48.8566]], 'canard>vivienne': [[2.3410, 48.8696]], 'vivienne>palaisroyal': [[2.3384, 48.8663]], 'concorde>hotel': [[2.3229, 48.8676]], 'passemuraille>bateaulavoir': [[2.33745, 48.88655]], 'bateaulavoir>edmond': [[2.33754, 48.88527]], 'martyrs>jetaime': [[2.33985, 48.88400]] };
const PUCES = [['jour', 'Mon parcours'], ['must', 'Incontournables'], ['tout', 'Tout'], ['perso', 'Mes lieux'], ['latin', 'Quartier latin'], ['noel', 'Noël'], ['resto', 'Restos'], ['boutique', 'Boutiques'], ['passage', 'Passages'], ['enfant', 'En famille'], ['vue', 'Belles vues'], ['monument', 'Monuments'], ['interieur', 'Au chaud'], ['spectaculaire', 'Décor spectaculaire'], ['parc', 'Parcs'], ['musee', 'Musées'], ['aime', "J'aime"]];
const CATN = { noel: 'Noël', monument: 'Monument', place: 'À voir', passage: 'Passage couvert', vue: 'Belle vue', parc: 'Parc', musee: 'Musée', boutique: 'Boutique', spectacle: 'Spectacle', resto: 'Restaurant', cafe: 'Café', hotel: 'Départ', perso: 'Mon point' };
const STARS = new Set('notredame sacrecoeur eiffel arc louvre garnier vosges lafayette noel champs tertre palaisroyal concorde vendome pontneuf vivienne saintechapelle alexandre moulinrouge invalides pantheon luxembourg martyrs mouffetard poncelet'.split(' '));
// Nom sous lequel Google Maps retrouve chaque lieu. Sans numéro de rue et hors de cette liste : coordonnées.
const G = { hotel: 'Place de la Madeleine, 75008 Paris', vosges: 'Place des Vosges, 75004 Paris', rosiers: 'Rue des Rosiers, 75004 Paris', pontstlouis: 'Pont Saint-Louis, 75004 Paris', notredame: 'Cathédrale Notre-Dame de Paris', viviani: 'Square René-Viviani, 75005 Paris', trainbleu: 'Le Train Bleu, Gare de Lyon, Paris', abbesses: 'Place des Abbesses, 75018 Paris', sacrecoeur: 'Basilique du Sacré-Cœur de Montmartre, Paris', tertre: 'Place du Tertre, 75018 Paris', maisonrose: "La Maison Rose, 2 rue de l'Abreuvoir, 75018 Paris", dalida: 'Place Dalida, 75018 Paris', passemuraille: 'Le Passe-Muraille, 75018 Paris', bateaulavoir: 'Le Bateau-Lavoir, 13 place Émile-Goudeau, 75018 Paris', edmond: "Terrass'' Hôtel, 12 rue Joseph de Maistre, 75018 Paris", trinite: 'Église de la Sainte-Trinité, Paris', mogador: 'Théâtre Mogador, 25 rue de Mogador, 75009 Paris', lafayette: 'Galeries Lafayette Haussmann, 40 boulevard Haussmann, 75009 Paris', printemps: 'Printemps Haussmann, 64 boulevard Haussmann, 75009 Paris', jouffroy: 'Passage Jouffroy, 75009 Paris', verdeau: 'Passage Verdeau, 75009 Paris', panoramas: 'Passage des Panoramas, 75002 Paris', vivienne: 'Galerie Vivienne, 6 rue Vivienne, 75002 Paris', palaisroyal: 'Jardin du Palais Royal, 75001 Paris', buren: 'Colonnes de Buren, 75001 Paris', vendome: 'Place Vendôme, 75001 Paris', concorde: 'Place de la Concorde, 75008 Paris', eiffel: 'Tour Eiffel, Paris', arc: 'Arc de Triomphe, Paris', louvre: 'Pyramide du Louvre, Paris', garnier: 'Palais Garnier, Paris', pontneuf: 'Pont Neuf, Paris', luxembourg: 'Jardin du Luxembourg, Paris', pantheon: 'Panthéon, Paris', martyrs: 'Rue des Martyrs, 75009 Paris', mouffetard: 'Rue Mouffetard, 75005 Paris', poncelet: 'Rue Poncelet, 75017 Paris', lorette: 'Église Notre-Dame-de-Lorette, 75009 Paris', jetaime: "Le mur des je t'aime, 75018 Paris", dauphine: 'Place Dauphine, 75001 Paris', pontdesarts: 'Pont des Arts, 75006 Paris', furstemberg: 'Rue de Furstemberg, 75006 Paris', stgermain: 'Église de Saint-Germain-des-Prés, 75006 Paris', commerce: 'Cour du Commerce Saint-André, 75006 Paris' };
const nomG = l => G[l.id] || (l.c === 'perso' && /^\d/.test(l.a) ? l.a : '') || (/^\d/.test(l.a) ? `${l.n}, ${l.a}${/Paris/.test(l.a) ? '' : ' Paris'}` : `${l.la},${l.lo}`);

let RS = [], L = [], P = {}, PH = [], jour = 0, puce = 'jour', puce2 = 'tout', ici = null, vue = 'carte', db = null, ref = null, tSauve = 0;
let S = { v: 1, t: 0, j: PROPOSE(), aime: {}, vu: {}, note: {}, perso: [], opt: {}, res: {} };
const COUL = Carte.COUL, lire = () => { try { return JSON.parse(localStorage.getItem('paris-poche')); } catch { return null; } };
const adopte = x => { if (x && x.v === 1 && Array.isArray(x.j) && x.t > S.t) { S = { ...S, opt: {}, res: {}, ...JSON.parse(JSON.stringify(x)) }; return true; } };
adopte(lire());

function sauve() {
  S.t = Date.now(); try { localStorage.setItem('paris-poche', JSON.stringify(S)); } catch {}
  clearTimeout(tSauve); tSauve = setTimeout(envoie, 1200);
}
let enCours = false;
async function envoie() { if (!ref || enCours) return; enCours = true; const t = S.t; try { await ref.set(JSON.parse(JSON.stringify(S))); } catch {} enCours = false; if (S.t !== t) envoie(); }
async function relie() {
  try {
    if (!window.claude?.use) return; const [d, u] = await Promise.all([claude.use('db'), claude.use('user')]); if (!d || !u) return;
    const id = await u.id(); if (!id) return; const r = d.doc(`data/users/${id}`), s = await r.get(); ref = r;
    if (s.exists && adopte(s.data())) { try { localStorage.setItem('paris-poche', JSON.stringify(S)); } catch {} index(); tout(); } else if (S.t) envoie();
  } catch {}
}
function index() { P = {}; for (const p of [...L, ...S.perso]) { P[p.id] = p; p.e = STARS.has(p.id); } [...S.j, ...Object.values(S.res)].forEach(j => j.s = j.s.filter(s => P[s.id])); }
const pt = l => [l.lo, l.la], mn = h => { const [a, b] = h.split(':'); return a * 60 + +b; }, hm = m => { m = Math.round(m); return `${Math.floor(m / 60) % 24} h ${String(m % 60).padStart(2, '0')}`; }, duree = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ' ' + String(m % 60).padStart(2, '0') : ''}`;
const metres = m => m < 950 ? `${Math.max(10, Math.round(m / 10) * 10)} m` : `${(m / 1000).toFixed(1).replace('.', ',')} km`;

// ---- calcul d'une journée
const cache = new Map();
function trajet(a, b, mode) { const k = [a.id, b.id, a.la, b.la, mode].join('|'); if (!cache.has(k)) cache.set(k, Trajets.trajet(pt(a), pt(b), mode, VIA[a.id + '>' + b.id])); return cache.get(k); }
function calcule(k) {
  const j = S.j[k]; let t = mn(j.d), n = 0, w = 0; const R = [];
  j.s.forEach((s, i) => {
    const l = P[s.id]; let leg = null, retard = 0;
    if (i) { const a = P[j.s[i - 1].id]; leg = a.id === l.id ? null : trajet(a, l, s.mode); if (leg) { t += leg.min; w += leg.L; } }
    if (s.f) { const f = mn(s.f); retard = t - f; t = Math.max(t, f); }
    const num = l.id === 'hotel' ? 'D' : ++n, dur = s.dur ?? l.m; R.push({ s, l, i, leg, arr: t, dep: t + dur, dur, num, retard, vu: S.vu[l.id] }); t += dur;
  });
  return { R, w, fin: t };
}
// ---- affichages
const puces = (el, cur, f, sans) => { el.innerHTML = PUCES.filter(p => p[0] !== sans).map(([k, n]) => `<button data-k="${k}" class="${k === cur ? 'on' : ''}" aria-pressed="${k === cur}">${n}</button>`).join(''); el.onclick = e => { const b = e.target.closest('button'); if (b) f(b.dataset.k); }; };
function dVar() { for (const q of ['#var1', '#var2']) { const b = $(q), V = VARS[jour]; b.hidden = !V || (q === '#var1' && puce !== 'jour'); $('#carte').classList.toggle('avecVar', !$('#var1').hidden); if (b.hidden) continue; b.innerHTML = V.map((n, i) => `<button class="${i === (S.opt[jour] || 0) ? 'on' : ''}" data-o="${i}" aria-pressed="${i === (S.opt[jour] || 0)}">${i ? '2' : '1'} · ${n}</button>`).join(''); b.style.setProperty('--c', COUL[jour]); b.onclick = e => { const x = e.target.closest('button'); if (x) choisit(+x.dataset.o); }; } }
function choisit(o) { // chaque version garde ses propres changements
  const k = jour, a = S.opt[k] || 0; if (a === o) return; S.res[k + '' + a] = S.j[k]; S.opt[k] = o; S.j[k] = S.res[k + '' + o] || origine(k); delete S.res[k + '' + o]; cleListe = ''; change(); cadreJour(); $('#programme').scrollTop = 0; dit(`${JOURS[k].n} : ${VARS[k][o]}`);
}
const va = p => p.c === 'resto' ? 1 : p.c === 'cafe' ? 1 : 0;
const filtre = k => [...L, ...S.perso].filter(p => p.id !== 'hotel' && (k === 'tout' || k === 'jour' || (k === 'must' ? p.e : k === 'aime' ? S.aime[p.id] : p.c === k || p.t.includes(k))));
function dJours() { for (const q of ['#jours1', '#jours2']) { $(q).innerHTML = JOURS.map((j, i) => `<button class="j${i} ${i === jour ? 'on' : ''}" data-j="${i}" aria-pressed="${i === jour}">${q === '#jours1' ? j.n.slice(0, 3) : j.n}</button>`).join(''); $(q).onclick = e => { const b = e.target.closest('button'); if (b) { jour = +b.dataset.j; if (puce !== 'jour' && vue === 'carte') puce = 'jour'; tout(); cadreJour(); $('#programme').scrollTop = 0; } }; } }
let aCadrer = false; const bas = n => $('#carte').classList.contains('masque') ? 50 : n;
function cadreJour() { // cadre le cœur de la journée, sans les étapes isolées
  if (vue !== 'carte') { aCadrer = true; return; }
  const A = S.j[jour].s.filter(s => s.id !== 'hotel').map(s => pt(P[s.id])); if (A.length) Carte.cadre(coeurDe(A, 1500), bas(VARS[jour] ? 225 : 175));
}
function coeurDe(A, max) { const med = k => A.map(a => a[k]).sort((a, b) => a - b)[A.length >> 1], m = [med(0), med(1)], B = A.filter(a => Trajets.dist(a, m) < max); return B.length > 2 ? B : A; }
function dCarte() {
  dVar();
  puces($('#puces'), puce, k => { puce = k; dCarte(); if (k === 'jour') cadreJour(); else { const F = filtre(k); if (k === 'latin' && !$('#bRues').classList.contains('on')) montreRues(true); if (F.length) Carte.cadre(coeurDe(F.map(pt), 2600), bas(175)); } });
  const { R } = calcule(jour), dans = new Set(R.map(r => r.l.id)), parcours = puce === 'jour';
  const F = parcours ? [...L, ...S.perso].filter(p => !dans.has(p.id) && p.id !== 'hotel') : filtre(puce);
  Carte.lieux(F.map(p => ({ ...p, o: (S.aime[p.id] ? 0 : p.e ? 1 : 3) + va(p), gros: puce === 'latin' })));
  Carte.trace(parcours ? R.map(r => r.leg) : [], COUL[jour], Trajets.metro.co);
  actifs = parcours ? R.map(r => r.l) : F; const vus = new Set(); Carte.arrets(parcours ? R.filter(r => !vus.has(r.l.id) && vus.add(r.l.id)) : [], COUL[jour], a => { defile(a.i); fiche(a.l.id); });
  $('#bande').innerHTML = parcours ? (R.length ? R.map(r => `<button data-id="${esc(r.l.id)}">${img(r.l.p)}${r.l.e ? `<i class="et">${ic('etoile')}</i>` : ''}<span><i class="heure" style="font-style:normal;color:${COUL[jour]}">${hm(r.arr)}${r.num === 'D' ? '' : ' · ' + r.num}</i><b>${esc(r.l.n)}</b><small>${r.leg ? (r.leg.type === 'pied' ? r.leg.min + ' min à pied' : r.leg.min + ' min, métro ' + r.leg.rames.map(x => x.l).join(' puis ')) : 'Départ'}</small></span></button>`).join('') : '<p class="vide">Journée vide. Touche un lieu sur la carte pour l\'ajouter.</p>') : F.map(p => `<button data-id="${esc(p.id)}">${img(p.p)}${p.e ? `<i class="et">${ic('etoile')}</i>` : ''}<span><b>${esc(p.n)}</b><small>${esc(p.q)}</small></span></button>`).join('') || '<p class="vide">Rien ici pour l\'instant.</p>';
  const cle = puce + jour + ici, garde = cle === cleListe ? Math.min(rangActif, Math.max(0, actifs.length - 1)) : 0; if (cle !== cleListe) { muet = Date.now() + 500; $('#bande').scrollLeft = 0; } cleListe = cle; vise(garde, false);
}
let actifs = [], rangActif = 0, cleListe = '', muet = 0, attend = 0;
// La carte du bas en première position est le lieu mis en avant sur le plan.
function vise(i, bouge) {
  rangActif = i; const l = actifs[i]; [...$('#bande').children].forEach((b, k) => b.classList.toggle('actif', k === i)); $('#bande').style.setProperty('--c', puce === 'jour' ? COUL[jour] : '#12449b');
  if (l) Carte.actif(l, puce === 'jour' ? COUL[jour] : Carte.CAT[l.c], () => fiche(l.id), bouge); else Carte.actif(null); lienG();
}
function defile(i) { const b = $('#bande').children[i]; if (!b) return; muet = Date.now() + 700; $('#bande').scrollTo({ left: b.offsetLeft - 12, behavior: 'smooth' }); vise(i, true); }
$('#bande').onscroll = () => {
  if (Date.now() < muet) return; const B = $('#bande'), x = B.scrollLeft + 12; let i = 0, m = Infinity; [...B.children].forEach((b, k) => { const d = Math.abs(b.offsetLeft - x); if (d < m) { m = d; i = k; } });
  if (i !== rangActif) { [...B.children].forEach((b, k) => b.classList.toggle('actif', k === i)); rangActif = i; clearTimeout(attend); attend = setTimeout(() => vise(i, true), 90); }
};
$('#bande').onclick = e => { const b = e.target.closest('button'); if (b) { defile([...$('#bande').children].indexOf(b)); fiche(b.dataset.id); } };
// ---- export vers Google Maps : une balade à pied = un lien (11 points au plus)
function troncons(k) {
  const { R } = calcule(k), T = []; let A = [];
  const pose = A => { if (A.length < 2) return; if (A.length <= 11) return T.push({ A }); const c = A.findIndex((r, i) => i && r.s.f && i <= 10 && A.length - i <= 11), z = c > 0 ? c : Math.min(10, A.length - 2); T.push({ A: A.slice(0, z + 1) }); pose(A.slice(z)); };
  R.forEach((r, i) => { if (r.leg?.type === 'metro') { pose(A); A = []; T.push({ leg: r.leg, de: R[i - 1], a: r }); } if (!A.length || A[A.length - 1].l.id !== r.l.id) A.push(r); }); pose(A); return T;
}
const APOINT = {};
function urlG(t) {
  const u = q => encodeURIComponent(q), b = 'https://www.google.com/maps/dir/?api=1&hl=fr';
  if (t.leg) return `${b}&origin=${u(nomG(t.de.l))}&destination=${u(nomG(t.a.l))}&travelmode=transit`;
  const L = t.A.map(r => r.l), m = []; let libre = 9 - (L.length - 2); L.slice(1).forEach((l, i) => { const v = APOINT[L[i].id + '>' + l.id]; if (v && libre > 0) { m.push(v); libre--; } if (i < L.length - 2) m.push(nomG(l)); });
  return `${b}&origin=${u(nomG(L[0]))}&destination=${u(nomG(L[L.length - 1]))}${m.length ? '&waypoints=' + m.map(u).join('%7C') : ''}&travelmode=walking`;
}
const nomT = t => { const a = t.A[0].num, z = t.A[t.A.length - 1].num; return a === 'D' ? `Départ à ${z}` : z === 'D' ? `${a} au départ` : `${a} à ${z}`; };
function lienG() { // l'icône ouvre la balade qui contient le lieu mis en avant
  const T = troncons(jour), W = T.filter(t => t.A), i = puce === 'jour' ? rangActif : 0, t = [...W].reverse().find(t => t.A.some(r => r.i === i) && t.A[t.A.length - 1].i !== i) || W.find(t => t.A[0].i > i) || W[W.length - 1], a = $('#bGoogle');
  a.hidden = !t; if (!t) return; a.href = urlG(t); a.querySelector('span').textContent = nomT(t).replace('au départ', 'à D').replace('Départ', 'D'); a.setAttribute('aria-label', `Ouvrir les étapes ${nomT(t)} dans Google Maps`);
}
function exporte() {
  fiche.id = null; const T = troncons(jour);
  boite(`<div class="in" style="padding-top:22px"><h2>${JOURS[jour].long} dans Google Maps</h2><p class="q">Chaque balade s'ouvre avec toutes ses étapes, dans l'ordre.</p>${T.map(t => t.A ? `<a class="balade" style="--c:${COUL[jour]}" target="_blank" rel="noopener" href="${esc(urlG(t))}">${ic('gmaps')}<span><b>Étapes ${esc(nomT(t))}</b>${esc(t.A[0].l.n)} → ${esc(t.A[t.A.length - 1].l.n)}<br>${metres(t.A.slice(1).reduce((s, r) => s + (r.leg?.L || 0), 0))} à pied</span></a>` : `<a class="balade fine" target="_blank" rel="noopener" href="${esc(urlG(t))}"><span>${t.leg.rames.map(x => ligne(x.l)).join(' ')} Métro vers ${esc(t.a.l.n)}, ${t.leg.min} min</span></a>`).join('')}<p class="q" style="font-size:15px">Installe l'app Google Maps : dans Safari seul, Google limite les étapes.</p></div>`, true);
}
const ligne = l => { const c = Trajets.metro.co['M' + l] || '#666', cl = ['1', '3bis', '5', '6', '7', '7bis', '8', '9', '10', '13'].includes(l); return `<i class="ligne" style="font-style:normal;background:${c};color:${cl ? '#111' : '#fff'}">${esc(l)}</i>`; };
function pasHtml(p) { return p.pas.map((x, i) => `<li>${i ? (x.t === 'à gauche' || x.t === 'à droite' ? x.t[0].toUpperCase() + x.t.slice(1) + ' : ' : 'Continuez : ') : ''}${esc(x.n)}<span>${metres(x.L)}</span></li>`).join(''); }
function legHtml(r) {
  const g = r.leg; if (!g) return '';
  const b = P[r.l.id], url = `https://www.google.com/maps/dir/?api=1&destination=${b.la},${b.lo}&travelmode=${g.type === 'pied' ? 'walking' : 'transit'}`;
  const tete = g.type === 'pied' ? `${ic('pied')} ${g.min} min · ${metres(g.L)}` : `${g.rames.map(x => ligne(x.l)).join('')} ${g.min} min en métro`;
  const det = g.type === 'pied' ? pasHtml(g) : `<li>À pied jusqu'à ${esc(g.rames[0].de)}<span>${g.w1.min} min</span></li>` + g.rames.map(x => `<li><div><b>Ligne ${esc(x.l)}</b> direction ${esc(x.dir)}, descendez à ${esc(x.a)}</div><span>${x.n} arrêt${x.n > 1 ? 's' : ''}</span></li>`).join('') + pasHtml(g.w2);
  return `<details class="trajet"><summary>${tete}<em>Rue par rue</em></summary><ol>${det}</ol><div class="rang" style="margin-top:10px"><a class="bt" target="_blank" rel="noopener" href="${url}">${ic('aller')}Google Maps</a>${g.type === 'metro' ? `<button class="bt" data-a="mode" data-m="pied" data-i="${r.i}">Plutôt à pied</button>` : g.L > 700 ? `<button class="bt" data-a="mode" data-m="metro" data-i="${r.i}">Plutôt en métro</button>` : ''}</div></details>`;
}
function dListe() {
  const { R, w, fin } = calcule(jour), c = COUL[jour], j = S.j[jour], ouv = [...document.querySelectorAll('#liste details')].map(d => d.open), n = R.filter(r => r.num !== 'D').length;
  const mog = R.find(r => r.l.id === 'mogador'), av = [];
  if (jour === 1 && !mog) av.push('Le Roi Lion n\'est plus dans ton dimanche : il commence à 15 h.');
  if (mog && jour === 1 && mog.arr > mn('14:40')) av.push(`Attention : tu arriverais au théâtre à ${hm(mog.arr)}. Les portes ferment à 14 h 55.`);
  R.filter(r => r.retard > 5 && !(r === mog && av.length)).forEach(r => av.push(`${r.l.n} : arrivée vers ${hm(r.arr)}, soit ${duree(Math.round(r.retard))} de retard sur l'heure prévue.`));
  $('#liste').innerHTML = `<p class="resume"><b>${JOURS[jour].long}</b><br>${n} étape${n > 1 ? 's' : ''}, ${metres(w)} à pied, fin vers ${hm(fin)}.</p>
  <div class="actions defile"><button class="bt fort" data-a="ajoute">${ic('plus')}Ajouter</button><button class="bt" data-a="adresse">${ic('gmaps')}Une adresse</button><button class="bt google" data-a="exporte">${ic('gmaps')}Google Maps</button><button class="bt" data-a="carte">${ic('carte')}Sur la carte</button><button class="bt" data-a="range">Raccourcir le trajet</button><label class="bt">Départ <input type="time" id="depart" value="${j.d}" style="border:0;background:none;width:auto"></label><button class="bt" data-a="remet">Programme d'origine</button></div>
  ${av.map(a => `<p class="alerte">${esc(a)}</p>`).join('')}` + R.map((r, i) => r.num === 'D' ? `${legHtml(r)}<button class="etape" data-a="fiche" data-id="hotel" style="--c:${c}">${img(r.l.p)}<span><b>${esc(r.l.n)}</b>${i ? 'Retour vers' : 'Départ à'} ${hm(r.arr)}</span></button>` : `${legHtml(r)}<article class="arret ${r.vu ? 'vu' : ''}" style="--c:${c}"><button class="photo" data-a="fiche" data-id="${esc(r.l.id)}" aria-label="${esc('Ouvrir ' + r.l.n)}">${img(r.l.p, r.l.n)}${r.l.cap ? `<i class="leg">${esc(r.l.cap)}</i>` : ''}</button><span class="num" style="padding:0 6px">${r.num}</span><button class="coeur ${S.aime[r.l.id] ? 'on' : ''}" data-a="aime" data-id="${esc(r.l.id)}" aria-label="J'aime" aria-pressed="${!!S.aime[r.l.id]}">${ic('coeur')}</button><div class="corps"><div class="heure">${hm(r.arr)}${r.num === 'D' ? '' : ` · ${duree(r.dur)}`}${r.s.f ? ' · heure fixe' : ''}</div><h2>${esc(r.l.n)}</h2><p>${esc(r.l.q)}</p>${r.s.o ? `<div class="options">${r.s.o.map(o => P[o]).filter(Boolean).map(o => `<button class="${o.id === r.l.id ? 'on' : ''}" data-a="option" data-i="${i}" data-id="${esc(o.id)}">${img(o.p)}<span>${esc(o.n)}</span></button>`).join('')}</div>` : ''}<div class="mini"><button class="fait ${r.vu ? 'on' : ''}" data-a="vu" data-id="${esc(r.l.id)}" aria-label="Déjà vu" aria-pressed="${!!r.vu}">${ic('ok')}</button><button data-a="regle" data-i="${i}" class="bt horaire">Horaire</button><s></s><button data-a="monte" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Monter">${ic('haut')}</button><button data-a="descend" data-i="${i}" ${i < R.length - 1 ? '' : 'disabled'} aria-label="Descendre">${ic('bas')}</button><button data-a="ote" data-i="${i}" aria-label="Retirer">${ic('x')}</button></div></div></article>`).join('') + (R.length ? '' : '<p class="resume">Journée vide. Ajoute une première étape.</p>');
  document.querySelectorAll('#liste details').forEach((d, i) => d.open = !!ouv[i] && dListe.j === jour); dListe.j = jour;
  $('#depart').onchange = e => { if (e.target.value) { j.d = e.target.value; change(); } };
}
$('#liste').onclick = e => {
  const b = e.target.closest('[data-a]'); if (!b) return; const { a, id } = b.dataset, i = +b.dataset.i, s = S.j[jour].s;
  ({ fiche: () => fiche(id), aime: () => aime(id), vu: () => { S.vu[id] ? delete S.vu[id] : S.vu[id] = 1; change(); }, ajoute: () => { ouvre('explorer'); dit('Touche un lieu, puis choisis le jour'); }, adresse: () => nouveau(null, false, jour), carte: () => { puce = 'jour'; ouvre('carte'); dCarte(); cadreJour(); }, monte: () => { [s[i - 1], s[i]] = [s[i], s[i - 1]]; change(); }, descend: () => { [s[i + 1], s[i]] = [s[i], s[i + 1]]; change(); }, ote: () => { const x = s.splice(i, 1)[0]; change(); dit(P[x.id].n + ' retiré', () => { s.splice(i, 0, x); change(); }); }, option: () => { s[i].id = id; delete s[i].dur; change(); }, mode: () => { s[i].mode = b.dataset.m; change(); }, regle: () => regle(i), range, exporte, remet: () => { const av = S.j[jour]; S.j[jour] = origine(jour); change(); dit('Programme d\'origine remis', () => { S.j[jour] = av; change(); }); } })[a]?.();
};
function range() { // garde les heures fixes et réordonne les étapes entre elles
  const s = S.j[jour].s, av = [...s], d = (a, b) => Trajets.dist(pt(P[a.id]), pt(P[b.id])); let i = 0; const out = [];
  while (i < s.length) { out.push(s[i]); let k = i + 1; const bloc = []; while (k < s.length && !s[k].f && P[s[k].id].id !== 'hotel') bloc.push(s[k++]); const fin = s[k];
    if (bloc.length > 1) { const deb = s[i]; let best = [], cur = deb; const reste = [...bloc]; while (reste.length) { reste.sort((a, b) => d(cur, a) - d(cur, b)); cur = reste.shift(); best.push(cur); } const cout = o => o.reduce((t, x, n) => t + d(n ? o[n - 1] : deb, x), 0) + (fin ? d(o[o.length - 1], fin) : 0); if (cout(bloc) < cout(best)) best = bloc; for (let ok = true; ok;) { ok = false; for (let a = 0; a < best.length - 1; a++) for (let b = a + 1; b < best.length; b++) { const t = [...best.slice(0, a), ...best.slice(a, b + 1).reverse(), ...best.slice(b + 1)]; if (cout(t) < cout(best) - 1) { best = t; ok = true; } } } out.push(...best); } else out.push(...bloc);
    i = k; }
  const l0 = calcule(jour).w; S.j[jour].s = out; const l1 = calcule(jour).w; if (l1 >= l0 - 30) { S.j[jour].s = av; dit('Le trajet est déjà au plus court'); return; } change(); dit(metres(l0 - l1) + ' de marche en moins', () => { S.j[jour].s = av; change(); });
}
const carteL = p => `<div class="carteL"><button data-id="${esc(p.id)}">${img(p.p, p.n) || '<img alt="" src="icone.png">'}${p.e ? `<i class="et">${ic('etoile')}</i>` : ''}${p.cap ? `<i class="leg">${esc(p.cap)}</i>` : ''}<b>${esc(p.n)}</b><small>${ici ? metres(Trajets.dist(ici, pt(p)) * 1.25) + ' · ' : ''}${esc(p.q)}</small></button><button class="coeur ${S.aime[p.id] ? 'on' : ''}" data-aime="${esc(p.id)}" aria-label="J'aime" aria-pressed="${!!S.aime[p.id]}">${ic('coeur')}</button></div>`;
const rang = p => (S.aime[p.id] ? -4 : 0) + (STARS.has(p.id) ? 0 : 2) + (p.cap ? 3 : 0);
const parDist = A => ici ? A.sort((a, b) => Trajets.dist(ici, pt(a)) - Trajets.dist(ici, pt(b))) : A.sort((a, b) => rang(a) - rang(b));
function dGrilles() {
  puces($('#puces2'), puce2, k => { puce2 = k; dGrilles(); $('#explorer').scrollTop = 0; }, 'jour');
  $('#grille').innerHTML = parDist(filtre(puce2)).map(carteL).join('') || (puce2 === 'perso' ? '<p class="vide">Touche « Mon lieu » pour ajouter une adresse et lui donner un nom.</p>' : '<p class="vide">Rien ici pour l\'instant.</p>');
  $('#grille2').innerHTML = parDist(filtre('aime')).map(carteL).join('') || '<p class="vide">Touche le cœur d\'un lieu : il s\'affichera ici, et passera devant les autres sur la carte.</p>';
}
for (const q of ['#grille', '#grille2']) $(q).onclick = e => { const c = e.target.closest('[data-aime]'), b = e.target.closest('[data-id]'); if (c) aime(c.dataset.aime); else if (b) fiche(b.dataset.id); };
function aime(id) { S.aime[id] ? delete S.aime[id] : S.aime[id] = 1; change(); }
function change() { sauve(); tout(); if (!$('#fiche').hidden && fiche.id) fiche(fiche.id, true); }
function tout() { dJours(); dVar(); dCarte(); if (vue === 'programme') dListe(); dGrilles(); }
function ouvre(v) { vue = v; document.querySelectorAll('.vue').forEach(x => x.classList.toggle('on', x.id === v)); document.querySelectorAll('#onglets button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); if (v === 'programme') dListe(); if (v === 'boutiques') dShop(); if (v === 'carte') { Carte.taille(); if (aCadrer) { aCadrer = false; cadreJour(); } } }
$('#onglets').onclick = e => { const b = e.target.closest('button'); if (b) { ferme(); ouvre(b.dataset.v); } };

// ---- fiche d'un lieu
function boite(html, sans) { const f = $('#fiche'); f.innerHTML = `<button class="ferme" aria-label="Fermer">${ic('x')}</button>` + html; f.classList.toggle('sans', !!sans); f.classList.remove('haute'); f.hidden = $('#voile').hidden = false; f.querySelector('.ferme').onclick = ferme; }
function ferme() { $('#fiche').hidden = $('#voile').hidden = true; fiche.id = null; }
$('#voile').onclick = ferme; addEventListener('keydown', e => e.key === 'Escape' && ferme());
function fiche(id, garde) {
  const p = P[id], y = $('#fiche').scrollTop; if (!p) return; fiche.id = id; const m = Trajets.procheMetro(pt(p)), jj = S.j.map(j => j.s.some(s => s.id === id));
  const d = ici && Trajets.dist(ici, pt(p)) < 25000 ? metres(Trajets.dist(ici, pt(p)) * 1.25) : '';
  const gal = [p.p, ...(p.g || [])], gx = garde && $('#fiche .piste')?.scrollLeft;
  boite(`${p.p ? `<div class="photo${gal.length > 1 ? ' gal' : ''}"><div class="piste">${gal.map((g, i) => img(g, p.n + (i ? ', photo ' + (i + 1) : '')).replace(' loading="lazy"', '')).join('')}</div>${p.cap ? `<small>${esc(p.cap)}</small>` : ''}${gal.length > 1 ? `<i class="points">${gal.map((g, i) => `<u class="${i ? '' : 'on'}"></u>`).join('')}</i>` : ''}</div>` : ''}<div class="in">${p.e ? `<p class="must">${ic('etoile')}Incontournable</p>` : ''}<h2>${esc(p.n)}</h2><p class="q">${esc(p.q)}</p>
  <div class="rang"><button class="bt ${S.aime[id] ? 'aime' : ''}" data-f="aime">${ic('coeur')}${S.aime[id] ? 'Aimé' : "J'aime"}</button><button class="bt fort" data-f="aller">${ic('pied')}Y aller</button>${p.tel ? `<a class="bt" href="tel:${p.tel.replace(/ /g, '')}">${ic('tel')}Appeler</a>` : ''}</div>
  ${p.v.length ? `<ul class="voir">${p.v.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${p.s ? `<p class="astuce">${esc(p.s)}</p>` : ''}
  ${id === 'hotel' ? '' : `<h3>Dans mon programme</h3><div class="ajout">${JOURS.map((j, i) => `<button class="j${i} ${jj[i] ? 'on' : ''}" data-f="jour" data-j="${i}" aria-pressed="${jj[i]}">${jj[i] ? 'Retirer' : 'Ajouter'}<br>${j.n}</button>`).join('')}</div>`}
  <dl>${p.a && p.a !== p.q ? `<div>${esc(p.a)}</div>` : ''}${p.h ? `<div>${esc(p.h)}</div>` : ''}${p.tel ? `<div>${esc(p.tel)}</div>` : ''}<div>${CATN[p.c]} · compte ${duree(p.m || 15)}${d ? ' · à ' + d + ' de toi' : ''}</div>${m ? `<div>Métro ${esc(m.s[0])} ${m.s[4].filter(x => /^\d/.test(x)).map(ligne).join(' ')} à ${metres(m.d * 1.25)}</div>` : ''}${p.c === 'perso' ? '' : `<div><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.n.replace(/ :.*/, '') + ' ' + p.a + ' Paris')}">Horaires et avis dans Google Maps</a></div>`}</dl>${p.hi ? `\n  <h3>L'histoire</h3><p class="hist">${esc(p.hi)}</p>` : ''}
  <h3>Ma note</h3><textarea id="note" rows="2" placeholder="Réservation, idée, souvenir">${esc(S.note[id] || '')}</textarea>${p.c === 'perso' ? '<div class="rang"><button class="bt" data-f="modifie">Modifier</button><button class="bt" data-f="efface">Supprimer</button></div>' : ''}</div>`, !p.p);
  if (garde) $('#fiche').scrollTop = y; else $('#fiche').scrollTop = 0;
  const pi = $('#fiche .piste'); if (pi) { if (gx) pi.scrollLeft = gx; const pts = () => { const i = Math.round(pi.scrollLeft / (pi.children[0].offsetWidth || 1)), z = pi.scrollLeft + pi.clientWidth > pi.scrollWidth - 8 ? gal.length - 1 : i; document.querySelectorAll('#fiche .points u').forEach((u, k) => u.classList.toggle('on', k === (pi.scrollLeft < 8 ? 0 : z))); }; pi.onscroll = pts; if (gx) pts(); }
  $('#note').onchange = e => { e.target.value.trim() ? S.note[id] = e.target.value.trim() : delete S.note[id]; sauve(); };
  $('#fiche').onclick = e => {
    const b = e.target.closest('[data-f]'); if (!b) return; const f = b.dataset.f;
    if (f === 'aime') aime(id); if (f === 'aller') aller(p);
    if (f === 'jour') { const k = +b.dataset.j; if (jj[k]) { S.j[k].s = S.j[k].s.filter(s => s.id !== id); dit('Retiré de ' + JOURS[k].n); } else { insere(k, id); dit('Ajouté à ' + JOURS[k].n); } jour = k; change(); }
    if (f === 'modifie') return nouveau(p, true);
    if (f === 'efface') { S.perso = S.perso.filter(x => x.id !== id); index(); ferme(); change(); }
  };
}
function insere(k, id) { // à l'endroit qui allonge le moins la journée
  const s = S.j[k].s, x = pt(P[id]); let b = s.length, c = Infinity; const d = (a, q) => Trajets.dist(a, q);
  for (let i = 1; i < s.length; i++) { const a = pt(P[s[i - 1].id]), z = pt(P[s[i].id]), t = d(a, x) + d(x, z) - d(a, z); if (t < c) { c = t; b = i; } } s.splice(b, 0, { id });
}
function regle(i) {
  const s = S.j[jour].s[i], l = P[s.id]; fiche.id = null;
  boite(`<div class="in" style="padding-top:22px"><h2>${esc(l.n)}</h2><h3 style="margin-top:14px">Durée sur place, en minutes</h3><input class="champ" id="rdur" type="number" inputmode="numeric" min="0" max="600" value="${s.dur ?? l.m}"><h3>Heure fixe (réservation), facultatif</h3><input class="champ" id="rh" type="time" value="${s.f || ''}"><div class="rang"><button class="bt fort" id="rok">Enregistrer</button><button class="bt" id="rno">Sans heure fixe</button></div></div>`, true);
  const fin = f => { const d = parseInt($('#rdur').value); if (d >= 0) s.dur = Math.min(d, 600); f ? s.f = f : delete s.f; ferme(); change(); };
  $('#rok').onclick = () => fin($('#rh').value); $('#rno').onclick = () => fin('');
}
// ---- où suis-je
let suivi = null;
function localise(apres, muet) {
  if (!navigator.geolocation) return bloque();
  if (!muet) dit('Recherche de ta position…'); let vu = !!muet; if (suivi !== null) navigator.geolocation.clearWatch(suivi);
  suivi = navigator.geolocation.watchPosition(g => { const p = [g.coords.longitude, g.coords.latitude], loin = Trajets.dist(p, [2.345, 48.86]) > 14000; marche(g.coords, p); pose(p, !vu && !loin); if (!vu) { vu = true; $('#bLoc').classList.add('on'); if (loin) dit('Tu n\'es pas encore à Paris : ta position s\'affichera sur place'); else apres?.(); } }, e => { if (!vu) bloque(e.code); }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 12000 });
}
function pose(p, centre) { const avant = ici; ici = p; Carte.ici(p); if (centre) { ouvre('carte'); Carte.va(p); } if (!avant || Trajets.dist(avant, p) > 60) dGrilles(); }
function bloque(code) {
  $('#toast').classList.remove('on');
  const dansClaude = location.hostname.endsWith('claudeusercontent.com') || window.claude?.use;
  fiche.id = null; boite(`<div class="in" style="padding-top:22px"><h2>Où es-tu ?</h2><p class="q">${dansClaude ? 'Dans Claude, la page n\'a accès ni au GPS ni à la boussole. Les deux marchent dans <a href="https://simondelforge.github.io/paris-en-poche/" target="_blank" rel="noopener">la version web</a>. Sinon, deux façons de te placer :' : code === 3 ? 'Pas de signal GPS pour l\'instant. Deux façons de te placer :' : 'La localisation est refusée pour cette page. Tu peux l\'autoriser dans Réglages, Safari, Position. Sinon :'}</p><ul class="voir"><li>Appuie longuement sur la carte à l'endroit où tu es.</li><li>Ou choisis la station de métro la plus proche :</li></ul><input class="champ" id="gq" placeholder="Nom de la station" autocomplete="off"><div id="gr" class="rang"></div><p class="q">Le bouton « Google Maps » de chaque trajet, lui, part toujours de ta vraie position.</p></div>`, true);
  const st = Trajets.metro.st.filter(s => s[3] === 'M'), rend = () => { const q = plat($('#gq').value); $('#gr').innerHTML = (q ? st.filter(s => plat(s[0]).includes(q)).slice(0, 6) : ['Madeleine', 'Concorde', 'Saint-Paul (Le Marais)', 'Abbesses', 'Grands Boulevards'].map(n => st.find(s => s[0] === n)).filter(Boolean)).map(s => `<button class="bt" data-x="${s[1]}" data-y="${s[2]}">${esc(s[0])}</button>`).join(''); };
  rend(); $('#gq').oninput = rend; $('#gr').onclick = e => { const b = e.target.closest('button'); if (b) { ferme(); pose([+b.dataset.x, +b.dataset.y], true); } };
}
// ---- la carte tourne avec moi. Premier appui : ma position. Deuxième : la carte s'oriente. Troisième : nord en haut.
let tCap = 0, dernier = null, decal = null, tOr = 0, relAv = 0, capteur = false;
function boussole(e) { // le gyroscope donne le mouvement, fluide et immédiat ; la boussole corrige doucement le nord
  const t = performance.now(), dt = Math.max(.004, Math.min(.2, (t - tOr) / 1000)), R = Math.PI / 180, ec = (a, b) => ((b - a) % 360 + 540) % 360 - 180; tOr = t;
  const ios = typeof e.webkitCompassHeading === 'number', bon = ios && !(e.webkitCompassAccuracy < 0), th = (screen.orientation?.angle ?? window.orientation ?? 0) * R;
  if (e.alpha === null || e.alpha === undefined) { if (!bon) return; tCap = Date.now(); return Carte.direction(e.webkitCompassHeading + th / R, 160); }
  const a = e.alpha * R, b = e.beta * R, g = e.gamma * R, A = Math.sin(a), a1 = Math.cos(a), B = Math.sin(b), b1 = Math.cos(b), G = Math.sin(g), g1 = Math.cos(g), c = Math.cos(th), s = Math.sin(th);
  const w = Math.max(0, Math.min(1, (c * B - s * b1 * G - .7) / .3)); // téléphone levé devant soi : on prend la direction du dos de l'appareil
  const E = -c * b1 * A + s * (a1 * g1 - A * B * G) - w * (a1 * G + A * B * g1), N = c * b1 * a1 + s * (A * g1 + a1 * B * G) - w * (A * G - a1 * B * g1), rel = Math.atan2(E, N) / R;
  if (ios) {
    const v = Math.abs(ec(relAv, rel)) / dt; relAv = rel;
    if (bon && (decal === null || (b1 > .35 && v < 40))) { const n = e.webkitCompassHeading + e.alpha; if (decal === null) decal = n; else { const er = ec(decal, n); decal += er * (1 - Math.exp(-dt / (Math.abs(er) > 20 ? .3 : 1.5))); } }
    if (decal === null) return;
  } else if (e.absolute) decal = 0; else return;
  tCap = Date.now(); Carte.direction(rel + decal);
}
async function ecoute() { // à appeler pendant un appui : l'iPhone demande l'accord
  if (capteur) return true; const D = window.DeviceOrientationEvent; let ok = !!D; try { if (D?.requestPermission) ok = await D.requestPermission() === 'granted'; } catch { ok = false; }
  if (ok && !capteur) { capteur = true; window.addEventListener('ondeviceorientationabsolute' in window ? 'deviceorientationabsolute' : 'deviceorientation', boussole); }
  return ok;
}
function marche(c, p) { // sans boussole : la direction vient des pas
  if (Date.now() - tCap < 4000) { dernier = p; return; }
  if (c.heading !== null && !isNaN(c.heading) && c.speed > .5) { dernier = p; return Carte.direction(c.heading, 400); }
  if (!dernier) return dernier = p; const d = Trajets.dist(dernier, p); if (d < Math.max(10, Math.min(25, c.accuracy || 0))) return;
  Carte.direction(Math.atan2((p[0] - dernier[0]) * Math.cos(p[1] * Math.PI / 180), p[1] - dernier[1]) * 180 / Math.PI, 400); dernier = p;
}
async function oriente() {
  await ecoute();
  Carte.suis(true); dit('La carte tourne avec toi. Touche encore pour arrêter.');
  setTimeout(() => { if (Carte.suit() && !tCap) dit('Boussole indisponible : la carte s\'oriente quand tu marches'); }, 2700);
}
$('#bLoc').onclick = () => {
  if (navigator.geolocation && !window.claude) ecoute();
  if (Carte.suit()) { Carte.nord(); return dit('Nord en haut. La carte ne tourne plus avec toi.'); }
  if ($('#bLoc').classList.contains('on') && ici && Trajets.dist(ici, [2.345, 48.86]) < 14000 && Carte.auCentre(ici)) return oriente();
  localise(() => dit('Te voilà', oriente, 'Orienter la carte'));
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && suivi !== null) localise(null, true); });
Carte.surTourne(() => {
  const s = Carte.suit(), a = Carte.angle(), droit = Math.abs(a) < .5, b = $('#bNord'), v = droit && !s && !Carte.libre(), l = $('#bLoc');
  b.hidden = droit && !s && Carte.libre(); if (b.dataset.v !== String(v)) { b.dataset.v = v; b.innerHTML = ic(v ? 'verrou' : 'nord'); b.setAttribute('aria-label', v ? 'Rotation bloquée. Toucher pour la réactiver' : 'Remettre le nord en haut'); }
  b.firstElementChild.style.transform = v ? '' : `rotate(${-a}deg)`;
  if (l.classList.contains('cap') !== s) { l.classList.toggle('cap', s); l.innerHTML = ic(s ? 'cap' : 'loc'); l.setAttribute('aria-label', s ? 'Arrêter d\'orienter la carte' : 'Me localiser'); }
});
function bloqueRotation(v) { Carte.rotation(!v); try { localStorage.setItem('paris-tourne', v ? '0' : '1'); } catch {} }
$('#bNord').onclick = () => {
  if ($('#bNord').dataset.v === 'true') { bloqueRotation(false); return dit('Tu peux de nouveau tourner la carte à deux doigts'); }
  Carte.nord(); if (Carte.libre()) dit('Nord en haut', () => { bloqueRotation(true); }, 'Bloquer la rotation'); else dit('Nord en haut');
};
try { if (localStorage.getItem('paris-tourne') === '0') Carte.rotation(false); } catch {}
function aller(p) {
  const url = m => `https://www.google.com/maps/dir/?api=1&destination=${p.la},${p.lo}&travelmode=${m}`, dep = ici && Trajets.dist(ici, pt(p)) < 25000 ? ici : null; fiche.id = null;
  const t = dep && Trajets.trajet(dep, pt(p));
  boite(`<div class="in" style="padding-top:22px"><h2>Vers ${esc(p.n)}</h2>${t ? `<p class="q">${t.type === 'pied' ? `${t.min} min à pied, ${metres(t.L)}` : `${t.min} min en métro ${t.rames.map(x => ligne(x.l)).join(' ')}`}</p><details class="trajet" open style="--c:${COUL[jour]};margin-left:0"><summary>Rue par rue</summary><ol>${t.type === 'pied' ? pasHtml(t) : `<li>À pied jusqu'à ${esc(t.rames[0].de)}<span>${t.w1.min} min</span></li>` + t.rames.map(x => `<li><div><b>Ligne ${esc(x.l)}</b> direction ${esc(x.dir)}, descendez à ${esc(x.a)}</div><span>${x.n} arrêt${x.n > 1 ? 's' : ''}</span></li>`).join('') + pasHtml(t.w2)}</ol></details>` : '<p class="q">Google Maps te guide depuis ta position actuelle.</p>'}<div class="rang"><a class="bt fort" target="_blank" rel="noopener" href="${url('walking')}">${ic('pied')}À pied</a><a class="bt" target="_blank" rel="noopener" href="${url('transit')}">En métro</a>${t ? '<button class="bt" id="gv">Voir sur la carte</button>' : '<button class="bt" id="gl">Partir d\'ici dans l\'app</button>'}</div></div>`, true);
  if (t) $('#gv').onclick = () => { ferme(); ouvre('carte'); Carte.trace([t], COUL[jour], Trajets.metro.co); Carte.cadre([dep, pt(p)]); }; else $('#gl').onclick = () => localise(() => aller(p));
}
Carte.surLong(o => {
  const p = [o.lng, o.lat]; fiche.id = null;
  boite(`<div class="in" style="padding-top:22px"><h2>Cet endroit</h2><div class="rang" style="margin-top:14px"><button class="bt fort" id="li">${ic('loc')}Je suis ici</button></div><h3>Ou créer mon propre point</h3><input class="champ" id="ln" placeholder="Nom, par exemple : parking" maxlength="60"><div class="rang"><button class="bt" id="lc">${ic('plus')}Créer le point</button></div></div>`, true);
  $('#li').onclick = () => { ferme(); pose(p, true); };
  $('#lc').onclick = () => { const n = $('#ln').value.trim(); if (!n) return $('#ln').focus(); const id = 'p' + Date.now(); S.perso.push({ id, n, c: 'perso', la: p[1], lo: p[0], p: '', q: 'Un point ajouté par toi.', v: [], s: '', m: 15, t: [], a: '', tel: '', h: '', cap: '' }); index(); change(); fiche(id); };
});
// ---- une ligne de métro : en gras sur la carte, ses stations dessous, et la direction à suivre
let laLigne = null; const traces = l => Trajets.metro.li.filter(r => r[0] === l).map(r => r[3].map(n => [Trajets.metro.st[n][1], Trajets.metro.st[n][2]]));
function fermeLigne() { if (!laLigne) return; laLigne = null; $('#ligne').hidden = true; $('#ligne').innerHTML = ''; $('#carte').classList.remove('enLigne'); Carte.ligne(null); }
const corresp = (s, l) => s[4].filter(x => x !== l && /^\d/.test(x)).map(ligne).join('') + s[4].filter(x => /^[A-E]$/.test(x)).map(x => `<i class="rer">${x}</i>`).join('');
function ouvreLigne(l, { ou, k, autres = [] } = {}) {
  const M = Trajets.metro, p = M.plan[l]; if (!p) return; const T = p.t.flatMap(t => t[1]), c = M.co['M' + l], de = (a, b) => a.slice().sort((x, y) => Trajets.dist(b, [M.st[x][1], M.st[x][2]]) - Trajets.dist(b, [M.st[y][1], M.st[y][2]]))[0];
  if (k === undefined && ou) k = de(T, ou); const moi = ici && Trajets.dist(ici, [M.st[de(T, ici)][1], M.st[de(T, ici)][2]]) < 3000 ? de(T, ici) : null;
  const prog = []; S.j.forEach((j, i) => calcule(i).R.forEach(r => r.leg?.rames?.forEach(x => x.l === l && prog.push({ ...x, i })))); const pr = prog.find(x => x.i === jour) || prog[0];
  laLigne = l; ferme(); $('#res').hidden = true;
  const rang = (n, sens) => { const s = M.st[n], b = [n === moi ? `<u>La plus proche de toi, ${metres(Trajets.dist(ici, [s[1], s[2]]) * 1.25)}</u>` : '', pr?.de === s[0] ? `<u>${JOURS[pr.i].n} : monte ici, direction ${esc(pr.dir)}</u>` : '', pr?.a === s[0] ? `<u>${JOURS[pr.i].n} : descends ici</u>` : ''].join(''); return `<button class="st ${n === k ? 'vise' : ''}" data-s="${n}"><i class="pt"></i><span><b>${esc(s[0])}</b>${b}</span>${sens ? `<em>${sens === 'h' ? '▲' : '▼'}</em>` : ''}<span class="co">${corresp(s, l)}</span></button>`; };
  const z = $('#ligne'); z.style.setProperty('--c', c || '#666'); z.innerHTML = `<header>${ligne(l)}<h2>Ligne ${esc(l.replace('bis', ' bis'))}</h2>${autres.length ? `<span class="aussi">Aussi ici ${autres.map(a => `<button data-l="${a}" aria-label="Ligne ${a}">${ligne(a)}</button>`).join('')}</span>` : ''}<button class="tout" data-tout>Voir en entier</button><button class="ferme" aria-label="Fermer la ligne">${ic('x')}</button></header>
  <div class="liste"><p class="dir haut"><i>▲</i><span>Vers le haut : direction <b>${esc(p.h)}</b></span></p>${p.t.map(([t, A, s]) => (t ? `<h3>${esc(t)}</h3>` : '') + A.map(n => rang(n, s)).join('')).join('')}<p class="dir basd"><i>▼</i><span>Vers le bas : direction <b>${esc(p.b)}</b></span></p></div>`;
  z.hidden = false; $('#carte').classList.add('enLigne'); if (vue !== 'carte') ouvre('carte'); if (!$('#bMetro').classList.contains('on')) $('#bMetro').click();
  Carte.ligne(l, T.map(n => { const s = M.st[n]; return { k: n, n: s[0], p: [s[1], s[2]], f: n === k }; }), traces(l), c);
  const li = z.querySelector('.liste'), v = z.querySelector('.vise'); if (v) li.scrollTop = v.offsetTop - li.clientHeight / 2 + 20; const haut = () => $('#map').clientHeight - z.offsetHeight; if (ou) Carte.montre(ou, haut()); else if (k !== undefined) Carte.montre([M.st[k][1], M.st[k][2]], haut());
  z.onclick = e => {
    const a = e.target.closest('[data-l]'), s = e.target.closest('[data-s]'); if (e.target.closest('.ferme')) return fermeLigne();
    if (a) return ouvreLigne(a.dataset.l, { ou, k: undefined, autres: [l, ...autres].filter(x => x !== a.dataset.l) });
    if (e.target.closest('[data-tout]')) return Carte.cadre(T.map(n => [M.st[n][1], M.st[n][2]]), z.offsetHeight + 14, 78);
    if (s) { viseArret(+s.dataset.s); Carte.va([M.st[+s.dataset.s][1], M.st[+s.dataset.s][2]], 15.4, -z.offsetHeight / 2 + 30); }
  };
}
function viseArret(k) { // la station choisie, sur la carte et dans la liste
  const z = $('#ligne'), M = Trajets.metro, T = M.plan[laLigne].t.flatMap(t => t[1]); z.querySelectorAll('.st').forEach(b => b.classList.toggle('vise', +b.dataset.s === k));
  Carte.ligne(laLigne, T.map(n => ({ k: n, n: M.st[n][0], p: [M.st[n][1], M.st[n][2]], f: n === k })), traces(laLigne), M.co['M' + laLigne]); const li = z.querySelector('.liste'), v = z.querySelector('.vise'); if (v) li.scrollTo({ top: v.offsetTop - li.clientHeight / 2 + 20, behavior: 'smooth' });
}
Carte.surTap(x => { $('#q').blur(); $('#res').hidden = true; if (!x) return fermeLigne(); if (x.arret !== undefined) return viseArret(x.arret); if (x.ligne) return ouvreLigne(x.ligne, x); if (x.lieu) return fiche(x.lieu); if (x.rue !== undefined) return rue(x.rue); const s = Trajets.metro.st[x.gare]; gare(s); });
function gare(s) { fiche.id = null; const pr = L.filter(p => p.id !== 'hotel').map(p => ({ p, d: Trajets.dist([s[1], s[2]], pt(p)) * 1.25 })).sort((a, b) => a.d - b.d).slice(0, 6); boite(`<div class="in" style="padding-top:22px"><h2>${esc(s[0])}</h2><p class="q">${s[4].filter(x => /^\d/.test(x)).map(ligne).join(' ')} ${s[4].filter(x => /^[A-E]$/.test(x)).map(x => 'RER ' + x).join(', ')}</p>${s[4].filter(x => Trajets.metro.plan[x]).map(x => `<button class="dirL" data-l="${x}">${ligne(x)}<span>Direction <b>${esc(Trajets.metro.plan[x].h)}</b><br>Direction <b>${esc(Trajets.metro.plan[x].b)}</b></span>${ic('aller')}</button>`).join('')}<h3 style="margin-top:16px">À voir en sortant</h3></div><div class="grille" style="padding-top:0;padding-bottom:0">${pr.map(({ p }) => carteL(p)).join('')}</div>`, true); $('#fiche').onclick = e => { const lg = e.target.closest('[data-l]'); if (lg) return ouvreLigne(lg.dataset.l, { k: Trajets.metro.st.indexOf(s) }); const c = e.target.closest('[data-aime]'), b = e.target.closest('[data-id]'); if (c) { aime(c.dataset.aime); gare(s); } else if (b) fiche(b.dataset.id); }; }
function rue(k) { // une belle rue, touchée sur la carte
  const r = RS[k], g = r.g, m = g.slice(1).reduce((t, q, i) => t + Trajets.dist(g[i], q), 0), a = g[0], z = g[g.length - 1], c = q => `${q[1]},${q[0]}`; fiche.id = null;
  const pres = L.filter(p => p.id !== 'hotel').map(p => ({ p, d: Math.min(...g.map((q, i) => { if (!i) return Trajets.dist(q, pt(p)); const o = g[i - 1], n = 6; let b = Infinity; for (let t = 1; t <= n; t++) b = Math.min(b, Trajets.dist([o[0] + (q[0] - o[0]) * t / n, o[1] + (q[1] - o[1]) * t / n], pt(p))); return b; })) })).filter(x => x.d < 60).sort((x, y) => x.d - y.d).slice(0, 6);
  boite(`${r.p ? `<div class="photo${r.p.length > 1 ? ' gal' : ''}"><div class="piste">${r.p.map((x, i) => img(x, r.n + (i ? ', photo ' + (i + 1) : '')).replace(' loading="lazy"', '')).join('')}</div>${r.p.length > 1 ? `<i class="points">${r.p.map((x, i) => `<u class="${i ? '' : 'on'}"></u>`).join('')}</i>` : ''}</div>` : ''}<div class="in"${r.p ? '' : ' style="padding-top:22px"'}><p class="belle">${ic(r.x || r.b ? 'sac' : 'rue')}${r.b ? 'Rue commerçante' : 'Belle rue'}</p><h2>${esc(r.n)}</h2><p class="q">${esc(r.w)}</p>${r.b ? `<p class="sens achat"><b>${esc(r.b.q)}${r.b.m ? ', métro ' + esc(r.b.m) : ''}</b>${esc(r.b.l)} ${r.b.d ? DIM[r.b.d][1] : ''}</p>` : ''}${r.s ? `<p class="sens"><b>Le bon sens</b>${esc(r.s)}</p>` : ''}<div class="rang"><button class="bt fort" id="ra">${ic('pied')}Y aller</button>${r.b ? `<button class="bt" id="rv">${ic('carte')}Voir sur la carte</button>` : ''}<a class="bt" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&hl=fr&origin=${c(a)}&destination=${c(z)}&travelmode=walking">La rue dans Google Maps</a></div><p class="q" style="font-size:15px">${metres(m)}, ${Math.max(1, Math.round(m / 65))} min de balade.</p>${pres.length ? '<h3>Dans cette rue ou juste à côté</h3>' : ''}</div>${pres.length ? `<div class="grille" style="padding-top:0;padding-bottom:0">${pres.map(({ p }) => carteL(p)).join('')}</div>` : ''}`, !r.p);
  const pi = $('#fiche .piste'); if (pi) pi.onscroll = () => { const f = pi.scrollLeft + pi.clientWidth > pi.scrollWidth - 8, i = f ? r.p.length - 1 : Math.round(pi.scrollLeft / (pi.children[0].offsetWidth || 1)); document.querySelectorAll('#fiche .points u').forEach((u, k) => u.classList.toggle('on', k === (pi.scrollLeft < 8 ? 0 : i))); };
  $('#fiche').scrollTop = 0; $('#ra').onclick = () => aller({ n: r.n, la: a[1], lo: a[0] }); if (r.b) $('#rv').onclick = () => shopCarte([k]);
  $('#fiche').onclick = e => { const x = e.target.closest('[data-aime]'), b = e.target.closest('[data-id]'); if (x) { aime(x.dataset.aime); rue(k); } else if (b) fiche(b.dataset.id); };
}
// ---- rues commerçantes : le quartier, puis nom de la rue | genre | dimanche | ce qu'on y trouve
// genre : c petites boutiques, d déco et livres, g gourmand, p passages, m grandes enseignes. dimanche : d ouvert, m le matin
const DIM = { d: ['Dimanche', 'Beaucoup de boutiques ouvrent le dimanche.'], m: ['Dim. matin', 'Le dimanche, viens plutôt le matin.'] };
const SHOP = [
  ['Grandes rues animées', 'Du monde, des lumières et plein de magasins à la suite.', `Avenue des Champs-Élysées|m|d|Magasins géants et illuminations.
Boulevard Haussmann|m|d|Galeries Lafayette, Printemps et vitrines de Noël.
Rue du Faubourg-Saint-Honoré|m||Les grandes maisons, à regarder au moins.
Rue Saint-Honoré|m|d|Mode, parfums et cafés, jusqu'au Palais-Royal.
Rue de Rivoli|m|d|Grandes enseignes à l'est, arcades côté Tuileries.
Avenue de l'Opéra|m||Boutiques et cadeaux, avec l'Opéra au bout.
Rue de la Paix|m||Grands joailliers, jusqu'à la place Vendôme.
Avenue Montaigne|m||Haute couture et arbres illuminés.
Boulevard Saint-Germain|m|d|Cafés célèbres, mode et déco.
Rue de Rennes|m|d|Mode et chaussures, rive gauche.
Rue de Sèvres|mg||Le Bon Marché et la Grande Épicerie.
Rue de Passy|m||Mode et enfants, côté 16e.
Rue du Commerce|m||Beaucoup de boutiques, ambiance de quartier.
Avenue des Ternes|m||Près de l'Arc de Triomphe et du marché Poncelet.`],
  ['Marais', 'Le meilleur quartier pour les petites boutiques, vivant le dimanche.', `Rue des Francs-Bourgeois|c|d|Mode, bijoux et parfums, avec aussi des marques connues.
Rue Vieille-du-Temple|c|d|Créateurs, galeries et cafés.
Rue Charlot|cd|d|Jeunes créateurs et design, côté Haut-Marais.
Rue de Poitou|c|d|Mini-boutiques de mode, très calme.
Rue de Bretagne|g|d|Traiteurs, fromagers et marché des Enfants-Rouges.
Rue des Rosiers|cg|d|Vintage, mode et falafels.
Rue du Pont-Louis-Philippe|cd|d|Beaux papiers, bijoux et artisans.
Rue Saint-Paul|d||Antiquaires et déco, autour du Village Saint-Paul.
Rue Saint-Louis-en-l'Île|cg||Jouets, thés, fromages et glaces, sur l'île.`],
  ['Montmartre', 'Créateurs, vintage et bonnes choses à manger.', `Rue des Abbesses|cg|d|Petite mode, bijoux et boulangeries.
Rue des Martyrs|cg|d|Pâtissiers, épiceries fines et créateurs.
Rue Lepic|g|m|Fromagers, bouchers et primeurs.`],
  ['Saint-Germain', 'Chic, avec beaucoup de galeries et de déco.', `Rue de Buci|g|d|Fleuristes, chocolats et terrasses.
Rue de Seine|cd||Galeries, affiches et jolies vitrines.
Rue Jacob|d||Décorateurs, tissus et librairies.
Rue Saint-André-des-Arts|c|d|Bijoux, cadeaux et petites boutiques.
Rue du Bac|dg||Deyrolle, déco et pâtissiers.`],
  ['Passages et centre', 'À l\'abri, parfait s\'il pleut.', `Passage Jouffroy|pd||Jouets, cannes et vieux livres.
Passage Verdeau|pd||Gravures, livres et appareils photo.
Passage des Panoramas|pg||Timbres, cartes anciennes et petites tables.
Galerie Vivienne|pc||Mode, vins et vieille librairie.
Passage du Grand-Cerf|pc||Bijoux, laine et artisans.
Rue Montorgueil|g|m|Pâtissiers, fromagers et terrasses.`],
  ['Rues-marchés', 'La vie de quartier : à faire le matin.', `Rue Mouffetard|g|m|Étals, fromages et crêpes.
Rue Cler|g|m|Traiteurs, fleurs et primeurs.
Rue Saint-Dominique|cg||Boulangeries et mode de quartier.
Rue Poncelet|g|m|Le marché à côté de l'Arc de Triomphe.
Rue de Lévis|g|m|Primeurs, fromagers et petite mode.
Rue Daguerre|g|m|Poissonniers, fromagers et cafés.`],
  ['Canal Saint-Martin', 'Plus jeune, plus décalé.', `Quai de Valmy|cd|d|Livres d'art, vintage et créateurs au bord de l'eau.`]];
const GENRES = [['tout', 'Toutes'], ['m', 'Rues animées'], ['d7', 'Ouvert dimanche'], ['c', 'Petites boutiques'], ['g', 'Gourmand'], ['d', 'Déco et livres'], ['p', 'Passages']];
let RAYONS = [], genre = 'tout';
const milieu = r => r.g[r.g.length >> 1];
function chargeShop() { const st = Trajets.metro.st.filter(s => s[3] === 'M'); RAYONS = SHOP.map(([q, t, l]) => ({ q, t, k: l.split('\n').map(x => { const [n, g, d, w] = x.split('|'), k = RS.findIndex(r => r.n === n), m = milieu(RS[k]); RS[k].b = { q, g, d, l: w, m: st.map(s => [Trajets.dist(m, [s[1], s[2]]), s[0]]).sort((a, b) => a[0] - b[0])[0][1] }; return k; }) })); if (vue === 'boutiques') dShop(); }
const garde = k => genre === 'tout' || (genre === 'd7' ? !!RS[k].b.d : RS[k].b.g.includes(genre));
const carteR = k => { const r = RS[k]; return `<div class="carteL"><button data-rue="${k}">${img(r.p[0], r.n)}${r.b.d ? `<i class="leg dim">${DIM[r.b.d][0]}</i>` : ''}<b>${esc(r.n)}</b><small>${ici ? metres(Trajets.dist(ici, milieu(r)) * 1.25) + ' · ' : ''}${esc(r.b.l)}</small></button></div>`; };
function dShop() {
  $('#puces3').innerHTML = GENRES.map(([k, n]) => `<button data-g="${k}" class="${k === genre ? 'on' : ''}" aria-pressed="${k === genre}">${n}</button>`).join('');
  $('#rayons').innerHTML = RAYONS.map(x => ({ ...x, k: x.k.filter(garde) })).filter(x => x.k.length).map(x => `<h2>${esc(x.q)}</h2><p>${esc(x.t)}</p><div class="grille">${x.k.map(carteR).join('')}</div>`).join('') + '<p class="note">Chaque boutique a ses propres horaires. Le lundi matin, beaucoup de petites boutiques restent fermées.</p>';
}
$('#puces3').onclick = e => { const b = e.target.closest('button'); if (!b) return; genre = b.dataset.g; const x = $('#puces3').scrollLeft; dShop(); $('#puces3').scrollLeft = x; $('#boutiques').scrollTop = 0; };
$('#rayons').onclick = e => { const b = e.target.closest('[data-rue]'); if (b) rue(+b.dataset.rue); };
function shopCarte(A) { // les rues choisies, en orange sur la carte
  if (!A.length) return; ferme(); fermeLigne(); aCadrer = false; ouvre('carte'); Carte.shop(A.map(k => [k, RS[k]])); $('#bShop').hidden = false; $('#bShop').childNodes[1].data = A.length > 1 ? A.length + ' rues commerçantes' : RS[A[0]].n; Carte.cadre(A.length > 1 ? coeurDe(A.map(k => milieu(RS[k])), 2600) : RS[A[0]].g, bas(VARS[jour] ? 225 : 175), 210);
}
$('#bShopC').onclick = () => shopCarte(RAYONS.flatMap(x => x.k).filter(garde));
const fermeShop = () => { if ($('#bShop').hidden) return; Carte.shop([]); $('#bShop').hidden = true; };
$('#bShop').onclick = fermeShop; for (const q of ['#puces', '#jours1', '#var1', '#bRues']) $(q).addEventListener('click', fermeShop, true);
function montreRues(v) { const b = $('#bRues'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); Carte.rues(v); }
$('#bRues').onclick = () => { const v = !$('#bRues').classList.contains('on'); montreRues(v); try { localStorage.setItem('paris-rues', v ? '1' : '0'); } catch {} dit(v ? 'Les plus belles rues, en mauve. Touche une ligne.' : 'Lignes mauves cachées'); };
function masque(v) { // l'œil : cache les photos, les jours et les versions, garde les boutons de droite
  $('#carte').classList.toggle('masque', v); const b = $('#bOeil'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); b.setAttribute('aria-label', v ? "Afficher le bas de l'écran" : "Cacher le bas de l'écran"); b.innerHTML = ic(v ? 'oeilno' : 'oeil'); $('#carte .bas').inert = v;
}
$('#bOeil').onclick = () => { const v = !$('#carte').classList.contains('masque'); masque(v); try { localStorage.setItem('paris-bas', v ? '0' : '1'); } catch {} };
try { if (localStorage.getItem('paris-bas') === '0') masque(true); } catch {}
$('#bMetro').onclick = e => { const b = e.currentTarget, v = !b.classList.contains('on'); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); Carte.metro(v); if (!v) fermeLigne(); };
// ---- recherche
const plat = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Adresses exactes : Base Adresse Nationale. Commerces et lieux par leur nom : Photon. Il faut du réseau.
const horsLigne = () => !!window.claude;
const TYPES = { bakery: 'Boulangerie', pastry: 'Pâtisserie', restaurant: 'Restaurant', cafe: 'Café', bar: 'Bar', pub: 'Bar', fast_food: 'Restauration rapide', ice_cream: 'Glacier', hotel: 'Hôtel', museum: 'Musée', gallery: 'Galerie', theatre: 'Théâtre', cinema: 'Cinéma', parking: 'Parking', pharmacy: 'Pharmacie', supermarket: 'Supermarché', chocolate: 'Chocolatier', toys: 'Jouets', books: 'Librairie', clothes: 'Vêtements', park: 'Parc', attraction: 'À voir', place_of_worship: 'Église', charging_station: 'Borne de recharge', hospital: 'Hôpital', school: 'École', cheese: 'Fromager', wine: 'Caviste', tea: 'Thé', coffee: 'Café', department_store: 'Grand magasin' };
async function cherche(txt, signal) { // [{ n, a, la, lo, t }] ; lève une erreur sans réseau
  const u = encodeURIComponent(txt.trim()), num = /\d/.test(txt), lit = async url => { const r = await fetch(url, { signal }); if (!r.ok) throw Error(r.status); return (await r.json()).features || []; };
  const ban = async suite => (await lit(`https://data.geopf.fr/geocodage/search?q=${u}&limit=6&autocomplete=1&lat=48.862&lon=2.335${suite}`)).filter(f => f.properties.score > .55 && /housenumber|street/.test(f.properties.type));
  const dans = ([x, y]) => x > 2.2 && x < 2.5 && y > 48.79 && y < 48.93;
  const [A, B] = await Promise.allSettled([num ? ban('&citycode=75056').then(async r => r.length ? r : (await ban('')).filter(f => dans(f.geometry.coordinates))) : [], /^\s*\d+\s*(bis|ter)?[ ,]/i.test(txt) ? [] : lit(`https://photon.komoot.io/api/?q=${u}&limit=8&lang=fr&lat=48.862&lon=2.335&bbox=2.2,48.79,2.5,48.93`)]);
  if (signal?.aborted) throw new DOMException('', 'AbortError'); if (A.status === 'rejected' && (num || B.status === 'rejected')) throw A.reason; if (B.status === 'rejected' && !num) throw B.reason;
  const vus = new Set(), R = (A.value || []).map(({ properties: p, geometry: g }) => ({ n: '', a: `${p.name}, ${p.postcode} ${p.city}`, t: p.name, s: `${p.postcode} ${p.city}`, exact: p.type === 'housenumber', lo: g.coordinates[0], la: g.coordinates[1] }))
    .concat((B.value || []).filter(f => f.properties.name && !['highway', 'railway', 'boundary', 'place'].includes(f.properties.osm_key) && dans(f.geometry.coordinates)).map(({ properties: p, geometry: g }) => { const r = [p.housenumber, p.street].filter(Boolean).join(' '), a = [r, [p.postcode, p.city].filter(Boolean).join(' ')].filter(Boolean).join(', '); return { n: p.name, a, t: p.name, s: [TYPES[p.osm_value], a].filter(Boolean).join(' · '), exact: true, lo: g.coordinates[0], la: g.coordinates[1] }; }));
  return R.filter(x => { const k = plat(x.t + x.s); return !vus.has(k) && vus.add(k); });
}
function guette(f) { // attend la fin de la frappe et oublie les réponses dépassées
  let t = 0, c = null; return txt => { clearTimeout(t); c?.abort(); if (txt.trim().length < 3 || horsLigne()) return; const k = c = new AbortController(); t = setTimeout(async () => { let r = null; try { r = await cherche(txt, k.signal); } catch (e) { if (k.signal.aborted) return; } if (!k.signal.aborted) f(r, txt); }, 220); };
}
const enRue = ok => Trajets.noms.filter(ok).sort((a, b) => a.length - b.length);
const correspond = q => s => { const t = ' ' + plat(s); return q.split(' ').every(m => t.includes(m)); };
let trouve = [], proches = [];
const ligneR = (x, i) => `<button data-i="${i}">${x.p ? img(x.p) : x.x ? `<i class="ou">${ic('gmaps')}</i>` : ''}<span>${esc(x.t)}<small>${esc(x.s)}</small></span></button>`;
function dRes(attend) {
  const r = $('#res'), D = trouve.filter(x => !x.x), X = proches.filter(x => !D.some(d => plat(d.t) === plat(x.t))).map(x => ({ ...x, x: 1, f: () => { Carte.va([x.lo, x.la], 17); nouveau(x); } })); trouve = /^\d/.test($('#q').value.trim()) ? [...X, ...D] : [...D, ...X];
  r.innerHTML = trouve.map(ligneR).join('') || `<p class="vide">${attend ? 'Recherche…' : horsLigne() && /\d/.test($('#q').value) ? 'Les numéros de rue se cherchent dans <a href="https://simondelforge.github.io/paris-en-poche/" target="_blank" rel="noopener">la version web</a>.' : 'Rien trouvé. Essaie un autre mot.'}</p>`; r.hidden = false;
}
const surQ = guette(r => { if (plat($('#q').value).length < 2) return; proches = r || []; dRes(false); });
$('#q').oninput = () => {
  const q = plat($('#q').value); proches = []; surQ($('#q').value); if (q.length < 2) return $('#res').hidden = true; const ok = correspond(q);
  trouve = [...L, ...S.perso].filter(p => ok(p.n + ' ' + p.a + ' ' + CATN[p.c])).sort((a, b) => ok(b.n) - ok(a.n)).slice(0, 6).map(p => ({ t: p.n, s: p.q, p: p.p, f: () => { Carte.va(pt(p)); fiche(p.id); } }))
    .concat(Trajets.metro.st.filter(s => s[3] === 'M' && ok(s[0])).slice(0, 3).map(s => ({ t: s[0], s: 'Métro ' + s[4].filter(x => /^\d/.test(x)).join(', '), f: () => { Carte.va([s[1], s[2]]); gare(s); } })), enRue(ok).slice(0, 4).map(n => ({ t: n, s: 'Rue', f: () => { const g = Trajets.rue(n); g && Carte.va(g, 17); } })));
  const ml = q.match(/^(?:ligne|metro|m) ?(\d+(?: ?bis)?)$/); if (ml && Trajets.metro.plan[ml[1].replace(' ', '')]) { const n = ml[1].replace(' ', ''), p = Trajets.metro.plan[n]; trouve.unshift({ t: 'Ligne ' + n, s: `${p.h} ↔ ${p.b}`, f: () => { ouvreLigne(n); $('#ligne [data-tout]').click(); } }); }
  dRes(!horsLigne());
};
// ---- mes lieux : une adresse exacte, un nom, un jour
function nouveau(x, modif, k) {
  let choix = x && { n: x.n, a: x.a, la: x.la, lo: x.lo, exact: true }, liste = [], js = new Set(k === undefined || k === null ? [] : [k]); fiche.id = null; $('#res').hidden = true;
  boite(`<div class="in saisie"><h2>${modif ? 'Modifier ce lieu' : 'Ajouter un lieu'}</h2><label for="ad">Adresse ou nom du lieu</label><input class="champ" id="ad" placeholder="34 rue Yves Toudic" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" value="${esc(x ? x.a || x.n : '')}"><div id="adr" hidden></div><p class="q" id="adm" hidden></p>
    <label for="an">Le nom que tu lui donnes</label><input class="champ" id="an" placeholder="Boulangerie du matin" maxlength="60" autocomplete="off" enterkeyhint="done" value="${esc(x?.n || '')}">${modif ? '' : `<label>Dans mon programme, si tu veux</label><div class="ajout">${JOURS.map((j, i) => `<button class="j${i} ${js.has(i) ? 'on' : ''}" data-k="${i}" aria-pressed="${js.has(i)}">${j.n}</button>`).join('')}</div>`}<button class="bt fort large" id="aok">Enregistrer</button></div>`, true);
  $('#fiche').classList.add('haute'); $('#fiche').scrollTop = 0; $('#fiche').onclick = null;
  const ad = $('#ad'), an = $('#an'), adr = $('#adr'), adm = $('#adm'), msg = h => { adm.innerHTML = h; adm.hidden = !h; };
  const montre = () => { adr.innerHTML = liste.map((l, i) => ligneR({ ...l, x: 1 }, i)).join(''); adr.hidden = !liste.length; };
  const rues = txt => { const q = plat(txt).replace(/^\d+ (bis |ter )?/, ''); return q.length < 2 ? [] : enRue(correspond(q)).slice(0, 5).map(n => { const g = Trajets.rue(n); return g && { n: '', a: n + ', Paris', t: n, s: /\d/.test(txt) ? 'Milieu de la rue, sans le numéro' : 'Tape aussi le numéro pour un point exact', exact: false, lo: g[0], la: g[1] }; }).filter(Boolean); };
  const web = 'Les numéros exacts se cherchent dans <a href="https://simondelforge.github.io/paris-en-poche/" target="_blank" rel="noopener">la version web</a>. Ici, choisis la rue.';
  const sur = guette((r, txt) => { if (!ad.isConnected) return; const R = r ? r.filter(l => l.exact) : []; liste = [...R, ...(R.some(l => !l.n) ? [] : rues(txt))].slice(0, 7); montre(); msg(!r ? 'Pas de réseau : les numéros exacts reviendront avec lui.' : liste.length ? '' : 'Rien trouvé. Vérifie le nom de la rue.'); });
  ad.oninput = () => { choix = null; msg(horsLigne() && /\d/.test(ad.value) ? web : ''); if (/\d/.test(ad.value) && !horsLigne()) { if (ad.value.trim().length < 3) { liste = []; montre(); } } else { liste = rues(ad.value); montre(); } sur(ad.value); };
  adr.onclick = e => { const b = e.target.closest('button'); if (!b) return; choix = liste[+b.dataset.i]; ad.value = choix.a || choix.t; if (choix.n && !an.value.trim()) an.value = choix.n; liste = []; montre(); msg(choix.exact ? '' : 'Point placé au milieu de la rue.'); an.value.trim() ? ad.blur() : an.focus(); };
  $('#fiche .ajout')?.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.k; js.has(i) ? js.delete(i) : js.add(i); b.classList.toggle('on', js.has(i)); b.setAttribute('aria-pressed', js.has(i)); });
  $('#aok').onclick = () => {
    if (!choix) { msg(liste.length ? 'Touche d\'abord une proposition dans la liste.' : 'Tape une adresse, puis touche-la dans la liste.'); return ad.focus(); }
    const n = an.value.trim() || choix.n || choix.t || choix.a.split(',')[0], d = { n, la: choix.la, lo: choix.lo, a: choix.a, q: choix.a || 'Un point ajouté par toi.' }; let id;
    if (modif) { id = x.id; Object.assign(S.perso.find(p => p.id === id), d); } else { id = 'p' + Date.now(); S.perso.push({ id, c: 'perso', p: '', v: [], s: '', m: 15, t: [], tel: '', h: '', cap: '', ...d }); }
    index(); for (const i of js) insere(i, id); if (js.size && !js.has(jour)) jour = Math.min(...js); ferme(); $('#q').value = ''; change(); ouvre('carte'); aCadrer = false; const r = actifs.findIndex(l => l.id === id); if (r >= 0) defile(r); Carte.va([d.lo, d.la], 16.5); dit(`${n} est sur ta carte`);
  };
  if (!x) ad.focus(); else if (!x.n) an.focus();
}
$('#bAdr').onclick = e => { e.preventDefault(); nouveau(); }; $('#bAdr2').onclick = () => nouveau();
$('#res').onclick = e => { const b = e.target.closest('button'); if (b) { $('#res').hidden = true; $('#q').value = ''; $('#q').blur(); trouve[+b.dataset.i].f(); } };
let tT = 0; function dit(m, annule, mot = 'Annuler') { const t = $('#toast'); t.textContent = m; if (annule) { const b = document.createElement('button'); b.textContent = mot; b.style.cssText = 'margin-left:12px;font-weight:700;text-decoration:underline;min-height:32px'; b.onclick = () => { t.classList.remove('on'); t.style.pointerEvents = 'none'; annule(); }; t.append(b); } t.style.pointerEvents = annule ? 'auto' : 'none'; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => { t.classList.remove('on'); t.style.pointerEvents = 'none'; }, annule ? 5000 : 2600); }

function infos() {
  $('#infos').innerHTML = `<details><summary>Infos pratiques</summary><p><b>Voiture.</b> Vignette Crit'Air obligatoire (certificat-air.gouv.fr). Parking le plus proche : Saemes Madeleine-Tronchet. Le quartier de la Madeleine est hors de la zone à trafic limité.</p><p><b>Temps de marche.</b> Calculés au pas d'un enfant, environ 4 km/h. Les durées en métro sont des estimations.</p><p><b>Horaires.</b> Vérifie toujours une table ou un musée avant d'y aller : les fêtes changent les horaires.</p></details><details><summary>Photos et données</summary><p>Fond de carte et rues : © les contributeurs d'<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL). Métro : Île-de-France Mobilités. Photos : Wikimedia Commons, recadrées. Recherche d'adresses : Base Adresse Nationale (IGN) et Photon (OpenStreetMap).</p><ul>${PH.map(x => `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(x.f.replace(/ /g, '_'))}" target="_blank" rel="noopener">${esc(x.f.replace(/\.\w+$/, ''))}</a>, ${esc(x.by)}, ${esc(x.lic)}</li>`).join('')}</ul></details>`;
}
// ---- démarrage
async function charge(u, total, vuPar) { const r = await fetch(u); if (!r.ok) throw Error(u + ' ' + r.status); if (!r.body || !vuPar) return r.json(); const l = r.body.getReader(), d = new TextDecoder(); let s = '', n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; n += value.length; s += d.decode(value, { stream: true }); vuPar(Math.min(1, n / total)); } return JSON.parse(s + d.decode()); }
(async () => {
  const f = new Date(); jour = { 6: 0, 0: 1, 1: 2 }[f.getDay()] ?? 0;
  const barre = {}, av = (k, p) => { barre[k] = p; $('#attBar').style.width = Math.round(((barre.c || 0) * .8 + (barre.r || 0) * .2) * 100) + '%'; };
  try {
    const [lx, ph, me, rs, ru, ca, at] = await Promise.all([charge('data/lieux.json'), charge('data/photos.json'), charge('data/metro.json'), charge('data/rues_sympa.json'), charge('data/rues.json', 1042947, p => av('r', p)), charge('data/carte.json', 5120330, p => av('c', p)), fetch('img/_vignettes.jpg').then(r => r.blob()).then(b => createImageBitmap(b)).catch(() => null)]);
    L = lx; PH = ph; index(); Trajets.chargeRues(ru); Trajets.chargeMetro(me); infos(); tout();
    const bin = atob(ca.join('')), buf = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    relie(); RS = rs; Carte.sympa(rs.filter(r => !r.x)); chargeShop(); let mv = '1'; try { mv = localStorage.getItem('paris-rues') || '1'; } catch {} montreRues(mv === '1'); Carte.gares(me.st); cadreJour();
    await Carte.ouvre(buf.buffer, at, ph.map(x => x.p));
    $('#attente').style.opacity = 0; setTimeout(() => $('#attente').remove(), 420);
  } catch (e) { console.error(e); $('#attTxt').textContent = 'La carte ne s\'est pas chargée. Vérifie la connexion, puis rouvre la page.'; }
})();
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.self === window.top && !window.claude) { if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); navigator.serviceWorker.register('sw.js').catch(() => {}); }
}
