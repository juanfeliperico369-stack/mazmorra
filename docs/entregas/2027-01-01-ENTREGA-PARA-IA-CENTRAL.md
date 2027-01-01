# Mazmorra Final · Entrega para la IA central

**Fecha:** 1‑ene‑2027 · **Versión:** 6.0.0 · **Código entregado:** `main`, commit `a6cc45a` (este archivo se agregó después).
**Quién entrega:** la sección que llevó Mazmorra Final de la 1.0 a la 6.0. Por orden del autor, para aquí y no sigue desarrollando.
**Qué te toca:** verificar todo y agregar lo que falte. No des nada por cierto solo porque este archivo lo diga.
**Reemplaza** a la entrega del 29‑dic (2.0.0), que queda como historia.

## 1 · Qué se entrega
| Qué | Dónde |
|---|---|
| Juego en la web | https://juanfeliperico369-stack.github.io/mazmorra/jugar/ |
| Página oficial | https://juanfeliperico369-stack.github.io/mazmorra/ (sale sola de `main`) |
| Android, Windows, Mac y Linux | `descargas/`, con sumas en `SHA256.txt` |
| Código | `src/` (juego), `tools/` (armado), `pruebas/`, `android/`, `escritorio/`, `web/` |
| Reporte completo | `docs/REPORTE.md`; en PDF con `node tools/reporte.mjs` |
| Documentos | `docs/`; empieza por `RELEVO.md`, `PLAN-VIVO.md` y `BIBLIA.md` |
| Skill | `.claude/skills/mazmorra-desarrollo` y su copia en `.agents/skills/` |

Al cortar no quedó código sin subir, ni solicitudes de cambios abiertas, ni funciones a medio programar.

### Acceso para la auditoría
El autor pidió que nada quede oculto para quien audite. **El repositorio es público y trae todo lo necesario**, sin pedir permisos:
- **Reporte, todo en un HTML y música:** `docs/entregas/2027-01-01-materiales/`. El HTML trae el juego, los documentos y el código.
- **Historia completa de cambios:** 22 solicitudes unidas y todos sus commits.
- **Lo único por fuera es la llave de firma de Android y su clave.** No hace falta para auditar: la firma se comprueba con la huella pública de `docs/LLAVES.md`. Publicarla dejaría que cualquiera firmara una app falsa como si fuera del autor.
- **Revisión de secretos (1‑ene‑2027):** se buscaron la clave, archivos de llaves, correos de Gmail y tokens conocidos, en los archivos y en la historia. No apareció ninguno. El correo del autor sí figura como firma de algunos commits, algo normal en Git.

## 2 · Lo que se hizo desde la entrega anterior
| Versión | PR | Contenido |
|---|---|---|
| 3.0.0 y 3.1.0 | 6 y 7 | Historia adulta, valle abierto, escuadra de tres, rostros y cuerpos articulados; todo en un solo juego |
| 4.0.0 y 4.1.0 | 8 y 9 | Claroscuro de fantasía; el valle recupera su color |
| 4.2.0 | 10 | Editor completo y aspecto por persona |
| 4.3.0 y 4.4.0 | 11 y 12 | Jefes en tres tiempos, dificultad corregida y un enemigo propio por mundo |
| 4.5.0 | 13 | Música compuesta, un tema por mundo |
| 4.6.0 | 14 | Casas en el pueblo y santuarios |
| 4.7.0 | 15 | Esencias que reaccionan y cocina |
| 4.8.0 | 16 | Movimiento medido de fotografías de personas |
| 5.0.0 | 17 | Híbrido de cinco técnicas en una escena (`HIBRIDO.md`) |
| 5.1.0 y 5.2.0 | 18 y 19 | Criaturas con movimiento propio, valle de 56 zonas y la mula Canela |
| 6.0.0 | 20 | Fragua, banco, aldea, compañía, seis frentes, ronda en notificaciones, tira sobre la barra de tareas y controles nuevos |
| Reporte | 21 | `REPORTE.md` y cifras corregidas |

## 3 · Lo que el autor pidió o corrigió (no lo deshagas)
- **No es un juego para niños.** La historia es madura y seria. De sus dibujos de infancia se toman los mapas y las cartas, no el trazo.
- **Estilo:** fantasía serena, mística y colorida, combinada con el anterior: «oscuro y claro, gris».
- **Caras reales** y cuerpos a escala con articulaciones.
- **«Nada de modos separados»:** todo en una sola historia libre. Dentro viven dos formas, rol de acción y lluvia de balas.
- **Cada historia del autor es independiente.** El puente solo deja objetos (`PUENTE.md`).
- **Rumbo desde la 6.0:** fantasía y ciencia con vapor y una guerra en medio; crear toda clase de armas y objetos; tribu, compañeros y aldea; jugar desde la barra; controles detallados, originales e intuitivos.
- **Ningún material ajeno entra al proyecto.** Lo único externo del juego web son las letras, con licencia libre OFL.

**Interpretaciones mías que el autor no ha confirmado:** «Defilate» se entendió como el juego Defilade, y «water eggs» como secretos escondidos.
**El autor todavía no ha opinado** sobre cómo se ven y se sienten las versiones 4 a 6.

