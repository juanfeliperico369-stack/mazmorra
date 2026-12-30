/* La fragua: un arma se arma por piezas. Cuerpo (de una espada a un fusil), motor (lo que la mueve), esencia (lo que lleva adentro) y remate (lo que la termina).
   La identidad es corta, z + cuerpo + motor + esencia + remate + temple, y de ella salen siempre los mismos números: así cabe en el guardado y no hay que confiar en lo que traiga un archivo.
   El daño no se escribe a mano: se reparte un presupuesto por temple entre lo que hace el arma. Ninguna combinación se sale de la curva. */
const CUERPOS = [ /* era: 0 oficio antiguo, 1 pólvora y vapor, 2 de hoy, 3 magia · pide [madera, hierro, éter] */
  { id: 'espada', era: 0, pide: [2, 5, 0], b: { filo: [1.65, 1.25], cd: .34, refleja: 1 } }, { id: 'hacha', era: 0, pide: [4, 4, 0], b: { filo: [1.55, 1.6], cd: .6, empuja: 2 } }, { id: 'lanza', era: 0, pide: [6, 2, 0], b: { filo: [2.5, .5], cd: .42 } }, { id: 'maza', era: 0, pide: [4, 7, 0], b: { filo: [1.75, 1.5], cd: .85, empuja: 4, onda: 1.5 } },
  { id: 'arcol', era: 0, pide: [7, 1, 0], b: { v: 17, cd: .6, perfora: 1, fo: 'flecha', e: 1 } }, { id: 'ballesta', era: 0, pide: [6, 4, 0], b: { v: 19, cd: .8, fuerte: .15, fo: 'flecha', e: 1.5 } },
  { id: 'mosquete', era: 1, pide: [4, 6, 0], b: { v: 19, cd: 1, tam: .18, fuerte: .25, empuja: 2, e: 2 } }, { id: 'tambor', era: 1, pide: [2, 6, 0], b: { v: 16, cd: .34, e: 1 } }, { id: 'trabuco', era: 1, pide: [4, 6, 0], b: { v: 13, cd: .75, n: 6, ab: .7, t: .5, empuja: 2, e: 2 } },
  { id: 'fusil', era: 2, pide: [1, 9, 1], b: { v: 16, cd: .11, disp: .1, e: .5 } }, { id: 'precision', era: 2, pide: [1, 10, 1], b: { linea: 15, cd: 1, fuerte: .3, e: 4 } }, { id: 'giratoria', era: 2, pide: [0, 13, 1], b: { v: 14, cd: .07, disp: .22, e: .5 } }, { id: 'lanzador', era: 2, pide: [1, 11, 2], b: { v: 9.5, cd: .95, expl: 1.8, tam: .24, fo: 'cohete', e: 4 } },
  { id: 'vara', era: 3, pide: [5, 0, 5], b: { v: 9, cd: .42, sigue: 3, tam: .2, e: 1 } }, { id: 'tomo', era: 3, pide: [3, 0, 7], b: { v: 8, cd: .7, n: 3, ab: .6, sigue: 2.4, tam: .18, fo: 'orbe', e: 2 } }, { id: 'guante', era: 3, pide: [0, 4, 5], b: { filo: [1.35, 1.35], cd: .2, refleja: 1 } }
];
const MOTORES = [{ id: 'mano', pide: [0, 0, 0] }, { id: 'resorte', pide: [0, 2, 0] }, { id: 'vapor', pide: [2, 2, 0] }, { id: 'polvora', pide: [1, 2, 0] }, { id: 'bobina', pide: [0, 3, 1] }, { id: 'eter', pide: [0, 0, 3] }];
const ALMAS = [{ id: 'nada', col: '#e8e2d2', pide: [0, 0, 0] }, { id: 'brasa', col: '#ff8a3a', pide: [1, 0, 1] }, { id: 'escarcha', col: '#8fe0ff', pide: [0, 0, 2] }, { id: 'chispa', col: '#c79aff', pide: [0, 1, 1] }, { id: 'savia', col: '#8fe07a', pide: [2, 0, 1] }, { id: 'vacio', col: '#a45aff', pide: [0, 0, 4] }];
const REMATES = [{ id: 'liso', pide: [0, 0, 0] }, { id: 'doble', pide: [1, 2, 0] }, { id: 'punta', pide: [0, 2, 0] }, { id: 'carga', pide: [0, 2, 1] }, { id: 'mira', pide: [1, 1, 1] }, { id: 'contrapeso', pide: [0, 3, 0] }, { id: 'mixta', pide: [1, 4, 1] }];
const TEMPLES = 5, PODER = [36, 48, 62, 80, 104], FORJADAS = new Set();
const idForja = (c, m, a, r, t) => 'z' + [c, m, a, r, t].map(v => v.toString(36)).join('');
function piezasDe(id) { const q = /^z([0-9a-f])([0-5])([0-5])([0-6])([0-4])$/.exec(id); if (!q) return null; const [c, m, a, r, t] = q.slice(1).map(v => parseInt(v, 36)); return { c, m, a, r, t }; }
/* de las piezas al arma */
function arma_(z, solo) { const C = CUERPOS[z.c], D = { r: z.t, e: 0, ...C.b, col: z.a ? ALMAS[z.a].col : ['#e8e2d2', '#dfe8f7', '#f0e8dc', '#ffcf8a', '#9fe0ff', '#c9b0ff'][z.m], hecha: 1 }, me = !!D.filo; if (me) D.filo = D.filo.slice(); let k = me ? 1.45 : 1;
  if (z.m === 1) D.cd *= .8; if (z.m === 2) { k *= 1.2; D.e += me ? .6 : 1; } if (z.m === 3) { D.fuerte = (D.fuerte || 0) + .14; D.e += me ? .4 : .5; } if (z.m === 4) { D.cd *= .9; k *= 1.08; D.e += me ? .4 : .4; if (D.v) D.v *= 1.2; } if (z.m === 5) { D.e += me ? .4 : .5; if (me) D.filo[0] += .3; else if (!D.linea) D.sigue = (D.sigue || 0) + 1.8; }
  if (z.a === 1) D.quema = 3; if (z.a === 2) D.hiela = 2; if (z.a === 3) D.cadena = 2; if (z.a === 4) D.veneno = 3; if (z.a === 5) { D.empuja = -1.6; k *= 1.06; }
  if (z.r === 1) { if (me) D.filo[1] = Math.min(2.6, D.filo[1] + .6); else if (D.linea) D.ancho = .5; else { const n = D.n || 1; D.n = n + 1; D.ab = Math.max(D.ab || 0, .16); } } if (z.r === 2) { if (me) D.filo[0] += .35; else if (D.linea) D.ancho = .4; else D.perfora = (D.perfora || 0) + 3; }
  if (z.r === 3) { if (me || D.linea) D.onda = Math.max(D.onda || 0, 1.3); else D.expl = Math.max(D.expl || 0, 1.1) + (C.b.expl ? .5 : 0); } if (z.r === 4) D.fuerte = (D.fuerte || 0) + .2; if (z.r === 5) D.empuja = (D.empuja || 1) * 2.2;
  k /= 1 + (D.expl ? .45 + D.expl * .12 : 0) + (D.onda ? .22 : 0) + (D.cadena ? .3 : 0) + (D.quema || D.veneno ? .14 : 0) + (D.hiela ? .12 : 0) + Math.min(4, D.perfora || 0) * .07 + (D.fuerte || 0) + (D.sigue ? .1 : 0) + (D.linea ? .1 : 0) + (z.r === 6 ? .12 : 0);
  D.cd = Math.round(D.cd * 1000) / 1000; D.d = Math.max(3, Math.round(PODER[z.t] * k * D.cd / Math.sqrt(D.n || 1) / (D.n > 3 ? 1.35 : 1) * 10) / 10); D.e = me ? Math.round(D.e * 10) / 10 : Math.round(D.e * (1 + z.t * .08) * 10) / 10;
  /* mixta: un filo que también dispara, o un arma de fuego con bayoneta. Cambia sola con la distancia */
  if (z.r === 6 && !solo) D.par = arma_({ c: me ? z.m === 5 || C.era === 3 ? 13 : 7 : 0, m: z.m, a: z.a, r: 0, t: Math.max(0, z.t - 1) }, true); return D; }
