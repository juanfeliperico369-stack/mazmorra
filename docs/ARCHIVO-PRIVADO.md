# El archivo privado y la mudanza

## El archivo privado
`Mazmorra-Final-PRIVADO.zip` se entrega aparte y **no está en el repositorio**. Trae:

| Archivo | Qué es |
|---|---|
| `mazmorra-final.p12` | La llave con la que se firma la APK |
| `clave.txt` | Su contraseña |
| `LEEME.txt` | Cómo usarla |

Guárdalo en dos lugares y no lo compartas por chat ni correo. Cualquier IA que arme una APK definitiva te lo va a pedir; dáselo solo en una sesión tuya.

## Público y privado
| Queda público | Pasa a privado |
|---|---|
| Página, juego web, descargas | `src/`, `tools/`, `android/`, `escritorio/`, `pruebas/` |
| `LICENSE`, `SECURITY.md`, privacidad | `docs/` completo |

**Pasos:** 1) crea un repositorio privado; 2) copia todo allá con su historia (`git push --mirror`); 3) comprueba que compila; 4) en el público deja solo lo publicado.

**Dos límites:** el juego web se puede leer desde el navegador aunque el repositorio sea privado; y lo que ya estuvo público pudo copiarse. Por eso conviene mudarse **antes** de anunciar.
