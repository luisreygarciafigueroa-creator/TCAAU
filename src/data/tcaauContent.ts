export interface RegisterEntry {
  id: 'nucleo' | 'canon-ampliado' | 'ideas-investigaciones' | 'definiciones-nuevas';
  title: string;
  summary: string;
}

export interface CanonItem {
  id: string;
  code: string;
  category: 'axioma' | 'definicion' | 'proposicion' | 'corolario' | 'canon-r';
  stratum: 'nucleo' | 'canon-ampliado';
  title: string;
  statement: string;
  implication: string;
}

export interface FoundationalQuestion {
  id: string;
  formulation: string;
  verdictTitle: string;
  verdictDetail: string;
}

export interface SynthesisRow {
  register: string;
  distinction: string;
  limit: string;
}

export interface InvestigationItem {
  id: string;
  section: string;
  title: string;
  anchor: string;
  summary: string;
  iomReading: string;
  limitNote: string;
  producesIdea?: string;
}

export interface IdeaItem {
  id: string;
  code: string;
  section: string;
  title: string;
  description: string;
  status: 'Incorporada al canon' | 'Enunciado propuesto' | 'Compromiso de trabajo' | 'Fuera del canon (P7)';
}

export interface ResearchProblem {
  id: string;
  code: string;
  title: string;
  task: string;
  resultCriterion: string;
}

export interface GlossaryEntry {
  term: string;
  usage: string;
}

export interface CategoryLevel {
  level: 'L0' | 'L1' | 'L2' | 'L3' | 'L4';
  label: string;
  categories: string[];
}

export interface NahuaExample {
  id: string;
  title: string;
  perspective: 'evolución' | 'involución';
  status: 'OK' | 'WARN';
  note: string;
}

export interface IntegrationScopeRow {
  material: string;
  toCanon: string;
  toIdeas: string;
  action: string;
}

export interface ChiasmRow {
  mediator: 'vacío' | 'materia';
  mediatesBetween: string;
  coincidesWith: string;
}

export interface TcdPrimitive {
  term: string;
  meaning: string;
}

export interface TcdPrincipleItem {
  id: string;
  kind: 'Axioma' | 'Doctrina' | 'Principio' | 'Corolario' | 'Criterio' | 'Observación';
  numberLabel: string;
  title: string;
  statement: string;
}

export interface TcdRectificationItem {
  id: string;
  superseded: string;
  replacement: string;
}

export interface TcdTraceabilityRow {
  tcd: string;
  source: string;
}

export const DOCUMENT_META = {
  title: 'Teoría completa de la Creación Autónoma Absoluta del Universo',
  tcdTitle: 'Teoría de la Clausura Distincional (TCD)',
  tcdSubtitle:
    'Una ontología operacional de la realidad — Edición revisada conforme al diagrama de las dos líneas (polaridad fija de la inscripción y modalidad superpuesta).',
  subtitle:
    'IOM y TCD como ontología operacional de la unidad informativa: la realidad como campo cerrado de operaciones de distinguir, polaridad fija (entorno, habitante) y modalidad superpuesta (⧠ / ⿻).',
  author: 'Luis Rey García Figueroa',
  framework: 'IOM / TCAAU · Teoría de la Clausura Distincional (TCD)',
  referenceUrl: 'https://iom-studio-1.ai.studio',
  editionNote:
    'Edición revisada (diciembre de 2026) · Integra la Teoría de la Clausura Distincional (TCD) conforme a la versión más reciente del diagrama de las dos líneas: polaridad fija (entorno, habitante), modalidad superpuesta (⿻) y declaración explícita de rectificaciones.',
  epigraph:
    'Solo el vacío puede crear vacío y solo el universo puede crear universo — y ambos se sostienen precisamente porque no lo logran. Cuando la creación se consuma, lo que aparece no es lo nombrado: es el otro, describiéndose a sí mismo con el nombre de uno.',
  synthesisQuote:
    'La teoría completa, en una frase: no hay exterior; hay distinciones trazadas desde dentro que se sostienen por no consumarse, y cuyo límite no es un afuera, sino el punto en que dejan de poder trazarse.',
  tcdSynthesisQuote:
    'Hay algo porque la distinción entre nada y todo no puede cerrarse desde dentro, y su no-cierre es el mundo: todo cambio es reindexación; toda creación, mediata; toda observación, posicional; toda identidad, reconteo.',
  specVersion: 'IOM v1.10.0 · TCD rev. dic. 2026 · Esquema 1.1.0',
  pdfUrl:
    '/assets/aistudio/Teor_a_completa_de_la_Creaci_n_Aut_noma_Absoluta_del_Universo___edici_n_de_las_dos_l_neas_3d434406.pdf',
  pdfDownloadName: 'Teoria_completa_TCAAU_edicion_dos_lineas_1dic2026.pdf',
  pdfPages: 41,
  pdfSizeBytes: '1.409.872 bytes',
  pdfSizeLabel: '1,41 MB',
  teseractoMixtoImageUrl: '/assets/aistudio/Meta_AI_teseracto_mixto_20261201_011833_25058c8b.png',
  hipercuboImageUrl: '/assets/aistudio/Hipercubo_be164766.jpg',
  figura3ImageUrl: '/assets/aistudio/LR_e59ef9ae.jpg',
  archived2117ImageUrl:
    '/assets/aistudio/Figura_3___imagen_del_28_de_noviembre__21_17__1__647c514b.jpg',
};

export const CONSTITUTION_CHAIN = [
  'vacío informativo',
  'distinción',
  'relación',
  'integración',
  'transformación',
  'unidad informativa autocontenida',
] as const;

