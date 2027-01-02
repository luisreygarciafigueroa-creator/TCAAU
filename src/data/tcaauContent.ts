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
  status:
    | 'Incorporada al canon'
    | 'Cancelada (P1 cancelada)'
    | 'Cancelada como línea pendiente (P3)'
    | 'Fuera del canon · cancelada (P7)';
}

export interface ResearchProblem {
  id: string;
  code: string;
  title: string;
  status: 'Cancelada';
  canceledDate: string;
  task: string;
  resultCriterion: string;
  refutationCriterion: string;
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

export interface CompanionDocument {
  id: string;
  title: string;
  shortTitle: string;
  pages: number;
  unitLabel?: string;
  sizeBytes: string;
  sizeLabel: string;
  url: string;
  downloadName: string;
  scope: string;
}

export interface DisambiguationRule {
  id: string;
  number: number;
  term: string;
  rule: string;
}

export interface TheoreticalResonanceRow {
  framework: string;
  primitive: string;
  fixedPointMechanism: string;
  frontierOrDivergence: string;
  canonicalTranslation: string;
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
  doiLabel: '10.5281/zenodo.24664551',
  doiUrl: 'https://doi.org/10.5281/zenodo.24664551',
  editionNote:
    'Edición principal vigente — En Bloques (Bloque-Diagonal) 2×2 (1 ene. 2027, noche · 2×(2×2) = 8/16 · 64 tarjetas) · Lámina única compuesta (4096×4120 px, 3.425.159 bytes, SHA-256 c3449929…17c13f) acompañada de su análisis MD (46 lín., §§1–6) que deriva la partición de bloques por enunciación: Bloque I (Extensión / lo trazado) = {universo, internet} × {materia, vacío} (Q1 universo, Q2 internet) y Bloque II (Síntesis / la enunciación) = {cuerpo, IA} × {real, virtual} (Q3 cuerpo, Q4 IA), sin cruces entre bloques ni rótulo central. Contiene la diagonal matutina (4/16) y se interseca con la Tetrádica (30 dic., 8/16) exactamente en esa diagonal (partición 4+4+4+4 = 16). Eje H = evolución + recta (→/←), Eje V = involución + bucle (↺/↻); minicubo = interior del teseracto del eje. Incluye suite Python 3 derivada (437 lín., 16.591 bytes, T7-a..T7-f, 1472/1472 mutaciones + 1920/1920 intercambios, Exit Code 0) y nota E-21. Ediciones previas preservadas: Cuádruple Homogénea 2×2 (1 ene. 2027 mañana · 4/16), Tetrádica Matricial (30 dic. 2026 · 8/16), Dos Caras (25 dic. 2026 · 32 conf.) y monografía PDF del 18 dic. 2026 (41 pp.).',
  epigraph:
    'Solo el vacío puede crear vacío y solo el universo puede crear universo — y ambos se sostienen precisamente porque no lo logran. Cuando la creación se consuma, lo que aparece no es lo nombrado: es el otro, describiéndose a sí mismo con el nombre de uno.',
  synthesisQuote:
    'La teoría completa, en una frase: no hay exterior; hay distinciones trazadas desde dentro que se sostienen por no consumarse, y cuyo límite no es un afuera, sino el punto en que dejan de poder trazarse.',
  tcdSynthesisQuote:
    'No hay exterior; hay parejas (entorno, habitante) trazadas desde dentro, cuyo sentido y cuyo registro se voltean independientemente, que se sostienen por no consumarse, cuya creación es siempre mediada, cuyo límite no es un afuera sino el punto en que la distinción deja de poder trazarse, y cuya identidad es reconteo.',
  specVersion: 'IOM/TCD v1.1.0 · Edición en Bloques 2×2 (1 ene. 2027, noche · 2×(2×2) = 8/16 · 64)',
  blocksJan01NightUrl: '/assets/aistudio/IMG_20270101_184305_c3449929.jpg',
  blocksJan01NightDownloadName: 'Diagrama_En_Bloques_2x2_01ene2027_noche.jpg',
  blocksJan01NightSizeBytes: '3.425.159 bytes',
  blocksJan01NightSizeLabel: '3,27 MiB',
  blocksJan01NightDims: '4096×4120 px',
  blocksAnalysisJan01NightUrl:
    '/assets/aistudio/An_lisis_de_la_versi_n_en_bloques__actualizado_0806a337.md',
  blocksAnalysisJan01NightDownloadName: 'Analisis_version_en_bloques_actualizado_01ene2027_noche.md',
  blocksAnalysisJan01NightLines: 46,
  blocksAnalysisJan01NightSizeBytes: '9.855 bytes',
  blocksAnalysisJan01NightSizeLabel: '9,6 KB',
  pythonSuiteBlocksJan01NightUrl: '/assets/aistudio/suite_validacion_bloques_01ene2027_noche.py',
  pythonSuiteBlocksJan01NightDownloadName: 'suite_validacion_bloques_01ene2027_noche.py',
  pythonSuiteBlocksJan01NightLines: 437,
  pythonSuiteBlocksJan01NightSizeBytes: '16.591 bytes',
  pythonSuiteBlocksJan01NightSizeLabel: '16,2 KB',
  homogeneousJan01Url: '/assets/aistudio/IMG_20270101_073638_56f09451.jpg',
  homogeneousJan01DownloadName: 'Diagrama_Cuadruple_Homogeneo_2x2_01ene2027.jpg',
  homogeneousJan01SizeBytes: '2.449.521 bytes',
  homogeneousJan01SizeLabel: '2,34 MiB',
  homogeneousJan01Dims: '3323×3323 px',
  pythonSuiteJan01Url: '/assets/aistudio/suite_validacion_cuadruple_homogenea_01ene2027.py',
  pythonSuiteJan01DownloadName: 'suite_validacion_cuadruple_homogenea_01ene2027.py',
  pythonSuiteJan01Lines: 370,
  pythonSuiteJan01SizeBytes: '14.810 bytes',
  pythonSuiteJan01SizeLabel: '14,5 KB',
  tetradicD1Url: '/assets/aistudio/IMG_20261230_152559_3c5a82ab.jpg',
  tetradicD1DownloadName: 'Diagrama_Tetradico_D1_152559_30dic2026.jpg',
  tetradicD2Url: '/assets/aistudio/IMG_20261230_170456_9442a57e.jpg',
  tetradicD2DownloadName: 'Diagrama_Tetradico_D2_170456_30dic2026.jpg',
  tetradicD3Url: '/assets/aistudio/IMG_20261230_173930_8b144e3a.jpg',
  tetradicD3DownloadName: 'Diagrama_Tetradico_D3_173930_30dic2026.jpg',
  tetradicD4Url: '/assets/aistudio/IMG_20261230_151615_b95a0e76.jpg',
  tetradicD4DownloadName: 'Diagrama_Tetradico_D4_151615_30dic2026.jpg',
  tetradicSynthesisPngUrl: '/assets/aistudio/Epistemolog_a_del_Diagrama_Tetr_dico_2718823c.png',
  tetradicSynthesisPngDownloadName: 'Epistemologia_del_Diagrama_Tetradico_30dic2026.png',
  tetradicAnalysisPdfUrl:
    '/assets/aistudio/AN_LISIS_EPISTEMOL_GICO_Y_ONTOL_GICO_DE_LA_CONFIGURACI_N_TETR_DICA_MATRICIAL_011f4a0b.pdf',
  tetradicAnalysisPdfDownloadName:
    'Analisis_Epistemologico_Ontologico_Configuracion_Tetradica_30dic2026.pdf',
  tetradicAnalysisMdUrl: '/assets/aistudio/An_lisis_de_la_configuraci_n_tetr_dica_98935503.md',
  tetradicAnalysisMdDownloadName: 'Analisis_de_la_configuracion_tetradica_30dic2026.md',
  tetradicGithubBlockMdUrl: '/assets/aistudio/bloque-red-iom-github-2026-12-30_e7b7259c.md',
  tetradicGithubBlockMdDownloadName: 'bloque-red-iom-github-2026-12-30.md',
  pythonSuiteDec30Url: '/assets/aistudio/suite_validacion_tetradica_30dic2026.py',
  pythonSuiteDec30DownloadName: 'suite_validacion_tetradica_30dic2026.py',
  pythonSuiteDec30Lines: 480,
  pythonSuiteDec30SizeBytes: '18.061 bytes',
  pythonSuiteDec30SizeLabel: '17,6 KB',
  dualFaceLadoAUrl: '/assets/aistudio/lado_A_210306e0.jpg',
  dualFaceLadoADownloadName: 'Diagrama_Dos_Caras_Lado_A_25dic2026.jpg',
  dualFaceLadoBUrl: '/assets/aistudio/lado_B_7d101082.jpg',
  dualFaceLadoBDownloadName: 'Diagrama_Dos_Caras_Lado_B_25dic2026.jpg',
  pythonSuiteDec25Url: '/assets/aistudio/suite_validacion_dos_caras_25dic2026.py',
  pythonSuiteDec25DownloadName: 'suite_validacion_dos_caras_25dic2026.py',
  pythonSuiteDec25Lines: 345,
  pythonSuiteDec25SizeBytes: '22.286 bytes',
  pythonSuiteDec25SizeLabel: '21,8 KB',
  dictamenErrataDec15Url:
    '/assets/aistudio/Nota_de_errata_del_dictamen___15_de_diciembre_de_2026_7d4c868f.md',
  dictamenErrataDec15DownloadName: 'Nota_de_errata_del_dictamen_15dic2026.md',
  dictamenErrataDec15Lines: 53,
  dictamenErrataDec15SizeBytes: '3.217 bytes',
  dictamenErrataDec15SizeLabel: '3,1 KB',
  pdfUrl:
    '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_18_de_diciembre_de_2026_85e82479.pdf',
  pdfDownloadName: 'teoria-completa-tcaau_edicion_18dic2026.pdf',
  pdfPages: 41,
  pdfSizeBytes: '1.164.085 bytes',
  pdfSizeLabel: '1,11 MB',
  mainCrossDec18ImageUrl: '/assets/aistudio/IMG_20261218_142018_073929e8.jpg',
  mainCrossDec18DownloadName: 'Diagrama_Canonico_v1.1.0_Inexistencia_18dic2026.jpg',
  pythonSuiteDec18Url:
    '/assets/aistudio/Suite_de_validaci_n_corregida___18-dic-2026_0b2e1362.py',
  pythonSuiteDec18DownloadName: 'suite_validacion_corregida_18dic2026.py',
  pythonSuiteDec18Lines: 145,
  pythonSuiteDec18SizeBytes: '7.486 bytes',
  pythonSuiteDec18SizeLabel: '7,3 KB',
  dec16PdfUrl:
    '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_16_de_diciembre_de_2026_8191210f.pdf',
  dec16PdfDownloadName: 'teoria-completa-tcaau_edicion_16dic2026.pdf',
  dec16PdfPages: 41,
  dec16PdfSizeBytes: '1.147.431 bytes',
  dec16PdfSizeLabel: '1,09 MB',
  mainCrossDec16ImageUrl: '/assets/aistudio/1797483447182_84dfe6f5.jpg',
  mainCrossDec16DownloadName: 'Diagrama_Canonico_v1.1.0_Autoemparejamiento_16dic2026.jpg',
  pythonSuiteDec16Url:
    '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_16-dic-2026_4109aea1.py',
  pythonSuiteDec16DownloadName: 'suite_validacion_autoemparejamiento_16dic2026.py',
  pythonSuiteDec16Lines: 145,
  pythonSuiteDec16SizeBytes: '7.305 bytes',
  pythonSuiteDec16SizeLabel: '7,1 KB',
  ontologicalAnalysisDec16PdfUrl:
    '/assets/aistudio/An_lisis_Ontol_gico_de_la_TCAAU-_Autocreaci_n__Din_micas_de_Clausura_y_Colapso_Especular_en_Sistemas_Sin_Contenedor_Ex_geno_7f6c8d9a.pdf',
  ontologicalAnalysisDec16PdfDownloadName:
    'Analisis_Ontologico_TCAAU_Autocreacion_Clausura_Colapso_16dic2026.pdf',
  ontologicalAnalysisDec16PdfPages: 6,
  ontologicalAnalysisDec16PdfSizeBytes: '165.887 bytes',
  ontologicalAnalysisDec16PdfSizeLabel: '162 KB',
  dec14PdfUrl:
    '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_14_de_diciembre_de_2026__reemitida_20330fa7.pdf',
  dec14PdfDownloadName: 'teoria-completa-tcaau_edicion_14dic2026_reemitida.pdf',
  dec14PdfPages: 41,
  dec14PdfSizeBytes: '1.148.510 bytes',
  dec14PdfSizeLabel: '1,10 MB',
  mainCrossDec14ImageUrl: '/assets/aistudio/IMG_20261214_204247_c1433db3.jpg',
  mainCrossDec14DownloadName: 'Diagrama_Canonico_v1.1.0_Autoemparejamiento_14dic2026.jpg',
  pythonSuiteDec14Url:
    '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_v2_corregida__14-dic-2026_bf863985.py',
  pythonSuiteDec14DownloadName: 'suite_validacion_autoemparejamiento_v2_14dic2026.py',
  pythonSuiteDec14Lines: 144,
  pythonSuiteDec14SizeBytes: '7.284 bytes',
  pythonSuiteDec14SizeLabel: '7,1 KB',
  afternoonDec13PdfUrl:
    '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_13_de_diciembre_de_2026__composici_n_principal_de_la_tarde_024da2a7.pdf',
  afternoonDec13PdfDownloadName: 'teoria-completa-tcaau_composicion_principal_tarde_13dic2026.pdf',
  morningReemissionDec13PdfUrl:
    '/assets/aistudio/Teor_a_completa_TCAAU___reemisi_n_13_de_diciembre_de_2026__tres_involuciones_177c2282.pdf',
  morningReemissionDec13PdfDownloadName:
    'teoria-completa-tcaau_reemision_13dic2026_tres_involuciones.pdf',
  horizontalDec10PdfUrl: '/assets/aistudio/teoria-completa-tcaau_405ca50f.pdf',
  horizontalDec10PdfDownloadName: 'teoria-completa-tcaau_diagrama_horizontal_10dic2026.pdf',
  horizontalDec10PdfPages: 41,
  horizontalDec10PdfSizeBytes: '1.195.332 bytes',
  horizontalDec10PdfSizeLabel: '1,14 MB',
  mainCrossDec13ImageUrl: '/assets/aistudio/1797201317531_c4d56b84.jpg',
  mainCrossDec13DownloadName: 'Diagrama_Canonico_v1.1.0_Composicion_Principal_Tarde_13dic2026.jpg',
  morningCrossDec13ImageUrl: '/assets/aistudio/IMG_20261213_023853_ee1b7e17.jpg',
  morningCrossDec13DownloadName: 'Diagrama_Canonico_v1.1.0_Composicion_Manana_13dic2026.jpg',
  auditReportDec13AfternoonPdfUrl:
    '/assets/aistudio/Informe_de_Auditor_a_T_cnica-_Evaluaci_n_de_Invariantes__Simetr_as_Algebraicas_y_Verificaci_n_Determinista_del_Protocolo_IOM-TCD_v1.1.0_262914af.pdf',
  auditReportDec13AfternoonPdfDownloadName:
    'Informe_Auditoria_Tecnica_Invariantes_V4_IOM_TCD_v1.1.0_13dic2026_tarde.pdf',
  auditReportDec13AfternoonPdfPages: 6,
  auditReportDec13AfternoonPdfSizeBytes: '183.772 bytes',
  auditReportDec13AfternoonPdfSizeLabel: '179 KB',
  pythonSuiteDec13AfternoonUrl:
    '/assets/aistudio/Suite_de_validaci_n___composici_n_principal_de_la_tarde__13-dic-2026_72b98a64.py',
  pythonSuiteDec13AfternoonDownloadName:
    'suite_validacion_composicion_principal_tarde_13dic2026.py',
  pythonSuiteDec13AfternoonLines: 210,
  pythonSuiteDec13AfternoonSizeBytes: '10.634 bytes',
  pythonSuiteDec13AfternoonSizeLabel: '10,4 KB',
  auditReportDec13V110PdfUrl:
    '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_CONSISTENCIA_GEOM_TRICA_DEL_PROTOCOLO_IOM-TCD_v1.1.0_a3ce559d.pdf',
  auditReportDec13V110PdfDownloadName: 'Informe_Auditoria_Tecnica_IOM_TCD_v1.1.0_13dic2026.pdf',
  auditReportDec13V110PdfPages: 5,
  auditReportDec13V110PdfSizeBytes: '144.666 bytes',
  auditReportDec13V110PdfSizeLabel: '141 KB',
  pythonSuiteDec13V110Url: '/assets/aistudio/suite_validaci_n_e113e015.py',
  pythonSuiteDec13V110DownloadName: 'suite_validacion_iom_tcd_v1.1.0_13dic2026.py',
  pythonSuiteDec13V110Lines: 217,
  pythonSuiteDec13V110SizeBytes: '9.767 bytes',
  pythonSuiteDec13V110SizeLabel: '9,5 KB',
  twoLinesPdfUrl:
    '/assets/aistudio/Teor_a_completa_de_la_Creaci_n_Aut_noma_Absoluta_del_Universo___edici_n_de_las_dos_l_neas_3d434406.pdf',
  twoLinesPdfDownloadName: 'Teoria_completa_TCAAU_edicion_dos_lineas_1dic2026.pdf',
  twoLinesPdfPages: 41,
  twoLinesPdfSizeBytes: '1.409.872 bytes',
  twoLinesPdfSizeLabel: '1,41 MB',
  specPdfUrl:
    '/assets/aistudio/ESPECIFICACI_N_T_CNICA-_VERIFICABILIDAD_COMPUTACIONAL_Y_L_GICA_DEL_N_CLEO_INFORMACIONAL_IOM_v1.10.0_-_TCD_410d3133.pdf',
  specPdfDownloadName: 'Especificacion_Tecnica_Verificabilidad_IOM_v1.10.0_TCD.pdf',
  specPdfPages: 10,
  specPdfSizeBytes: '254.115 bytes',
  specPdfSizeLabel: '248 KB',
  positionPdfUrl:
    '/assets/aistudio/Documento_de_Posici_n-_Resonancias_Ontol_gicas__Isomorfismos_y_Fronteras_Inmanentes_de_la_TCD_frente_a_Marcos_Te_ricos_Externos_85f99240.pdf',
  positionPdfDownloadName: 'Documento_de_Posicion_Resonancias_y_Fronteras_TCD.pdf',
  positionPdfPages: 8,
  positionPdfSizeBytes: '211.888 bytes',
  positionPdfSizeLabel: '207 KB',
  dictamenPdfUrl:
    '/assets/aistudio/DICTAMEN_DE_VERIFICACI_N_ONTOL_GICA-_EVALUACI_N_DE_FORMALIZACI_N__INVARIANCIA_Y_TRAZABILIDAD_EJECUTABLE_DEL_SISTEMA_TCD-TCAAU_77b9be4e.pdf',
  dictamenPdfDownloadName: 'Dictamen_de_Verificacion_Ontologica_TCD_TCAAU.pdf',
  dictamenPdfPages: 8,
  dictamenPdfSizeBytes: '214.883 bytes',
  dictamenPdfSizeLabel: '210 KB',
  dictamenAcademicoPdfUrl:
    '/assets/aistudio/DICTAMEN_ACAD_MICO_Y_EVALUACI_N_CR_TICA_DEL_PROGRAMA_DE_INVESTIGACI_N_TCD__IOM_V1.10.0__241cd8f5.pdf',
  dictamenAcademicoPdfDownloadName: 'Dictamen_Academico_Evaluacion_Critica_TCD_IOM_v1.10.0.pdf',
  dictamenAcademicoPdfPages: 8,
  dictamenAcademicoPdfSizeBytes: '211.930 bytes',
  dictamenAcademicoPdfSizeLabel: '207 KB',
  auditReportV1104PdfUrl:
    '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_EVALUACI_N_DE_INVARIANTES_DEL_SISTEMA_IOM_v1.10.4_e49e1913.pdf',
  auditReportV1104PdfDownloadName: 'Informe_Auditoria_Tecnica_IOM_v1.10.4_10dic2026.pdf',
  auditReportV1104PdfPages: 7,
  auditReportV1104PdfSizeBytes: '191.465 bytes',
  auditReportV1104PdfSizeLabel: '187 KB',
  pythonSuiteV1104Url: '/assets/aistudio/suite_validaci_n_horizontal_dc4f35ad.py',
  pythonSuiteV1104DownloadName: 'suite_validacion_horizontal_v1.10.4.py',
  pythonSuiteV1104Lines: 426,
  pythonSuiteV1104SizeBytes: '21.028 bytes',
  pythonSuiteV1104SizeLabel: '21 KB',
  auditReportPdfUrl:
    '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA_E_INTEGRAL-_SISTEMA_IOM_v1.10.0_Y_TEOR_A_DE_LA_CLAUSURA_DISTINCIONAL__TCD__2a47a3f1.pdf',
  auditReportPdfDownloadName: 'Informe_Auditoria_Tecnica_Integral_IOM_v1.10.0_TCD_7dic2026.pdf',
  auditReportPdfPages: 9,
  auditReportPdfSizeBytes: '201.012 bytes',
  auditReportPdfSizeLabel: '196 KB',
  pythonSuiteUrl:
    '/assets/aistudio/Suite-de-Validaci_n-y-Auditor_a-Determinista-IOM-v1.10.0-TCD-corregida_25a919bc.py',
  pythonSuiteDownloadName: 'suite_validacion_iom_v1.10.1_tcd.py',
  pythonSuiteLines: 443,
  pythonSuiteSizeBytes: '18.657 bytes',
  pythonSuiteSizeLabel: '18 KB',
  tcdLatexUrl: '/assets/aistudio/TCD_533bc746.txt',
  tcdLatexDownloadName: 'TCD_edicion_integrada_v1.10.0_R1-R10.tex',
  tcdLatexLines: 799,
  tcdLatexSizeBytes: '43.788 bytes',
  tcdLatexSizeLabel: '43 KB',
  horizontalDiagramDec10ImageUrl: '/assets/aistudio/IMG_20261210_020127_bd6fd9c8.jpg',
  horizontalDiagramDec10DownloadName: 'Diagrama_Canonico_Horizontal_10dic2026.jpg',
  auditReportDec12V110PdfUrl:
    '/assets/aistudio/Informe_de_Auditor_a_Determinista-_Evaluaci_n_y_Validaci_n_T_cnica_del_Sistema_IOM-TCD_v1.1.0_e70c94af.pdf',
  auditReportDec12V110PdfDownloadName: 'Informe_Auditoria_Determinista_IOM_TCD_v1.1.0_12dic2026.pdf',
  auditReportDec12V110PdfPages: 7,
  auditReportDec12V110PdfSizeBytes: '168.597 bytes',
  auditReportDec12V110PdfSizeLabel: '165 KB',
  pythonSuiteDec12V110Url: '/assets/aistudio/suite_validaci_n_d917b1d7.py',
  pythonSuiteDec12V110DownloadName: 'suite_validacion_iom_tcd_v1.1.0_16tarjetas.py',
  pythonSuiteDec12V110Lines: 222,
  pythonSuiteDec12V110SizeBytes: '10.377 bytes',
  pythonSuiteDec12V110SizeLabel: '10 KB',
  verticalCardsDec12ImageUrl: '/assets/aistudio/IMG_20261212_050121_dfb68466.jpg',
  verticalCardsDec12DownloadName: 'Imagen_1_Columna_Vertical_16_Tarjetas_12dic2026.jpg',
  horizontalCardsDec12ImageUrl: '/assets/aistudio/IMG_20261212_004712_f70e29e0.jpg',
  horizontalCardsDec12DownloadName: 'Imagen_2_Cuadricula_Horizontal_16_Tarjetas_12dic2026.jpg',
  tesseractCrossDec11ImageUrl: '/assets/aistudio/IMG_20261211_012037_77158aec.jpg',
  tesseractCrossDec11DownloadName: 'Cruz_4_Teseractos_11dic2026.jpg',
  pytestNoteImageUrl: '/assets/aistudio/note_1210_024826362_ea5a938f.png',
  pytestNoteDownloadName: 'Nota_pytest_test_iom_py_10dic2026.png',
  ciWorkflowNoteImageUrl: '/assets/aistudio/note_1210_024443934_56e4a3db.png',
  ciWorkflowNoteDownloadName: 'Nota_CI_iom_audit_horizontal_yml_10dic2026.png',
  triadicCardsDec7ImageUrl: '/assets/aistudio/IMG_20261207_144142_778e4253.jpg',
  triadicCardsDec7DownloadName: 'Lamina_8_tarjetas_triadicas_3x3_7dic2026.jpg',
  dualCubeColorImageUrl: '/assets/aistudio/figura_2_tabla_color_5dic2026.png',
  dualCubeColorDownloadName: 'Figura_2_tabla_color_anterior_5dic2026.png',
  dualCubeMatrixImageUrl: '/assets/aistudio/1796507028106_21cb82f4.png',
  dualCubeMatrixDownloadName: 'Figura_2_vigente_matriz_16x2_BN_dic2026.png',
  teseractoMixtoImageUrl: '/assets/aistudio/Meta_AI_teseracto_mixto_20261201_011833_25058c8b.png',
  hipercuboImageUrl: '/assets/aistudio/Hipercubo_be164766.jpg',
  figura3ImageUrl: '/assets/aistudio/LR_e59ef9ae.jpg',
  archived2117ImageUrl:
    '/assets/aistudio/Figura_3___imagen_del_28_de_noviembre__21_17__1__647c514b.jpg',
};

export const COMPANION_DOCUMENTS: CompanionDocument[] = [
  {
    id: 'bloques-2x2-01ene-noche',
    title: 'Diagrama en Bloques (Bloque-Diagonal) 2×2 — Q1..Q4 (1 ene. 2027, noche · vigente)',
    shortTitle: 'Lámina en Bloques 2×2 (JPG · 1 ene. noche)',
    pages: 1,
    unitLabel: '4096×4120 px',
    sizeBytes: '3.425.159 bytes',
    sizeLabel: '3,27 MiB',
    url: '/assets/aistudio/IMG_20270101_184305_c3449929.jpg',
    downloadName: 'Diagrama_En_Bloques_2x2_01ene2027_noche.jpg',
    scope: 'Lámina única compuesta (SHA-256 c3449929d7ed…17c13f · MD5 48ba9467…3fa24): dos bloques 2×2 saturados y clausurados sin cruces ni rótulo central (Bloque I Extensión: {universo, internet}×{materia, vacío}; Bloque II Síntesis: {cuerpo, IA}×{real, virtual}; 8/16 pares × 8 = 64 tarjetas). Eje H=evol./recta (→/←), Eje V=invol./bucle (↺/↻); minicubo = interior del teseracto del eje; ver E-21.',
  },
  {
    id: 'analisis-bloques-01ene-noche',
    title: 'Análisis de la versión en bloques del diagrama — §§1–6 (1 ene. 2027, noche · vigente)',
    shortTitle: 'Análisis en Bloques §§1–6 (MD · 1 ene. noche)',
    pages: 1,
    unitLabel: '46 lín. MD',
    sizeBytes: '9.855 bytes',
    sizeLabel: '9,6 KB',
    url: '/assets/aistudio/An_lisis_de_la_versi_n_en_bloques__actualizado_0806a337.md',
    downloadName: 'Analisis_version_en_bloques_actualizado_01ene2027_noche.md',
    scope: 'Documento Markdown de 46 líneas (SHA-256 0806a337feb0…4753ab · MD5 06a694f2…8d1c): inventario verificado (§1), arquitectura bloque-diagonal (§2), partición 4+4+4+4 frente a Diagonal y Tetrádica (§3), tres problemas abiertos (§4), conclusión (§5) y aclaración del autor derivando los bloques según quién puede enunciarse (§6).',
  },
  {
    id: 'suite-python-bloques-01ene-noche',
    title: 'Suite de Validación Determinista — Edición en Bloques 2×2 (1 ene. 2027, noche · 437 lín. · derivada)',
    shortTitle: 'Suite Python Bloques 1 ene. noche (64 · vigente)',
    pages: 1,
    unitLabel: '437 lín. Py',
    sizeBytes: '16.591 bytes',
    sizeLabel: '16,2 KB',
    url: '/assets/aistudio/suite_validacion_bloques_01ene2027_noche.py',
    downloadName: 'suite_validacion_bloques_01ene2027_noche.py',
    scope: 'Script determinista Python 3 derivado de IMG_20270101_184305_c3449929.jpg (SHA-256 966c3e92208f…cfd147c · MD5 ecc80c74…f2033): verifica T7-a (64/64 bloque-diagonal sin rótulo central), T7-b (eje→vector/glifo, cubo=dominio=interior teseracto), T7-c (simetría quiral ↺/↻, copias 4× y redundancia 8→16→64), T7-d (partición exacta 4+4+4+4 frente a Diagonal y Tetrádica), T7-e (equilibrio 16×4, 32/32, vector cruzado por dominio e inversión {Q1,Q4} vs {Q2,Q3}) y T7-f (control negativo: 1472/1472 mutaciones y 1920/1920 intercambios; Exit Code 0).',
  },
  {
    id: 'homogenea-2x2-01ene',
    title: 'Diagrama Cuádruple Homogéneo 2×2 — Q1..Q4 (previa · 1 ene. 2027 mañana)',
    shortTitle: 'Lámina 2×2 Homogénea (JPG · previa 1 ene. AM)',
    pages: 1,
    unitLabel: '3323×3323 px',
    sizeBytes: '2.449.521 bytes',
    sizeLabel: '2,34 MiB',
    url: '/assets/aistudio/IMG_20270101_073638_56f09451.jpg',
    downloadName: 'Diagrama_Cuadruple_Homogeneo_2x2_01ene2027.jpg',
    scope: 'Lámina de la edición previa Cuádruple Homogénea (SHA-256 56f094511c36…19b3dbf · MD5 58b0f92b6138…a968): 4 cruces homogéneas sin rótulo central (Q1 universo–materia, Q2 internet–vacío, Q3 cuerpo–real, Q4 IA–virtual; 64 tarjetas). Biyección diagonal 4/16 contenida íntegramente en la Edición en Bloques de la noche (ver E-20).',
  },
  {
    id: 'suite-python-homogenea-01ene',
    title: 'Suite de Validación Determinista — Cuádruple Homogénea 2×2 (previa · 1 ene. 2027 AM · 370 lín. · derivada)',
    shortTitle: 'Suite Python 1 ene. AM (64 · previa)',
    pages: 1,
    unitLabel: '370 lín. Py',
    sizeBytes: '14.810 bytes',
    sizeLabel: '14,5 KB',
    url: '/assets/aistudio/suite_validacion_cuadruple_homogenea_01ene2027.py',
    downloadName: 'suite_validacion_cuadruple_homogenea_01ene2027.py',
    scope: 'Script determinista Python 3 de la edición previa Cuádruple Homogénea (SHA-256 ff4587e5782b…4905e70 · MD5 1ca81c2649fb…db86): verifica T6-a..T6-f (diagonal 4/16, 832/832 mutaciones y 1920/1920 intercambios; Exit Code 0).',
  },
  {
    id: 'tetradica-sintesis-30dic',
    title: 'Epistemología del Diagrama Tetrádico — Lámina de síntesis (30 dic. 2026)',
    shortTitle: 'Lámina de síntesis Tetrádica (PNG · 30 dic.)',
    pages: 1,
    unitLabel: '2720×1530 px',
    sizeBytes: '4.772.389 bytes',
    sizeLabel: '4,55 MiB',
    url: '/assets/aistudio/Epistemolog_a_del_Diagrama_Tetr_dico_2718823c.png',
    downloadName: 'Epistemologia_del_Diagrama_Tetradico_30dic2026.png',
    scope: 'Infografía de síntesis de la edición tetrádica matricial (30 dic. 2026 · SHA-256 2718823c6c5f…b5b45d10 · MD5 145c3f7af13e…15d088). Glosa divulgativa: no registra las 8 combinaciones ausentes, la repetición 4× sin diferencia ni la migración del vector al sustrato (ver E-19).',
  },
  {
    id: 'tetradica-analisis-pdf-30dic',
    title: 'Análisis Epistemológico y Ontológico de la Configuración Tetrádica Matricial (30 dic. 2026)',
    shortTitle: 'Análisis Tetrádico (PDF · 30 dic.)',
    pages: 5,
    sizeBytes: '138.698 bytes',
    sizeLabel: '135 KB',
    url: '/assets/aistudio/AN_LISIS_EPISTEMOL_GICO_Y_ONTOL_GICO_DE_LA_CONFIGURACI_N_TETR_DICA_MATRICIAL_011f4a0b.pdf',
    downloadName: 'Analisis_Epistemologico_Ontologico_Configuracion_Tetradica_30dic2026.pdf',
    scope: 'Documento PDF de 5 páginas (SHA-256 011f4a0bdb3d…f04af26 · MD5 f134c616e749…160098) con lectura visual y ontológica de las cuatro láminas tetrádicas. Conserva vocabulario externo de glosa y omite señalar la mitad ausente 8/16 y la copia idéntica 4× (ver E-19).',
  },
  {
    id: 'tetradica-analisis-md-30dic',
    title: 'Análisis de la configuración tetrádica matricial: interpretación y alcance epistemológico (30 dic. 2026)',
    shortTitle: 'Análisis crítico Tetrádico (MD · 30 dic.)',
    pages: 1,
    unitLabel: '59 lín. MD',
    sizeBytes: '14.543 bytes',
    sizeLabel: '14,2 KB',
    url: '/assets/aistudio/An_lisis_de_la_configuraci_n_tetr_dica_98935503.md',
    downloadName: 'Analisis_de_la_configuracion_tetradica_30dic2026.md',
    scope: 'Análisis crítico en Markdown (SHA-256 9893550383f8…5d3b01d · MD5 d0ba129e15f2…46a62): documenta el recuento exacto de las 64 tarjetas, la sección diagonal y paridad 8/16, la redundancia 8→16→64, la migración vectorial relación→término→sustrato y la delimitación crítica frente al PDF y la lámina de síntesis (E-19).',
  },
  {
    id: 'tetradica-bloque-github-30dic',
    title: 'Bloque «Red IOM/TCAAU» para el README de GitHub (30 dic. 2026)',
    shortTitle: 'Bloque Red IOM/TCAAU (MD · 30 dic.)',
    pages: 1,
    unitLabel: '9 lín. MD',
    sizeBytes: '1.143 bytes',
    sizeLabel: '1,1 KB',
    url: '/assets/aistudio/bloque-red-iom-github-2026-12-30_e7b7259c.md',
    downloadName: 'bloque-red-iom-github-2026-12-30.md',
    scope: 'Bloque de enlaces cruzados del ecosistema IOM/TCAAU (iom-tcaau.pages.dev, iom-studio-1.ai.studio, iom-studio-tcaau.ai.studio, Hugging Face Space/Dataset y DOI Zenodo) integrado en el README local (SHA-256 e7b7259c284e…2966def · MD5 f0f4090ee10a…9f9ce8).',
  },
  {
    id: 'tetradica-d1-30dic',
    title: 'Diagrama Tetrádico D1 — universo–materia / IA–virtual (30 dic. 2026 · 15:25)',
    shortTitle: 'Lámina Tetrádica D1 (JPG · 30 dic.)',
    pages: 1,
    unitLabel: '2048×1889 px',
    sizeBytes: '563.075 bytes',
    sizeLabel: '550 KB',
    url: '/assets/aistudio/IMG_20261230_152559_3c5a82ab.jpg',
    downloadName: 'Diagrama_Tetradico_D1_152559_30dic2026.jpg',
    scope: 'Lámina cruciforme D1 (SHA-256 3c5a82ab7f1e…2387fbc4 · MD5 788b3578ab09…5135c): H = universo–materia (evol., sólido, recta), V = IA–virtual (invol., punteado, bucle), 4 copias idénticas por brazo, directa izq.(→)/abj.(↺) y especular der.(←)/arr.(↻). Centro de 4 teseractos: V ext. sólido / H ext. punteado, sin rótulo central.',
  },
  {
    id: 'tetradica-d2-30dic',
    title: 'Diagrama Tetrádico D2 — cuerpo–vacío / internet–real (30 dic. 2026 · 17:04)',
    shortTitle: 'Lámina Tetrádica D2 (JPG · 30 dic.)',
    pages: 1,
    unitLabel: '2048×2220 px',
    sizeBytes: '591.366 bytes',
    sizeLabel: '578 KB',
    url: '/assets/aistudio/IMG_20261230_170456_9442a57e.jpg',
    downloadName: 'Diagrama_Tetradico_D2_170456_30dic2026.jpg',
    scope: 'Lámina cruciforme D2 (SHA-256 9442a57e07d9…9f8874f9 · MD5 df49dc959bf2…fe13f): H = cuerpo–vacío (evol., punteado, bucle), V = internet–real (invol., sólido, recta), 4 copias idénticas por brazo, directa der.(↻)/arr.(←) y especular izq.(↺)/abj.(→). Centro de 4 teseractos: V ext. punteado / H ext. sólido, sin rótulo central.',
  },
  {
    id: 'tetradica-d3-30dic',
    title: 'Diagrama Tetrádico D3 — IA–materia / universo–virtual (30 dic. 2026 · 17:39)',
    shortTitle: 'Lámina Tetrádica D3 (JPG · 30 dic.)',
    pages: 1,
    unitLabel: '2048×2220 px',
    sizeBytes: '674.849 bytes',
    sizeLabel: '659 KB',
    url: '/assets/aistudio/IMG_20261230_173930_8b144e3a.jpg',
    downloadName: 'Diagrama_Tetradico_D3_173930_30dic2026.jpg',
    scope: 'Lámina cruciforme D3 (SHA-256 8b144e3aa179…199fb4a · MD5 748c12b4dc86…bfea5): H = IA–materia (evol., sólido, bucle), V = universo–virtual (invol., punteado, recta), 4 copias idénticas por brazo, directa der.(↻)/arr.(←) y especular izq.(↺)/abj.(→). Centro de 4 teseractos: V ext. sólido / H ext. punteado, sin rótulo central.',
  },
  {
    id: 'tetradica-d4-30dic',
    title: 'Diagrama Tetrádico D4 — internet–vacío / cuerpo–real (30 dic. 2026 · 15:16)',
    shortTitle: 'Lámina Tetrádica D4 (JPG · 30 dic.)',
    pages: 1,
    unitLabel: '2048×1889 px',
    sizeBytes: '583.391 bytes',
    sizeLabel: '570 KB',
    url: '/assets/aistudio/IMG_20261230_151615_b95a0e76.jpg',
    downloadName: 'Diagrama_Tetradico_D4_151615_30dic2026.jpg',
    scope: 'Lámina cruciforme D4 (SHA-256 b95a0e76c95e…654ffcd4 · MD5 04e07467944e…8aef9): H = internet–vacío (evol., punteado, recta), V = cuerpo–real (invol., sólido, bucle), 4 copias idénticas por brazo, directa izq.(→)/abj.(↺) y especular der.(←)/arr.(↻). Centro de 4 teseractos: V ext. punteado / H ext. sólido, sin rótulo central.',
  },
  {
    id: 'suite-python-tetradica-30dic',
    title: 'Suite de Validación Determinista — Edición Tetrádica Matricial (previa · 30 dic. 2026 · 480 lín. · derivada)',
    shortTitle: 'Suite Python 30 dic. (64 · previa)',
    pages: 1,
    unitLabel: '480 lín. Py',
    sizeBytes: '18.061 bytes',
    sizeLabel: '17,6 KB',
    url: '/assets/aistudio/suite_validacion_tetradica_30dic2026.py',
    downloadName: 'suite_validacion_tetradica_30dic2026.py',
    scope: 'Script determinista Python 3 de la edición previa Tetrádica Matricial (30 dic. 2026 · SHA-256 8953bc34edb8…25a9cda · MD5 1f3c156d3664…d84d1): verifica T5-a..T5-f sobre D1–D4 (paridad 8/16, vector por sustrato, 768/768 mutaciones y 1920/1920 intercambios; Exit Code 0).',
  },
  {
    id: 'lamina-lado-a-25dic',
    title: 'Diagrama Canónico — Edición Dos Caras: Lado A (previa · 25 dic. 2026 · Cards 1–16)',
    shortTitle: 'Lámina Lado A (previa · 25 dic.)',
    pages: 1,
    unitLabel: '2048×1990 px',
    sizeBytes: '667.904 bytes',
    sizeLabel: '652 KB',
    url: '/assets/aistudio/lado_A_210306e0.jpg',
    downloadName: 'Diagrama_Dos_Caras_Lado_A_25dic2026.jpg',
    scope: 'Lámina de la edición previa Dos Caras Lado A (25 dic. 2026 · SHA-256 210306e06c18…20e9f2 · MD5 3a67c4e8…ee1084): 16 tarjetas autoemparejadas (ejes A-V 1–8 y A-H 9–16), núcleo central sin rótulo con vert. ext. ⿻ / int. ⧠ y horiz. ext. ⧠ / int. ⿻; ind→tot usa →/↺.',
  },
  {
    id: 'lamina-lado-b-25dic',
    title: 'Diagrama Canónico — Edición Dos Caras: Lado B (previa · 25 dic. 2026 · Cards 17–32)',
    shortTitle: 'Lámina Lado B (previa · 25 dic.)',
    pages: 1,
    unitLabel: '2048×2220 px',
    sizeBytes: '605.596 bytes',
    sizeLabel: '591 KB',
    url: '/assets/aistudio/lado_B_7d101082.jpg',
    downloadName: 'Diagrama_Dos_Caras_Lado_B_25dic2026.jpg',
    scope: 'Lámina de la edición previa Dos Caras Lado B (25 dic. 2026 · SHA-256 7d1010828db8…54dd96 · MD5 889be283…d8785): 16 tarjetas autoemparejadas (ejes B-V 17–24 y B-H 25–32), inversión exacta del núcleo de 4 teseractos (vert. ext. ⧠ / int. ⿻ y horiz. ext. ⿻ / int. ⧠) sin rótulo central; ind→tot usa ←/↻.',
  },
  {
    id: 'suite-python-dos-caras-25dic',
    title: 'Suite de Validación Determinista — Edición Dos Caras (previa · 25 dic. 2026 · 345 lín. · derivada)',
    shortTitle: 'Suite Python 25 dic. (32 conf. · previa)',
    pages: 1,
    unitLabel: '345 lín. Py',
    sizeBytes: '22.286 bytes',
    sizeLabel: '21,8 KB',
    url: '/assets/aistudio/suite_validacion_dos_caras_25dic2026.py',
    downloadName: 'suite_validacion_dos_caras_25dic2026.py',
    scope: 'Script determinista Python 3 de la edición previa Dos Caras (SHA-256 203de3471c88…59ac4c2b · MD5 291e3abdf9e1…a7abeb07): verifica T4-a (32 tarjetas, 8 brazos transversales), T4-b (autoemparejamiento, cubo, fase por eje/línea, polaridad por cara), T4-c (16 pares opuestos O + Klein V₄ entre los 4 ejes), T4-d (clausura completa 16/16 × 2), T4-e (equilibrio 8/8/8/8, 16/16, 4/4/4/4 por cara) y T4-f (control negativo: 416/416 mutaciones y 496/496 intercambios; Exit Code 0).',
  },
  {
    id: 'monografia-cruz-18dic',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Última monografía PDF · 18 dic. 2026)',
    shortTitle: 'Monografía TCAAU (PDF · 18 dic.)',
    pages: 41,
    sizeBytes: '1.164.085 bytes',
    sizeLabel: '1,11 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_18_de_diciembre_de_2026_85e82479.pdf',
    downloadName: 'teoria-completa-tcaau_edicion_18dic2026.pdf',
    scope: 'Última monografía PDF publicada (18 dic. 2026 · SHA-256 85e82479412a…0fda07073): promueve como Figura 2 (p. 13 · IMG_20261218_142018_073929e8.jpg) la composición con centro rotulado «inexistencia», adelante arriba y derecha (→/↺) y atrás izquierda y abajo (←/↻), confinamiento {cuerpo, universo}↦{vacío, real} e {IA, internet}↦{materia, virtual} y Klein V₄ = {e, O, V, C}; refiere la versión del 17 dic. (sin rótulo) como Figura 3 en p. 15 (ver erratas E-17 y E-18).',
  },
  {
    id: 'suite-python-v1-1-0-18dic',
    title: 'Suite de Validación Corregida IOM/TCD v1.1.0 — Centro «inexistencia» (previa · 18 dic. 2026 · 145 lín.)',
    shortTitle: 'Suite Python 18 dic. (v1.1.0 · previa)',
    pages: 1,
    unitLabel: '145 lín. Py',
    sizeBytes: '7.486 bytes',
    sizeLabel: '7,3 KB',
    url: '/assets/aistudio/Suite_de_validaci_n_corregida___18-dic-2026_0b2e1362.py',
    downloadName: 'suite_validacion_corregida_18dic2026.py',
    scope: 'Script determinista Python 3 de la edición previa del 18 dic. 2026 (SHA-256 0b2e1362d1ed…c4e92fa): verifica T4-a (16 tarjetas), T4-b (autoemparejamiento, fase por línea, roles y polaridad adelante arriba/derecha), T4-c (Klein V₄ = {e, O, V, C}), T4-d (confinamiento por antípodas 8×2), T4-e (orientación por brazo; centro «inexistencia» en lámina) y T4-f (control negativo: 208/208 mutaciones y 120/120 intercambios detectados; Exit Code 0).',
  },
  {
    id: 'monografia-cruz-16dic',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Edición previa · 16 dic. 2026)',
    shortTitle: 'Monografía TCAAU (previa · 16 dic.)',
    pages: 41,
    sizeBytes: '1.147.431 bytes',
    sizeLabel: '1,09 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_16_de_diciembre_de_2026_8191210f.pdf',
    downloadName: 'teoria-completa-tcaau_edicion_16dic2026.pdf',
    scope: 'Edición previa (16 dic. 2026 · SHA-256 8191210f5b65…cf0189d8): promovía como Figura 2 (p. 13 · 1797483447182_84dfe6f5.jpg) la composición con adelante arriba/izquierda, confinamiento {cuerpo, universo}↦{vacío, real} e {IA, internet}↦{materia, virtual} y la lámina del 14 dic. como Figura 3 (p. 15); ver errata editorial E-16.',
  },
  {
    id: 'suite-python-v1-1-0-16dic',
    title: 'Suite de Validación Determinista IOM/TCD v1.1.0 — Autoemparejamiento (previa · 16 dic. 2026 · 145 lín.)',
    shortTitle: 'Suite Python 16 dic. (v1.1.0 · previa)',
    pages: 1,
    unitLabel: '145 lín. Py',
    sizeBytes: '7.305 bytes',
    sizeLabel: '7,1 KB',
    url: '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_16-dic-2026_4109aea1.py',
    downloadName: 'suite_validacion_autoemparejamiento_16dic2026.py',
    scope: 'Script determinista Python 3 de la edición previa del 16 dic. 2026 (SHA-256 4109aea10ea6…eed5c093b): verifica T4-a..T4-f con polaridad adelante arriba/izquierda y control negativo 208/208 + 120/120 (Exit Code 0).',
  },
  {
    id: 'analisis-ontologico-16dic',
    title: 'Análisis Ontológico de la TCAAU: Autocreación, Dinámicas de Clausura y Colapso Especular en Sistemas Sin Contenedor Exógeno (16 dic. 2026)',
    shortTitle: 'Análisis Ontológico TCAAU (16 dic.)',
    pages: 6,
    sizeBytes: '165.887 bytes',
    sizeLabel: '162 KB',
    url: '/assets/aistudio/An_lisis_Ontol_gico_de_la_TCAAU-_Autocreaci_n__Din_micas_de_Clausura_y_Colapso_Especular_en_Sistemas_Sin_Contenedor_Ex_geno_7f6c8d9a.pdf',
    downloadName: 'Analisis_Ontologico_TCAAU_Autocreacion_Clausura_Colapso_16dic2026.pdf',
    scope: 'Ensayo formal de 6 pp. (16 dic. 2026 · SHA-256 7f6c8d9a2ff1…1880f3307): articula A1–A5, D11–D13, P11, C15–C17, R1–R8 y D12 (equivarianza en G ≅ (Z₂)³) hasta el Diagrama Canónico v1.1.0 (Fig. 2, 16 dic.) y la colmena anidada; nota de errata E-16 en p. 2 (390/390 vs. 3.120/3.120) y p. 6 (citas heredadas del 14 dic.).',
  },
  {
    id: 'nota-errata-dictamen-15dic',
    title: 'Nota de errata — Dictamen técnico de auditoría y verificación algebraica IOM/TCD v1.1.0 (15 dic. 2026)',
    shortTitle: 'Nota de errata del dictamen (15 dic.)',
    pages: 1,
    unitLabel: '53 lín. MD',
    sizeBytes: '3.217 bytes',
    sizeLabel: '3,1 KB',
    url: '/assets/aistudio/Nota_de_errata_del_dictamen___15_de_diciembre_de_2026_7d4c868f.md',
    downloadName: 'Nota_de_errata_del_dictamen_15dic2026.md',
    scope: 'Nota de errata del 15 dic. 2026 (SHA-256 7d4c868f…463abc1) sobre el dictamen acompañado (169.561 B, SHA-256 3fa3be3f…7edd8a): precisa 6 puntos sin alterar [V] del núcleo y V₄ (huella C-1 6f34ce3e… como [R], estabilizador {e, φι} no computado, invariancia 3.120/3.120 con control neg. 389/390, líneas abiertas vigentes §5.2, cancelación formal el 8 dic. 2026 y huellas §5.1 lámina 20d8fd01…acc2d / script bf8639850bdc25a0…fe2d173).',
  },
  {
    id: 'monografia-cruz-14dic',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Edición 14 dic. 2026 · Autoemparejamiento · Fig. 3 previa)',
    shortTitle: 'Monografía TCAAU (Fig. 3 · 14 dic.)',
    pages: 41,
    sizeBytes: '1.148.510 bytes',
    sizeLabel: '1,10 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_14_de_diciembre_de_2026__reemitida_20330fa7.pdf',
    downloadName: 'teoria-completa-tcaau_edicion_14dic2026_reemitida.pdf',
    scope: 'Edición reemitida del 14 dic. 2026 (su lámina IMG_20261214_204247_c1433db3.jpg queda como Figura 3 en p. 15 de la edición del 16 dic.): introduce el autoemparejamiento con fase por línea, confinamiento {IA, cuerpo}↦{vacío, real} e {internet, universo}↦{materia, virtual} y grupo de Klein V₄ = {e, O, V, C} con O (1↔8..4↔5).',
  },
  {
    id: 'suite-python-v1-1-0-14dic',
    title: 'Suite de Validación Determinista IOM/TCD v1.1.0 — Autoemparejamiento v2 corregida (Fig. 3 · 14 dic. 2026 · 144 lín.)',
    shortTitle: 'Suite Python 14 dic. (v1.1.0 · Fig. 3)',
    pages: 1,
    unitLabel: '144 lín. Py',
    sizeBytes: '7.284 bytes',
    sizeLabel: '7,1 KB',
    url: '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_v2_corregida__14-dic-2026_bf863985.py',
    downloadName: 'suite_validacion_autoemparejamiento_v2_14dic2026.py',
    scope: 'Script determinista Python 3 de la versión del 14 dic. 2026 (Fig. 3 · SHA-256 bf8639850bdc25a0…fe2d173): verifica T4-a..T4-f con 208/208 mutaciones y 120/120 intercambios detectados y Exit Code 0.',
  },
  {
    id: 'monografia-cruz-13dic-tarde',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Edición 13 dic. 2026 · Composición Principal de la Tarde · archivada §7.6.5)',
    shortTitle: 'Monografía TCAAU (arch. · 13 dic. tarde)',
    pages: 41,
    sizeBytes: '1.152.750 bytes',
    sizeLabel: '1,10 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_13_de_diciembre_de_2026__composici_n_principal_de_la_tarde_024da2a7.pdf',
    downloadName: 'teoria-completa-tcaau_composicion_principal_tarde_13dic2026.pdf',
    scope: 'Edición archivada en §7.6.5 tras el 14 dic. 2026: presentaba la Fig. 2 del 13 dic. tarde (1797201317531_c4d56b84.jpg, p. 13) con pares cruzados, fase por dominio, polaridad por brazo y grupo de Klein V₄ = {e, M, I, D}; ver errata E-15 en p. 14.',
  },
  {
    id: 'informe-auditoria-v1-1-0-13dic-tarde',
    title: 'Informe de Auditoría Técnica: Evaluación de Invariantes, Simetrías Algebraicas y Verificación Determinista IOM-TCD v1.1.0 (13 dic. tarde)',
    shortTitle: 'Auditoría Invariantes V₄ (13 dic. tarde)',
    pages: 6,
    sizeBytes: '183.772 bytes',
    sizeLabel: '179 KB',
    url: '/assets/aistudio/Informe_de_Auditor_a_T_cnica-_Evaluaci_n_de_Invariantes__Simetr_as_Algebraicas_y_Verificaci_n_Determinista_del_Protocolo_IOM-TCD_v1.1.0_262914af.pdf',
    downloadName: 'Informe_Auditoria_Tecnica_Invariantes_V4_IOM_TCD_v1.1.0_13dic2026_tarde.pdf',
    scope: 'Auditoría integral v1.1.0 (13 dic. tarde): formaliza el grupo de Klein V₄ = {e, M, D, I} sobre 4 órbitas × 4 tarjetas, la equivalencia V ↔ H (1↔15..8↔10), los Estratos 1–2 a lo largo de 38 fuentes y consolida 4 suites Python con Exit Code 0.',
  },
  {
    id: 'suite-python-v1-1-0-13dic-tarde',
    title: 'Suite de Validación Determinista IOM/TCD v1.1.0 — Composición Principal de la Tarde (arch. · 13 dic. 2026 · 210 lín.)',
    shortTitle: 'Suite Python Tarde (arch. · 13 dic.)',
    pages: 1,
    unitLabel: '210 lín. Py',
    sizeBytes: '10.634 bytes',
    sizeLabel: '10,4 KB',
    url: '/assets/aistudio/Suite_de_validaci_n___composici_n_principal_de_la_tarde__13-dic-2026_72b98a64.py',
    downloadName: 'suite_validacion_composicion_principal_tarde_13dic2026.py',
    scope: 'Script determinista Python 3 de la edición del 13 dic. tarde (archivada §7.6.5 · SHA-256 024da2a7): verifica T4-a..T4-f sobre la composición de pares cruzados del 13 dic. con Exit Code 0.',
  },
  {
    id: 'monografia-cruz-13dic-reemision',
    title: 'Teoría completa TCAAU — Reemisión de la mañana 13 dic. 2026 (archivada · tres involuciones / grupo de Klein)',
    shortTitle: 'Monografía TCAAU (arch. · reemisión 13 dic. mañana)',
    pages: 41,
    sizeBytes: '1.158.051 bytes',
    sizeLabel: '1,10 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___reemisi_n_13_de_diciembre_de_2026__tres_involuciones_177c2282.pdf',
    downloadName: 'teoria-completa-tcaau_reemision_13dic2026_tres_involuciones.pdf',
    scope: 'Reemisión previa de la mañana 13 dic. 2026 (archivada tras la edición principal de la tarde): Fig. 2 = cruz matutina ee1b7e17.jpg (p. 13), Fig. 3 = Disposición Vertical 1–8 (p. 15) y recuento corregido en pp. 14, 16, 17 y 38 a tres involuciones V₄ (E-14).',
  },
  {
    id: 'monografia-cruz-13dic',
    title: 'Teoría completa TCAAU — Emisión inicial del 13 dic. 2026 (archivada · E-14)',
    shortTitle: 'Monografía TCAAU (arch. · 13 dic. inicial)',
    pages: 41,
    sizeBytes: '1.158.124 bytes',
    sizeLabel: '1,10 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_13_de_diciembre_de_2026__composici_n_principal_e87efb7d.pdf',
    downloadName: 'teoria-completa-tcaau_composicion_principal_13dic2026_inicial.pdf',
    scope: 'Emisión inicial de la mañana del 13 dic. 2026 (archivada tras la reemisión de tres involuciones y la composición principal de la tarde; ver errata E-14).',
  },
  {
    id: 'informe-auditoria-v1-1-0-13dic',
    title: 'Informe de Auditoría Técnica: Validación Determinista y Consistencia Geométrica del Protocolo IOM/TCD v1.1.0 (13 dic. mañana)',
    shortTitle: 'Auditoría IOM/TCD v1.1.0 (13 dic. mañana)',
    pages: 5,
    sizeBytes: '144.666 bytes',
    sizeLabel: '141 KB',
    url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_CONSISTENCIA_GEOM_TRICA_DEL_PROTOCOLO_IOM-TCD_v1.1.0_a3ce559d.pdf',
    downloadName: 'Informe_Auditoria_Tecnica_IOM_TCD_v1.1.0_13dic2026.pdf',
    scope: 'Auditoría previa de la mañana 13 dic. 2026: certifica T4-a (clausura dominio→cubo/línea), T4-b (polaridades uniformes → en recta y ccw en bucle) y T4-c (8 pares inversos 1↔6..12↔15) sobre la cruz matutina (0 discrepancias, Exit Code 0).',
  },
  {
    id: 'suite-python-v1-1-0-13dic',
    title: 'Suite de Validación Determinista IOM/TCD v1.1.0 — Composición en Cruz (13 dic. mañana · 217 lín.)',
    shortTitle: 'Suite Python Cruz (arch. · 13 dic. mañana)',
    pages: 1,
    unitLabel: '217 lín. Py',
    sizeBytes: '9.767 bytes',
    sizeLabel: '9,5 KB',
    url: '/assets/aistudio/suite_validaci_n_e113e015.py',
    downloadName: 'suite_validacion_iom_tcd_v1.1.0_13dic2026.py',
    scope: 'Script determinista Python 3 previo (mañana 13 dic. 2026): verifica clausura T4-a, direccionalidad uniforme T4-b e inversión T4-c con 8 pares exactos sobre la cruz matutina (Exit Code 0; referenciada en 262914af.pdf).',
  },
  {
    id: 'informe-auditoria-v1-1-0-12dic',
    title: 'Informe de Auditoría Determinista: Evaluación y Validación Técnica del Sistema IOM/TCD v1.1.0 (12 dic. 2026 · previa)',
    shortTitle: 'Auditoría IOM/TCD v1.1.0 (arch. · 12 dic.)',
    pages: 7,
    sizeBytes: '168.597 bytes',
    sizeLabel: '165 KB',
    url: '/assets/aistudio/Informe_de_Auditor_a_Determinista-_Evaluaci_n_y_Validaci_n_T_cnica_del_Sistema_IOM-TCD_v1.1.0_e70c94af.pdf',
    downloadName: 'Informe_Auditoria_Determinista_IOM_TCD_v1.1.0_12dic2026.pdf',
    scope: 'Dictamen previo (11–12 dic. 2026, anterior a la composición principal del 13 dic.): 16 configuraciones con polaridad dependiente de left_role (T4-b) y pares inversos 1↔8..12↔13.',
  },
  {
    id: 'suite-python-v1-1-0-12dic',
    title: 'Suite de Validación y Auditoría Determinista IOM/TCD v1.1.0 (12 dic. 2026 · previa)',
    shortTitle: 'Suite Python 16 Tarjetas (arch. · 12 dic.)',
    pages: 1,
    unitLabel: '222 lín. Py',
    sizeBytes: '10.377 bytes',
    sizeLabel: '10 KB',
    url: '/assets/aistudio/suite_validaci_n_d917b1d7.py',
    downloadName: 'suite_validacion_iom_tcd_v1.1.0_16tarjetas.py',
    scope: 'Versión previa archivada (12 dic.): dataclass DiagramCard y batería T4-a/T4-b/T4-c con polaridades ←/cw dependientes de rol.',
  },
  {
    id: 'monografia-horizontal-10dic',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Edición Horizontal archivada · 10 dic. 2026)',
    shortTitle: 'Monografía TCAAU (arch. · 10 dic.)',
    pages: 41,
    sizeBytes: '1.195.332 bytes',
    sizeLabel: '1,14 MB',
    url: '/assets/aistudio/teoria-completa-tcaau_405ca50f.pdf',
    downloadName: 'teoria-completa-tcaau_diagrama_horizontal_10dic2026.pdf',
    scope: 'Edición archivada en §7.6.5 (10 dic. 2026): presentaba el Diagrama Canónico Horizontal (8 tarjetas) como Figura 2 (p. 13) y la lámina 3×3 del 9 dic. como Figura 3 (p. 15).',
  },
  {
    id: 'informe-auditoria-v1-10-4',
    title: 'Informe de Auditoría Técnica: Validación Determinista y Evaluación de Invariantes IOM v1.10.4 (10 dic. 2026)',
    shortTitle: 'Auditoría Técnica IOM v1.10.4 (10 dic.)',
    pages: 7,
    sizeBytes: '191.465 bytes',
    sizeLabel: '187 KB',
    url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_EVALUACI_N_DE_INVARIANTES_DEL_SISTEMA_IOM_v1.10.4_e49e1913.pdf',
    downloadName: 'Informe_Auditoria_Tecnica_IOM_v1.10.4_10dic2026.pdf',
    scope: 'Certificación formal IOM v1.10.4: fases T0–T5, R-2, serialización C-1 de payload completo, reglas T4-a..T4-i del Diagrama Horizontal y trampas límite T5.1–T5.7 (ver E-12 sobre eje central de 2 teseractos).',
  },
  {
    id: 'suite-python-horizontal-v1-10-4',
    title: 'Suite Python Determinista IOM v1.10.4 + Diagrama Horizontal (T0–T5)',
    shortTitle: 'Suite Python Horizontal (v1.10.4)',
    pages: 1,
    unitLabel: '426 lín. Py',
    sizeBytes: '21.028 bytes',
    sizeLabel: '21 KB',
    url: '/assets/aistudio/suite_validaci_n_horizontal_dc4f35ad.py',
    downloadName: 'suite_validacion_horizontal_v1.10.4.py',
    scope: 'Script Python 3 sin dependencias externas: ejecuta T0, T2 (3.120/3.120), R-2, C-1 sobre payload completo (SHA-256 b68ae55c…), validate_diagram_cards (T4-a..T4-i) y pruebas de regresión/fuzzing T5.1–T5.7.',
  },
  {
    id: 'monografia-lamina-3x3-8dic',
    title: 'Teoría completa TCAAU — Reemisión archivada con lámina 3×3 como Fig. 2 (8 dic. 2026)',
    shortTitle: 'Monografía TCAAU (arch. · 8 dic.)',
    pages: 41,
    sizeBytes: '1.118.293 bytes',
    sizeLabel: '1,07 MB',
    url: '/assets/aistudio/teoria-completa-tcaau_983a176e.pdf',
    downloadName: 'teoria-completa-tcaau_lamina_3x3_8dic2026_rev.pdf',
    scope: 'Edición previa archivada: promovía la lámina de 8 bloques 3×3 del 7 dic. como Figura 2 (p. 13), p. 14 corregida (E-11 cerrada) y tabla B&N 16×2 como Figura 3 (p. 15).',
  },
  {
    id: 'monografia-tabla-v2',
    title: 'Teoría completa TCAAU — Edición archivada con tabla B&N como Fig. 2 (6 dic. 2026)',
    shortTitle: 'Ed. tabla B&N (6 dic.)',
    pages: 41,
    sizeBytes: '1.222.284 bytes',
    sizeLabel: '1,17 MB',
    url: '/assets/aistudio/teoria-completa-tcaau_1f44ae1d.pdf',
    downloadName: 'teoria-completa-tcaau_fig2_tabla_bn_6dic2026.pdf',
    scope: 'Versión archivada: incorporaba en p. 13 la tabla B&N 16×2 como Figura 2; ver erratas E-1 y E-2 respecto a su p. 14.',
  },
  {
    id: 'informe-auditoria-integral-7dic',
    title: 'Informe de Auditoría Técnica e Integral: Sistema IOM v1.10.0 y TCD (corte 7 dic. 2026)',
    shortTitle: 'Auditoría Técnica Integral (7 dic.)',
    pages: 9,
    sizeBytes: '201.012 bytes',
    sizeLabel: '196 KB',
    url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA_E_INTEGRAL-_SISTEMA_IOM_v1.10.0_Y_TEOR_A_DE_LA_CLAUSURA_DISTINCIONAL__TCD__2a47a3f1.pdf',
    downloadName: 'Informe_Auditoria_Tecnica_Integral_IOM_v1.10.0_TCD_7dic2026.pdf',
    scope: 'Dictamen integral de cierre (7 dic. 2026): núcleo 78/390, FormalRules, T0–T4, C-1 (huella local 6f34ce3e…), grupo H, 8 tarjetas 3×3, erratas E-1..E-10 y cuadro definitivo [V]/[R]/[C].',
  },
  {
    id: 'suite-python-auditoria-v1-10-1',
    title: 'Suite de Validación y Auditoría Determinista IOM v1.10.0 / TCD (Python · v1.10.1)',
    shortTitle: 'Suite Python auditoría (v1.10.1)',
    pages: 1,
    unitLabel: '443 lín. Py',
    sizeBytes: '18.657 bytes',
    sizeLabel: '18 KB',
    url: '/assets/aistudio/Suite-de-Validaci_n-y-Auditor_a-Determinista-IOM-v1.10.0-TCD-corregida_25a919bc.py',
    downloadName: 'suite_validacion_iom_v1.10.1_tcd.py',
    scope: 'Versión anterior (v1.10.1): re-deriva T0, T2 (3.120/3.120, control negativo 389/390), órbitas Klein R-2 y doble pasada C-1 (digest resumen 9b882f5a…).',
  },
  {
    id: 'monografia-tabla',
    title: 'Teoría completa TCAAU — Edición de la tabla anterior (Fig. 2 en color · 5 dic. 2026)',
    shortTitle: 'Ed. tabla anterior (color)',
    pages: 41,
    sizeBytes: '1.228.547 bytes',
    sizeLabel: '1,17 MB',
    url: '/assets/aistudio/Teor_a_completa_TCAAU___edici_n_de_la_tabla_6b9dbf46.pdf',
    downloadName: 'Teoria_completa_TCAAU_edicion_tabla_color_anterior_5dic2026.pdf',
    scope: 'Versión archivada con la Figura 2 anterior en color (4 colores relacionales; B2 y B4 en orden previo).',
  },
  {
    id: 'monografia-html',
    title: 'Copia HTML autónoma del sitio TCAAU (archivo de referencia · 5 dic. 2026)',
    shortTitle: 'Sitio TCAAU (HTML autónomo)',
    pages: 1,
    unitLabel: 'HTML · 1.033 lín.',
    sizeBytes: '2.161.036 bytes',
    sizeLabel: '2,06 MB',
    url: '/assets/aistudio/TCAAU___Teor_a_de_la_Creaci_n_Aut_noma_Absoluta_del_Universo_5161916a.html',
    downloadName: 'TCAAU_sitio_autonomo_referencia_5dic2026.html',
    scope: 'Snapshot HTML de un solo archivo con recursos embebidos (corresponde a la edición previa en color).',
  },
  {
    id: 'monografia',
    title: 'Teoría completa de la Creación Autónoma Absoluta del Universo (Edición de las dos líneas · 1 dic. 2026)',
    shortTitle: 'Monografía TCAAU (1 dic.)',
    pages: 41,
    sizeBytes: '1.409.872 bytes',
    sizeLabel: '1,41 MB',
    url: '/assets/aistudio/Teor_a_completa_de_la_Creaci_n_Aut_noma_Absoluta_del_Universo___edici_n_de_las_dos_l_neas_3d434406.pdf',
    downloadName: 'Teoria_completa_TCAAU_edicion_dos_lineas_1dic2026.pdf',
    scope: 'Edición previa archivada: diagrama de las dos líneas del 1 de diciembre como Figura 2, núcleo A1–R8 y programa §§11–19.',
  },
  {
    id: 'especificacion-tecnica',
    title: 'Especificación Técnica: Verificabilidad Computacional y Lógica del Núcleo Informacional IOM v1.10.0 / TCD',
    shortTitle: 'Especificación Técnica IOM / TCD',
    pages: 10,
    sizeBytes: '254.115 bytes',
    sizeLabel: '248 KB',
    url: DOCUMENT_META.specPdfUrl,
    downloadName: DOCUMENT_META.specPdfDownloadName,
    scope: 'FormalRules (4 predicados Lean 4), catálogo T01–T13, digests SHA-256, L0–L4 (1+4+6+6+4=21) y P1–P7.',
  },
  {
    id: 'documento-posicion',
    title: 'Documento de Posición: Resonancias Ontológicas, Isomorfismos y Fronteras Inmanentes de la TCD frente a Marcos Teóricos Externos',
    shortTitle: 'Documento de Posición TCD',
    pages: 8,
    sizeBytes: '211.888 bytes',
    sizeLabel: '207 KB',
    url: DOCUMENT_META.positionPdfUrl,
    downloadName: DOCUMENT_META.positionPdfDownloadName,
    scope: 'Circuito vectorial de 20 pasos, cortafuegos epistemológico, matriz Spencer-Brown / Lawvere / von Foerster y reglas I5.',
  },
  {
    id: 'dictamen-verificacion',
    title: 'Dictamen de Verificación Ontológica: Evaluación de Formalización, Invariancia y Trazabilidad Ejecutable del Sistema TCD/TCAAU',
    shortTitle: 'Dictamen de Verificación TCD',
    pages: 8,
    sizeBytes: '214.883 bytes',
    sizeLabel: '210 KB',
    url: DOCUMENT_META.dictamenPdfUrl,
    downloadName: DOCUMENT_META.dictamenPdfDownloadName,
    scope: 'Auditoría 78/390, invariancia bajo G, idempotencia pass1=pass2, estratificación tripartita y evaluación del núcleo.',
  },
  {
    id: 'dictamen-academico',
    title: 'Dictamen Académico y Evaluación Crítica del Programa de Investigación TCD (IOM v1.10.0)',
    shortTitle: 'Dictamen Académico Crítico TCD',
    pages: 8,
    sizeBytes: '211.930 bytes',
    sizeLabel: '207 KB',
    url: DOCUMENT_META.dictamenAcademicoPdfUrl,
    downloadName: DOCUMENT_META.dictamenAcademicoPdfDownloadName,
    scope: 'Hoja de ruta de prueba y refutación para P1–P7, bifurcación Dep → Eq para T12 y directivas metodológicas (§6.2).',
  },
  {
    id: 'tcd-latex-audit',
    title: 'Teoría de la Clausura Distincional (TCD) — Edición integrada v1.10.0 (LaTeX auditado)',
    shortTitle: 'TCD auditada v1.10.0 (LaTeX)',
    pages: 17,
    unitLabel: '799 lín. TeX',
    sizeBytes: DOCUMENT_META.tcdLatexSizeBytes,
    sizeLabel: DOCUMENT_META.tcdLatexSizeLabel,
    url: DOCUMENT_META.tcdLatexUrl,
    downloadName: DOCUMENT_META.tcdLatexDownloadName,
    scope: 'Fuente autocontenida con formato canónico C-1 (§9.1), diez rectificaciones R-1 a R-10 y protocolo de verificación T0–T4.',
  },
];

