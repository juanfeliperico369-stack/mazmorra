/* Textos: cada idioma es una lista en el mismo orden que estas claves. pruebas/rapida.mjs avisa si falta una. */
const TX = {}, IDIOMAS = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', it: 'Italiano', ru: 'Русский', ja: '日本語', zh: '中文', hi: 'हिन्दी' };
const CLAVES = {
  ui: 'subir tablero sinfinal cuaderno campamento ajustes tira relato volver seguir pausa repetir salir piso nivel costo comprar usar puesto falta arriba todavia todavia2 e1 e2 e3 oro mejoras cartas adornos mvida mfilo mbalas mtinta mazo sePiso seOro seJefes seBajas seCartas seCaidas seHecho seInf sombrero capa tinta amigo infTxt empezar diaria diariaTxt mejor paginas cerrarPag nuevo pegar probar compartir borrar editar primero copiado malcod faltaSX nombre jugar mover deshacer g1 g2 g3 g4 material heroes armas vida energia escudo'.split(' '),
  op: 'idioma musica efectos vibra auto solo tocar zurdo botones texto temblor quieto contraste legible velocidad dano teclas calidad guardarA abrirA borrarT seguro abrirTodo abrirTodoTxt pagoTodo donar kArriba kAbajo kIzq kDer kAtaque kSalto kCarta pulsa t1 t2 t3 t4 descanso masJuegos tiraTxt juntaste elige saltar guardado final foto fotoTxt fotoLey fotoSen fotoOk fotoNo abrigo graficos grAuto grAlta grMedia grBajo kCambiar kUsar kHab t5 t6 armasTxt'.split(' '),
  ca: 'portal metralla hackers aviones leona disfraz espada yeti corrupto dragon bomba zeus bigbang punto'.split(' ').map(k => 'ca_' + k),
  rel: 'corazon punta zapatos tintero iman grapa pan hoja'.split(' ').map(k => 'rel_' + k),
  ad: Object.keys(COSMETICOS).map(k => 'ad_' + k),
  mu: [...Array(10)].flatMap((_, i) => 'nabjf12'.split('').map(c => `m${i}${c}`)),
  ar: Object.keys(ARMAS).map(k => 'ar_' + k),
  he: Object.keys(HEROES).map(k => 'he_' + k),
  fin: ['fin1', 'fin2', 'fin3', 'fin4', 'fin5'],
  inf: [...Array(6)].flatMap((_, i) => [`q${i}a`, `q${i}b`]).concat([...Array(5)].flatMap((_, i) => [`s${i}q`, `s${i}a`, `s${i}b`]), ['llego'])
};
const DIC = {}; function idioma(l) { if (!TX[l]) l = 'es'; const r = {}; for (const q of ['es', l]) for (const g in CLAVES) { const v = TX[q][g].split('|'); CLAVES[g].forEach((k, i) => { if (v[i] !== undefined) r[k] = v[i].trim(); }); } Object.assign(DIC, r); if (typeof document !== 'undefined') document.documentElement.lang = l; }
const T = (k, n) => (DIC[k] || k).replace('{n}', n);
