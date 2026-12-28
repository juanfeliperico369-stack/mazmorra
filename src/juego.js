/* La simulación: no sabe nada de pantalla. Avanza en pasos fijos de 1/60 s, así va igual de rápido en cualquier equipo.
   paso(J, c) recibe los controles {mx,my,salto,ataque,carta} y deja en J.fx lo que la vista y el sonido deben contar. */
const DT = 1 / 60;
function nuevoJuego(L, o = {}) {
  const n = L.n || 1, J = { L, w: L.w, h: L.h, t: L.t.slice(), n, mundo: L.mundo, giro: L.giro || '', T: 0, en: [], ba: [], zo: [], ob: [], fx: [], al: [], esc: [], porton: {}, fin: '', llaves: 0, oro: 0, bajas: 0, cofres: 0, cofresT: 0, dano: 0, rel: (o.rel || []).slice(), cartas: 0, notas: 0,
    mazo: o.mazo || [], R: azar((L.semilla || n) + 5), escE: 1 + .035 * (n - 1), escD: 1 + .009 * (n - 1), danoOp: o.danoOp ?? 1, auto: o.auto !== false, desde: null, portales: [], suelo: {}, reja: false, jefe: null, luz: 0, disfraz: 0, secreto: false };
  const mej = o.mej || { vida: 0, filo: 0, balas: 0, tinta: 0 }, x0 = L.t.indexOf('S');
  const p = J.p = { x: x0 % L.w + .5, y: (x0 / L.w | 0) + .5, r: .3, vx: 0, vy: 0, ax: 0, ay: 1, vmax: 100 + mej.vida * 10, balas: o.balas ?? 8, tinta: o.tinta ?? 100, esq: 0, resc: 0, inv: 0, cd: 0, mel: 0, golpe: 0, metra: 0, espada: 0, fuego: 0, mej, hojas: 0, camina: 0 };
  p.vida = o.vida ?? p.vmax; J.seg = { x: p.x, y: p.y };
  J.t.forEach((c, i) => { const x = i % J.w + .5, y = (i / J.w | 0) + .5;
    if (c >= '0' && c <= '9') { J.en.push(enemigo(J, c, x, y)); J.t[i] = '.'; } else if (c === '@') { J.en.push(J.jefe = jefe(J, x, y)); J.t[i] = '.'; }
    else if ('KT$+bMPn'.includes(c)) { J.ob.push({ c, x, y, m: c === 'T' && J.giro === 'mimo' && J.R.si(.4) }); if (c === 'T') J.cofresT++; J.t[i] = '.'; }
    else if (c === 'S') J.t[i] = '.'; else if (c === 'H') J.esc.push(i); else if (c === 'm') J.suelo[i] = J.R() * 2.4; else if (c === 't') J.suelo[i] = J.R() * 2; });
  const l = J.R.baraja(RELIQUIAS.filter(r => !J.rel.includes(r))); J.ob.filter(q => q.c === 'P').forEach((q, i) => q.rel = l[i % l.length]);
  for (const r of J.rel) if (r === 'hoja') p.hojas = 1; if (J.rel.includes('corazon')) { p.vmax += 30; if (o.vida == null) p.vida = p.vmax; }
  J.campo = new Int16Array(J.w * J.h); J.tc = 0; if (J.giro === 'goma') J.goma = { x: p.x, y: p.y, r: .9, espera: 5 }; return J; }
function enemigo(J, c, x, y) { const e = ENEMIGOS[c]; const hp = e.hp * J.escE; return { c, id: e.id, x, y, r: e.r, v: e.v, d: e.d * J.escD, hp, hpm: hp, ia: e.ia, parte: e.parte || 0, cd: 1 + J.R(), est: '', te: 0, vx: 0, vy: 0, ax: 1, ay: 0, at: 0, flash: 0, x0: x, y0: y, visto: false, sale: 0 }; }
function jefe(J, x, y) { const e = JEFES[J.mundo], hp = e.nivel * 2.3 * (1 + .03 * (J.n - 1)); return { c: '@', id: e.id, jefe: true, x, y, r: e.r, v: e.v, d: 14 * J.escD, hp, hpm: hp, ia: 'jefe', def: e, cd: 1.6, est: '', te: 0, vx: 0, vy: 0, ax: 0, ay: 1, at: 0, flash: 0, k: 0, visto: true, velo: !!e.velo, sale: 0 }; }
const casilla = (J, x, y) => { x |= 0; y |= 0; return x < 0 || y < 0 || x >= J.w || y >= J.h ? '#' : J.t[y * J.w + x]; };
const fx = (J, k, x, y, v) => { if (J.fx.length < 200) J.fx.push({ k, x, y, v }); };
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function mover(J, e, dx, dy, vuela) { const r = e.r * .85, libre = (x, y) => { for (const [a, b] of [[-r, -r], [r, -r], [-r, r], [r, r]]) { const c = casilla(J, x + a, y + b); if (vuela ? (x + a < 1 || y + b < 1 || x + a > J.w - 1 || y + b > J.h - 1) : SOLIDO[c] || (e !== J.p && !e.jefe && c === 'O')) return false; } return true; };
  let ok = true; if (libre(e.x + dx, e.y)) e.x += dx; else ok = false; if (libre(e.x, e.y + dy)) e.y += dy; else ok = false;
  if (!ok && e === J.p) { /* al rozar una esquina, se acomoda solo hacia el pasillo */ const ax = Math.abs(dx), ay = Math.abs(dy), q = .045; if (ax > ay * 1.5 && !SOLIDO[casilla(J, e.x + Math.sign(dx) * .8, e.y)]) { const c = (e.y | 0) + .5 - e.y; if (Math.abs(c) > .01 && libre(e.x, e.y + clamp(c, -q, q))) e.y += clamp(c, -q, q); } else if (ay > ax * 1.5 && !SOLIDO[casilla(J, e.x, e.y + Math.sign(dy) * .8)]) { const c = (e.x | 0) + .5 - e.x; if (Math.abs(c) > .01 && libre(e.x + clamp(c, -q, q), e.y)) e.x += clamp(c, -q, q); } }
  return ok; }
