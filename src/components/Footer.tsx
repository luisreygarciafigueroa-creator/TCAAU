import { Download } from 'lucide-react';
import { COMPANION_DOCUMENTS, DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

export function Footer() {
  return (
    <footer className="bg-[#163832] text-[#FBF9F5] border-t border-stone-800">
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <p className="font-serif text-xl font-semibold">IOM Studio — TCAAU</p>
          <p className="text-sm text-stone-300 leading-relaxed max-w-md">
            Construcción formal de la unidad informativa y Teoría Completa de la Creación Autónoma
            Absoluta del Universo, por {DOCUMENT_META.author}.
          </p>
          <p className="font-mono text-xs text-stone-400">
            Referencia canónica: {DOCUMENT_META.referenceUrl} · DOI:{' '}
            <a
              href={DOCUMENT_META.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-stone-200"
            >
              {DOCUMENT_META.doiLabel}
            </a>
          </p>
        </div>

        <div className="md:col-span-3 space-y-2">
          <h3 className="text-xs font-semibold tracking-wide text-stone-300">
            Secciones del corpus
          </h3>
          <ul className="space-y-1.5 text-sm text-stone-200">
            <li>
              <a href="#canon" className="hover:underline">
                Canon A1–R8 y D10–D13
              </a>
            </li>
            <li>
              <a href="#teseracto" className="hover:underline inline-flex items-center gap-1 flex-wrap">
                Dos caras (25 dic. · 32), dos líneas (<StyleGlyph estilo="continuo" />/
                <StyleGlyph estilo="superpuesto" />) y G
              </a>
            </li>
            <li>
              <a href="#superposicion" className="hover:underline">
                Superposición 2×2 (R8)
              </a>
            </li>
            <li>
              <a href="#nucleo" className="hover:underline">
                Núcleo verificable y SHA-256
              </a>
            </li>
            <li>
              <a href="#investigacion" className="hover:underline">
                Investigaciones y glosario
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-xs font-semibold tracking-wide text-stone-300">
            Especificación, PDFs y fuente
          </h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            {DOCUMENT_META.specVersion}. Artefactos integrados: Edición Dos Caras 25 dic. (Lado A
            + Lado B, 32 conf., 16/16 × 2, sin rótulo central), suite Python derivada de 345 lín.
            (T4-a..T4-f, 416+496), edición previa 18 dic. (Fig. 2 «inexistencia», 41 pp.), versión
            previa 16 dic., Análisis Ontológico (6 pp.), Nota de errata (15 dic. 2026), Fig. 3
            arch. (14 dic.), núcleo FormalRules, catálogo T01–T13 y C-1.
          </p>
          <ul className="space-y-1.5 pt-1">
            {COMPANION_DOCUMENTS.slice(0, 6).map((doc) => (
              <li key={doc.id}>
                <a
                  href={doc.url}
                  download={doc.downloadName}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF9F5] underline underline-offset-4 hover:text-stone-200 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  {doc.shortTitle} ({doc.unitLabel ?? `${doc.pages} pp.`} · {doc.sizeLabel})
                </a>
              </li>
            ))}
            <li>
              <a
                href="#descargas"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5D7B8] underline underline-offset-4 hover:text-white transition-colors"
              >
                Biblioteca completa ({COMPANION_DOCUMENTS.length} archivos descargables) →
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