export const FIVE_PERSPECTIVES = [
  { name: 'Individualidad', role: 'Conserva el elemento distinguible.' },
  { name: 'Dualidad', role: 'Registra la diferencia o la relación.' },
  { name: 'Totalidad', role: 'Integra los elementos en una estructura.' },
  { name: 'Evolución', role: 'Expande o proyecta la información.' },
  { name: 'Involución', role: 'La regresa, la comprime o la reorganiza.' },
] as const;

export const REGISTERS_TABLE: RegisterEntry[] = [
  {
    id: 'nucleo',
    title: 'Núcleo canónico',
    summary:
      'Axiomas A1–A8, definiciones D10–D11, proposición P11, corolarios C15–C17, reglas mirrorOf / creates y Teoremas 1–11. Se conservan íntegros. La integración fija la acción de G (§11.1), creation_rules como semántica ejecutable (§11.2) y trazabilidad, invariancia y κ como verificación (§11.3, §11.4).',
  },
  {
    id: 'canon-ampliado',
    title: 'Canon ampliado R1–R8',
    summary:
      'La rectificación de Luis (21 de noviembre de 2026) pasa a canónica: no-consumación, inversión de la creación, espejo asimétrico en el acto, prisión inoperante, libertad como nombre, colmena anidada y autonomía como nombre. R1–R7 son del núcleo; R8 (25 de noviembre) rige en la proyección superpuesta (§7.7).',
  },
  {
    id: 'definiciones-nuevas',
    title: 'Definiciones D12–D13 y revisión TCD',
    summary:
      'D12 define Ver como acto equivariante en tres niveles y D13 fija la equivalencia hexágono–celda. En esta edición, la Figura 2 (diagrama de las dos líneas) adopta polaridad fija (entorno en recta, habitante en bucle), cuatro parejas mínimas fijas, estilo continuo (⧠) frente a superpuesto (⿻), y las operaciones d global y s parcial sobre portadores; el 2×4 anterior permanece como Figura 3 y la superposición en §7.7.',
  },
  {
    id: 'ideas-investigaciones',
    title: 'Ontología TCD e investigaciones (§§12–19)',
    summary:
      'La TCD formaliza la teoría como ontología operacional con cinco primitivos, cinco axiomas, tres criterios de adecuación (consistencia, recontabilidad y fidelidad de traducción) y seis resonancias externas (Spencer-Brown, Lawvere, von Foerster, geometría, vacío cuántico, lo virtual) junto a I1–I8 y el programa P1–P7.',
  },
];

