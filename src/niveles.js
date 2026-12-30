/* Niveles: una casilla = una letra. Generador con garantía de salida, mapas del autor, jefes y código para compartir.
   # muro · . piso · c cartón · ^ púas que suben · ! púas fijas · D puerta · K llave · G reja · B botón · u d l r tobogán · H escalera (de a pares)
   O hueco · f piso falso · ~ barro · i hielo · t torreta · m mazo · S inicio · X diamante · $ oro · T cofre · + vida · b 8 balas · M 100 balas
   P pedestal (solo elige una) · n nota · 0-9 enemigos · @ jefe */
const LETRAS = '.#c^!DKGBudlrHOf~itmSX$T+bMPn0123456789@';
const SOLIDO = { '#': 1, c: 1, D: 1, G: 1, t: 1, a: 1 }, PASA_BFS = c => c !== '#' && c !== '!' && c !== 'O' && c !== 't' && c !== 'm';
const SALAS = [ /* 9 × 7. e enemigo · x trampa del mundo · p muro a veces · $ oro */
  ['.........', '.........', '..e......', '.........', '......e..', '.........', '.........'],
  ['.........', '.##...##.', '.#..e..#.', '.........', '.#..$..#.', '.##...##.', '.........'],
  ['.........', '..x...x..', '....#....', '..e.#.e..', '....#....', '..x...x..', '.........'],
  ['##.....##', '#..$....#', '....x....', '..x.e.x..', '....x....', '#....$..#', '##.....##'],
  ['.........', '.p.p.p.p.', '....e....', '.p.p.p.p.', '....$....', '.p.p.p.p.', '.........'],
  ['...x.x...', '.#.....#.', '.#..#..#.', '....#..e.', '.#..#..#.', '.#.....#.', '...x.x...'],
  ['.........', '.xxx.xxx.', '.x$...ex.', '.........', '.x....$x.', '.xxx.xxx.', '.........'],
  ['#.......#', '..#####..', '..#$.T#..', '..c...c..', '..#...#..', '..##c##..', '#.......#'],
  ['.........', '...###...', '.e.....e.', '.#..x..#.', '.........', '...###...', '.........'],
  ['....#....', '.$..#....', '...x.....', '.#.....#.', '.....x...', '....#..e.', '....#....'],
  ['.........', '.######..', '......#..', '..e...#..', '.p.p..#..', '......#$.', '.........'],
  ['.........', '..x.x.x..', '.x.x.x.x.', '..x.e.x..', '.x.x.x.x.', '..x.x.x..', '.........'],
  ['p.......p', '.........', '..##.##..', '..#e..#..', '..##.##..', '.........', 'p.......p'],
  ['.........', '.$#...#$.', '..#...#..', '..e...e..', '..#...#..', '.$#...#$.', '.........']
];
const DIRS = [[1, 0], [0, 1], [-1, 0], [0, -1]];

function alcance(L, abre) { /* desde el inicio, con llaves y botones de verdad: qué se puede pisar */
  const { w, h } = L, t = L.t.slice(), ini = t.indexOf('S'), esc = []; let puertas = false, rejas = false, vis; t.forEach((c, i) => c === 'H' && esc.push(i));
  const total = t.filter(c => c === 'D').length;
  for (;;) { vis = new Int32Array(w * h).fill(-1); const q = [ini]; vis[ini] = 0; let llave = false, boton = false;
    for (let a = 0; a < q.length; a++) { const i = q[a], x = i % w, y = i / w | 0; if (t[i] === 'K') llave = true; if (t[i] === 'B') boton = true;
      const sig = []; for (const [dx, dy] of DIRS) { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < w && Y < h) sig.push(Y * w + X); }
      if (t[i] === 'H') { const k = esc.indexOf(i) ^ 1; if (esc[k] !== undefined) sig.push(esc[k]); }
      for (const j of sig) if (vis[j] < 0 && PASA_BFS(t[j]) && (t[j] !== 'D' || puertas) && (t[j] !== 'G' || rejas)) { vis[j] = vis[i] + 1; q.push(j); } }
    if (abre) return vis; if ((llave && !puertas && total) || (boton && !rejas)) { puertas = puertas || llave; rejas = rejas || boton; continue; } return vis; } }
