import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  GLOSSARY_ENTRIES,
  IDEAS_I1_TO_I8,
  INTEGRATION_SCOPE_TABLE,
  INVESTIGATIONS,
  NAHUA_EXAMPLES,
  RESEARCH_PROBLEMS,
  SEPARATE_STRATUM_CATEGORIES,
} from '../data/tcaauContent';
import { TcdText } from './StyleGlyph';

export function ResearchAndStrataSection() {
  const [glossaryQuery, setGlossaryQuery] = useState('');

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
                    {inv.iomReading}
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
            {IDEAS_I1_TO_I8.map((idea) => (
              <div
                key={idea.id}
                className="bg-white border border-stone-200 rounded-md p-5 space-y-2"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-[#163832]">
                    {idea.code} · {idea.section}
                  </span>
                  <span className="text-stone-500">{idea.status}</span>
                </div>
                <h3 className="font-serif text-base font-semibold text-stone-900">{idea.title}</h3>
                <p className="text-xs leading-relaxed text-stone-700">{idea.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programa de investigación P1–P7 (§19 y §11.6) */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-xl font-medium">
                07. Programa de investigación: siete problemas comprobables (§19)
              </h2>
              <p className="text-xs text-stone-300 mt-1">
                Ruta prioritaria para T12 (§11.6): localización sobre el mismo torsor G; la ruta de
                nombres infinitos queda apartada mientras el núcleo permanezca finito.
              </p>
            </div>
          </div>
          <div className="divide-y divide-stone-200">
            {RESEARCH_PROBLEMS.map((p) => (
              <div
                key={p.id}
                className="px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start"
              >
                <div className="lg:col-span-3 space-y-0.5">
                  <span className="font-mono text-xs font-semibold text-[#8C6A1C]">{p.code}</span>
                  <h3 className="font-serif text-base font-semibold text-[#163832]">{p.title}</h3>
                </div>
                <p className="lg:col-span-5 text-xs sm:text-sm leading-relaxed text-stone-700">
                  {p.task}
                </p>
                <p className="lg:col-span-4 text-xs leading-relaxed text-stone-600 bg-[#FBF9F5] border border-stone-200 rounded p-3">
                  <strong className="font-semibold text-stone-900">Criterio:</strong>{' '}
                  {p.resultCriterion}
                </p>
              </div>
            ))}
          </div>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-6 space-y-4">
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                21 categorías operativas L0–L4 (Idea I8 · Problema P7)
              </h3>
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
      </div>
    </section>
  );
}
