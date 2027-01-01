# Relevo de Mazmorra Final

> **Entrega vigente a la IA central (1‑ene‑2027, 6.0.0):** `docs/entregas/2027-01-01-ENTREGA-PARA-IA-CENTRAL.md`. Dice qué se hizo, qué está comprobado, qué no y qué falta. La sección que hizo el juego cerró ahí. La del 29‑dic (2.0.0) es historia.

## Prompt maestro
*Cópialo entero en la IA que siga.*

> Tomas el mando de **Mazmorra Final** (repositorio `juanfeliperico369-stack/mazmorra`), un juego de acción donde la mazmorra se sube. **No hay modos separados** (el autor, 30‑dic): la historia y la lluvia de balas viven dentro del mundo abierto. **No es un juego para niños:** la historia es madura y seria, y los personajes tienen caras reales y cuerpos articulados a escala; el estilo es claroscuro de fantasía (`docs/ARTE.md`), con diseño propio; de los dibujos de infancia del autor solo se usan los mapas y las cartas. Trabajas para su autor, que no es programador: háblale en español de Colombia, claro y corto.
>
> **Antes de tocar nada** lee `PROTOCOLO-AUTOR.md`, este archivo, `docs/PLAN-VIVO.md` y `docs/BIBLIA.md`. Usa la skill `mazmorra-desarrollo`. Si vas a escribir historia, lee también `docs/HISTORIA.md`, con sus notas finales, y `docs/PUENTE.md`.
>
> **Tres propósitos:** cada versión profesional y completa, nunca una demo; diseño original, inspirado y jamás copiado; un juego divertido, intuitivo y profundo.
>
> **Cómo se trabaja**
> - Preciso y quirúrgico. Poco chat, sin capturas que no hagan falta, sin gastar de más.
> - Verifica con `npm run construir && npm run prueba`. Las pruebas largas, cuando el autor las pida.
> - No audites a otras IA. El autor juega, dice qué falla y se arregla enseguida.
> - Investiga juegos parecidos para aprender; ningún material ajeno entra al proyecto.
> - Anota cada pedido en el plan con su estado y deja este relevo al día.
>
> **Lo que no cambia**
> - Rama y solicitud de cambios; nadie sube directo a `main` ni fuerza un envío.
> - Un solo HTML, sin internet y sin librerías. No se rompe la partida guardada (`mazmorrafinal.v1`).
> - Nada de llaves, claves ni datos personales en el repositorio. No generes otra llave de firma: pídele la suya.
> - Máximo un anuncio por piso nuevo, cien en total. Nada que dé ventaja se vende.
> - La muerte se trata con cuidado: es la de una vida larga y acompañada, nunca una salida ni un premio por apurarse.
> - Todo texto nuevo va en los nueve idiomas.
>
> Empieza por la sección «Lo que sigue» de `docs/PLAN-VIVO.md`. Pregunta solo lo que no puedas decidir; anótalo en `docs/PREGUNTAS-PENDIENTES.md` y sigue.

