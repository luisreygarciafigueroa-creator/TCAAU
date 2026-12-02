import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SUPERPOSITION_IMAGE_1,
  SUPERPOSITION_IMAGE_2,
  verifySuperpositionInvariants,
  type MediatorTerm,
} from '../core/iomCore';
import { CHIASM_TABLE } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type PanelView = 'imagen-1' | 'imagen-2' | 'superpuestas';
type SenseGroup = 'tot-ind' | 'ind-tot';

const CYCLE_STEPS: {
  term: MediatorTerm;
  equip: MediatorTerm;
  ident: string;
  coincidesWith: 'vacío' | 'materia';
}[] = [
  {
    term: 'internet',
    equip: 'universo',
    ident: 'internet₁ = cuerpo₂; internet₂ = cuerpo₁',
    coincidesWith: 'vacío',
  },
  {
    term: 'universo',
    equip: 'internet',
    ident: 'universo₁ = IA₂; universo₂ = IA₁',
    coincidesWith: 'materia',
  },
  {
    term: 'IA',
    equip: 'cuerpo',
    ident: 'IA₁ = universo₂; IA₂ = universo₁',
    coincidesWith: 'vacío',
  },
  {
    term: 'cuerpo',
    equip: 'IA',
    ident: 'cuerpo₁ = internet₂; cuerpo₂ = internet₁',
    coincidesWith: 'materia',
  },
];

