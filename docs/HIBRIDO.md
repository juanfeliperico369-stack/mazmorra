# El híbrido (5.0.0)
Una sola escena donde conviven volumen, tinta, línea vectorial, píxel y texto. Nace de los dos documentos del autor (30‑dic‑2026) sobre cine y videojuegos híbridos. El código está en `src/hibrido.js`; la luz común, en `src/luz.js`.

## La regla que las une
Cada técnica significa algo en la historia; por eso no parecen estilos pegados.

| Técnica | Qué representa | Dónde se ve |
|---|---|---|
| Volumen 3D | El mundo y su gente | Personas, columnas, el relieve de criaturas y objetos |
| Tinta 2D | El gesto | Golpes, tajo, polvo al correr, humo |
| Línea vectorial | Lo que construyeron | El rosetón del arranque de cada piso, con su número |
| Píxel | Lo que se olvida | Una sombra vencida se deshace en los puntos de su propia figura |
| Texto | El informe por terminar | Diez estelas; lo que se escribe cambia el piso |

## Contrato (no cambia por un efecto)
- **Cámara:** fija y oblicua. Pantalla = (x, y − altura); 16 puntos por casilla; no gira.
- **Escala:** una persona mide unas 1,5 casillas; una columna, unas 2.
- **Orden:** por el pie de cada cosa. Una columna que tapa al jugador baja a 42 % de opacidad.
- **Luz:** la del piso manda. Los cuerpos se dibujan con su luz propia al 45 % para no iluminarlos dos veces.
- **Contorno y tinta:** `#1b1730`. Tinta de 4 o 6 cuadros, más o menos 12 por segundo; el daño no depende de ella.
- **Píxel:** solo en figuras y en lo que se deshace. Textos e interfaz van a resolución completa.

## Por familia
| Familia | Se crea | Se dibuja | Luz y sombra | Choque | Si falta capacidad |
|---|---|---|---|---|---|
| Personas | Conos y elipsoides con esqueleto | Volumen horneado por pose, más su relieve | Lámparas del piso y sombra alargada | Círculo de siempre | Figura con su luz horneada |
| Criaturas y objetos | Rejilla de píxeles | Figura más relieve inflado desde el borde | Igual | Igual | Figura sin relieve |
| Columnas | Volumen, una familia por mundo | Una imagen y su relieve; seis variantes | Tapan la luz como el muro que eran | La del muro: el mapa no cambió | Muro de antes |
| Tinta | Curvas en código | Al vuelo, anclada al lugar del gesto | Los golpes brillan | No tiene | Con «menos movimiento» no sale |
| Rosetón | Curvas en código | Grabado una vez en la losa | La del piso | No tiene | Sigue en calidad media; no sale en básica |
| Estela | Rejilla de píxeles y texto | Figura y ventana | Escrita, brilla | No tiene | Igual en todas |

## Las estelas
- Están en los pisos 3, 13, 23… 93, a unas cuatro casillas del arranque. Se leen al acercarse y no interrumpen si hay una sombra despierta cerca.
- **Escribir lo que pasó:** más luz; las sombras ven desde 10,5 casillas (lo normal es 7,5).
- **Repetir el informe:** menos luz; ven desde 4,5.
- Se guarda en `P.escrito` y se conserva al volver. No da oro ni experiencia: nada que duplicar. Lo escrito aparece en el relato; con las diez verdades, el informe queda completo.

## Decisiones técnicas
| Decisión | Por qué | Costo y límite | Alternativa descartada |
|---|---|---|---|
| Capa de relieve (`V.no`): dirección y altura de cada cuerpo | Todo recibe las mismas lámparas | Un lienzo más por cuadro; solo en calidad alta o automática con buen rendimiento. Las armas giradas quedan fuera | Mallas 3D en vivo: otro motor y otra cámara |
| Sombras de cuerpos calculadas como círculos | Suaves y baratas | 12 cuerpos y 8 lámparas como máximo | Mapas de sombra por lámpara |
| Columnas en vez de muros sueltos | Dan profundidad sin tocar mapas ni códigos de pisos | Solo donde ya había un muro solo; hay pisos sin ninguna | Añadir obstáculos: cambiaría pisos ya probados |
| Rosetón grabado en el piso | No cuesta por cuadro | Fijo | Trazarlo cada cuadro |

## Mediciones
Piso 44, 640 × 360, 60 cuadros seguidos, en el computador de pruebas, **sin tarjeta gráfica** (todo lo pinta el procesador). Sirven para comparar versiones, no dicen cuántos cuadros da un celular.

| Calidad | 4.8.0 mediana / p95 | 5.0.0 mediana / p95 | Diferencia de la mediana |
|---|---|---|---|
| Alta | 93 / 107 ms | 99 / 116 ms | +6 ms (6 %) |
| Media | 86 / 97 ms | 85 / 94 ms | Ninguna apreciable |

Si el aparato no alcanza en automático, el juego baja primero la resolución de la luz (y con ella salen el relieve y las sombras de cuerpos), después apaga la luz.

## Sin comprobar
Aparatos reales (celulares y tarjetas gráficas), batería, y si una persona siente bien el cambio de las estelas.
