# Mazmorra Final · El cuaderno iluminado

**Regla de arte:** el dibujo a mano es la pintura y no se toca. La luz se le pone encima. Con luz neutra, cada color sale igual al que pintó el lápiz: entra por la inversa de la curva ACES y sale por ACES. Dentro de las sombras aparece rayado de esfero.

Todo está en `src/luz.js` (WebGL2, sin librerías). `pintar` dibuja solo las figuras en `#cv`; el piso, los muros, el aire y el cielo los hace la tarjeta gráfica.

| Recurso pedido | Cómo quedó | Dónde |
|---|---|---|
| Ruido procedural | Una textura de 256 × 256 sin costura: nube, bolas, grano y crestas | `luzRuido` |
| Mapas de normales | Fibra de papel, cera, cartón corrugado, acuarela… uno por mundo; más el surco de la tinta y el canto de cada figura | `mat`, `esc` |
| Mapas de rugosidad y texturas PBR | La cera y la tinta brillan, el cartón no; brillo de microfacetas (GGX) y Fresnel | `mat`, `esc` |
| Oclusión ambiental | Rincones y pie de los muros, según la distancia al muro | `esc` |
| Cielo y paisaje HDRI, panorámico | Mapa de entorno propio de alto rango que ilumina y se refleja; fuera del mapa se ve el valle que va quedando abajo | `env`, `abismo` |
| Sombras direccionales suaves | Sol y luna; más borrosas cuanto más lejos. También las figuras y la lámpara del héroe | `sombra`, `luz` |
| Reflejos planares | Segunda toma volteada de las figuras en charcos, hielo y piso mojado | `uRef` |
| Dispersión subsuperficial | El papel deja pasar luz a contraluz, en muros y figuras | `esc` |
| Partículas | Polvo, brasas, hojas, lluvia, nieve, burbujas o pétalos según el mundo | `luzMotas` |
| Luz volumétrica y niebla volumétrica | El aire se recorre punto por punto: le llega el sol o una lámpara, o está en sombra | `luz`, rayos en `pan` |
| Día y noche | Cada mundo es un día: el piso 1 amanece y el 10 es de noche. En la portada, una vuelta dura 150 segundos | `luzDia` |
| Desenfoque de movimiento | La cámara en las orillas y cada cosa rápida en su dirección | `fin` |
| Etalonaje | Ganancia y tono de sombra por mundo | `ETALONAJE`, `TONOSOM` |
| Geometría procedural | Los muros son volúmenes que salen de la cuadrícula; también en los mapas de los jugadores | `golpe` |
| Dispersión atmosférica | Rayleigh y Mie simplificados, teñidos con el papel del mundo; lo lejano se funde con el aire | `aire` |
| Nubes volumétricas | Siete capas con luz propia y borde a lápiz | `nubes` |
| Cáustica | En charcos, sus orillas y el hielo | `caust` |
| Luz de borde fresca (Fresnel) | Filo frío en el canto de las figuras | `esc` |
| Resplandor emisivo | Balas, diamante, portales, explosiones y ciudad de noche | `em`, `fin` |
| Mapeo de tonos ACES | Al final, con grano de papel | `aces` |

## Rendimiento y respaldo
- **Ajustes → Luz y sombras:** Automático, Todo, Suave o Solo el dibujo.
- En Automático, si el equipo se demora, baja la resolución de la luz, después la apaga y por último usa el modo liviano.
- Sin WebGL2, con alto contraste, en la tira o en equipos sin tarjeta gráfica queda el dibujo de siempre.
- «Movimiento quieto» quita el desenfoque, las motas y la animación del aire.
- **Sin medir en celulares reales.** Aquí solo hay un procesador que imita la tarjeta gráfica, y eso no sirve para saber los cuadros por segundo.

## Reglas para no dañarlo
- El peligro manda: los avisos rojos nunca bajan de cierta luz, ni de noche.
- Una casilla nueva con efecto propio se agrega en `luzMapa` (tipo) y en `esc`.
- Prueba: `npm run prueba:navegador` abre los diez mundos con la luz completa.
