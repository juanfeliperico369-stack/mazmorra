# Mazmorra Final · Arte

**Idea rectora:** todo se ve como si alguien de ocho años lo hubiera dibujado con mucho cuidado y alguien mayor lo hubiera iluminado con cariño. Tierno, nunca torpe.

- **Todo sale del código.** No hay imágenes ajenas ni archivos de arte. El único recurso externo es la letra Shantell Sans, con licencia libre OFL (`web/fuentes/OFL.txt`).
- **El trazo:** línea que tiembla, doble pasada, extremos redondos. Tres versiones por figura que se alternan, como en la animación a mano.
- **El color:** rayado de marcador en diagonal, casi nunca relleno plano. El blanco del papel se deja ver.
- **El recorte:** cada figura lleva borde blanco, como una calcomanía recortada. Así se lee sobre cualquier fondo.
- **La profundidad:** los muros se levantan hacia la cámara con perspectiva real, como un libro desplegable.
- **La luz:** el dibujo se ilumina como papel de verdad, sin cambiarlo. Todo en `docs/LUZ.md`.
- **Dos vistas:** cenital al jugar; panorámica por capas en la portada, los capítulos y el final.
- **Un material por mundo:** papel, cera, cartón, marcador, tinta, calco, renglón, cuadrícula, borrador y acuarela. El material manda en la paleta, el fondo y la música.

| Uso | Color |
|---|---|
| Bolígrafo | `#2536a8` |
| Peligro y acción | `#c8202f` |
| Confirmar | `#0f7a6b` |
| Foco y aviso | `#f2c928` |
| Papel | `#fbf8f0` |
| Cartón | `#17171a` con líneas `#6b2430` |

**Música:** una escala por mundo (`esc` en `datos.js`), tempo tranquilo; con enemigos cerca entra un bajo.

**De tus dibujos salieron:** las cartas (nombre, costo, nivel y color), el tablero negro con GO y FIN, los tres mapas, la casa torcida, el pato de dos cabezas, la leona y el corrupto. **Quedaron afuera** los personajes y trajes de marcas ajenas que había en las cartas, y una frase ofensiva: no se pueden publicar.

**Para agregar una figura:** función en `FIG` (`dibujo.js`), en un espacio de −1 a 1, con `forma`, `trazo` y `punto`. El recorte blanco se pone solo.
**Sacar íconos y capturas:** `node tools/iconos.mjs` y `node tools/capturas.mjs`.
