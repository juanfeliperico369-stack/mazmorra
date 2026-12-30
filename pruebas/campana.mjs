// Una partida entera de principio a fin, como se juega de verdad: escuadra, niveles, oro, mejoras y armas que se van ganando.
// node pruebas/campana.mjs [semilla] [torpe]  →  por cada mundo: caídas, segundos por piso, vida perdida y nivel
import fs from 'node:fs'; const D = new URL('../src/', import.meta.url), f = ['base', 'datos', 'forja', 'aldea', 'crear', 'niveles', 'juego', 'accion', 'guerra', 'mundo'].map(n => fs.readFileSync(new URL(n + '.js', D), 'utf8')).join('\n');
const A = new Function(f + ';return {nivelCampana,nuevoJuego,paso,caminante,jugarCarta,CARTAS,ARMAS,HEROES,costoMejora,nivelXp,azar}')(), sem = +process.argv[2] || 1, torpe = +(process.argv[3] ?? .35), R = A.azar(sem * 977 + 3);
const P = { oro: 0, mej: { vida: 0, filo: 0, balas: 0, tinta: 0 }, xp: {}, armas: [] }, S = [], X = [];
for (let n = 1; n <= 100; n++) { let caidas = 0, s;
  for (;;) { const escuadra = Object.keys(A.HEROES).filter(id => n > A.HEROES[id].n).slice(0, 3), mazo = Object.keys(A.CARTAS).filter(c => A.CARTAS[c].piso <= n && !['portal', 'disfraz'].includes(c)).slice(-3), arc = n % 10 === 5;
    const J = A.nuevoJuego(A.nivelCampana(n), { modo: arc ? 'arc' : '', mej: P.mej, mazo, heroe: 'explorador', armas: P.armas.length ? P.armas : ['pistola'], ...(arc ? {} : { escuadra, xp: P.xp }) }), B = {}; for (let i = 0; i < sem * 5 + caidas * 3; i++) J.R();
    let c = { mx: 0, my: 0 }, per = 0; while (!J.fin && J.T < 300) { /* quien juega no reacciona en cada cuadro: a veces repite lo que venía haciendo */ if (per > 0) { per--; c = { ...c, salto: false, carta: null }; } else { c = A.caminante(J, B); if (R() < torpe * .12) per = 6 + R() * 14 | 0; if (c.carta) A.jugarCarta(J, c.carta); }
      if (J.escu) { const v = J.en.some(e => !e.amigo && !e.muerto && Math.hypot(e.x - J.p.x, e.y - J.p.y) < 6); c.hab2 = v; c.def = v; c.rel = J.p.vida < J.p.vmax * .35 ? J.escu.findIndex((m, i) => i !== J.act && m.vida > m.vmax * .5) : -1; } A.paso(J, c); J.fx.length = 0; }
    const gana = J.fin === 'gana', tot = J.escu ? J.escu.reduce((a, m) => a + m.vmax, 0) : J.p.vmax; for (const k in J.xp) P.xp[k] = (P.xp[k] | 0) + J.xp[k]; P.oro += gana ? J.oro + 10 + n : J.oro >> 1; if (gana) { P.armas = J.escu ? (J.escu[0].armas || J.p.armas).slice() : P.armas; }
    for (;;) { const k = Object.keys(P.mej).filter(q => P.mej[q] < 20).sort((a, b) => P.mej[a] - P.mej[b])[0]; if (!k || P.oro < A.costoMejora(P.mej[k])) break; P.oro -= A.costoMejora(P.mej[k]); P.mej[k]++; }
    if (gana || caidas > 7) { s = { n, caidas, t: J.T, d: J.dano / tot, niv: A.nivelXp(P.xp.explorador | 0).l, m: P.mej.vida, x: J.fin || 'tiempo' }; break; } (s_ => { X.push(s_); })(n + (J.fin || 'tiempo') + (J.T | 0) + (J.giro ? ':' + J.giro : '')); caidas++; }
  S.push(s); }
const med = (l, k) => l.reduce((a, q) => a + q[k], 0) / l.length; console.log(`semilla ${sem} · torpeza ${torpe}`);
for (let w = 0; w < 10; w++) { const l = S.slice(w * 10, w * 10 + 10); console.log(`mundo ${w + 1}  caídas ${med(l, 'caidas') * 10 | 0}  ${med(l, 't') | 0} s  pierde ${med(l, 'd') * 100 | 0} %  jefe ${l[9].t | 0} s/${l[9].d * 100 | 0} %/${l[9].caidas}  grieta ${l[4].d * 100 | 0} %/${l[4].caidas}  nivel ${l[9].niv}  mejoras ${l[9].m}  ${l.filter(q => q.x !== 'gana').map(q => q.n + q.x)}`); }
console.log('cayó en', X.join(' ') || 'nada');
process.exit(S.some(q => q.x !== 'gana') ? 1 : 0);
