# claude-powers

Paquete npm (`@claude-powers/slash-commands`) que distribuye un set de skills para Claude Code. Un instalador copia las skills y sus configs al directorio `.claude/` del proyecto destino.

## Stack

- Node.js puro (`engines.node >=14`), sin dependencias ni devDependencies.
- Scripts CLI con `fs`/`path` (`index.js`, `scripts/install.js`).
- Las skills son archivos Markdown (`SKILL.md` con frontmatter `name`/`description`), no código ejecutable: definen instrucciones para el agente.
- Publicable a npm (`bin: claude-powers`, `postinstall` corre el instalador).

## Comandos

- `node scripts/install.js` - copia skills y configs a `.claude/` del cwd. Acepta `--help`, `--dry-run`.
- `npm run install-commands` - alias de lo anterior.
- `npx claude-powers install` (o `install-commands`) - mismo instalador vía bin.
- `claude-powers version` / `--version` / `-v` - imprime la versión.
- `claude-powers help` / `--help` / `-h` - ayuda.

Nota sobre comandos rotos o inertes:
- `npm run build`, `prepublishOnly`, `release*` invocan `scripts/build.js`, que **no existe**. `npm run build` y `npm publish` fallan tal cual está el repo.
- `npm test` es un placeholder que sale con error a propósito (no hay tests).

## Estructura

- `index.js` - entry point del CLI (dispatch de `install`/`version`/`help`).
- `scripts/install.js` - copia cada `SKILL.md` y los `*-config.json` al `.claude/` destino (no sobrescribe configs existentes).
- `.claude/skills/<nombre>/SKILL.md` - 10 skills: `find-bugs`, `find-unused-code`, `auto-commit`, `create-pr`, `code-review`, `fix-bugs`, `generate-tests`, `performance-turbo`, `security-fortress`, `explain-code`.
- `.claude/<nombre>-config.json` - config JSON por skill (reglas, severidad, excludes).
- `.claude/settings.local.json` - settings locales de Claude Code (no distribuido; `files` en package.json solo incluye `.claude/`, `scripts/`, `index.js`, README, LICENSE).
- `package.json`, `README.md`, `LICENSE`, `.gitignore`.

## Notas

- El repo está en la rama `feat/migrate-to-skills-format` (sin mergear a la principal). El último commit migró de `.claude/commands/` a `.claude/skills/`.
- El README (jul 2025) está desactualizado: describe formato `.claude/commands/`, una sola `find-bugs-config.json`, y un roadmap que marca `fix-bugs`/`performance-turbo`/etc como futuros cuando ya existen. Tratar el README como marketing, no como referencia técnica.
- Las skills no son analizadores reales: son prompts en Markdown. Las métricas del README (cobertura 90%, reducción de bugs 90%, etc.) son aspiracionales, no salidas verificadas.
- `scripts/install.js` detecta entorno vía las env vars `CLAUDE_ENV` y `CURSOR_ENV` (solo informativo; instala igual si no están).
- No hay `.env` ni secretos en el proyecto. `.gitignore` cubre `node_modules/` y variantes de `.env`.