function ve(J, x1, y1, x2, y2) { const d = Math.hypot(x2 - x1, y2 - y1), k = Math.ceil(d * 3); for (let i = 1; i < k; i++) if (SOLIDO[casilla(J, x1 + (x2 - x1) * i / k, y1 + (y2 - y1) * i / k)]) return false; return true; }
function campo(J, x, y, out, pasa) { const { w, h } = J, q = J.cola || (J.cola = new Int16Array(w * h)); out.fill(-1); let a = 0, b = 0; const s = (y | 0) * w + (x | 0); out[s] = 0; q[b++] = s;
  while (a < b) { const i = q[a++], X = i % w, Y = i / w | 0; for (const [dx, dy] of DIRS) { const nx = X + dx, ny = Y + dy, j = ny * w + nx; if (nx < 0 || ny < 0 || nx >= w || ny >= h || out[j] >= 0 || !pasa(J.t[j], j)) continue; out[j] = out[i] + 1; q[b++] = j; } } }
function baja(J, c, x, y) { /* dirección cuesta abajo del campo de distancias */ const { w } = J, i = (y | 0) * w + (x | 0), d = c[i]; if (d <= 0) return null; for (const [dx, dy] of DIRS) if (c[i + dy * w + dx] === d - 1) return [(x | 0) + dx + .5 - x, (y | 0) + dy + .5 - y]; return null; }
function bala(J, o) { if (J.ba.length < 260) J.ba.push(Object.assign({ r: .13, t: 3.2, amiga: false }, o)); }
const fuerza = J => (1 + J.p.mej.filo * .12) * (J.rel.includes('punta') ? 1.25 : 1);

function herir(J, e, d, kx = 0, ky = 0) { if (e.muerto) return; if (e.velo && J.luz <= 0) { fx(J, 'velo', e.x, e.y); return; } if (e.sale > 0) return; e.hp -= d; e.flash = .12; e.visto = true; if (!e.jefe) { e.vx += kx; e.vy += ky; } else J.p.tinta = Math.min(700, J.p.tinta + d * .12 * (1 + J.p.mej.tinta * .05)); fx(J, 'golpe', e.x, e.y, Math.round(d));
  if (e.hp <= 0) { e.muerto = true; J.bajas++; if (!e.amigo) J.p.tinta = Math.min(700, J.p.tinta + 25 * (1 + J.p.mej.tinta * .08)); fx(J, e.jefe ? 'jefe' : 'baja', e.x, e.y, e.id);
    if (J.rel.includes('pan')) J.p.vida = Math.min(J.p.vmax, J.p.vida + 2); if (e.parte > 0) for (const s of [-1, 1]) { const h = enemigo(J, '9', e.x + s * .3, e.y); h.parte = e.parte - 1; h.hp = h.hpm = e.hpm * .45; h.r = e.r * .75; h.vx = s * 5; h.visto = true; J.en.push(h); }
    if (!e.jefe && !e.amigo && J.R.si(.35)) J.ob.push({ c: J.R.si(.12) ? '+' : J.R.si(.25) ? 'b' : '$', x: e.x, y: e.y, cae: 1 });
    if (e.jefe) { J.ba = []; for (const o of J.en) if (o !== e && !o.amigo) o.muerto = true; for (let i = 0; i < 12; i++) J.ob.push({ c: '$', x: e.x + J.R() * 3 - 1.5, y: e.y + J.R() * 3 - 1.5, cae: 1 }); const i = (Math.round(J.h / 2)) * J.w + (J.w >> 1); J.t[i] = 'X'; } } }
function danar(J, d, x, y) { const p = J.p; if (p.inv > 0 || J.fin) return; d = d * J.danoOp; if (d <= 0) return; p.vida -= d; J.dano += d; p.inv = .7; fx(J, 'dano', p.x, p.y, Math.round(d)); if (x !== undefined) { const a = Math.atan2(p.y - y, p.x - x); p.vx += Math.cos(a) * 7; p.vy += Math.sin(a) * 7; }
  if (p.vida <= 0) { if (p.hojas > 0) { p.hojas--; J.rel.splice(J.rel.indexOf('hoja'), 1); p.vida = p.vmax * .5; p.inv = 2; fx(J, 'hoja', p.x, p.y); } else { p.vida = 0; J.fin = 'cae'; fx(J, 'cae', p.x, p.y); } } }
function zona(J, x, y, r, t, d, amigo, k) { J.zo.push({ x, y, r, t, tm: t, d, amigo, k: k || 'circ' }); }
function linea(J, x, y, a, l, an, t, d) { J.zo.push({ x, y, a, l, an, t, tm: t, d, k: 'linea' }); }
function rompe(J, i) { if (J.t[i] === 'c') { J.t[i] = '.'; J.cambio = true; J.secreto = true; fx(J, 'carton', i % J.w + .5, (i / J.w | 0) + .5); } }
function explota(J, z) { fx(J, z.k === 'linea' ? 'rayo' : 'pum', z.x, z.y, z.r); const p = J.p;
  if (z.k === 'linea') { const dx = p.x - z.x, dy = p.y - z.y, u = dx * Math.cos(z.a) + dy * Math.sin(z.a), v = Math.abs(-dx * Math.sin(z.a) + dy * Math.cos(z.a)); if (u > 0 && u < z.l && v < z.an + p.r) danar(J, z.d); return; }
  if (z.amigo) { for (const e of J.en) if (!e.amigo && dist(e, z) < z.r + e.r) herir(J, e, z.d); for (let y = -Math.ceil(z.r); y <= z.r; y++) for (let x = -Math.ceil(z.r); x <= z.r; x++) if (x * x + y * y <= z.r * z.r) { const X = (z.x | 0) + x, Y = (z.y | 0) + y; if (X > 0 && Y > 0 && X < J.w && Y < J.h) rompe(J, Y * J.w + X); } }
  else if (dist(p, z) < z.r + p.r * .5) danar(J, z.d, z.x, z.y); }
