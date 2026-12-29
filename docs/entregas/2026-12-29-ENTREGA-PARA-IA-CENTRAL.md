# Mazmorra Final · Entrega para la IA central

**Fecha:** 29‑dic‑2026 · **Versión:** 2.0.0 · **Código entregado:** `main`, commit `491e73f` (este archivo se agregó después).
**Quién entrega:** la sección que hizo Mazmorra Final. Por orden del autor, para aquí: no sigue desarrollando.
**Qué te toca:** verificar todo y agregar lo que falte. No des nada por cierto solo porque este archivo lo diga.

## 1 · Qué se entrega
| Qué | Dónde |
|---|---|
| Juego en la web | https://juanfeliperico369-stack.github.io/mazmorra/jugar/ |
| Página oficial | https://juanfeliperico369-stack.github.io/mazmorra/ (sale sola de `main`) |
| Android, Windows, Mac y Linux | `descargas/`, con sumas en `SHA256.txt` |
| Código | `src/` (juego), `tools/` (armado), `pruebas/`, `android/`, `escritorio/`, `web/` |
| Documentos | `docs/`; empieza por `RELEVO.md`, `PLAN-VIVO.md` y `BIBLIA.md` |
| Skill | `.claude/skills/mazmorra-desarrollo` y su copia en `.agents/skills/` |

No quedó código sin subir ni solicitudes de cambios abiertas al cortar.

## 2 · Lo que se hizo
| Versión | PR | Contenido |
|---|---|---|
| 1.0.0 | 1 | Cien pisos, diez mundos y jefes, catorce cartas, sin final, subida diaria, editor con códigos, barra, historia, nueve idiomas, Android, escritorio, página y documentos |
| 1.1.0 | 2 | Mapa desde la foto de un dibujo, ayuda a quien cae seguido y cuatro pisos rehechos |
| 1.2.0 | 3 | Motor de luz propio en WebGL2 |
| 2.0.0 | 4 | Estética nueva en pixel art, veinte armas, seis héroes, escudo, energía, salas que se cierran, oleadas, élites, tienda y minimapa |

## 3 · Lo que el autor corrigió (no lo deshagas)
- «El aspecto del juego es de niños, este no es juego para niños». La 1.x copiaba el trazo de sus dibujos y eso estaba mal.
- De sus dibujos se toman **los mapas y las cartas**. La estética sale de las referencias, con Soul Knight como inspiración y **sin copiar nada**.
- Ningún material ajeno entra al proyecto. Las únicas piezas externas del juego web son dos letras con licencia libre OFL.

**El autor todavía no ha dicho si la estética 2.0 le gusta.**

## 4 · Lo comprobado y cómo
| Prueba | Resultado | Qué no demuestra |
|---|---|---|
| `npm run prueba:todo` | El caminante automático sube los cien pisos. En los pisos 61, 64, 67, 69, 82, 85, 89, 91, 96 y 99 cayó antes de lograrlo (hasta seis intentos por piso) | Que una persona se divierta o que la dificultad sea justa. El caminante juega con mejoras según el piso |
| `npm run prueba:navegador` | Pantallas sin errores en cuatro tamaños y cuatro idiomas (es, en, ru, hi), y los diez mundos con luz | El daño va apagado en esa prueba. Es Chromium con tarjeta gráfica simulada. Faltan pt, fr, it, ja y zh en pantalla |
| Partida de la 1.2 | Sus datos cargan y se completan | Se probó un ejemplo de datos, no una partida larga real |
| APK 2.0.0 | Firma válida, con la misma huella de `docs/LLAVES.md` | No se instaló en ningún celular |
| Página y descargas | Responden, y la APK publicada tiene la misma suma del repositorio | No se probaron en otros navegadores |

## 5 · Lo que NO está comprobado
- Fluidez, calor y batería en celulares y computadores reales.
- iPhone y Mac. Windows y Linux se abrieron en la 1.0, **no en la 2.0**.
- Música y efectos: nadie los ha oído.
- Los cien pisos jugados por una persona, y el equilibrio entre las veinte armas y los seis héroes.
- Traducciones leídas por hablantes nativos.
- El mapa desde una foto, con fotos reales de papel.
- Si algo del arte se parece demasiado a Soul Knight u otra obra. Conviene que lo mire otro par de ojos.

## 6 · Lo que falta
| Pendiente | Estado | Nota |
|---|---|---|
| Opinión del autor sobre la 2.0 | Del autor | Es lo primero: lo demás depende de esto |
| Anuncios y compras | No completado | El juego llama a `window.Tienda`, pero no hay ninguna tienda conectada. Modelo: `unonexus/android/play` |
| Comprar adornos sueltos | No completado | Hoy se consiguen jugando |
| Steam, Epic, Microsoft, Amazon y GOG | No completado | El armado de pago existe; faltan cuentas y fichas |
| App Store | No completado | Exige Mac y cuenta de Apple |
| Auditoría independiente | No completado | Lista para usar: `docs/PROMPT-AUDITORIA.md` |
| Precio, donaciones, nombre y repositorio privado | Del autor | `docs/PREGUNTAS-PENDIENTES.md` |

## 7 · Desajustes conocidos
1. **La skill quedó vieja en 13 repositorios.** Todavía describe el estilo «dibujado a mano» de la 1.0. Está solo en la rama `claude/bold-archimedes-28xeje` de cada uno, sin unir a su rama principal: BicicletasUno, Libros, Like‑Music, MetroZero, RobloxPower, Run‑City, RunRunZero, Todo, Trivia‑H, Turno‑Cero, doczero, motorcity y unonexus. **No unas esa copia:** toma la de este repositorio.
2. `docs/SKILLS-ECOSISTEMA.md`, línea 21, aún dice «dibujo a mano por código». Es pixel art por código.
3. Dos ramas de este repositorio son de otras secciones y no se tocaron: `claude/bold-keller-jmonhv` (skill de Space No Limits) y `claude/upbeat-bell-dh083d` (skill de God Of The Gods). Decide si se unen.
4. `docs/HISTORIA.md` dice que «Tú» no tiene género. Desde la 2.0 hay héroes con nombre en masculino o femenino. El autor debe decidir si le molesta.
5. Los documentos se actualizaron a la 2.0, pero no se compararon cifra por cifra con el código. Si chocan, manda el código.
6. El código de `src/` es muy compacto, con líneas largas. Funciona, pero cuesta leerlo.

## 8 · Llave de firma
La llave y su clave **no están en el repositorio ni deben estar**. El autor las recibió con la 1.0 en `Mazmorra-Final-PRIVADO.zip`. Confirma con el autor que la guardó en dos lugares: sin ella no se puede actualizar la app instalada. No generes otra.

## 9 · Cómo verificar
```bash
npm run construir && npm run prueba                         # armado y prueba corta
npm run prueba:todo                                         # los cien pisos
NODE_PATH=$(npm root -g) npm run prueba:navegador           # pantallas y luz
(cd descargas && sha256sum -c SHA256.txt)                   # descargas intactas
apksigner verify --print-certs descargas/MazmorraFinal-2.0.0.apk
```
Orden sugerido: jugar en un celular real los pisos 1 a 12 → correr lo de arriba → revisar § 5 y § 7 → aplicar `PROMPT-AUDITORIA.md` → completar § 6.

**Reglas:** rama y PR, nunca directo a `main`, nunca `push --force`, sin llaves ni datos personales, y sin romper la partida guardada `mazmorrafinal.v1`.
