# Mazmorra Final · La luz

**Regla:** `vista.js` pinta la escena en un lienzo pequeño (16 puntos por casilla) y aparte lo que brilla. `luz.js` (WebGL2, sin librerías) la ilumina punto por punto y después la agranda sin suavizar. Por eso el arte queda nítido y el trabajo es poco: se iluminan unos 100.000 puntos, no la pantalla entera.

| Recurso pedido | Cómo quedó en la 2.0 |
|---|---|
| Ruido procedural | Textura sin costura de 256 × 256 (`luzRuido`) y ruido de los suelos (`ruidoV`) |
| Mapas de normales | El relieve sale del propio dibujo; la cara de cada muro mira al frente |
| Rugosidad y PBR | Un material por mundo (`MATERIAL`), con brillo GGX |
| Oclusión ambiental | Rincones y pie de los muros |
| Sombras suaves | Cada luz contra los muros, más borrosas cuanto más lejos. Hasta 24 luces |
| Reflejos | En agua, hielo y pisos pulidos: lo de arriba, volteado |
| Dispersión subsuperficial | La luz se cuela hacia la sombra según el mundo (`MATERIAL`, tercer número) |
| Partículas | Golpes, casquillos, brasas y el aire de cada mundo (`AIRE`) |
| Luz y niebla volumétricas | Niebla baja que toma el color de cada luz; rayos en los mundos con cielo |
| Día y noche | En los mundos con cielo; una vuelta dura cuatro minutos |
| Desenfoque de movimiento | Solo en los bordes y al saltar |
| Etalonaje y ACES | `ETALONAJE` por mundo y curva ACES al final |
| Geometría procedural | Suelos, muros, torre y montañas salen de fórmulas |
| Nubes | Sombras de nubes que pasan; nubes por capas en la portada |
| Cáustica y Fresnel | En agua y hielo |
| Resplandor emisivo | Lava, neón, balas, ojos y diamante |
| Cielo, paisaje y dispersión atmosférica | Más sencillos que en la 1.2: cielo por tramas y montañas que se funden con el aire, en portada y capítulos |

## Rendimiento y respaldo
- **Ajustes → Luz y sombras:** Automático, Todo, Suave o Básico.
- Si el equipo se demora, en Automático bajan las luces y luego se pasa a la penumbra en 2D (`penumbra`), que usa las mismas luces sin sombras.
- **Sin medir en celulares reales.** Aquí solo hay un procesador que imita la tarjeta gráfica.

## Reglas para no dañarlo
- El peligro manda: balas y avisos van en la capa que brilla (`rec(…, true)`).
- Una casilla nueva con efecto propio se marca en `luzMapa`.
- Prueba: `npm run prueba:navegador` abre los diez mundos con la luz completa.
- **Relieve de los cuerpos (5.0.0):** `V.no` guarda hacia dónde mira cada superficie y a qué altura está. Lo que se dibuje con `sp` lo deja solo; lo que tape un cuerpo debe borrarlo, como hacen las filas de muro. Más en `HIBRIDO.md`.