const cercano = (J, x, y, max, vista) => { let m = null, md = max; for (const e of J.en) if (!e.amigo && !e.muerto && !(e.sale > 0)) { const d = Math.hypot(e.x - x, e.y - y) - e.r; if (d < md && (!vista || e.ia === 'flota' || ve(J, x, y, e.x, e.y))) { md = d; m = e; } } return m; };

/* ---- cartas ---- */
const costoCarta = (J, id) => Math.round(CARTAS[id].costo * (J.rel.includes('tintero') ? .75 : 1));
function puedeCarta(J, id) { const c = CARTAS[id]; if (!c) return false; if (id === 'portal') return J.portales.length === 1 || J.oro + (J.bolsa || 0) >= 4; return J.p.tinta >= costoCarta(J, id); }
function jugarCarta(J, id) { if (!puedeCarta(J, id) || J.fin) { fx(J, 'no', J.p.x, J.p.y); return false; } const p = J.p, c = CARTAS[id], F = c.nivel * .55 * J.escE; p.tinta -= costoCarta(J, id); J.cartas++; fx(J, 'carta', p.x, p.y, id);
  const cerca = cercano(J, p.x, p.y, 9) || { x: p.x + p.ax * 3, y: p.y + p.ay * 3 }, vis = J.en.filter(e => !e.amigo && !e.muerto && dist(e, p) < 9);
  switch (id) {
    case 'portal': if (J.portales.length === 2) J.portales = []; if (!J.portales.length) { if (J.oro >= 4) J.oro -= 4; else J.bolsa -= 4 - J.oro, J.oro = 0; } J.portales.push({ x: (p.x | 0) + .5, y: (p.y | 0) + .5 }); p.portal = 1; break;
    case 'metralla': p.metra = 6; break;
    case 'hackers': vis.forEach(e => { e.pasmo = 4; herir(J, e, F * .5); }); J.sinTorretas = 8; break;
    case 'aviones': for (let i = 0; i < 6; i++) zona(J, p.x + p.ax * (1.5 + i * 1.3), p.y + p.ay * (1.5 + i * 1.3), 1.25, .45 + i * .12, F, true, 'avion'); break;
    case 'leona': J.al.push({ id: 'leona', x: p.x, y: p.y, r: .4, t: 15, d: F, cd: 0, v: 6 }); break;
    case 'disfraz': J.disfraz = 7; break;
    case 'espada': p.espada = 10; break;
    case 'yeti': vis.forEach(e => { e.pasmo = 5; e.hielo = 5; if (dist(e, p) < 4.5) herir(J, e, F); }); fx(J, 'hielo', p.x, p.y); break;
    case 'corrupto': vis.filter(e => !e.jefe).sort((a, b) => b.hp - a.hp).slice(0, 3).forEach(e => { e.amigo = true; e.hp = e.hpm; fx(J, 'oro', e.x, e.y, 0); }); break;
    case 'dragon': p.fuego = 3.5; break;
    case 'bomba': zona(J, cerca.x, cerca.y, 4.2, 1, F * 1.6, true, 'bomba'); break;
    case 'zeus': vis.sort((a, b) => dist(a, p) - dist(b, p)).slice(0, 8).forEach((e, i) => zona(J, e.x, e.y, 1.1, .15 + i * .1, F * 1.7, true, 'zeus')); break;
    case 'bigbang': J.ba = J.ba.filter(b => b.amiga); J.en.forEach(e => { if (!e.amigo && dist(e, p) < 14) herir(J, e, F * 1.8); }); p.vida = Math.min(p.vmax, p.vida + 40); fx(J, 'bigbang', p.x, p.y); break;
    case 'punto': { const e = vis.sort((a, b) => b.hp - a.hp)[0]; if (e) { fx(J, 'punto', e.x, e.y); herir(J, e, e.jefe ? F * 3 : e.hp + 1); } break; }
  } return true; }