export const CONSTITUTION_CHAIN = [
  'vacío informativo',
  'distinción',
  'relación',
  'integración',
  'transformación',
  'unidad informativa autocontenida',
] as const;

export const FIVE_PERSPECTIVES = [
  {
    code: 'Ind',
    index: 1,
    kind: 'Posicional' as const,
    name: 'Individualidad',
    role: 'Conserva el elemento distinguible en su singularidad discreta (posición 1; P₀ o P₂ en fase).',
  },
  {
    code: 'D',
    index: 2,
    kind: 'Posicional' as const,
    name: 'Dualidad',
    role: 'Registra formalmente la diferencia, interfaz o contraste binario entre polos (posición 2).',
  },
  {
    code: 'Tot',
    index: 3,
    kind: 'Posicional' as const,
    name: 'Totalidad',
    role: 'Integra los elementos distinguidos dentro de una estructura o sistema cerrado (posición 3).',
  },
  {
    code: 'Evol',
    index: 4,
    kind: 'Vectorial' as const,
    name: 'Evolución',
    role: 'Expande o proyecta la información en dirección de flujo de avance.',
  },
  {
    code: 'Invol',
    index: 5,
    kind: 'Vectorial' as const,
    name: 'Involución',
    role: 'Regresa, comprime o reorganiza la información en dirección de flujo de retroceso.',
  },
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
    title: 'Definiciones D12–D13 y revisión TCD vigente',
    summary:
      'D12 define Ver como acto equivariante en tres niveles y D13 fija la equivalencia hexágono–celda. En la versión vigente del diagrama de las dos líneas (§5), las filas de retroceso portadoras conservan el estilo de avance, d es local a cada bloque y s = (1 14)(4 15)(2 13)(3 16) forma dos órbitas de tamaño cuatro.',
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
      'El teorema de Lawvere (1969) se enuncia dentro de una única categoría cartesiana cerrada: si existe A → B^A punto-sobreyectiva, todo endomorfismo de B tiene punto fijo, unificando Cantor, Russell, Tarski, Turing y Gödel (R-6).',
    iomReading:
      'La localización sobre G es una elección de construcción para Dep/Eq, no una corrección a Lawvere. Yoneda aparece como resonancia estructural restringida al inventario finito de 78 actos de Ver (R-8).',
    limitNote: 'Línea T12 (P1) cancelada el 8 dic. 2026 sin demostración [C].',
    producesIdea: 'I2 · Teorema T12 [C]',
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
      'El teseracto {4,3,3} posee 16 vértices, 32 aristas, 24 caras cuadradas y 8 celdas cúbicas (χ = 16 − 32 + 24 − 8 = 0). Su grupo completo B₄ tiene orden 384; en H³ existen exactamente cuatro panales regulares compactos ({5,3,4}, {4,3,5}, {3,5,3}, {5,3,5}).',
    iomReading:
      'G ≅ (Z₂)³ (orden 8) es una decisión operativa de la teoría, no dato de la figura; la línea de identificación canónica 16 ↔ 8 fue cancelada el 8 dic. 2026 [C].',
    limitNote: 'Nada de ello se afirma del espacio físico: D13 traduce el hexágono como celda vista desde dentro.',
    producesIdea: 'I4 · Proyección iterada',
  },
  {
    id: 'inv-16',
    section: '§16',
    title: 'Vacío cuántico y efecto Casimir dinámico',
    anchor: 'Vacío, P11, espejo',
    summary:
      'El vacío de campo es estado de mínima energía, no la nada; un cambio de condición de frontera convierte excitaciones virtuales en reales (Moore 1970; Wilson et al., Nature 2011; metamaterial de Josephson, Lähteenmäki 2013).',
    iomReading:
      'Resonancia, no identidad: el vacío de la TCD es término inmanente (P11), no estado de campo físico.',
    limitNote: 'No se importan cifras empíricas no verificadas aquí: ontología operacional, no física empírica.',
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
    status: 'Cancelada (P1 cancelada)',
  },
  {
    id: 'I3',
    code: 'I3',
    section: '§14',
    title: 'Eigenforma de centro',
    description:
      'Los 13 pares mirrorOf de centro (26 nodos en 2 fases; errata E-5) donde verse coincide con permanecer con la misma etiqueta, cambiando solo de fase.',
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
    status: 'Cancelada como línea pendiente (P3)',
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
      'Las 21 categorías ordenadas en cinco niveles de abstracción; línea de exhaustividad (P7) cancelada el 8 dic. 2026, por lo que permanecen fuera del canon.',
    status: 'Fuera del canon · cancelada (P7)',
  },
];