## 4 · Lo comprobado y cómo
| Prueba de la 6.0.0 | Resultado | Qué no demuestra |
|---|---|---|
| `npm run prueba:todo` | Los cien pisos se terminan. El caminante cayó antes de lograrlo en los pisos 6, 9, 24, 47, 48, 83 y 94, y cinco veces en el 99 | Que la dificultad sea justa para una persona |
| `npm run prueba:campana` | La historia entera con escuadra y mejoras, sin caídas | El jugador automático esquiva mejor que una persona |
| Frentes con jugador automático | Gana los seis; quieto, pierde los seis | Que sean divertidos o parejos |
| `npm run prueba:navegador` | Sin errores en cuatro tamaños y cuatro idiomas (es, en, ru, hi) | Chromium con tarjeta gráfica simulada. Faltan pt, fr, it, ja y zh en pantalla |
| `npm run prueba:formatos` | Doce tamaños de pantalla sin nada cortado ni encimado | Aparatos reales |
| La ronda | Notificación, turnos y cobro bien en Chromium | No se tocó el botón real. En Android la app solo se compiló |
| APK | Firma válida | No se instaló en ningún celular |
| Escritorio | Abre en las máquinas de GitHub con Windows, Mac y Linux | La tira sobre la barra de tareas no se ha visto funcionando |
| Descargas en línea | Idénticas a las del repositorio | — |

Después de las pruebas de campaña, los cien pisos y navegador solo cambió la altura del puntaje en pantallas bajas. Tras ese cambio se repitieron la prueba corta y la de formatos.

## 5 · Lo que NO está comprobado
- Fluidez, calor y batería en celulares y computadores reales. iPhone.
- El juego completo, el valle o los frentes jugados por una persona.
- La ronda en un Android real y la tira en computadores de personas.
- La música y los efectos: nadie los ha oído; solo se midieron.
- Las traducciones, sin lectura de hablantes nativos. En ruso e hindi el jugador a veces queda en masculino.
- El mapa desde una foto, con papel de verdad.
- Si algo se parece demasiado a una obra ajena. Conviene otro par de ojos.
- Las referencias en video: YouTube no abría desde aquí; se vieron tres fotogramas por video, reseñas y guías.

## 6 · Lo que falta
| Pendiente | Estado | Nota |
|---|---|---|
| Opinión del autor sobre la 6.0 | Del autor | Es lo primero: controles, golpe y fluidez |
| Anuncios y compras | No completado | El juego llama a `window.Tienda`; no hay tienda conectada. Modelo: `unonexus/android/play` |
| Comprar adornos sueltos | No completado | Hoy se consiguen jugando |
| Steam, Epic, Microsoft, Amazon y GOG | No completado | `bash tools/escritorio.sh pago` existe, pero no se armó con la 6.0.0. Faltan cuentas y fichas |
| App Store | No completado | Exige Mac y cuenta de Apple |
| Ecos de vuelta en los otros juegos | No completado | Textos propuestos en `PUENTE.md` |
| Auditoría independiente | No completado | `docs/PROMPT-AUDITORIA.md` |
| Precio, donaciones, firma, nombre y repositorio privado | Del autor | `docs/PREGUNTAS-PENDIENTES.md` |

## 7 · Desajustes conocidos (no los corregí: el autor pidió parar)
1. **La skill está al día pero sin unir en 13 repositorios.** Vive en la rama `claude/bold-archimedes-28xeje` de BicicletasUno, Libros, Like‑Music, MetroZero, RobloxPower, Run‑City, RunRunZero, Todo, Trivia‑H, Turno‑Cero, doczero, motorcity y unonexus. Hoy es idéntica a la de aquí. Revisa cada rama antes de unirla.
2. **`docs/SKILLS-ECOSISTEMA.md`, línea 21,** aún dice «dibujo a mano por código».
3. **`README.md`** no nombra lo de la 6.0: fragua, banco, aldea ni frentes.
4. **`docs/RELEVO.md`, «Estado»,** guarda la historia de todas las versiones en un solo párrafo muy largo. Conviene partirlo.
5. **La ronda tiene las cuentas escritas dos veces:** `src/ronda.js` y `Ronda.java`. Si cambias una, cambia la otra.
6. **`src/` comparte un solo ámbito** y es muy compacto: no se pueden repetir nombres globales y el orden de `tools/build.mjs` importa.
7. **No cambies `LETRAS` ni el orden de `GIROS`:** romperías los mapas ya compartidos.
8. Las ramas `claude/bold-keller-jmonhv` y `claude/upbeat-bell-dh083d` son de otras secciones y no se tocaron.
9. El juego es muy grande para quien llega por primera vez. Falta mirar si los primeros diez minutos se entienden.

## 8 · Llave de firma
La llave y su clave **no están en el repositorio ni deben estar**. El autor las recibió en `Mazmorra-Final-PRIVADO.zip`. Confirma que las guardó en dos lugares. No generes otra: quien tenga la app instalada no podría actualizarla.

## 9 · Cómo verificar
```bash
npm run construir && npm run prueba                         # armado y prueba corta
npm run prueba:todo; npm run prueba:campana                 # los cien pisos y la historia entera
export NODE_PATH=$(npm root -g)
npm run prueba:navegador; npm run prueba:formatos           # pantallas, idiomas y tamaños
(cd descargas && sha256sum -c SHA256.txt)                   # descargas intactas
apksigner verify --print-certs descargas/MazmorraFinal-6.0.0.apk   # huella en docs/LLAVES.md
```
**Orden sugerido:** jugar en un celular real los pisos 1 a 12, la aldea y un frente → correr lo de arriba → revisar § 5 y § 7 → aplicar `PROMPT-AUDITORIA.md` → completar § 6.

**Reglas:** rama y PR, nunca directo a `main`, nunca `push --force`, sin llaves ni datos personales, y sin romper la partida guardada `mazmorrafinal.v1`.
