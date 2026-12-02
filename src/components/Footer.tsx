import { Download } from 'lucide-react';
import { DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

export function Footer() {
  return (
    <footer className="bg-[#163832] text-[#FBF9F5] border-t border-stone-800">
      <div className="max-w-[1200px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-6 space-y-3">
          <p className="font-serif text-xl font-semibold">IOM Studio — TCAAU</p>
          <p className="text-sm text-stone-300 leading-relaxed max-w-md">
            Construcción formal de la unidad informativa y Teoría Completa de la Creación Autónoma
            Absoluta del Universo, por {DOCUMENT_META.author}.
          </p>
          <p className="font-mono text-xs text-stone-400">
            Referencia canónica: {DOCUMENT_META.referenceUrl}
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
                Dos líneas TCD (<StyleGlyph estilo="continuo" />/<StyleGlyph estilo="superpuesto" />),
                Fig. 3 y G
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
                Investigaciones, P1–P7 y glosario
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-xs font-semibold tracking-wide text-stone-300">
            Especificación del sitio
          </h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            {DOCUMENT_META.specVersion}. Artefactos integrados: núcleo legible por máquina,
            evaluador creation_rules, MANIFEST.sha256, invariancia bajo G y protocolo κ de Fleiss.
          </p>
          <p className="pt-1">
            <a
              href={DOCUMENT_META.pdfUrl}
              download={DOCUMENT_META.pdfDownloadName}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FBF9F5] underline underline-offset-4 hover:text-stone-200 transition-colors"
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              Descargar PDF canónico ({DOCUMENT_META.pdfPages} pp. · {DOCUMENT_META.pdfSizeBytes})
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