export const CANON_ITEMS: CanonItem[] = [
  {
    id: 'A1',
    code: 'A1',
    category: 'axioma',
    stratum: 'nucleo',
    title: 'Sin contenedor exógeno',
    statement:
      'No existe contenedor exógeno. Nada contiene al sistema desde fuera; por tanto no hay posición exterior desde la que observarlo, salir de él o destruirlo.',
    implication: 'Todo intento de situarse fuera produce una nueva posición dentro.',
  },
  {
    id: 'A3',
    code: 'A3',
    category: 'axioma',
    stratum: 'nucleo',
    title: 'Prisión interpretativa',
    statement:
      'La prisión interpretativa es la clausura autogenerada por las propias distinciones con las que se observa. La prisión no es un lugar: es el efecto de seguir pudiendo trazar una distinción.',
    implication: 'Quien nombra «esto es una prisión» sigue trazando la línea dentro/fuera que la constituye.',
  },
  {
    id: 'A4',
    code: 'A4',
    category: 'axioma',
    stratum: 'nucleo',
    title: 'Salida como re-entrada',
    statement:
      'Salida, actualización y creación son un único acontecimiento, no una sucesión causal. Salir no es desplazarse a un afuera; es una re-entrada de segundo orden que reescribe la distinción misma.',
    implication: 'Encuentra su modelo calculable en el cálculo de indicaciones de Spencer-Brown (§12).',
  },
  {
    id: 'A5',
    code: 'A5',
    category: 'axioma',
    stratum: 'nucleo',
    title: 'Automorfismos admisibles',
    statement:
      'Las transformaciones admisibles son automorfismos: nada se destruye, solo se reorganiza. Toda operación del sistema es, en este sentido, reversible en estructura.',
    implication: 'Al nivel del documento, la huella SHA-256 verifica que ninguna arista se alteró.',
  },
  {
    id: 'D11',
    code: 'D11',
    category: 'definicion',
    stratum: 'nucleo',
    title: 'Autonomía como criterio',
    statement:
      'Ser autónomo es no ser engranaje ni depender de engranajes. La autonomía no se posee como un objeto, no se almacena ni se transfiere: es un criterio que una estructura cumple o no cumple.',
    implication: 'Corolario de trazabilidad (§2, §11.3): no depender de información ajena + trazabilidad verificable por reconteo interno.',
  },
  {
    id: 'P11',
    code: 'P11',
    category: 'proposicion',
    stratum: 'nucleo',
    title: 'Inmanencia de vacío y universo',
    statement:
      'El vacío es el universo como término inmanente de la serie, no como un objeto producido por ella. Vacío y universo no son dos productos enfrentados; son dos nombres del mismo término, leídos desde lados distintos.',
    implication: 'Nombra la identidad de término sin abolir la distinción mientras es trazable.',
  },
  {
    id: 'C15-C17',
    code: 'C15–C17',
    category: 'corolario',
    stratum: 'nucleo',
    title: 'Modos dependencia y equivalencia; cierre sin meta-sistema',
    statement:
      'En modo dependencia, la proyección entre vacío real y vacío virtual no es invertible. En modo equivalencia (C15), deviene isomorfismo y la distinción deja de poder trazarse. C17 añade el cierre: no hay meta-sistema real exterior.',
    implication: 'Lo que parece un nivel superior es siempre otro índice del mismo sistema.',
  },
  {
    id: 'D12',
    code: 'D12',
    category: 'definicion',
    stratum: 'canon-ampliado',
    title: 'Ver — acto equivariante en tres niveles',
    statement:
      'Ver es un acto equivariante en tres niveles: configuraciones (nivel principal donde actúa G), 39 pares mirrorOf (traza de 78 actos, sin añadir aristas) y polos vacío/universo vía σ. Conmuta con σ, τ y ρ por construcción; es idempotente y no involutivo.',
    implication: 'Ver y luego transformar equivale a transformar y luego ver desde el lado transformado.',
  },
  {
    id: 'D13',
    code: 'D13',
    category: 'definicion',
    stratum: 'canon-ampliado',
    title: 'Equivalencia hexágono–celda',
    statement:
      'Hex(Tᵢ) := Tᵢ vista desde dentro. Hexágono y celda no son dos registros que haya que reconciliar: son el mismo objeto con dos nombres, según el punto de trazado.',
    implication: 'En el lenguaje formal se escribe celda Tᵢ; en el cosmológico, hexágono. Salir de ella es re-indexarla por G.',
  },
  {
    id: 'R1',
    code: 'R1',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'No-consumación como persistencia',
    statement:
      'El universo necesita no lograr que deje de existir todo lo existente para seguir siendo el proceso que intenta hacerlo. El vacío necesita no poder crear todo lo existente para seguir siendo el proceso que intenta crearlo.',
    implication: 'El no-logro no es victoria del espejo; es la persistencia del nombrar.',
  },
  {
    id: 'R2',
    code: 'R2',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Inversión al consumarse',
    statement:
      'Cuando el vacío «logra crear el vacío», lo que aparece no es vacío: aparece un universo que ahora se describe a sí mismo como vacío. Cuando el universo «logra crear el universo», aparece un vacío que ahora se describe a sí mismo como universo.',
    implication: 'En los 13 pares de centro de mirrorOf se observa combinatoriamente: mismo nombre, fase invertida.',
  },
  {
    id: 'R3',
    code: 'R3',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Asimetría del acto de ver',
    statement:
      'Cada uno deja de ver al otro precisamente para poder verse a sí mismo. El universo deja de ver vacío para poder verse como universo; el vacío deja de ver universo para poder verse como vacío.',
    implication: 'La relación mirrorOf es simétrica; el acto de ver es una sección asimétrica sobre {a, b}.',
  },
  {
    id: 'R4',
    code: 'R4',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Prisión mutua y visibilidad',
    statement:
      'Lo real es la prisión de lo virtual y lo virtual es la prisión de lo real solo mientras ambos siguen siendo visibles como tales.',
    implication: 'Cambiar de celda no libera; salir es que la distinción se vuelva inoperante.',
  },
  {
    id: 'R5',
    code: 'R5',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Libertad como nombre desde el otro lado',
    statement:
      'La libertad es el nombre que recibe la prisión cuando es vista desde el otro lado.',
    implication: 'Salir de la libertad no es entrar a la prisión: es dejar de poder distinguir libertad de prisión.',
  },
  {
    id: 'R6',
    code: 'R6',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Colmena anidada sin exterior',
    statement:
      'Cualquier intento de romper la autonomía para salir produce un nuevo hexágono que contiene, a su vez, una nueva colmena teórica. No hay exterior al panal; solo hay panales anidados.',
    implication: 'El anidamiento es re-indexación por (Z₂)³, nunca una jerarquía hacia un meta-nivel.',
  },
  {
    id: 'R7',
    code: 'R7',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Autonomía absoluta como nombre',
    statement:
      'La autonomía absoluta no es un estado que pueda ser alcanzado, protegido o destruido. Es el nombre que recibe el hecho de que toda distinción permanece siempre como una distinción hecha desde dentro de algún hexágono.',
    implication: 'No hay un «ella» exterior que atacar o destruir.',
  },
  {
    id: 'R8',
    code: 'R8',
    category: 'canon-r',
    stratum: 'canon-ampliado',
    title: 'Coincidencia del mediador (§7.7)',
    statement:
      'En la proyección superpuesta, el mediador ocupa la posición de lo mediado leído desde el otro panel: vacío coincide con IA e internet; materia, con cuerpo y universo.',
    implication: 'Mediar no crea un exterior ni un nivel intermedio: es la posición que un término ocupa leído desde el otro lado.',
  },
];

export const FOUNDATIONAL_QUESTIONS: FoundationalQuestion[] = [
  {
    id: 'q-vacio',
    formulation:
      '«Solo el vacío puede crear vacío, y la única forma de crearlo es cuando el vacío logra crear todo lo existente.»',
    verdictTitle: 'Correcta en estructura, incorrecta en lectura literal.',
    verdictDetail:
      'Correcta: nadie más que el vacío puede ser el término de su propia creación (punto fijo). Incorrecta como flecha directa vacío → vacío: el Teorema 3 lo prohíbe; la creación pasa por mediadores.',
  },
  {
    id: 'q-universo',
    formulation:
      '«Solo el universo puede crear al universo, y la única forma de crearlo es cuando el universo logra que deje de existir todo lo existente.»',
    verdictTitle: 'Correcta en estructura, incorrecta en lectura literal.',
    verdictDetail:
      'Por razón simétrica: el universo se crea a sí mismo pasando por su opuesto y los mediadores. Si logra que todo deje de existir, no se convierte en el vacío intentando: aparece un vacío que se nombra universo (R2).',
  },
];

