/* Textos: cada idioma es una lista en el mismo orden que estas claves. pruebas/rapida.mjs avisa si falta una. */
const TX = {}, IDIOMAS = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', it: 'Italiano', ru: 'Русский', ja: '日本語', zh: '中文', hi: 'हिन्दी' };
const CLAVES = {
  ui: 'subir tablero sinfinal cuaderno campamento ajustes tira relato volver seguir pausa repetir salir piso nivel costo comprar usar puesto falta arriba todavia todavia2 e1 e2 e3 oro mejoras cartas adornos mvida mfilo mbalas mtinta mazo sePiso seOro seJefes seBajas seCartas seCaidas seHecho seInf sombrero capa tinta amigo infTxt empezar diaria diariaTxt mejor paginas cerrarPag nuevo pegar probar compartir borrar editar primero copiado malcod faltaSX nombre jugar mover deshacer g1 g2 g3 g4 material heroes armas vida energia escudo'.split(' '),
  op: 'idioma musica efectos vibra auto solo tocar zurdo botones texto temblor quieto contraste legible velocidad dano teclas calidad guardarA abrirA borrarT seguro abrirTodo abrirTodoTxt pagoTodo donar kArriba kAbajo kIzq kDer kAtaque kSalto kCarta pulsa t1 t2 t3 t4 descanso masJuegos tiraTxt juntaste elige saltar guardado final foto fotoTxt fotoLey fotoSen fotoOk fotoNo abrigo graficos grAuto grAlta grMedia grBajo kCambiar kUsar kHab t5 t6 armasTxt'.split(' '),
  ca: 'portal metralla hackers aviones leona disfraz espada yeti corrupto dragon bomba zeus bigbang punto'.split(' ').map(k => 'ca_' + k),
  rel: 'corazon punta zapatos tintero iman grapa pan hoja'.split(' ').map(k => 'rel_' + k),
  ad: Object.keys(COSMETICOS).map(k => 'ad_' + k),
  mu: [...Array(10)].flatMap((_, i) => 'nabcdjf12'.split('').map(c => `m${i}${c}`)),
  ar: Object.keys(ARMAS).map(k => 'ar_' + k),
  he: Object.keys(HEROES).map(k => 'he_' + k),
  h2: Object.keys(HEROES).map(k => 'h2_' + k), hu: Object.keys(HEROES).map(k => 'hu_' + k),
  fin: ['fin1', 'fin2', 'fin3', 'fin4', 'fin5', 'finT', 'finM', 'finN'],
  de: [...Array(5)].flatMap((_, i) => [`d${i}v`, `d${i}c`]),
  no: 'elena caracol firma prudencia rufino ismael carmen dumar sofia evelio tomasa'.split(' ').map(k => 'no_' + k),
  ve: ['lib1', 'lib2', ...[...Array(5)].flatMap((_, i) => [`ve${i}a`, `ve${i}b`, `ve${i}c`]), 'lfin', 'lfin2'],
  ec: [...Array(9)].map((_, i) => 'eco' + i),
  nu: 'puerta grieta valle arcTxt escuadra escuadraTxt verdad callar unido record jefesSeg jefesTxt roces combo pueblo mapaMundo viajar fuego descansar esperar contrato contratoTxt cobrar ecos t7 t8 t9 t10 estilo esAuto esPixel esVector es3d kHab2 kDef kRel entrar sigPuerta puertaCerr vuelveColor'.split(' '),
  pz: [...Array(39)].map((_, i) => 'pz' + i),
  eu: 'opciones pintar lleno_ contorno rellenar rehacer ancho alto giroT giro0 giro1 giro2 giro3 giro4 formaT forma0 espejo duplicar guardarMio azar lleno traje deTodos sube opac girarI girarD acercar alejar'.split(' '),
  sa: ['luz', 'luzDa', 'prueba0', 'prueba1', 'prueba2', ...[...Array(10)].map((_, i) => 'santo' + i)],
  z6: [...CUERPOS.map(q => 'fc_' + q.id), ...MOTORES.map(q => 'fm_' + q.id), ...ALMAS.map(q => 'fa_' + q.id), ...REMATES.map(q => 'fr_' + q.id), ...'fragua fuCuerpo fuMotor fuAlma fuRemate fuTemple fuHacer fuYa fuFalta fuPide fuLleno fuPor fuPar fuTienes'.split(' '), ...MATES.map(k => 'mt_' + k), ...Object.keys(EDIF).map(k => 'ed_' + k), ...OFICIOS.map(k => 'of_' + k)],
  a6: 'aldea alFunda alEnciende alIni1 alIni2 alIni3 alDia al_gente al_casas al_fuerte alAlba alGente alCada alDon alHerido alPide alVen alQueda alNoche alHoy alDef alAme alDefTxt alSolar alPon alSube alQuita alOficio alLlega alVa alHambre alSi alNo alAsalto alH al0 al1 al2 al3 al4 t12 t13'.split(' '),
  o6: [...MOLDES.map(q => 'fo_' + q.id), ...'banco bancoTxt obHacer obTope obQuita obForma obIng ob0 ob1 ob2 ob3 ob4 ob5 ob6 ob7 ob8 obFuria obDomo obVelo obQuema obHiela obVeneno obChispa obPasmo obAncho obDura morral morralTxt kObj kObjS'.split(' ')],
  g6: 'guTit guTxt guVa guPaz guGana guPierde guPausa guOla guCaldera gu0 gu1 gu2 gu3 gu4 gu5 gf0 gf1 gf2 gf3 gf4'.split(' '),
  c7: 'c7Salto c7Arma c7Obj c7Manten c7Brujula'.split(' '),
  b6: 'roTit roTxt roVa roGolpe roCubre roOtra roFuerte roAbre roGana roCae roTrajo roNo tiraBotin tiraVentana rm0 rm1 rm2 rm3 rm4 rm5'.split(' '),
  cv: ['m10n', 'm11n', 'santo10', 'santo11', 'ccTit', 'ccUna', 'ccTodas', 'ge0a', 'ge0b', 'ge0c', 'ge1a', 'ge1b', 'ge1c', ...[...Array(7)].map((_, i) => 'cf' + i), ...[...Array(11)].map((_, i) => 'cc' + i), 'ge0m'],
  es: 'esencia reacciones esTxt t11 brasa escarcha chispa savia re3 re5 re9 re6 re10 re12 cocinar cocinaTxt platoDura in0 in1 in2 in3 in4 pl_caldo pl_guiso pl_pan pl_infusion pl_sopa'.split(' '),
  te: ['estela', 'estelaTxt', 'estV', 'estF', 'estB', 'estT', ...[...Array(10)].flatMap((_, i) => ['tv' + i, 'tf' + i])],
  jf: ['jfPista', 'cansado', ...[...Array(10)].map((_, i) => 'gran' + i)],
  inf: [...Array(5)].flatMap((_, i) => [`s${i}q`, `s${i}a`, `s${i}b`]).concat(['llego'])
};
const DIC = {}; function idioma(l) { if (!TX[l]) l = 'es'; const r = {}; for (const q of ['es', l]) for (const g in CLAVES) { const v = TX[q][g].split('|'); CLAVES[g].forEach((k, i) => { if (v[i] !== undefined) r[k] = v[i].trim(); }); } Object.assign(DIC, r); if (typeof document !== 'undefined') document.documentElement.lang = l; }
const T = (k, n) => (DIC[k] || k).replace('{n}', n);
