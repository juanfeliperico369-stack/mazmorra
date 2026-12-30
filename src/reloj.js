/* El reloj: los controles en pantalla. Un botón principal en la esquina y los demás en dos arcos alrededor, donde cae el pulgar.
   Cada función tiene su forma y su dibujo. Mantener oprimido explica; arrastrar el arma apunta; arrastrar el objeto lo cambia. */
const GLIFO = { /* trazos en una caja de 24: una lectura por figura */
  salto: 'M2 8h5M1 12h7M2 16h5M10 5l5.5 7-5.5 7M16.5 5l5.5 7-5.5 7',
  ataque: 'M5 19 18 6M18 6l1-3-3 1M7 14l3 3M4 20l2-2',
  brasa: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-5 1-9z', escarcha: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9 4l3 3 3-3M9 20l3-3 3 3',
  chispa: 'M14 2 6 13h5l-2 9 9-12h-6z', savia: 'M5 20C4 10 10 4 20 4c0 10-6 15-13 13M5 20c2-6 6-9 10-11' };
const glifo = (k, col = '#fff') => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', GLIFO[k]); p.setAttribute('stroke', col); s.append(p); return s; };
/* con qué se está jugando: los botones muestran la tecla o el botón del control que hace lo mismo */
const MANDO_ = { salto: 'A', ataque: 'X', cambiar: 'Y', usar: 'B', hab: 'LB', hab2: 'L3', def: 'LB+RB', c1: 'RB', c2: 'LT', c3: 'R3', obj: '⧉' };
const Reloj = { ent: '', el: [], info: null };
const nomTecla = k => { const c = P.op.teclas[k] || '', f = { Space: '␣', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ShiftLeft: '⇧', Enter: '↵', Tab: '⇥' }; return f[c] || c.replace(/^(Key|Digit|Numpad)/, '').slice(0, 5); };
function conQue(e) { if (Reloj.ent === e) return; Reloj.ent = e; document.body.dataset.ent = e; rotula(); }
function rotula() { for (const k of document.querySelectorAll('#hud kbd')) { k.textContent = Reloj.ent === 'man' ? MANDO_[k.dataset.k] || '' : nomTecla(k.dataset.k); k.hidden = !k.textContent; } }
function explica(e, k) { if (Reloj.info) { Reloj.info.remove(); Reloj.info = null; } if (!e) return; const [t, ...d] = k(); Reloj.info = h('div', { class: 'info', role: 'status' }, h('b', {}, t), d.filter(Boolean).map(x => h('p', {}, x))); $('hud').append(Reloj.info); }
/* un botón: hace(al tocar) y, si tiene «arrastra», actúa al soltar para no confundir tocar con arrastrar */
function pieza_(o) { const b = h('button', { class: 'red ' + (o.c || ''), type: 'button', 'aria-label': o.n }, h('s'), h('u'), h('span', { class: 'ico' }, o.ico), h('kbd', { 'data-k': o.k || '' }), o.pie || null); let q = null;
  const fin = e => { if (!q || e.pointerId !== q.id) return; clearTimeout(q.t); explica(null); b.classList.remove('hun'); const r = q; q = null; if (o.suelta) o.suelta(); if (o.arrastra && !r.lejos && !r.leyo && e.type === 'pointerup') o.hace(); };
  b.addEventListener('pointerdown', e => { e.preventDefault(); if (q) return; b.setPointerCapture(e.pointerId); b.classList.add('hun'); q = { id: e.pointerId, x: e.clientX, y: e.clientY, t: setTimeout(() => { if (q && !q.lejos) { q.leyo = true; explica(b, o.dice); } }, 420) }; if (!o.arrastra) o.hace(); });
  b.addEventListener('pointermove', e => { if (!q || e.pointerId !== q.id || !o.arrastra) return; const x = e.clientX - q.x, y = e.clientY - q.y; if (!q.lejos && Math.hypot(x, y) < 16) return; if (!q.lejos) { clearTimeout(q.t); explica(null); } o.arrastra(x, y, !q.lejos); q.lejos = true; });
  b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin); return b; }