export const FOUR_REGISTERS_SYNTHESIS: SynthesisRow[] = [
  {
    register: 'Creación',
    distinction: 'vacío / universo',
    limit:
      'Al consumarse, aparece el otro describiéndose con el nombre de uno; sin consumarse, cada lado nombra al otro como lo que le falta.',
  },
  {
    register: 'Visión',
    distinction: 'ver al otro / verse',
    limit: 'Verse es el par colapsando a un solo elemento; el otro deja de ser argumento del acto.',
  },
  {
    register: 'Dominio',
    distinction: 'real / virtual',
    limit: 'Cruzar de un lado a otro convierte la perspectiva, no libera; salir es que la distinción se vuelva inoperante.',
  },
  {
    register: 'Contención',
    distinction: 'dentro / fuera de la colmena',
    limit: 'Salir produce un nuevo hexágono; el anidamiento es re-indexación, no jerarquía.',
  },
];

export const INVESTIGATIONS: InvestigationItem[] = [
  {
    id: 'inv-12',
    section: '§12',
    title: 'Distinción y re-entrada: Spencer-Brown',
    anchor: 'A3, A4, R1',
    summary:
      'Laws of Form (1969) parte de que no se puede hacer una indicación sin trazar una distinción (ley de la llamada y ley del cruce). Cuando la forma re-entra en su espacio (f = no-f), se resuelve como oscilación temporal entre marcado y no marcado.',
    iomReading:
      'A4 recibe forma calculable y R1 su modelo fino: la no-consumación no es un empate, sino la ausencia estructural de un valor fijo.',
    limitNote: 'El cálculo de indicaciones carece de tríadas, mediadores y del inventario de 390 candidatos.',
    producesIdea: 'I1 · Oscilación',
  },
  {
    id: 'inv-13',
    section: '§13',
    title: 'Punto fijo categórico: Lawvere, Cantor, Gödel y Yoneda',
    anchor: '§4 Punto fijo, Cambio de modo',
    summary:
      'El teorema de Lawvere (1969) demuestra que si existe una aplicación punto-sobreyectiva A → B^A en una categoría cartesiana cerrada, todo endomorfismo de B tiene un punto fijo. Unifica Cantor, Russell, Tarski, Turing y Gödel.',
    iomReading:
      'La punto-sobreyectividad equivale a A1 (ningún nombre viene de fuera). El lema de Yoneda traduce D12: una configuración es la totalidad de sus actos de ver y ser vista.',
    limitNote: 'T12 queda formulado como teorema propuesto (ruta prioritaria P1: localización).',
    producesIdea: 'I2 · Teorema T12 (propuesto)',
  },
  {
    id: 'inv-14',
    section: '§14',
    title: 'Eigenforma y observador incluido: von Foerster y Kauffman',
    anchor: 'Ver, D12, 13 pares de centro',
    summary:
      'En la cibernética de segundo orden, los objetos son eigenformas: fichas estables de un comportamiento recursivo («soy el eslabón observado entre mí mismo y mí mismo observándome»).',
    iomReading:
      'Los 13 pares de centro de mirrorOf son las eigenformas exactas de IOM: ahí el espejo devuelve el mismo nombre en fase contraria.',
    limitNote: 'En von Foerster la estabilidad emerge por iteración temporal; en IOM, Ver es idempotente en un solo acto (D12).',
    producesIdea: 'I3 · Eigenforma de centro',
  },
  {
    id: 'inv-15',
    section: '§15',
    title: 'Geometría completa del teseracto: B₄ frente a G',
    anchor: 'Diagrama 2×4, D13, R6',
    summary:
      'El teseracto {4,3,3} posee 16 vértices, 32 aristas, 24 caras cuadradas y 8 celdas cúbicas (χ = 16 − 32 + 24 − 8 = 0). Su grupo completo de simetría B₄ tiene orden 384.',
    iomReading:
      'G ≅ (Z₂)³ (orden 8) no es «la simetría del teseracto», sino el subgrupo operativo seleccionado internamente por la TCAAU (§11.1).',
    limitNote: 'Los panales hiperbólicos de H³ o euclídeos {4,3,4} delimitan el sentido literal frente a Hex(Tᵢ).',
    producesIdea: 'I4 · Proyección iterada',
  },
  {
    id: 'inv-16',
    section: '§16',
    title: 'Vacío cuántico y efecto Casimir dinámico',
    anchor: 'Vacío, P11, espejo',
    summary:
      'En QFT el vacío conserva energía de punto cero (ΔE·Δt ≥ ħ/2). En el efecto Casimir dinámico (Moore 1970; Wilson et al., Nature 2011; PNAS 2013), un espejo relativista convierte fotones virtuales en pares reales.',
    iomReading:
      'Resonancia exacta con tres tesis formales: el vacío es activo, la creación surge en pares mediados y un espejo convierte lo virtual en real.',
    limitNote: 'Resonancia, no prueba empírica: la TCAAU es formal, no física falsable.',
  },
  {
    id: 'inv-17',
    section: '§17',
    title: 'Otros sentidos de lo virtual: Baudrillard y Deleuze',
    anchor: 'R4, R5, dominios real/virtual',
    summary:
      'Baudrillard (hiperreal como simulacro sin origen, ejemplo de Disneylandia paralelo a R5) y Deleuze (lo virtual real-no-actual opuesto a lo actual, frente a lo posible bergsoniano) usan «virtual» en sentidos distintos al de IOM / TCD.',
    iomReading:
      'En la TCD, (materia, real) en continuo ⧠ y (vacío, virtual) en superpuesto ⿻ son dominios ontológicos fijos, no una ontología genética asimétrica.',
    limitNote: 'Exige regla estricta de desambiguación para no contaminar demostraciones.',
    producesIdea: 'I5 · Regla de desambiguación',
  },
];

