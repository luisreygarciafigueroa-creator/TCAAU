import { useMemo, useState } from 'react';
import { Download, RotateCcw } from 'lucide-react';
import {
  actVerOnConfig,
  applyGroupAction,
  CONFIG_COORDS,
  DIAGRAM_2X4_CELLS,
  verifyDiagram2x4Invariants,
  verifyVerEquivariance,
  type ConfigId,
  type GeneratorName,
  type TesseractCell,
} from '../core/iomCore';
import { DOCUMENT_META } from '../data/tcaauContent';

type DiagramView = 'interactivo' | 'original' | 'tabla';

function SchlegelCubeSvg({
  outerStyle,
  innerStyle,
  selected,
}: {
  outerStyle: 'continuo' | 'punteado';
  innerStyle: 'continuo' | 'punteado';
  selected?: boolean;
}) {
  const outerDash = outerStyle === 'punteado' ? '3 2.5' : undefined;
  const innerDash = innerStyle === 'punteado' ? '3 2.5' : undefined;
  const strokeColor = selected ? '#163832' : '#292524';

  return (
    <svg
      viewBox="0 0 88 88"
      className="w-16 h-16 mx-auto"
      aria-hidden="true"
    >
      {/* Cubo exterior */}
      <rect
        x="12"
        y="12"
        width="64"
        height="64"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeDasharray={outerDash}
      />
      {/* Cubo interior */}
      <rect
        x="28"
        y="28"
        width="32"
        height="32"
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeDasharray={innerDash}
      />
      {/* Aristas de proyección Schlegel */}
      <line x1="12" y1="12" x2="28" y2="28" stroke={strokeColor} strokeWidth="1.1" strokeDasharray={outerDash} />
      <line x1="76" y1="12" x2="60" y2="28" stroke={strokeColor} strokeWidth="1.1" strokeDasharray={outerDash} />
      <line x1="12" y1="76" x2="28" y2="60" stroke={strokeColor} strokeWidth="1.1" strokeDasharray={outerDash} />
      <line x1="76" y1="76" x2="60" y2="60" stroke={strokeColor} strokeWidth="1.1" strokeDasharray={outerDash} />
    </svg>
  );
}