/* ---- un paso ---- */
function paso(J, c) { if (J.fin) return; const p = J.p; J.T += DT; J.cambio = false; const vel = 4.5 * (J.rel.includes('zapatos') ? 1.15 : 1);
  for (const k of ['cd', 'esq', 'resc', 'inv', 'mel', 'metra', 'espada', 'fuego']) if (p[k] > 0) p[k] -= DT; if (J.disfraz > 0) J.disfraz -= DT; if (J.luz > 0) J.luz -= DT; if (J.sinTorretas > 0) J.sinTorretas -= DT;
  /* moverse */
  let mx = c.mx || 0, my = c.my || 0; const l = Math.hypot(mx, my); if (l > 1) { mx /= l; my /= l; } const piso = casilla(J, p.x, p.y); let f = 1; if (piso === '~' && p.esq <= 0) f = .5;
  if (l > .15) { p.ax = mx / Math.hypot(mx, my); p.ay = my / Math.hypot(mx, my); p.camina += DT * l; }
  if (c.salto && p.resc <= 0) { p.esq = .2; p.resc = .95; p.inv = Math.max(p.inv, .28); p.dx = p.ax; p.dy = p.ay; p.pega = new Set(); fx(J, 'salto', p.x, p.y); }
  if (p.esq > 0) { mover(J, p, p.dx * 15 * DT, p.dy * 15 * DT); if (J.rel.includes('grapa')) for (const e of J.en) if (!e.amigo && !p.pega.has(e) && dist(e, p) < e.r + .7) { p.pega.add(e); herir(J, e, 14 * fuerza(J), p.dx * 6, p.dy * 6); } }
  else { const hielo = piso === 'i', g = hielo ? .035 : .3; p.hx = mezcla(p.hx || 0, mx * vel * f, g); p.hy = mezcla(p.hy || 0, my * vel * f, g); mover(J, p, (p.hx + p.vx) * DT, (p.hy + p.vy) * DT); }
  p.vx *= .86; p.vy *= .86; const ix = p.x | 0, iy = p.y | 0, i = iy * J.w + ix;
  const T = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }[piso]; if (T && p.esq <= 0) { mover(J, p, T[0] * 3.2 * DT, T[1] * 3.2 * DT); }
  /* suelo */
  if (piso === '^' && p.esq <= 0 && puaArriba(J, i)) danar(J, 14 * J.escD); if (piso === '!' && p.esq <= 0) danar(J, 14 * J.escD, ix + .5, iy + .5);
  if (piso === 'f' && !(J.suelo[i] > 0)) { J.suelo[i] = 3.4; fx(J, 'cruje', p.x, p.y); } if (((piso === 'O') || (piso === 'f' && J.suelo[i] < 2.7)) && p.esq <= 0) { fx(J, 'hueco', p.x, p.y); const v = p.inv; p.inv = 0; danar(J, 12 * J.escD); p.inv = 1.2; if (!J.fin) { p.x = J.seg.x; p.y = J.seg.y; p.vx = p.vy = p.hx = p.hy = 0; } }
  else if ('.X'.includes(piso) && p.esq <= 0) { J.seg.x = ix + .5; J.seg.y = iy + .5; }
  for (const k in J.suelo) { const ch = J.t[k]; if (ch === 'f') { if (J.suelo[k] > 0) J.suelo[k] -= DT; } else if (ch === 'm') { J.suelo[k] += DT; if (J.suelo[k] > 2.6) { J.suelo[k] = 0; const x = k % J.w + .5, y = (k / J.w | 0) + .5; if (Math.hypot(p.x - x, p.y - y) < 14) fx(J, 'mazo', x, y); if (Math.hypot(p.x - x, p.y - y) < 1.35) danar(J, 20 * J.escD, x, y); } }
    else if (ch === 't') { J.suelo[k] += DT; if (J.suelo[k] > 2) { J.suelo[k] = 0; const x = k % J.w + .5, y = (k / J.w | 0) + .5, d = Math.hypot(p.x - x, p.y - y); if (d < 9 && !(J.sinTorretas > 0) && !(J.disfraz > 0)) { const a = Math.atan2(p.y - y, p.x - x); if (ve(J, x + Math.cos(a) * .9, y + Math.sin(a) * .9, p.x, p.y)) { bala(J, { x: x + Math.cos(a) * .9, y: y + Math.sin(a) * .9, vx: Math.cos(a) * 4.6, vy: Math.sin(a) * 4.6, d: 9 * J.escD }); fx(J, 'tiroE', x, y); } } } } }
  if (piso === 'B') { if (JEFES[J.mundo].velo && J.jefe) { if (J.luz <= 0 || J.botonU !== i) { J.t[i] = '.'; J.luz = 11; J.botonU = i; J.cambio = true; J.volver = J.volver || []; J.volver.push([i, 26]); fx(J, 'luz', p.x, p.y); } } else if (!J.reja) { J.reja = true; J.t = J.t.map(ch => ch === 'G' ? '.' : ch); J.cambio = true; fx(J, 'boton', p.x, p.y); } }
  if (J.volver) J.volver = J.volver.filter(v => { v[1] -= DT; if (v[1] <= 0) { J.t[v[0]] = 'B'; J.cambio = true; return false; } return true; });
  for (const [dx, dy] of DIRS) { const X = (p.x + dx * .55) | 0, Y = (p.y + dy * .55) | 0, j = Y * J.w + X; if (J.t[j] === 'D' && J.llaves > 0) { J.llaves--; const q = [j]; while (q.length) { const a = q.pop(); if (J.t[a] !== 'D') continue; J.t[a] = '.'; q.push(a + 1, a - 1, a + J.w, a - J.w); } J.cambio = true; fx(J, 'puerta', X + .5, Y + .5); } }
  if (piso === 'H') { if (J.enEsc !== i) { const k = J.esc.indexOf(i) ^ 1, d = J.esc[k]; if (d !== undefined) { p.x = d % J.w + .5; p.y = (d / J.w | 0) + .5; J.enEsc = d; fx(J, 'escalera', p.x, p.y); } } } else J.enEsc = -1;
  if (J.portales.length === 2) { const a = J.portales.findIndex(q => dist(q, p) < .5); if (a >= 0 && !p.portal) { const q = J.portales[a ^ 1]; p.x = q.x; p.y = q.y; p.portal = 1; fx(J, 'portal', p.x, p.y); } if (a < 0) p.portal = 0; }
  if (piso === 'X') { J.fin = 'gana'; fx(J, 'gana', p.x, p.y); return; }
  /* recoger */
  const im = J.rel.includes('iman') ? 4 : 1.1; for (const o of J.ob) { const d = dist(o, p); if (o.c === '$' && d < im && d > .1) { o.x += (p.x - o.x) / d * 9 * DT; o.y += (p.y - o.y) / d * 9 * DT; } if (d > .62) continue;
    if (o.c === '$') { const v = Math.round((3 + J.n * .06) * (J.rel.includes('iman') ? 1.5 : 1)); J.oro += v; o.x = -9; fx(J, 'oro', p.x, p.y, v); } else if (o.c === 'K') { J.llaves++; o.x = -9; fx(J, 'llave', p.x, p.y); } else if (o.c === '+') { if (p.vida < p.vmax) { p.vida = Math.min(p.vmax, p.vida + 35); o.x = -9; fx(J, 'vida', p.x, p.y, 35); } }
    else if (o.c === 'b' || o.c === 'M') { const v = Math.round((o.c === 'M' ? 100 : 8) * (1 + p.mej.balas * .1)); p.balas += v; o.x = -9; fx(J, 'balas', p.x, p.y, v); } else if (o.c === 'n') { J.notas++; o.x = -9; fx(J, 'nota', p.x, p.y); }
    else if (o.c === 'T') { const ox = o.x, oy = o.y; o.x = -9; J.cofres++; if (o.m) { const e = enemigo(J, '4', ox, oy); e.visto = true; e.mimo = true; e.sale = .5; J.en.push(e); fx(J, 'mimo', ox, oy); } else { const v = 18 + Math.round(J.n * .6); J.oro += v; p.tinta = Math.min(700, p.tinta + 60); fx(J, 'cofre', ox, oy, v); } }
    else if (o.c === 'P') { J.rel.push(o.rel); if (o.rel === 'corazon') { p.vmax += 30; p.vida += 30; } if (o.rel === 'hoja') p.hojas = 1; fx(J, 'reliquia', p.x, p.y, o.rel); J.ob.forEach(q => { if (q.c === 'P') q.x = -9; }); break; } }
  J.ob = J.ob.filter(o => o.x > 0);
  /* atacar: cerca, con la punta; lejos y con balas, dispara. El mismo gesto para todo */
  const largo = p.espada > 0 ? 2 : 1.15, ob = cercano(J, p.x, p.y, 7.5, true), od = ob ? dist(ob, p) - ob.r : 99, quiere = c.ataque || (J.auto && ob && (od < largo || ((p.balas > 0 || p.metra > 0) && od < 6.5)));
  if (quiere && p.cd <= 0 && p.esq <= 0) { const a = ob ? Math.atan2(ob.y - p.y, ob.x - p.x) : Math.atan2(p.ay, p.ax);
    if (od > largo && (p.balas > 0 || p.metra > 0) && ob) { const F = 9 * fuerza(J) * (1 + p.mej.balas * .03), ds = p.metra > 0 ? [J.R() * .24 - .12] : [0]; for (const s of ds) bala(J, { x: p.x, y: p.y, vx: Math.cos(a + s) * 11, vy: Math.sin(a + s) * 11, d: p.metra > 0 ? CARTAS.metralla.nivel * .28 * J.escE : F, amiga: true, t: 1.1, r: .15 }); if (p.metra <= 0) p.balas--; p.cd = p.metra > 0 ? .08 : .26; p.mira = a; fx(J, 'tiro', p.x, p.y); }
    else { p.cd = .36; p.golpe = .2; p.mira = a; fx(J, 'tajo', p.x, p.y, p.espada > 0 ? 1 : 0); const F = 11 * fuerza(J) + (p.espada > 0 ? CARTAS.espada.nivel * .22 * J.escE : 0); for (const e of J.en) if (!e.amigo && !e.muerto && dist(e, p) < largo + e.r + .15) { const b = Math.atan2(e.y - p.y, e.x - p.x), dif = Math.abs(((b - a + 9.4248) % TAU) - Math.PI); if (dif < 1.15) herir(J, e, F, Math.cos(b) * 5, Math.sin(b) * 5); } } }
  if (p.golpe > 0 || p.esq > 0) for (const [dx, dy] of [[p.ax * .7, p.ay * .7], [0, .6], [0, -.6], [.6, 0], [-.6, 0]]) { const X = (p.x + dx) | 0, Y = (p.y + dy) | 0, j = Y * J.w + X; if (J.t[j] === 'c') rompe(J, j); }
  else if (l > .3) { const X = (p.x + p.ax * .55) | 0, Y = (p.y + p.ay * .55) | 0; if (casilla(J, X, Y) === 'c' && p.cd <= 0) { p.golpe = .2; p.cd = .3; p.mira = Math.atan2(p.ay, p.ax); fx(J, 'tajo', p.x, p.y, 0); } }
  if (p.golpe > 0) p.golpe -= DT;
  if (p.fuego > 0) { const a = ob ? Math.atan2(ob.y - p.y, ob.x - p.x) : Math.atan2(p.ay, p.ax); if ((J.T * 60 | 0) % 4 === 0) { fx(J, 'llama', p.x, p.y, a); for (const e of J.en) if (!e.amigo && dist(e, p) < 4.6) { const b = Math.atan2(e.y - p.y, e.x - p.x); if (Math.abs(((b - a + 9.4248) % TAU) - Math.PI) < .55) herir(J, e, CARTAS.dragon.nivel * .11 * J.escE); } } }
  /* enemigos */
  J.tc -= DT; if (J.tc <= 0) { J.tc = .3; campo(J, p.x, p.y, J.campo, ch => !SOLIDO[ch] && ch !== 'O' && ch !== '!'); }
  for (const e of J.en) if (!e.muerto) pasoEnemigo(J, e); J.en = J.en.filter(e => !e.muerto);
  for (const a of J.al) { a.t -= DT; a.cd -= DT; const b = cercano(J, a.x, a.y, 10), o = b || p, d = dist(a, o); if (d > (b ? .5 : 1.4)) { let dx = o.x - a.x, dy = o.y - a.y; if (!b && !ve(J, a.x, a.y, p.x, p.y)) { const s = baja(J, J.campo, a.x, a.y); if (s) [dx, dy] = s; } const m = Math.hypot(dx, dy) || 1; mover(J, a, dx / m * a.v * DT, dy / m * a.v * DT); a.ax = dx; } if (b && d < b.r + .8 && a.cd <= 0) { a.cd = .55; herir(J, b, a.d, (b.x - a.x) * 5, (b.y - a.y) * 5); } } J.al = J.al.filter(a => a.t > 0);
  /* balas y zonas */
  for (const b of J.ba) { b.t -= DT; b.x += b.vx * DT; b.y += b.vy * DT; const ch = casilla(J, b.x, b.y); if (SOLIDO[ch]) { b.t = 0; if (ch === 'c' && b.amiga) rompe(J, (b.y | 0) * J.w + (b.x | 0)); fx(J, 'choca', b.x, b.y); continue; }
    if (b.amiga) { for (const e of J.en) if (!e.amigo && !e.muerto && dist(e, b) < e.r + b.r) { herir(J, e, b.d, b.vx * .12, b.vy * .12); b.t = 0; break; } } else { if (dist(p, b) < p.r + b.r - .04) { if (p.inv <= 0 || p.esq <= 0) b.t = 0; danar(J, b.d, b.x, b.y); } else for (const e of J.en) if (e.amigo && dist(e, b) < e.r + b.r) { herir(J, e, b.d); b.t = 0; break; } } } J.ba = J.ba.filter(b => b.t > 0);
  const Z = J.zo; J.zo = []; for (const z of Z) { z.t -= DT; if (z.t <= 0) explota(J, z); else J.zo.push(z); }
  /* sorpresas del piso */
  if (J.giro === 'aviones' && (J.T * 60 | 0) % 150 === 0 && J.T > 3) for (let q = 0; q < 2; q++) zona(J, p.x + J.R() * 6 - 3, p.y + J.R() * 6 - 3, .95, 1.25, 12 * J.escD, false, 'avioncito');
  if (J.goma) { const g = J.goma; if (g.espera > 0) g.espera -= DT; else { const s = baja(J, J.campo, g.x, g.y) || [p.x - g.x, p.y - g.y], m = Math.hypot(s[0], s[1]) || 1; g.x += s[0] / m * 2.05 * DT; g.y += s[1] / m * 2.05 * DT; if (dist(g, p) < g.r + p.r) danar(J, 18 * J.escD, g.x, g.y); } } }
