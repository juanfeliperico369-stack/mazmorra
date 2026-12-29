# Mazmorra Final · Arte

**Idea rectora:** pixel art oscuro y de acción, para jóvenes y adultos. La inspiración es Soul Knight y los calabozos clásicos; **el diseño es propio y no se copia nada**. De los dibujos de infancia del autor se toman los **mapas y las cartas**, no el trazo.

- **Todo sale del código** (`src/pixel.js`). No hay imágenes ajenas ni archivos de arte. Lo único externo son dos letras libres (OFL): Jersey 15 y Tiny5 (`web/fuentes/OFL.txt`).
- **Medida:** 16 puntos por casilla. Personajes de 24 × 24; jefes de 44 a 64. Siempre se agranda en puntos enteros, sin suavizar.
- **Sombreado:** cada pieza se sombrea sola en cinco tonos, con luz desde arriba a la izquierda. Las luces van a lo cálido y las sombras a lo violeta.
- **Borde:** un punto oscuro alrededor. Dorado si es élite, verde si pelea por ti.
- **Vista:** tres cuartos. Los muros tienen techo y cara; la gente pasa por detrás.
- **Lo que brilla:** un color que empieza por `*` se ve igual en la oscuridad (ojos, lava, neón, balas).
- **Balas enemigas:** siempre rojas con centro blanco. Ninguna del jugador es así.
- **Interfaz:** paneles violeta casi negro, dorado para lo importante, letra de píxeles en títulos y botones, letra corriente en los textos largos.

| Mundo | Suelo y muros | Luz |
|---|---|---|
| Las criptas | Losa con musgo, ladrillo | Antorcha |
| Las fraguas | Basalto con lava | Brasa |
| El tablero negro | Obsidiana con líneas rojas | Neón rojo |
| La selva perdida | Templo cubierto de verde | Hongos |
| La ciudad de noche | Placas de metal | Neón azul |
| Las ruinas del cielo | Mármol y columnas | Sol y antorcha |
| La biblioteca prohibida | Tablón y estantes | Vela |
| La fiebre | Azulejo manchado | Tubo de hospital |
| El olvido | Ceniza y huecos | Vela pálida |
| El paraíso | Oro viejo y columnas | Sol |

**De las cartas y mapas del autor salieron:** nombre, costo y nivel de las cartas, el tablero negro con GO y FIN, los tres mapas y varios jefes. **Quedaron afuera** los personajes de marcas ajenas y una frase ofensiva.

**Para agregar una figura:** en `FIG`, `id: [ancho, alto, (q, p) => …]`, con `q.r` (rectángulo), `q.e` (óvalo), `q.t` (polígono), `q.l` (línea) y `q.p` (punto). `p` es la pose, 0 o 1. Sombra y borde salen solos.
**Sacar íconos y capturas:** `node tools/iconos.mjs` y `node tools/capturas.mjs`.
