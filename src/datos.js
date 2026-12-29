/* Datos del juego. Los costos y niveles de las cartas son los de las cartas dibujadas a mano por el autor. */
const MUNDOS = [ /* papel: suelo · muro · lado: sombra · tinta: letra · marc: acento · en: criaturas · tr: trampas · esc: escala de la música */
  { id: 'hojas', papel: '#4c5269', tinta: '#dfe6f7', muro: '#6a7190', lado: '#2a2d3f', marc: '#7fa8e0', en: '1112', tr: '!^c', esc: [0, 2, 3, 7, 8] },
  { id: 'crayola', papel: '#43333a', tinta: '#ffd9c0', muro: '#8a4a34', lado: '#2c1c20', marc: '#ff7a3a', en: '11324', tr: '^^t!', esc: [0, 1, 5, 7, 8] },
  { id: 'carton', papel: '#1f1c28', tinta: '#ffd6dc', muro: '#443c52', lado: '#0e0c14', marc: '#ff3a55', en: '11345', tr: '^st!', esc: [0, 1, 3, 7, 10] },
  { id: 'selva', papel: '#424f38', tinta: '#e6f7d2', muro: '#5a6b4c', lado: '#232c20', marc: '#8ccf4a', en: '224411', tr: '~~^m', esc: [0, 3, 5, 7, 10] },
  { id: 'ciudad', papel: '#2e3350', tinta: '#d2e8ff', muro: '#414a72', lado: '#171a2e', marc: '#36d6ff', en: '77301', tr: 't^m', esc: [0, 3, 5, 6, 10] },
  { id: 'cielo', papel: '#8496b4', tinta: '#ffffff', muro: '#b4c0d8', lado: '#46536e', marc: '#f0c860', en: '88316', tr: 'iiO^', esc: [0, 2, 4, 7, 9] },
  { id: 'biblioteca', papel: '#664836', tinta: '#ffe9c4', muro: '#70492f', lado: '#2c1c16', marc: '#d9a441', en: '633071', tr: 'fft!', esc: [0, 2, 3, 7, 8] },
  { id: 'fiebre', papel: '#54706e', tinta: '#e8fff8', muro: '#93b0aa', lado: '#2c3e3e', marc: '#e0506a', en: '99932', tr: '~t^!', esc: [0, 1, 3, 6, 8] },
  { id: 'borrador', papel: '#77717f', tinta: '#fff2fa', muro: '#908998', lado: '#3a3542', marc: '#d880b0', en: '666170', tr: 'fOf^', esc: [0, 2, 3, 6, 10] },
  { id: 'paraiso', papel: '#a68249', tinta: '#fffbe6', muro: '#cfa656', lado: '#5a431f', marc: '#ffd76a', en: '3456789', tr: '^tfims~', esc: [0, 4, 7, 9, 11] }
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
/* Armas. d daño · cd segundos entre golpes · v velocidad · e energía · n balas por tiro · ab abanico · r rareza (0 a 4)
   perfora, rebota, expl (radio), sigue, quema, hiela, veneno, cadena, linea (tiro instantáneo), filo [largo, arco] y refleja */
const ARMAS = {
  pistola: { r: 0, d: 9, cd: .29, v: 13, e: 0, col: '#ffd27a' }, hoja: { r: 0, d: 17, cd: .36, e: 0, filo: [1.55, 1.2], refleja: 1, col: '#dfe8f7' }, baculo: { r: 0, d: 13, cd: .46, v: 9, e: 0, sigue: 3, tam: .2, col: '#c98aff' }, shuriken: { r: 0, d: 6, cd: .34, v: 13, e: 0, n: 2, ab: .16, perfora: 1, fo: 'giro', col: '#dfe8f7' },
  clavos: { r: 0, d: 6, cd: .18, v: 14, e: 0, disp: .1, fo: 'flecha', col: '#ffb05a' }, jeringa: { r: 0, d: 8, cd: .36, v: 12, e: 0, veneno: 3, fo: 'flecha', col: '#7dff9a' },
  revolver: { r: 1, d: 22, cd: .4, v: 16, e: 1, fuerte: .2, col: '#ffe0a0' }, subfusil: { r: 1, d: 8, cd: .1, v: 14, e: .5, disp: .17, col: '#ffd27a' }, escopeta: { r: 1, d: 9, cd: .72, v: 13, e: 2, n: 7, ab: .62, t: .5, empuja: 2, col: '#ffb05a' }, arco: { r: 1, d: 30, cd: .62, v: 17, e: 1, perfora: 3, fo: 'flecha', col: '#e8f0ff' },
  martillo: { r: 1, d: 48, cd: .85, e: 0, filo: [1.7, 1.5], empuja: 4, onda: 1.6, col: '#ffd27a' }, fuego: { r: 2, d: 20, cd: .5, v: 10, e: 2, expl: 1.2, quema: 3, tam: .22, fo: 'orbe', col: '#ff8a2a' }, hielo: { r: 2, d: 15, cd: .36, v: 11, e: 1.5, hiela: 2, perfora: 1, fo: 'orbe', tam: .2, col: '#8fe8ff' }, tesla: { r: 2, d: 17, cd: .32, v: 15, e: 1.5, cadena: 3, col: '#8fdcff' },
  llamas: { r: 2, d: 6, cd: .06, v: 9, e: .5, disp: .26, t: .45, perfora: 9, quema: 2, tam: .24, fo: 'llama', col: '#ff7a2a' }, laser: { r: 3, d: 19, cd: .2, e: 1, linea: 11, col: '#ff4a5e' }, cohete: { r: 3, d: 62, cd: .95, v: 9.5, e: 5, expl: 2.1, tam: .24, fo: 'cohete', col: '#ff6a3a' }, katana: { r: 3, d: 36, cd: .25, e: 0, filo: [1.95, 1.45], refleja: 1, fuerte: .15, col: '#ff5a74' },
  riel: { r: 4, d: 125, cd: .85, e: 6, linea: 16, ancho: .5, col: '#5cf0ff' }, vacio: { r: 4, d: 88, cd: 1.25, v: 4.2, e: 8, expl: 2.6, atrae: 3.6, perfora: 99, t: 1.5, tam: .42, fo: 'vacio', col: '#a45aff' }
};
const RAREZA = ['#c8ccd8', '#6fd07a', '#5aa8ff', '#c07aff', '#ffae3a'];
/* Héroes: vida y escudo de partida, arma propia y una habilidad con su espera en segundos */
const HEROES = { explorador: { vida: 0, esc: 30, v: 1, arma: 'pistola', cd: 13, k: 'piso', n: 0 }, guardiana: { vida: 25, esc: 60, v: .92, arma: 'hoja', cd: 16, k: 'piso', n: 10 }, bruja: { vida: -15, esc: 25, v: 1, arma: 'baculo', cd: 12, k: 'piso', n: 20 }, sombra: { vida: -10, esc: 20, v: 1.14, arma: 'shuriken', cd: 10, k: 'jefes', n: 4 }, ingeniera: { vida: 0, esc: 35, v: 1, arma: 'clavos', cd: 15, k: 'oro', n: 900 }, medico: { vida: 15, esc: 25, v: .98, arma: 'jeringa', cd: 18, k: 'bajas', n: 400 } };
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
