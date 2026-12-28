/* Datos del juego. Los costos y niveles de las cartas son los de las cartas dibujadas a mano por el autor. */
const MUNDOS = [
  { id: 'hojas', papel: '#f4f1ea', lin: '#d3d8ec', tinta: '#2536a8', muro: '#ffffff', lado: '#aab5ea', marc: '#2f49d1', cuad: 'doblez', en: '1112', tr: '!^c', esc: [0, 2, 4, 7, 9] },
  { id: 'crayola', papel: '#efd2a8', lin: '#e3bd8b', tinta: '#5a1d10', muro: '#f6a765', lado: '#a53a16', marc: '#e2411b', cuad: 'grano', en: '11324', tr: '^^t!', esc: [0, 3, 5, 7, 10] },
  { id: 'carton', papel: '#1b1b20', lin: '#8a2a38', tinta: '#efe9dd', muro: '#34343d', lado: '#0b0b0d', marc: '#7a3cc4', cuad: 'cuadros', en: '11345', tr: '^st!', esc: [0, 2, 5, 7, 9] },
  { id: 'selva', papel: '#e4eed2', lin: '#cadfb4', tinta: '#0e5a50', muro: '#c5e2a8', lado: '#4f8c66', marc: '#14907e', cuad: 'grano', en: '224411', tr: '~~^m', esc: [0, 2, 4, 7, 9] },
  { id: 'ciudad', papel: '#262d5a', lin: '#343e7c', tinta: '#c9d2ff', muro: '#424d99', lado: '#12173a', marc: '#f2c230', cuad: 'cuadros', en: '77301', tr: 't^m', esc: [0, 3, 5, 7, 10] },
  { id: 'cielo', papel: '#d3eaf6', lin: '#bcdcee', tinta: '#22628f', muro: '#ffffff', lado: '#8fc0dc', marc: '#6cbfe8', cuad: 'nubes', en: '88316', tr: 'iiO^', esc: [0, 2, 4, 7, 9] },
  { id: 'biblioteca', papel: '#fbeeb0', lin: '#9fc3de', tinta: '#3b3b40', muro: '#e4e3dc', lado: '#7a7a80', marc: '#8a8a8f', cuad: 'renglones', en: '633071', tr: 'fft!', esc: [0, 3, 5, 8, 10] },
  { id: 'fiebre', papel: '#edf7f1', lin: '#b5dcc8', tinta: '#1a6452', muro: '#ffffff', lado: '#9cc6b6', marc: '#d9364f', cuad: 'cuadros', en: '99932', tr: '~t^!', esc: [0, 2, 3, 7, 8] },
  { id: 'borrador', papel: '#ece8e3', lin: '#e0dad3', tinta: '#8d857c', muro: '#fbfaf8', lado: '#cbc3ba', marc: '#e88fa6', cuad: 'manchas', en: '666170', tr: 'fOf^', esc: [0, 2, 5, 7, 10] },
  { id: 'paraiso', papel: '#fff1cb', lin: '#fbe2a0', tinta: '#a85f14', muro: '#ffdf85', lado: '#dda03c', marc: '#f0a500', cuad: 'acuarela', en: '3456789', tr: '^tfims~', esc: [0, 4, 7, 9, 12] }
];
const ENEMIGOS = {
  1: { id: 'garabato', hp: 18, v: 2.3, d: 8, r: .33, ia: 'sigue' }, 2: { id: 'babosa', hp: 46, v: 1.15, d: 12, r: .45, ia: 'sigue' },
  3: { id: 'tirador', hp: 17, v: 1.7, d: 8, r: .34, ia: 'tira' }, 4: { id: 'toro', hp: 52, v: 1.5, d: 18, r: .48, ia: 'embiste' },
  5: { id: 'pato', hp: 60, v: 1.4, d: 8, r: .5, ia: 'pato' }, 6: { id: 'fantasma', hp: 24, v: 1.45, d: 10, r: .38, ia: 'flota' },
  7: { id: 'ninja', hp: 28, v: 2.5, d: 14, r: .34, ia: 'ninja' }, 8: { id: 'ovni', hp: 30, v: 2.1, d: 9, r: .42, ia: 'orbita' },
  9: { id: 'celula', hp: 34, v: 1.7, d: 8, r: .42, ia: 'sigue', parte: 2 }, 0: { id: 'centinela', hp: 130, v: 1.3, d: 26, r: .42, ia: 'ronda' }
};
const JEFES = [ /* nivel: el de las cartas del tablero dibujado por el autor */
  { id: 'casa', nivel: 150, v: 0, r: 1.15, at: ['abanico', 'invoca', 'lluvia'], inv: '1' }, { id: 'fuego', nivel: 400, v: 1.5, r: 1, at: ['lluvia', 'anillo', 'embiste'], inv: '1' },
  { id: 'cabezas', nivel: 420, v: 1.4, r: 1.1, at: ['abanico', 'espiral', 'embiste'], inv: '5' }, { id: 'trex', nivel: 450, v: 1.9, r: 1.15, at: ['embiste', 'embiste', 'lluvia', 'abanico'], inv: '4' },
  { id: 'destructor', nivel: 500, v: 2.4, r: .7, at: ['salto', 'abanico', 'salto', 'invoca'], inv: '7' }, { id: 'nave', nivel: 500, v: 2, r: 1.1, at: ['rayo', 'anillo', 'invoca'], inv: '8' },
  { id: 'cerebro', nivel: 550, v: .8, r: 1.1, at: ['espiral', 'invoca', 'rayo', 'lluvia'], inv: '6' }, { id: 'virus', nivel: 950, v: 1.3, r: 1.1, at: ['anillo', 'invoca', 'espiral'], inv: '9' },
  { id: 'cosa', nivel: 900, v: 1.7, r: 1.1, at: ['embiste', 'rayo', 'lluvia', 'salto'], inv: '6' }, { id: 'nada', nivel: 600, v: .7, r: 1.4, at: ['espiral', 'lluvia', 'rayo', 'anillo', 'invoca'], inv: '6', velo: true }
];
const CARTAS = { /* costo en tinta · nivel = fuerza · piso en que aparece */
  portal: { costo: 0, oro: 4, nivel: 10, piso: 1, col: '#14907e' }, metralla: { costo: 100, nivel: 30, piso: 3, col: '#8a8a8f' }, hackers: { costo: 100, nivel: 40, piso: 6, col: '#1f8a3b' },
  aviones: { costo: 100, nivel: 50, piso: 9, col: '#e8c400' }, leona: { costo: 120, nivel: 60, piso: 13, col: '#f0422a' }, disfraz: { costo: 80, nivel: 20, piso: 17, col: '#2536a8' },
  espada: { costo: 200, nivel: 90, piso: 22, col: '#1f8a3b' }, yeti: { costo: 250, nivel: 110, piso: 28, col: '#2f8fe0' }, corrupto: { costo: 300, nivel: 80, piso: 35, col: '#c8202f' },
  dragon: { costo: 300, nivel: 100, piso: 42, col: '#14907e' }, bomba: { costo: 350, nivel: 170, piso: 50, col: '#e2411b' }, zeus: { costo: 500, nivel: 180, piso: 60, col: '#2f8fe0' },
  bigbang: { costo: 600, nivel: 200, piso: 72, col: '#7a3cc4' }, punto: { costo: 700, nivel: 260, piso: 85, col: '#c8202f' }
};
const RELIQUIAS = ['corazon', 'punta', 'zapatos', 'tintero', 'iman', 'grapa', 'pan', 'hoja'];
const MEJORAS = { vida: '#c8202f', filo: '#2536a8', balas: '#8a8a8f', tinta: '#7a3cc4' };
const costoMejora = n => 25 + n * 14;
/* Cada adorno se gana jugando (piso, hazaña u oro). Comprarlo solo ahorra camino. */
const COSMETICOS = {};
for (const [tipo, l] of Object.entries({
  sombrero: ['s0', 's_gorro|piso:2', 's_explorador|piso:5', 's_cubeta|oro:80', 's_corona|jefes:1', 's_llama|piso:20', 's_ficha|piso:30', 's_hojas|piso:40', 's_ninja|piso:50', 's_antena|piso:60', 's_birrete|piso:70', 's_enfermera|piso:80', 's_aureola|piso:100', 's_pato|oro:400', 's_barco|hecho:1', 's_melena|bajas:500'],
  capa: ['c0', 'c_roja|oro:40', 'c_teal|oro:60', 'c_amarilla|oro:60', 'c_tablero|piso:25', 'c_noche|piso:45', 'c_nube|piso:55', 'c_alas|piso:95', 'c_bigbang|cartas:200', 'c_cobija|caidas:10'],
  tinta: ['t0', 't_roja|oro:50', 't_verde|oro:50', 't_morada|oro:90', 't_dorada|piso:90', 't_arcoiris|bajas:1000', 't_lapiz|piso:9'],
  amigo: ['k0', 'k_pato|piso:8', 'k_avion|oro:250', 'k_foca|piso:35', 'k_ovni|piso:58', 'k_dragon|jefes:6', 'k_lapiz|hecho:3', 'k_sol|inf:20']
})) for (const s of l) { const [id, c] = s.split('|'), [k, n] = (c || 'piso:0').split(':'); COSMETICOS[id] = { tipo, k, n: +n }; }
const MIS_JUEGOS = [['Nexus Caos', 'unonexus'], ['Like Book', 'Libros'], ['Like Music', 'Like-Music'], ['EnCicla', 'BicicletasUno'], ['Run Scooter', 'RunRunZero']];
