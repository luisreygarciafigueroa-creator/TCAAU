import { useMemo, useState } from 'react';
import {
  CANON_ITEMS,
  DOCUMENT_META,
  FOUNDATIONAL_QUESTIONS,
  FOUR_REGISTERS_SYNTHESIS,
  TCD_ADEQUACY_CRITERIA,
  TCD_AXIOMS_AND_PRINCIPLES,
  TCD_PRIMITIVES,
} from '../data/tcaauContent';
import { TcdText } from './StyleGlyph';

type CanonFilter = 'todos' | 'nucleo' | 'canon-ampliado' | 'tcd';
type SystemMode = 'dependencia' | 'equivalencia';
type MirrorSide = 'a' | 'b';

export function CanonExplorer() {
  const [filter, setFilter] = useState<CanonFilter>('todos');
  const [mode, setMode] = useState<SystemMode>('dependencia');
  const [mirrorSide, setMirrorSide] = useState<MirrorSide>('a');

  const filteredItems = useMemo(() => {
    if (filter === 'todos') return CANON_ITEMS;
    if (filter === 'tcd') return [];
    return CANON_ITEMS.filter((item) => item.stratum === filter);
  }, [filter]);

  return (
    <section id="canon" className="border-b border-stone-200 bg-[#F7F4EE]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Secciones 2, 4–10 y TCD §§1–10 · Canon único en dos estratos y ontología operacional
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              02. Axiomas, definiciones y proposiciones canónicas R1–R8 y TCD
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              Ninguna proposición R1–R7 añade una arista al inventario ni altera el grupo G. En su
              formulación como Teoría de la Clausura Distincional (TCD), cinco primitivos y cinco
              axiomas articulan la doble inscripción (entorno, habitante).
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar estrato del canon"
            className="inline-flex flex-wrap max-w-full items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'todos', label: 'Todo el canon (17)' },
              { id: 'nucleo', label: 'Núcleo A1–C17' },
              { id: 'canon-ampliado', label: 'Ampliado D12–R8' },
              { id: 'tcd', label: 'Axiomas TCD (10)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as CanonFilter)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#163832] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vista TCD: Estatus epistémico, 5 primitivos y 10 axiomas/doctrina/principios */}
        {filter === 'tcd' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-5 space-y-3">
                <h3 className="font-serif text-lg font-semibold text-[#163832]">
                  Cinco primitivos de la TCD (§2)
                </h3>
                <dl className="divide-y divide-stone-100 text-xs">
                  {TCD_PRIMITIVES.map((p) => (
                    <div key={p.term} className="py-2 flex items-baseline justify-between gap-4">
                      <dt className="font-mono font-semibold text-[#163832]">{p.term}</dt>
                      <dd className="text-stone-700 text-right">
                        <TcdText text={p.meaning} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-5 space-y-3">
                <h3 className="font-serif text-lg font-semibold text-[#163832]">
                  Estatus epistémico: tres criterios de adecuación (§1)
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  La TCD es ontología operacional, no física empírica: no predice fenómenos; ofrece
                  invariantes estructurales y un programa de verificación interna.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {TCD_ADEQUACY_CRITERIA.map((c) => (
                    <div
                      key={c.code}
                      className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                        ({c.code}) {c.title}
                      </p>
                      <p className="text-xs text-stone-700 leading-relaxed">{c.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {TCD_AXIOMS_AND_PRINCIPLES.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span className="font-mono font-semibold text-[#163832]">
                        {item.numberLabel}
                      </span>
                      <span>{item.kind}</span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-stone-900">
                      <TcdText text={item.title} />
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-700">
                      <TcdText text={item.statement} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          /* Grid de axiomas y proposiciones */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <span className="font-mono font-semibold text-[#163832]">{item.code}</span>
                    <span>
                      {item.stratum === 'nucleo' ? 'Núcleo canónico' : 'Canon ampliado'} ·{' '}
                      {item.category === 'axioma'
                        ? 'Axioma'
                        : item.category === 'definicion'
                          ? 'Definición'
                          : item.category === 'proposicion'
                            ? 'Proposición'
                            : item.category === 'corolario'
                              ? 'Corolario'
                              : 'Proposición canónica'}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-stone-900">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-stone-700">{item.statement}</p>
                </div>
                <p className="text-xs leading-relaxed text-stone-600 pt-3 border-t border-stone-100">
                  {item.implication}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Demostración interactiva de los dos modos (C15) y el acto Ver (D12 / R3) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#163832]">
                  Simulador de modo y acto de ver (C15, D12 y R3)
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  La relación mirrorOf(a, b) es simétrica; el acto de ver es una sección asimétrica.
                </p>
              </div>

              <div
                role="group"
                aria-label="Selector de modo del sistema"
                className="inline-flex items-center gap-1 p-1 bg-stone-100 rounded-md border border-stone-200"
              >
                <button
                  type="button"
                  onClick={() => setMode('dependencia')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'dependencia'
                      ? 'bg-[#163832] text-[#FBF9F5]'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Modo dependencia
                </button>
                <button
                  type="button"
                  onClick={() => setMode('equivalencia')}
                  className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                    mode === 'equivalencia'
                      ? 'bg-[#163832] text-[#FBF9F5]'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Modo equivalencia (C15)
                </button>
              </div>
            </div>

            {/* Esquema SVG fiel a la Figura 1 (p. 9) */}
            <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs text-stone-600">
                  mirrorOf(a, b) = mirrorOf(b, a)
                </span>
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMirrorSide('a')}
                    disabled={mode === 'equivalencia'}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      mirrorSide === 'a' || mode === 'equivalencia'
                        ? 'bg-[#163832] text-white border-[#163832]'
                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    Ver desde a (universo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMirrorSide('b')}
                    disabled={mode === 'equivalencia'}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      mirrorSide === 'b' && mode === 'dependencia'
                        ? 'bg-[#163832] text-white border-[#163832]'
                        : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                    }`}
                  >
                    Ver desde b (vacío)
                  </button>
                </div>
              </div>

              <svg
                viewBox="0 0 560 160"
                className="w-full max-w-lg mx-auto block"
                role="img"
                aria-label="Esquema simétrico de relación espejo frente a la asimetría del acto de ver"
              >
                <line
                  x1="280"
                  y1="16"
                  x2="280"
                  y2="144"
                  stroke={mode === 'equivalencia' ? '#D6D3D1' : '#8C6A1C'}
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                {/* Nodo a */}
                <circle
                  cx="155"
                  cy="76"
                  r="42"
                  fill={
                    mode === 'equivalencia' || mirrorSide === 'a' ? '#163832' : '#FFFFFF'
                  }
                  stroke="#163832"
                  strokeWidth="2"
                />
                <text
                  x="155"
                  y="73"
                  textAnchor="middle"
                  className="font-serif text-lg"
                  fill={mode === 'equivalencia' || mirrorSide === 'a' ? '#FBF9F5' : '#1C1917'}
                >
                  a
                </text>
                <text
                  x="155"
                  y="92"
                  textAnchor="middle"
                  fontSize="10"
                  fill={mode === 'equivalencia' || mirrorSide === 'a' ? '#D6CEBE' : '#78716C'}
                >
                  universo
                </text>
                <text x="155" y="142" textAnchor="middle" fontSize="11" fill="#44403C">
                  {mode === 'equivalencia'
                    ? 'Indistinguible: {a} ≅ {b}'
                    : mirrorSide === 'a'
                      ? 'Sección activa: toma {a}'
                      : 'Excluido del acto'}
                </text>

                {/* Nodo b */}
                <circle
                  cx="405"
                  cy="76"
                  r="42"
                  fill={
                    mode === 'equivalencia' || mirrorSide === 'b' ? '#163832' : '#FFFFFF'
                  }
                  stroke="#163832"
                  strokeWidth="2"
                />
                <text
                  x="405"
                  y="73"
                  textAnchor="middle"
                  className="font-serif text-lg"
                  fill={mode === 'equivalencia' || mirrorSide === 'b' ? '#FBF9F5' : '#1C1917'}
                >
                  b
                </text>
                <text
                  x="405"
                  y="92"
                  textAnchor="middle"
                  fontSize="10"
                  fill={mode === 'equivalencia' || mirrorSide === 'b' ? '#D6CEBE' : '#78716C'}
                >
                  vacío
                </text>
                <text x="405" y="142" textAnchor="middle" fontSize="11" fill="#44403C">
                  {mode === 'equivalencia'
                    ? 'Distinción inoperante (C15)'
                    : mirrorSide === 'b'
                      ? 'Sección activa: toma {b}'
                      : 'Excluido del acto'}
                </text>
              </svg>

              <p className="text-xs leading-relaxed text-stone-700">
                {mode === 'dependencia'
                  ? mirrorSide === 'a'
                    ? 'Modo dependencia · Sección desde a: el universo deja de ver al vacío para poder verse como universo (R3). La distinción sigue trazable.'
                    : 'Modo dependencia · Sección desde b: el vacío deja de ver al universo para poder verse como vacío (R3). En los 13 pares de centro, el espejo devuelve el mismo nombre con fase invertida.'
                  : 'Modo equivalencia (C15): la proyección deviene isomorfismo. Los actos desde a y desde b dejan de poder distinguirse como actos: la distinción real/virtual o prisión/libertad se vuelve inoperante (R4–R5).'}
              </p>
            </div>
          </div>

          {/* Preguntas fundantes (§4) */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163832]">
                Veredicto sobre las preguntas fundantes (§4)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Correctas como punto fijo estructural; prohibidas como flecha literal directa.
              </p>
            </div>

            <div className="space-y-4">
              {FOUNDATIONAL_QUESTIONS.map((q) => (
                <div key={q.id} className="bg-[#F3EFE6] border border-stone-200 rounded-md p-4 space-y-2">
                  <p className="font-serif italic text-sm text-stone-900">{q.formulation}</p>
                  <p className="text-xs font-semibold text-[#163832]">{q.verdictTitle}</p>
                  <p className="text-xs leading-relaxed text-stone-700">{q.verdictDetail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* §8 / D13 — Colmena anidada y equivalencia hexágono–celda (p. 12) */}
        <div className="bg-white border border-stone-200 rounded-md p-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col items-center">
            <svg
              viewBox="0 0 240 200"
              className="w-56 h-48"
              role="img"
              aria-label="Esquema de hexágonos anidados: hexágono, colmena teórica y hexágono"
            >
              <polygon
                points="120,12 204,56 204,144 120,188 36,144 36,56"
                fill="none"
                stroke="#163832"
                strokeWidth="2.5"
              />
              <polygon
                points="120,38 178,69 178,131 120,162 62,131 62,69"
                fill="none"
                stroke="#8C6A1C"
                strokeWidth="2"
              />
              <polygon
                points="120,66 150,82 150,118 120,134 90,118 90,82"
                fill="#F3EFE6"
                stroke="#292524"
                strokeWidth="1.75"
              />
              <text x="120" y="104" textAnchor="middle" fontSize="11" className="font-mono" fill="#163832">
                Hex(Tᵢ)
              </text>
            </svg>
            <p className="text-xs text-stone-700 font-medium mt-1">
              Hexágono → colmena teórica → hexágono
            </p>
            <p className="text-[11px] text-stone-500">
              Anidamiento = re-indexación, no jerarquía (p. 12)
            </p>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 8 · D13 y R6–R7 · Sin exterior al panal
            </p>
            <h3 className="font-serif text-xl font-semibold text-[#163832]">
              Equivalencia hexágono–celda: Hex(Tᵢ) := Tᵢ vista desde dentro
            </h3>
            <p className="text-sm leading-relaxed text-stone-700">
              El esquema no representa tres niveles de realidad ni una jerarquía de meta-sistemas
              (prohibida por C17). Representa una sola operación leída tres veces: contener. Todo
              enunciado cosmológico sobre hexágonos tiene traducción formal inmediata a las ocho
              celdas del torsor, y «salir» de un hexágono es re-indexarlo por un elemento de (Z₂)³.
            </p>
          </div>
        </div>

        {/* Síntesis de una sola operación en cuatro registros (§10) */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 space-y-1.5">
            <h3 className="font-serif text-lg font-medium">
              Síntesis (§10 TCAAU / §10 TCD): una sola operación leída en cuatro registros
            </h3>
            <p className="text-xs text-stone-300">{DOCUMENT_META.synthesisQuote}</p>
            <p className="text-xs text-[#E5D7B8]">{DOCUMENT_META.tcdSynthesisQuote}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F3EFE6] text-xs font-semibold text-stone-700">
                  <th className="py-3 px-6">Registro</th>
                  <th className="py-3 px-6">La distinción</th>
                  <th className="py-3 px-6">Su límite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {FOUR_REGISTERS_SYNTHESIS.map((row) => (
                  <tr key={row.register}>
                    <td className="py-3.5 px-6 font-semibold text-[#163832] whitespace-nowrap">
                      {row.register}
                    </td>
                    <td className="py-3.5 px-6 font-mono text-xs text-stone-800 whitespace-nowrap">
                      {row.distinction}
                    </td>
                    <td className="py-3.5 px-6 text-stone-700 leading-relaxed">{row.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
