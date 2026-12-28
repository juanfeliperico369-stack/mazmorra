# Negocio y lanzamiento

## En pocas palabras
- El juego puede no recuperar los costos: en el caso flojo pierdes unos **190 USD** en dos años.
- En el caso base quedan unos **2.000 USD**. Si un video pega, unos **65.000 USD**.
- **Los anuncios no son el negocio.** Con un máximo de 100 por persona, y pocas personas llegando al piso 100, dan poco. Lo que mueve la plata es Steam.

## Cómo gana dinero
| Dónde | Qué paga la gente |
|---|---|
| Página web y descargas directas | Nada. Todo se puede abrir gratis. Donación opcional |
| Google Play e iPhone | Gratis: un anuncio por piso nuevo, máximo 100 en toda la vida. O 5 USD una sola vez: todo abierto y sin anuncios. Adornos a 0,99 |
| Steam, Epic, Microsoft, Amazon y GOG | 5 USD, sin anuncios ni compras |

**El punto débil:** la web regala lo que las tiendas venden. Es una decisión válida y atrae gente, pero en la página de Steam alguien lo va a decir. La respuesta honesta: allá pagas por comodidad, actualizaciones automáticas y por apoyar.

**El 5 USD no es para todos:** pon precio regional. En Colombia rondaría la mitad.

## Simulación a 24 meses
Mediana de 20.000 vueltas y, entre paréntesis, el rango donde cae el 80 %. En USD. Repítela con `node tools/simular-ganancias.mjs`.

| | Flojo | Base | Bueno |
|---|---|---|---|
| Anuncios | 20 | 660 | 18.570 |
| Compras en el celular | 10 | 570 | 13.620 |
| Steam | 360 | 3.290 | 32.940 |
| Epic, Microsoft y otras | 90 | 630 | 6.430 |
| Donaciones | 20 | 100 | 810 |
| **Ingresos** | **500** (370 a 630) | **5.280** (4.280 a 6.300) | **72.950** (60.110 a 86.370) |
| Costos | 690 | 3.230 | 8.030 |
| **Queda** | **−190** (−310 a −60) | **2.050** (1.040 a 3.070) | **64.910** (52.080 a 78.340) |

**Son supuestos míos, no promesas.** El rango dice cuánto varía *dentro* de cada caso; no dice qué tan probable es cada caso. Lo más común en Steam se parece al flojo.

**Qué supone:** instalaciones en Android 600–2.500, 8.000–25.000 y 90.000–260.000; copias en Steam 60–260, 700–2.200 y 7.000–22.000; pago por mil anuncios 1,2–2,5, 2–4,5 y 3,5–8 USD ([Playio](https://blog.playio.co/mobile-game-ecpm-benchmarks-2026), [RevenueFlex](https://revenueflex.com/blog/app-ad-revenue-benchmarks-2026)); comisiones de 15 % en celular, 30 % en Steam y 10 % en las otras; costos de cuentas (Google 25, Steam 100, Epic 100, Apple 99 al año), marca (unos 340), dominio y promoción de 0, 100 o 300 al mes. **No incluye** impuestos ni tu tiempo.

## Lanzamiento por etapas
| Semana | Qué | Listo cuando |
|---|---|---|
| 0 | Tú juegas; registro de autor; búsqueda del nombre | No hay fallas graves |
| 1–2 | Diez personas prueban sin ayuda | Siete llegan al piso 10 |
| 3 | Página web y descargas | Enlaces probados en celular y computador |
| 4 | Página de Steam con video; empieza la lista de deseos | La idea se entiende en 5 segundos |
| 4–6 | Prueba cerrada en Google Play: 12 personas, 14 días | Google aprueba |
| 7 | Google Play | Calificación de 4,3 o más |
| 14–18 | Steam, idealmente en un festival de demos | 2.000 deseos o más |
| 20 | Epic, Microsoft, Amazon | Steam estable |
| 24 | iPhone y GOG | Los ingresos pagan la cuenta de Apple |

Si llegas a Steam con menos de 500 deseos, mueve la fecha: es más barato esperar que salir solo.

## Señales
| | Mal | Bien | Muy bien |
|---|---|---|---|
| Vuelven al día siguiente | < 20 % | 30 % | 40 % |
| Compran «todo abierto» | < 0,3 % | 1 % | 2 % |
| Deseos al salir | < 500 | 2.000 | 7.000 |

Las consolas de las tiendas las muestran. El juego no mide a nadie.
