# TCAAU — Teoría completa de la Creación Autónoma Absoluta del Universo

**IOM Studio · Edición canónica**  
Construcción formal de la unidad informativa y Teoría Completa de la Creación Autónoma Absoluta del Universo (TCAAU) de Luis Rey García Figueroa.

> Solo el vacío puede crear vacío y solo el universo puede crear universo — y ambos se sostienen precisamente porque no lo logran. Cuando la creación se consuma, lo que aparece no es lo nombrado: es el otro, describiéndose a sí mismo con el nombre de uno.

**Versión de especificación:** IOM v1.10.0 · Esquema 1.1.0  
**Actualización gráfica canónica:** 28 de noviembre de 2026 (16:57)  
**Sitio de referencia:** [iom-studio-1.ai.studio](https://iom-studio-1.ai.studio)

---

## ¿Qué es este repositorio?

Aplicación web interactiva que presenta y **verifica computacionalmente** el núcleo formal de la TCAAU / IOM:

- Exploración del canon (axiomas, definiciones, proposiciones, corolarios y rectificaciones R1–R8)
- Diagrama del teseracto / proyección 2×4 canónica
- Sección de superposición (R8)
- **Verificador combinatorio en vivo** del núcleo (78 nodos, 390 candidatos, 39 pares `mirrorOf`)
- Acción del grupo $G \cong (\mathbb{Z}_2)^3$ sobre las 8 configuraciones
- Auditoría de invariancia y control negativo

El corpus se organiza en dos estratos canónicos + investigaciones, sin contenedor exterior.

### Núcleo formal (resumen)

| Elemento | Cantidad / estructura |
|----------|-----------------------|
| Nodos | 78 (13 tríadas × 2 fases × 3 posiciones) |
| Candidatos dirigidos | 390 |
| Pares `mirrorOf` | 39 (26 laterales + 13 de centro / eigenformas) |
| Relaciones | `mirrorOf` · `creates` · `none` |
| Grupo operativo | $G \cong (\mathbb{Z}_2)^3$ (orden 8) |
| Configuraciones | T1 … T8 |

Cadena de constitución de la unidad informativa:

```
vacío informativo → distinción → relación → integración → transformación → unidad informativa autocontenida
```

Cinco perspectivas internas: **Individualidad · Dualidad · Totalidad · Evolución · Involución**.

---

## Estructura del proyecto

```
TCAAU/
├── public/                 # Assets estáticos
├── src/
│   ├── components/         # UI de las secciones
│   │   ├── CanonExplorer.tsx
│   │   ├── CombinatorialVerifierSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SuperpositionSection.tsx
│   │   ├── TesseractDiagramSection.tsx
│   │   └── ...
│   ├── core/
│   │   ├── iomCore.ts      # Núcleo formal verificable (nodos, reglas, grupo G, auditoría)
│   │   └── iomCore.test.ts
│   ├── data/
│   │   └── tcaauContent.ts # Contenido canónico (axiomas, R1–R8, investigaciones…)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── metadata.json
└── .env.example
```

---

## Requisitos

- Node.js 18+ (recomendado 20+)
- npm / pnpm / yarn

---

## Instalación y ejecución

```bash
# Clonar
git clone https://github.com/luisreygarciafigueroa-creator/TCAAU.git
cd TCAAU

# Instalar dependencias
npm install

# Desarrollo (http://localhost:3000)
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview

# Comprobación de tipos
npm run lint
```

### Variables de entorno

Copia `.env.example` a `.env` si necesitas claves (p. ej. Gemini API para capacidades de servidor):

```bash
cp .env.example .env
```

---

## Núcleo verificable (`src/core/iomCore.ts`)

Implementación ejecutable de la especificación canónica:

- Construcción de los 78 nodos
- Evaluador de `creation_rules` (Teorema 3)
- 39 pares `mirrorOf`
- Acción explícita del grupo $G \cong (\mathbb{Z}_2)^3$ sobre {T1…T8}
- Acto **Ver** equivariante e idempotente (D12)
- Equivalencia hexágono–celda (D13)
- Auditoría de invariancia (390/390) y control negativo (389/390)

La sección **CombinatorialVerifier** permite disparar la verificación desde la interfaz.

---

## Contenido canónico principal

- **Núcleo:** Axiomas A1–A8, definiciones D10–D11, proposición P11, corolarios C15–C17, Teoremas 1–11
- **Canon ampliado:** R1–R8 (no-consumación, inversión al consumarse, asimetría del ver, prisión mutua, libertad como nombre, colmena anidada, autonomía absoluta como nombre, coincidencia del mediador)
- **Definiciones nuevas:** D12 (Ver equivariante), D13 (hexágono–celda)
- **Investigaciones e ideas** (§§12–19)

Monografía PDF de referencia disponible en la aplicación (41 páginas).

---

## Tecnologías

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4**
- **Motion** (animaciones)
- **Lucide React** (iconos)
- Plantilla base: Google AI Studio repository template

---

## Relación con el ecosistema IOM

Este repositorio es la presentación interactiva y el verificador del núcleo de la **TCAAU**.  
El marco más amplio (especificación formal, experimentos, cosmología del Mictlán, etc.) se desarrolla en:

- [IOM](https://github.com/luisreygarciafigueroa-creator/IOM) — repositorio principal del marco
- Documentos canónicos: `docs/TCAAU.md`, `docs/TCAAU_RECONSTRUCCION_ACADEMICA.md`, `docs/COSMOLOGIA_DEL_MICTLAN.md`

---

## Autor

**Luis Rey García Figueroa**  
Cuernavaca, Morelos, México

---

## Licencia

El código de la aplicación sigue la licencia de la plantilla de origen (Apache-2.0 en archivos de la UI).  
El contenido filosófico-formal de la TCAAU es obra del autor.

---

*Edición que restituye la imagen del teseracto del 28 de noviembre de 2026 (16:57) — diagrama 2×4 con los juegos directo e inverso en damero y una identidad fija por flecha.*