function puaArriba(J, i) { return (J.T + (i % J.w % 2 + (i / J.w | 0) % 2) * .45) % 2.6 > 1.6; }

function pasoEnemigo(J, e) { const p = J.p; if (e.flash > 0) e.flash -= DT; if (e.sale > 0) { e.sale -= DT; return; } e.vx *= .85; e.vy *= .85; if (Math.abs(e.vx) + Math.abs(e.vy) > .1) mover(J, e, e.vx * DT, e.vy * DT, e.ia === 'flota'); if (e.hielo > 0) e.hielo -= DT; if (e.pasmo > 0) { e.pasmo -= DT * (e.jefe ? 2.5 : 1); return; }
  if (e.jefe) return pasoJefe(J, e); let o = p; if (e.amigo) { o = null; let md = 12; for (const q of J.en) if (!q.amigo && !q.muerto) { const d = dist(q, e); if (d < md) { md = d; o = q; } } if (!o) { const s = baja(J, J.campo, e.x, e.y); if (s && dist(e, p) > 1.8) ir(J, e, s[0], s[1], 1); return; } }
  const d = dist(e, o), ve_ = d < 11 && ve(J, e.x, e.y, o.x, o.y), oculto = o === p && J.disfraz > 0; e.cd -= DT; if (oculto) { ir(J, e, Math.cos(J.T + e.x0), Math.sin(J.T * .7 + e.y0), .3); return; }
  const roza = q => { if (d < e.r + (o.r || .3) - .02 && e.at <= 0) { e.at = .8; if (o === p) danar(J, e.d * q, e.x, e.y); else { herir(J, o, e.d * 1.5); } } }; if (e.at > 0) e.at -= DT;
  if (!e.visto) { if (d < 7.5 && ve_ || (e.ia === 'flota' && d < 6)) { if (e.ia !== 'ronda') { e.visto = true; e.cd = .5 + J.R() * .6; fx(J, 've', e.x, e.y); } } else if (e.ia !== 'ronda') { ir(J, e, Math.cos(J.T * .8 + e.x0 * 3), Math.sin(J.T * .6 + e.y0 * 5), .25); return; } }
  const hacia = v => { if (ve_ || e.amigo) ir(J, e, o.x - e.x, o.y - e.y, v); else { const s = baja(J, J.campo, e.x, e.y); if (s && J.campo[(e.y | 0) * J.w + (e.x | 0)] < 26) ir(J, e, s[0], s[1], v); } }, dir = Math.atan2(o.y - e.y, o.x - e.x), am = !!e.amigo;
  const tira = (a, v) => bala(J, { x: e.x, y: e.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, d: e.d, amiga: am });
  switch (e.ia) {
    case 'sigue': hacia(1); roza(1); break;
    case 'flota': ir(J, e, o.x - e.x, o.y - e.y, 1, true); roza(1); break;
    case 'tira': if (e.est === 'apunta') { e.te -= DT; if (e.te <= 0) { tira(e.dir, 5); e.est = ''; e.cd = 1.7; fx(J, 'tiroE', e.x, e.y); } } else { if (d < 3.4) ir(J, e, e.x - o.x, e.y - o.y, .9); else if (d > 5.5 || !ve_) hacia(1); if (e.cd <= 0 && ve_ && d < 8) { e.est = 'apunta'; e.te = .55; e.dir = dir; } } break;
    case 'pato': if (e.est === 'apunta') { e.te -= DT; if (e.te <= 0) { for (const s of [0, Math.PI]) for (const q of [-.2, 0, .2]) tira(e.dir + s + q, 4.4); e.est = ''; e.cd = 2.1; fx(J, 'cuac', e.x, e.y); } } else { hacia(1); if (e.cd <= 0 && ve_) { e.est = 'apunta'; e.te = .6; e.dir = dir; } } roza(1); break;
    case 'embiste': if (e.est === 'aviso') { e.te -= DT; if (e.te <= 0) { e.est = 'corre'; e.te = .75; fx(J, 'corre', e.x, e.y); } } else if (e.est === 'corre') { e.te -= DT; const ok = mover(J, e, Math.cos(e.dir) * 9 * DT, Math.sin(e.dir) * 9 * DT); roza(1); if (!ok) { e.est = ''; e.cd = 2.2; e.pasmo = 1.2; fx(J, 'mazo', e.x, e.y); } else if (e.te <= 0) { e.est = ''; e.cd = 1.6; } } else { hacia(1); roza(.6); if (e.cd <= 0 && ve_ && d < 6.5) { e.est = 'aviso'; e.te = .6; e.dir = dir; } } break;
    case 'ninja': if (e.est === 'humo') { e.te -= DT; if (e.te <= 0) { const a = Math.atan2(o.ay || 0, o.ax || 1) + Math.PI, x = o.x + Math.cos(a) * 1.3, y = o.y + Math.sin(a) * 1.3; if (!SOLIDO[casilla(J, x, y)] && casilla(J, x, y) !== 'O') { e.x = x; e.y = y; } e.est = 'corta'; e.te = .42; zona(J, e.x, e.y, 1.25, .42, e.d, am, 'corte'); fx(J, 'humo', e.x, e.y); } } else if (e.est === 'corta') { e.te -= DT; if (e.te <= 0) { e.est = ''; e.cd = 2.4; } } else { if (d > 2.5) hacia(1); if (e.cd <= 0 && d < 7) { e.est = 'humo'; e.te = .35; fx(J, 'humo', e.x, e.y); } roza(.6); } break;
    case 'orbita': { const a = Math.atan2(e.y - o.y, e.x - o.x) + .9, x = o.x + Math.cos(a) * 3.8, y = o.y + Math.sin(a) * 3.8; if (ve_) ir(J, e, x - e.x, y - e.y, 1); else hacia(1); if (e.cd <= 0 && ve_) { for (let q = 0; q < 6; q++) tira(q * TAU / 6 + J.T, 3.2); e.cd = 2.3; fx(J, 'tiroE', e.x, e.y); } break; }
    case 'ronda': { if (e.est === 'alerta') { e.te -= DT; if (ve_) e.te = 2.5; hacia(2.1); roza(1); if (e.te <= 0) { e.est = ''; } } else { e.dir ??= J.R.ent(0, 3) * Math.PI / 2; if (!mover(J, e, Math.cos(e.dir) * e.v * DT, Math.sin(e.dir) * e.v * DT)) e.dir = (e.dir + Math.PI / 2 * (J.R.si(.5) ? 1 : -1) + TAU) % TAU; e.ax = Math.cos(e.dir); e.ay = Math.sin(e.dir); const dif = Math.abs(((dir - e.dir + 9.4248) % TAU) - Math.PI); if (ve_ && (d < 4.6 && dif < .6 || d < 1) || e.visto) { e.est = 'alerta'; e.te = 2.5; e.visto = false; fx(J, 've', e.x, e.y); } } break; }
  } }