function resoluble(L) { const s = L.t.filter(c => c === 'S').length, x = L.t.indexOf('X'); if (s !== 1 || (x < 0 && !L.t.includes('@'))) return false; const v = alcance(L); return x >= 0 ? v[x] >= 0 : v[L.t.indexOf('@')] >= 0; }

function generar(n, semilla, mundo) {
  for (let intento = 0; intento < 60; intento++) { const L = intentar(n, azar(semilla + intento * 7919), mundo, intento); if (resoluble(L)) { const v = alcance(L); if (intento < 50 && L.t.some((c, i) => 'TPn'.includes(c) && v[i] < 0)) continue; L.semilla = semilla; return L; } }
  return arena(n, mundo, azar(semilla)); }
function intentar(n, R, mundo, intento) {
  const m = MUNDOS[mundo], k = (n - 1) % 10 + 1, dif = Math.min(n, 120), tam = clamp(4 + Math.floor(k * .6 + Math.min(dif, 100) * .035), 4, 11);
  let C = 2, F = 2; while (C * F < tam + 1) { if (R.si(.5) ? C < 4 : F >= 4) C++; else F++; } C = Math.min(C, 4); F = Math.min(F, 4);
  const w = C * 12 + 1, h = F * 10 + 1, t = Array(w * h).fill('#'), pos = (x, y) => y * w + x;
  /* árbol de salas */
  const NS = C * F, ini = R.de([0, C - 1, NS - C, NS - 1]), pad = Array(NS).fill(-1), prof = Array(NS).fill(-1), orden = [ini]; prof[ini] = 0; const pila = [ini];
  const vec = s => { const x = s % C, y = s / C | 0, r = []; DIRS.forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X >= 0 && Y >= 0 && X < C && Y < F) r.push(Y * C + X); }); return r; };
  while (pila.length && orden.length < tam) { const s = R.si(.7) ? pila[pila.length - 1] : R.de(pila), l = vec(s).filter(v => prof[v] < 0); if (!l.length) { pila.splice(pila.indexOf(s), 1); continue; } const v = R.de(l); pad[v] = s; prof[v] = prof[s] + 1; orden.push(v); pila.push(v); }
  const fin = orden.reduce((a, b) => prof[b] > prof[a] ? b : a), ruta = []; for (let s = fin; s >= 0; s = pad[s]) ruta.unshift(s);
  /* cerraduras sobre la ruta: zona 0 → puerta con llave → zona 1 → reja con botón → zona 2 */
  const cierres = {}; if (ruta.length > 3 && (n > 1)) { const a = R.ent(1, ruta.length - 2), tipo = n < 6 ? 'D' : R.de(['D', 'G']); cierres[ruta[a + 1]] = tipo; if (ruta.length - a > 3 && n > 12) cierres[ruta[R.ent(a + 2, ruta.length - 1)]] = tipo === 'D' ? 'G' : 'D'; }
  const zona = Array(NS).fill(0); orden.forEach(s => { if (pad[s] >= 0) zona[s] = zona[pad[s]] + (cierres[s] ? 1 : 0); });
  const centro = s => [(s % C) * 12 + 6, (s / C | 0) * 10 + 5], libre = [];
  const trampa = () => { const c = R.de([...m.tr]); return 'st'.includes(c) ? (c === 's' ? R.de(['u', 'd', 'l', 'r']) : '^') : c; };
  for (const s of orden) { const [cx, cy] = centro(s), especial = s === ini || s === fin, S = especial ? SALAS[0] : R.de(n < 3 ? SALAS.slice(0, 7) : SALAS); for (let y = -4; y < 5; y++) for (let x = -5; x < 6; x++) t[pos(cx + x, cy + y)] = '.'; const fx = R.si(.5), fy = R.si(.5), tr = trampa();
    for (let y = 0; y < 7; y++) for (let x = 0; x < 9; x++) { let c = S[fy ? 6 - y : y][fx ? 8 - x : x], i = pos(cx - 4 + x, cy - 3 + y);
      if (c === 'p') c = R.si(.55) ? '#' : '.'; if (c === 'x') c = R.si(.85) ? tr : '.'; if (c === 'e') { c = '.'; if (s !== ini) libre.push([i, s]); }
      if (c === '$' && R.si(.25)) c = '.'; t[i] = c; } }
  const bocas = {}; const abrir = (a, b, c) => { const [ax, ay] = centro(a), [bx, by] = centro(b), mx = (ax + bx) / 2, my = (ay + by) / 2; for (let d = -1; d <= 1; d++) { const i = ax !== bx ? pos(mx, my + d) : pos(mx + d, my); t[i] = c; for (const s of [a, b]) (bocas[s] = bocas[s] || []).push(i); } };
  orden.forEach(s => { if (pad[s] >= 0) abrir(pad[s], s, cierres[s] || '.'); });
  orden.forEach(s => vec(s).forEach(v => { if (v > s && prof[v] >= 0 && pad[v] !== s && pad[s] !== v && zona[v] === zona[s] && R.si(.45)) abrir(s, v, R.si(.5) ? 'c' : '.'); }));
  const pon = (s, c, lejos) => { const [cx, cy] = centro(s); for (let g = 0; g < 80; g++) { const x = cx + R.ent(-4, 4), y = cy + R.ent(-3, 3), i = pos(x, y); if (t[i] === '.' && !libre.some(l => l[0] === i) && (!lejos || Math.abs(x - cx) + Math.abs(y - cy) > 1)) { t[i] = c; return i; } } return -1; };
  t[pos(...centro(ini))] = 'S'; t[pos(...centro(fin))] = 'X';
  orden.forEach(s => { if (!cierres[s]) return; const l = orden.filter(q => zona[q] < zona[s] && q !== ini), hojas = l.filter(q => !orden.some(z => pad[z] === q)); pon(R.de(hojas.length ? hojas : l.length ? l : [ini]), cierres[s] === 'D' ? 'K' : 'B'); });
  const medias = orden.filter(s => s !== ini && s !== fin);
  /* premios y sorpresas */
  const cof = 1 + (k > 5); for (let i = 0; i < cof; i++) pon(R.de(medias), 'T'); if (R.si(.7)) pon(R.de(medias), '+'); pon(R.de(medias), k > 6 && R.si(.4) ? 'M' : 'b'); if (n % 10 === 2 || n % 10 === 6) pon(R.de(medias), 'n');
  if (k === 4 || k === 8) { const s = R.de(medias), [cx, cy] = centro(s); [-2, 0, 2].forEach(d => t[pos(cx + d, cy)] = 'P'); }
  if ((mundo === 2 || mundo === 9 || R.si(.12)) && medias.length > 1) { const a = R.de(medias), l = medias.filter(q => zona[q] === zona[a] && q !== a); if (l.length) { pon(a, 'H'); pon(R.de(l), 'H'); } }
  if (m.tr.includes('t') || (n > 25 && R.si(.4))) for (const s of medias) if (R.si(.4)) { const [cx, cy] = centro(s), x = cx + R.de([-4, 4]), y = cy + R.de([-3, 3]); t[pos(x, y)] = 't'; }
  if (m.tr.includes('m')) for (const s of medias) if (R.si(.35)) pon(s, 'm', true);
  /* la tienda: una sala tranquila con tres cosas para comprar */
  const extra = []; let tienda = -1; if ((k === 5 || k === 9) && medias.length > 2) { const l = medias.filter(s => !orden.some(z => pad[z] === s)); tienda = R.de(l.length ? l : medias); const [cx, cy] = centro(tienda); for (let y = -4; y < 5; y++) for (let x = -5; x < 6; x++) { const i = pos(cx + x, cy + y); if (!'KBH'.includes(t[i])) t[i] = '.'; } [['arma', -2], ['vida', 0], ['energia', 2]].forEach(([q, d]) => { t[pos(cx + d, cy)] = '.'; extra.push({ c: 'V', q, x: cx + d + .5, y: cy + .5 }); }); t[pos(cx, cy - 2)] = '.'; extra.push({ c: 'N', x: cx + .5, y: cy - 1.5 }); }
  const pelea = medias.filter(s => s !== tienda);
  /* enemigos: nunca en la sala de entrada */
  const cuantos = Math.round(Math.min(3 + k * .8 + dif * .12, 24)); let puestos = 0; for (const [i, s] of R.baraja(libre)) if (s !== tienda && puestos < cuantos && t[i] === '.') { t[i] = R.de([...m.en]); puestos++; }
  for (let g = 0; puestos < cuantos && g < 40; g++) if (pon(R.de(pelea.length ? pelea : [fin]), R.de([...m.en]), true) >= 0) puestos++;
  for (let g = 0; g < 4 + R.ent(0, 4); g++) pon(R.de(orden), '$');
  const L = { w, h, t, mundo, n, giro: '', extra, salas: orden.filter(s => s !== ini && s !== tienda).map(s => { const [cx, cy] = centro(s); return { x: cx - 5, y: cy - 4, w: 11, h: 9, bocas: bocas[s] || [] }; }) };
  if (mundo === 4 && k % 3 === 0 || mundo === 8 && k % 4 === 2) L.giro = 'oscuro'; if (mundo === 5 && k % 3 === 1 && k > 1) L.giro = 'aviones'; if (mundo === 6 && k % 2 === 1) L.giro = 'mimo'; if (mundo === 8 && k % 4 === 1 && k > 1) L.giro = 'goma'; if (mundo === 9) L.giro = ['', 'oscuro', 'aviones', 'mimo', 'goma'][k % 5];
  return L; }
