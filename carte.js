// La carte : fond de Paris embarqué, métro, vignettes photo des lieux, tracé du jour.
const Carte = (() => {
  let map, pret = false, enAttente = [], pins = [], moi = null, tap = () => {}, long = () => {};
  const COUL = ['#12449b', '#c2410c', '#0b7a55'];
  const CAT = { noel: '#c0182f', monument: '#5b3a8c', place: '#0b7a55', passage: '#8a5a00', vue: '#0077a8', parc: '#2c8a2c', musee: '#5b3a8c', boutique: '#b0226e', spectacle: '#a02020', resto: '#d9480f', cafe: '#8a4b16', hotel: '#12449b', perso: '#222' };
  const police = ['Overpass', 'Helvetica Neue', 'Arial', 'sans-serif'];

  function style() {
    const c = { sol: '#f2f3f1', bati: '#e1e3e4', bord: '#cfd3d6', vert: '#c5e4b9', eau: '#a5d3ec', r: '#ffffff', r1: '#ffe9a8', bo: '#d3d7da', txt: '#3f4a54', halo: '#ffffff', eauT: '#2f6f96' }; // fond clair classique, de jour comme de nuit
    const W = (a, b, d) => ['interpolate', ['exponential', 1.6], ['zoom'], 11, a, 14, b, 18, d], S = 'paris';
    const rue = (id, f, a, b, d, col, extra = {}) => [
      { id: id + 'b', type: 'line', source: S, 'source-layer': 'rues', filter: f, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': c.bo, 'line-width': W(a + .6, b + 1.4, d + 3) }, ...extra },
      { id, type: 'line', source: S, 'source-layer': 'rues', filter: f, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': col, 'line-width': W(a, b, d) }, ...extra }];
    const T = ['get', 't'], r4 = rue('r4', ['>=', T, 4], .2, .8, 7, c.r, { minzoom: 14 }), r3 = rue('r3', ['==', T, 3], .4, 2.2, 18, c.r, { minzoom: 13 }), r2 = rue('r2', ['==', T, 2], .8, 4, 26, c.r, { minzoom: 11 }), r1 = rue('r1', ['<=', T, 1], 1.4, 5.5, 32, c.r1);
    return {
      version: 8, sources: { paris: { type: 'vector', url: 'pmtiles://paris', attribution: '' }, lieux: { type: 'geojson', data: vide() }, trace: { type: 'geojson', data: vide() }, gares: { type: 'geojson', data: vide() }, sympa: { type: 'geojson', data: vide() }, shop: { type: 'geojson', data: vide() }, fleches: { type: 'geojson', data: vide() }, arretsL: { type: 'geojson', data: vide() } },
      layers: [
        { id: 'fond', type: 'background', paint: { 'background-color': c.sol } },
        { id: 'vert', type: 'fill', source: S, 'source-layer': 'vert', paint: { 'fill-color': c.vert } },
        { id: 'eau', type: 'fill', source: S, 'source-layer': 'eau', paint: { 'fill-color': c.eau } },
        r4[0], r3[0], r2[0], r1[0], r4[1], r3[1], r2[1], r1[1],
        { id: 'bati', type: 'fill', source: S, 'source-layer': 'batiments', minzoom: 14, paint: { 'fill-color': c.bati, 'fill-outline-color': c.bord, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 14, 0, 14.6, 1] } },
        { id: 'metro0', type: 'line', source: S, 'source-layer': 'lignes', filter: ['==', ['get', 'm'], 'METRO'], layout: { 'line-join': 'round' }, paint: { 'line-color': c.halo, 'line-width': W(2, 5, 9), 'line-opacity': .7 } },
        { id: 'metro1', type: 'line', source: S, 'source-layer': 'lignes', filter: ['==', ['get', 'm'], 'METRO'], layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': W(1.2, 3, 5), 'line-opacity': .85 } },
        { id: 'ligne0', type: 'line', source: S, 'source-layer': 'lignes', filter: ['==', ['get', 'l'], ''], layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': '#fff', 'line-width': W(9, 15, 22) } },
        { id: 'ligne1', type: 'line', source: S, 'source-layer': 'lignes', filter: ['==', ['get', 'l'], ''], layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': W(5.5, 10, 15) } },
        { id: 'trace0', type: 'line', source: 'trace', filter: ['==', ['get', 'm'], 'pied'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': W(5, 9, 14) } },
        { id: 'sympa0', type: 'line', source: 'sympa', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': W(4, 9.5, 16) } },
        { id: 'sympa1', type: 'line', source: 'sympa', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['case', ['==', ['get', 'k'], -1], '#5b0f7a', '#8e24aa'], 'line-width': W(2.6, 7, 12) } },
        { id: 'shop0', type: 'line', source: 'shop', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': W(7, 13, 20) } },
        { id: 'shop1', type: 'line', source: 'shop', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#c2410c', 'line-width': W(4.5, 9, 15) } },
        { id: 'trace1', type: 'line', source: 'trace', filter: ['==', ['get', 'm'], 'pied'], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': W(3, 5.5, 9) } },
        { id: 'trace2', type: 'line', source: 'trace', filter: ['==', ['get', 'm'], 'metro'], layout: { 'line-join': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': W(3.5, 6, 9), 'line-dasharray': [1.4, .7] } },
        { id: 'sympaF', type: 'symbol', source: 'fleches', filter: ['==', ['get', 'r'], 0], minzoom: 13, layout: { 'icon-image': 'fleche', 'icon-rotate': ['get', 'a'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 13, .62, 15, .95, 18, 1.4], 'icon-rotation-alignment': 'map', 'icon-allow-overlap': true, 'icon-ignore-placement': true } },
        { id: 'sympaG', type: 'symbol', source: 'fleches', filter: ['==', ['get', 'r'], 1], minzoom: 14.6, layout: { 'icon-image': 'fleche', 'icon-rotate': ['get', 'a'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 13, .62, 15, .95, 18, 1.4], 'icon-rotation-alignment': 'map', 'icon-allow-overlap': true, 'icon-ignore-placement': true } },
        { id: 'noms', type: 'symbol', source: S, 'source-layer': 'noms', minzoom: 14, layout: { 'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': police, 'text-size': ['interpolate', ['linear'], ['zoom'], 14, 11, 18, 15], 'symbol-sort-key': ['get', 'r'], 'text-padding': 6, 'symbol-spacing': 320 }, paint: { 'text-color': c.txt, 'text-halo-color': c.halo, 'text-halo-width': 1.6 } },
        { id: 'gares', type: 'circle', source: 'gares', minzoom: 12, paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 12, 2, 15, 5.5, 18, 9], 'circle-color': '#fff', 'circle-stroke-color': '#12449b', 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 12, 1, 16, 2.6] } },
        { id: 'garesT', type: 'symbol', source: 'gares', minzoom: 14, layout: { 'text-field': ['format', ['get', 'n'], {}, '\n', {}, ['get', 'l'], { 'font-scale': .85 }], 'text-font': police, 'text-size': 12.5, 'text-offset': [0, .8], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': '#12449b', 'text-halo-color': c.halo, 'text-halo-width': 1.8 } },
        { id: 'ligneD', type: 'line', source: 'arretsL', maxzoom: 10, filter: ['has', 'c'], layout: { 'line-join': 'round', 'line-cap': 'round' }, paint: { 'line-color': ['get', 'c'], 'line-width': 5 } },
        { id: 'arretsL', type: 'circle', source: 'arretsL', filter: ['has', 'k'], paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 10.5, ['case', ['==', ['get', 'f'], 1], 5, 2.2], 14, ['case', ['==', ['get', 'f'], 1], 9, 6.5], 17, 10], 'circle-color': ['case', ['==', ['get', 'f'], 1], '#131a21', '#fff'], 'circle-stroke-color': ['case', ['==', ['get', 'f'], 1], '#fff', '#131a21'], 'circle-stroke-width': ['interpolate', ['linear'], ['zoom'], 10, 1, 13, 2] } },
        { id: 'arretsT', type: 'symbol', source: 'arretsL', filter: ['has', 'k'], layout: { 'text-field': ['get', 'n'], 'text-font': police, 'text-size': ['interpolate', ['linear'], ['zoom'], 11, 11.5, 14, 14, 17, 16], 'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': .95, 'text-justify': 'auto', 'text-max-width': 9, 'symbol-sort-key': ['-', 0, ['get', 'f']] }, paint: { 'text-color': '#131a21', 'text-halo-color': '#fff', 'text-halo-width': 2.2 } },
        { id: 'shopT', type: 'symbol', source: 'shop', minzoom: 12.5, layout: { 'symbol-placement': 'line-center', 'text-field': ['get', 'n'], 'text-font': police, 'text-size': ['interpolate', ['linear'], ['zoom'], 12.5, 12, 16, 16], 'text-offset': [0, -1.1], 'text-max-angle': 60 }, paint: { 'text-color': '#8f2d05', 'text-halo-color': '#fff', 'text-halo-width': 2.4 } },
        { id: 'poi0', type: 'circle', source: 'lieux', filter: ['!=', ['get', 'e'], 1], paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 2, 15, 5], 'circle-color': ['get', 'c'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 1.3 } },
        { id: 'poi', type: 'symbol', source: 'lieux', filter: ['!=', ['get', 'e'], 1], minzoom: 12.8, layout: { 'icon-image': ['get', 'i'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 12.8, .4, 14, .58, 17, .95], 'icon-padding': 4, 'symbol-sort-key': ['get', 'o'], 'text-field': ['step', ['zoom'], '', 15, ['get', 'n']], 'text-font': police, 'text-size': 12.5, 'text-anchor': 'top', 'text-offset': [0, 1.75], 'text-optional': true, 'text-max-width': 8 }, paint: { 'text-color': '#131a21', 'text-halo-color': c.halo, 'text-halo-width': 2 } },
        { id: 'must', type: 'symbol', source: 'lieux', filter: ['==', ['get', 'e'], 1], layout: { 'icon-image': ['get', 'i'], 'icon-size': ['interpolate', ['linear'], ['zoom'], 11, .55, 13, .8, 15, 1.05, 17, 1.3], 'icon-allow-overlap': true, 'icon-ignore-placement': false, 'symbol-sort-key': ['get', 'o'], 'text-field': ['step', ['zoom'], '', 12.4, ['get', 'n']], 'text-font': police, 'text-size': ['interpolate', ['linear'], ['zoom'], 12.4, 12, 16, 15], 'text-anchor': 'top', 'text-offset': ['interpolate', ['linear'], ['zoom'], 12.4, ['literal', [0, 1.55]], 16, ['literal', [0, 2]]], 'text-optional': true, 'text-max-width': 8 }, paint: { 'text-color': ['case', ['==', ['get', 'm'], 1], '#131a21', '#7a4b00'], 'text-halo-color': '#fff', 'text-halo-width': 2.4 } }
      ]
    };
  }
  const vide = () => ({ type: 'FeatureCollection', features: [] });

  async function ouvre(buf, atlas, photos) {
    const p = new pmtiles.PMTiles({ getBytes: async (o, l) => ({ data: buf.slice(o, o + l) }), getKey: () => 'paris' });
    const prot = new pmtiles.Protocol(); prot.add(p); maplibregl.addProtocol('pmtiles', prot.tile);
    map = new maplibregl.Map({ container: 'map', style: style(), center: [2.3405, 48.8655], zoom: 12.6, minZoom: 10.5, maxZoom: 19, maxBounds: BORD, attributionControl: false, dragRotate: false, pitchWithRotate: false, touchPitch: false, fadeDuration: 100 });
    map.keyboard.disableRotation(); if (!libre) map.touchZoomRotate.disableRotation();
    for (const x of ['touchstart', 'touchend', 'touchcancel']) window.addEventListener(x, e => { doigts = e.touches.length; }, { passive: true, capture: true });
    map.on('dragstart', e => { if (e.originalEvent && !(e.originalEvent.touches?.length > 1)) suis(false); }); // un doigt : je regarde ailleurs
    map.on('rotatestart', e => { if (e.originalEvent) suis(false); }); map.on('rotate', () => { rayon(); surTourne(); });
    window._map = map;
    map.on('styleimagemissing', e => image(e.id, atlas, photos));
    map.on('click', e => {
      if (e.defaultPrevented) return;
      const b = 12, f = map.queryRenderedFeatures([[e.point.x - b, e.point.y - b], [e.point.x + b, e.point.y + b]], { layers: ['must', 'poi', 'poi0', 'gares', 'arretsL', 'arretsT', 'shop1', ...(sympaVu ? ['sympa1'] : [])] });
      const sa = f.find(f => f.source === 'arretsL'); if (sa) return tap({ arret: sa.properties.k });
      let x = f.find(f => f.source === 'lieux') || f.find(f => f.source === 'gares');
      if (!x && metroVu) { // entre deux lignes qui se croisent, la plus proche du doigt
        const voit = r => map.queryRenderedFeatures([[e.point.x - r, e.point.y - r], [e.point.x + r, e.point.y + r]], { layers: ['shop1', 'ligne1', 'metro1', 'trace2', ...(sympaVu ? ['sympa1'] : [])] }); let q = []; for (const r of [2, 5, 9, 13]) if ((q = voit(r)).length) break;
        if (q.length && q[0].source !== 'sympa' && q[0].source !== 'shop') { const l = q[0].properties.l, A = [...new Set(voit(13).map(f => f.properties.l).filter(Boolean))]; if (l) return tap({ ligne: l, autres: A.filter(a => a !== l), ou: [e.lngLat.lng, e.lngLat.lat] }); }
      }
      x ||= f[0]; tap(x ? (x.source === 'lieux' ? { lieu: x.properties.id } : x.source === 'gares' ? { gare: x.properties.k } : { rue: x.properties.k }) : null);
    });
    let t = 0, o = null; const stop = () => { clearTimeout(t); t = 0; };
    map.on('touchstart', e => { stop(); if (e.points.length > 1) return; o = e.lngLat; t = setTimeout(() => long(o), 650); });
    for (const x of ['touchend', 'touchcancel', 'move', 'zoomstart']) map.on(x, stop);
    map.on('touchmove', stop); map.on('contextmenu', e => long(e.lngLat));
    await new Promise(r => map.once('load', r)); pret = true;
    for (const f of enAttente) f();
  }
  function image(id, atlas, photos) {
    if (map.hasImage(id)) return; if (id === 'fleche') return fleche(); const [, ph, col, or] = id.split('|'); if (!col) return;
    const S = 88, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = photos.indexOf(ph), d = (r, f) => { x.beginPath(); x.arc(S / 2, S / 2, r, 0, 7); x.fillStyle = f; x.fill(); };
    d(43, or ? '#f2a900' : col); d(or ? 37 : 38.5, '#fff'); x.save(); x.beginPath(); x.arc(S / 2, S / 2, 35.5, 0, 7); x.clip();
    if (atlas && k >= 0) x.drawImage(atlas, 96 * (k % 12), 96 * Math.floor(k / 12), 96, 96, 8, 8, 72, 72); else { x.fillStyle = col; x.fillRect(0, 0, S, S); if (ph === '@') { x.fillStyle = '#fff'; x.beginPath(); x.arc(44, 37, 15, Math.PI * .85, Math.PI * .15); x.lineTo(44, 68); x.closePath(); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(44, 37, 5.5, 0, 7); x.fill(); } }
    x.restore(); if (or) { x.beginPath(); x.arc(70, 18, 17, 0, 7); x.fillStyle = '#f2a900'; x.fill(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.stroke(); x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 4.6 : 11, a = -Math.PI / 2 + i * Math.PI / 5; x.lineTo(70 + r * Math.cos(a), 18.5 + r * Math.sin(a)); } x.closePath(); x.fillStyle = '#fff'; x.fill(); }
    map.addImage(id, x.getImageData(0, 0, S, S), { pixelRatio: 2 });
  }
  function fleche() { // pointe vers la droite : MapLibre l'oriente dans le sens de la rue
    const S = 44, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.lineJoin = 'round'; x.lineCap = 'round';
    x.beginPath(); x.moveTo(12, 8); x.lineTo(34, 22); x.lineTo(12, 36); x.lineTo(18, 22); x.closePath(); x.lineWidth = 9; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#5b0f7a'; x.fill(); map.addImage('fleche', x.getImageData(0, 0, S, S), { pixelRatio: 2 });
  }
  const donnees = {}; let metroVu = true, sympaVu = true;
  const BORD = [[2.17, 48.77], [2.53, 48.95]];
  const quand = f => pret ? f() : enAttente.push(f);
  const pose = (s, d) => { donnees[s] = d; quand(() => map.getSource(s)?.setData(donnees[s])); };
  function metro(v) { metroVu = v; quand(() => { for (const l of ['metro0', 'metro1', 'gares', 'garesT']) map.setLayoutProperty(l, 'visibility', v ? 'visible' : 'none'); }); }
  function sympa(R) { pose('sympa', { type: 'FeatureCollection', features: R.map((r, k) => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: r.g }, properties: { k, d: r.d } })) });
    const F = [], KX = Math.cos(48.857 * Math.PI / 180); // une flèche au moins par rue à sens conseillé, puis tous les 100 m environ
    for (const r of R) if (r.d) {
      const seg = r.g.slice(1).map((q, i) => { const p = r.g[i], x = (q[0] - p[0]) * KX, y = q[1] - p[1]; return { p, q, l: Math.hypot(x, y) * 111320, a: Math.atan2(-y, x) * 180 / Math.PI }; }), T = seg.reduce((s, x) => s + x.l, 0), n = Math.max(T > 90 ? 2 : 1, Math.round(T / 100));
      for (let i = 0; i < n; i++) { let d = T * (i + .5) / n; const s = seg.find(x => (d -= x.l) <= 0) || seg[seg.length - 1], f = Math.max(0, Math.min(1, 1 + d / s.l)); F.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [s.p[0] + (s.q[0] - s.p[0]) * f, s.p[1] + (s.q[1] - s.p[1]) * f] }, properties: { a: s.a, r: i % 3 === (n > 2 ? 1 : 0) ? 0 : 1 } }); }
    }
    pose('fleches', { type: 'FeatureCollection', features: F });
  }
  function shop(A) { pose('shop', { type: 'FeatureCollection', features: A.map(([k, r]) => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: r.g }, properties: { k, n: r.n } })) }); const seul = A.length > 1; map?.getContainer().classList.toggle('seul', seul); // plusieurs rues : le parcours et les lieux s'effacent
    quand(() => { for (const l of ['trace0', 'trace1', 'trace2', 'must', 'poi', 'poi0']) map.setLayoutProperty(l, 'visibility', seul ? 'none' : 'visible'); for (const l of ['sympa0', 'sympa1', 'sympaF', 'sympaG']) map.setLayoutProperty(l, 'visibility', !seul && sympaVu ? 'visible' : 'none'); }); }
  function rues(v) { sympaVu = v; quand(() => { for (const l of ['sympa0', 'sympa1', 'sympaF', 'sympaG']) map.setLayoutProperty(l, 'visibility', v ? 'visible' : 'none'); }); }
  function lieux(L) { pose('lieux', { type: 'FeatureCollection', features: L.map(p => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [p.lo, p.la] }, properties: { id: p.id, n: p.n, c: CAT[p.c], i: `v|${p.c === 'perso' ? '@' : p.p || '-'}|${CAT[p.c]}${p.e ? '|or' : ''}`, m: p.c === 'perso' || p.gros && !p.e ? 1 : 0, e: p.e || p.gros || p.c === 'perso' ? 1 : 0, o: p.o } })) }); }
  function gares(st) { pose('gares', { type: 'FeatureCollection', features: st.map((s, k) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: [s[1], s[2]] }, properties: { k, n: s[0], l: s[4].filter(x => !/^T/.test(x)).join(' · ') } })).filter(f => st[f.properties.k][3] === 'M') }); }
  function trace(T, couleur, coulMetro) {
    const F = [], add = (g, m, c, l) => g.length > 1 && F.push({ type: 'Feature', geometry: { type: 'LineString', coordinates: g }, properties: l ? { m, c, l } : { m, c } });
    for (const t of T) if (t) { if (t.type === 'pied') add(t.g, 'pied', couleur); else { add(t.w1.g, 'pied', couleur); t.rames.forEach(r => add(r.g, 'metro', coulMetro['M' + r.l] || '#666', r.l)); add(t.w2.g, 'pied', couleur); } }
    pose('trace', { type: 'FeatureCollection', features: F });
  }
  // ---- une ligne mise en avant : elle passe en gras, le reste s'efface
  let normal = null; const PALE = { metro1: ['line', .22], metro0: ['line', .2], trace0: ['line', .35], trace1: ['line', .35], trace2: ['line', .3], sympa0: ['line', .3], sympa1: ['line', .3], sympaF: ['icon', .3], sympaG: ['icon', .3], shop0: ['line', .3], shop1: ['line', .3], shopT: ['text', 0], poi0: ['circle', ['interpolate', ['linear'], ['zoom'], 12.8, 0, 13.6, .4]], poi: ['icon', ['interpolate', ['linear'], ['zoom'], 12.8, 0, 13.6, .4]], must: ['icon', ['interpolate', ['linear'], ['zoom'], 12.8, 0, 13.6, .4]], gares: ['circle', .4], garesT: ['text', 0] };
  const loin = () => map.getContainer().classList.toggle('loin', map.getZoom() < 13);
  function ligne(l, A, T = [], coul) { quand(() => {
    if (!normal) map.on('zoom', loin);
    if (!normal) { normal = {}; for (const k in PALE) normal[k] = map.getPaintProperty(k, PALE[k][0] + '-opacity'); }
    for (const k in PALE) { const [t, v] = PALE[k]; map.setPaintProperty(k, t + '-opacity', l ? v : normal[k] ?? 1); if (t === 'icon' && k !== 'sympaF' && k !== 'sympaG') map.setPaintProperty(k, 'text-opacity', l ? 0 : 1); if (k === 'gares') map.setPaintProperty(k, 'circle-stroke-opacity', l ? v : 1); if (k === 'poi0') map.setPaintProperty(k, 'circle-stroke-opacity', l ? v : 1); }
    for (const k of ['ligne0', 'ligne1']) map.setFilter(k, l ? ['all', ['==', ['get', 'm'], 'METRO'], ['==', ['get', 'l'], l]] : ['==', ['get', 'l'], '']);
    map.getContainer().classList.toggle('pale', !!l); loin(); if (l) { map.setMinZoom(9); map.setMaxBounds([[1.8, 48.4], [2.9, 49.2]]); } else { map.setMaxBounds(BORD); map.setMinZoom(10.5); }
  }); pose('arretsL', { type: 'FeatureCollection', features: l ? [...T.map(g => ({ type: 'Feature', geometry: { type: 'LineString', coordinates: g }, properties: { c: coul } })), ...A.map(a => ({ type: 'Feature', geometry: { type: 'Point', coordinates: a.p }, properties: { k: a.k, n: a.n, f: a.f ? 1 : 0 } }))] : [] }); }
  function montre(p, haut) { quand(() => { const q = map.project(p), m = map.getContainer(); if (q.x < 30 || q.x > m.clientWidth - 90 || q.y < 80 || q.y > haut - 30) { suis(false); map.easeTo({ center: p, offset: [0, (haut + 60) / 2 - m.clientHeight / 2], duration: 450 }); } }); }
  function repere(l, num, couleur, clic, vu) {
    const e = document.createElement('div'); e.className = 'pin' + (vu ? ' vu' : '') + (l.e ? ' must' : ''); e.style.setProperty('--c', couleur); e.setAttribute('role', 'button'); e.setAttribute('aria-label', (num ? num + '. ' : '') + l.n);
    const s = document.createElement('span'), d = document.createElement('div'), n = document.createElement('em'); n.textContent = l.n;
    if (l.p) { const i = new Image(); i.src = `img/${l.p}.jpg`; i.alt = ''; d.append(i); } else if (l.c === 'perso') d.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-gmaps"/></svg>'; s.append(d);
    if (num) { const b = document.createElement('b'); b.textContent = num; s.append(b); }
    if (l.e) { const x = document.createElement('u'); x.innerHTML = '<svg viewBox="0 0 24 24"><use href="#i-etoile"/></svg>'; s.append(x); }
    e.append(s, n); e.addEventListener('click', ev => { ev.stopPropagation(); clic(); });
    return new maplibregl.Marker({ element: e, anchor: 'bottom' }).setLngLat([l.lo, l.la]).addTo(map);
  }
  // ---- rotation : deux doigts, ou la carte suit la direction du téléphone
  // cap, ou : dernières mesures. capV, ouV : ce qui est affiché, qui glisse vers la mesure à chaque image.
  let libre = true, suit = false, doigts = 0, cap = null, capV = null, ou = null, ouV = null, tau = 70, zVise = null, cale = false, tPas = 0, boucle = false, surTourne = () => {};
  const ecart = (a, b) => ((b - a) % 360 + 540) % 360 - 180, lisse = (dt, T) => 1 - Math.exp(-dt / T);
  const anime = () => { if (!boucle) { boucle = true; tPas = 0; requestAnimationFrame(pas); } };
  const rayon = () => { if (moi && capV !== null) moi.getElement().firstChild.style.transform = `rotate(${(capV - map.getBearing()).toFixed(2)}deg)`; };
  function suis(v) {
    if (v === suit) return; suit = v; cale = false; zVise = v ? Math.max(map.getZoom(), 16.6) : null; if (v) { map.stop(); anime(); } surTourne();
  }
  function pas(t) {
    const dt = Math.min(100, t - (tPas || t)); tPas = t; let encore = suit;
    if (cap !== null) { const d = ecart(capV, cap); if (Math.abs(d) > .05) { capV += d * lisse(dt, tau); encore = true; } }
    if (ouV && Math.hypot((ou[0] - ouV[0]) * .66, ou[1] - ouV[1]) * 111320 > .1) { const k = lisse(dt, 350); ouV = [ouV[0] + (ou[0] - ouV[0]) * k, ouV[1] + (ou[1] - ouV[1]) * k]; moi.setLngLat(ouV); encore = true; }
    if (suit) suivre(dt); rayon();
    if (encore) requestAnimationFrame(pas); else boucle = false;
  }
  function suivre(dt) {
    const box = document.getElementById('carte').classList; if (doigts) { zVise = null; cale = false; return; } if (!ouV || map.isMoving() || !box.contains('on')) return;
    const k = cale ? 1 : lisse(dt, 160), b = map.getBearing(), db = capV === null ? 0 : ecart(b, capV), z = map.getZoom(), dz = zVise === null ? 0 : zVise - z;
    const m = map.getContainer(), dy = box.contains('enLigne') ? -m.clientHeight * .2 : box.contains('masque') ? 40 : -15, q = map.unproject([m.clientWidth / 2, m.clientHeight / 2 + dy]), dx = ouV[0] - q.lng, dl = ouV[1] - q.lat, dm = Math.hypot(dx * .66, dl) * 111320;
    if (Math.abs(db) < 1 && dm < 1 && Math.abs(dz) < .01) { cale = true; zVise = null; }
    if (Math.abs(db) < .08 && Math.abs(dz) < .01 && dm < .15) return;
    map.easeTo({ center: [q.lng + dx * k, q.lat + dl * k], bearing: b + db * k, zoom: z + dz * k, offset: [0, dy], duration: 0 });
  }
  function direction(h, T = 70) { // degrés depuis le nord
    cap = (h % 360 + 360) % 360; tau = T; if (capV === null) { capV = cap; quand(rayon); } if (moi) { moi.getElement().classList.add('vise'); anime(); }
  }
  const nord = () => { suis(false); map.easeTo({ bearing: 0, duration: 350 }); };
  function rotation(v) { libre = v; if (map) v ? map.touchZoomRotate.enableRotation() : map.touchZoomRotate.disableRotation(); surTourne(); }
  const auCentre = p => { const q = map.project(p), c = map.getContainer(); return Math.hypot(q.x - c.clientWidth / 2, q.y - c.clientHeight / 2) < 70; };
  let vise = null, extra = null;
  function arrets(A, couleur, clic) {
    quand(() => { pins.forEach(p => p.m.remove()); pins = A.map(a => ({ id: a.l.id, m: repere(a.l, a.num, couleur, () => clic(a), a.vu) })); if (vise) actif(vise.l, vise.c, vise.f, false); });
  }
  function actif(l, couleur, clic, bouge) { // met un lieu en avant ; bouge : la carte le suit
    vise = l && { l, c: couleur, f: clic };
    quand(() => {
      extra?.remove(); extra = null; let trouve = null;
      for (const p of pins) { const oui = !!l && p.id === l.id; p.m.getElement().classList.toggle('actif', oui); if (oui) trouve = p; }
      const cache = l && !trouve ? l.id : ''; for (const [k, op] of [['poi0', '!='], ['poi', '!='], ['must', '==']]) map.setFilter(k, ['all', [op, ['get', 'e'], 1], ['!=', ['get', 'id'], cache]]);
      if (l && !trouve) { extra = repere(l, '', couleur, clic); extra.getElement().classList.add('actif'); }
      if (l && bouge) suis(false), map.easeTo({ center: [l.lo, l.la], zoom: Math.max(map.getZoom(), 14), offset: [0, 10], duration: 450 });
    });
  }
  function cadre(pts, bas = 175, haut = 165) { if (!pts.length) return; quand(() => { suis(false); const b = new maplibregl.LngLatBounds(); pts.forEach(p => b.extend(p)); map.fitBounds(b, { padding: { top: haut, bottom: bas, left: 40, right: 64 }, maxZoom: 16, bearing: map.getBearing(), duration: 700 }); }); }
  function va(p, z = 16, dy = -20) { quand(() => (suis(false), map.easeTo({ center: p, zoom: Math.max(map.getZoom(), z), offset: [0, dy], duration: 600 }))); }
  function ici(p) { ou = p; quand(() => {
    if (!moi) { const e = document.createElement('div'); e.className = 'moi' + (cap === null ? '' : ' vise'); e.innerHTML = '<i></i><b></b>'; ouV = p; moi = new maplibregl.Marker({ element: e, subpixelPositioning: true }).setLngLat(p).addTo(map); rayon(); }
    else if (Math.hypot((p[0] - ouV[0]) * .66, p[1] - ouV[1]) * 111320 > 150) moi.setLngLat(ouV = p); else anime();
  }); }
  return { ouvre, lieux, gares, trace, arrets, actif, cadre, va, ici, metro, ligne, montre, sympa, shop, rues, suis, direction, nord, rotation, auCentre, suit: () => suit, libre: () => libre, angle: () => map ? map.getBearing() : 0, surTourne: f => surTourne = f, COUL, CAT, taille: () => quand(() => map.resize()), surTap: f => tap = f, surLong: f => long = f };
})();