/* reparte en el arco, de la izquierda (180°) hacia arriba (90°) */
function reparte(l, R, paso, s) { const n = l.length, an = Math.min(90, paso * (n - 1)); l.forEach((e, i) => { const a = (n === 1 ? 135 : 135 + an / 2 - an * i / (n - 1)) * Math.PI / 180; e.style.cssText += `;--x:${(-Math.cos(a) * R).toFixed(1)};--y:${(Math.sin(a) * R).toFixed(1)};--s:${s}`; }); }
function armaReloj(J, cs) { const auto = P.op.auto, m = J.escu ? HEROES[J.heroe].es : HEROES[J.heroe].es, col = ESENCIAS[m].col, he = () => partes('he_' + J.heroe), F = {};
  F.sa = pieza_({ k: 'salto', n: T('kSalto'), ico: glifo('salto'), hace: () => { C.salto = true; }, dice: () => [T('kSalto'), T('c7Salto')] });
  F.at = auto ? null : pieza_({ k: 'ataque', n: T('kAtaque'), ico: glifo('ataque'), hace: () => { C.ataque = true; }, suelta: () => { C.ataque = false; }, dice: () => [T('kAtaque'), T('c7Arma')] });
  F.ha = pieza_({ k: 'hab', c: 'hab', n: T('kHab'), ico: cara_(J.heroe), hace: () => { C.hab = true; }, dice: () => he() });
  if (J.escu) { F.h2 = pieza_({ k: 'hab2', c: 'rombo', n: T('kHab2'), ico: glifo(m, col), hace: () => { C.hab2 = true; }, dice: () => partes('h2_' + J.heroe) }); F.hd = pieza_({ k: 'def', c: 'estr', n: T('kDef'), ico: glifo(m, '#fff3c8'), hace: () => { C.def = true; }, dice: () => partes('hu_' + J.heroe) }); }
  F.ar = pieza_({ k: 'cambiar', c: 'arma', n: T('kCambiar'), ico: '', hace: () => { C.cambia = true; }, arrastra: (x, y) => { C.apunta = Math.atan2(y, x); }, suelta: () => { C.apunta = null; }, dice: () => [nomArma(J.p.armas[J.p.ai]), T('kCambiar'), T('c7Arma')] });
  F.mo = conMorral(J) ? pieza_({ k: 'obj', c: 'frasco falta', n: T('morral'), ico: '', pie: h('small'), hace: () => { C.obj = true; }, arrastra: (x, y, uno) => { if (uno) pasaMorral(); }, dice: () => [nomObj(enMano()), T('c7Obj')] }) : null;
  J.mazo.forEach((id, i) => { const s = h('small'); cs.push({ id, s, e: pieza_({ k: 'c' + (i + 1), c: 'carta_', n: partes('ca_' + id)[0], ico: dib('ca_' + id, 50), pie: s, hace: () => { C.carta = id; }, dice: () => partes('ca_' + id) }) }); });
  const pr = F.at || F.sa; pr.classList.add('prin'); pr.style.cssText = '--x:0;--y:0;--s:80'; if (F.at) F.sa.classList.add('sec'); reparte([F.h2, F.ha, F.hd].filter(Boolean), 86, 45, 58); reparte([F.ar, F.mo, ...cs.map(c => c.e), F.at && F.sa].filter(Boolean), 150, 22, 47);
  F.us = h('button', { class: 'usa falta', type: 'button', onpointerdown: e => { e.preventDefault(); C.usa = true; } }, h('kbd', { 'data-k': 'usar' }), h('span')); F.pun = h('i', { class: 'mirilla', hidden: true }); F.pal = h('div', { class: 'pal quieta', 'aria-hidden': 'true' }, h('em'), h('i')); F.e = h('div', { class: 'acc' }, h('s', { class: 'aro' }), F.hd, F.h2, F.ha, F.ar, F.mo, cs.map(c => c.e), F.sa, F.at); return F; }
/* lo que se puede usar se dice con su nombre y sale encima de la cosa, no en una esquina */
const nomCerca = o => o.c === 'V' ? '● ' + o.oro : T({ fuego: 'fuego', frente: 'guTit', aldea: 'aldea', tablon: 'tablon' }[o.hace] || 'kUsar');
function pasoReloj(J, pon) { const p = J.p, o = J.cerca, e = $('cv'), kx = e.clientWidth / e.width, ky = e.clientHeight / e.height; pon('us', o ? nomCerca(o) : '', x => { H.us.classList.toggle('falta', !x); if (x) { H.us.lastChild.textContent = x; H.usw = H.us.offsetWidth; } });
  if (o && V.sx) { const x = clamp(V.sx(o.x) * kx - H.usw / 2, 8, innerWidth - H.usw - 8), y = clamp(V.sy(o.y) * ky - V.ts * ky * 1.9 - 46, 120, innerHeight - 120); H.us.style.transform = `translate(${x | 0}px,${y | 0}px)`; }
  const a = C.apunta; H.pun.hidden = a == null; if (a != null && V.sx) { H.pun.style.transform = `translate(${V.sx(p.x) * kx + Math.cos(a) * 96}px,${V.sy(p.y - .4) * ky + Math.sin(a) * 96}px)`; }
  if (--H.br < 0) { H.br = 8; const g = meta(J); H.pal.classList.toggle('ve', !!g); if (g) H.pal.firstChild.style.transform = `rotate(${Math.atan2(g.y - p.y, g.x - p.x)}rad)`; } }
const espera_ = (b, t, m) => { b.style.setProperty('--p', clamp(t / m, 0, 1)); const s = t > .95 ? Math.ceil(t) + '' : ''; if (b.dataset.t !== s) b.dataset.t = s; };
