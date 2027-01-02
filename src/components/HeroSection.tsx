import { ArrowRight, Download } from 'lucide-react';
import { VECTORIAL_CIRCUIT_20_STEPS } from '../core/iomCore';
import {
  COMPANION_DOCUMENTS,
  CONSTITUTION_CHAIN,
  DOCUMENT_META,
  FIVE_PERSPECTIVES,
  REGISTERS_TABLE,
} from '../data/tcaauContent';
import { StyleGlyph, TcdText } from './StyleGlyph';

export function HeroSection() {
  return (
    <section id="inicio" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Luis Rey García Figueroa · {DOCUMENT_META.specVersion}
            </p>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.12] font-semibold text-[#163832]">
              {DOCUMENT_META.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed text-stone-700 max-w-2xl">
              <TcdText text={DOCUMENT_META.subtitle} />
            </p>

            <blockquote className="bg-[#F3EFE6] border border-stone-200 rounded-md p-6 font-serif italic text-stone-800 text-base sm:text-lg leading-relaxed">
              «{DOCUMENT_META.epigraph}»
            </blockquote>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#teseracto"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap"
              >
                Explorar bloques (1 ene. noche · 64)
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#canon"
                className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-[#163832] bg-white border border-stone-300 rounded-md hover:bg-stone-50 transition-colors whitespace-nowrap"
              >
                Leer canon ampliado (R1–R8)
              </a>
              <a
                href={DOCUMENT_META.pdfUrl}
                download={DOCUMENT_META.pdfDownloadName}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] transition-colors whitespace-nowrap py-1.5"
              >
                <Download className="w-4 h-4 shrink-0" />
                Descargar PDF ({DOCUMENT_META.pdfPages} pp. · {DOCUMENT_META.pdfSizeLabel})
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 sm:p-7 space-y-6">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#163832]">
                Ficha canónica del corpus
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Un sistema sin exterior, leído en tres registros
              </p>
            </div>

            <dl className="divide-y divide-stone-200 text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500">Autor</dt>
                <dd className="font-medium text-stone-900 text-right">{DOCUMENT_META.author}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500">Marco</dt>
                <dd className="font-medium text-stone-900 text-right">
                  IOM / TCD — ontología operacional
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-stone-500">Sitio y DOI</dt>
                <dd className="font-mono text-xs text-[#163832] text-right">
                  <div>{DOCUMENT_META.referenceUrl}</div>
                  <a
                    href={DOCUMENT_META.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    DOI {DOCUMENT_META.doiLabel}
                  </a>
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-baseline gap-4">
                <dt className="text-stone-500 sm:whitespace-nowrap">Núcleo</dt>
                <dd className="font-mono text-xs text-stone-900 tabular-nums text-right sm:whitespace-nowrap">
                  78 nodos · 390 cand. · 39 pares
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-baseline gap-4">
                <dt className="text-stone-500 shrink-0">Modelo dos líneas</dt>
                <dd className="font-mono text-xs text-stone-900 tabular-nums text-right leading-snug">
                  16 celdas · 8 <StyleGlyph estilo="continuo" /> + 8{' '}
                  <StyleGlyph estilo="superpuesto" /> · polaridad fija
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-baseline gap-4">
                <dt className="text-stone-500 sm:whitespace-nowrap">Actualización</dt>
                <dd className="font-medium text-stone-900 text-right sm:whitespace-nowrap">
                  1 ene. 2027 noche (Bloques 8/16 · 64 · 437 lín.)
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-baseline gap-4">
                <dt className="text-stone-500 sm:whitespace-nowrap">Monografía PDF</dt>
                <dd className="font-mono text-xs text-[#163832] tabular-nums text-right sm:whitespace-nowrap">
                  <a
                    href={DOCUMENT_META.pdfUrl}
                    download={DOCUMENT_META.pdfDownloadName}
                    className="inline-flex items-center gap-1.5 font-medium underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    {DOCUMENT_META.pdfPages} pp. · {DOCUMENT_META.pdfSizeBytes}
                  </a>
                </dd>
              </div>
              <div className="py-2.5 flex justify-between items-start gap-4">
                <dt className="text-stone-500 sm:whitespace-nowrap">Anexos clave</dt>
                <dd className="font-mono text-[11px] text-[#163832] text-right space-y-1.5">
                  {COMPANION_DOCUMENTS.filter((d) =>
                    [
                      'bloques-2x2-01ene-noche',
                      'analisis-bloques-01ene-noche',
                      'suite-python-bloques-01ene-noche',
                      'homogenea-2x2-01ene',
                      'suite-python-homogenea-01ene',
                      'tetradica-sintesis-30dic',
                      'tetradica-analisis-pdf-30dic',
                      'tetradica-analisis-md-30dic',
                      'suite-python-tetradica-30dic',
                      'lamina-lado-a-25dic',
                      'lamina-lado-b-25dic',
                      'suite-python-dos-caras-25dic',
                      'suite-python-v1-1-0-18dic',
                      'analisis-ontologico-16dic',
                      'nota-errata-dictamen-15dic',
                      'tcd-latex-audit',
                    ].includes(d.id)
                  ).map((doc) => (
                    <div key={doc.id}>
                      <a
                        href={doc.url}
                        download={doc.downloadName}
                        className="inline-flex items-start justify-end gap-1.5 font-medium underline underline-offset-4 hover:text-[#1E4A42] leading-snug"
                      >
                        <Download className="w-3 h-3 shrink-0 mt-0.5" />
                        <span>
                          {doc.shortTitle} ({doc.unitLabel ?? `${doc.pages} pp.`})
                        </span>
                      </a>
                    </div>
                  ))}
                  <div>
                    <a
                      href="#descargas"
                      className="inline-flex items-center justify-end gap-1 text-[#8C6A1C] font-medium underline underline-offset-4 hover:text-[#163832]"
                    >
                      Ver los {COMPANION_DOCUMENTS.length} archivos y ediciones →
                    </a>
                  </div>
                </dd>
              </div>
            </dl>

            <p className="text-xs leading-relaxed text-stone-600 pt-1">
              <TcdText text={DOCUMENT_META.editionNote} />
            </p>
          </aside>
        </div>

        {/* Cadena de constitución y 5 perspectivas */}
        <div className="mt-14 pt-10 border-t border-stone-200 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-2">
              <h2 className="font-serif text-xl font-semibold text-[#163832]">
                01. La unidad informativa, TCD y su cadena de constitución
              </h2>
              <p className="text-sm leading-relaxed text-stone-600">
                La Teoría de la Clausura Distincional (TCD) toma como primitivo no la cosa sino la
                operación de distinguir: todo ente es una doble inscripción estabilizada (entorno,
                habitante) en modalidad continua (<StyleGlyph estilo="continuo" />) o superpuesta (
                <StyleGlyph estilo="superpuesto" />).
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F3EFE6] border border-stone-200 rounded-md p-5">
              <p className="text-xs font-medium text-[#8C6A1C] mb-3">
                Cadena de constitución (sin contenedor exterior)
              </p>
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-2.5 text-sm font-medium text-stone-900">
                {CONSTITUTION_CHAIN.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="bg-white border border-stone-200 px-3 py-1.5 rounded text-xs sm:text-sm">
                      {step}
                    </span>
                    {i < CONSTITUTION_CHAIN.length - 1 && (
                      <span aria-hidden="true" className="text-stone-400">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FIVE_PERSPECTIVES.map((p) => (
              <div key={p.name} className="bg-white border border-stone-200 rounded-md p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-stone-500 tabular-nums">
                  <span>
                    0{p.index} · {p.code}
                  </span>
                  <span className="text-[#8C6A1C]">{p.kind}</span>
                </div>
                <h3 className="font-serif text-base font-semibold text-[#163832] mt-1">
                  {p.name}
                </h3>
                <p className="text-xs leading-relaxed text-stone-600 mt-1.5">{p.role}</p>
              </div>
            ))}
          </div>

          <div className="bg-[#F3EFE6] border border-stone-200 rounded-md p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Circuito formal de 20 pasos de trayectoria (4 × 5 · Doc. de Posición §1.1)
              </h3>
              <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                2 perspectivas vectoriales × 2 fases
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {VECTORIAL_CIRCUIT_20_STEPS.map((tr) => (
                <div
                  key={tr.id}
                  className="bg-white border border-stone-200 rounded px-3.5 py-2.5 flex flex-col gap-1"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#163832]">
                      {tr.perspective} en {tr.phase}
                    </span>
                    <span className="font-mono text-[11px] text-stone-500">
                      ejes {tr.axes.join(', ')}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-stone-800">{tr.path}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tabla de los tres registros */}
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-medium">
                Arquitectura documental: canon TCAAU y ontología operacional TCD
              </h3>
              <span className="text-xs text-stone-300">Edición revisada · Diciembre de 2026</span>
            </div>
            <div className="divide-y divide-stone-200">
              {REGISTERS_TABLE.map((row) => (
                <div
                  key={row.id}
                  className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start"
                >
                  <div className="md:col-span-3 font-semibold text-sm text-[#163832]">
                    {row.title}
                  </div>
                  <div className="md:col-span-9 text-sm leading-relaxed text-stone-700">
                    <TcdText text={row.summary} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