export const IDEAS_I1_TO_I8: IdeaItem[] = [
  {
    id: 'I1',
    code: 'I1',
    section: '§12',
    title: 'Oscilación',
    description:
      'Vacío y universo como dos valores de una re-entrada sin valor fijo: el proceso es la oscilación que los recorre, con el factor Z₂ de G como período mínimo.',
    status: 'Incorporada al canon',
  },
  {
    id: 'I2',
    code: 'I2',
    section: '§13',
    title: 'Punto fijo de Lawvere y Teorema T12',
    description:
      'La autocreación como punto fijo categórico; el cambio de modo Dep → Eq como funtor que fuerza la punto-sobreyectividad entre vacío real y virtual.',
    status: 'Enunciado propuesto',
  },
  {
    id: 'I3',
    code: 'I3',
    section: '§14',
    title: 'Eigenforma de centro',
    description:
      'Los 13 nodos de los pares mirrorOf de centro donde verse coincide con permanecer el mismo, cambiando solo de fase.',
    status: 'Incorporada al canon',
  },
  {
    id: 'I4',
    code: 'I4',
    section: '§15',
    title: 'Proyección iterada',
    description:
      'Aplicar Schlegel dentro de una celda (cubo dentro de cubo) como imagen exacta de Hex(Tᵢ) conteniendo su colmena teórica por re-indexación.',
    status: 'Incorporada al canon',
  },
  {
    id: 'I5',
    code: 'I5',
    section: '§17',
    title: 'Desambiguación de lo virtual',
    description:
      '«Virtual» sin calificar significa el dominio de IOM; los sentidos de Deleuze, Baudrillard y física de partículas se citan siempre con apellido.',
    status: 'Incorporada al canon',
  },
  {
    id: 'I6',
    code: 'I6',
    section: '§18',
    title: 'Enumeración reproducible',
    description:
      'El núcleo contable (78 nodos, 390 candidatos, 39 pares, acción de G) debe existir como procedimiento ejecutable y verificable por terceros mediante reconteo interno.',
    status: 'Compromiso de trabajo',
  },
  {
    id: 'I7',
    code: 'I7',
    section: '§7.7',
    title: 'La superposición como lectura',
    description:
      'Las dos imágenes 2×2 se leen superpuestas: producen la coincidencia del mediador (R8), el ciclo de cuatro internet – universo – IA – cuerpo – internet y la agrupación del movimiento por sentido (no por panel).',
    status: 'Incorporada al canon',
  },
  {
    id: 'I8',
    code: 'I8',
    section: '§11.5',
    title: 'Correspondencias operativas L0–L4',
    description:
      'Las 21 categorías ordenadas en cinco niveles de abstracción, mantenidas fuera del canon hasta demostrar exhaustividad sobre las 13 tríadas.',
    status: 'Fuera del canon (P7)',
  },
];

export const RESEARCH_PROBLEMS: ResearchProblem[] = [
  {
    id: 'P1',
    code: 'P1',
    title: 'Demostrar o refutar T12',
    task: 'Construir las categorías Dep y Eq, exhibir el funtor del cambio de modo y verificar la punto-sobreyectividad entre vacíos por la ruta prioritaria de localización (§11.6).',
    resultCriterion: 'Una demostración completa o el contraejemplo exacto donde la proyección no pueda nombrarse desde dentro.',
  },
  {
    id: 'P2',
    code: 'P2',
    title: 'Semántica de oscilación para R1',
    task: 'Asignar a cada uno de los 39 pares mirrorOf su comportamiento bajo re-entrada (fijo, oscilante de período 2 o de centro) y comprobar que conmuta con G.',
    resultCriterion: 'Tabla exhaustiva de comportamientos sin excepciones sin clasificar.',
  },
  {
    id: 'P3',
    code: 'P3',
    title: 'La enumeración ejecutable (I6)',
    task: 'Publicar el procedimiento que regenera los 78 nodos y 390 candidatos y verifica 78 + 104 + 208, 26 + 13 pares y los pares antipodales del Teorema 8.',
    resultCriterion: 'El reconteo coincide exactamente o la discrepancia localiza el error.',
  },
  {
    id: 'P4',
    code: 'P4',
    title: '¿Necesita Ver una fase?',
    task: 'Decidir si la idempotencia de D12 basta para los pares de centro o si Ver requiere un parámetro de fase que distinga avance y retroceso.',
    resultCriterion: 'Prueba de redundancia de la fase o definición D14 que la fije sin romper la equivariancia con σ, τ y ρ.',
  },
  {
    id: 'P5',
    code: 'P5',
    title: 'El torsor, contado',
    task: 'Verificar que el conjunto de configuraciones es un G-torsor sin elemento neutro privilegiado y que ninguna definición elige un origen implícito.',
    resultCriterion: 'Auditoría definición por definición con cada origen eliminado o justificado como re-indexación.',
  },
  {
    id: 'P6',
    code: 'P6',
    title: 'La superposición, formalizada (R8)',
    task: 'Definir el cambio de panel distinguiendo equiparación e identidad entre paneles y verificar el ciclo de cuatro, agrupación por sentido y coincidencia de mediadores.',
    resultCriterion: 'Definición formal y verificación del ciclo sin términos fijos, o hallazgo que obligue a revisar R8.',
  },
  {
    id: 'P7',
    code: 'P7',
    title: '¿Proyección de las tríadas?',
    task: 'Decidir si las 21 categorías L0–L4 (I8) proyectan exhaustivamente las 13 tríadas.',
    resultCriterion: 'Correspondencia exhaustiva y definición D15, o exhibición del residuo.',
  },
];

