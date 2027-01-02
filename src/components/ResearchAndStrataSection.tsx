import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download, Search } from 'lucide-react';
import {
  AUDIT_RECTIFICATIONS_R1_TO_R10,
  AUDIT_REPORT_DEC12_V1_1_0,
  AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0,
  AUDIT_REPORT_DEC13_V1_1_0,
  AUDIT_REPORT_V1_10_4_DEC10,
  COMPANION_DOCUMENTS,
  DICTAMEN_ERRATA_DEC15_2026,
  DISAMBIGUATION_RULES_I5,
  DOCUMENT_META,
  EPISTEMIC_STATUS_LEGEND,
  EPISTEMIC_FIREWALL_RULE,
  GLOSSARY_ENTRIES,
  IDEAS_I1_TO_I8,
  INTEGRAL_AUDIT_REPORT_DEC7,
  INTEGRATION_SCOPE_TABLE,
  INVESTIGATIONS,
  LAWVERE_YONEDA_MAPPING,
  NAHUA_EXAMPLES,
  ONTOLOGICAL_ANALYSIS_DEC16_PDF,
  PDF_TABLE_EDITION_ERRATA_E1_TO_E10,
  PROGRAM_FINAL_DIRECTIVES,
  PYTHON_AUDIT_SUITE_DEC12_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC13_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC14_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC16_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC18_V1_1_0,
  PYTHON_AUDIT_SUITE_DEC25_DUAL,
  PYTHON_AUDIT_SUITE_DEC30_TETRADIC,
  PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS,
  PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS,
  PYTHON_AUDIT_SUITE_V1_10_1,
  PYTHON_AUDIT_SUITE_V1_10_4,
  RESEARCH_PROBLEMS,
  TETRADIC_ANALYSIS_DEC30_META,
  SEPARATE_STRATUM_CATEGORIES,
  SPENCER_BROWN_FRONTIERS,
  THEORETICAL_RESONANCE_MATRIX,
  TRIPARTITE_CORPUS_STRATA,
  VON_FOERSTER_COMPARISON,
} from '../data/tcaauContent';
import { TcdText } from './StyleGlyph';

