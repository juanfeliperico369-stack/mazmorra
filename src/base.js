/* Mazmorra Final · base: azar con semilla, utilidades y guardado. © OneZero · Infinite Tree */
const VERSION = '3.0.0', CLAVE = 'mazmorrafinal.v1';
const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, mezcla = (a, b, t) => a + (b - a) * t;
function azar(s) { s = s >>> 0; const f = () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  f.ent = (a, b) => a + Math.floor(f() * (b - a + 1)); f.de = l => l[Math.floor(f() * l.length)]; f.si = p => f() < p;
  f.baraja = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; }; return f; }
function semillaDe(txt) { let h = 2166136261; for (const c of String(txt)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

/* La partida es del jugador: vive en su equipo y se puede copiar a un archivo. */
const PARTIDA_NUEVA = () => ({ v: 1, piso: 1, max: 0, escrito: {}, oro: 0, est: {}, mej: { vida: 0, filo: 0, balas: 0, tinta: 0 }, mazo: ['portal'], armas: ['', ''], arsenal: [], tengo: ['s0', 'c0', 't0', 'k0'],
  lleva: { sombrero: 's0', capa: 'c0', tinta: 't0', amigo: 'k0', heroe: 'explorador' }, todo: false, sinAnuncios: false, niveles: [], cont: { bajas: 0, oro: 0, caidas: 0, cartas: 0, jefes: 0, hecho: 0, secreto: 0 },
  inf: { mejor: 0, diario: {}, paginas: [] }, visto: {}, fin: false, escuadra: ['explorador'], xp: {}, des: [0, 0, 0, 0, 0], plato: { k: '', n: 0 }, dec: {}, ecos: {}, arc: { pts: 0, jefes: 0, dia: {} }, lib: { z: 20, x: 20.5, y: 17.5, hora: .3, fuego: 20, con: 0, cn: 0, vez: 0, h: {} }, tira: Date.now(), look: {}, obj: {}, morral: ['', '', ''], aldea: { n: 0, r: [6, 4, 2, 0], ed: [], g: [], co: [], dia: 0, ham: 0, asa: 0, ola: 0, h: .3 },
  op: { idioma: '', musica: .6, efectos: .8, vibra: true, auto: true, solo: false, tocar: false, zurdo: false, botones: 1, sube: 0, opac: 1, texto: 1, temblor: true, quieto: false, contraste: false, legible: false, velocidad: 1, dano: 1, calidad: 'auto', estilo: 'auto',
    teclas: { arriba: 'KeyW', abajo: 'KeyS', izq: 'KeyA', der: 'KeyD', ataque: 'KeyJ', salto: 'Space', cambiar: 'KeyQ', usar: 'KeyE', hab: 'KeyF', hab2: 'KeyR', def: 'KeyC', rel1: 'KeyZ', rel2: 'KeyX', rel3: 'KeyV', c1: 'Digit1', c2: 'Digit2', c3: 'Digit3', obj: 'KeyG', objS: 'KeyT' } } });
function sanear(base, x) { /* junta lo guardado con la forma esperada: un archivo dañado o ajeno no puede romper el juego */
  if (Array.isArray(base)) return Array.isArray(x) ? x.slice(0, 500) : base;
  if (base && typeof base === 'object') { const r = {}; const y = x && typeof x === 'object' ? x : {}; for (const k in base) r[k] = sanear(base[k], y[k]);
    if (!Object.keys(base).length) for (const k of Object.keys(y).slice(0, 500)) if (/^[\w-]{1,24}$/.test(k) && k !== '__proto__' && typeof y[k] !== 'object') r[k] = y[k]; return r; }
  if (typeof base === 'number') return Number.isFinite(x) ? x : base;
  return typeof x === typeof base ? x : base;
}
let P = PARTIDA_NUEVA();
/* lo que lleva puesto cada persona; si no ha elegido, usa lo que tenía la partida */
const luce = id => ({ ...P.lleva, heroe: id, sombrero: P.look[id + '_sombrero'] || P.lleva.sombrero, capa: P.look[id + '_capa'] || P.lleva.capa, traje: P.look[id + '_traje'] || 'r0' });
function limpiarPartida(x) { const p = sanear(PARTIDA_NUEVA(), x); p.piso = clamp(p.piso | 0, 1, 100); p.max = clamp(p.max | 0, 0, 100); p.oro = clamp(Math.floor(p.oro), 0, 1e9);
  for (const k in p.mej) p.mej[k] = clamp(p.mej[k] | 0, 0, 20); p.mazo = p.mazo.filter(c => CARTAS[c]).slice(0, 3); p.tengo = p.tengo.filter(c => COSMETICOS[c] || HEROES[c]); if (!HEROES[p.lleva.heroe]) p.lleva.heroe = 'explorador'; p.escuadra = [...new Set(p.escuadra.filter(c => HEROES[c]))].slice(0, 3); if (!p.escuadra.length) p.escuadra = [p.lleva.heroe]; p.lleva.heroe = p.escuadra[0]; for (const o of [p.escrito, p.xp, p.dec, p.ecos, p.arc.dia, p.lib.h]) for (const k in o) if (!Number.isFinite(o[k])) delete o[k]; { const l = p.lib; l.z = clamp(l.z | 0, 0, 55); l.fuego = clamp(l.fuego | 0, 0, 55); l.x = clamp(l.x, 0, 40); l.y = clamp(l.y, 0, 30); l.hora = clamp(l.hora, 0, 1); } p.des = [0, 1, 2, 3, 4].map(i => clamp(p.des[i] | 0, 0, 99)); p.plato.n = PLATOS.some(q => q.id === p.plato.k) ? clamp(p.plato.n | 0, 0, 5) : 0; limpiarAldea(p.aldea); limpiarObj(p); p.arsenal = [...new Set(p.arsenal.filter(a => typeof a === 'string' && (Object.hasOwn(ARMAS, a) || forjar(a))))].slice(0, 120); p.armas = [0, 1].map(i => p.arsenal.includes(p.armas[i]) ? p.armas[i] : '');
  for (const k in p.lleva) if (k !== 'heroe' && (!COSMETICOS[p.lleva[k]] || COSMETICOS[p.lleva[k]].tipo !== k)) p.lleva[k] = k === 'sombrero' ? 's0' : k === 'capa' ? 'c0' : k === 'tinta' ? 't0' : 'k0';
  for (const k in p.look) { const m = /^([a-z]+)_(sombrero|capa|traje)$/.exec(k), c = m && HEROES[m[1]] && COSMETICOS[p.look[k]]; if (!c || c.tipo !== m[2]) delete p.look[k]; }
  p.niveles = p.niveles.filter(n => n && typeof n.c === 'string').map(n => ({ n: String(n.n || '').slice(0, 40), c: n.c.slice(0, 6000), ok: !!n.ok })).slice(0, 60);
  p.inf.paginas = p.inf.paginas.filter(t => typeof t === 'string').map(t => t.slice(0, 900)).slice(0, 30);
  if (!['auto', 'alta', 'media', 'bajo'].includes(p.op.calidad)) p.op.calidad = 'auto'; if (!['auto', 'pixel', 'vector', '3d'].includes(p.op.estilo)) p.op.estilo = 'auto';
  for (const k in p.op.teclas) if (!/^\w{1,20}$/.test(p.op.teclas[k])) p.op.teclas[k] = PARTIDA_NUEVA().op.teclas[k];
  p.op.velocidad = clamp(p.op.velocidad, .5, 1); p.op.dano = clamp(p.op.dano, 0, 1); p.op.texto = clamp(p.op.texto, .85, 1.5); p.op.botones = clamp(p.op.botones, 1, 1.5); p.op.sube = clamp(p.op.sube, 0, 1); p.op.opac = clamp(p.op.opac, .35, 1); p.op.musica = clamp(p.op.musica, 0, 1); p.op.efectos = clamp(p.op.efectos, 0, 1); return p; }
function cargar() { try { const t = localStorage.getItem(CLAVE); if (t) P = limpiarPartida(JSON.parse(t)); } catch (e) { P = PARTIDA_NUEVA(); } }
function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(P)); } catch (e) {} }