function arena(n, mundo, R) { const w = 23, h = 19, t = Array(w * h).fill('#'), m = MUNDOS[mundo], p = (x, y, c) => t[y * w + x] = c;
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) p(x, y, '.');
  const col = [[[5, 5], [17, 5], [5, 13], [17, 13]], [[7, 9], [15, 9], [11, 4], [11, 14]], [[4, 9], [18, 9], [8, 5], [14, 5], [8, 13], [14, 13]]][mundo % 3]; for (const [x, y] of col) { p(x, y, '#'); if (mundo % 2) p(x + (x < 11 ? 1 : -1), y, '#'); }
  if (JEFES[mundo].velo) for (const [x, y] of [[2, 2], [20, 2], [2, 16], [20, 16]]) p(x, y, 'B');
  p(11, 16, 'S'); p(11, 7, '@'); p(2, 9, '+'); p(20, 9, 'b'); p(9, 17, 'b'); if (n >= 40) p(13, 17, '+'); return { w, h, t, mundo, n, giro: '', extra: [], jefe: true }; }

/* Tres mapas que el autor dibujó de niño, pasados casilla por casilla. */
const MAPAS = {
  4: { mundo: 0, f: [
    '################################', '#S...########....###B..#.$$.#.X#', '#....########....#.....#....#..#', '#................#.....#.T..#..#', '##..b............####..#....#..#', '##.....!!!!!!!...#.....#....#..#', '##.....!#####!...#..#..#..2.#..#',
    '#......!#####!...#m.#.......#..#', '#......!#####!......#.......#..#', '##.....!!!!!!!......#..4....#..#', '##...............####..#....#..#', '###.....................#...#..#', '###################..####...#..#', '#..................4....#.P.P..#', '#.......1...............#...#..#',
    '#..T....................GG.+#..#', '#.......2...............#...#..#', '#.........$....#####....#####..#', '#..............#...............#', '#!!!!!!!!!!!!!!#!!!!!!!!!!!!!!!#', '################################'] },
  8: { mundo: 0, f: [
    '######################################', '#S....#.....#...!....!!!!!!!!!.....#X#', '#.....#..m..#.$.!...!!.......!!....#.#', '#.....#.....#.$.!...!....1....!....#.#', '#####.#.....#####...!..!!!!!..!....#.#', '#.T...#.....#M..#...!..!###!..!..$.#.#', '#.....#.....#...#...!..!#2#!..!!!..#.#', '#.....#.....##.##...!..!#.#!.......#.#',
    '#..........................#!......#.#', '######.....................##......#.#', '#.P.P.........!!!!!!!!!!!!!!...#...#.#', '#.............!.............#..#.$.#.#', '######........!.............#B.#.$.#.#', '#$..........1.!..!!!!!!!!!!!####...#.#', '#..6..........!..!...................#', '######........!..!.#################.#', '#!!!!.........!.3!.#...............#.#',
    '#..T!.........!..!.#...M...........#.#', '#.............!..!.G........4......G.#', '#!!!!.........!$$!.G...........$$..#.#', '######........!!!!.#...............#.#', '#.....5............###############.#.#', '#..................................#.#', '#.......$......................+...#.#', '#..................................#.#', '######################################'] },
  14: { mundo: 1, f: [
    '################################', '#S....#...K.#..$....+....M...#X#', '#.....#.....#................#.#', '#..##.m.....#....P...P.......#.#', '#..##.......#................#.#', '#..##..############......##..#.#', '#..##.......$.....#..........#.#', '#..##..4..........#....2.....#.#', '#..##.............#..........#.#',
    '#..##......5......#.....4..K.#.#', '#..##.............D..........#.#', '#..##............$#..$.......#.#', '#..################..........D.#', '#..#.....c.......#############.#', '#..#..b..c....................##', '#.....$..c......7......c.......#', '#..#.....c.............c...T...#', '#..#######.............c.......#', '#.........m............c....$..#', '################################'] }
};
function deFilas(o, n) { const w = o.f[0].length; return { w, h: o.f.length, t: o.f.join('').split(''), mundo: o.mundo, n, giro: '', autor: true }; }
/* pisos que con su semilla normal salían injustos: se les cambia el dibujo */
const OTRA_SEMILLA = { 44: 6, 68: 5, 83: 9, 85: 11, 66: 4 };
const nivelCampana = n => ponEco(nivelBase(n), n);
function nivelBase(n) { const mundo = Math.floor((n - 1) / 10); if (MAPAS[n]) return deFilas(MAPAS[n], n); if (n % 10 === 0) return arena(n, mundo, azar(n)); return generar(n, 40503 * n + 11 + (OTRA_SEMILLA[n] || 0) * 1000003, mundo); }
function nivelInfinito(piso, semilla) { const R = azar(semilla + piso * 104729), n = piso + 4, tramo = Math.floor((piso - 1) / 5), mundo = azar(semilla ^ tramo * 31337).ent(0, 9); if (piso % 10 === 0) return arena(n, mundo, R); const L = generar(n, Math.floor(R() * 1e9), mundo);
  if (piso % 3 === 1 && piso > 1 && !L.t.includes('P')) { const i = L.t.indexOf('S'), x = i % L.w, y = i / L.w | 0; [-1, 0, 1].forEach(d => { const j = (y + 1) * L.w + x + d; if (L.t[j] === '.' || L.t[j] === '$') L.t[j] = 'P'; }); } return L; }

