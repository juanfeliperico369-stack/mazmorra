# Instrucciones para agentes (Claude, Codex, Gemini, Antigravity, Cursor…) · Mazmorra Final

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.** Las skills del ecosistema están en `.claude/skills/` y `.agents/skills/`; cómo instalarlas en cada IA: `docs/SKILLS-ECOSISTEMA.md`.

Lee en este orden: `docs/RELEVO.md` (prompt, estado y lo que no se ha probado), `docs/PLAN-VIVO.md` y la skill `mazmorra-desarrollo`.

- **Comprobar (5 segundos):** `npm run construir && npm run prueba`. Las pruebas largas, solo cuando el autor las pida.
- **Ramas:** nadie sube directo a `main`. Rama y PR. Nunca `push --force`. Nunca llaves.
- **Al terminar:** estados en el plan, una línea en `docs/BITACORA.md` y el relevo al día.