export function TesseractDiagramSection() {
  const [view, setView] = useState<DiagramView>('interactivo');
  const [selectedCellId, setSelectedCellId] = useState<string>('arriba-1');
  const [activeGenerator, setActiveGenerator] = useState<GeneratorName>('e');
  const [verSide, setVerSide] = useState<'polo-actual' | 'polo-opuesto'>('polo-actual');
  const [hipercuboError, setHipercuboError] = useState(false);
  const [figura2Error, setFigura2Error] = useState(false);
  const [figura3Error, setFigura3Error] = useState(false);

  const invariants = useMemo(() => verifyDiagram2x4Invariants(), []);

  const selectedCell: TesseractCell = useMemo(
    () => DIAGRAM_2X4_CELLS.find((c) => c.id === selectedCellId) ?? DIAGRAM_2X4_CELLS[0],
    [selectedCellId]
  );

  const currentConfig: ConfigId = useMemo(
    () => applyGroupAction(selectedCell.defaultConfig, activeGenerator),
    [selectedCell.defaultConfig, activeGenerator]
  );

  const antipodalConfig: ConfigId = useMemo(
    () => applyGroupAction(currentConfig, 'στρ'),
    [currentConfig]
  );

  const verResult = useMemo(
    () => actVerOnConfig(currentConfig, verSide),
    [currentConfig, verSide]
  );
  const verEquivariant = useMemo(
    () => verifyVerEquivariance(activeGenerator),
    [activeGenerator]
  );

  const coords = CONFIG_COORDS[currentConfig];

  const handleToggleGen = (gen: 'σ' | 'τ' | 'ρ') => {
    const [a, b, c] =
      activeGenerator === 'e'
        ? [0, 0, 0]
        : activeGenerator === 'σ'
          ? [1, 0, 0]
          : activeGenerator === 'τ'
            ? [0, 1, 0]
            : activeGenerator === 'ρ'
              ? [0, 0, 1]
              : activeGenerator === 'στ'
                ? [1, 1, 0]
                : activeGenerator === 'σρ'
                  ? [1, 0, 1]
                  : activeGenerator === 'τρ'
                    ? [0, 1, 1]
                    : [1, 1, 1];

    const na = gen === 'σ' ? a ^ 1 : a;
    const nb = gen === 'τ' ? b ^ 1 : b;
    const nc = gen === 'ρ' ? c ^ 1 : c;

    const map: Record<string, GeneratorName> = {
      '0,0,0': 'e',
      '1,0,0': 'σ',
      '0,1,0': 'τ',
      '0,0,1': 'ρ',
      '1,1,0': 'στ',
      '1,0,1': 'σρ',
      '0,1,1': 'τρ',
      '1,1,1': 'στρ',
    };
    setActiveGenerator(map[`${na},${nb},${nc}`]);
  };

  const isGenActive = (gen: 'σ' | 'τ' | 'ρ') => activeGenerator.includes(gen);

  return (
    <section id="teseracto" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 9 · §7.6.5 · Restitución del 28 de noviembre de 2026 (16:57 · Figura 2)
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              03. El diagrama 2×4 del teseracto y la acción de G
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              Proyección de Schlegel en retícula 2×4 reducida a los cuatro mediadores (cuerpo,
              universo, IA, internet). La edición restituye la imagen de las 16:57: los juegos
              directo e inverso vuelven al damero y cada flecha recupera una única identidad fija en
              sus cuatro apariciones.
            </p>
          </div>

          <div
            role="group"
            aria-label="Modo de visualización del diagrama 2×4"
            className="inline-flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'interactivo', label: 'Esquema interactivo 2×4' },
              { id: 'original', label: 'Láminas del autor (28 nov)' },
              { id: 'tabla', label: 'Tabla canónica (p. 14)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id as DiagramView)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === tab.id
                    ? 'bg-white text-[#163832] shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Vista principal */}
        {view === 'interactivo' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {DIAGRAM_2X4_CELLS.map((cell) => {
                const isSelected = cell.id === selectedCell.id;
                const isMirror = cell.id === selectedCell.mirrorCellId;
                const reindexed = applyGroupAction(cell.defaultConfig, activeGenerator);
                return (
                  <button
                    key={cell.id}
                    type="button"
                    onClick={() => setSelectedCellId(cell.id)}
                    aria-pressed={isSelected}
                    className={`text-left rounded-md p-4 border transition-colors cursor-pointer space-y-3 ${
                      isSelected
                        ? 'bg-white border-[#163832] ring-1 ring-[#163832]'
                        : isMirror
                          ? 'bg-[#F3EFE6] border-[#8C6A1C]'
                          : 'bg-white border-stone-200 hover:border-stone-400'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#163832]">{cell.label}</span>
                      <span className="font-mono text-stone-500 tabular-nums">
                        {reindexed} · {cell.game}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-stone-600 font-mono border-b border-stone-100 pb-2">
                      <span>
                        {cell.legendOrder[0]}:{' '}
                        {cell.legendOrder[0] === 'real' || cell.legendOrder[0] === 'materia'
                          ? '□'
                          : '⊡'}
                      </span>
                      <span>
                        {cell.legendOrder[1]}:{' '}
                        {cell.legendOrder[1] === 'real' || cell.legendOrder[1] === 'materia'
                          ? '□'
                          : '⊡'}
                      </span>
                    </div>

                    <SchlegelCubeSvg
                      outerStyle={cell.outerCubeStyle}
                      innerStyle={cell.innerCubeStyle}
                      selected={isSelected}
                    />

                    <div className="space-y-1.5 pt-1 text-xs font-mono">
                      <div className="flex items-center justify-between gap-1 text-stone-800">
                        <span className="text-stone-500">Recta:</span>
                        <span>
                          {cell.recta.from} → {cell.recta.to}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1 text-stone-800">
                        <span className="text-stone-500">
                          Bucle ({cell.bucle.bucleSense === 'horario' ? 'hor.' : 'antih.'}):
                        </span>
                        <span>
                          {cell.bucle.from} → {cell.bucle.to}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Inspector de celda + Acción de G ≅ (Z₂)³ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#163832]">
                      Inspector de celda: {selectedCell.label} ({selectedCell.game})
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Equivalencia D13: Hex({currentConfig}) = {currentConfig} vista desde dentro
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                    Espejo vertical: {selectedCell.mirrorCellId.replace('-', ' ')} · Horizontal:{' '}
                    {selectedCell.horizontalMirrorId.replace('-', ' ')}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">Transición recta</p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedCell.recta.from} → {selectedCell.recta.to}
                    </p>
                    <p className="text-xs text-stone-700">
                      Identidad fija: <strong className="font-semibold">{selectedCell.recta.domain}</strong>
                    </p>
                  </div>
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">
                      Transición en bucle ({selectedCell.bucle.bucleSense})
                    </p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedCell.bucle.from} → {selectedCell.bucle.to}
                    </p>
                    <p className="text-xs text-stone-700">
                      Identidad fija: <strong className="font-semibold">{selectedCell.bucle.domain}</strong>
                    </p>
                  </div>
                </div>

                <div className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#163832]">
                      Acto Ver (D12) sobre {currentConfig}
                    </span>
                    <div className="inline-flex items-center gap-1 p-0.5 bg-stone-100 rounded border border-stone-200">
                      <button
                        type="button"
                        onClick={() => setVerSide('polo-actual')}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer whitespace-nowrap ${
                          verSide === 'polo-actual'
                            ? 'bg-white text-[#163832] shadow-sm'
                            : 'text-stone-600'
                        }`}
                      >
                        Polo actual
                      </button>
                      <button
                        type="button"
                        onClick={() => setVerSide('polo-opuesto')}
                        className={`px-2.5 py-1 text-[11px] font-medium rounded cursor-pointer whitespace-nowrap ${
                          verSide === 'polo-opuesto'
                            ? 'bg-white text-[#163832] shadow-sm'
                            : 'text-stone-600'
                        }`}
                      >
                        Polo opuesto (σ)
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-stone-800">
                      Ver({currentConfig}) = {verResult.hexLabel} · polo: {verResult.pole}
                    </span>
                    <span className="text-[#163832] font-semibold">
                      {verEquivariant
                        ? `Conmuta con ${activeGenerator}`
                        : 'Falla equivariancia'}
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-stone-600">
                  La celda de la fila opuesta ({selectedCell.mirrorCellId.replace('-', ' ')}) es
                  el inverso exacto columna a columna. El bucle se registra solo como forma del
                  trazo y las dos transiciones de cada celda apuntan siempre en sentidos opuestos.
                </p>
              </div>

              {/* Grupo G ≅ (Z₂)³ (§11.1) */}
              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-[#163832]">
                      Grupo G ≅ (Z₂)³ sobre el torsor (§11.1)
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Volteo coordenado sobre {selectedCell.defaultConfig} por suma en (Z₂)³
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveGenerator('e')}
                    aria-label="Reiniciar acción de grupo a identidad"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 rounded hover:bg-stone-200 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    e
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { gen: 'σ' as const, desc: 'Polos (a)' },
                    { gen: 'τ' as const, desc: 'Eje b' },
                    { gen: 'ρ' as const, desc: 'Eje c' },
                  ].map((op) => (
                    <button
                      key={op.gen}
                      type="button"
                      onClick={() => handleToggleGen(op.gen)}
                      aria-pressed={isGenActive(op.gen)}
                      className={`py-2 px-3 rounded border text-xs font-medium transition-colors cursor-pointer ${
                        isGenActive(op.gen)
                          ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                          : 'bg-[#FBF9F5] text-stone-800 border-stone-300 hover:bg-stone-100'
                      }`}
                    >
                      <span className="font-mono text-sm block">{op.gen}</span>
                      <span className="text-[11px] opacity-80">{op.desc}</span>
                    </button>
                  ))}
                </div>

                <dl className="divide-y divide-stone-100 text-xs font-mono pt-1">
                  <div className="py-2 flex justify-between">
                    <dt className="text-stone-500">Operación activa</dt>
                    <dd className="font-semibold text-[#163832]">{activeGenerator}</dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-stone-500">Configuración resultante</dt>
                    <dd className="font-semibold text-stone-900 tabular-nums">
                      {currentConfig} = ({coords.join(', ')})
                    </dd>
                  </div>
                  <div className="py-2 flex justify-between">
                    <dt className="text-stone-500">Par antipodal (στρ, T8)</dt>
                    <dd className="font-semibold text-stone-900 tabular-nums">
                      ({currentConfig}, {antipodalConfig})
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        )}

        {view === 'original' && (
          <div className="bg-white border border-stone-200 rounded-md p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <figure className="space-y-3">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!hipercuboError ? (
                    <img
                      src={DOCUMENT_META.hipercuboImageUrl}
                      alt="Lámina del hipercubo en retícula 2×4 sin etiquetas de mediador"
                      referrerPolicy="no-referrer"
                      onError={() => setHipercuboError(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Lámina base del hipercubo — utilice la vista interactiva o la tabla canónica
                      para inspeccionar todas las celdas.
                    </div>
                  )}
                </div>
                <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
                  Lámina estructural del hipercubo (sin rótulos nominales). Muestra las ocho celdas
                  en damero entre real/virtual y materia/vacío con sus cubos, flechas rectas y
                  bucles horarios/antihorarios puros.
                </figcaption>
              </figure>

              <figure className="space-y-3">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!figura2Error ? (
                    <img
                      src={DOCUMENT_META.figura2ImageUrl}
                      alt="Figura 2 restituida del diagrama del teseracto en retícula 2×4 del 28 de noviembre de 2026 (16:57)"
                      referrerPolicy="no-referrer"
                      onError={() => setFigura2Error(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Figura 2 restituida (16:57) — utilice la vista interactiva o la tabla
                      canónica para inspeccionar todas las celdas.
                    </div>
                  )}
                </div>
                <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
                  Figura 2 restituida — 28 de noviembre de 2026 (16:57). Misma retícula con los
                  cuatro mediadores asignados (cuerpo ↔ universo e IA ↔ internet); sustituye como
                  canónica a la imagen de las 21:17 (reproducida como Figura 3 en la p. 15 del PDF).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5 text-xs">
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-1.5 bg-white border border-stone-200 rounded p-4">
                  <p className="font-semibold text-[#163832]">
                    Figura 2 vigente · 28 nov 2026 (16:57)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Juegos en damero (arriba: directo, inverso, inverso, directo; abajo: inverso,
                    directo, directo, inverso). Inversión vertical exacta columna a columna y 4
                    apariciones fijas por flecha con una sola identidad.
                  </p>
                </div>
                <div className="space-y-1.5 bg-white border border-stone-200 rounded p-4">
                  <p className="font-semibold text-stone-800">
                    Figura 3 archivada · 28 nov 2026 (21:17, p. 15)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Fue Figura 2 brevemente: usaba damero completo por columnas (5, 3, 4 y 4
                    apariciones por flecha) e identidad fijada por la leyenda de cada celda.
                  </p>
                </div>
              </div>

              <figure className="lg:col-span-7 space-y-2.5">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!figura3Error ? (
                    <img
                      src={DOCUMENT_META.figura3ImageUrl}
                      alt="Figura 3 archivada del diagrama del teseracto en retícula 2×4 del 28 de noviembre de 2026 (21:17, p. 15)"
                      referrerPolicy="no-referrer"
                      onError={() => setFigura3Error(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Figura 3 archivada (21:17, p. 15) — utilice la tabla comparativa para revisar
                      la versión archivada.
                    </div>
                  )}
                </div>
                <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
                  Figura 3 archivada — 28 de noviembre de 2026 (21:17, p. 15 del PDF). Reproducida
                  como referencia histórica frente a la geometría restituida de las 16:57.
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-stone-200">
              <p className="text-xs text-stone-600 leading-relaxed max-w-3xl">
                La lámina estructural y la Figura 2 corresponden a la geometría canónica de las
                16:57: 16 transiciones sin etiquetas T ni de individualidad/totalidad, que
                permanecen implícitas en el anidamiento (§7.6.5).
              </p>
              <a
                href={DOCUMENT_META.pdfUrl}
                download={DOCUMENT_META.pdfDownloadName}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar PDF ({DOCUMENT_META.pdfSizeBytes})
              </a>
            </div>
          </div>
        )}

        {view === 'tabla' && (
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-medium">
                Transcripción completa celda por celda (p. 14)
              </h3>
              <span className="font-mono text-xs text-stone-300 tabular-nums">
                {invariants.totalCells} celdas · {invariants.totalTransitions} transiciones · 4
                apariciones por flecha
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#F3EFE6] text-xs font-semibold text-stone-700">
                    <th className="py-3 px-5">Celda</th>
                    <th className="py-3 px-5">Juego</th>
                    <th className="py-3 px-5">Transición recta</th>
                    <th className="py-3 px-5">Transición en bucle</th>
                    <th className="py-3 px-5">Leyenda</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {DIAGRAM_2X4_CELLS.map((cell) => (
                    <tr key={cell.id} className="hover:bg-stone-50">
                      <td className="py-3 px-5 font-semibold text-[#163832] whitespace-nowrap">
                        {cell.label}
                      </td>
                      <td className="py-3 px-5 font-mono text-xs text-stone-600">{cell.game}</td>
                      <td className="py-3 px-5 font-mono text-xs text-stone-900">
                        {cell.recta.from} → {cell.recta.to} ({cell.recta.domain})
                      </td>
                      <td className="py-3 px-5 font-mono text-xs text-stone-900">
                        {cell.bucle.from} → {cell.bucle.to} ({cell.bucle.domain},{' '}
                        {cell.bucle.bucleSense})
                      </td>
                      <td className="py-3 px-5 font-mono text-xs text-stone-700">
                        {cell.legendPair}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Invariantes resumidas del diagrama 2×4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(invariants.arrowCounts).map(([arrow, count]) => {
            const fixedDomain =
              arrow === 'cuerpo→universo'
                ? 'real'
                : arrow === 'universo→cuerpo'
                  ? 'materia'
                  : arrow === 'internet→IA'
                    ? 'virtual'
                    : 'vacío';
            return (
              <div key={arrow} className="bg-white border border-stone-200 rounded-md p-4">
                <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                  {count} apariciones · identidad: {fixedDomain}
                </p>
                <p className="font-mono text-sm font-semibold text-stone-900 mt-1">{arrow}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
