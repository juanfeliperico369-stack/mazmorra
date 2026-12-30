# Mazmorra Final · Arte

**Idea rectora: claroscuro de fantasía (30‑dic‑2026).** El autor pidió primero un mundo de fantasía colorido y sereno, de aire místico y espiritual, que no sea para niños. Después pidió combinarlo con el estilo oscuro anterior: **oscuro, claro y gris**. Sus referencias son inspiración; **el diseño es propio y no se copia nada**. De sus dibujos de infancia se toman los **mapas y las cartas**, no el trazo.

| Dónde | Qué manda |
|---|---|
| **El valle** | La luz y el color: prados, árboles floridos, nubes |
| **La Mazmorra** | La penumbra: piedra gris con un tinte del mundo, y focos de luz que guían |
| **Las pantallas** | Marco de pizarra oscura, piezas de nácar que se tocan, un hilo de oro que une |
| **El color que vuelve** | Cada región del valle empieza gris. Recupera la mitad del color al terminar los diez pisos de su mundo y la otra mitad al vencer a su guardián. El pueblo siempre tiene color |
| **Las grietas** | Lo más oscuro, para que las balas se lean |

- **Todo sale del código** (`src/pixel.js`). No hay imágenes ajenas ni archivos de arte. Lo único externo es una letra libre (OFL): Philosopher (`web/fuentes/OFL.txt`).
- **Medida:** 16 puntos por casilla. Personajes de 24 × 24; jefes de 44 a 64. Siempre se agranda en puntos enteros, sin suavizar.
- **Sombreado:** cada pieza se sombrea sola en cinco tonos, con luz desde arriba a la izquierda. Las luces van a lo cálido y las sombras al añil, nunca al negro puro.
- **Borde:** un punto oscuro alrededor. Dorado si es élite, verde si pelea por ti.
- **Vista:** tres cuartos. Los muros tienen techo y cara; la gente pasa por detrás.
- **Lo que brilla:** un color que empieza por `*` se ve igual en la oscuridad (ojos, lava, neón, balas).
- **Balas enemigas:** siempre rojas con centro blanco. Ninguna del jugador es así.
- **Interfaz** (`src/estilo.css`): `--papel` es la pizarra, `--claro` el nácar y `--oro` el hilo. Una pieza clara cambia `--tinta`, `--gris` y `--oro` para que se lea. La acción principal es ámbar. Philosopher en títulos y botones; letra corriente en los textos largos.
- **Quien cae** se deshace en luz y deja una flor. No hay sangre.
- **Fuera del mapa** hay un mar de nubes oscuras.
- **La marca:** una torre bajo un cristal, dentro de una corona de cien piedras que se encienden con cada piso.

## Las personas (3.0)
Primero la ilustración, después todo lo demás. Cada persona tiene una **ficha** (`FICHA`, `src/retrato.js`): edad, piel, nariz, cejas, arrugas, pelo y ropa. De esa misma ficha salen:

1. **La ilustración** vectorial, con tinta y sombra de novela gráfica, y cinco gestos.
2. **El retrato en píxel**, sacado de la ilustración.
3. **El cuerpo articulado** (`src/cuerpo.js`): un esqueleto con cuello, hombros, codos, manos, cadera, rodillas y pies. La misma pose se dibuja en píxel, en vectorial o en 3D con volumen y luz.
   **El movimiento** sale de medir a mano, foto por foto, secuencias reales de una persona de lado (Eadweard Muybridge, *Animal Locomotion*, 1887): correr y andar en doce cuadros, y el tajo en cinco (cargar, paso, corte, seguir de largo, volver). Al juego solo entraron los ángulos; ninguna de sus imágenes. Las tablas son `CORRE`, `ANDA` y `TAJO`. La postura avanza con lo recorrido (`ZANCADA`), no con el reloj: así el pie no patina.