function ir(J, e, dx, dy, v, vuela) { const m = Math.hypot(dx, dy) || 1; const q = e.v * v * DT * (casilla(J, e.x, e.y) === '~' && !vuela ? .6 : 1); let sx = 0, sy = 0; for (const o of J.en) if (o !== e && !o.jefe) { const x = e.x - o.x, y = e.y - o.y, d = x * x + y * y; if (d < .5 && d > 0) { sx += x; sy += y; } } mover(J, e, (dx / m + sx) * q, (dy / m + sy) * q, vuela); if (Math.abs(dx) > .05) e.ax = dx / m; e.ay = dy / m; }
function pasoJefe(J, e) { const p = J.p, d = dist(e, p), a = Math.atan2(p.y - e.y, p.x - e.x), furia = e.hp < e.hpm / 2 ? 1 : 0, D = e.def; if (furia && !e.furia) { e.furia = true; fx(J, 'furia', e.x, e.y); e.cd = 1; } if (e.at > 0) e.at -= DT; if (d < e.r + p.r && e.at <= 0 && !(J.disfraz > 0)) { e.at = .9; danar(J, e.d, e.x, e.y); }
  const tira = (an, v) => bala(J, { x: e.x + Math.cos(an) * e.r, y: e.y + Math.sin(an) * e.r, vx: Math.cos(an) * v, vy: Math.sin(an) * v, d: e.d * .7, r: .17, t: 5 });
  if (!e.est) { e.cd -= DT; if (e.v && d > 2.2 && !(J.disfraz > 0)) { const m = Math.hypot(p.x - e.x, p.y - e.y); mover(J, e, (p.x - e.x) / m * e.v * DT, (p.y - e.y) / m * e.v * DT); e.ax = p.x - e.x; } if (e.cd <= 0) { e.est = D.at[e.k++ % D.at.length]; e.te = .75 - furia * .12; e.fase = 0; e.dir = a; fx(J, 'aviso', e.x, e.y);
      if (e.est === 'lluvia') for (let q = 0; q < 5 + furia * 4; q++) zona(J, q ? clamp(p.x + J.R() * 9 - 4.5, 2, J.w - 2) : p.x, q ? clamp(p.y + J.R() * 7 - 3.5, 2, J.h - 2) : p.y, 1.15, 1 + q * .13, e.d, false); if (e.est === 'rayo') for (let q = 0; q < 1 + furia * 2; q++) linea(J, e.x, e.y, a + (q ? (q === 1 ? .5 : -.5) : 0), 22, .55, .95, e.d * 1.2); } return; }
  e.te -= DT; if (e.te > 0) return; const acaba = c => { e.est = ''; e.cd = c * (furia ? .65 : 1); };
  switch (e.est) {
    case 'abanico': { const k = 5 + furia * 2; for (let q = 0; q < k; q++) tira(a + (q - (k - 1) / 2) * .22, 4.6); fx(J, 'tiroE', e.x, e.y); if (++e.fase >= 2 + furia) acaba(1.6); else e.te = .5; break; }
    case 'anillo': { const k = 14 + furia * 4; for (let q = 0; q < k; q++) tira(q * TAU / k + e.fase * .2, 3.5); fx(J, 'tiroE', e.x, e.y); if (++e.fase >= 1 + furia) acaba(1.8); else e.te = .6; break; }
    case 'espiral': tira(e.dir + e.fase * .42, 3.8); if (furia) tira(e.dir + Math.PI + e.fase * .42, 3.8); e.te = .06; if (++e.fase > 34) acaba(1.7); break;
    case 'embiste': { const ok = mover(J, e, Math.cos(e.dir) * 9.5 * DT, Math.sin(e.dir) * 9.5 * DT); e.ax = Math.cos(e.dir); if (++e.fase > 60 || !ok) { if (!ok) { fx(J, 'mazo', e.x, e.y); if (!furia) e.pasmo = 1.5; else for (let q = 0; q < 8; q++) tira(q * TAU / 8, 3.6); } acaba(1.5); } break; }
    case 'salto': { fx(J, 'humo', e.x, e.y); const b = J.R() * TAU, x = clamp(p.x + Math.cos(b) * 2.4, 2, J.w - 2), y = clamp(p.y + Math.sin(b) * 2.4, 2, J.h - 2); if (!SOLIDO[casilla(J, x, y)]) { e.x = x; e.y = y; } zona(J, e.x, e.y, 2.1, .55, e.d, false, 'corte'); fx(J, 'humo', e.x, e.y); if (++e.fase >= 2 + furia) acaba(1.5); else e.te = .8; break; }
    case 'invoca': if (J.en.length < 7) for (let q = 0; q < 2 + furia; q++) { const b = q * 2.1 + J.T, x = e.x + Math.cos(b) * 2.3, y = e.y + Math.sin(b) * 2.3; if (!SOLIDO[casilla(J, x, y)]) { const h = enemigo(J, D.inv, x, y); h.hp = h.hpm = h.hp * .6; h.visto = true; h.sale = .6; J.en.push(h); } } fx(J, 'invoca', e.x, e.y); acaba(2); break;
    default: acaba(2); } }