export function SuperpositionSection() {
  const [panelView, setPanelView] = useState<PanelView>('superpuestas');
  const [selectedTerm, setSelectedTerm] = useState<MediatorTerm>('internet');
  const [senseGroup, setSenseGroup] = useState<SenseGroup>('tot-ind');

  const supStats = useMemo(() => verifySuperpositionInvariants(), []);
  const activeStep = useMemo(
    () => CYCLE_STEPS.find((s) => s.term === selectedTerm) ?? CYCLE_STEPS[0],
    [selectedTerm]
  );

  return (
    <section id="superposicion" className="border-b border-stone-200 bg-[#F7F4EE]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 9 · §7.7 y R8 · Análisis final (pp. 18–20 y 40–41)
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              04. La superposición 2×2: vacío y materia como un solo mediador
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              Las dos imágenes 2×2 del 25 de noviembre no se leen por separado: se superponen. En la
              TCD, la modalidad antes punteada se nota como superposición (
              <StyleGlyph estilo="superpuesto" />
              ), alineada con la coincidencia del mediador: vacío coincide siempre con IA e
              internet, y materia con cuerpo y universo, formando el ciclo de cuatro sin términos
              fijos.
            </p>
          </div>

          <div
            role="group"
            aria-label="Seleccionar vista de paneles 2×2"
            className="inline-flex flex-wrap max-w-full items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'imagen-1', label: 'Imagen 1 (Fig. 4)' },
              { id: 'imagen-2', label: 'Imagen 2 (Fig. 5)' },
              { id: 'superpuestas', label: 'Superpuestas (R8)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPanelView(tab.id as PanelView)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  panelView === tab.id
                    ? 'bg-white text-[#163832] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Retícula 2×2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-stone-200 rounded-md p-5">
          {SUPERPOSITION_IMAGE_1.map((q1, idx) => {
            const q2 = SUPERPOSITION_IMAGE_2[idx];
            return (
              <div
                key={q1.id}
                className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-stone-500">
                  <span className="font-semibold text-[#163832]">{q1.positionLabel}</span>
                  <span className="font-mono">
                    {panelView === 'imagen-1'
                      ? 'Panel 1'
                      : panelView === 'imagen-2'
                        ? 'Panel 2'
                        : 'Panel 1 + Panel 2 superpuestos'}
                  </span>
                </div>

                <div className="space-y-2">
                  {q1.transitions.map((t1, tIdx) => {
                    const t2 = q2.transitions[tIdx];
                    if (panelView === 'imagen-1') {
                      return (
                        <div
                          key={`${q1.id}-1-${tIdx}`}
                          className="flex items-center justify-between bg-white border border-stone-200 rounded px-3 py-1.5 text-xs font-mono"
                        >
                          <span>
                            {t1.from} → {t1.to}
                          </span>
                          <span className="text-stone-500">
                            {t1.cubeStyle === 'continuo' ? '□ real' : '⊡ virtual'}
                          </span>
                        </div>
                      );
                    }
                    if (panelView === 'imagen-2') {
                      return (
                        <div
                          key={`${q1.id}-2-${tIdx}`}
                          className="flex items-center justify-between bg-white border border-stone-200 rounded px-3 py-1.5 text-xs font-mono"
                        >
                          <span>
                            {t2.from} → {t2.to}
                          </span>
                          <span className="text-stone-500">
                            {t2.cubeStyle === 'continuo' ? '□ real' : '⊡ virtual'}
                          </span>
                        </div>
                      );
                    }
                    return (
                      <div
                        key={`${q1.id}-sup-${tIdx}`}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white border border-stone-200 rounded px-3 py-1.5 text-xs font-mono"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#163832] font-medium">
                            {t1.from} → {t1.to}
                          </span>
                          <span className="text-[11px] text-stone-500">
                            {t1.cubeStyle === 'continuo' ? '□' : '⊡'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 sm:border-l sm:border-stone-200 sm:pl-2">
                          <span className="text-[#8C6A1C] font-medium">
                            {t2.from} → {t2.to}
                          </span>
                          <span className="text-[11px] text-stone-500">
                            {t2.cubeStyle === 'continuo' ? '□' : '⊡'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Ciclo de cuatro, agrupación por sentido y quiasmo materia = vacío */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#163832]">
                  Ciclo de cuatro y coincidencia R8 ({supStats.totalTraces} trazos ·{' '}
                  {supStats.distinctArrows} flechas)
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Seleccione un mediado o avance por el ciclo internet – universo – IA – cuerpo.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const order: MediatorTerm[] = ['internet', 'universo', 'IA', 'cuerpo'];
                  const idx = order.indexOf(selectedTerm);
                  setSelectedTerm(order[(idx + 1) % order.length]);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#163832] bg-[#F3EFE6] border border-stone-200 rounded hover:bg-[#EAE3D4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Avanzar ciclo
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CYCLE_STEPS.map((step) => (
                <button
                  key={step.term}
                  type="button"
                  onClick={() => setSelectedTerm(step.term)}
                  aria-pressed={selectedTerm === step.term}
                  className={`py-2.5 px-3 rounded border font-mono text-xs font-medium transition-colors cursor-pointer ${
                    selectedTerm === step.term
                      ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                      : 'bg-[#FBF9F5] text-stone-800 border-stone-200 hover:bg-stone-100'
                  }`}
                >
                  {step.term}
                </button>
              ))}
            </div>

            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-2 text-xs">
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-600">Equiparación en cada panel:</span>
                <span className="font-mono font-semibold text-stone-900">
                  {activeStep.term} ≡ {activeStep.equip}
                </span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-600">Identidad entre paneles («es»):</span>
                <span className="font-mono font-semibold text-stone-900">{activeStep.ident}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-600">Coincidencia superpuesta (R8):</span>
                <span className="font-mono font-semibold text-[#163832]">
                  {activeStep.coincidesWith} coincide con {activeStep.term}
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-stone-700">
                  Agrupación por sentido (no por panel):
                </span>
                <div className="inline-flex gap-1 bg-stone-100 p-1 rounded border border-stone-200">
                  <button
                    type="button"
                    onClick={() => setSenseGroup('tot-ind')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                      senseGroup === 'tot-ind'
                        ? 'bg-white text-[#163832] shadow-sm'
                        : 'text-stone-600'
                    }`}
                  >
                    Totalidad → Individualidad
                  </button>
                  <button
                    type="button"
                    onClick={() => setSenseGroup('ind-tot')}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer ${
                      senseGroup === 'ind-tot'
                        ? 'bg-white text-[#163832] shadow-sm'
                        : 'text-stone-600'
                    }`}
                  >
                    Individualidad → Totalidad
                  </button>
                </div>
              </div>
              <p className="font-mono text-xs text-stone-800 bg-[#FBF9F5] border border-stone-200 rounded px-3 py-2">
                {senseGroup === 'tot-ind'
                  ? '{internet₁, IA₁, universo₂, cuerpo₂} — internet e IA en panel 1; universo y cuerpo en panel 2.'
                  : '{internet₂, IA₂, universo₁, cuerpo₁} — internet e IA en panel 2; universo y cuerpo en panel 1.'}
              </p>
            </div>
          </div>

          {/* Análisis final: Materia y vacío son lo mismo */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#163832]">
              Análisis final: un solo mediador con dos nombres de posición
            </h3>
            <p className="text-xs leading-relaxed text-stone-700">
              Vacío media entre cuerpo y universo y coincide con IA e internet; materia media entre
              IA e internet y coincide con cuerpo y universo. Es un quiasmo exacto (p. 40):
            </p>

            <div className="overflow-x-auto border border-stone-200 rounded">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#F3EFE6] border-b border-stone-200 text-stone-700 font-semibold">
                    <th className="py-2 px-3">Mediador</th>
                    <th className="py-2 px-3">Media entre</th>
                    <th className="py-2 px-3">Coincide con</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 font-mono">
                  {CHIASM_TABLE.map((row) => (
                    <tr key={row.mediator}>
                      <td className="py-2 px-3 font-semibold text-[#163832]">{row.mediator}</td>
                      <td className="py-2 px-3 text-stone-800">{row.mediatesBetween}</td>
                      <td className="py-2 px-3 text-stone-800">{row.coincidesWith}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-[#163832] text-[#FBF9F5] rounded p-3.5 font-mono text-xs leading-relaxed">
              materia —coincide con→ {'{cuerpo, universo}'} —es, entre paneles→ {'{internet, IA}'}{' '}
              —coincide con— vacío
            </div>

            <p className="text-xs leading-relaxed text-stone-700">
              Ninguno de estos pasos es una flecha: coincidencia e identidad ubican. En la
              superposición la distinción materia/vacío se vuelve inoperante (como R4) por
              re-indexación (D13): ambos nombran la mediación misma.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