## Estado
**Versión 6.0.0** (30‑dic‑2026): `src/forja.js` (armas `z…`, `forjar`, `nomArma`), `src/crear.js` (objetos `o…`), `src/aldea.js` (reglas puras), `src/guerra.js` (frentes, tropa, compañía), `src/vapor.js` (dibujos), `src/brasa.js` (pantallas y ganchos `hace6`, `pasa6`, `cobra6`), `src/reloj.js` (los controles en pantalla: `pieza_`, `reparte`, `conQue`; `c.apunta` es apuntar a mano), `src/ronda.js` (combate por turnos; se copia dentro de `sw.js` y `Ronda.java` hace las mismas cuentas). Guardado nuevo: `P.aldea`, `P.obj`, `P.morral`, `P.lib.h` `t0`–`t5` y `tfin`. Escritorio: `AndroidApp.barra` (mensajes `b1`/`b0`). Antes, **5.2.0** (30‑dic‑2026): `enCalma` y `pasoMula` en `src/mundo.js`; `J.esNoche`, `J.mula`, `p.monta`, `Libre.monta` (pasa la montura de una zona a otra) y la llave `q2` en `P.lib.h` (Evelio ya prestó la mula). Antes, **5.1.0** (30‑dic‑2026): el movimiento de las criaturas (`src/fiera.js`: `gesto`, `pata`, `poseFiera`), los animales (`src/fauna.js`) y el valle de 56 zonas (`src/mundo.js`: `XYZ`, `ENXY`, `CASERIO`, `CARTAZ`, `GENTE`). Las zonas 0 a 29 conservan número y clima; los climas 10 (páramo) y 11 (costa) solo existen en el valle, sin torre ni guardián, y no salen en el editor. Guardado nuevo en `P.lib.h`: `a<n>` carta leída, `r<n>` carta marcada en el mapa, `q<n>` persona conocida, `p11` final entregado. Antes, **5.0.0** (30‑dic‑2026): el híbrido (`src/hibrido.js`, `docs/HIBRIDO.md`): relieve `V.no`, sombras de cuerpos (`cuerposDe`, `act` en `src/luz.js`), columnas, rosetón, tinta, `deshace` y estelas (`ponEstela`, `dicta` en `src/juego.js`; `leeEstela` en `src/modos.js`; se guarda en `P.escrito`). **La 4.8.0:** movimiento medido de fotos reales (`CORRE`, `ANDA`, `TAJO`, `postura()` en `src/cuerpo.js`). Los enemigos siguen con dos cuadros: es lo que sigue en movimiento. **La 4.7.0:** esencias (`ESENCIAS`, `REACCION` en `src/datos.js`; `conEsencia`, `marca`, `reacciona` en `src/juego.js`) y cocina (`PLATOS`, `cocina()` en `src/modos.js`, se guarda en `P.des` y `P.plato`). **La 4.6.0:** casas del pueblo (`CASAS` en `src/mundo.js`, figuras `casa0‑3` y `pozo`) y santuarios (`SANTZ`, `empiezaSanto`, `pasoSanto`; se guardan en `P.lib.h.l0‑l9`). **La 4.5.0:** música compuesta en `src/musica.js` (antes salía al azar): diez temas, motivo común y tres intensidades. **La 4.4.0:** un enemigo propio por mundo (`NATIVOS` en `src/datos.js`, `nativo()` y sus casos en `pasoEnemigo`). Se ponen al entrar, en lugar de algunos comunes, para no tocar `LETRAS` ni los códigos. **La 4.3.0:** jefes en tres tiempos (`quiebra` y `pasoJefe` en `src/juego.js`; `hp` y `gran` en `JEFES`), huecos que ya no matan a la escuadra, daño que crece con los niveles, éter medido contra jefes y encuadre que los muestra. **La 4.2.0:** editor completo (`src/editor.js`) y aspecto por persona (`P.look`, `luce()` en `src/base.js`, `TRAJES` y `vestido()` en `src/retrato.js`). Los códigos `MF1` llevan opciones al final solo si las hay; los viejos sirven igual, y no se cambia el orden de `LETRAS` ni de `GIROS`. **La 4.1.0:** el color vuelve al valle por etapas (`temple` en `src/vista.js`, `colorZ` en `src/modos.js`; se guarda en `lib.h.k0…k9`), grietas con suelo más oscuro y barra del jefe arriba. **La 4.0.0:** interfaces y arte rehechos en claroscuro de fantasía: luz y color en el valle, penumbra gris en la Mazmorra, marcos oscuros con piezas claras (`docs/ARTE.md`). Música más serena. **La 3.1.0:** todo en un solo juego; el valle lleva a diez puertas (la historia) y a las grietas (balas). **La 3.0.0:** escuadra de tres con niveles, valle abierto de 30 zonas, historia nueva en nueve idiomas, personajes ilustrados y articulados en tres dibujos, y nueve ecos de las otras historias. **La 2.0.0:** estética nueva en pixel art (`src/pixel.js`), luz rehecha sobre ella (`docs/LUZ.md`), veinte armas, seis héroes, escudo, energía, salas que se cierran, élites y tienda. La 1.1.0: suma el mapa desde una foto (`src/foto.js`) y el abrigo de Despacio. El juego está completo de principio a fin y publicado en https://juanfeliperico369-stack.github.io/mazmorra/ (el juego, en `/jugar/`).