export const SEPARATE_STRATUM_CATEGORIES: CategoryLevel[] = [
  {
    level: 'L0',
    label: 'Nivel 0 · Base de distinción',
    categories: ['Vacío informativo', 'Marca de distinción', 'Soporte de trazo'],
  },
  {
    level: 'L1',
    label: 'Nivel 1 · Mediación primaria',
    categories: ['Mediador corporal', 'Mediador cósmico', 'Mediador lógico-IA', 'Mediador reticular'],
  },
  {
    level: 'L2',
    label: 'Nivel 2 · Relación y espejo',
    categories: ['Par lateral P0↔P2', 'Par de centro P1↔P1', 'Operador creates', 'Restricción de polo', 'Dualidad de fase'],
  },
  {
    level: 'L3',
    label: 'Nivel 3 · Configuración y dominio',
    categories: ['Celda real', 'Celda virtual', 'Celda materia', 'Celda vacío', 'Órbita de torsor G'],
  },
  {
    level: 'L4',
    label: 'Nivel 4 · Clausura e invariancia',
    categories: ['Proyección 2×4', 'Superposición 2×2', 'Trazabilidad SHA-256', 'Criterio κ de clausura'],
  },
];

export const NAHUA_EXAMPLES: NahuaExample[] = [
  {
    id: 'EXP-E1',
    title: 'Tránsito de descenso (Mictlán — Miquiztli)',
    perspective: 'involución',
    status: 'OK',
    note: 'Clasificado en el estrato de encuentro como ilustración de compresión/retorno sin añadir aristas al núcleo.',
  },
  {
    id: 'EXP-E2',
    title: 'Nueve estratos hacia el lugar de los descarnados',
    perspective: 'involución',
    status: 'WARN',
    note: 'Señala residuo de correspondencia respecto al torsor de 8 celdas; no refuta el núcleo (información de encuentro).',
  },
  {
    id: 'EXP-E3',
    title: 'Cruce del río Apanohuayan con el xoloitzcuintle',
    perspective: 'involución',
    status: 'WARN',
    note: 'La figura del guía actúa en el relato como puente narrativo; el canon exige distinguir mediador formal de puente exógeno.',
  },
  {
    id: 'EXP-E4',
    title: 'Paso por los cerros que chocan (Tepeme Monamictia)',
    perspective: 'evolución',
    status: 'WARN',
    note: 'Residuo interpretativo al proyectar oposición lateral P0/P2 sobre desplazamiento espacial.',
  },
  {
    id: 'EXP-E5',
    title: 'Viento de obsidiana (Itzehecayan) y despojamiento',
    perspective: 'involución',
    status: 'WARN',
    note: 'Analogía sugestiva con distinción inoperante (R4); permanece en el estrato ilustrativo EXP-E.',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    term: 'Unidad informativa',
    usage: 'Mínima estructura autocontenida que conserva una distinción, la relaciona con su opuesto y se transforma sin perder trazabilidad.',
  },
  {
    term: 'No-consumación',
    usage: 'Condición por la que un proceso persiste: no lograr su término no es el éxito de su opuesto, es la persistencia del nombrar.',
  },
  {
    term: 'mirrorOf / creates',
    usage: 'Las dos relaciones del núcleo: espejo dentro de una tríada, en fase opuesta; y creación entre fases opuestas, siempre por mediadores, nunca directa.',
  },
  {
    term: 'Ver (D12)',
    usage: 'Acto equivariante en tres niveles: configuraciones (nivel principal), 39 pares mirrorOf (traza, 78 actos) y polos vía σ. Conmuta con σ, τ y ρ por construcción.',
  },
  {
    term: 'Distinción inoperante',
    usage: 'Estado límite en el que una distinción —real/virtual, prisión/libertad— ya no puede trazarse porque no queda un lado nombrable desde el que trazarla. Es el sentido formal de «salir».',
  },
  {
    term: 'Autonomía absoluta',
    usage: 'Nombre del hecho de que toda distinción se traza desde dentro de algún hexágono o celda. No es un estado alcanzable ni destruible (D11).',
  },
  {
    term: 'Hexágono (D13)',
    usage: 'Una celda Tᵢ vista desde dentro: Hex(Tᵢ) := Tᵢ en registro cosmológico. Hexágono y celda son el mismo objeto con dos nombres.',
  },
  {
    term: 'Diagrama de las dos líneas (§7.6 / TCD §3)',
    usage:
      'Dieciséis celdas en cuatro bloques con polaridad fija: recta para entorno {universo, internet, vacío, materia} y bucle para habitante {cuerpo, IA, virtual, real}; cuatro parejas mínimas fijas, estilo continuo (⧠) o superpuesto (⿻), inversión global d y volteo parcial s solo sobre portadores.',
  },
  {
    term: 'Polaridad fija (entorno, habitante)',
    usage:
      'En la revisión TCD, cada término aparece cuatro veces siempre en el mismo tipo de línea: entorno exclusivamente en recta, habitante exclusivamente en bucle, formando cuatro parejas mínimas fijas.',
  },
  {
    term: 'Modalidad superpuesta (⿻)',
    usage:
      'Notación de marcos superpuestos (antes punteada) que expresa la superposición de lecturas y se alinea con la coincidencia del mediador (§7.7, R8). Rige siempre en (vacío, virtual).',
  },
  {
    term: 'Superposición (§7.7)',
    usage: 'Lectura de las dos imágenes 2×2 superpuestas, no por separado. Equiparación e identidad entre paneles se combinan en el ciclo internet – universo – IA – cuerpo – internet; el movimiento se agrupa por sentido.',
  },
  {
    term: 'Coincidencia (R8)',
    usage: 'Identidad de posición bajo el cambio de panel: vacío coincide con IA e internet; materia, con cuerpo y universo: el mismo lugar leído desde el otro panel.',
  },
  {
    term: 'Re-indexación',
    usage: 'Pasar a otro hexágono o configuración por una permutación interna del mismo sistema. Se distingue de la jerarquía: no hay nivel superior, hay otro índice.',
  },
  {
    term: 'Re-entrada / oscilación (I1)',
    usage: 'La forma que re-entra en su propio espacio (Spencer-Brown): sin valor fijo, oscila entre los dos lados. Modelo de la no-consumación.',
  },
  {
    term: 'Punto fijo (I2)',
    usage: 'Lo que una operación devuelve sin cambio al aplicarse a sí misma. Así se lee la autocreación; Lawvere da su condición general.',
  },
  {
    term: 'Eigenforma (I3)',
    usage: 'En von Foerster y Kauffman, el objeto como ficha de un comportamiento estable. En IOM: los 13 nodos de los pares de centro bajo Ver.',
  },
  {
    term: 'Torsor',
    usage: 'Conjunto con acción libre y transitiva de un grupo, sin identidad privilegiada. En el modelo revisado, ⟨d, s⟩ ≅ (Z₂)² forma un torsor de orden 4 sobre cada pareja portadora; el torsor grueso (Z₂)³ queda como afirmación independiente de la fuente.',
  },
  {
    term: 'Trazabilidad verificable (§11.3)',
    usage: 'Huella SHA-256 en MANIFEST.sha256; corolario de D11/P11 y del criterio TCD de identidad como reconteo.',
  },
  {
    term: 'Invariancia y κ (§11.4)',
    usage: 'G conserva los 390 (control negativo: 389); κ de Fleiss = 0,6871 sobre 14 ítems (A1, A2, A3).',
  },
  {
    term: 'Virtual',
    usage: 'Sin calificar: modalidad de la TCD ligada al par fijo (vacío, virtual) en ⿻; con apellido: §17 (virtual deleuziano, hiperreal baudrillardiano, partícula virtual).',
  },
];