**Dos formas.** Los pisos y el valle usan cuerpos a escala humana, cerca de siete cabezas de alto. Las grietas usan un cuerpo compacto, que se lee mejor entre cien balas. En Ajustes → Dibujo se elige píxel, vectorial, 3D o automático.

| Mundo | Suelo y muros | Luz |
|---|---|---|
| Las criptas | Losa gris con musgo, ladrillo | Antorcha |
| Las fraguas | Basalto rojizo con vetas de brasa | Brasa |
| El tablero negro | Losa violeta con líneas de oro | Lila |
| La selva perdida | Templo gris verde cubierto de musgo | Hongos |
| La ciudad de noche | Placas azul noche | Neón azul |
| Las ruinas del cielo | Mármol gris y oro | Sol y antorcha |
| La biblioteca prohibida | Tablón y estantes | Vela |
| La fiebre | Azulejo verde agua con flores | Blanca y fría |
| El olvido | Ceniza lila | Vela pálida |
| El paraíso | Rombos de oro viejo | Sol |

**De las cartas y mapas del autor salieron:** nombre, costo y nivel de las cartas, el tablero negro con GO y FIN, los tres mapas y varios jefes. **Quedaron afuera** los personajes de marcas ajenas y una frase ofensiva.

## Las criaturas (5.1.0)
Cada una se dibuja en el instante del gesto (`src/fiera.js`), no con dos cuadros que se turnan:

| Pose | Gesto |
|---|---|
| 0–7 | Una zancada completa. Medio ciclo el pie está apoyado y retrocede a paso parejo; medio, en el aire |
| 10–13 | Quieta, respirando |
| 20–22 | Toma impulso: se encoge y se echa atrás. Coincide con el aviso que ya tenía cada ataque |
| 30–32 | Suelta el golpe y se estira hacia adelante |
| 40 | La hirieron |
| 50–53 | Dormida: aplastada, respirando lento |
| +100 | Abierta (el libro) o volando (las aves) |

- La zancada avanza con la distancia recorrida (`zan`, casillas por ciclo), así los pies no patinan. Lo que flota se mueve por tiempo (`aire`).
- El daño, los tiempos y las cajas de golpe no cambiaron.
- **Agregar una:** `fiera('id', ancho, alto, { zan, la, el, aire }, (q, m) => …)`. `m.s`, `m.c` y `m.w(desfase)` son el vaivén; `m.y`, el rebote; `m.k`, el impulso; `m.g`, el golpe. `pata()` dibuja una pierna de dos tramos.

**Para agregar una figura quieta:** en `FIG`, `id: [ancho, alto, (q, p) => …]`, con `q.r` (rectángulo), `q.e` (óvalo), `q.t` (polígono), `q.l` (línea) y `q.p` (punto). `p` es la pose, 0 o 1. Sombra y borde salen solos.
**Sacar íconos y capturas:** `node tools/iconos.mjs` y `node tools/capturas.mjs`.

## Vapor y latón (6.0.0)
- **Regla:** el metal trabaja o no se dibuja. Cada caldera tiene su salida de humo, cada engranaje mueve algo. Nada de engranajes pegados de adorno, gafas ni sombreros de copa.
- **Color:** óxido y latón cálidos contra el violeta y el gris del claroscuro. Lo encendido (hogar, ventana, ojo de la armadura) es lo único que brilla; frío afuera, brasa adentro.
- **Armas:** se componen por piezas (cuerpo, motor, esencia, remate, temple) en `figForja`, a la misma escala de las demás. **Objetos:** `figObj`, con el color de sus ingredientes.
- **Controles (`src/reloj.js`):** latón oscuro, esfera azul noche y el color de la esencia de quien va adelante. Una forma por función; el brillo dorado solo significa «lista».
- **Edificios:** tres niveles que se reconocen por la silueta, no por un número. **Gente de la aldea:** rostro y cuerpo salen de su número, con las mismas reglas de las personas de la escuadra.