export function ResearchAndStrataSection() {
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [showCanceledProgram, setShowCanceledProgram] = useState(false);
  const [showCiNotes, setShowCiNotes] = useState(false);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (g) => g.term.toLowerCase().includes(q) || g.usage.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  return (
    <section id="investigacion" className="bg-[#F7F4EE]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-16">
        {/* Parte III: Seis investigaciones (§§12–17) */}
        <div className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Parte III · §§12 a 17 · El canon puesto a trabajar sin salir de sí mismo
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              06. Seis investigaciones externas juzgadas en términos de IOM y TCD
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              Ninguna resonancia con la física o la teoría de categorías se presenta como prueba, y
              ninguna fuente externa reescribe una definición canónica. Sus tesis admiten traducción
              en otros marcos sin contaminarlos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INVESTIGATIONS.map((inv) => (
              <article
                key={inv.id}
                className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-stone-500">
                    <span className="font-mono font-semibold text-[#163832]">{inv.section}</span>
                    <span>Ancla: {inv.anchor}</span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-stone-900">{inv.title}</h3>
                  <p className="text-xs leading-relaxed text-stone-700">{inv.summary}</p>
                  <p className="text-xs leading-relaxed text-stone-800 bg-[#F3EFE6] border border-stone-200 rounded p-3">
                    <strong className="font-semibold text-[#163832]">Lectura en IOM:</strong>{' '}
                    <TcdText text={inv.iomReading} />
                  </p>
                </div>
                <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-600 flex flex-wrap justify-between gap-2">
                  <span>{inv.limitNote}</span>
                  {inv.producesIdea && (
                    <span className="font-mono font-medium text-[#8C6A1C]">{inv.producesIdea}</span>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Cortafuegos epistemológico y Matriz comparativa (Doc. de Posición §§1.3, 2–5) */}
          <div className="bg-[#F3EFE6] border border-stone-200 rounded-md p-5 space-y-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              {EPISTEMIC_FIREWALL_RULE.title}
            </h3>
            <p className="text-xs leading-relaxed text-stone-700">
              {EPISTEMIC_FIREWALL_RULE.statement}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-medium">
                Matriz de resonancia y divergencia teórica (Doc. de Posición §5.1)
              </h3>
              <span className="text-xs text-stone-300">
                Traducciones instrumentales sin contaminación axiomática
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                    <th className="py-2.5 px-4">Marco teórico</th>
                    <th className="py-2.5 px-4">Primitivo operativo</th>
                    <th className="py-2.5 px-4">Puntos fijos / clausura</th>
                    <th className="py-2.5 px-4">Frontera con la TCD</th>
                    <th className="py-2.5 px-4">Traducción canónica</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {THEORETICAL_RESONANCE_MATRIX.map((row) => (
                    <tr key={row.framework} className="hover:bg-stone-50 align-top">
                      <td className="py-2.5 px-4 font-semibold text-[#163832]">{row.framework}</td>
                      <td className="py-2.5 px-4 text-stone-800">
                        <TcdText text={row.primitive} />
                      </td>
                      <td className="py-2.5 px-4 text-stone-700">{row.fixedPointMechanism}</td>
                      <td className="py-2.5 px-4 text-stone-700">
                        <TcdText text={row.frontierOrDivergence} />
                      </td>
                      <td className="py-2.5 px-4 font-mono text-[11px] text-[#163832]">
                        <TcdText text={row.canonicalTranslation} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Fronteras frente a Spencer-Brown (§2.3)
              </h3>
              <ul className="space-y-2.5 text-xs text-stone-700">
                {SPENCER_BROWN_FRONTIERS.map((f) => (
                  <li key={f.title} className="border-l-2 border-[#8C6A1C] pl-3 space-y-0.5">
                    <p className="font-semibold text-stone-900">{f.title}</p>
                    <p className="leading-relaxed">{f.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Lawvere, categoría única y Yoneda finito (R-6, R-8)
              </h3>
              <ul className="space-y-2.5 text-xs text-stone-700">
                {LAWVERE_YONEDA_MAPPING.map((m) => (
                  <li key={m.concept} className="border-l-2 border-[#163832] pl-3 space-y-0.5">
                    <p className="font-semibold text-stone-900">
                      {m.concept} → <span className="text-[#163832]">{m.tcdEquivalent}</span>
                    </p>
                    <p className="leading-relaxed">{m.impact}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Cibernética 2° Orden vs. TCD (§4.2)
              </h3>
              <ul className="space-y-2.5 text-xs text-stone-700">
                {VON_FOERSTER_COMPARISON.map((v) => (
                  <li key={v.parameter} className="bg-[#FBF9F5] border border-stone-200 rounded p-2.5 space-y-1">
                    <p className="font-semibold text-[#163832]">{v.parameter}</p>
                    <p className="text-[11px] text-stone-600">
                      <strong>Von Foerster:</strong> {v.cybernetics}
                    </p>
                    <p className="text-[11px] text-stone-800">
                      <strong>TCD:</strong> {v.tcd}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Cuatro reglas estrictas de desambiguación léxico-ontológica (Idea I5 · §5.2)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {DISAMBIGUATION_RULES_I5.map((rule) => (
                <div
                  key={rule.id}
                  className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                >
                  <p className="font-semibold text-[#163832]">
                    {rule.number}. {rule.term}
                  </p>
                  <p className="text-stone-700 leading-relaxed">
                    <TcdText text={rule.rule} />
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Ideas I1 a I8 (§18) */}
        <div className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 18 · Ideas I1 a I8
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#163832]">
              Ocho ideas incorporadas al desarrollo de la teoría
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {IDEAS_I1_TO_I8.map((idea) => {
              const isCanceled = idea.status !== 'Incorporada al canon';
              return (
                <div
                  key={idea.id}
                  className={`border rounded-md p-5 space-y-2 ${
                    isCanceled
                      ? 'bg-[#F7F4EE] border-stone-200/90 opacity-85'
                      : 'bg-white border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#163832]">
                      {idea.code} · {idea.section}
                    </span>
                    <span
                      className={
                        isCanceled ? 'font-mono text-[11px] font-semibold text-stone-500' : 'text-stone-500'
                      }
                    >
                      {idea.status}
                    </span>
                  </div>
                  <h3
                    className={`font-serif text-base font-semibold ${
                      isCanceled ? 'text-stone-600 line-through decoration-stone-400' : 'text-stone-900'
                    }`}
                  >
                    {idea.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-stone-700">{idea.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Programa de investigación P1–P7 — Cancelado el 8 dic. 2026 */}
        <div
          id="programa-cancelado"
          className="bg-white border border-stone-200 rounded-md overflow-hidden"
        >
          <div className="bg-stone-800 text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <h2 className="font-serif text-xl font-medium">
                07. Programa de investigación (P1–P7) — Cancelado [C]
              </h2>
              <p className="text-xs text-stone-300 leading-relaxed">
                Las líneas P1–P7, la clausura categórica T12, la axiomatización de R8, la
                correspondencia 16 ↔ 8 y el anclaje externo R-10 fueron canceladas formalmente el{' '}
                <strong className="text-[#FBF9F5]">8 de diciembre de 2026</strong>. Conforme a la
                nota de errata del 15 dic. 2026 (§5.2), en el texto canónico permanecen líneas
                abiertas: la ausencia de humano entre los centros de mediación, las lecturas del 4 de
                diciembre y el mapeo de las 16 configuraciones a las celdas, a §5.2 y a las 8
                configuraciones.
              </p>
            </div>
            <span className="font-mono text-xs text-stone-200 border border-stone-600 rounded px-3 py-1.5 whitespace-nowrap tabular-nums">
              {RESEARCH_PROBLEMS.length} canceladas (8 dic.) · §5.2 abiertas
            </span>
          </div>

          <div className="px-6 py-4 bg-[#F3EFE6] flex flex-wrap items-center justify-between gap-3 text-xs text-stone-700">
            <p className="leading-relaxed">
              <strong className="font-semibold text-stone-900">Registro histórico archivado:</strong>{' '}
              los siete problemas y las directivas §6.2 se conservan únicamente como referencia
              documental sin continuidad.
            </p>
            <button
              type="button"
              onClick={() => setShowCanceledProgram((prev) => !prev)}
              aria-expanded={showCanceledProgram}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {showCanceledProgram ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  Ocultar archivo cancelado
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  Ver archivo cancelado (P1–P7)
                </>
              )}
            </button>
          </div>

          {showCanceledProgram && (
            <>
              <div className="divide-y divide-stone-200 border-t border-stone-200">
                {RESEARCH_PROBLEMS.map((p) => (
                  <div
                    key={p.id}
                    className="px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-5 items-start bg-[#FBF9F5]/60 opacity-85"
                  >
                    <div className="lg:col-span-3 space-y-0.5">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-stone-600">{p.code}</span>
                        <span className="text-stone-500">
                          · {p.status.toUpperCase()} ({p.canceledDate})
                        </span>
                      </div>
                      <h3 className="font-serif text-base font-semibold text-stone-600 line-through decoration-stone-400">
                        {p.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-stone-600 pt-1">{p.task}</p>
                    </div>
                    <p className="lg:col-span-5 text-xs leading-relaxed text-stone-600 bg-white border border-stone-200 rounded p-3">
                      <strong className="font-semibold text-stone-700">
                        Criterio de prueba (archivado):
                      </strong>{' '}
                      {p.resultCriterion}
                    </p>
                    <p className="lg:col-span-4 text-xs leading-relaxed text-stone-600 bg-[#F3EFE6] border border-stone-200 rounded p-3">
                      <strong className="font-semibold text-stone-700">
                        Criterio de refutación (archivado):
                      </strong>{' '}
                      {p.refutationCriterion}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-[#F3EFE6] border-t border-stone-200 px-6 py-4 space-y-3">
                <p className="text-xs font-semibold text-stone-800">
                  Directivas del programa (Dictamen Académico §6.2 — archivo cancelado)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {PROGRAM_FINAL_DIRECTIVES.map((dir) => (
                    <div
                      key={dir.id}
                      className="bg-white border border-stone-200 rounded p-3.5 space-y-1"
                    >
                      <span className="font-mono text-[11px] font-semibold text-stone-500">
                        {dir.code}
                      </span>
                      <p className="font-serif text-sm font-semibold text-stone-700">{dir.title}</p>
                      <p className="text-stone-600 leading-relaxed">{dir.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* §11.5 — Estrato separado: 21 categorías L0–L4 y 5 ejemplos nahuas EXP-E */}
        <div className="space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 11.5 · Estrato de ideas y de encuentro (fuera del núcleo canónico)
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#163832]">
              08. Taxonomía L0–L4 y Cosmología del Mictlán (EXP-E)
            </h2>
            <p className="text-sm leading-relaxed text-stone-700">
              El núcleo se cita como canon; las ideas, como desarrollo; el encuentro, como registro.
              Las 21 categorías L0–L4 y los 5 ejemplos nahuas permanecen en su estrato sin añadir
              aristas ni axiomas.
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Estratificación tripartita del corpus y regla de no-contaminación (Dictamen §5.2)
              </h3>
              <span className="text-xs text-stone-500">
                Tres estratos formalmente incomunicados en su nivel de validez
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TRIPARTITE_CORPUS_STRATA.map((stratum) => (
                <div
                  key={stratum.id}
                  className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-semibold text-[#8C6A1C]">
                      Estrato {stratum.number}
                    </span>
                    <span className="text-stone-500">{stratum.status}</span>
                  </div>
                  <h4 className="font-serif text-sm font-semibold text-[#163832]">
                    {stratum.name}
                  </h4>
                  <p className="text-xs leading-relaxed text-stone-700">{stratum.contents}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#163832]">
                  21 categorías operativas L0–L4 (Idea I8 · P7 cancelada)
                </h3>
                <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                  1 + 4 + 6 + 6 + 4 = 21
                </span>
              </div>
              <div className="divide-y divide-stone-100">
                {SEPARATE_STRATUM_CATEGORIES.map((lvl) => (
                  <div key={lvl.level} className="py-3 space-y-1">
                    <p className="text-xs font-semibold text-stone-900">{lvl.label}</p>
                    <p className="text-xs text-stone-600">{lvl.categories.join(' · ')}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif text-lg font-semibold text-[#163832]">
                  Cinco ejemplos nahuas (Dominio EXP-E)
                </h3>
                <span className="font-mono text-xs text-stone-600 tabular-nums">
                  1 OK · 4 WARN
                </span>
              </div>
              <div className="space-y-3">
                {NAHUA_EXAMPLES.map((ex) => (
                  <div
                    key={ex.id}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-stone-900">
                        {ex.id} · {ex.title}
                      </span>
                      <span
                        className={`font-mono font-semibold ${
                          ex.status === 'OK' ? 'text-[#163832]' : 'text-[#8C6A1C]'
                        }`}
                      >
                        {ex.status} ({ex.perspective})
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{ex.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tabla de alcance de la integración (§11.6, p. 27) */}
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Alcance de integración del material del sitio (§11.6, p. 27)
              </h3>
              <span className="text-xs text-stone-500">
                Ruta de nombres infinitos apartada mientras el núcleo permanezca finito
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F3EFE6] border-b border-stone-200 font-semibold text-stone-700">
                    <th className="py-2.5 px-6">Material del sitio</th>
                    <th className="py-2.5 px-6">Al núcleo / canon</th>
                    <th className="py-2.5 px-6">A Ideas / Encuentro</th>
                    <th className="py-2.5 px-6">Acción en esta edición</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {INTEGRATION_SCOPE_TABLE.map((row) => (
                    <tr key={row.material}>
                      <td className="py-2.5 px-6 font-medium text-stone-900 whitespace-nowrap">
                        {row.material}
                      </td>
                      <td className="py-2.5 px-6 text-[#163832] font-medium">{row.toCanon}</td>
                      <td className="py-2.5 px-6 text-stone-600">{row.toIdeas}</td>
                      <td className="py-2.5 px-6 text-stone-700">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Fe de erratas auditada del PDF «Edición de la tabla» (5 dic. 2026, E-1 a E-10) */}
          <div
            id="fe-de-erratas"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-medium">
                  Auditoría y fe de erratas de las ediciones PDF (E-1 a E-21 · 1 ene. 2027, noche)
                </h3>
                <p className="text-xs text-stone-300 mt-0.5">
                  Diez hallazgos de la edición de la tabla (5–6 dic.), E-11 (8 dic.), E-12 (eje 10
                  dic.), E-13 (borrador 11 dic.), E-14 (reemisión mañana 13 dic.), E-15 (prosa de
                  brazos opuestos I en p. 14 de la tarde 13 dic.), E-16 (análisis ontológico 16
                  dic. · pp. 2 y 6), E-17 (trazabilidad 18 dic.), E-18 (edición Dos Caras 25 dic.),
                  E-19 (delimitación crítica Tetrádica Matricial 30 dic.), E-20 (nota de reflejo
                  IA→AI y diagonal 4/16 en 1 ene. AM) y E-21 (quiralidad ↺/↻, rotación de ramas,
                  partición 4+4+4+4 y derivación §6 en la Edición en Bloques 1 ene. 2027, noche).
                </p>
              </div>
              <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
                {PDF_TABLE_EDITION_ERRATA_E1_TO_E10.length} erratas · E-1 a E-21
              </span>
            </div>

            <div className="divide-y divide-stone-200">
              {PDF_TABLE_EDITION_ERRATA_E1_TO_E10.map((err) => (
                <div
                  key={err.code}
                  className="px-6 py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-5 items-start text-xs"
                >
                  <div className="lg:col-span-2 min-w-0 flex lg:flex-col items-baseline lg:items-start gap-2">
                    <span className="font-mono font-semibold text-[#163832]">{err.code}</span>
                    <span
                      className={`font-mono text-[10.5px] font-semibold [overflow-wrap:anywhere] ${
                        err.severity === 'Crítica'
                          ? 'text-[#B91C1C]'
                          : err.severity === 'Alta'
                            ? 'text-[#8C6A1C]'
                            : err.severity === 'Corregida'
                              ? 'text-[#163832]'
                              : 'text-stone-500'
                      }`}
                    >
                      {err.severity} · {err.location}
                    </span>
                  </div>
                  <div className="lg:col-span-4 text-stone-600 leading-relaxed">
                    <span className="font-semibold text-stone-800">En el PDF: </span>
                    <TcdText text={err.pdfClaim} />
                  </div>
                  <div className="lg:col-span-6 text-stone-800 leading-relaxed">
                    <span className="font-semibold text-[#163832]">Corrección verificada: </span>
                    <TcdText text={err.verifiedCorrection} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Apéndice A de auditoría: diez rectificaciones (R-1 a R-10) y convención de estatus */}
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-medium">
                  Apéndice de auditoría: diez rectificaciones (R-1 a R-10) y estatus [V] / [R] / [C]
                </h3>
                <p className="text-xs text-stone-300 mt-0.5">
                  Revisión auditada v1.10.0 · rectifica diez formulaciones o anclajes de fuentes
                  previas que no se sostienen literalmente sin el estándar C-1.
                </p>
              </div>
              <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
                10 rectificaciones · R-1 a R-10
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 px-6 py-4 bg-[#F3EFE6] border-b border-stone-200 text-xs">
              {EPISTEMIC_STATUS_LEGEND.map((item) => (
                <div key={item.tag} className="bg-white border border-stone-200 rounded p-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-[#163832]">{item.tag}</span>
                    <span className="font-semibold text-stone-900">{item.label}</span>
                  </div>
                  <p className="text-stone-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="divide-y divide-stone-200">
              {AUDIT_RECTIFICATIONS_R1_TO_R10.map((r) => (
                <div
                  key={r.code}
                  className="px-6 py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-6 items-start text-xs"
                >
                  <div className="lg:col-span-1 font-mono font-semibold text-[#8C6A1C]">
                    {r.code}
                  </div>
                  <div className="lg:col-span-5 text-stone-600 leading-relaxed">
                    <span className="font-semibold text-stone-800">En la fuente: </span>
                    <TcdText text={r.supersededClaim} />
                  </div>
                  <div className="lg:col-span-6 text-stone-800 leading-relaxed">
                    <span className="font-semibold text-[#163832]">Rectificación auditada: </span>
                    <TcdText text={r.auditedRectification} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suite vigente de Validación Determinista — Edición en Bloques 2×2 (1 ene. 2027, noche · 437 lín.) */}
          <div
            id="suite-bloques-01ene-noche"
            className="bg-white border-2 border-[#163832]/45 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite vigente (derivada) · {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.sizeBytes} · SHA-256{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.scriptShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Derivada directamente de la lámina bloque-diagonal 2×2 del 1 de enero de 2027
                  (noche · Q1–Q4, 64 inscripciones sin rótulo central) y contrastada con el análisis
                  MD §§1–6: verifica los dos bloques saturados{' '}
                  <span className="font-mono">8/16</span>, quiralidad vertical{' '}
                  <span className="font-mono">↺/↻</span> (8/8), vector cruzado por dominio,
                  partición exacta <span className="font-mono">4+4+4+4 = 16</span> frente a
                  Diagonal y Tetrádica, e inversión de núcleos{' '}
                  <span className="font-mono">{'{Q1,Q4}'} vs {'{Q2,Q3}'}</span> con control
                  negativo exhaustivo (1.472 mutaciones + 1.920 intercambios).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.url}
                  download={PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.blocksJan01NightUrl}
                  download={DOCUMENT_META.blocksJan01NightDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  JPG 2×2 ({DOCUMENT_META.blocksJan01NightSizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.blocksAnalysisJan01NightUrl}
                  download={DOCUMENT_META.blocksAnalysisJan01NightDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  MD ({DOCUMENT_META.blocksAnalysisJan01NightSizeLabel})
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.scriptShaPrefix}{' '}
                (MD5 {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.scriptMd5Prefix}) · lámina 2×2{' '}
                {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.sourceShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.sourceMd5Prefix}) · análisis MD{' '}
                {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.analysisShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.analysisMd5Prefix}) · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Suite previa de Validación Determinista — Edición Cuádruple Homogénea 2×2 (1 ene. 2027 AM · 370 lín.) */}
          <div
            id="suite-homogenea-01ene"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa (derivada) · {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.sizeBytes} · SHA-256{' '}
                  {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.scriptShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Derivada directamente de la lámina 2×2 del 1 de enero de 2027 (Q1–Q4, 64
                  inscripciones sin rótulo central): verifica la migración al eje{' '}
                  <span className="font-mono">H/V</span>, minicubo igual al cubo interior del
                  teseracto correspondiente, biyección diagonal{' '}
                  <span className="font-mono">4/16</span> (subconjunto estricto de{' '}
                  <span className="font-mono">8/16</span>), redundancia{' '}
                  <span className="font-mono">4 → 8 → 16 → 64</span>, inversión de núcleos{' '}
                  <span className="font-mono">{'{Q1,Q4}'} vs {'{Q2,Q3}'}</span> y control negativo
                  exhaustivo (832 mutaciones + 1.920 intercambios).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.url}
                  download={PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.homogeneousJan01Url}
                  download={DOCUMENT_META.homogeneousJan01DownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  JPG 2×2 ({DOCUMENT_META.homogeneousJan01SizeLabel})
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.scriptShaPrefix}{' '}
                (MD5 {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.scriptMd5Prefix}) · lámina 2×2{' '}
                {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.sourceShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.sourceMd5Prefix}) · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Suite previa de Validación Determinista — Edición Tetrádica Matricial (30 dic. 2026 · 480 lín.) */}
          <div
            id="suite-tetradica-30dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa (derivada) · {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.sizeBytes} · SHA-256{' '}
                  {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.scriptShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Derivada directamente de las cuatro láminas cruciformes del 30 de diciembre de
                  2026 (D1–D4, 64 inscripciones sin rótulo central): verifica glifo por clase, cubo
                  por dominio, vector por sustrato, paridad exacta{' '}
                  <span className="font-mono">8/16</span>, redundancia{' '}
                  <span className="font-mono">8 → 16 → 64</span>, inversión de núcleos centrales y
                  control negativo exhaustivo (768 mutaciones + 1.920 intercambios).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_DEC30_TETRADIC.url}
                  download={PYTHON_AUDIT_SUITE_DEC30_TETRADIC.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_DEC30_TETRADIC.sizeLabel})
                </a>
                <a
                  href={TETRADIC_ANALYSIS_DEC30_META.synthesisUrl}
                  download={TETRADIC_ANALYSIS_DEC30_META.synthesisDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Síntesis PNG
                </a>
                <a
                  href={TETRADIC_ANALYSIS_DEC30_META.pdfUrl}
                  download={TETRADIC_ANALYSIS_DEC30_META.pdfDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  PDF ({TETRADIC_ANALYSIS_DEC30_META.pdfPages} pp.)
                </a>
                <a
                  href={TETRADIC_ANALYSIS_DEC30_META.mdUrl}
                  download={TETRADIC_ANALYSIS_DEC30_META.mdDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  MD ({TETRADIC_ANALYSIS_DEC30_META.mdLines} lín.)
                </a>
                <a
                  href={TETRADIC_ANALYSIS_DEC30_META.githubBlockUrl}
                  download={TETRADIC_ANALYSIS_DEC30_META.githubBlockDownloadName}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#E5D7B8] border border-[#E5D7B8]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Bloque GitHub
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.scriptShaPrefix}{' '}
                (MD5 {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.scriptMd5Prefix}) · D1{' '}
                {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.d1ShaPrefix} · D2{' '}
                {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.d2ShaPrefix} · D3{' '}
                {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.d3ShaPrefix} · D4{' '}
                {PYTHON_AUDIT_SUITE_DEC30_TETRADIC.d4ShaPrefix} · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Suite previa de Validación Determinista — Edición Dos Caras Lado A / Lado B (25 dic. 2026 · 345 lín.) */}
          <div
            id="suite-dos-caras-25dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa · {PYTHON_AUDIT_SUITE_DEC25_DUAL.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC25_DUAL.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC25_DUAL.sizeBytes} · SHA-256{' '}
                  {PYTHON_AUDIT_SUITE_DEC25_DUAL.scriptShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_DEC25_DUAL.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Derivada directamente de las láminas del 25 de diciembre de 2026 (Lado A y Lado
                  B, 32 configuraciones, sin rótulo central): verifica los 8 transversales 4×4, la
                  restauración <span className="font-mono">16/16 (término, dominio) × 2</span>, la
                  acción regular <span className="font-mono">V₄ = {'{e, d₁, d₂, d₁∘d₂}'}</span>, la
                  inversión exacta de núcleos <span className="font-mono">A ↔ B</span> y el control
                  negativo exhaustivo (416 mutaciones + 496 intercambios).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_DEC25_DUAL.url}
                  download={PYTHON_AUDIT_SUITE_DEC25_DUAL.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_DEC25_DUAL.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.dualFaceLadoAUrl}
                  download={DOCUMENT_META.dualFaceLadoADownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Lado A
                </a>
                <a
                  href={DOCUMENT_META.dualFaceLadoBUrl}
                  download={DOCUMENT_META.dualFaceLadoBDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Lado B
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_DEC25_DUAL.scriptShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.scriptMd5Prefix}) · Lado A{' '}
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.ladoAShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.ladoAMd5Prefix}) · Lado B{' '}
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.ladoBShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC25_DUAL.ladoBMd5Prefix}) · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Suite de Validación Corregida IOM/TCD v1.1.0 — Centro «inexistencia» (previa · 18 dic. 2026 · 145 lín.) */}
          <div
            id="suite-v1-1-0-18dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa · {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.sizeBytes} · SHA-256 monografía{' '}
                  {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.monographShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Valida la edición principal del 18 de diciembre de 2026 (Fig. 2, p. 13, centro
                  rotulado «inexistencia» en lámina): polaridad invertida en el eje horizontal
                  (arriba y derecha <span className="font-mono">→/↺</span>; izquierda y abajo{' '}
                  <span className="font-mono">←/↻</span>), autoemparejamiento exacto (
                  <span className="font-mono">x | x</span>), fase por línea, grupo de Klein{' '}
                  <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> y control negativo
                  exhaustivo (208 mutaciones de campo + 120 intercambios de tarjetas).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_DEC18_V1_1_0.url}
                  download={PYTHON_AUDIT_SUITE_DEC18_V1_1_0.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_DEC18_V1_1_0.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.pdfUrl}
                  download={DOCUMENT_META.pdfDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  PDF 18 dic. ({DOCUMENT_META.pdfSizeLabel})
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.scriptShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.scriptMd5Prefix}) · monografía 18 dic.{' '}
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.monographShaPrefix} · lámina local{' '}
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.plateShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.plateMd5Prefix}; ref. autor:{' '}
                {PYTHON_AUDIT_SUITE_DEC18_V1_1_0.authorPlateReference}) · 0 discrepancias · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Suite de Validación Determinista IOM/TCD v1.1.0 — Autoemparejamiento (previa · 16 dic. 2026 · 145 lín.) */}
          <div
            id="suite-v1-1-0-16dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa · {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.sizeBytes} · SHA-256 monografía{' '}
                  {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.monographShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Valida la edición previa del 16 de diciembre de 2026 (anterior a la ed. 18 dic.):
                  autoemparejamiento exacto (<span className="font-mono">x | x</span>) en 16 tarjetas,
                  fase determinada por línea (recta = evolución · bucle = involución), grupo de Klein{' '}
                  <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> sobre 4 órbitas{' '}
                  <span className="font-mono">{'{1,2,5,6}..{11,12,15,16}'}</span>, confinamiento por
                  equiparación (<span className="font-mono">cuerpo↔universo</span> /{' '}
                  <span className="font-mono">IA↔internet</span>) y control negativo exhaustivo (208
                  mutaciones de campo + 120 intercambios de tarjetas).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_DEC16_V1_1_0.url}
                  download={PYTHON_AUDIT_SUITE_DEC16_V1_1_0.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_DEC16_V1_1_0.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.dec16PdfUrl}
                  download={DOCUMENT_META.dec16PdfDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  PDF 16 dic. ({DOCUMENT_META.dec16PdfSizeLabel})
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.scriptShaPrefix} ·
                monografía 16 dic. {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.monographShaPrefix} · lámina
                local {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.plateShaPrefix} (MD5{' '}
                {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.plateMd5Prefix}; ref. autor:{' '}
                {PYTHON_AUDIT_SUITE_DEC16_V1_1_0.authorPlateReference}) · 0 discrepancias · Exit Code 0.
              </p>
            </div>
          </div>

          {/* Análisis Ontológico de la TCAAU (16 dic. 2026 · 6 pp.) */}
          <div
            id="analisis-ontologico-16dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Síntesis ontológica · {ONTOLOGICAL_ANALYSIS_DEC16_PDF.date} ·{' '}
                  {ONTOLOGICAL_ANALYSIS_DEC16_PDF.pages} pp. ·{' '}
                  {ONTOLOGICAL_ANALYSIS_DEC16_PDF.sizeBytes} · SHA-256{' '}
                  {ONTOLOGICAL_ANALYSIS_DEC16_PDF.sha256Prefix}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {ONTOLOGICAL_ANALYSIS_DEC16_PDF.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {ONTOLOGICAL_ANALYSIS_DEC16_PDF.summary}
                </p>
              </div>
              <a
                href={ONTOLOGICAL_ANALYSIS_DEC16_PDF.url}
                download={ONTOLOGICAL_ANALYSIS_DEC16_PDF.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar análisis ({ONTOLOGICAL_ANALYSIS_DEC16_PDF.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {ONTOLOGICAL_ANALYSIS_DEC16_PDF.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-stone-700 bg-[#F3EFE6] border border-[#8C6A1C]/30 rounded p-3.5">
                {ONTOLOGICAL_ANALYSIS_DEC16_PDF.editorialNote}
              </p>
            </div>
          </div>

          {/* Nota de errata del dictamen (15 dic. 2026) */}
          <div
            id="nota-errata-dictamen-15dic"
            className="bg-white border-2 border-[#8C6A1C]/40 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Actualización · {DICTAMEN_ERRATA_DEC15_2026.date} ·{' '}
                  {DICTAMEN_ERRATA_DEC15_2026.lines} lín. · {DICTAMEN_ERRATA_DEC15_2026.sizeBytes} ·
                  SHA-256 {DICTAMEN_ERRATA_DEC15_2026.errataSha256Prefix}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {DICTAMEN_ERRATA_DEC15_2026.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {DICTAMEN_ERRATA_DEC15_2026.preamble}
                </p>
              </div>
              <a
                href={DICTAMEN_ERRATA_DEC15_2026.url}
                download={DICTAMEN_ERRATA_DEC15_2026.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar .md ({DICTAMEN_ERRATA_DEC15_2026.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-xs leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                <strong className="font-semibold text-[#163832]">Documento acompañado:</strong>{' '}
                <em>{DICTAMEN_ERRATA_DEC15_2026.accompanyingReportTitle}</em> (
                {DICTAMEN_ERRATA_DEC15_2026.accompanyingReportSizeBytes}; SHA-256{' '}
                <span className="font-mono">
                  {DICTAMEN_ERRATA_DEC15_2026.accompanyingReportSha256Prefix}
                </span>
                ), recibido el {DICTAMEN_ERRATA_DEC15_2026.accompanyingReportReceivedDate}.
              </p>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded">
                {DICTAMEN_ERRATA_DEC15_2026.corrections.map((item) => (
                  <div
                    key={item.number}
                    className="px-4 py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-2 lg:gap-5 items-start text-xs bg-white"
                  >
                    <div className="lg:col-span-3 space-y-0.5">
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{item.number}.</span>
                        {item.topic}
                      </p>
                      <p className="font-mono text-[11px] text-stone-500">{item.location}</p>
                    </div>
                    <div className="lg:col-span-3">
                      <span className="inline-block font-mono text-[11px] font-semibold text-[#163832] bg-[#F3EFE6] border border-stone-200 rounded px-2 py-0.5">
                        {item.correctedStatus}
                      </span>
                    </div>
                    <p className="lg:col-span-6 text-stone-700 leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {DICTAMEN_ERRATA_DEC15_2026.verdictScope.map((scope) => (
                  <div
                    key={scope.tag}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                      {scope.label}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{scope.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Suite de Validación Determinista IOM/TCD v1.1.0 — Autoemparejamiento v2 (14 dic. 2026 · 144 lín.) */}
          <div
            id="suite-v1-1-0-14dic"
            className="bg-white border-2 border-[#163832]/30 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8] tabular-nums">
                  Suite previa (Fig. 3 · 14 dic.) · {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.version} ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.lines} lín. ·{' '}
                  {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.sizeBytes} · SHA-256 monografía{' '}
                  {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.monographShaPrefix} · exit code 0
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Valida la edición reemitida del 14 de diciembre de 2026 (reubicada como Fig. 3, p. 15
                  en la monografía del 16 dic.): autoemparejamiento exacto (
                  <span className="font-mono">x | x</span>) en 16 tarjetas, fase determinada por línea
                  (recta = evolución · bucle = involución), grupo de Klein{' '}
                  <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> sobre 4 órbitas,
                  confinamiento de identidades y control negativo exhaustivo (208 mutaciones de campo +
                  120 intercambios de tarjetas).
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href={PYTHON_AUDIT_SUITE_DEC14_V1_1_0.url}
                  download={PYTHON_AUDIT_SUITE_DEC14_V1_1_0.downloadName}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar .py ({PYTHON_AUDIT_SUITE_DEC14_V1_1_0.sizeLabel})
                </a>
                <a
                  href={DOCUMENT_META.dec14PdfUrl}
                  download={DOCUMENT_META.dec14PdfDownloadName}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] border border-[#FBF9F5]/40 rounded-md hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  PDF 14 dic. ({DOCUMENT_META.dec14PdfSizeLabel})
                </a>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.phases.map((phase) => (
                  <div
                    key={phase.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                      {phase.label}
                    </p>
                    <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                      {phase.result}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-[11px] font-mono leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                Trazabilidad SHA-256 · script {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.scriptShaPrefix} ·
                monografía 14 dic. {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.monographShaPrefix} · lámina
                local {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.plateShaPrefix} (lámina corregida autor:{' '}
                {PYTHON_AUDIT_SUITE_DEC14_V1_1_0.authorCorrectedPlateShaPrefix}) · 0 discrepancias ·
                Exit Code 0.
              </p>
            </div>
          </div>

          {/* Informe de Auditoría Técnica IOM-TCD v1.1.0 (tarde 13 dic. 2026, 6 pp.) */}
          <div
            id="auditoria-v1-1-0-13dic-tarde"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8]">
                  Último informe PDF integral V₄ · Corte {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.cutoffDate} (comp. archivada §7.6.5 el 14 dic.) ·{' '}
                  {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.pages} pp. ·{' '}
                  {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.sizeBytes}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.summary}
                </p>
              </div>
              <a
                href={AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.url}
                download={AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar informe V₄ ({AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="border border-stone-200 rounded overflow-hidden">
                  <div className="bg-[#F3EFE6] px-4 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-serif font-semibold text-[#163832]">
                      Involución Espejo M (1↔6..12↔15 · Tarde)
                    </span>
                    <span className="font-mono text-[11px] text-[#15803D] font-semibold">
                      8/8 pares · 0 discrepancias [V]
                    </span>
                  </div>
                  <div className="divide-y divide-stone-200 text-xs">
                    {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.mirrorPairsM.map((row) => (
                      <div key={row.pair} className="bg-white px-4 py-2 space-y-0.5">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-[#8C6A1C]">
                            {row.pair} · {row.branch}
                          </span>
                          <span className="text-[#15803D] font-semibold">[V]</span>
                        </div>
                        <p className="font-mono text-[11px] text-stone-800 leading-snug">
                          {row.a} ↔ {row.b}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-stone-200 rounded overflow-hidden">
                  <div className="bg-[#F3EFE6] px-4 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-serif font-semibold text-[#163832]">
                      Traslación V ↔ H (1↔15..8↔10 · §3)
                    </span>
                    <span className="font-mono text-[11px] text-[#15803D] font-semibold">
                      Klein V₄ = {'{e, M, I, D}'} [V]
                    </span>
                  </div>
                  <div className="divide-y divide-stone-200 text-xs">
                    {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.vhTranslationPairs.map((row) => (
                      <div
                        key={row.pair}
                        className="bg-white px-4 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]"
                      >
                        <span className="font-semibold text-[#163832]">
                          {row.pair}: {row.a} ↔ {row.b}
                        </span>
                        <span className="text-stone-600">{row.detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Suite Python ejecutable vigente (tarde 13 dic. 2026 · 210 lín. · T4-a..T4-f) */}
              <div className="border border-stone-200 rounded-md bg-[#FBF9F5] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                      {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.runtime} ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.lines} lín. ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.sizeBytes} · SHA-256 ref.{' '}
                      {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.monographShaPrefix} · exit code 0
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#163832]">
                      {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.title}
                    </h4>
                  </div>
                  <a
                    href={PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.url}
                    download={PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar .py tarde ({PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.sizeLabel})
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  {PYTHON_AUDIT_SUITE_DEC13_AFTERNOON_V1_1_0.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-white border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                        {phase.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                        {phase.result}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                {AUDIT_REPORT_DEC13_AFTERNOON_V1_1_0.editorialTraceNote}
              </p>
            </div>
          </div>

          {/* Informe de Auditoría Técnica IOM/TCD v1.1.0 previo (mañana 13 dic. 2026, 5 pp.) + Suite Python 217 lín. */}
          <div
            id="auditoria-v1-1-0-13dic"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8]">
                  Auditoría previa (mañana 13 dic. 2026) · Corte {AUDIT_REPORT_DEC13_V1_1_0.cutoffDate} ·{' '}
                  {AUDIT_REPORT_DEC13_V1_1_0.pages} pp. · {AUDIT_REPORT_DEC13_V1_1_0.sizeBytes}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {AUDIT_REPORT_DEC13_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {AUDIT_REPORT_DEC13_V1_1_0.summary}
                </p>
              </div>
              <a
                href={AUDIT_REPORT_DEC13_V1_1_0.url}
                download={AUDIT_REPORT_DEC13_V1_1_0.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar informe 13 dic. ({AUDIT_REPORT_DEC13_V1_1_0.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {AUDIT_REPORT_DEC13_V1_1_0.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>

              <div className="border border-stone-200 rounded overflow-hidden">
                <div className="bg-[#F3EFE6] px-4 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-serif font-semibold text-[#163832]">
                    8 Pares Inversos Exactos — Composición Principal (T4-c · invert_card)
                  </span>
                  <span className="font-mono text-[11px] text-[#15803D] font-semibold">
                    0 discrepancias · polaridades uniformes → / ↺ · 16/16 [V]
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-stone-200 text-xs">
                  {AUDIT_REPORT_DEC13_V1_1_0.inversePairs.map((row) => (
                    <div
                      key={row.pair}
                      className="bg-white px-4 py-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-[#8C6A1C]">
                          {row.pair} · {row.branch}
                        </span>
                        <span className="text-[#15803D] font-semibold">[V]</span>
                      </div>
                      <p className="font-mono text-[11px] text-stone-800 leading-snug">
                        {row.a} ↔ {row.b}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suite Python ejecutable 13 dic. */}
              <div className="border border-stone-200 rounded-md bg-[#FBF9F5] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                      {PYTHON_AUDIT_SUITE_DEC13_V1_1_0.runtime} ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC13_V1_1_0.lines} lín. ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC13_V1_1_0.sizeBytes} · exit code 0
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#163832]">
                      {PYTHON_AUDIT_SUITE_DEC13_V1_1_0.title}
                    </h4>
                  </div>
                  <a
                    href={PYTHON_AUDIT_SUITE_DEC13_V1_1_0.url}
                    download={PYTHON_AUDIT_SUITE_DEC13_V1_1_0.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar .py ({PYTHON_AUDIT_SUITE_DEC13_V1_1_0.sizeLabel})
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {PYTHON_AUDIT_SUITE_DEC13_V1_1_0.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-white border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                        {phase.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                        {phase.result}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Informe de Auditoría Determinista IOM/TCD v1.1.0 previo (12 dic. 2026, 7 pp.) */}
          <div
            id="auditoria-v1-1-0"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8]">
                  Auditoría previa (archivada §7.6.5) · Corte {AUDIT_REPORT_DEC12_V1_1_0.cutoffDate} ·{' '}
                  {AUDIT_REPORT_DEC12_V1_1_0.pages} pp. · {AUDIT_REPORT_DEC12_V1_1_0.sizeBytes}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {AUDIT_REPORT_DEC12_V1_1_0.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {AUDIT_REPORT_DEC12_V1_1_0.summary}
                </p>
              </div>
              <a
                href={AUDIT_REPORT_DEC12_V1_1_0.url}
                download={AUDIT_REPORT_DEC12_V1_1_0.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar informe v1.1.0 ({AUDIT_REPORT_DEC12_V1_1_0.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {AUDIT_REPORT_DEC12_V1_1_0.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>

              <div className="border border-stone-200 rounded overflow-hidden">
                <div className="bg-[#F3EFE6] px-4 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-serif font-semibold text-[#163832]">
                    8 Pares Inversos Exactos (T4-c · invert_card)
                  </span>
                  <span className="font-mono text-[11px] text-[#15803D] font-semibold">
                    0 discrepancias · 16/16 emparejadas bidireccionalmente [V]
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-stone-200 text-xs">
                  {AUDIT_REPORT_DEC12_V1_1_0.inversePairs.map((row) => (
                    <div
                      key={row.pair}
                      className="bg-white px-4 py-2.5 flex flex-col gap-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                        <span className="font-semibold text-[#8C6A1C]">
                          {row.pair} · {row.img}
                        </span>
                        <span className="text-[#15803D] font-semibold">[V]</span>
                      </div>
                      <p className="font-mono text-[11px] text-stone-800 leading-snug">
                        {row.a} ↔ {row.b}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suite Python ejecutable v1.1.0 */}
              <div className="border border-stone-200 rounded-md bg-[#FBF9F5] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                      {PYTHON_AUDIT_SUITE_DEC12_V1_1_0.runtime} ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC12_V1_1_0.lines} lín. ·{' '}
                      {PYTHON_AUDIT_SUITE_DEC12_V1_1_0.sizeBytes} · exit code 0
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#163832]">
                      {PYTHON_AUDIT_SUITE_DEC12_V1_1_0.title}
                    </h4>
                  </div>
                  <a
                    href={PYTHON_AUDIT_SUITE_DEC12_V1_1_0.url}
                    download={PYTHON_AUDIT_SUITE_DEC12_V1_1_0.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar .py v1.1.0 ({PYTHON_AUDIT_SUITE_DEC12_V1_1_0.sizeLabel})
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {PYTHON_AUDIT_SUITE_DEC12_V1_1_0.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-white border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                        {phase.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                        {phase.result}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Informe de Auditoría Técnica IOM v1.10.4 (10 dic. 2026, 7 pp.) + Suite Python v1.10.4 */}
          <div
            id="auditoria-v1-10-4"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8]">
                  Auditoría v1.10.4 · Corte {AUDIT_REPORT_V1_10_4_DEC10.cutoffDate} ·{' '}
                  {AUDIT_REPORT_V1_10_4_DEC10.pages} pp. · {AUDIT_REPORT_V1_10_4_DEC10.sizeBytes}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {AUDIT_REPORT_V1_10_4_DEC10.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {AUDIT_REPORT_V1_10_4_DEC10.summary}
                </p>
              </div>
              <a
                href={AUDIT_REPORT_V1_10_4_DEC10.url}
                download={AUDIT_REPORT_V1_10_4_DEC10.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar informe v1.10.4 ({AUDIT_REPORT_V1_10_4_DEC10.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                {AUDIT_REPORT_V1_10_4_DEC10.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-stone-700 bg-[#F3EFE6] border border-stone-200 rounded p-3.5">
                <strong className="font-semibold text-[#8C6A1C]">Nota E-12 (Eje central):</strong>{' '}
                {AUDIT_REPORT_V1_10_4_DEC10.centralAxisNote}
              </p>

              {/* Suite Python ejecutable v1.10.4 */}
              <div className="border border-stone-200 rounded-md bg-[#FBF9F5] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                      {PYTHON_AUDIT_SUITE_V1_10_4.runtime} · {PYTHON_AUDIT_SUITE_V1_10_4.lines} lín. ·{' '}
                      {PYTHON_AUDIT_SUITE_V1_10_4.sizeBytes} · exit code 0
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#163832]">
                      {PYTHON_AUDIT_SUITE_V1_10_4.title}
                    </h4>
                  </div>
                  <a
                    href={PYTHON_AUDIT_SUITE_V1_10_4.url}
                    download={PYTHON_AUDIT_SUITE_V1_10_4.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar .py v1.10.4 ({PYTHON_AUDIT_SUITE_V1_10_4.sizeLabel})
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {PYTHON_AUDIT_SUITE_V1_10_4.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-white border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                        {phase.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                        {phase.result}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-[11px] text-stone-700">
                  <div className="lg:col-span-7 bg-white border border-stone-200 rounded p-3.5 space-y-2">
                    <p className="font-semibold text-[#163832]">
                      Pruebas de frontera, fuzzing y regresión (T5.1–T5.7):
                    </p>
                    <div className="space-y-1.5 font-mono text-[11px]">
                      {PYTHON_AUDIT_SUITE_V1_10_4.t5Tests.map((t) => (
                        <div key={t.code} className="flex items-start justify-between gap-3">
                          <span className="text-stone-700 leading-snug">
                            <strong className="text-[#163832]">{t.code}</strong> · {t.label}
                          </span>
                          <span className="text-[#15803D] font-semibold shrink-0">{t.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="lg:col-span-5 bg-white border border-stone-200 rounded p-3.5 space-y-1.5">
                    <p className="font-semibold text-[#163832]">
                      Huella C-1 de payload completo ({PYTHON_AUDIT_SUITE_V1_10_4.fullPayloadBytes.toLocaleString('es-MX')} B):
                    </p>
                    <p className="font-mono text-[10.5px] text-[#163832] break-all bg-[#F3EFE6] px-2 py-1.5 rounded">
                      SHA-256: {PYTHON_AUDIT_SUITE_V1_10_4.fullPayloadSha256}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      Notas de automatización CI adjuntas:{' '}
                      <span className="font-mono text-stone-800">test_iom.py</span> y{' '}
                      <span className="font-mono text-stone-800">iom_audit_horizontal.yml</span>.
                    </p>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono">
                    {PYTHON_AUDIT_SUITE_V1_10_4.ciCompanionNotes.map((note) => (
                      <a
                        key={note.id}
                        href={note.url}
                        download={note.downloadName}
                        className="inline-flex items-center gap-1.5 text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                      >
                        <Download className="w-3 h-3 shrink-0" />
                        {note.filename}
                      </a>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCiNotes((prev) => !prev)}
                    aria-expanded={showCiNotes}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#163832] bg-white border border-stone-300 rounded hover:bg-stone-50 cursor-pointer"
                  >
                    {showCiNotes ? (
                      <>
                        Ocultar capturas CI <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        Ver capturas CI (pytest + GitHub Actions){' '}
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {showCiNotes && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {PYTHON_AUDIT_SUITE_V1_10_4.ciCompanionNotes.map((note) => (
                      <figure
                        key={note.id}
                        className="bg-white border border-stone-200 rounded p-3 space-y-2"
                      >
                        <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[420px] overflow-y-auto flex justify-center">
                          <img
                            src={note.url}
                            alt={`${note.filename}: ${note.subtitle}`}
                            referrerPolicy="no-referrer"
                            className="w-full max-w-[340px] h-auto rounded block"
                          />
                        </div>
                        <figcaption className="text-[11px] font-serif italic text-stone-600">
                          <span className="font-mono not-italic font-semibold text-[#163832]">
                            {note.filename}
                          </span>{' '}
                          — {note.subtitle}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Informe de Auditoría Técnica e Integral (corte 7 dic. 2026, 9 pp.) */}
          <div
            id="auditoria-integral"
            className="bg-white border border-stone-200 rounded-md overflow-hidden"
          >
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <p className="font-mono text-[11px] text-[#E5D7B8]">
                  Corte {INTEGRAL_AUDIT_REPORT_DEC7.cutoffDate} · {INTEGRAL_AUDIT_REPORT_DEC7.pages}{' '}
                  pp. · {INTEGRAL_AUDIT_REPORT_DEC7.sizeBytes}
                </p>
                <h3 className="font-serif text-lg font-medium">
                  {INTEGRAL_AUDIT_REPORT_DEC7.title}
                </h3>
                <p className="text-xs text-stone-300 leading-relaxed">
                  {INTEGRAL_AUDIT_REPORT_DEC7.summary}
                </p>
              </div>
              <a
                href={INTEGRAL_AUDIT_REPORT_DEC7.url}
                download={INTEGRAL_AUDIT_REPORT_DEC7.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#163832] bg-[#FBF9F5] rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar informe ({INTEGRAL_AUDIT_REPORT_DEC7.sizeLabel})
              </a>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {INTEGRAL_AUDIT_REPORT_DEC7.sections.map((sec) => (
                  <div
                    key={sec.code}
                    className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1"
                  >
                    <p className="font-semibold text-[#163832]">
                      <span className="font-mono text-[#8C6A1C] mr-1.5">{sec.code}</span>
                      {sec.title}
                    </p>
                    <p className="text-stone-700 leading-relaxed">{sec.summary}</p>
                  </div>
                ))}
              </div>

              <div className="border border-stone-200 rounded overflow-hidden">
                <div className="bg-[#F3EFE6] px-4 py-2.5 border-b border-stone-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-serif font-semibold text-[#163832]">
                    Cuadro de estatus operacional definitivo (§6.3, pp. 8–9)
                  </span>
                  <span className="font-mono text-[11px] text-stone-600 tabular-nums">
                    Huella C-1 local: {INTEGRAL_AUDIT_REPORT_DEC7.localC1DigestPrefix} (
                    {INTEGRAL_AUDIT_REPORT_DEC7.localC1Bytes.toLocaleString('es-MX')} B)
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-stone-200 bg-white font-semibold text-stone-700">
                        <th className="py-2.5 px-4">Categoría de evaluación</th>
                        <th className="py-2.5 px-4">Componentes incluidos</th>
                        <th className="py-2.5 px-4">Estatus</th>
                        <th className="py-2.5 px-4">Justificación formal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200">
                      {INTEGRAL_AUDIT_REPORT_DEC7.statusMatrix.map((row) => (
                        <tr key={row.category} className="align-top">
                          <td className="py-3 px-4 font-semibold text-stone-900">{row.category}</td>
                          <td className="py-3 px-4 text-stone-700 leading-relaxed">
                            {row.components}
                          </td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            <span
                              className={`font-mono text-[11px] font-semibold px-2 py-0.5 rounded border ${
                                row.statusTag === '[V]'
                                  ? 'text-[#163832] bg-[#F3EFE6] border-stone-300'
                                  : row.statusTag === '[R]'
                                    ? 'text-[#8C6A1C] bg-[#FBF9F5] border-stone-300'
                                    : 'text-stone-700 bg-stone-100 border-stone-300'
                              }`}
                            >
                              {row.statusLabel}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-stone-700 leading-relaxed">
                            {row.justification}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <p className="text-[11px] leading-relaxed text-stone-600 bg-[#F3EFE6] border border-stone-200 rounded p-3">
                <strong className="font-semibold text-[#163832]">Nota de verificación:</strong>{' '}
                {INTEGRAL_AUDIT_REPORT_DEC7.editorialNote}
              </p>

              {/* Suite Python ejecutable v1.10.1 */}
              <div className="border border-stone-200 rounded-md bg-[#FBF9F5] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                      {PYTHON_AUDIT_SUITE_V1_10_1.runtime} · {PYTHON_AUDIT_SUITE_V1_10_1.lines} lín. ·{' '}
                      {PYTHON_AUDIT_SUITE_V1_10_1.sizeBytes} · exit code 0
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#163832]">
                      {PYTHON_AUDIT_SUITE_V1_10_1.title}
                    </h4>
                  </div>
                  <a
                    href={PYTHON_AUDIT_SUITE_V1_10_1.url}
                    download={PYTHON_AUDIT_SUITE_V1_10_1.downloadName}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar .py ({PYTHON_AUDIT_SUITE_V1_10_1.sizeLabel})
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {PYTHON_AUDIT_SUITE_V1_10_1.phases.map((phase) => (
                    <div
                      key={phase.code}
                      className="bg-white border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-semibold text-[#163832]">
                        <span className="font-mono text-[#8C6A1C] mr-1.5">{phase.code}</span>
                        {phase.label}
                      </p>
                      <p className="font-mono text-[11px] text-stone-700 leading-relaxed tabular-nums">
                        {phase.result}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 text-[11px] text-stone-700">
                  <div className="lg:col-span-7 space-y-1">
                    <p className="font-semibold text-[#163832]">
                      Correcciones de auditoría ({PYTHON_AUDIT_SUITE_V1_10_1.version}):
                    </p>
                    <ul className="list-disc pl-4 space-y-0.5 leading-relaxed">
                      {PYTHON_AUDIT_SUITE_V1_10_1.corrections.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-5 bg-white border border-stone-200 rounded p-3 space-y-1.5">
                    <p className="font-semibold text-[#163832]">
                      Payload y huella C-1 local (subconjunto):
                    </p>
                    <p className="font-mono text-[10.5px] text-stone-800 break-all bg-[#F3EFE6] px-2 py-1 rounded">
                      {PYTHON_AUDIT_SUITE_V1_10_1.summaryPayload}
                    </p>
                    <p className="font-mono text-[10.5px] text-[#163832] break-all">
                      SHA-256: {PYTHON_AUDIT_SUITE_V1_10_1.summarySha256}
                    </p>
                    <p className="text-stone-600 leading-relaxed">
                      {PYTHON_AUDIT_SUITE_V1_10_1.r10Note}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Glosario ampliado */}
        <div id="glosario" className="bg-white border border-stone-200 rounded-md p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-[#163832]">
                09. Glosario ampliado en el uso de esta teoría
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                {GLOSSARY_ENTRIES.length} términos canónicos (corpus TCAAU y revisión TCD).
              </p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search
                aria-hidden="true"
                className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                aria-label="Buscar en el glosario"
                placeholder="Buscar término o definición..."
                className="w-full bg-[#FBF9F5] border border-stone-300 rounded-md pl-9 pr-3 py-2 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-2 focus:outline-[#163832]"
              />
            </div>
          </div>

          {filteredGlossary.length === 0 ? (
            <p className="text-sm text-stone-500 py-6 text-center">
              Ningún término del glosario coincide con «{glossaryQuery}».
            </p>
          ) : (
            <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredGlossary.map((entry) => (
                <div
                  key={entry.term}
                  className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-1"
                >
                  <dt className="font-serif text-base font-semibold text-[#163832]">
                    <TcdText text={entry.term} />
                  </dt>
                  <dd className="text-xs leading-relaxed text-stone-700">
                    <TcdText text={entry.usage} />
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Documentos oficiales descargables */}
        <div id="descargas" className="bg-white border border-stone-200 rounded-md p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-xl font-semibold text-[#163832]">
              Documentos canónicos, anexos PDF y fuente TCD
            </h3>
            <span className="font-mono text-xs text-stone-500">
              {COMPANION_DOCUMENTS.length} documentos · edición auditada dic. 2026 · DOI{' '}
              <a
                href={DOCUMENT_META.doiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#163832] underline underline-offset-2 hover:text-[#1E4A42]"
              >
                {DOCUMENT_META.doiLabel}
              </a>
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPANION_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="bg-[#FBF9F5] border border-stone-200 rounded p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
                    {doc.unitLabel ?? `${doc.pages} pp.`} · {doc.sizeBytes}
                  </p>
                  <h4 className="font-serif text-sm font-semibold text-[#163832] leading-snug">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-stone-600 leading-relaxed">{doc.scope}</p>
                </div>
                <a
                  href={doc.url}
                  download={doc.downloadName}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  Descargar ({doc.sizeLabel})
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