**Comprobado**
- Los 100 pisos y 199 infinitos tienen salida, y el caminante automático llega en todos sin quedar trabado. Los pisos 44, 66, 68, 83 y 85 eran injustos y se les cambió el dibujo (`OTRA_SEMILLA`).
- Las 56 zonas del valle, de día y de noche, tienen los pasos abiertos y todo a mano. La flecha llega siempre a la siguiente puerta. Los jefes y las grietas corren sin errores con jugadas automáticas.
- Todas las pantallas abren sin errores en Chromium, en cuatro tamaños (360 × 640 a 1280 × 720) y cuatro idiomas (es, en, ru, hi).
- La APK compila y su firma verifica.
- La fragua entera, las 990 mezclas, la aldea y los seis frentes (se pueden ganar y perder) pasan en Node; la ronda se jugó en Chromium desde el service worker, sin tocar el botón real de la notificación.

**No comprobado**
- **6.0.0:** la ronda en un Android real (la app solo se compiló), y la tira siempre visible en Windows, Mac y Linux (solo se compiló y revisó). La dificultad de los frentes la midió un jugador automático torpe.
- **Nadie ha jugado los 100 pisos, el valle ni las grietas a mano.** El caminante mide la dificultad con una sola persona y sin niveles: `npm run prueba:campana` juega la historia entera con escuadra, niveles, oro y mejoras: termina sin caídas y casi sin perder vida, pero esquiva mejor que una persona. Ajustar jugando.
- **Nadie ha oído la música ni los efectos.** La música se revisó midiendo: volumen, compases y acordes (`npm run musica`).
- No se ha instalado la APK en un celular ni abierto el juego en un iPhone. Los programas de Windows, Mac y Linux sí abrieron en las máquinas de GitHub (30‑dic, 6.0.0); falta en computadores de personas.
- Las traducciones no las ha leído un hablante nativo. En ruso e hindi a veces el jugador queda en masculino.
- La luz se probó en los diez mundos con una tarjeta gráfica simulada. **No se han medido los cuadros por segundo en ningún celular ni computador real.**
- El mapa desde una foto se probó con dibujos de mentira (torcidos, con sombra y ruido), no con fotos reales de papel. En Mac no se ha probado elegir la foto.
- Anuncios y compras: el juego los llama, pero no están conectados a ninguna tienda.

## Comandos
| Qué | Comando |
|---|---|
| Armar la web | `npm run construir` → `dist/web/` |
| Prueba corta | `npm run prueba` |
| La historia entera, con escuadra y mejoras | `npm run prueba:campana` |
| Los cien pisos | `npm run prueba:todo` |
| Doce tamaños de pantalla | `NODE_PATH=$(npm root -g) npm run prueba:formatos` |
| Navegador | `NODE_PATH=$(npm root -g) npm run prueba:navegador` |
| Sitio con página y descargas | `node tools/sitio.mjs` → `dist/sitio/` |
| Reporte en PDF | `node tools/reporte.mjs` → `dist/Mazmorra-Final-REPORTE.pdf` |
| Todo en un HTML | `node tools/todo.mjs` → `dist/Mazmorra-Final-TODO.html` |
| APK | `bash tools/apk.sh` (variables al comienzo del archivo) |
| Computador | `bash tools/escritorio.sh`, o con `pago` para tiendas |
| Ganancias | `node tools/simular-ganancias.mjs` |

## Puente para las tiendas
El juego usa `window.Tienda` si existe: `anuncio(seguir)` muestra el anuncio y llama a `seguir`; `comprar('todo', ya)` cobra y llama a `ya`. Al restaurar una compra se llama a `Mazmorra.comprado()`. Se arma con `--canal=play`. Modelo para copiar: `unonexus/android/play`.