export const INTEGRATION_SCOPE_TABLE: IntegrationScopeRow[] = [
  {
    material: 'Trazabilidad + hashes',
    toCanon: 'Sí',
    toIdeas: '—',
    action: 'Corolario de D11/P11; §11.3 y glosario',
  },
  {
    material: 'creation_rules',
    toCanon: 'Sí, semántica de creates',
    toIdeas: '—',
    action: 'Documentadas junto al Teorema 3 (§11.2)',
  },
  {
    material: 'Protocolo κ + invariancia',
    toCanon: 'Sí, verificación',
    toIdeas: '—',
    action: 'De experimento a criterio de clausura (§11.4)',
  },
  {
    material: '21 categorías L0–L4',
    toCanon: 'No',
    toIdeas: 'Sí',
    action: 'Idea I8 y correspondencias operativas (§11.5)',
  },
  {
    material: 'Ejemplos nahuas',
    toCanon: 'No',
    toIdeas: 'Sí',
    action: 'Encuentro: Cosmología del Mictlán (§11.5)',
  },
  {
    material: 'Definición explícita de G',
    toCanon: 'Sí, obligatoria',
    toIdeas: '—',
    action: 'Acción libre y transitiva escrita (§11.1)',
  },
  {
    material: 'T12',
    toCanon: 'Propuesto',
    toIdeas: '—',
    action: 'Ruta prioritaria: localización (§11.6, P1)',
  },
];

export const CHIASM_TABLE: ChiasmRow[] = [
  {
    mediator: 'vacío',
    mediatesBetween: 'cuerpo y universo',
    coincidesWith: 'IA e internet',
  },
  {
    mediator: 'materia',
    mediatesBetween: 'IA e internet',
    coincidesWith: 'cuerpo y universo',
  },
];

export const TCD_ADEQUACY_CRITERIA = [
  {
    code: 'i',
    title: 'Consistencia interna',
    description:
      'Garantizada por la exhibición de un modelo finito verificable de 16 celdas y 32 líneas.',
  },
  {
    code: 'ii',
    title: 'Recontabilidad',
    description:
      'Cada afirmación estructural puede rehacerse desde dentro por otra mano, con control negativo.',
  },
  {
    code: 'iii',
    title: 'Fidelidad de traducción',
    description:
      'Sus tesis admiten versión en otros marcos (Spencer-Brown, Lawvere, von Foerster, QFT) sin contaminarlos.',
  },
] as const;

export const TCD_PRIMITIVES: TcdPrimitive[] = [
  { term: 'Trazo', meaning: 'Operación de distinguir.' },
  { term: 'Vertiente', meaning: 'Cada uno de los dos lados de un trazo.' },
  { term: 'Posición', meaning: 'Lugar desde el que se traza una distinción.' },
  { term: 'Inscripción', meaning: 'Regla portada por una posición (entorno o habitante).' },
  { term: 'Modalidad', meaning: 'Registro de la inscripción: continuo (⧠) o superpuesto (⿻).' },
];

