# Llaves, claves y secretos

**Aquí no hay ningún secreto, solo se explica cuáles existen.** Los valores están en el archivo privado que recibiste aparte (`ARCHIVO-PRIVADO.md` dice cuál es).

| Qué | Para qué | Dónde vive | Si se pierde | Si se filtra |
|---|---|---|---|---|
| `mazmorra-final.p12` | Firma la APK y prueba que es tuya | Archivo privado | Las APK directas no se podrán actualizar: habría que desinstalar | Otro podría firmar como tú: saca una llave nueva y avisa |
| `clave.txt` | Abre la llave anterior | Archivo privado | Igual que perder la llave | Igual |
| Cuentas de Google, Steam, Epic, Apple | Publicar | Tu gestor de contraseñas, con doble verificación | Soporte de cada tienda | Cambia la clave |
| Id de AdMob y productos de Google Play | Anuncios y compras | Se configuran al armar esa versión | Se copian de la consola | No son secretos, pero no se publican sin necesidad |

**Huella pública (SHA‑256) de la firma original:**
`7E:85:D2:A4:08:30:7C:95:1C:EE:6F:AA:CC:2A:69:13:1B:AD:62:6A:68:73:EF:65:3E:63:B3:8E:3E:99:2A:B9`

**Comprobar una APK:** `apksigner verify --print-certs archivo.apk`

**Secretos para GitHub**, si algún día firma solo: `MAZMORRA_KS_B64` y `MAZMORRA_KS_PASS`. Hoy ninguno hace falta.

**Guarda dos copias** de la llave en lugares distintos, por ejemplo una memoria USB y tu nube con contraseña. Nunca en un repositorio, ni siquiera privado.