/* ---- el que camina solo: sirve para la tira de la barra de tareas, para la ayuda «camina por mí» y para comprobar los pisos ---- */
function caminante(J, B) { const c = { mx: 0, my: 0, salto: false, ataque: false, carta: '' }, p = J.p; B.t = (B.t || 0) - DT; B.m = B.m || new Int16Array(J.w * J.h); B.no = B.no || new Map();
  const pasa = ch => !(ch === '#' || ch === 'O' || ch === '!' || ch === 't' || ch === 'm' || ch === 'G' || (ch === 'D' && !J.llaves) || ch === 'H'), junto = i => Math.max(...DIRS.map(([dx, dy]) => B.m[i + dy * J.w + dx]));
  if (B.t <= 0 || !B.o) { B.t = .35; campo(J, p.x, p.y, B.m, pasa);
    let m = null, mv = 1e9; const mira = (x, y, peso, k) => { if (B.no.get(k) > J.T) return; const d = B.m[(y | 0) * J.w + (x | 0)]; if (d < 0) return; const v = d + peso; if (v < mv) { mv = v; m = { x, y, k }; } };
    const vida = p.vida / p.vmax; for (const o of J.ob) mira(o.x, o.y, o.c === '+' ? (vida < .6 ? -12 : 99) : o.c === 'K' ? 0 : o.c === '$' ? 6 : 2, 'o' + o.x.toFixed(1) + o.y.toFixed(1));
    if (J.jefe && !J.jefe.muerto && J.en.includes(J.jefe)) { if (J.jefe.velo && J.luz <= .5) J.t.forEach((ch, i) => ch === 'B' && mira(i % J.w + .5, (i / J.w | 0) + .5, -40, 'B' + i)); mira(J.jefe.x, J.jefe.y, 3, 'j'); } else if (!J.reja) J.t.forEach((ch, i) => ch === 'B' && mira(i % J.w + .5, (i / J.w | 0) + .5, 1, 'B' + i));
    J.t.forEach((ch, i) => { if (ch === 'X') mira(i % J.w + .5, (i / J.w | 0) + .5, 60, 'X'); if (ch === 'H' && junto(i) >= 0 && !(B.no.get('H' + i) > J.T) && 200 + junto(i) < mv) { mv = 200 + junto(i); m = { x: i % J.w + .5, y: (i / J.w | 0) + .5, k: 'H' + i }; } });
    if (m) { if (B.o && B.o.k === m.k) { if (J.T - B.desde > 14) { B.no.set(m.k, J.T + 12); } } else B.desde = J.T; B.o = m; B.c = B.c || new Int16Array(J.w * J.h); campo(J, m.x, m.y, B.c, pasa); } else B.o = null; }
  if (B.o) { const i = (p.y | 0) * J.w + (p.x | 0); let s = B.c[i] <= 1 ? [B.o.x - p.x, B.o.y - p.y] : null; if (!s) { let md = 1e9; for (const [dx, dy] of DIRS) { const j = i + dy * J.w + dx, v = B.c[j]; if (v < 0) continue; const pua = J.t[j] === '^' && (puaArriba(J, j) || (J.T + .5 + (j % J.w % 2 + (j / J.w | 0) % 2) * .45) % 2.6 > 1.6); const q = v + (pua && J.t[i] !== '^' ? 1.6 : 0); if (q < md) { md = q; s = [(j % J.w) + .5 - p.x, (j / J.w | 0) + .5 - p.y]; } } if (md > B.c[i] && J.t[i] !== '^') s = [0, 0]; }
    if (s) { const m = Math.hypot(s[0], s[1]) || 1; c.mx = s[0] / m; c.my = s[1] / m; if (m < .05) c.mx = c.my = 0; } }
  /* esquivar y pelear */
  const e = cercano(J, p.x, p.y, 6, true); if (e) { const cx = c.mx, cy = c.my, d = dist(e, p); if ((d < 1.7 + e.r && p.cd > .1) || (p.balas > 0 && d < 3.5)) { const a = Math.atan2(p.y - e.y, p.x - e.x) + .9; c.mx = Math.cos(a); c.my = Math.sin(a); } else if (d < 5 && p.balas <= 0 && !e.velo) { c.mx = (e.x - p.x) / d; c.my = (e.y - p.y) / d; } const ch = casilla(J, p.x + c.mx * .8, p.y + c.my * .8); if ('^!Of'.includes(ch) || SOLIDO[ch]) { c.mx = cx; c.my = cy; } }
  for (const z of J.zo) if (!z.amigo && z.k !== 'linea' && dist(z, p) < z.r + .4) { const a = Math.atan2(p.y - z.y, p.x - z.x); c.mx = Math.cos(a); c.my = Math.sin(a); if (z.t < .3) c.salto = true; } else if (z.k === 'linea') { const v = -(p.x - z.x) * Math.sin(z.a) + (p.y - z.y) * Math.cos(z.a); if (Math.abs(v) < 1.2) { const s = v >= 0 ? 1 : -1; c.mx = -Math.sin(z.a) * s; c.my = Math.cos(z.a) * s; } }
  for (const b of J.ba) if (!b.amiga && dist(b, p) < 1.3) { const v = Math.hypot(b.vx, b.vy); c.mx = -b.vy / v; c.my = b.vx / v; if (dist(b, p) < .8) c.salto = true; }
  if (p.tinta >= 100 && (e && (e.jefe || J.en.length > 2 || p.vida < p.vmax * .5))) for (const id of J.mazo) if (id !== 'portal' && id !== 'disfraz' && puedeCarta(J, id)) { c.carta = id; break; } return c; }