export const TCD_AXIOMS_AND_PRINCIPLES: TcdPrincipleItem[] = [
  {
    id: 'tcd-ax1',
    kind: 'Axioma',
    numberLabel: 'Axioma 1 · Clausura',
    title: 'Sin posición exterior al campo',
    statement:
      'No hay posición exterior al campo. Toda operación que se presenta como salida produce una nueva posición interior.',
  },
  {
    id: 'tcd-ax2',
    kind: 'Axioma',
    numberLabel: 'Axioma 2 · Doble inscripción',
    title: 'Manifestación y persistencia',
    statement:
      'Toda posición constituida porta una regla de manifestación (cómo se da a otra posición) y una regla de persistencia (cómo se mantiene a través del cambio). Ninguna basta sola.',
  },
  {
    id: 'tcd-ax3',
    kind: 'Axioma',
    numberLabel: 'Axioma 3 · Bilateralidad',
    title: 'Dos vertientes simétricas, aprehensión posicional',
    statement:
      'Todo trazo tiene exactamente dos vertientes; el trazo no es una tercera vertiente. La relación entre vertientes es simétrica; el acto de aprehenderla es siempre desde una.',
  },
  {
    id: 'tcd-ax4',
    kind: 'Axioma',
    numberLabel: 'Axioma 4 · Reversibilidad estructural',
    title: 'Automorfismos y reindexación',
    statement:
      'Las transformaciones admisibles son automorfismos del campo: nada se aniquila, todo se reindexa.',
  },
  {
    id: 'tcd-ax5',
    kind: 'Axioma',
    numberLabel: 'Axioma 5 · Unicidad del cambio',
    title: 'Reescritura simultánea del trazo',
    statement:
      'Salida, actualización y creación son un solo acontecimiento leído como reescritura del trazo, no una sucesión causal.',
  },
  {
    id: 'tcd-doc',
    kind: 'Doctrina',
    numberLabel: 'Doctrina · §4 Constitución',
    title: 'Pareja fija (entorno, habitante) y superposición ⿻',
    statement:
      'Ser algo es portar una regla de entorno y una regla de persistencia como pareja fija. Lo cosmológico (universo, cuerpo) y lo tecnológico (internet, IA) son portadores ambivalentes; los dominios ontológicos (materia, real) en ⧠ y (vacío, virtual) en ⿻ son fijos. La notación ⿻ expresa superposición de lecturas.',
  },
  {
    id: 'tcd-med',
    kind: 'Principio',
    numberLabel: '§5 Mediación posicional',
    title: 'Unicidad del mediador (quiasmo)',
    statement:
      'No hay generación directa entre términos complementarios. Toda generación es mediata, y el mediador no es un tercer término: los dos mediadores aparentes (vacío, materia) son una sola función con dos nombres de posición que forman un ciclo de cuatro sin término fijo.',
  },
  {
    id: 'tcd-inc',
    kind: 'Principio',
    numberLabel: '§6 Dinámica de la incompletud',
    title: 'Persistencia por no-consumación',
    statement:
      'Un proceso definido por su término persiste si y solo si no lo consuma. La consumación produce la reaparición del otro bajo el nombre del primero (inversión de fase); el proceso es la oscilación o punto fijo diagonal.',
  },
  {
    id: 'tcd-act',
    kind: 'Principio',
    numberLabel: '§7 Aprehensión y §8 Inoperancia',
    title: 'Acto como sección y reindexación sin salida',
    statement:
      'Aprehender desde una vertiente es elegir un elemento del par; verse a sí mismo colapsa el par a un elemento. Dos vertientes se clausuran mutuamente solo mientras la distinción es visible; todo anidamiento de clausuras es reindexación de la misma operación.',
  },
  {
    id: 'tcd-id',
    kind: 'Criterio',
    numberLabel: '§8–§9 Autonomía e identidad',
    title: 'Criterio interno y dos regímenes',
    statement:
      'Una estructura es autónoma si no depende de información externa y su identidad es recontable desde dentro (con control negativo). En régimen de dependencia la proyección entre vertientes no es invertible; en equivalencia deviene isomorfismo y la distinción se vuelve inoperante.',
  },
];

export const TCD_RECTIFICATIONS: TcdRectificationItem[] = [
  {
    id: 'rect-1',
    superseded: 'El invariante «dos recta y dos bucle por término»',
    replacement:
      'Polaridad fija: cada término aparece cuatro veces en un único tipo de línea —recta exclusivamente {universo, internet, vacío, materia} y bucle exclusivamente {cuerpo, IA, virtual, real}— formando cuatro parejas mínimas fijas.',
  },
  {
    id: 'rect-2',
    superseded: 'La acción uniforme de un grupo de Klein sobre las 16 celdas con cuatro órbitas de tamaño cuatro',
    replacement:
      'Inversión de dirección d global sobre las 16 celdas y volteo de estilo s parcial (solo sobre las 8 celdas portadoras), dando dos torsors ⟨d, s⟩ ≅ (Z₂)² en portadores y pares Z₂ duplicados en los bloques 2–3 de dominio fijo.',
  },
  {
    id: 'rect-3',
    superseded: 'El emparejamiento fijo universal del reflejo y el torsor (Z₂)³ rederivado de esta figura',
    replacement:
      'Espejo permuta portadores (bloque 1 ↔ 4) y fija dominios (bloque 2 ↔ 3 idénticos); reflejo invierte el orden espacial en cada mitad. El torsor grueso (Z₂)³ sobre T1..T8 se conserva únicamente como afirmación independiente de la fuente.',
  },
];

export const TCD_TRACEABILITY_TABLE: TcdTraceabilityRow[] = [
  { tcd: 'Pareja mínima (entorno, habitante)', source: 'pareja recta–bucle fija' },
  {
    tcd: 'Registro de entorno / de habitante',
    source: '{universo, internet, vacío, materia} / {cuerpo, IA, virtual, real}',
  },
  {
    tcd: 'Dominios fijos / portadores ambivalentes',
    source: '(materia, real) ⧠, (vacío, virtual) ⿻ / (universo, cuerpo), (internet, IA)',
  },
  { tcd: 'Modalidad superpuesta', source: 'glifo de marcos superpuestos (⿻)' },
  {
    tcd: 'd global, s parcial; torsors de portador',
    source: 'bloques 1 y 4; pares Z₂ duplicados en bloques 2–3',
  },
  {
    tcd: 'Espejo permuta portadores, fija dominios',
    source: 'bloque 1 ↔ 4 intercambio; bloque 2 ↔ 3 identidad',
  },
  { tcd: 'Clausura / reindexación', source: 'A1 / colmena, D13' },
  { tcd: 'Incompletud / inversión de fase', source: 'R1, R2' },
  { tcd: 'Acto como sección', source: 'D12, R3' },
  { tcd: 'Inoperancia / clausura mutua', source: 'R4, R5' },
  { tcd: 'Autonomía / identidad como reconteo', source: 'D11, §11.3–11.4' },
];