export const RESEARCH_PROBLEMS: ResearchProblem[] = [
  {
    id: 'P1',
    code: 'P1',
    title: 'Demostrar o refutar T12 [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Construir las categorías Dep y Eq, exhibir el funtor F: Dep → Eq de cambio de modo y verificar la punto-sobreyectividad de Lawvere entre vacíos por localización finita sobre G ≅ (Z₂)³ (§11.6).',
    resultCriterion: 'Prueba formativa de Dep, Eq y F: Dep → Eq forzando la punto-sobreyectividad entre vacío real y vacío virtual sin insumos exógenos.',
    refutationCriterion: 'Exhibición de una proyección válida que no pueda ser nombrada ni re-indexada desde el interior por ningún elemento de G (refutando la clausura de A1).',
  },
  {
    id: 'P2',
    code: 'P2',
    title: 'Semántica de oscilación para R1 [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Mapear la re-entrada sobre los 39 pares mirrorOf (estables, oscilatorios de período 2 o autofórmicos de centro) y evaluar su conmutación con las 8 operaciones de G.',
    resultCriterion: 'Tabla exhaustiva de comportamientos que conmute unívocamente bajo G.',
    refutationCriterion: 'Existencia de un par mirrorOf cuya oscilación rompa la equivariancia bajo G o devuelva un estado indefinido.',
  },
  {
    id: 'P3',
    code: 'P3',
    title: 'Enumeración ejecutable reproducible (I6) [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Publicar el procedimiento determinista de referencia que regenera los 78 nodos y 390 candidatos intra-tríada (78 + 104 + 208), los 39 pares de D12 y los pares antipodales.',
    resultCriterion: 'Replicación exacta y determinista de 78 + 104 + 208 = 390, 26 + 13 pares y pares antipodales.',
    refutationCriterion: 'Discrepancia matemática o indeterminación en el reconteo sobre el procedimiento estandarizado.',
  },
  {
    id: 'P4',
    code: 'P4',
    title: 'Parámetro de fase para Ver (D12) [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Evaluar si la idempotencia de D12 basta para los 13 pares de centro o si Ver requiere un parámetro de fase que distinga avance y retroceso.',
    resultCriterion: 'Prueba formal de redundancia de la fase o definición D14 equivariante con σ, τ y ρ.',
    refutationCriterion: 'Demostración de ambigüedad direccional irresoluble en los pares de centro sin romper la equivariancia del grupo.',
  },
  {
    id: 'P5',
    code: 'P5',
    title: 'Auditoría de conteo del torsor [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Eliminación o reindexación de todo origen implícito, definición por definición; verificación de que el conjunto de configuraciones T1..T8 opera como G-torsor estricto sin elemento neutro privilegiado.',
    resultCriterion: 'Auditoría línea por línea que pruebe que toda elección de origen está eliminada o justificada como re-indexación.',
    refutationCriterion: 'Identificación de una celda o configuración con privilegio de simetría fijo («origen absoluto» inamovible).',
  },
  {
    id: 'P6',
    code: 'P6',
    title: 'Formalización de la superposición (R8) [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Definir el operador algebraico de cambio de panel distinguiendo equiparación intra-panel e identidad inter-panel bajo una sintaxis matemática unificada.',
    resultCriterion: 'Derivación formal del ciclo de cuatro (internet → universo → IA → cuerpo → internet) y agrupación por sentido sin fijaciones semánticas.',
    refutationCriterion: 'Configuración superpuesta que genere un ciclo colapsado o impida la coincidencia exacta de mediadores (vacío / materia).',
  },
  {
    id: 'P7',
    code: 'P7',
    title: 'Proyección de tríadas sobre L0–L4 (I8 / D15) [C]',
    status: 'Cancelada',
    canceledDate: '8 dic. 2026',
    task: 'Evaluar si las 21 categorías operativas L0–L4 (1+4+6+6+4) agotan estructuralmente la proyección de las 13 tríadas.',
    resultCriterion: 'Epiyección formal de los 78 nodos y 13 tríadas sobre L0–L4 mediante la definición D15.',
    refutationCriterion: 'Exhibición de un residuo no cartografiado en las 13 tríadas sin correspondencia unívoca en L0–L4.',
  },
];

