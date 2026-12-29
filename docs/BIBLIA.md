# Mazmorra Final · Biblia del juego (1.0)

**En una frase:** una mazmorra que se sube, dibujada en un cuaderno, donde cada mundo está hecho de un material y al final queda tu casa.

## El juego en un minuto
Caminas con un dedo y atacas al acercarte. Saltar te vuelve intocable un instante. Cada pelea llena la **tinta**, y con tinta juegas **cartas**. Llegas al diamante y subes un piso. Lo que juntas lo gastas en el campamento. Al terminar, el cuaderno queda en tus manos.

## Modos
| Modo | Qué es |
|---|---|
| **Subir** | Cien pisos, diez mundos, diez jefes y la historia completa |
| **Sin final** | Pisos generados, una vida, reliquias y encuentros. Cada intento es otra persona con su deseo; al cerrar queda una página escrita |
| **La subida de hoy** | Un «sin final» igual para todo el mundo, con mejoras y cartas fijas |
| **Tu cuaderno** | Editor de mapas con 40 casillas. Para compartir hay que terminarlo una vez |
| **La barra** | «Tú» sube solo en una tira pequeña y junta oro. En Chrome y Edge de computador flota sobre todo |

## Los diez mundos
| Pisos | Mundo | Material | Trampas propias | Jefe |
|---|---|---|---|---|
| 1–10 | Las hojas dobladas | Papel y bolígrafo | Púas, cartón que se rompe | La Casa Torcida |
| 11–20 | El horno de crayola | Cera | Púas que suben, torretas | El Monstruo de Fuego |
| 21–30 | El tablero negro | Cartón | Escaleras y toboganes | El Tres Cabezas |
| 31–40 | La selva de marcador | Marcador | Barro, mazos | El T‑Rex |
| 41–50 | La ciudad de noche | Tinta y neón | Torretas, mazos | El Ninja Destructor |
| 51–60 | El cielo de calco | Papel de calco | Hielo, huecos | Los Visitantes |
| 61–70 | La biblioteca | Hoja de renglones | Pisos falsos | El Cerebro Maligno |
| 71–80 | La fiebre | Cuadrícula clínica | Barro, torretas | El Virus |
| 81–90 | El borrador | Papel borrado | Huecos, pisos falsos | La Cosa Rara |
| 91–100 | El paraíso | Acuarela | De todo un poco | La Nada (solo se hiere con las luces prendidas) |

Los pisos **4, 8 y 14** son mapas del autor pasados del papel al juego. Algunos pisos traen un giro: oscuridad, aviones, cofres que muerden o un borrador que te sigue.

## Sistemas
- **Pelea:** cerca, golpe; lejos, balas (8 al empezar, y se recogen). El daño recibido da 0,7 s de respiro.
- **Tinta:** hasta 700. Sube al herir, vencer y abrir cofres.
- **Cartas (14):** hasta tres por piso, con el costo y el nivel de las cartas dibujadas por el autor. El portal cuesta 4 de oro.
- **Reliquias (8):** solo una por pedestal. En «Sin final» se acumulan.
- **Mejoras (4 × 20):** vida, filo, balas y tinta. Cuestan 25 + 14 por nivel, en oro.
- **Diamantes por piso:** llegar, abrir todos los cofres y recibir 50 o menos de daño.
- **Caer:** conservas la mitad del oro del intento.
- **Adornos (41):** no dan ventaja. Todos se ganan jugando.
- **Ausencia:** 60 de oro por hora, hasta 8 horas. No castiga por no volver.

## Reglas de diseño
1. Todo se entiende sin leer; el texto acompaña.
2. Ningún piso sin salida: el generador la comprueba con llaves y botones de verdad.
3. Todo peligro avisa con **forma y color**, nunca solo con color.
4. Nada se vende que dé ventaja. Nada caduca. No hay rachas que castiguen.
5. Lo que se mueve es fluido, pero nunca atropellado: a 60 cuadros, con velocidad ajustable.
6. Se descansa: hay pausa siempre, y el juego se detiene solo si te vas.

## Accesibilidad
Ataque automático, «camina por mí», tocar para caminar, zurdos, tamaño de botones y de texto, letra sencilla, contraste, menos movimiento, sin temblor, velocidad 50–100 %, daño 0–100 %, teclas a gusto, control, navegación de menús con teclado y control, avisos para lector de pantalla en los menús. *Falta:* la acción misma no se puede jugar con lector de pantalla.

## Secretos
El cartón marrón se rompe a golpes. Cada mundo esconde dos notas. Los adornos «Patito», «Ficha del tablero» y «Lápiz» son guiños a los dibujos de la infancia del autor.

## Por dentro
| Archivo | Qué hace |
|---|---|
| `src/base.js` | Azar con semilla, guardado y saneamiento |
| `src/datos.js` | Mundos, enemigos, jefes, cartas, adornos |
| `src/niveles.js` | Generador, salida garantizada, mapas del autor, códigos `MF1.` |
| `src/juego.js` | La simulación a 60 pasos por segundo, sin pantalla, y el caminante |
| `src/dibujo.js`, `iconos.js`, `vista.js` | Dibujo a mano por código y vista cenital con profundidad |
| `src/sonido.js` | Música y efectos generados |
| `src/controles.js`, `ui.js`, `editor.js`, `tira.js`, `principal.js` | Entradas, pantallas, editor, barra y bucle |
| `src/luz.js` | Luz, sombras, materiales, cielo y revelado con WebGL2 (`LUZ.md`) |
| `src/foto.js` | Convierte la foto de un dibujo en un mapa, sin enviarla a ninguna parte |
| `src/textos/` | Nueve idiomas |
| `android/`, `escritorio/` | Envoltorios de Android y de Windows, Mac y Linux |

**Guardado:** `localStorage`, clave `mazmorrafinal.v1`. Un campo nuevo se agrega en `PARTIDA_NUEVA` y nada se rompe.
