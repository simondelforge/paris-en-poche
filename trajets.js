// Calcul des trajets dans le téléphone : à pied sur les vraies rues, et en métro.
const Trajets = (() => {
  const R = Math.PI / 180, KX = 111320 * Math.cos(48.857 * R), KY = 111320, PAS = 65; // 65 m/min, au rythme d'un enfant
  const dist = (a, b) => Math.hypot((a[0] - b[0]) * KX, (a[1] - b[1]) * KY); // [lng,lat]
  let N = [], E = [], adj = [], noms = [], grille = new Map(), M = null, MG = null;

  function chargeRues(d) {
    noms = d.noms;
    for (let i = 0, x = 0, y = 0; i < d.n.length; i += 2) { x += d.n[i]; y += d.n[i + 1]; N.push([x / 1e5 + 2.2, y / 1e5 + 48.8]); }
    adj = N.map(() => []);
    d.e.forEach((r, k) => {
      const g = [N[r[0]]]; let x = 0, y = 0;
      for (let i = 3; i < r.length; i += 2) { x += r[i]; y += r[i + 1]; g.push([x / 1e5 + 2.2, y / 1e5 + 48.8]); }
      g.push(N[r[1]]);
      let L = 0; for (let i = 1; i < g.length; i++) L += dist(g[i - 1], g[i]);
      E.push({ a: r[0], b: r[1], n: noms[Math.floor(r[2] / 3)], w: L * [1, 1.06, 1.25][r[2] % 3], L, g });
      adj[r[0]].push(k); adj[r[1]].push(k);
      const vu = new Set();
      for (let i = 1; i < g.length; i++) {
        const p = g[i - 1], q = g[i], n = Math.ceil(dist(p, q) / 80);
        for (let t = 0; t <= n; t++) vu.add(cle(p[0] + (q[0] - p[0]) * t / n || p[0], p[1] + (q[1] - p[1]) * t / n || p[1]));
      }
      for (const c of vu) grille.has(c) ? grille.get(c).push(k) : grille.set(c, [k]);
    });
  }
  const cle = (x, y) => Math.floor(x * 700) + ':' + Math.floor(y * 1000);

  function accroche(p) { // point le plus proche sur une rue
    let best = null;
    for (let r = 1; r < 5 && !best; r++) {
      const X = Math.floor(p[0] * 700), Y = Math.floor(p[1] * 1000), vus = new Set();
      for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) for (const k of grille.get((X + i) + ':' + (Y + j)) || []) {
        if (vus.has(k)) continue; vus.add(k);
        const g = E[k].g; let av = 0;
        for (let s = 1; s < g.length; s++) {
          const a = g[s - 1], b = g[s], ux = (b[0] - a[0]) * KX, uy = (b[1] - a[1]) * KY, l2 = ux * ux + uy * uy || 1e-9, l = Math.sqrt(l2);
          const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * KX * ux + (p[1] - a[1]) * KY * uy) / l2));
          const q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], d = dist(p, q);
          if (!best || d < best.d) best = { d, k, s, q, av: av + l * t };
          av += l;
        }
      }
    }
    return best;
  }

  function segment(p, q) { // [{n,g,L}] entre deux points
    const A = accroche(p), B = accroche(q); if (!A || !B) return null;
    const ea = E[A.k], eb = E[B.k];
    const debut = (S, v) => v === 'a' ? [S.q, ...E[S.k].g.slice(0, S.s).reverse()] : [S.q, ...E[S.k].g.slice(S.s)];
    if (A.k === B.k) { const g = A.av <= B.av ? [A.q, ...ea.g.slice(A.s, B.s), B.q] : [A.q, ...ea.g.slice(B.s, A.s).reverse(), B.q]; return [{ n: ea.n, g, L: Math.abs(A.av - B.av) }]; }
    const D = new Float64Array(N.length).fill(Infinity), P = new Int32Array(N.length).fill(-1), T = [];
    const push = (c, n) => { let i = T.push([c, n]) - 1; while (i) { const j = (i - 1) >> 1; if (T[j][0] <= T[i][0]) break; [T[i], T[j]] = [T[j], T[i]]; i = j; } };
    const pop = () => { const r = T[0], z = T.pop(); if (T.length) { T[0] = z; let i = 0; for (;;) { let m = i, l = 2 * i + 1; if (l < T.length && T[l][0] < T[m][0]) m = l; if (l + 1 < T.length && T[l + 1][0] < T[m][0]) m = l + 1; if (m === i) break; [T[i], T[m]] = [T[m], T[i]]; i = m; } } return r; };
    D[ea.a] = A.av; push(A.av, ea.a); const fin = ea.L - A.av; if (fin < D[ea.b]) { D[ea.b] = fin; push(fin, ea.b); }
    let but = Infinity, bn = -1;
    while (T.length) {
      const [c, n] = pop(); if (c > D[n]) continue; if (c >= but) break;
      if (n === eb.a && c + B.av < but) { but = c + B.av; bn = n; }
      if (n === eb.b && c + eb.L - B.av < but) { but = c + eb.L - B.av; bn = n; }
      for (const k of adj[n]) { const e = E[k], m = e.a === n ? e.b : e.a, d = c + e.w; if (d < D[m]) { D[m] = d; P[m] = k; push(d, m); } }
    }
    if (bn < 0) return null;
    const out = [{ n: eb.n, g: debut(B, bn === eb.a && !(eb.a === eb.b) ? 'a' : 'b').reverse(), L: bn === eb.a ? B.av : eb.L - B.av }];
    let n = bn; while (P[n] >= 0) { const e = E[P[n]], sens = e.b === n; out.push({ n: e.n, g: sens ? e.g : [...e.g].reverse(), L: e.L }); n = sens ? e.a : e.b; }
    out.push({ n: ea.n, g: debut(A, n === ea.a ? 'a' : 'b'), L: n === ea.a ? A.av : ea.L - A.av });
    return out.reverse();
  }

  const bout = (g, fin) => { // direction prise sur une vingtaine de mètres, pour des virages justes
    const s = fin ? [...g].reverse() : g; let i = 1, l = 0; for (; i < s.length; i++) { l += dist(s[i - 1], s[i]); if (l > 18) break; } const z = s[Math.min(i, s.length - 1)]; return fin ? [z, s[0]] : [s[0], z];
  };
  function pied(p, q, via = []) {
    const pts = [p, ...via, q]; let S = [];
    for (let i = 1; i < pts.length; i++) { const s = segment(pts[i - 1], pts[i]); if (!s) return { type: 'pied', g: pts, L: dist(p, q) * 1.3, min: Math.max(1, Math.round(dist(p, q) * 1.3 / PAS)), pas: [] }; S = S.concat(s); }
    const g = [p]; let L = 0; const pas = [];
    for (const s of S) {
      for (const c of s.g) if (dist(g[g.length - 1], c) > .5) g.push(c); L += s.L; if (s.L < 1) continue;
      const z = pas[pas.length - 1];
      if (!s.n && s.L < 45) { if (z) { z.L += s.L; z.g = z.g.concat(s.g); } continue; }
      if (z && z.n === s.n) { z.L += s.L; z.g = z.g.concat(s.g); }
      else pas.push({ n: s.n, L: s.L, g: s.g, z });
    }
    g.push(q);
    for (const x of pas) x.t = x.z ? virage(bout(x.z.g, true), bout(x.g)) : '';
    const net = pas.filter((x, i) => x.L > 14 || i === pas.length - 1 || !i);
    return { type: 'pied', g, L, min: Math.max(1, Math.round(L / PAS)), pas: net.map(x => ({ n: x.n || 'Allée piétonne', L: Math.round(x.L / 10) * 10 || 10, t: x.t })) };
  }
  function virage(a, b) {
    if (a.length < 2 || b.length < 2) return 'continuez';
    const v = s => Math.atan2((s[1][1] - s[0][1]) * KY, (s[1][0] - s[0][0]) * KX); let d = (v(b) - v(a)) / R; d = (d + 540) % 360 - 180;
    return d > 35 ? 'à gauche' : d < -35 ? 'à droite' : 'tout droit';
  }

  function chargeMetro(d) {
    M = d; MG = []; const par = {};
    d.li.forEach(([l, de, vers, st, unique]) => st.forEach((s, i) => { const k = MG.push({ s, l, de, vers, i, st, v: [] }) - 1; (par[s] ||= []).push(k); if (i) { if (!unique) MG[k].v.push([k - 1, 1.6]); MG[k - 1].v.push([k, 1.6]); } }));
    M.par = par;
    for (const ks of Object.values(par)) for (const a of ks) for (const b of ks) if (a !== b && MG[a].l !== MG[b].l) MG[a].v.push([b, 7]);
  }
  function metro(p, q) {
    const pres = x => M.st.map((s, i) => [dist(x, [s[1], s[2]]), i]).filter(([d, i]) => M.par[i] && d < 900).sort((a, b) => a[0] - b[0]).slice(0, 6);
    const A = pres(p), B = pres(q); if (!A.length || !B.length) return null;
    const D = MG.map(() => Infinity), P = MG.map(() => -1), F = MG.map(() => false);
    for (const [d, s] of A) for (const k of M.par[s]) D[k] = d * 1.3 / PAS + 4;
    for (;;) { let m = -1; for (let i = 0; i < D.length; i++) if (!F[i] && D[i] < (m < 0 ? Infinity : D[m])) m = i; if (m < 0) break; F[m] = true; for (const [n, c] of MG[m].v) if (D[m] + c < D[n]) { D[n] = D[m] + c; P[n] = m; } }
    let best = null; for (const [d, s] of B) for (const k of M.par[s]) { const t = D[k] + d * 1.3 / PAS; if (!best || t < best.t) best = { t, k }; }
    const ch = []; for (let k = best.k; k >= 0; k = P[k]) ch.unshift(k);
    const T = []; for (const k of ch) { const x = MG[k], z = T[T.length - 1]; if (z && z.l === x.l) z.k.push(k); else T.push({ l: x.l, k: [k] }); }
    const rames = T.filter(t => t.k.length > 1).map(t => { const a = MG[t.k[0]], b = MG[t.k[t.k.length - 1]]; return { l: t.l, de: M.st[a.s][0], a: M.st[b.s][0], n: t.k.length - 1, dir: b.i > a.i ? a.vers : a.de, g: t.k.map(k => [M.st[MG[k].s][1], M.st[MG[k].s][2]]) }; });
    if (!rames.length) return null;
    const g0 = rames[0].g[0], g1 = rames[rames.length - 1].g.slice(-1)[0], w1 = pied(p, g0), w2 = pied(g1, q);
    return { type: 'metro', w1, w2, rames, L: w1.L + w2.L, min: Math.round(w1.min + w2.min + 4 + rames.reduce((s, r) => s + r.n * 1.6, 0) + (rames.length - 1) * 5) };
  }
  function trajet(p, q, mode, via) {
    const w = pied(p, q, via); if (mode === 'pied' || w.min < 20 && mode !== 'metro') return w;
    const m = metro(p, q); return m && (mode === 'metro' || m.min < w.min - 3) ? m : w;
  }
  const procheMetro = p => M && M.st.map((s, i) => ({ s, d: dist(p, [s[1], s[2]]) })).filter(x => x.s[3] === 'M').sort((a, b) => a.d - b.d)[0];
  return { chargeRues, chargeMetro, trajet, pied, dist, procheMetro, get metro() { return M; }, get noms() { return noms.filter(Boolean); }, rue(n) { const e = E.filter(e => e.n === n).sort((a, b) => b.L - a.L)[0]; return e && e.g[e.g.length >> 1]; } };
})();