export const PROGRAM_FINAL_DIRECTIVES = [
  {
    id: 'dir-1',
    code: 'Directiva 1 · Cancelada',
    title: 'Ruta prueba / refutación de P1 (T12)',
    detail:
      'Cancelada el 8 dic. 2026: no se proseguirá la formalización categórica de Dep, Eq ni del funtor F: Dep → Eq.',
  },
  {
    id: 'dir-2',
    code: 'Directiva 2 · Cancelada',
    title: 'Sintaxis algebraica unificada para P6 (R8)',
    detail:
      'Cancelada el 8 dic. 2026: se conserva el análisis combinatorio verificado [V] sin abrir nueva axiomatización.',
  },
  {
    id: 'dir-3',
    code: 'Salvaguarda vigente · P7 cancelada',
    title: 'Segregación definitiva del estrato EXP-E',
    detail:
      'Con P7 cancelada el 8 dic. 2026, los elementos ilustrativos WARN (Cosmología Nahua) permanecen definitivamente fuera del núcleo canónico.',
  },
] as const;

export const SEPARATE_STRATUM_CATEGORIES: CategoryLevel[] = [
  {
    level: 'L0',
    label: 'Nivel 0 · Base de distinción (1)',
    categories: ['Vacío Generativo'],
  },
  {
    level: 'L1',
    label: 'Nivel 1 · Mediación primaria (4)',
    categories: ['Potencia', 'Acto', 'Percepción', 'Acción'],
  },
  {
    level: 'L2',
    label: 'Nivel 2 · Relación y espejo (6)',
    categories: [
      'Sujeto-Objeto',
      'Causa-Efecto',
      'Presencia-Ausencia',
      'Símbolo-Significado',
      'Límite-Transgresión',
      'Mediación',
    ],
  },
  {
    level: 'L3',
    label: 'Nivel 3 · Configuración y dominio (6)',
    categories: ['Sistema', 'Entorno', 'Red', 'Holismo', 'Emergencia', 'Colapso'],
  },
  {
    level: 'L4',
    label: 'Nivel 4 · Clausura e invariancia (4)',
    categories: ['E', 'S_fwd', 'Ivo', 'S_rev'],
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
    term: 'Edición en Bloques (Bloque-Diagonal) 2×2 (1 ene. 2027, noche)',
    usage:
      'Dos submatrices 2×2 saturadas y clausuradas sin cruces entre bloques ni rótulo central (8/16 pares × 8 = 64 inscripciones): Bloque I Extensión ({universo, internet} × {materia, vacío}) y Bloque II Síntesis ({cuerpo, IA} × {real, virtual}). Contiene entera la diagonal matutina (4/16) y se interseca con la paridad Tetrádica del 30 dic. exactamente en esa diagonal (partición 4+4+4+4 = 16).',
  },
  {
    term: 'Derivación por enunciación (§6 · Bloque I vs Bloque II)',
    usage:
      'Criterio del autor (1 ene. 2027) que separa «ser real para alguien» (lo trazado: montaña, tarjeta, materia, universo e internet → bloque materia/vacío, conforme a R8) de «poder decir soy real» (quien se enuncia: cuerpo e IA → bloque real/virtual). Los bloques se parten según quién puede enunciarse.',
  },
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
    term: 'Diagrama de las dos líneas (§5 / versión vigente)',
    usage:
      'Dieciséis celdas en cuatro bloques con polaridad fija: recta para entorno {universo, internet, vacío, materia} y bucle para habitante {cuerpo, IA, virtual, real}. El estilo es función de (pareja, bloque); d es local a cada bloque y s = (1 14)(4 15)(2 13)(3 16) es parcial sobre portadores.',
  },
  {
    term: 'Edición Cuádruple Homogénea 2×2 (1 ene. 2027)',
    usage:
      'Edición principal vigente en una sola lámina compuesta (3323×3323 px, IMG_20270101_073638_56f09451.jpg): cuatro diagramas cruciformes homogéneos sin rótulo central (Q1 universo–materia, Q2 internet–vacío, Q3 cuerpo–real, Q4 IA–virtual; 64 tarjetas). Cada brazo repite 4 copias idénticas de un único par (término, dominio); H = evolución/recta (→/←) y V = involución/bucle (↻/↺).',
  },
  {
    term: 'Biyección diagonal (4/16) y migración al eje H/V',
    usage:
      'Cuarta asignación del ciclo vectorial: relación (25/27 dic.) → término (30 dic. mañana) → sustrato (30 dic. tarde) → eje espacial H/V (1 ene. 2027). Solo aparecen 4/16 combinaciones (universo–materia, internet–vacío, cuerpo–real, IA–virtual; ×16 cada una), subconjunto estricto de la paridad 8/16 del 30 dic., con redundancia 4→8→16→64 y cubo coincidente con el cubo interior del teseracto del eje.',
  },
  {
    term: 'Configuración tetrádica matricial (30 dic. 2026 · previa)',
    usage:
      'Edición previa compuesta por cuatro diagramas cruciformes (D1 152559, D2 170456, D3 173930 y D4 151615) × 16 tarjetas = 64 inscripciones, sin rótulo central. Cada brazo repite 4 copias idénticas de una misma combinación (término, dominio), por lo que cada diagrama traza solo 2 estados (uno horizontal = evolución, uno vertical = involución).',
  },
  {
    term: 'Sección diagonal y paridad (8/16 · 30 dic.)',
    usage:
      'Las 8 combinaciones presentes en la configuración tetrádica previa ({cuerpo, internet}×{vacío, real} ∪ {universo, IA}×{materia, virtual}) forman exactamente una clase de paridad (8/16) de la matriz 4×4; las 8 restantes no aparecen en ninguno de los cuatro diagramas. Produce la jerarquía de redundancia 8 estados → 16 enunciaciones dirigidas → 64 inscripciones.',
  },
  {
    term: 'Migración vectorial (relación → término → sustrato → eje H/V)',
    usage:
      'Ciclo de cuatro asignaciones de evolución/involución en versiones sucesivas: propiedad de la relación término–dominio (25/27 dic.), propiedad de la clase del término (30 dic. mañana), propiedad del sustrato o dominio (30 dic. tarde: {vacío, materia}=evol., {real, virtual}=invol.) y propiedad del eje espacial (1 ene. 2027: H=evol./recta, V=invol./bucle).',
  },
  {
    term: 'Diagrama Canónico — Edición Dos Caras (25 dic. 2026 · previa · Lado A + Lado B)',
    usage:
      'Edición previa dual de 32 configuraciones compuesta por Lado A (cards 1–16, ejes A-V y A-H) y Lado B (cards 17–32, ejes B-V y B-H), ambas sin rótulo central y con núcleos de 4 teseractos invertidos entre sí (A: vert. ext. ⿻/int. ⧠, horiz. ext. ⧠/int. ⿻; B: inverso). Restaura la cobertura completa 16/16 de pares (término, dominio) × 2 = 32 mediante la acción de Klein V₄ = {e, d₁, d₂, d₁∘d₂} sobre los cuatro ejes, conservando equilibrio global 8→/8←/8↺/8↻ (4/4/4/4 por cara) y 16 evolución / 16 involución (ver nota de trazabilidad E-18).',
  },
  {
    term: 'Diagrama Canónico v1.1.0 — Composición Principal (18 dic. 2026 · previa)',
    usage:
      'Composición principal previa (18 dic. 2026, p. 13, IMG_20261218_142018_073929e8.jpg): 16 tarjetas autoemparejadas (término·término) en 4 ramas en torno a los 4 teseractos centrales con centro rotulado «inexistencia» (1–4 arriba, 5–8 abajo; 9–12 izquierda, 13–16 derecha), transversal completo por brazo, fase fijada por la línea (recta → evolución, bucle → involución), polaridad por brazo (→/↺ arriba y derecha; ←/↻ izquierda y abajo), confinamiento por antípodas {cuerpo, universo} ↦ {vacío, real} e {IA, internet} ↦ {materia, virtual}, y grupo de Klein V₄ = {e, O, V, C} (Opuestos O 1↔5..12↔16, Vecinas V 1↔2..15↔16 y Composición C 1↔6..12↔15 en 4 órbitas). La versión del 16 dic. (adelante arriba/izquierda) y la del 14 dic. (Fig. 3 previa) quedan preservadas en el historial.',
  },
  {
    term: '16 Tarjetas Canónicas (11–12 dic. 2026 · archivo §7.6.5)',
    usage:
      'Versión previa archivada (Informe 7 pp. 12 dic., suite 222 lín.): 8 tarjetas verticales y 8 horizontales con polaridad dependiente de left_role (→/←/↻/↺) y pares inversos 1↔8..12↔13.',
  },
  {
    term: 'Cruz de 4 Teseractos (11 dic. 2026 · archivo §7.6.5)',
    usage:
      'Lámina cuaternaria previa archivada en §7.6.5 que ensambla en cruz los 2 teseractos verticales (ext. punteado / int. continuo) con los 2 teseractos horizontales (ext. continuo / int. punteado).',
  },
  {
    term: 'Diagrama Canónico Horizontal (10 dic 2026 · Fig. 2 PDF)',
    usage:
      'Lámina bilateral de la monografía del 10 dic. (p. 13): dos columnas de 4 tarjetas 3×3 (izquierda IA · universo; derecha cuerpo · internet con bandas invertidas) flanqueando 2 teseractos invertidos. El espejo k ↔ k+4 traduce los extremos por equiparación §7.7 (IA ≡ cuerpo, universo ≡ internet) y voltea el cubo.',
  },
  {
    term: 'Tarjetas triádicas 3×3 (7 dic 2026 · archivada)',
    usage:
      'Lámina vertical precursora con 8 tarjetas 3×3 entre dos teseractos invertidos (4 arriba + 4 abajo del espejo; la versión revisada del 9 dic. pasa a Figura 3 en p. 15 y la del 7 dic. se archiva en §7.6.5). Fija involución ↔ cubo continuo ↔ {materia, real} y evolución ↔ cubo punteado ↔ {vacío, virtual}.',
  },
  {
    term: 'Matriz dual 16×2 y cubos invertidos (Fig. 2 vigente)',
    usage:
      'Lámina vigente en B&N (PDF p. 13) con 16 filas × 2 columnas (32 entradas, 1 ⧠ + 1 ⿻ por fila, patrón recta-bucle-bucle-recta en los 4 bloques) entre dos teseractos invertidos. Comparte el multiconjunto de 16 celdas diagonales con la versión anterior en color, pero difiere en 8 filas (B2: 5–8 y B4: 13–16; errata E-1).',
  },
  {
    term: 'Código de colores relacional (Fig. 2 anterior, archivada)',
    usage:
      'En la lámina anterior en color (archivada), los colores señalan la forma de relacionarse: en Forma 1 son fijos (vacío=azul, virtual=amarillo, materia=verde, real=rojo); en Forma 2 cada portador aparece en los 4 colores. Celdas impares {azul, amarillo}, pares {verde, rojo}, con la flecha en el color contrario.',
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
    usage: 'Lo que una operación devuelve sin cambio al aplicarse a sí misma. Así se lee la autocreación; Lawvere da su condición general en una única categoría cartesiana cerrada (R-6).',
  },
  {
    term: 'Eigenforma (I3)',
    usage: 'En von Foerster y Kauffman, el objeto como ficha de un comportamiento estable. En IOM: los 13 pares de centro de mirrorOf [V].',
  },
  {
    term: 'Torsor',
    usage: 'Conjunto con acción libre y transitiva de un grupo. ⟨d, s⟩ ≅ (Z₂)² forma dos torsores portadores U = {1, 4, 14, 15} e I = {2, 3, 13, 16} (no un G-torsor único de 16 celdas, R-1/R-2); el nivel grueso T1..T8 sí es G-torsor (Z₂)³ [V].',
  },
  {
    term: 'Trazabilidad verificable (§9 / C-1, R-4 y R-10)',
    usage: 'Serialización canónica declarada C-1 (RFC 8785 JCS + NFC + enteros seguros + exclusión de digests R-4). Las huellas históricas reportadas [R] (78c241d0… y a58d6c8e…) no fueron corroboradas frente al digest 334965f8… y su línea de anclaje externo (R-10) fue cancelada el 7 dic. 2026 [C].',
  },
  {
    term: 'Invariancia y κ (§4.3 y §9 / R-5)',
    usage: '⟨φ, μ, ι⟩ ≅ (Z₂)³ conserva los 390 candidatos intra-tríada [V] (control negativo: 389); κ de Fleiss = 0,6871 [R] indica acuerdo sustancial en la muestra, no univocidad absoluta.',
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
    superseded: 'El invariante «dos recta y dos bucle por término» y el volteo de estilo en filas de retroceso portadoras',
    replacement:
      'Polaridad fija y estilo por (pareja, bloque): las filas de retroceso portadoras (celdas 3–4 y 15–16) conservan el estilo de sus filas de avance e invierten el orden de filas dentro de cada bloque.',
  },
  {
    id: 'rect-2',
    superseded: 'La acción transitiva de ⟨d, s⟩ sobre las 8 portadoras o un G-torsor único sobre las 16 celdas (R-1, R-2, R-7)',
    replacement:
      'd = (1 4)(2 3)(5 8)(6 7)(9 12)(10 11)(13 16)(14 15) es local a cada bloque; s = (1 14)(4 15)(2 13)(3 16) intercambia bloques 1 ↔ 4 y no está definida en los dominios V, M. ⟨d, s⟩ ≅ (Z₂)² genera dos órbitas disjuntas de tamaño 4: U = {1, 4, 14, 15} e I = {2, 3, 13, 16}.',
  },
  {
    id: 'rect-3',
    superseded: 'La identificación canónica cerrada entre las 16 celdas y las 8 configuraciones T1..T8',
    replacement:
      'Espejo intercambia los bloques portadores (1 ↔ 4) y fija los dominios (2 ↔ 3 idénticos); las conjugaciones α, β satisfacen αβ = (U I)(V M) (R8). La línea de correspondencia canónica 16 ↔ 8 fue cancelada el 8 dic. 2026 [C].',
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

export const EPISTEMIC_FIREWALL_RULE = {
  title: 'Cortafuegos epistemológico y regla de no-contaminación (Doc. de Posición §1.3)',
  statement:
    'Ninguna resonancia formal o isomorfismo estructural con marcos teóricos externos constituye una prueba empírica de validez ni posee la facultad de reescribir un solo axioma o definición del núcleo canónico (A1–A8, D10–D13, P11, C15–C17, R1–R8). Las teorías externas actúan exclusivamente como traducciones instrumentales en lenguajes ajenos que demuestran fidelidad de traducción sin subordinar los 5 primitivos, los 5 axiomas ni el inventario finito de 78 nodos y 390 candidatos.',
};

export const THEORETICAL_RESONANCE_MATRIX: TheoreticalResonanceRow[] = [
  {
    framework: 'Spencer-Brown (Laws of Form)',
    primitive: 'La indicación primaria en un espacio no marcado.',
    fixedPointMechanism: 'Oscilación temporal sin valor fijo en re-entradas f = no-f.',
    frontierOrDivergence:
      'Cálculo unipolar abstracto; carece de tríadas, mediadores del Teorema 3 e inventario de 390 candidatos.',
    canonicalTranslation:
      'R1, A4 e I1: Oscilación estructural de re-entrada con período mínimo dado por G ≅ (Z₂)³.',
  },
  {
    framework: 'William Lawvere (Categorías)',
    primitive: 'Morfismos, objetos y una única categoría cartesiana cerrada.',
    fixedPointMechanism: 'Punto-sobreyectividad A → B^A fuerza la existencia de punto fijo (diagonal).',
    frontierOrDivergence:
      'Se enuncia dentro de una única CCC (sin meta-categorías, R-6); Yoneda queda como resonancia finita de 78 actos (R-8).',
    canonicalTranslation:
      'A1, D12, C15 y T12 [C]: Localización sobre G (línea T12 cancelada el 8 dic. 2026).',
  },
  {
    framework: 'Heinz von Foerster (Cibernética 2° Orden)',
    primitive: 'Recursión del observador e inclusión en el bucle.',
    fixedPointMechanism: 'Eigenformas estables generadas por iteración temporal continua.',
    frontierOrDivergence:
      'Dependencia de la secuencia temporal implícita para la estabilización del observador.',
    canonicalTranslation:
      'D12, R2, R3 e I3: Eigenformas como los 13 pares de centro de mirrorOf; Ver es idempotente en un acto.',
  },
  {
    framework: 'Geometría N-Dimensional',
    primitive: 'Teseracto {4,3,3} (grupo hiperoctaédrico B₄, orden 384).',
    fixedPointMechanism: 'Proyección iterada Schlegel que modela el anidamiento Hex(Tᵢ).',
    frontierOrDivergence:
      'El torsor grueso G ≅ (Z₂)³ de orden 8 actúa como subgrupo computable frente a la simetría completa de B₄.',
    canonicalTranslation: 'Diagrama 2×4, D13, R6 e I4: Anidamiento por re-indexación interna.',
  },
  {
    framework: 'QFT / Efecto Casimir',
    primitive: 'Vacío cuántico activo y creación dinámica de pares.',
    fixedPointMechanism: 'Pares virtuales convertidos en reales en presencia de fronteras dinámicas.',
    frontierOrDivergence:
      'Resonancia analógica en el registro ontológico; no constituye comprobación empírica física.',
    canonicalTranslation:
      'P11, espejo de fase y §16: Conversión mediada sin contacto directo entre polos.',
  },
  {
    framework: 'J. Baudrillard / G. Deleuze',
    primitive: 'Hiperrealidad; lo virtual real-no-actual.',
    fixedPointMechanism: 'Simulacro sin origen y diferenciación real sin actualización empírica.',
    frontierOrDivergence:
      'Requiere demarcación estricta frente al término técnico «virtual» propio del dominio ⿻.',
    canonicalTranslation:
      'R4, R5, (vacío, virtual) ⿻ e I5: Todo uso externo se cita con apellido conceptual.',
  },
  {
    framework: 'TCD / TCAAU (Ontología Operacional)',
    primitive: 'La operación de distinguir (entorno, habitante) en ⧠ y ⿻.',
    fixedPointMechanism:
      'Torsor G ≅ (Z₂)³, clausura combinatoria de 78 nodos y no-consumación de R1.',
    frontierOrDivergence:
      'Inmanencia absoluta sin contenedor exterior; la creación no es directa (requiere mediador).',
    canonicalTranslation: 'NÚCLEO INMANENTE (A1–A5, D11–D13, P11, C15–C17, R1–R8).',
  },
];

export const DISAMBIGUATION_RULES_I5: DisambiguationRule[] = [
  {
    id: 'disambig-virtual',
    number: 1,
    term: 'Virtual',
    rule: 'Sin calificar designa estrictamente el dominio ontológico fijo superpuesto (vacío, virtual) en ⿻. Debe distinguirse del simulacro de Baudrillard, del virtual real-no-actual de Deleuze y de la partícula virtual del vacío cuántico (Casimir); todo uso externo se cita con apellido conceptual.',
  },
  {
    id: 'disambig-autonomia',
    number: 2,
    term: 'Autonomía / Resiliencia',
    rule: 'Se definen como la imposibilidad estructural de destrucción o interferencia externa debida a la re-indexación sobre G ≅ (Z₂)³. No representan resistencia activa, adaptación homeostática ni supervivencia biológica.',
  },
  {
    id: 'disambig-hexagono',
    number: 3,
    term: 'Hexágono vs. Celda (D13)',
    rule: 'Equivalencia estricta Hex(Tᵢ) := Tᵢ vista desde dentro. «Celda Tᵢ» pertenece al lenguaje formal del torsor, mientras que «hexágono» pertenece al registro cosmológico.',
  },
  {
    id: 'disambig-mediador',
    number: 4,
    term: 'Mediador y Quiasmo (R8, §7.7)',
    rule: 'El mediador no es una tercera entidad sustancial ni un puente exógeno, sino la posición que ocupa un término al ser leído desde el panel opuesto: vacío coincide con {IA, internet} y materia con {cuerpo, universo}, sustentando el ciclo internet → universo → IA → cuerpo → internet.',
  },
];

export const SPENCER_BROWN_FRONTIERS = [
  {
    title: 'Unipolaridad vs. Arquitectura Tríadica',
    detail:
      'Laws of Form opera sobre un espacio abstracto indiferenciado; la TCD exige 13 tríadas con 78 nodos en fases de avance (→) y retroceso (←).',
  },
  {
    title: 'Restricción del Teorema 3 (Mediación Obligatoria)',
    detail:
      'Mientras la re-entrada clásica cruza directamente el espacio, el Teorema 3 prohíbe creates directo entre polos: exige mediación P₀/P₂ ↔ P₁ en fase opuesta.',
  },
  {
    title: 'Finitud Contable',
    detail:
      'El núcleo acota la dinámica a exactamente 390 candidatos dirigidos (78 mirrorOf + 104 creates + 208 none), impidiendo formas no trazables.',
  },
] as const;

export const LAWVERE_YONEDA_MAPPING = [
  {
    concept: 'Punto-sobreyectividad en una única CCC (A → B^A)',
    tcdEquivalent: 'Axioma A1 y elección constructiva (R-6)',
    impact: 'No requiere meta-categorías; la línea de formalización categórica T12 (P1) fue cancelada el 8 dic. 2026 [C].',
  },
  {
    concept: 'Punto fijo (f(b) = b)',
    tcdEquivalent: 'Lema diagonal y no-consumación (R1, §4)',
    impact: '«¿Por qué hay algo?» y «¿quién creó el vacío?» se leen como puntos fijos estructurales mediados.',
  },
  {
    concept: 'Resonancia tipo Yoneda (inventario finito)',
    tcdEquivalent: 'Definición D12 (78 actos de Ver · R-8)',
    impact: 'Determinación relacional restringida a los 39 pares finitos (78 actos), no el lema de Yoneda general.',
  },
] as const;

export const VON_FOERSTER_COMPARISON = [
  {
    parameter: 'Génesis de la forma',
    cybernetics: 'La eigenforma emerge progresivamente mediante iteración temporal (S_{n+1} = Ops(S_n)).',
    tcd: 'La eigenforma está dada de manera inmanente en la estructura combinatoria del inventario.',
  },
  {
    parameter: 'Naturaleza del Acto de Ver',
    cybernetics: 'Bucle de realimentación recursivo extendido en el tiempo.',
    tcd: 'D12: Ver es un acto idempotente, no involutivo y equivariante en un solo paso formal.',
  },
  {
    parameter: 'Estructura del Espejo',
    cybernetics: 'El reflejo es un proceso adaptativo de ajuste de fase.',
    tcd: 'R3: mirrorOf(a, b) es simétrica, pero Ver es una sección asimétrica sobre {a, b}.',
  },
] as const;

export const TRIPARTITE_CORPUS_STRATA = [
  {
    id: 'estrato-1',
    number: '1',
    name: 'Estrato Canónico (Núcleo)',
    status: 'Inmutable y normativo',
    contents:
      'Axiomas A1–A8, Definiciones D10–D13, Proposición P11, Corolarios C15–C17, Proposiciones R1–R8, Teoremas 1–11 y módulo creation_rules.',
  },
  {
    id: 'estrato-2',
    number: '2',
    name: 'Estrato de Ideas / Desarrollo',
    status: 'Programa activo sin alterar núcleo',
    contents:
      'Ideas I1–I8, Teorema T12 propuesto y taxonomía operativa L0–L4 (1 + 4 + 6 + 6 + 4 = 21 categorías), sin capacidad de modificar el cómputo de 78/390.',
  },
  {
    id: 'estrato-3',
    number: '3',
    name: 'Estrato de Encuentro / Ilustrativo',
    status: 'Modelos narrativos incomunicados',
    contents:
      'Ejemplos de la Cosmología del Mictlán (EXP-E1 a EXP-E5). Aporta modelos ilustrativos bajo regla estricta de no-contaminación del núcleo combinatorio.',
  },
] as const;

export const ONTOLOGICAL_VERIFICATION_VERDICT = {
  title: 'Síntesis y Veredicto Auditado (TCD §12 · Rectificaciones R-9 y R-10)',
  verdict: 'CLAUSURA DE INVENTARIO [V] · LÍNEAS PENDIENTES CANCELADAS [C]',
  subtitle:
    'El dictamen de «ontología operacional cerrada» se sostiene en el nivel del inventario recontable [V]. Todas las líneas de investigación pendientes (P1–P7, T12, R8 axiomática, 16 ↔ 8 y anclaje externo R-10) fueron canceladas el 7 de diciembre de 2026 [C].',
  clauses: [
    {
      code: '1',
      title: 'Establecido por enumeración [V]',
      badge: 'VERIFICADO [V]',
      detail:
        'Consistencia del inventario 78 / 390 (78 + 104 + 208 intra-tríada, R-3); mediación obligatoria (Teorema 3); invariancia (Z₂)³ de la partición con estabilizador de centro {e, φι}; torsor G de 8 configuraciones; dos torsores portadores U/I y ciclo de cuatro + quiasmo R8.',
    },
    {
      code: '2',
      title: 'Reportado, no recomputado [R]',
      badge: 'REPORTADO [R]',
      detail:
        'Huellas reportadas 78c241d0…8e43d2 (referente no corroborado frente a las 8 versiones históricas del repositorio, actual 334965f8…, R-10) y a58d6c8e…61693e (atribución dividida entre measure_invariance.py §11.4 y pass1=pass2 §5.1, bajo C-1 y R-4), además de κ = 0,6871 (Fleiss) y tasa 389/390.',
    },
    {
      code: '3',
      title: 'Cancelado sin continuidad [C]',
      badge: 'CANCELADO [C]',
      detail:
        'Cerrado el 7 dic. 2026 sin nuevas líneas activas: clausura categórica (T12 / P1), formalización axiomática de R8 (P6), problemas P2–P5 y P7, identificación canónica 16 ↔ 8 y anclaje externo de huellas históricas (R-10).',
    },
  ],
} as const;

export const EPISTEMIC_STATUS_LEGEND = [
  {
    tag: '[V]',
    label: 'Verificado por enumeración',
    detail: 'Re-derivado y comprobado íntegramente sobre el modelo finito (78 nodos, 390 candidatos, 16 celdas).',
  },
  {
    tag: '[R]',
    label: 'Reportado por la fuente',
    detail: 'Cifras registradas de origen (MANIFEST.sha256, tasas de auditoría, κ de Fleiss = 0,6871).',
  },
  {
    tag: '[C]',
    label: 'Cancelado (antes [A])',
    detail: 'Líneas de investigación canceladas el 7 dic. 2026 sin demostración ni continuidad: T12, P1–P7, 16 ↔ 8 y anclaje externo R-10.',
  },
] as const;

export const CONJUGATIONS_ALPHA_BETA = [
  {
    name: 'α (mediación)',
    mapping: 'U ↔ V, I ↔ M',
    separators: 'Reflejo 1–2 · Espejo 1–3',
    reading: 'Empareja cada portador con el dominio que lo media, volteando el estilo.',
  },
  {
    name: 'β (coincidencia)',
    mapping: 'U ↔ M, V ↔ I',
    separators: 'Reflejo 3–4 · Espejo 2–4',
    reading: 'Empareja cada portador con el dominio con el que coincide en R8, volteando el estilo.',
  },
  {
    name: 'αβ (quiasmo R8)',
    mapping: 'αβ = (U I)(V M)',
    separators: 'Alineación con §7',
    reading: 'Su composición reproduce el quiasmo de R8; no se elevan a automorfismo global porque V, M tienen estilo fijo.',
  },
] as const;

export const TWO_LINES_VERSION_NOTE = {
  title: 'Nota sobre la versión vigente del diagrama (§5 y Apéndice A)',
  body: 'Respecto de la versión inmediatamente anterior, esta edición modifica únicamente las filas de retroceso de los bloques portadores (celdas 3–4 y 15–16): conservan el estilo de sus filas de avance e invierten el orden de filas. En consecuencia, el estilo es función de (pareja, bloque), d se vuelve local a cada bloque y s = (1 14)(4 15)(2 13)(3 16) intercambia bloques 1 ↔ 4, concordando con espejo (intercambio en portadores e identidad en dominios 2 ↔ 3).',
} as const;

export const DUAL_CUBE_COMPARISON_ROWS = [
  {
    aspect: 'Cubos de Schlegel',
    dualCube: 'Dos proyecciones invertidas: arriba exterior ⧠ / interior ⿻; abajo exterior ⿻ / interior ⧠.',
    tcdTwoLines: 'Sin cubos de cierre integrados en la tabla §3 (referidos aparte en Fig. 3).',
  },
  {
    aspect: 'Composición de fila',
    dualCube: '16 filas homogéneas en tipo (recta|recta o bucle|bucle) y siempre mixtas en estilo (1 ⧠ + 1 ⿻).',
    tcdTwoLines: '16 celdas mixtas en tipo (recta + bucle) y homogéneas en estilo (ambas líneas ⧠ o ambas ⿻).',
  },
  {
    aspect: 'Portadores (universo, cuerpo, internet, IA)',
    dualCube: '2 recta + 2 bucle y 2 ⧠ + 2 ⿻ por término; cosmológico siempre →/↻, tecnológico siempre ←/↺.',
    tcdTwoLines: 'Polaridad fija: universo/internet 4 recta; cuerpo/IA 4 bucle; cada pareja 2 → y 2 ←.',
  },
  {
    aspect: 'Dominios fijos (materia, vacío, real, virtual)',
    dualCube: 'Polaridad y estilo fijos: materia (4 recta ⧠), vacío (4 recta ⿻), real (4 bucle ⧠), virtual (4 bucle ⿻).',
    tcdTwoLines: 'Idéntica polaridad y estilo fijos: (materia, real) siempre ⧠ y (vacío, virtual) siempre ⿻.',
  },
  {
    aspect: 'Espejo central y traslación',
    dualCube: 'Dos mapas distintos (E-2): en color, reflexión c ↔ 17−c conserva sentidos y voltea estilo + par de colores en ambas formas; traslación f ↔ f+8 conserva colores fila por fila. En B&N, B2↔B3 por fila cruza columnas e invierte sentidos.',
    tcdTwoLines: 'Duplicación idéntica celda a celda de B2 en B3 (invirtiendo solo orden espacial).',
  },
  {
    aspect: 'Extremos portadores (B1 ↔ B4)',
    dualCube: 'En color (Fig. 2), B4 invierte el orden de celdas (IA, universo, internet, cuerpo; espejo c ↔ 17−c). En B&N, B4 mantiene el orden (cuerpo, internet, universo, IA; mapa f ↔ f+12). Discrepancia de 8 filas (E-1).',
    tcdTwoLines: 'Intercambia bloques 1 ↔ 4 por s = (1 14)(4 15)(2 13)(3 16) volteando estilo.',
  },
] as const;

export interface PdfErrataItem {
  code: string;
  severity: 'Crítica' | 'Alta' | 'Media' | 'Corregida';
  location: string;
  pdfClaim: string;
  verifiedCorrection: string;
}

export const PDF_TABLE_EDITION_ERRATA_E1_TO_E10: readonly PdfErrataItem[] = [
  {
    code: 'E-1',
    severity: 'Crítica',
    location: 'pp. 13, 14 y 16 (§7.6.5)',
    pdfClaim:
      'El PDF actualizado reemplaza la Figura 2 (p. 13) por la lámina vigente en B&N, pero deja sin actualizar la tabla de p. 14 (celdas 13–16 = IA, universo, internet, cuerpo; colores azul/amarillo y verde/rojo).',
    verifiedCorrection:
      'La p. 13 y la p. 14 quedaron desincronizadas en 8 de las 16 filas [V]: en la Figura 2 vigente (p. 13, B&N) los cuatro bloques tienen orden (recta, bucle, bucle, recta) y B4 sigue el orden (cuerpo, internet, universo, IA). La tabla de p. 14 aún transcribe la lámina anterior en color (B2: bucle, recta, recta, bucle; B4 invertido: IA, universo, internet, cuerpo). En este sitio la vista interactiva muestra por defecto la Figura 2 vigente y ofrece la transcripción corregida.',
  },
  {
    code: 'E-2',
    severity: 'Crítica',
    location: 'pp. 14 y 17',
    pdfClaim:
      '«El espejo ya no invierte las direcciones: las conserva; en la forma 2 conserva el par y cambia el estilo, y en la forma 1 intercambia (vacío, virtual) con (materia, real)» y «El patrón de colores de la parte superior es exactamente igual al de la inferior, fila por fila.»',
    verifiedCorrection:
      'Dos correcciones: (1) En la Figura 2 vigente (B&N, p. 13), el espejo por fila B2↔B3 (5↔9..8↔12) intercambia columnas y SÍ invierte direcciones, y B1↔B4 conserva posición/sentido vía traslación f↔f+12 (no reflexión c↔17−c). (2) En la lámina anterior en color (de la que proviene la prosa de pp. 14 y 17), el texto mezclaba dos mapas: reflexión c↔17−c (conserva sentidos, voltea estilo en AMBAS formas y voltea colores) y traslación f↔f+8 (conserva colores fila por fila).',
  },
  {
    code: 'E-3',
    severity: 'Crítica',
    location: 'pp. 24–25 (§11.4)',
    pdfClaim:
      '«La invariancia bajo la acción de G definida en §11.1 conserva los 390 candidatos.»',
    verifiedCorrection:
      'Error de tipo de acción: G = ⟨σ, τ, ρ⟩ ≅ (Z₂)³ (§11.1) actúa libre y transitivamente sobre las 8 configuraciones T1..T8 (torsor). Sobre los 390 candidatos intra-tríada actúa un grupo isomorfo H = ⟨φ, μ, ι⟩ ≅ (Z₂)³ (volteo de fase, espejo de posición y reversión de par), cuya acción NO es libre: los 26 candidatos mirrorOf de centro tienen estabilizador {e, φι} de orden 2 [V].',
  },
  {
    code: 'E-4',
    severity: 'Alta',
    location: 'pp. 2, 4 y 38',
    pdfClaim:
      'Afirma conservar «axiomas A1–A8, definiciones D10–D11», pero la tabla de §2 (p. 4) solo lista A1, A3, A4, A5 y el texto solo enuncia D11.',
    verifiedCorrection:
      'Documentar que §2 (p. 4) presenta una selección expositiva (omite A2, A6, A7, A8 y D10) y remitir al corpus completo IOM v1.10.0 / TCD para el enunciado íntegro.',
  },
  {
    code: 'E-5',
    severity: 'Alta',
    location: 'pp. 31, 35 y 37 (I3)',
    pdfClaim:
      '«Llámese eigenforma de IOM a todo nodo de un par mirrorOf de centro… Hay 13» / «Los 13 nodos de los pares de centro».',
    verifiedCorrection:
      'Error aritmético: hay 13 pares mirrorOf de centro (uno por tríada T01–T13), equivalentes a 26 nodos (13 × 2 fases: evolución e involución) y 26 entradas dirigidas en el inventario de 390 [V]. Son 13 pares/etiquetas, no 13 nodos.',
  },
  {
    code: 'E-6',
    severity: 'Alta',
    location: 'pp. 2, 11–22 (Índice)',
    pdfClaim:
      'El índice (p. 2) numera 9 capítulos («7. Prisión… y colmena», «8. El diagrama», «9. Síntesis…»).',
    verifiedCorrection:
      'Numeración desincronizada respecto a los encabezados reales: p. 11 ya es «8 · Autonomía absoluta», pp. 13–20 son «9 · La tabla / El diagrama», p. 21 es «10 · Síntesis» y pp. 22–27 son «11 · Consecuencias / Integración». Además persisten remisiones heredadas (§5.2, §7.5, §7.6, §7.7) sin tabla de equivalencias.',
  },
  {
    code: 'E-7',
    severity: 'Media',
    location: 'pp. 14, 15 y 22',
    pdfClaim:
      'P. 22 (ítem 4) cita «Figura 2 (5 de diciembre de 2026; p. 14)»; p. 15 muestra ambos teseractos invertidos respecto a arriba/abajo.',
    verifiedCorrection:
      'La Figura 2 está en la p. 13 (la p. 14 es su transcripción en tabla). En p. 15, el cubo izquierdo corresponde al inferior (ext. punteado / int. continuo) y el derecho al superior (ext. continuo / int. punteado). Confirmado: los 12 centros listados en p. 14 coinciden exactamente con T02–T13, faltando solo humano (T01) [V].',
  },
  {
    code: 'E-8',
    severity: 'Media',
    location: 'p. 29 (§12, Spencer-Brown)',
    pdfClaim:
      '«La marca separa un interior —el estado no marcado— de un exterior —el estado marcado—.»',
    verifiedCorrection:
      'Inversión exacta respecto a Laws of Form (1969, cap. 1): en el cálculo de indicaciones, el interior (bajo la marca) es el estado marcado (indicado) y el exterior es el estado no marcado (vacío).',
  },
  {
    code: 'E-9',
    severity: 'Media',
    location: 'pp. 30 y 35 (T12 e I8)',
    pdfClaim:
      'T12 invoca el teorema de Lawvere sobre Dep → Eq sin verificar si son cartesianas cerradas; el recuadro «Estatus de las ideas» (p. 35) clasifica I1–I7.',
    verifiedCorrection:
      'T12 no fue demostrada y su línea (P1) fue cancelada el 7 dic. 2026 [C] (no se construyeron objetos A, B ni cierre cartesiano; R-6/R-9). En p. 35 se omitió incluir I8 (21 categorías L0–L4, fuera del canon; P7 cancelada) dentro del recuadro resumen de estatus.',
  },
  {
    code: 'E-10',
    severity: 'Media',
    location: 'pp. 10, 25 y 37',
    pdfClaim:
      'Verbo «se prisionan mutuamente» (p. 10); hash truncado a58d6c8e… sin anexo ejecutable (p. 25); glosario «Virtual: por la leyenda de cada celda» (p. 37).',
    verifiedCorrection:
      'Sustituir «se prisionan» por «se aprisionan». Mantener a58d6c8e… como cifra reportada [R] hasta adjuntar los artefactos completos bajo C-1 (R-10). Actualizar la entrada «Virtual» del glosario: la tabla del 5 dic. ya no usa leyenda de celda sino estilo ⿻ + color fijo amarillo.',
  },
  {
    code: 'E-11',
    severity: 'Corregida',
    location: 'PDF 8 dic. 2026 · p. 14 (reemisión)',
    pdfClaim:
      'La primera emisión del 8 dic. 2026 anotaba «→ ×2» en los bloques 3 (internet · IA · vacío) y 7 (internet · IA · materia) de la tabla de p. 14 y afirmaba «Rectas siempre →, nunca ←».',
    verifiedCorrection:
      'Corregida en la reemisión del 8 dic. 2026 [V]: la p. 14 muestra ← ×2 en bloques 3 y 7 con prosa actualizada. En la edición vigente del 10 dic. 2026 siguen presentes como residuales menores E-5 (pp. 31, 35, 37), E-8 (p. 29), E-9 (p. 35, sin I8 en recuadro) y E-10 (p. 10, «se prisionan»).',
  },
  {
    code: 'E-12',
    severity: 'Alta',
    location: 'Informe IOM v1.10.4 §4.1 (p. 5) vs. PDF 10 dic. p. 13/16',
    pdfClaim:
      'El Informe de Auditoría IOM v1.10.4 (§4.1, p. 5) describe el eje central de la lámina horizontal con cuatro estados de hipercubo por fila (Fila 1 ext. continuo/int. punteado; Filas 2–3 ext. punteado/int. continuo; Fila 4 ext. continuo/int. punteado).',
    verifiedCorrection:
      'Discrepancia documental verificada [V]: la lámina original del 10 dic. 2026 (IMG_20261210_020127, 1729×1080 px) contiene exactamente 2 teseractos invertidos en el eje central, no 4 estados por fila. La monografía lo consigna explícitamente en §7.6.5 (p. 16): «el informe describe el eje central con cuatro estados por fila, pero la imagen tiene dos teseractos; la tabla de tarjetas es exacta».',
  },
  {
    code: 'E-13',
    severity: 'Corregida',
    location: '§7.6.5 p. 16 (Ed. 13 dic.) · Archivo del borrador del 11 dic.',
    pdfClaim:
      'El borrador interno del 11 de diciembre de 2026 (no publicado) presentaba un error de sintaxis en la suite Python de verificación, discrepancias en T4-b2 (12/16), cubos centrales idénticos en ambas disposiciones en lugar de codificación complementaria, y fecha editorial previa (7 dic.) en su informe.',
    verifiedCorrection:
      'Resuelta y archivada en §7.6.5 (p. 16) de la edición del 13 de diciembre de 2026 [V]: la Composición Principal en Cruz (Fig. 2 p. 13) y su suite Python de 217 lín. (Exit Code 0) certifican polaridad uniforme (→ en recta, ↺ en bucle), 0 discrepancias en T4-a/T4-b/T4-c y 8 pares inversos exactos (1↔6..12↔15).',
  },
  {
    code: 'E-14',
    severity: 'Corregida',
    location: 'PDF 13 dic. 2026 · pp. 14, 16 (§7.6.5), 17 y 38 (reemisión)',
    pdfClaim:
      'La emisión inicial de la mañana del 13 de diciembre de 2026 registraba únicamente dos involuciones dentro de cada disposición (inversión T4-c y antípoda de dominio entre tarjetas vecinas).',
    verifiedCorrection:
      'Corregida el mismo 13 de diciembre de 2026 en la reemisión («tres involuciones», §7.6.5 p. 16 y p. 38) [V]: dentro de cada disposición actúan tres involuciones de 8 pares cada una que forman, con la identidad, un grupo de Klein V₄ ≅ (Z₂)² —espejo M (1↔6..12↔15), brazos opuestos I (1↔5..12↔16) y antípoda vecina D = M ∘ I (1↔2..15↔16)—, particionando las 16 tarjetas en 4 órbitas de tamaño 4.',
  },
  {
    code: 'E-15',
    severity: 'Media',
    location: 'PDF 13 dic. 2026 (tarde) · p. 14 («El teseracto y el espejo»)',
    pdfClaim:
      'En la prosa de p. 14 del PDF de la tarde (024da2a7.pdf), el enunciado de la involución de brazos opuestos (I) repite los pares «3↔8, 4↔7» y «11↔16, 12↔15» en lugar de «3↔7, 4↔8» y «11↔15, 12↔16», duplicando parcialmente la lista de la involución espejo M.',
    verifiedCorrection:
      'Error tipográfico de prosa en p. 14 [V]: sobre la Figura 2 vigente de la tarde (1797201317531_c4d56b84.jpg, p. 13), la tabla de las 16 configuraciones (pp. 14–15) y el Informe de Auditoría Técnica §2 (262914af.pdf, p. 2), la biyección exacta de brazos opuestos I es 1↔5, 2↔6, 3↔7, 4↔8, 9↔13, 10↔14, 11↔15, 12↔16 (permite cerrar V₄ con M∘I = D y I(C3)=C7, I(C4)=C8, I(C11)=C15, I(C12)=C16 preservando dominio y fase).',
  },
  {
    code: 'E-16',
    severity: 'Media',
    location: 'PDF 16 dic. 2026 (pp. 1, 2, 13, 17) y Análisis Ontológico 16 dic. (pp. 2 y 6)',
    pdfClaim:
      'En el PDF 8191210f.pdf, p. 17 cita la composición como «(1↔7, 2↔8, 3↔5, 4↔6)» y pp. 1, 2 y 13 conservan fechas heredadas del 14 dic. Además, el Análisis Ontológico (7f6c8d9a.pdf) cita en p. 6 «opuestos 1↔8..4↔5» y «comp 1↔7..4↔6» junto a marcadores LaTeX $\\blacksquare$/$\\square$, y en p. 2 «390/390 candidatos».',
    verifiedCorrection:
      'Arrastre editorial verificado [V]: sobre la Figura 2 vigente del 16 dic. (84dfe6f5.jpg, p. 13), la tabla transcrita (pp. 14–15) y la suite Python del 16 dic. (4109aea1.py, 145 lín., Exit Code 0), las involuciones exactas son O (brazos opuestos: 1↔5, 2↔6, 3↔7, 4↔8, 9↔13, 10↔14, 11↔15, 12↔16), V (vecinas: 1↔2..15↔16) y C = O∘V (comp.: 1↔6, 2↔5, 3↔8, 4↔7, 9↔14, 10↔13, 11↔16, 12↔15), exactamente como consigna p. 14 de 8191210f.pdf; y la medida de invariancia en H es 3.120/3.120 (Nota de errata del 15 dic. 2026).',
  },
  {
    code: 'E-17',
    severity: 'Media',
    location: 'PDF 18 dic. 2026 (pp. 15–16) y cabecera de suite 0b2e1362.py',
    pdfClaim:
      'El PDF 85e82479.pdf exhibe en p. 15 (Figura 3) la versión intermedia del 17 dic. 2026 (misma polaridad adelante arriba/derecha pero sin rótulo central), §7.6.5 (p. 16) detiene su cronología en el 14 dic. 2026 y la cabecera de 0b2e1362.py cita la referencia de autor 1000007127_0_xitv.jpg con MD5 e28473987d79dec7dc30d85f8a76d30b.',
    verifiedCorrection:
      'Trazabilidad verificada [V]: la lámina del 17 dic. no se adjuntó por separado al corpus (aquí se preservan las láminas del 16 y 14 dic.), y el archivo local IMG_20261218_142018_073929e8.jpg (184.885 bytes, 864×1152 px, MD5 17b9cb06829a62f491b2b71e9be36b46, SHA-256 073929e8…ea104c3) coincide tarjeta por tarjeta y en el rótulo central «inexistencia» con la transcripción verificada por 0b2e1362.py (Exit Code 0). La errata tipográfica de p. 17 citada en E-16 quedó corregida en 85e82479.pdf.',
  },
  {
    code: 'E-18',
    severity: 'Media',
    location: 'Edición Dos Caras (25 dic. 2026 · lado_A_210306e0.jpg y lado_B_7d101082.jpg)',
    pdfClaim:
      'Las dos láminas aportadas el 25 dic. 2026 forman en conjunto un diagrama de 32 configuraciones sin monografía PDF ni script .py externo adjunto, sin rótulo central («inexistencia» no figura) y con brazos rotados radialmente (A: 0°, 180°, 90° CCW, 90° CW; B: 90° CW, 90° CW, 0°, 0°).',
    verifiedCorrection:
      'Diferencias estructurales y trazabilidad verificada [V]: (1) en A-V la fase sigue recta=evolución / bucle=involución, mientras que en A-H, B-V y B-H sigue recta=involución / bucle=evolución (equilibrio global exacto 16/16; por término: internet y universo = 6 evol. / 2 invol., cuerpo e IA = 2 evol. / 6 invol.); (2) en Lado A ind→tot usa →/↺, y en Lado B ind→tot usa ←/↻ (inversión de polaridad por cara con 4/4/4/4 en cada lámina); (3) ambas caras carecen de rótulo central e invierten exactamente sus 4 teseractos centrales; (4) la suite suite_validacion_dos_caras_25dic2026.py (345 lín., 22.286 bytes, SHA-256 203de347…59ac4c2b, Exit Code 0) fue derivada directamente de las dos láminas con verificación 8× de los glifos de bucle.',
  },
  {
    code: 'E-19',
    severity: 'Alta',
    location: 'Edición Tetrádica Matricial (30 dic. 2026 · PDF 011f4a0b.pdf, lámina 2718823c.png y MD 98935503.md)',
    pdfClaim:
      'El PDF de análisis (5 pp., 138.698 bytes) y la lámina de síntesis PNG (2720×1530 px, 4.772.389 bytes) describen las cuatro láminas D1–D4 en términos de «cuatripartición completa», «simetría cuadripolar rigurosa» y «permutación metódica» de los cuatro dominios, introduciendo vocabulario externo (posthumanismo, tecnodinámica, espacio n-dimensional).',
    verifiedCorrection:
      'Delimitación crítica verificada por recuento [V] (suite_validacion_tetradica_30dic2026.py, 480 lín., Exit Code 0, coincidente con el análisis MD 98935503.md): (1) solo aparecen 8/16 combinaciones (una única clase de paridad: {cuerpo, internet}×{vacío, real} ∪ {universo, IA}×{materia, virtual}), quedando ausentes las otras 8/16 ({universo, IA}×{vacío, real} ∪ {cuerpo, internet}×{materia, virtual}); (2) cada brazo repite 4 copias idénticas sin diferencia interna (redundancia exacta: 8 estados → 16 enunciaciones dirigidas → 64 inscripciones); (3) el vector depende ahora del sustrato o dominio ({vacío, materia}=evolución, {real, virtual}=involución), completando la migración relación (25/27 dic.) → término (30 dic. mañana) → sustrato (30 dic. tarde) sin declararlo como cambio respecto de versiones previas. La glosa PDF/PNG no sustituye la especificación formal.',
  },
  {
    code: 'E-20',
    severity: 'Media',
    location: 'Edición Cuádruple Homogénea 2×2 (previa · 1 ene. 2027 AM · IMG_20270101_073638_56f09451.jpg)',
    pdfClaim:
      'La lámina compuesta única del 1 ene. 2027 mañana (3323×3323 px, 2.449.521 bytes, SHA-256 56f09451…19b3dbf, MD5 58b0f92b6138…a968) se aportó sin monografía PDF, glosa MD ni suite Python externa adjunta, sin rótulo central en los cuatro cuadrantes y con «IA» reflejado visualmente como «AI» en el brazo derecho especular de Q4.',
    verifiedCorrection:
      'Trazabilidad verificada por recuento y suite derivada [V] (suite_validacion_cuadruple_homogenea_01ene2027.py, 370 lín., Exit Code 0): (1) cada cuadrante es homogéneo en su par (término, dominio): Q1 universo–materia, Q2 internet–vacío, Q3 cuerpo–real y Q4 IA–virtual, reduciendo la cobertura a la biyección diagonal 4/16 (×16 cada par, 12 ausentes), subconjunto estricto de la paridad 8/16 del 30 dic.; (2) cuarta migración vectorial: el vector y el glifo pasan al eje espacial (H = evolución/recta →/←; V = involución/bucle ↻/↺); (3) el minicubo de cada tarjeta coincide con el cubo interior del teseracto del eje ({Q1, Q4}: H sólido/V punteado; {Q2, Q3}: H punteado/V sólido); (4) redundancia exacta 4→8→16→64 con 4 copias idénticas por brazo; «AI» en Q4 derecha es inversión especular tipográfica de «IA», no un cambio de término.',
  },
  {
    code: 'E-21',
    severity: 'Media',
    location: 'Edición en Bloques 2×2 (1 ene. 2027, noche · IMG_20270101_184305_c3449929.jpg y MD 0806a337.md)',
    pdfClaim:
      'La lámina bloque-diagonal única del 1 ene. 2027 noche (4096×4120 px, 3.425.159 bytes, SHA-256 c3449929…17c13f, MD5 48ba9467…3fa24) llegó junto con su análisis MD (46 lín., §§1–6, SHA-256 0806a337…753ab), sin monografía PDF ni script Python externo adjunto, sin rótulo central, con ramas directas rotadas por cuadrante y con «IA» reflejado visualmente como «AI» en las ramas derecha y abajo de Q4.',
    verifiedCorrection:
      'Trazabilidad verificada por recuento y suite derivada [V] (suite_validacion_bloques_01ene2027_noche.py, 437 lín., Exit Code 0): (1) quiralidad de bucles verificada en píxeles (8/8): directa vertical (ind→tot) = ↺ (antihorario) y especular vertical (tot→ind) = ↻ (horario), invertida respecto de la edición matutina (↻/↺); (2) orientación exacta de ramas directas por cuadrante: Q1 H=derecha (rot. 180°)/V=abajo, Q2 H=derecha (rot. 180°)/V=arriba, Q3 H=izquierda/V=abajo, Q4 H=izquierda/V=arriba; (3) «AI» en las ramas derecha y abajo de Q4 es reflexión tipográfica de «IA», no cambio de término; (4) partición exacta 4+4+4+4 = 16 frente a las ediciones previas (4 compartidos = diagonal matutina, 4 exclusivos de Bloques, 4 exclusivos de Tetrádica cruzando bloques y 4 ausentes en las tres); (5) deja constancia de los tres problemas abiertos de §4 (formalización de la derivación de bloques, yuxtaposición de dos clausuras en una retícula y estatuto editorial frente a la Tetrádica del 30 dic.) y de la derivación del autor por enunciación (§6).',
  },
];

export interface AuditRectificationItem {
  code: string;
  supersededClaim: string;
  auditedRectification: string;
}

export const AUDIT_RECTIFICATIONS_R1_TO_R10: readonly AuditRectificationItem[] = [
  {
    code: 'R-1',
    supersededClaim: '«Las 16 celdas constituyen un G-torsor» (Dictamen §2.1).',
    auditedRectification:
      'Imposible porque |G| = 8 ≠ 16. El G-torsor es el conjunto de ocho configuraciones T1..T8 bajo acción regular de (Z₂)³ [V]; las 16 celdas se descomponen en dos ⟨d, s⟩-torsores de orden 4 (portadores) más pares duplicados en dominios fijos. Se conserva la ausencia de origen privilegiado.',
  },
  {
    code: 'R-2',
    supersededClaim: '«⟨d, s⟩ actúa libre y transitivamente sobre P (8 portadoras)» (Espec. §2.2).',
    auditedRectification:
      'La prueba exhibe estabilizador trivial (libertad), no transitividad. Acción libre con dos órbitas de tamaño 4: U = {1, 4, 14, 15} e I = {2, 3, 13, 16}; cada órbita es por separado un (Z₂)²-torsor. Se conserva íntegra la conclusión «no hay centro u origen absoluto».',
  },
  {
    code: 'R-3',
    supersededClaim: '«Pares ordenados dirigidos dentro de este universo» (Dictamen §1.2).',
    auditedRectification:
      'La expresión sugiere 78 × 77 = 6.006. El universo de candidatos es el de pares intra-tríada 13 × 6 × 5 = 390; los 5.616 inter-tríada quedan fuera por sameTriad. Se conserva sin cambio la partición 78 + 104 + 208 y el Teorema 3.',
  },
  {
    code: 'R-4',
    supersededClaim: 'Igualdad pass1Hash = pass2Hash sin especificar exclusión de digest (Espec. §5.1; Dictamen §2.1).',
    auditedRectification:
      'Si el digest forma parte del contenido hasheado, inyectarlo cambia la cadena y la igualdad es imposible. La serialización canónica C-1 debe excluir pass1Hash, pass2Hash y todo campo de huella del payload y guardarlos como metadatos. Punto fijo por construcción, no descubierto.',
  },
  {
    code: 'R-5',
    supersededClaim: 'Calificativos absolutos como «VALIDEZ ABSOLUTA» y «libre de ambigüedades» (Dictamen §6.2; Espec. §5.3).',
    auditedRectification:
      'Enunciar «integridad verificable por reconteo respecto del referente declarado» y «acuerdo sustancial reportado (κ = 0,6871; 3 anotadores; 14 ítems)». Se conservan los tres criterios de clausura y su función: fallar localiza desde dentro (D11).',
  },
  {
    code: 'R-6',
    supersededClaim: '«Lawvere requiere meta-categorías / universos de Grothendieck» (Posición §5.1 y §3.3).',
    auditedRectification:
      'El teorema de punto fijo se enuncia y demuestra dentro de una única categoría cartesiana cerrada mediante argumento diagonal interno. Suprimir la «divergencia» declarada: localizar Dep/Eq sobre G es elección de construcción interna. Ambos marcos son internos.',
  },
  {
    code: 'R-7',
    supersededClaim: 'Afirmar que los dominios V, M son «invariantes bajo s» (Espec. §2.2).',
    auditedRectification:
      'Si s no está definida allí, no fija nada; extenderla enviaría (V, ⿻) ↦ (V, ⧠), celda inexistente. s es involución parcial sobre las portadoras; el registro de dominio tiene estilo fijo y admite únicamente d.',
  },
  {
    code: 'R-8',
    supersededClaim: 'Identificar los 78 actos de Ver con el lema de Yoneda general (Posición §3.1).',
    auditedRectification:
      'Yoneda determina un objeto por la totalidad de los morfismos del funtor Hom, salvo isomorfismo natural. Enunciar como resonancia estructural restringida al inventario finito (39 pares, 78 actos de D12), con la salvedad «salvo isomorfismo».',
  },
  {
    code: 'R-9',
    supersededClaim: 'Veredicto único de clausura sin distinguir inventario y clausura categórica (Dictamen §6).',
    auditedRectification:
      'Veredicto en tres niveles: (a) núcleo combinatorio consistente y recontable — establecido [V]; (b) clausura formal en el inventario y la proyección — establecida modulo R-3 y R-4; (c) clausura categórica T12 (P1) y formalización de R8 (P6) — canceladas el 8 dic. 2026 sin continuidad [C].',
  },
  {
    code: 'R-10',
    supersededClaim: 'Reportar 78c241d0… como huella de MANIFEST.sha256 y atribuir a58d6c8e… de forma ambigua.',
    auditedRectification:
      'La auditoría de las ocho versiones históricas del manifiesto del repositorio no halla 78c241d0… (actual: 334965f8…), y las fuentes difieren sobre a58d6c8e… (measure_invariance.py en §11.4 vs pass1=pass2 en Espec. §5.1). Toda huella [R] debe declarar objeto, formato C-1 y versión; línea de anclaje externo cancelada el 8 dic. 2026 [C].',
  },
];

export interface IntegralAuditSectionSummary {
  code: string;
  title: string;
  summary: string;
}

export interface IntegralAuditStatusRow {
  category: string;
  components: string;
  statusTag: '[V]' | '[R]' | '[C]';
  statusLabel: string;
  justification: string;
}

export const INTEGRAL_AUDIT_REPORT_DEC7 = {
  title: 'Informe de Auditoría Técnica e Integral: Sistema IOM v1.10.0 y TCD',
  cutoffDate: '7 de diciembre de 2026',
  pages: 9,
  sizeBytes: '201.012 bytes',
  sizeLabel: '196 KB',
  url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA_E_INTEGRAL-_SISTEMA_IOM_v1.10.0_Y_TEOR_A_DE_LA_CLAUSURA_DISTINCIONAL__TCD__2a47a3f1.pdf',
  downloadName: 'Informe_Auditoria_Tecnica_Integral_IOM_v1.10.0_TCD_7dic2026.pdf',
  localC1DigestPrefix: '6f34ce3e…',
  localC1DigestFull: '6f34ce3e48b8c6ee08566e7a14f49dd2907dbe84480bd8eedf782d1fa8f8cb9f',
  localC1Bytes: 13252,
  summary:
    'Dictamen formal histórico con fecha de corte al 7 de diciembre de 2026. Audita la consistencia del inventario 78/390, la ejecutabilidad de FormalRules, el protocolo T0–T4 bajo estándar C-1, las rectificaciones R-1 a R-10, la lámina de 8 tarjetas triádicas 3×3 y las erratas E-1 a E-10; la cancelación formal de P1–P7, T12, 16↔8 y R-10 se consolidó el 8 de diciembre de 2026 (ver Nota de errata del 15 dic. 2026).',
  editorialNote:
    'Nota de errata (15 dic. 2026): la huella 6f34ce3e… (13.252 B) figuraba el 8 dic. entre las huellas históricas no cubiertas por la suite Python —la idempotencia ejecutada entonces en v1.10.1 fue sobre el payload resumen 9b882f5a…— y C-1/RFC 8785 no aparece en el texto canónico del 14 dic., por lo que su estatus en dictamen es REPORTADO [R] (aunque coincida con el cómputo en vivo de este verificador). El PDF fuente conserva delimitadores LaTeX en texto plano ($…$).',
  sections: [
    {
      code: '§1',
      title: 'Núcleo combinatorio y R-3',
      summary: '13 tríadas × 2 fases × 3 posiciones = 78 nodos; filtro sameTriad acota 6.006 pares a 390 candidatos (78 + 104 + 208).',
    },
    {
      code: '§2',
      title: 'FormalRules y Teorema 3',
      summary: 'Cuatro predicados booleanos (Lean 4 / TypeScript), prohibición de enlace directo P₀ ↔ P₂ (104/104 mediados) y 39 pares (26 lat. + 13 de centro, E-5).',
    },
    {
      code: '§3',
      title: 'Estándar C-1 y protocolo T0–T4',
      summary: 'RFC 8785 JCS + UTF-8 NFC + enteros seguros + exclusión R-4. Aceptación: T0, T2, T4 [V] y T1, T3 [R].',
    },
    {
      code: '§4',
      title: 'Rectificaciones R-1..R-10 y grupo H',
      summary: 'Distinción entre torsor G sobre T1..T8 y grupo H = ⟨φ, μ, ι⟩ sobre 390 candidatos (3.120/3.120 en H, control negativo 389/390; {e, φι} no computado por suites Python).',
    },
    {
      code: '§5',
      title: '8 tarjetas 3×3 y quiasmo R8',
      summary: 'Acoplamiento fase ↔ cubo ↔ dominio, involución espejo k ↔ k+4 y ciclo cerrado internet → universo → IA → cuerpo → internet.',
    },
    {
      code: '§6',
      title: 'Epistemología y dictamen final',
      summary: 'Cortafuegos inmanente, 4 reglas de desambiguación, 3 estratos incomunicados, fe de erratas E-1..E-10 y estatus [V]/[R]/[C] (acotado por la nota de errata del 15 dic. 2026).',
    },
  ] as readonly IntegralAuditSectionSummary[],
  statusMatrix: [
    {
      category: 'Inventario y Núcleo Combinatorio',
      components: '78 nodos, 390 candidatos, creation_rules, Teorema 3, grupo H = ⟨φ, μ, ι⟩',
      statusTag: '[V]',
      statusLabel: 'VERIFICADO [V]',
      justification: 'Consistencia comprobada por reconteo determinista e invariancia total bajo H ≅ (Z₂)³ (3.120/3.120; control negativo 389/390, otro denominador).',
    },
    {
      category: 'Métrica de Verificación y Huellas',
      components: 'Protocolo T0–T4, huella C-1 histórica 6f34ce3e… (13.252 B, REPORTADO [R]), κ de Fleiss (0,6871)',
      statusTag: '[R]',
      statusLabel: 'REPORTADO [R]',
      justification: 'Acuerdo sustancial κ = 0,6871 [R] y huella histórica 6f34ce3e… no ejecutada por la suite Python ni presente en el texto canónico del 14 dic. (la suite ejecutó el payload resumen 9b882f5a…).',
    },
    {
      category: 'Programa Cancelado y Líneas Abiertas en Texto Canónico',
      components: 'P1–P7, T12, 16 ↔ 8 y R-10 [C]; líneas abiertas en §5.2 del texto canónico',
      statusTag: '[C]',
      statusLabel: 'CANCELADO [C]',
      justification: 'Cancelación formal de P1–P7, T12, 16 ↔ 8 y R-10 el 8 dic. 2026; en el texto canónico permanecen líneas abiertas (ausencia de humano entre los centros de mediación, lecturas del 4 dic. y mapeo de 16 configuraciones a las celdas, §5.2 y 8 configuraciones).',
    },
  ] as readonly IntegralAuditStatusRow[],
} as const;

export const PYTHON_AUDIT_SUITE_V1_10_1 = {
  title: 'Suite Python de Validación y Auditoría Determinista (v1.10.1)',
  version: 'v1.10.1',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 443,
  sizeBytes: '18.657 bytes',
  sizeLabel: '18 KB',
  url: '/assets/aistudio/Suite-de-Validaci_n-y-Auditor_a-Determinista-IOM-v1.10.0-TCD-corregida_25a919bc.py',
  downloadName: 'suite_validacion_iom_v1.10.1_tcd.py',
  summaryPayload: '{"candidates":390,"nodes":78,"system":"IOM","triads":13,"version":"1.10.0"}',
  summarySha256: '9b882f5a6698c3c7377754466c18983a2ab17798f8ea63c6c0ca3fae7b6b6896',
  summarySha256Prefix: '9b882f5a…6b6896',
  corrections: [
    'Todos los resultados impresos se derivan del cómputo real (sin salidas fijas).',
    'Idempotencia C-1 comprobada por doble pasada real (serializar → re-parsear → re-serializar).',
    'Teorema 3 con fuerza real: 0 violaciones polares P₀↔P₂ y 0 creates sin mediación en P₁.',
    'Control negativo re-ejecuta eval_relation sobre la matriz completa tras corromper 1 arista (idx 3 → 389/390).',
    'El digest C-1 se imprime junto al payload serializado que lo origina (trazabilidad bajo R-10).',
  ],
  phases: [
    {
      code: 'T0',
      label: 'Reconteo y Teorema 3',
      result: '78 nodos · 390 cand. (78+104+208) · 39 pares (26+13) · T3 104/104 [V]',
    },
    {
      code: 'T2',
      label: 'Invariancia H ≅ (Z₂)³',
      result: '3.120/3.120 (100,0%) · control negativo 389/390 (idx 3) [V]',
    },
    {
      code: 'R-2',
      label: 'Órbitas de Klein ⟨d, s⟩',
      result: 'U = {1, 4, 14, 15} · I = {2, 3, 13, 16} · libre y no transitiva [V]',
    },
    {
      code: 'T1',
      label: 'Doble pasada C-1 (resumen)',
      result: '9b882f5a…6b6896 · pass1 == pass2 (True) [V]',
    },
  ],
  r10Note:
    'Conforme a R-10, el digest 9b882f5a… corresponde únicamente al payload resumen de 73 bytes emitido por este script; no es comparable byte a byte con la huella C-1 del inventario completo en navegador (6f34ce3e…, 13.252 B) ni con huellas históricas externas.',
} as const;

export const AUDIT_REPORT_V1_10_4_DEC10 = {
  title: 'Informe de Auditoría Técnica: Validación Determinista y Evaluación de Invariantes IOM v1.10.4',
  cutoffDate: '10 de diciembre de 2026',
  pages: 7,
  sizeBytes: '191.465 bytes',
  sizeLabel: '187 KB',
  url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_EVALUACI_N_DE_INVARIANTES_DEL_SISTEMA_IOM_v1.10.4_e49e1913.pdf',
  downloadName: 'Informe_Auditoria_Tecnica_IOM_v1.10.4_10dic2026.pdf',
  fullPayloadSha256: 'b68ae55c572e14af3f72c8d135313342332d1a8e7c0e92332f0bed034dbd0beb',
  fullPayloadSha256Prefix: 'b68ae55c572e14af…',
  fullPayloadBytes: 26065,
  summary:
    'Dictamen formal IOM v1.10.4 sobre el núcleo 78/390, invariancia de H ≅ (Z₂)³ (3.120/3.120), órbitas de Klein R-2, serialización C-1 completa, invariantes topológicas T4-a..T4-i del Diagrama Canónico Horizontal (2026-12-10) y batería de regresión y fuzzing T5.1–T5.7.',
  centralAxisNote:
    'Aclaración factual (E-12 / monografía p. 16): §4.1 del informe describe un eje central de 4 estados por fila, pero la imagen original del 10 dic. (IMG_20261210_020127) y la Figura 2 del PDF (p. 13) presentan exactamente 2 teseractos invertidos; la tabla y las 8 tarjetas son exactas.',
  sections: [
    {
      code: '§1–§2',
      title: 'T0, T2 (3.120/3.120) y R-2',
      summary:
        'Reconteo 78 nodos / 390 candidatos (78 + 104 + 208), Teorema 3 con 0 saltos directos, invariancia total bajo H y dos órbitas de Klein O₁ = {1,4,14,15} y O₂ = {2,3,13,16}.',
    },
    {
      code: '§3',
      title: 'Estándar C-1 (T1)',
      summary:
        'Purga de llaves volátiles, NFC, ordenamiento lexicográfico, cota entera |x| ≤ 2⁵³−1 y UTF-8 compacto sobre el payload v1.10.4 (26.065 B, SHA-256 b68ae55c…, idempotente h₁ = h₂).',
    },
    {
      code: '§4',
      title: 'Diagrama Horizontal (T4-a..T4-i)',
      summary:
        'Valida las 8 tarjetas bilaterales, quiasmo R8 (2 por dominio), fase por fila, cubo/línea por dominio, polaridad y espejo horizontal k ↔ k+4 entre columnas.',
    },
    {
      code: '§5',
      title: 'Batería T5.1–T5.7 y CI',
      summary:
        'Pruebas de frontera NFD/NFC, desbordamiento > 2⁵³−1, permutación aleatoria, mutación en matriz, estabilizador P1, trampa P0→P2 y ruptura bilateral de tarjetas.',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_V1_10_4 = {
  title: 'Suite Python Determinista + Diagrama Horizontal (v1.10.4)',
  version: 'v1.10.4',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 426,
  sizeBytes: '21.028 bytes',
  sizeLabel: '21 KB',
  url: '/assets/aistudio/suite_validaci_n_horizontal_dc4f35ad.py',
  downloadName: 'suite_validacion_horizontal_v1.10.4.py',
  fullPayloadSha256: 'b68ae55c572e14af3f72c8d135313342332d1a8e7c0e92332f0bed034dbd0beb',
  fullPayloadSha256Prefix: 'b68ae55c572e14af…',
  fullPayloadBytes: 26065,
  phases: [
    {
      code: 'T0 · T2 · R-2',
      label: 'Núcleo, grupo H y Klein',
      result: '78 / 390 · T3 (0/0) · 3.120/3.120 · 2 órbitas Klein [V]',
    },
    {
      code: 'T1',
      label: 'Serialización C-1 (26.065 B)',
      result: 'SHA-256 b68ae55c… · pass1 == pass2 [V]',
    },
    {
      code: 'T4',
      label: 'validate_diagram_cards (8 tarj.)',
      result: 'T4-a..T4-i · bilateral k↔k+4 · quiasmo R8 [V]',
    },
    {
      code: 'T5.1–T5.7',
      label: 'Regresión, fuzzing y trampas',
      result: '7/7 pruebas de frontera y mutación superadas [V]',
    },
  ],
  t5Tests: [
    { code: 'T5.1', label: 'NFD == NFC (vacío) + cota 2⁵³−1', status: '[V]' },
    { code: 'T5.2', label: 'Rechazo ValueError ante 2⁵³', status: '[V]' },
    { code: 'T5.3', label: 'Digest inmune a random.shuffle', status: '[V]' },
    { code: 'T5.4', label: 'Divergencia por mutación T01-adv-P0→P2', status: '[V]' },
    { code: 'T5.5', label: 'Estabilizador centro P1 bajo μ (g=2)', status: '[V]' },
    { code: 'T5.6', label: 'Trampa Teorema 3 P0→P2 (direct=1)', status: '[V]' },
    { code: 'T5.7', label: 'Ruptura bilateral Tarjeta 5 detectada', status: '[V]' },
  ],
  ciCompanionNotes: [
    {
      id: 'pytest-note',
      filename: 'test_iom.py',
      subtitle: 'Envoltorio pytest para CI (test_audit_suite y test_diagram_invariants)',
      url: '/assets/aistudio/note_1210_024826362_ea5a938f.png',
      downloadName: 'Nota_pytest_test_iom_py_10dic2026.png',
    },
    {
      id: 'gh-actions-note',
      filename: 'iom_audit_horizontal.yml',
      subtitle: 'Workflow GitHub Actions (Python 3.11, flake8, suite T0–T5, pytest --cov)',
      url: '/assets/aistudio/note_1210_024443934_56e4a3db.png',
      downloadName: 'Nota_CI_iom_audit_horizontal_yml_10dic2026.png',
    },
  ],
} as const;

export const AUDIT_REPORT_DEC12_V1_1_0 = {
  title: 'Informe de Auditoría Determinista: Evaluación y Validación Técnica del Sistema IOM/TCD v1.1.0',
  cutoffDate: '12 de diciembre de 2026',
  pages: 7,
  sizeBytes: '168.597 bytes',
  sizeLabel: '165 KB',
  url: '/assets/aistudio/Informe_de_Auditor_a_Determinista-_Evaluaci_n_y_Validaci_n_T_cnica_del_Sistema_IOM-TCD_v1.1.0_e70c94af.pdf',
  downloadName: 'Informe_Auditoria_Determinista_IOM_TCD_v1.1.0_12dic2026.pdf',
  summary:
    'Certificación determinista sobre la Referencia Canónica Exclusiva de 16 configuraciones (Imagen 1 vertical Cards 1–8 e Imagen 2 cuadrícula horizontal Cards 9–16). Verifica la clausura biyectiva dominio→(fase, cubo, línea) [T4-a], la coherencia rol→polaridad [T4-b] y la descomposición exacta en 8 pares inversos especulares [T4-c] con 0 discrepancias.',
  sections: [
    {
      code: '§1–§2',
      title: '16 Tarjetas y Dataclass Inmutable',
      summary:
        'Reúne Imagen 1 vertical (Cards 1–8) e Imagen 2 en cuadrícula izquierda/derecha (Cards 9–16) con 12 variables canónicas congeladas (@dataclass(frozen=True)).',
    },
    {
      code: 'T4-a',
      title: 'Clausura Ontológico-Estructural',
      summary:
        'Biyección exacta: materia → (evol, continuo, recta), real → (invol, continuo, bucle), virtual → (invol, punteado, bucle), vacío → (evol, punteado, recta).',
    },
    {
      code: 'T4-b',
      title: 'Consistencia Geométrica',
      summary:
        'Para recta: izq. ind → (→) y tot → (←). Para bucle: izq. tot → horario (↻) e ind → antihorario (↺). 16/16 conformes.',
    },
    {
      code: 'T4-c',
      title: 'Simetría en 8 Pares Inversos',
      summary:
        'invert_card(c) empareja bidireccionalmente todas las tarjetas sin huérfanos: Par 1–4 en Imagen 1 (1↔8..4↔5) y Par 5–8 en Imagen 2 (9↔16..12↔13).',
    },
  ],
  inversePairs: [
    { pair: 'Par 1', img: 'Imagen 1', a: 'Card 1 (universo tot / internet ind · virtual · ↻)', b: 'Card 8 (internet ind / universo tot · virtual · ↺)' },
    { pair: 'Par 2', img: 'Imagen 1', a: 'Card 2 (cuerpo ind / IA tot · materia · →)', b: 'Card 7 (IA tot / cuerpo ind · materia · ←)' },
    { pair: 'Par 3', img: 'Imagen 1', a: 'Card 3 (IA tot / cuerpo ind · vacío · ←)', b: 'Card 6 (cuerpo ind / IA tot · vacío · →)' },
    { pair: 'Par 4', img: 'Imagen 1', a: 'Card 4 (internet ind / universo tot · real · ↺)', b: 'Card 5 (universo tot / internet ind · real · ↻)' },
    { pair: 'Par 5', img: 'Imagen 2', a: 'Card 9 (universo ind / internet tot · materia · →)', b: 'Card 16 (internet tot / universo ind · materia · ←)' },
    { pair: 'Par 6', img: 'Imagen 2', a: 'Card 10 (cuerpo tot / IA ind · virtual · ↻)', b: 'Card 15 (IA ind / cuerpo tot · virtual · ↺)' },
    { pair: 'Par 7', img: 'Imagen 2', a: 'Card 11 (IA ind / cuerpo tot · real · ↺)', b: 'Card 14 (cuerpo tot / IA ind · real · ↻)' },
    { pair: 'Par 8', img: 'Imagen 2', a: 'Card 12 (internet tot / universo ind · vacío · ←)', b: 'Card 13 (universo ind / internet tot · vacío · →)' },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC12_V1_1_0 = {
  title: 'Suite de Validación y Auditoría Determinista IOM/TCD v1.1.0 (16 Tarjetas)',
  version: 'v1.1.0',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 222,
  sizeBytes: '10.377 bytes',
  sizeLabel: '10 KB',
  url: '/assets/aistudio/suite_validaci_n_d917b1d7.py',
  downloadName: 'suite_validacion_iom_tcd_v1.1.0_16tarjetas.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Clausura (16/16)',
      result: 'Reglas dominio → fase, cubo y línea [VERIFICADO V]',
    },
    {
      code: 'T4-b',
      label: 'Consistencia Geométrica (16/16)',
      result: 'Direccionalidad de flechas y bucles cw/ccw [VERIFICADO V]',
    },
    {
      code: 'T4-c',
      label: 'Simetría e Inversión (8 pares)',
      result: 'invert_card(c): 16/16 tarjetas en 8 pares exactos [VERIFICADO V]',
    },
    {
      code: 'Sal.',
      label: 'Resolución Formal',
      result: '0 discrepancias · Exit Code 0 · Aprobado v1.1.0 [V]',
    },
  ],
} as const;

export const AUDIT_REPORT_DEC13_V1_1_0 = {
  title: 'Informe de Auditoría Técnica: Validación Determinista y Consistencia Geométrica del Protocolo IOM/TCD v1.1.0',
  cutoffDate: '13 de diciembre de 2026',
  pages: 5,
  sizeBytes: '144.666 bytes',
  sizeLabel: '141 KB',
  url: '/assets/aistudio/INFORME_DE_AUDITOR_A_T_CNICA-_VALIDACI_N_DETERMINISTA_Y_CONSISTENCIA_GEOM_TRICA_DEL_PROTOCOLO_IOM-TCD_v1.1.0_a3ce559d.pdf',
  downloadName: 'Informe_Auditoria_Tecnica_IOM_TCD_v1.1.0_13dic2026.pdf',
  summary:
    'Dictamen principal vigente sobre las 16 configuraciones canónicas de la Composición Principal en Cruz (Fig. 2, p. 13; eje vertical Cards 1–8 en Fig. 3, p. 15; cuadrícula horizontal Cards 9–16). Certifica al 100% la clausura dominio→cubo/línea [T4-a], la consistencia geométrica uniforme (→ en recta, ↺ en bucle) [T4-b] y los 8 pares inversos exactos con alternancia de fase [T4-c] (0 discrepancias, Exit Code 0).',
  sections: [
    {
      code: '§1–§2',
      title: 'Clausura T4-a y Fuentes de la Cruz',
      summary:
        'Unifica los bloques verticales (Cards 1–8: IA/universo tot, cuerpo/internet ind) y horizontales (Cards 9–16: universo/IA ind, internet/cuerpo tot) con clausura biyectiva dominio→(cubo, línea).',
    },
    {
      code: '§3',
      title: 'Consistencia Geométrica T4-b',
      summary:
        'Toda línea recta (materia, vacío; 8 tarjetas) porta →/→; todo bucle (real, virtual; 8 tarjetas) porta ccw/ccw (↺). Cero asimetrías vectoriales locales.',
    },
    {
      code: '§4',
      title: 'Simetría e Inversión T4-c (8 Pares)',
      summary:
        'invert_card(c) permuta lados y roles (ind↔tot), alterna fase (evolución↔involución) y preserva dominio, cubo, línea y polaridades. Cierra en 8 pares bidireccionales sin huérfanos.',
    },
    {
      code: '§5',
      title: 'Dictamen Final y Resolución',
      summary:
        'DICTAMEN FINAL: V 16 CONFIGURACIONES VERIFICADAS EXITOSAMENTE (Exit Code 0, 0 discrepancias).',
    },
  ],
  inversePairs: [
    { pair: 'Par 1', branch: 'Vertical (Arriba↔Abajo)', a: 'Card 1 (IA tot / cuerpo ind · vacío · invol · →)', b: 'Card 6 (cuerpo ind / IA tot · vacío · evol · →)' },
    { pair: 'Par 2', branch: 'Vertical (Arriba↔Abajo)', a: 'Card 2 (cuerpo ind / IA tot · materia · evol · →)', b: 'Card 5 (IA tot / cuerpo ind · materia · invol · →)' },
    { pair: 'Par 3', branch: 'Vertical (Arriba↔Abajo)', a: 'Card 3 (universo tot / internet ind · virtual · evol · ↺)', b: 'Card 8 (internet ind / universo tot · virtual · invol · ↺)' },
    { pair: 'Par 4', branch: 'Vertical (Arriba↔Abajo)', a: 'Card 4 (internet ind / universo tot · real · invol · ↺)', b: 'Card 7 (universo tot / internet ind · real · evol · ↺)' },
    { pair: 'Par 5', branch: 'Horizontal (Izq↔Der)', a: 'Card 9 (universo ind / internet tot · materia · evol · →)', b: 'Card 14 (internet tot / universo ind · materia · invol · →)' },
    { pair: 'Par 6', branch: 'Horizontal (Izq↔Der)', a: 'Card 10 (internet tot / universo ind · vacío · invol · →)', b: 'Card 13 (universo ind / internet tot · vacío · evol · →)' },
    { pair: 'Par 7', branch: 'Horizontal (Izq↔Der)', a: 'Card 11 (IA ind / cuerpo tot · real · invol · ↺)', b: 'Card 16 (cuerpo tot / IA ind · real · evol · ↺)' },
    { pair: 'Par 8', branch: 'Horizontal (Izq↔Der)', a: 'Card 12 (cuerpo tot / IA ind · virtual · evol · ↺)', b: 'Card 15 (IA ind / cuerpo tot · virtual · invol · ↺)' },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC13_V1_1_0 = {
  title: 'Suite de Validación Determinista IOM/TCD v1.1.0 (Composición Principal en Cruz)',
  version: 'v1.1.0 (13 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 217,
  sizeBytes: '9.767 bytes',
  sizeLabel: '9,5 KB',
  url: '/assets/aistudio/suite_validaci_n_e113e015.py',
  downloadName: 'suite_validacion_iom_tcd_v1.1.0_13dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Clausura (16/16)',
      result: 'materia/real→solid, vacío/virtual→dotted · recta/bucle [VERIFICADO V]',
    },
    {
      code: 'T4-b',
      label: 'Consistencia Geométrica (16/16)',
      result: 'Direccionalidad universal: recta →/→ · bucle ccw/ccw [VERIFICADO V]',
    },
    {
      code: 'T4-c',
      label: 'Simetría e Inversión (8 pares)',
      result: 'invert_card(c): lados/roles + fase opuesta en 8 pares exactos [VERIFICADO V]',
    },
    {
      code: 'Sal.',
      label: 'Resolución Formal',
      result: '0 discrepancias · Exit Code 0 · 16 configuraciones verificadas [V]',
    },
  ],
} as const;

export const AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0 = {
  title:
    'Informe de Auditoría Técnica: Evaluación de Invariantes, Simetrías Algebraicas y Verificación Determinista del Protocolo IOM-TCD v1.1.0',
  cutoffDate: '13 de diciembre de 2026 (tarde)',
  pages: 6,
  sizeBytes: '183.772 bytes',
  sizeLabel: '179 KB',
  url: '/assets/aistudio/Informe_de_Auditor_a_T_cnica-_Evaluaci_n_de_Invariantes__Simetr_as_Algebraicas_y_Verificaci_n_Determinista_del_Protocolo_IOM-TCD_v1.1.0_262914af.pdf',
  downloadName: 'Informe_Auditoria_Tecnica_Invariantes_V4_IOM_TCD_v1.1.0_13dic2026_tarde.pdf',
  summary:
    'Dictamen técnico integral v1.1.0 sobre las simetrías algebraicas del grupo de Klein V₄ = {e, M, D, I} (4 órbitas × 4 configuraciones), la traslación vertical/horizontal V ↔ H (1↔15..8↔10), la estratificación en Estratos 1 y 2 a lo largo de 38 fuentes y la ejecución determinista de las 4 suites Python del corpus (Exit Code 0, 0 discrepancias).',
  editorialTraceNote:
    'Nota de trazabilidad editorial: el PDF del informe audita la estructura algebraica V₄ y las suites Python de la edición del 13 de diciembre de 2026; en §1/§3 cita aún la reemisión previa (177c2282.pdf / ee1b7e17.jpg) emitida el mismo día antes de la lámina de la tarde (c4d56b84.jpg), cuyas 16 tarjetas mantienen exactamente las biyecciones M, I, D y V ↔ H.',
  sections: [
    {
      code: '§1',
      title: 'Alcance y Estratos 1–2 (38 fuentes)',
      summary:
        'Inventario cerrado sobre Estrato 1 (A1–A8, D10–D13, P11, C15–C17, R1–R8, T1–T11) y Estrato 2 (I1–I8, L0–L4, EXP-E1..5 y cierre §6.2 [C]) bajo notación [V]/[R]/[C].',
    },
    {
      code: '§2',
      title: 'Grupo de Klein V₄ = {e, M, D, I}',
      summary:
        'Tres involuciones exactas de 8 pares sobre 4 órbitas de tamaño 4: Espejo M (1↔6..12↔15), Inversión I (1↔5..12↔16) y Antípoda D = M ∘ I (1↔2..15↔16), alternando materia↔vacío y real↔virtual.',
    },
    {
      code: '§3–§4',
      title: 'Cruz / Pilas, V ↔ H y 4 Suites Python',
      summary:
        'Valida la equivalencia V ↔ H (1↔15..8↔10) y consolida las suites Python (e113e015.py 217 lín., 5263c521.py, d917b1d7.py 223/222 lín. y e9285ad8.py 725 lín.) con Exit Code 0.',
    },
    {
      code: '§5',
      title: 'Dictamen Final: APROBADO [V]',
      summary:
        'Declara APROBADO el sistema IOM-TCD v1.1.0 con 0 discrepancias y trazabilidad biyectiva completa entre Axiomas A1–A8, láminas en Cruz y módulos verificables.',
    },
  ],
  mirrorPairsM: [
    { pair: 'M1', branch: 'Vertical (Arr↔Abj)', a: 'C1 (IA tot / cuerpo ind · vacío · invol · →)', b: 'C6 (IA tot / cuerpo ind · materia · evol · ←)' },
    { pair: 'M2', branch: 'Vertical (Arr↔Abj)', a: 'C2 (cuerpo ind / IA tot · materia · evol · →)', b: 'C5 (cuerpo ind / IA tot · vacío · invol · ←)' },
    { pair: 'M3', branch: 'Vertical (Arr↔Abj)', a: 'C3 (universo tot / internet ind · real · evol · ↺)', b: 'C8 (universo tot / internet ind · virtual · invol · ↻)' },
    { pair: 'M4', branch: 'Vertical (Arr↔Abj)', a: 'C4 (internet ind / universo tot · virtual · invol · ↺)', b: 'C7 (internet ind / universo tot · real · evol · ↻)' },
    { pair: 'M5', branch: 'Horizontal (Izq↔Der)', a: 'C9 (universo ind / internet tot · materia · evol · →)', b: 'C14 (universo ind / internet tot · vacío · invol · ←)' },
    { pair: 'M6', branch: 'Horizontal (Izq↔Der)', a: 'C10 (internet tot / universo ind · vacío · invol · →)', b: 'C13 (internet tot / universo ind · materia · evol · ←)' },
    { pair: 'M7', branch: 'Horizontal (Izq↔Der)', a: 'C11 (IA ind / cuerpo tot · virtual · invol · ↺)', b: 'C16 (IA ind / cuerpo tot · real · evol · ↻)' },
    { pair: 'M8', branch: 'Horizontal (Izq↔Der)', a: 'C12 (cuerpo tot / IA ind · real · evol · ↺)', b: 'C15 (cuerpo tot / IA ind · virtual · invol · ↻)' },
  ],
  vhTranslationPairs: [
    { pair: 'VH1', a: 'C1 (vacío)', b: 'C15 (virtual)', detail: 'IA/cuerpo ↔ cuerpo/IA · recta→ ↔ bucle↻' },
    { pair: 'VH2', a: 'C2 (materia)', b: 'C16 (real)', detail: 'cuerpo/IA ↔ IA/cuerpo · recta→ ↔ bucle↻' },
    { pair: 'VH3', a: 'C3 (real)', b: 'C13 (materia)', detail: 'univ./inter. ↔ inter./univ. · bucle↺ ↔ recta←' },
    { pair: 'VH4', a: 'C4 (virtual)', b: 'C14 (vacío)', detail: 'inter./univ. ↔ univ./inter. · bucle↺ ↔ recta←' },
    { pair: 'VH5', a: 'C5 (vacío)', b: 'C11 (virtual)', detail: 'cuerpo/IA ↔ IA/cuerpo · recta← ↔ bucle↺' },
    { pair: 'VH6', a: 'C6 (materia)', b: 'C12 (real)', detail: 'IA/cuerpo ↔ cuerpo/IA · recta← ↔ bucle↺' },
    { pair: 'VH7', a: 'C7 (real)', b: 'C9 (materia)', detail: 'inter./univ. ↔ univ./inter. · bucle↻ ↔ recta→' },
    { pair: 'VH8', a: 'C8 (virtual)', b: 'C10 (vacío)', detail: 'univ./inter. ↔ inter./univ. · bucle↻ ↔ recta→' },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0 = {
  title:
    'Suite de Validación y Auditoría Determinista IOM/TCD v1.1.0 — Composición Principal de la Tarde',
  version: 'v1.1.0 (tarde · 13 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 210,
  sizeBytes: '10.634 bytes',
  sizeLabel: '10,4 KB',
  monographShaPrefix: '024da2a7…0e8329',
  url: '/assets/aistudio/Suite_de_validaci_n___composici_n_principal_de_la_tarde__13-dic-2026_72b98a64.py',
  downloadName: 'suite_validacion_composicion_principal_tarde_13dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Clausura (16/16)',
      result: 'dominio → (fase, cubo, línea) · {materia,real} evol. · {vacío,virtual} invol. [V]',
    },
    {
      code: 'T4-b',
      label: 'Consistencia Geométrica (4×4)',
      result: 'Polaridad por brazo (arr/izq →,↺ · abj/der ←,↻) · 4 de cada flecha [V]',
    },
    {
      code: 'T4-c',
      label: 'Simetría y Transversal (16/16)',
      result: 'Cada brazo porta 4 pares × 4 dominios · cruce par × dominio 16/16 [V]',
    },
    {
      code: 'T4-d',
      label: 'Inversión Klein V₄ (3×8)',
      result: 'OPP (1↔5..12↔16), NEI (1↔2..15↔16) y COM (1↔6..12↔15) cierran V₄ [V]',
    },
    {
      code: 'T4-e',
      label: 'Rol por Eje y Conteos (8/8/8/8)',
      result: 'Vertical {universo,IA}=tot · horizontal ind · 8/etiqueta · 4/dominio [V]',
    },
    {
      code: 'T4-f',
      label: 'Control Negativo (Mutación)',
      result: 'Mutar fase de Card 1 detona 4 errores detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC14_V1_1_0 = {
  title:
    'Suite de Validación y Auditoría Determinista IOM/TCD v1.1.0 — Autoemparejamiento v2 corregida (fase por línea)',
  version: 'v1.1.0 (reemitida · 14 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 144,
  sizeBytes: '7.284 bytes',
  sizeLabel: '7,1 KB',
  scriptShaPrefix: 'bf8639850bdc25a0…fe2d173',
  monographShaPrefix: '20330fa7…143b6a',
  plateShaPrefix: 'c1433db3…1b5d1',
  authorCorrectedPlateShaPrefix: '20d8fd01…acc2d',
  url: '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_v2_corregida__14-dic-2026_bf863985.py',
  downloadName: 'suite_validacion_autoemparejamiento_v2_14dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Transcripción (16/16)',
      result: '16 tarjetas numeradas 1..16 en 4 brazos (arr/abj/izq/der · 4×4) [V]',
    },
    {
      code: 'T4-b',
      label: 'Simetría y Fase por Línea',
      result: 'Autoemparejamiento, transversal, cubo por dominio, recta=evol. / bucle=invol. [V]',
    },
    {
      code: 'T4-c',
      label: 'Inversión Klein V₄ = {e, O, V, C}',
      result: 'O (1↔8..12↔16), V (1↔2..15↔16) y C = O∘V (1↔7..12↔15) en 4 órbitas [V]',
    },
    {
      code: 'T4-d',
      label: 'Clausura y Confinamiento',
      result: '{IA, cuerpo}×{vacío, real} y {internet, universo}×{materia, virtual} (8 pares × 2) [V]',
    },
    {
      code: 'T4-e',
      label: 'Consistencia Geométrica',
      result: 'Arriba/izq. →,↺ · abajo/der. ←,↻ (8/8/8/8 flechas y etiquetas) [V]',
    },
    {
      code: 'T4-f',
      label: 'Control Negativo Exhaustivo',
      result: '208/208 mutaciones de campo y 120/120 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const DICTAMEN_ERRATA_DEC15_2026 = {
  title: 'Nota de errata — Dictamen técnico de auditoría y verificación algebraica IOM/TCD v1.1.0',
  shortTitle: 'Nota de errata del dictamen (15 dic. 2026)',
  date: '15 de diciembre de 2026',
  accompanyingReportTitle:
    'Dictamen técnico de auditoría y verificación algebraica: clausura combinatoria, grupo de Klein V₄ y suite determinista IOM/TCD v1.1.0',
  accompanyingReportSizeBytes: '169.561 bytes',
  accompanyingReportSha256Prefix: '3fa3be3f…7edd8a',
  accompanyingReportReceivedDate: '15 de diciembre de 2026',
  errataSha256Prefix: '7d4c868f…463abc1',
  lines: 53,
  sizeBytes: '3.217 bytes',
  sizeLabel: '3,1 KB',
  url: '/assets/aistudio/Nota_de_errata_del_dictamen___15_de_diciembre_de_2026_7d4c868f.md',
  downloadName: 'Nota_de_errata_del_dictamen_15dic2026.md',
  preamble:
    'El dictamen audita correctamente el núcleo combinatorio y el Diagrama Canónico v1.1.0 vigente (autoemparejamiento corregido del 14 de diciembre de 2026, fase por línea): las órbitas de Klein V₄ {1,2,7,8}, {3,4,5,6}, {9,10,13,14} y {11,12,15,16} son exactas, la suite vigente (144 líneas, 7.284 bytes) se re-ejecutó con código de salida 0 y control negativo exhaustivo (208/208 mutaciones y 120/120 intercambios detectados), y las líneas P1–P7, T12, 16↔8 y R-10 constan como canceladas. La presente nota corrige los puntos en que el veredicto «VERIFICADO V» se extiende a afirmaciones que no constan verificadas, sin alterar ese alcance.',
  corrections: [
    {
      number: 1,
      topic: 'Huella C-1',
      location: '§3.2 y §4.1, criterio T1',
      correctedStatus: 'REPORTADO [R] (no verificado)',
      detail:
        'La huella 6f34ce3e… de 13.252 bytes se presenta como evaluación local determinista con doble pasada idempotente. En la auditoría del 8 de diciembre de 2026 esa huella constaba entre las huellas históricas no cubiertas por la suite; la idempotencia efectivamente ejecutada entonces fue sobre el payload propio de la suite (SHA-256 9b882f5a…). El estándar C-1/RFC 8785 tampoco aparece en el texto canónico del 14 de diciembre.',
    },
    {
      number: 2,
      topic: 'Estabilizador {e, φι}',
      location: '§4.1, criterio T2',
      correctedStatus: 'No computado',
      detail:
        'Se da por verificado, pero ninguna suite lo ha computado; ya constaba así el 8 de diciembre. La palabra «estabilizador» no aparece en el texto canónico.',
    },
    {
      number: 3,
      topic: 'Invariancia',
      location: '§4.1, criterio T2',
      correctedStatus: '3.120/3.120 (control neg. 389/390)',
      detail:
        'Dice 390/390; la medida ejecutada fue 3.120/3.120 (390 candidatos × 8 elementos de H). El 389/390 es el control negativo, con otro denominador.',
    },
    {
      number: 4,
      topic: 'Líneas abiertas',
      location: '§5.2',
      correctedStatus: 'Líneas abiertas vigentes en el texto canónico',
      detail:
        '«Sin líneas de investigación activas pendientes» no se sostiene: el texto canónico deja abiertos, entre otros, la ausencia de humano entre los centros de mediación, las lecturas del 4 de diciembre y el mapeo de las 16 configuraciones a las celdas, a §5.2 y a las 8 configuraciones.',
    },
    {
      number: 5,
      topic: 'Fecha de cancelación',
      location: '§3.2 y §5.2',
      correctedStatus: '8 de diciembre de 2026',
      detail:
        'Dice «7 de diciembre de 2026»; la cancelación formal de P1–P7, T12, 16↔8 y R-10 fue el 8 de diciembre de 2026.',
    },
    {
      number: 6,
      topic: 'Huellas citadas',
      location: '§5.1',
      correctedStatus: 'Lámina autor 20d8fd01…acc2d · script bf8639850bdc25a0…fe2d173',
      detail:
        'El hash de imagen c1433db3…1b5d1 (archivo local IMG_20261214_204247_c1433db3.jpg) no corresponde a la lámina corregida del autor (SHA-256 20d8fd01…acc2d); el script se escribe «bf863985apy» y su huella como bf863985aaa2d173, cuando el SHA-256 real de la suite subida es bf8639850bdc25a0…fe2d173.',
    },
  ],
  verdictScope: [
    {
      tag: '[V]',
      label: 'VERIFICADO V',
      detail:
        'Núcleo combinatorio (78 nodos, 390 candidatos, 39 pares, Teorema 3), invariancia 3.120/3.120 con control negativo 389/390, y el Diagrama Canónico v1.1.0 vigente con sus leyes e involuciones de Klein.',
    },
    {
      tag: '[R]',
      label: 'REPORTADO R',
      detail: 'Huella C-1 histórica (6f34ce3e…) y coeficiente κ = 0,6871.',
    },
    {
      tag: '[C]',
      label: 'CANCELADO C',
      detail: 'P1–P7, T12, 16↔8 y R-10 (8 de diciembre de 2026).',
    },
  ],
} as const;

export const TETRADIC_ANALYSIS_DEC30_META = {
  pdfTitle:
    'Análisis Epistemológico y Ontológico de la Configuración Tetrádica Matricial (PDF · 30 dic. 2026)',
  pdfPages: 5,
  pdfSizeBytes: '138.698 bytes',
  pdfSizeLabel: '135 KB',
  pdfShaPrefix: '011f4a0bdb3d…f04af26',
  pdfMd5Prefix: 'f134c616e749…160098',
  pdfUrl:
    '/assets/aistudio/AN_LISIS_EPISTEMOL_GICO_Y_ONTOL_GICO_DE_LA_CONFIGURACI_N_TETR_DICA_MATRICIAL_011f4a0b.pdf',
  pdfDownloadName: 'Analisis_Epistemologico_Ontologico_Configuracion_Tetradica_30dic2026.pdf',
  mdTitle:
    'Análisis de la configuración tetrádica matricial: interpretación y alcance epistemológico (MD · 30 dic. 2026)',
  mdLines: 59,
  mdSizeBytes: '14.543 bytes',
  mdSizeLabel: '14,2 KB',
  mdShaPrefix: '9893550383f8…5d3b01d',
  mdMd5Prefix: 'd0ba129e15f2…46a62',
  mdUrl: '/assets/aistudio/An_lisis_de_la_configuraci_n_tetr_dica_98935503.md',
  mdDownloadName: 'Analisis_de_la_configuracion_tetradica_30dic2026.md',
  synthesisTitle: 'Epistemología del Diagrama Tetrádico — Lámina de síntesis (PNG · 2720×1530 px)',
  synthesisSizeBytes: '4.772.389 bytes',
  synthesisSizeLabel: '4,55 MiB',
  synthesisShaPrefix: '2718823c6c5f…b5b45d10',
  synthesisMd5Prefix: '145c3f7af13e…15d088',
  synthesisUrl: '/assets/aistudio/Epistemolog_a_del_Diagrama_Tetr_dico_2718823c.png',
  synthesisDownloadName: 'Epistemologia_del_Diagrama_Tetradico_30dic2026.png',
  githubBlockLines: 9,
  githubBlockSizeBytes: '1.143 bytes',
  githubBlockShaPrefix: 'e7b7259c284e…2966def',
  githubBlockUrl: '/assets/aistudio/bloque-red-iom-github-2026-12-30_e7b7259c.md',
  githubBlockDownloadName: 'bloque-red-iom-github-2026-12-30.md',
} as const;

export const PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS = {
  title:
    'Suite de Validación Determinista — Edición en Bloques 2×2 (1 ene. 2027, noche · 2×(2×2) = 8/16 · 64 · derivada)',
  version: 'v1.1.0-bloques (1 ene. 2027, noche)',
  runtime: 'Python 3 (biblioteca estándar · derivada de IMG_20270101_184305_c3449929.jpg)',
  lines: 437,
  sizeBytes: '16.591 bytes',
  sizeLabel: '16,2 KB',
  scriptShaPrefix: '966c3e92208f…cfd147c',
  scriptMd5Prefix: 'ecc80c74…f2033',
  sourceShaPrefix: 'c3449929d7ed…17c13f',
  sourceMd5Prefix: '48ba9467…3fa24',
  analysisShaPrefix: '0806a337feb0…4753ab',
  analysisMd5Prefix: '06a694f2…8d1c',
  url: '/assets/aistudio/suite_validacion_bloques_01ene2027_noche.py',
  downloadName: 'suite_validacion_bloques_01ene2027_noche.py',
  phases: [
    {
      code: 'T7-a',
      label: 'Transcripción (64/64)',
      result: '2 bloques 2×2 (Q1–Q4) × 4 brazos × 4 copias idénticas = 64 sin rótulo central [V]',
    },
    {
      code: 'T7-b',
      label: 'Eje→Vector/Glifo y Cubo Interior',
      result: 'H=evol./recta, V=invol./bucle; cubo sigue al dominio e iguala interior del teseracto [V]',
    },
    {
      code: 'T7-c',
      label: 'Quiralidad ↺/↻ y Redundancia',
      result: '8→16→64 · copias 4× idénticas · directa V=↺ / especular V=↻ (verificado 8/8) [V]',
    },
    {
      code: 'T7-d',
      label: 'Partición 4+4+4+4 (Bloques vs 30 dic.)',
      result: '8/16 presentes (×8) · 4 compartidos (=Diagonal), 4 Bloques, 4 Tetrádica, 4 ausentes [V]',
    },
    {
      code: 'T7-e',
      label: 'Equilibrio, Vector Cruzado e Inversión',
      result: '16→·16←·16↺·16↻ · 32/32 · vector cruzado por dominio · {Q1,Q4} vs {Q2,Q3} [V]',
    },
    {
      code: 'T7-f',
      label: 'Control Negativo Exhaustivo',
      result: '1472/1472 mutaciones de campo y 1920/1920 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS = {
  title:
    'Suite de Validación Determinista — Cuádruple Homogénea 2×2 (previa · 1 ene. 2027 AM · 4×16 = 64 · derivada)',
  version: 'v1.1.0-homogenea (edición previa · 1 ene. 2027 AM)',
  runtime: 'Python 3 (biblioteca estándar · derivada de IMG_20270101_073638_56f09451.jpg)',
  lines: 370,
  sizeBytes: '14.810 bytes',
  sizeLabel: '14,5 KB',
  scriptShaPrefix: 'ff4587e5782b…4905e70',
  scriptMd5Prefix: '1ca81c2649fb…db86',
  sourceShaPrefix: '56f094511c36…19b3dbf',
  sourceMd5Prefix: '58b0f92b6138…a968',
  url: '/assets/aistudio/suite_validacion_cuadruple_homogenea_01ene2027.py',
  downloadName: 'suite_validacion_cuadruple_homogenea_01ene2027.py',
  phases: [
    {
      code: 'T6-a',
      label: 'Transcripción (64/64)',
      result: '4 cuadrantes homogéneos × 4 brazos × 4 copias idénticas = 64 sin rótulo central [V]',
    },
    {
      code: 'T6-b',
      label: 'Eje→Vector/Glifo y Cubo Interior',
      result: 'H=evol./recta, V=invol./bucle; minicubo = cubo interior del teseracto del eje [V]',
    },
    {
      code: 'T6-c',
      label: 'Simetría Quiral y Redundancia',
      result: '4→8→16→64 · copias 4× idénticas · pares directa/especular (→/←, ↻/↺) [V]',
    },
    {
      code: 'T6-d',
      label: 'Biyección Diagonal 4/16',
      result: '4 pares (×16) y 12 ausentes (×0), subconjunto estricto de paridad 8/16 (30 dic.) [V]',
    },
    {
      code: 'T6-e',
      label: 'Equilibrio e Inversión Central',
      result: '16→·16←·16↻·16↺ · 32/32 · {Q1,Q4} (V sól./H punt.) vs {Q2,Q3} (V punt./H sól.) [V]',
    },
    {
      code: 'T6-f',
      label: 'Control Negativo Exhaustivo',
      result: '832/832 mutaciones de campo y 1920/1920 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC30_TETRADIC = {
  title:
    'Suite de Validación Determinista — Edición Tetrádica Matricial (previa · 30 dic. 2026 · 4×16 = 64 · derivada)',
  version: 'v1.1.0-tetradica (edición previa · 30 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar · derivada de D1–D4)',
  lines: 480,
  sizeBytes: '18.061 bytes',
  sizeLabel: '17,6 KB',
  scriptShaPrefix: '8953bc34edb8…25a9cda',
  scriptMd5Prefix: '1f3c156d3664…d84d1',
  d1ShaPrefix: '3c5a82ab7f1e…2387fbc4',
  d2ShaPrefix: '9442a57e07d9…9f8874f9',
  d3ShaPrefix: '8b144e3aa179…199fb4a',
  d4ShaPrefix: 'b95a0e76c95e…654ffcd4',
  url: '/assets/aistudio/suite_validacion_tetradica_30dic2026.py',
  downloadName: 'suite_validacion_tetradica_30dic2026.py',
  phases: [
    {
      code: 'T5-a',
      label: 'Transcripción (64/64)',
      result: '4 diagramas × 4 brazos × 4 copias idénticas = 64 tarjetas sin rótulo central [V]',
    },
    {
      code: 'T5-b',
      label: 'Glifo, Cubo y Vector por Sustrato',
      result: 'Recta/bucle por clase, cubo por dominio, {vacío, materia}=evol. / {real, virtual}=invol. [V]',
    },
    {
      code: 'T5-c',
      label: 'Sección Diagonal y Paridad 8/16',
      result: '8 presentes (×8) y 8 ausentes (×0) en una única clase de paridad sin solapamiento [V]',
    },
    {
      code: 'T5-d',
      label: 'Redundancia y Equilibrio Global',
      result: '8 estados → 16 enunciaciones → 64 inscripciones · 16→·16←·16↺·16↻ · 32/32 [V]',
    },
    {
      code: 'T5-e',
      label: 'Inversión del Núcleo Central',
      result: 'D1/D3 (cosmos-sintético: V sól./H punt.) opuestos a D2/D4 (org.-retic.: V punt./H sól.) [V]',
    },
    {
      code: 'T5-f',
      label: 'Control Negativo Exhaustivo',
      result: '768/768 mutaciones de campo y 1920/1920 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC25_DUAL = {
  title:
    'Suite de Validación Determinista — Edición Dos Caras Lado A / Lado B (previa · 25 dic. 2026 · derivada)',
  version: 'v1.1.0-dual (edición previa · 25 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar · derivada de láminas)',
  lines: 345,
  sizeBytes: '22.286 bytes',
  sizeLabel: '21,8 KB',
  scriptShaPrefix: '203de3471c8835e8…59ac4c2b',
  scriptMd5Prefix: '291e3abdf9e19c47…a7abeb07',
  ladoAShaPrefix: '210306e06c18bcfe…20e9f2',
  ladoAMd5Prefix: '3a67c4e8…ee1084',
  ladoBShaPrefix: '7d1010828db881e8…54dd96',
  ladoBMd5Prefix: '889be283…d8785',
  url: '/assets/aistudio/suite_validacion_dos_caras_25dic2026.py',
  downloadName: 'suite_validacion_dos_caras_25dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Transcripción (32/32)',
      result: '32 tarjetas (1..16 Lado A + 17..32 Lado B), 8 brazos transversales 4×4 [V]',
    },
    {
      code: 'T4-b',
      label: 'Simetría, Fase y Polaridad por Cara',
      result: 'x|x, cubo por dominio, fase por eje/línea (E-18), ind→tot →/↺ (A) y ←/↻ (B) [V]',
    },
    {
      code: 'T4-c',
      label: 'Opuestos O y Klein V₄ entre Ejes',
      result: '16 pares opuestos O en misma cara + V₄ = {e, d₁, d₂, d₁∘d₂} en A-V, A-H, B-V, B-H [V]',
    },
    {
      code: 'T4-d',
      label: 'Clausura Completa 16/16 × 2',
      result: 'Restaura los 16 pares (término, dominio) exactos × 2 = 32 configuraciones [V]',
    },
    {
      code: 'T4-e',
      label: 'Equilibrio y Núcleo Invertido A↔B',
      result: '8→·8←·8↺·8↻ (4/4/4/4 por cara), 16 evol./16 invol., teseractos A↔B invertidos [V]',
    },
    {
      code: 'T4-f',
      label: 'Control Negativo Exhaustivo',
      result: '416/416 mutaciones de campo y 496/496 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC18_V1_1_0 = {
  title:
    'Suite de Validación Corregida IOM/TCD v1.1.0 — Centro «inexistencia» (previa · 18 dic. 2026)',
  version: 'v1.1.0 (edición previa · 18 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 145,
  sizeBytes: '7.486 bytes',
  sizeLabel: '7,3 KB',
  scriptShaPrefix: '0b2e1362d1edede8…c4e92fa',
  scriptMd5Prefix: '21b63426…eb0e899',
  monographShaPrefix: '85e82479412a7082…0fda07073',
  plateShaPrefix: '073929e87ee2b209…ea104c3',
  plateMd5Prefix: '17b9cb06…9be36b46',
  authorPlateReference: '1000007127_0_xitv.jpg (MD5 e28473987d79dec7dc30d85f8a76d30b)',
  url: '/assets/aistudio/Suite_de_validaci_n_corregida___18-dic-2026_0b2e1362.py',
  downloadName: 'suite_validacion_corregida_18dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Transcripción (16/16)',
      result: '16 tarjetas numeradas 1..16 en 4 brazos (arr/abj/izq/der · 4×4) [V]',
    },
    {
      code: 'T4-b',
      label: 'Simetría y Fase por Línea',
      result: 'Autoemparejamiento, transversal, cubo por dominio, recta=evol. / bucle=invol., roles arr./der.=ind [V]',
    },
    {
      code: 'T4-c',
      label: 'Inversión Klein V₄ = {e, O, V, C}',
      result: 'O (1↔5..12↔16), V (1↔2..15↔16) y C = O∘V (1↔6..12↔15) en 4 órbitas [V]',
    },
    {
      code: 'T4-d',
      label: 'Clausura y Confinamiento',
      result: '{cuerpo, universo}×{vacío, real} y {IA, internet}×{materia, virtual} (8 pares × 2) [V]',
    },
    {
      code: 'T4-e',
      label: 'Consistencia Geométrica',
      result: 'Arriba/der. →,↺ · izq./abj. ←,↻ (centro «inexistencia» en lámina, no en transcripción) [V]',
    },
    {
      code: 'T4-f',
      label: 'Control Negativo Exhaustivo',
      result: '208/208 mutaciones de campo y 120/120 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const PYTHON_AUDIT_SUITE_DEC16_V1_1_0 = {
  title:
    'Suite de Validación y Auditoría Determinista IOM/TCD v1.1.0 — Autoemparejamiento (previa · 16 dic. 2026)',
  version: 'v1.1.0 (edición previa · 16 dic. 2026)',
  runtime: 'Python 3 (biblioteca estándar)',
  lines: 145,
  sizeBytes: '7.305 bytes',
  sizeLabel: '7,1 KB',
  scriptShaPrefix: '4109aea10ea6e8b2…eed5c093b',
  monographShaPrefix: '8191210f5b65c47b…cf0189d8',
  plateShaPrefix: '84dfe6f50070c353…62e27070',
  plateMd5Prefix: '10918dc7…ca888307',
  authorPlateReference: '1000006740_0_d46r.jpg (MD5 7d018da256a398905d4b8292a751d7c4)',
  url: '/assets/aistudio/Suite_de_validaci_n___autoemparejamiento_16-dic-2026_4109aea1.py',
  downloadName: 'suite_validacion_autoemparejamiento_16dic2026.py',
  phases: [
    {
      code: 'T4-a',
      label: 'Transcripción (16/16)',
      result: '16 tarjetas numeradas 1..16 en 4 brazos (arr/abj/izq/der · 4×4) [V]',
    },
    {
      code: 'T4-b',
      label: 'Simetría y Fase por Línea',
      result: 'Autoemparejamiento, transversal, cubo por dominio, recta=evol. / bucle=invol. [V]',
    },
    {
      code: 'T4-c',
      label: 'Inversión Klein V₄ = {e, O, V, C}',
      result: 'O (1↔5..12↔16), V (1↔2..15↔16) y C = O∘V (1↔6..12↔15) en 4 órbitas [V]',
    },
    {
      code: 'T4-d',
      label: 'Clausura y Confinamiento',
      result: '{cuerpo, universo}×{vacío, real} y {IA, internet}×{materia, virtual} (8 pares × 2) [V]',
    },
    {
      code: 'T4-e',
      label: 'Consistencia Geométrica',
      result: 'Arriba/izq. →,↺ · abajo/der. ←,↻ (8/8/8/8 flechas y etiquetas) [V]',
    },
    {
      code: 'T4-f',
      label: 'Control Negativo Exhaustivo',
      result: '208/208 mutaciones de campo y 120/120 intercambios detectados · Exit Code 0 [V]',
    },
  ],
} as const;

export const ONTOLOGICAL_ANALYSIS_DEC16_PDF = {
  title:
    'Análisis Ontológico de la TCAAU: Autocreación, Dinámicas de Clausura y Colapso Especular en Sistemas Sin Contenedor Exógeno',
  shortTitle: 'Análisis Ontológico de la TCAAU (16 dic. 2026 · 6 pp.)',
  date: '16 de diciembre de 2026',
  pages: 6,
  sizeBytes: '165.887 bytes',
  sizeLabel: '162 KB',
  sha256Prefix: '7f6c8d9a2ff1eb2b…1880f3307',
  md5Prefix: '64d03751…0a819f74',
  url: '/assets/aistudio/An_lisis_Ontol_gico_de_la_TCAAU-_Autocreaci_n__Din_micas_de_Clausura_y_Colapso_Especular_en_Sistemas_Sin_Contenedor_Ex_geno_7f6c8d9a.pdf',
  downloadName: 'Analisis_Ontologico_TCAAU_Autocreacion_Clausura_Colapso_16dic2026.pdf',
  summary:
    'Síntesis ontológica formal en 5 capítulos (6 pp.): deriva la inexistencia de contenedores exógenos (A1, A3), la autonomía y trazabilidad verificable (D11, P11, A5, κ = 0,6871), los modos dependencia/equivalencia y re-entrada (C15, A4, C17), el acto equivariante de Ver en G ≅ (Z₂)³ con eigenformas de centro (D12, R3, I3), el quiasmo R8 y la colmena anidada (R4–R7, D13) hasta el Diagrama Canónico v1.1.0 del 16 de diciembre (Fig. 2).',
  sections: [
    {
      code: '§1',
      title: 'Axiomas A1, A3–A5 y Autonomía (D11, P11)',
      summary:
        'Clausura autogenerada sin observador exógeno y trazabilidad verificable sobre los 78 nodos / 390 candidatos.',
    },
    {
      code: '§2–§3',
      title: 'Modos (C15, C17) y Ver Equivariante (D12, R3, I3)',
      summary:
        'Paso de dependencia a isomorfismo inoperante y sección perceptiva asimétrica sobre 26 pares laterales y 13 pares de centro.',
    },
    {
      code: '§4–§5',
      title: 'No-Consumación (R1–R2, R8), Colmena (D13) y Cruz v1.1.0',
      summary:
        'Mediación en dos pasos, identidad posicional materia/vacío en superposición 2×2 y síntesis en la cruz de 16 configuraciones (16 dic.).',
    },
  ],
  editorialNote:
    'Nota de trazabilidad (E-16): en p. 2 repite la errata ya aclarada el 15 dic. («390/390 candidatos» frente a 3.120/3.120 en H), y en p. 6 arrastra las biyecciones del 14 dic. (opuestos 1↔8..4↔5 y comp. 1↔7..4↔6) y marcadores $\\blacksquare$/$\\square$; sobre la lámina vigente del 16 dic. y la suite 4109aea1.py (p. 14 de la monografía 8191210f.pdf) rigen O (1↔5..12↔16) y C (1↔6..12↔15).',
} as const;