/* la deja lista para usar. No se suma a la lista de las que aparecen en cofres: es de quien la hizo */
function forjar(id) { const z = piezasDe(id); if (!z) return null; if (!FORJADAS.has(id)) { Object.defineProperty(ARMAS, id, { value: arma_(z), enumerable: false, configurable: true }); FORJADAS.add(id); } return ARMAS[id]; }
/* lo que cuesta: [madera, hierro, éter]. Subir el temple de una que ya existe cuesta la mitad de hacerla en ese temple */
function costoForja(z) { const l = [CUERPOS[z.c], MOTORES[z.m], ALMAS[z.a], REMATES[z.r]], f = 1 + z.t * .8; return [0, 1, 2].map(i => Math.ceil(l.reduce((s, q) => s + q.pide[i], 0) * f)); }
/* el taller de la aldea abre las eras y los temples: sin taller, oficio antiguo; con él, pólvora; luego lo de hoy y la magia */
const eraMax = t => t >= 2 ? 3 : t, templeMax = t => [1, 2, 3, 4][clamp(t, 0, 3)];
const armaDe = (J, D, p) => { if (!D.par) return D; const o = cercano(J, p.x, p.y, 9.5, true), d = o ? dist(o, p) - o.r : 99; return D.filo ? d > D.filo[0] + .15 && d < 9 && p.balas >= D.par.e ? D.par : D : d < D.par.filo[0] ? D.par : D; };
const nomArma = id => { const z = piezasDe(id); return z ? ['fc_' + CUERPOS[z.c].id, z.m ? 'fm_' + MOTORES[z.m].id : '', z.a ? 'fa_' + ALMAS[z.a].id : ''].filter(Boolean).map(k => T(k).split('·')[0]).join(' · ') + (z.t ? ' +' + z.t : '') : T('ar_' + id); };