/* Código para compartir: MF1.<ancho><alto><mundo>.<casillas apretadas>[.<opciones>]. Solo letras conocidas y tamaños con tope. */
const A64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const GIROS = ['', 'oscuro', 'aviones', 'mimo', 'goma']; /* el orden queda en los códigos: no cambiarlo */
function aCodigo(L) { let s = ''; for (let i = 0; i < L.t.length;) { let j = 1; while (L.t[i + j] === L.t[i] && j < 23) j++; s += A64[LETRAS.indexOf(L.t[i])]; if (j > 1) s += A64[LETRAS.length + j - 2]; i += j; } const o = Math.max(0, GIROS.indexOf(L.giro || '')) * 2 + (L.forma === 'arc' ? 1 : 0); return 'MF1.' + A64[L.w] + A64[L.h] + L.mundo + '.' + s + (o ? '.' + A64[o] : ''); }
function deCodigo(c) { const m = /^MF1\.([\w-])([\w-])(\d)\.([\w-]{4,6000})(?:\.([A-J]))?$/.exec(String(c).trim()); if (!m) return null; const w = A64.indexOf(m[1]), h = A64.indexOf(m[2]), t = []; if (w < 8 || h < 8 || w > 50 || h > 50) return null;
  for (const ch of m[4]) { const v = A64.indexOf(ch); if (v < LETRAS.length) t.push(LETRAS[v]); else { if (!t.length) return null; const a = t[t.length - 1]; for (let i = 0; i < v - LETRAS.length + 1; i++) t.push(a); } if (t.length > w * h) return null; }
  if (t.length !== w * h) return null; const L = { w, h, t, mundo: +m[3], n: 20, giro: GIROS[A64.indexOf(m[5] || 'A') >> 1], forma: m[5] && A64.indexOf(m[5]) & 1 ? 'arc' : 'rpg', propio: true }; for (let i = 0; i < t.length; i++) { const x = i % w, y = i / w | 0; if ((x === 0 || y === 0 || x === w - 1 || y === h - 1) && !'#tG'.includes(t[i])) t[i] = '#'; } return L; }
