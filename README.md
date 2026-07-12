# Claude Powers

<div align="center">
  <a href="https://www.npmjs.com/package/@claude-powers/slash-commands">
    <img src="https://badge.fury.io/js/@claude-powers%2Fslash-commands.svg" alt="npm version">
  </a>
  <a href="https://opensource.org/licenses/MIT">
    <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT">
  </a>
</div>

<div align="center">
  <h3>Un set de skills listas para usar en Claude Code</h3>
  <p>Analisis de codigo, generacion de tests, revision, seguridad y flujo de git</p>
</div>

---

## Que es esto

Claude Powers es un paquete npm (`@claude-powers/slash-commands`) que instala un conjunto de skills en tu proyecto para usarlas dentro de Claude Code.

Importante para entender el alcance: las skills son archivos Markdown (`SKILL.md`) con instrucciones para el agente, mas archivos de configuracion JSON. No son analizadores ni herramientas ejecutables por su cuenta. Cuando invocas una skill (por ejemplo `/find-bugs`), el agente de Claude Code lee esas instrucciones y esa config, y realiza el trabajo. Los ejemplos de salida y las metricas que aparecen mas abajo son ilustrativos del tipo de reporte que produce el agente, no cifras garantizadas ni medidas.

## Instalacion

Requiere Node.js >= 14. No tiene dependencias.

Instalar el paquete y luego copiar las skills al `.claude/` de tu proyecto:

```bash
# En tu proyecto
npm install @claude-powers/slash-commands
npx claude-powers install
```

Tambien funciona sin instalar el paquete de forma permanente:

```bash
npx @claude-powers/slash-commands install
```

O de forma global:

```bash
npm install -g @claude-powers/slash-commands
# desde la raiz del proyecto donde quieres las skills
claude-powers install
```

El instalador copia cada skill a `.claude/skills/<nombre>/SKILL.md` y sus configs a `.claude/`. No sobrescribe archivos de config que ya existan, asi que puedes personalizarlos sin perderlos al reinstalar.

Si trabajas desde un clon del repositorio, puedes ejecutar el instalador directamente:

```bash
node scripts/install.js            # instala en el cwd
node scripts/install.js --dry-run  # muestra que haria sin escribir nada
node scripts/install.js --help     # ayuda
```

### Verificar

```bash
claude-powers version   # imprime la version del paquete
claude-powers help      # lista comandos y skills
```

Los alias `--version` / `-v` y `--help` / `-h` tambien funcionan.

## Skills disponibles

Una vez instaladas, las invocas como slash commands dentro de Claude Code.

### Super Powers

| Skill | Descripcion |
|-------|-------------|
| `/generate-tests` | Genera tests automaticos buscando maximizar cobertura |
| `/fix-bugs` | Detecta y corrige bugs |
| `/performance-turbo` | Optimizacion de rendimiento |
| `/security-fortress` | Escaneo de seguridad y proteccion frente a vulnerabilidades |
| `/explain-code` | Explica el codigo paso a paso, como un profesor |

### Skills base

| Skill | Descripcion |
|-------|-------------|
| `/find-bugs` | Busca patrones comunes de bugs en el codigo fuente |
| `/find-unused-code` | Detecta codigo, variables, funciones e imports sin uso |
| `/auto-commit` | Genera commits con descripciones basadas en los cambios detectados |
| `/create-pr` | Crea pull requests con descripciones y analisis de cambios |
| `/code-review` | Revision de codigo con analisis de calidad, seguridad y arquitectura |

Cada skill tiene un archivo de configuracion propio en `.claude/<skill>-config.json` (por ejemplo `find-bugs-config.json`, `code-review-config.json`) que define reglas, severidad y exclusiones.

## Uso

Invoca las skills directamente en Claude Code. Aceptan la ruta a analizar y flags opcionales:

```
/find-bugs
/find-bugs src/components --types=react --severity=high

/find-unused-code
/find-unused-code src/ --types=variables,functions --severity=medium

/code-review
/code-review src/ --aspects=security,quality --severity=strict

/auto-commit
/create-pr --type=feature --reviewers=@team
```

Ejemplos de las Super Powers:

```
/generate-tests src/components/UserProfile.tsx --coverage=95%
/fix-bugs --types=memory-leaks,null-pointers --confidence=high
/performance-turbo --target=web --budget=strict
/security-fortress --compliance=gdpr,owasp --harden=paranoid
/explain-code src/algorithm.js --level=beginner --diagram=flowchart
```

Como las skills son instrucciones para el agente, los flags orientan el enfoque del analisis; no hay un binario que los parsee de forma estricta.

### Ejemplo de reporte

Salida ilustrativa de `/find-bugs`:

```
CLAUDE POWERS - FIND BUGS REPORT
===================================

RESUMEN:
  High     2
  Medium   5
  Low      8
  Total   15

DETALLE:
src/components/UserForm.tsx
  [HIGH]   Linea 23 - Comparacion con == null
  [MEDIUM] Linea 45 - useEffect sin dependencias

SUGERENCIAS:
  12 correcciones automaticas disponibles
  2 problemas criticos requieren revision manual
```

## Configuracion

Puedes ajustar el comportamiento de cada skill editando su config en `.claude/`. Ejemplo para `find-bugs`:

```json
{
  "severity": "medium",
  "rules": {
    "javascript": true,
    "typescript": true,
    "react": true,
    "node": true
  },
  "exclude": [
    "node_modules",
    "dist",
    "*.test.js"
  ]
}
```

Configuracion avanzada con checks especificos y patrones propios:

```json
{
  "rules": {
    "javascript": {
      "enabled": true,
      "checks": {
        "equalityChecks": true,
        "asyncAwait": true,
        "promiseHandling": true
      }
    }
  },
  "customPatterns": [
    {
      "pattern": "console\\.log\\(",
      "message": "Console.log detectado",
      "severity": "low"
    }
  ]
}
```

Cada una de las 10 skills trae su propio archivo de config con opciones equivalentes.

## Para desarrolladores

### Estructura del proyecto

```
claude-powers/
|- .claude/
|  |- skills/
|  |  |- find-bugs/SKILL.md
|  |  |- find-unused-code/SKILL.md
|  |  |- ... (una carpeta por skill)
|  |- find-bugs-config.json
|  |- code-review-config.json
|  |- ... (un config por skill)
|- scripts/
|  |- install.js        # copia skills y configs al .claude/ del cwd
|- index.js             # CLI (install / version / help)
|- package.json
|- README.md
```

### Scripts de npm

- `npm run install-commands` - alias de `node scripts/install.js`. Funciona.
- `postinstall` - corre el instalador tras `npm install`. Funciona.

Ten en cuenta que algunos scripts declarados en `package.json` estan rotos o son placeholders en el estado actual del repo:

- `npm test` es un placeholder que sale con error a proposito. No hay tests reales.
- `npm run build`, `prepublishOnly` y los scripts `release*` invocan `scripts/build.js`, que no existe. Por lo tanto `npm run build` y `npm publish` fallan tal cual esta el repo.

### Agregar una skill nueva

1. Crea `.claude/skills/<nombre>/SKILL.md` con frontmatter `name` y `description`.
2. Crea su config en `.claude/<nombre>-config.json`.
3. Agrega el nombre del config a la lista `configFiles` en `scripts/install.js`.

### Contribuir

1. Haz un fork del repositorio.
2. Crea una rama: `git checkout -b feature/nueva-skill`.
3. Commitea tus cambios.
4. Abre un Pull Request.

## Licencia

MIT. Ver [LICENSE](./LICENSE) para el detalle completo.
