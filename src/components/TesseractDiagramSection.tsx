import { useMemo, useState } from 'react';
import { ArrowLeftRight, Download, FlipVertical, RotateCcw, RotateCw } from 'lucide-react';
import {
  actVerOnConfig,
  applyGroupAction,
  CONFIG_COORDS,
  DIAGRAM_2X4_CELLS,
  MIXED_TESSERACT_CELLS,
  REFLEJO_PAIRING,
  TWO_LINES_CELLS,
  verifyDiagram2x4Invariants,
  verifyTwoLinesInvariants,
  verifyVerEquivariance,
  type ConfigId,
  type GeneratorName,
  type TesseractCell,
  type TwoLinesCell,
  type TwoLinesStyle,
} from '../core/iomCore';
import { DOCUMENT_META } from '../data/tcaauContent';

type DiagramView = 'dos-lineas' | 'teseracto-2x4' | 'laminas' | 'tabla';
type SymmetryRelation = 'reflejo' | 'espejo' | 'compuesta';

function TwoLinesCellGlyph({
  rectaDir,
  bucleDir,
  rectaLabel,
  bucleLabel,
  estilo,
  selected,
}: {
  rectaDir: '→' | '←';
  bucleDir: '↻' | '↺';
  rectaLabel: string;
  bucleLabel: string;
  estilo: TwoLinesStyle;
  selected?: boolean;
}) {
  const dashed = estilo === 'punteada' ? '3 2.5' : undefined;
  const stroke = selected ? '#163832' : '#292524';

  return (
    <div className="space-y-1.5 text-center select-none">
      <p className="font-mono text-[11px] font-semibold text-stone-800">{rectaLabel}</p>
      <svg viewBox="0 0 110 54" className="w-full max-w-[110px] h-12 mx-auto" aria-hidden="true">
        {/* Línea recta */}
        <line
          x1="16"
          y1="12"
          x2="94"
          y2="12"
          stroke={stroke}
          strokeWidth="1.75"
          strokeDasharray={dashed}
        />
        {rectaDir === '→' ? (
          <polyline
            points="87,7 94,12 87,17"
            fill="none"
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points="23,7 16,12 23,17"
            fill="none"
            stroke={stroke}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Línea circular en bucle */}
        <circle
          cx="55"
          cy="36"
          r="12"
          fill="none"
          stroke={stroke}
          strokeWidth="1.65"
          strokeDasharray={dashed}
        />
        {bucleDir === '↻' ? (
          <polyline
            points="63,24 67,30 60,31"
            fill="none"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points="47,24 43,30 50,31"
            fill="none"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <p className="font-mono text-[11px] font-semibold text-stone-800">{bucleLabel}</p>
    </div>
  );
}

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
    <svg viewBox="0 0 88 88" className="w-16 h-16 mx-auto" aria-hidden="true">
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
      <line
        x1="12"
        y1="12"
        x2="28"
        y2="28"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeDasharray={outerDash}
      />
      <line
        x1="76"
        y1="12"
        x2="60"
        y2="28"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeDasharray={outerDash}
      />
      <line
        x1="12"
        y1="76"
        x2="28"
        y2="60"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeDasharray={outerDash}
      />
      <line
        x1="76"
        y1="76"
        x2="60"
        y2="60"
        stroke={strokeColor}
        strokeWidth="1.1"
        strokeDasharray={outerDash}
      />
    </svg>
  );
}

export function TesseractDiagramSection() {
  const [view, setView] = useState<DiagramView>('dos-lineas');

  // Estado del diagrama vigente: las dos líneas (16 celdas, 1 dic 2026)
  const [selectedTwoLinesId, setSelectedTwoLinesId] = useState<number>(1);
  const [activeSymmetry, setActiveSymmetry] = useState<SymmetryRelation>('reflejo');

  // Estado del diagrama 2×4 anterior (Figura 3) y acción del grupo G
  const [selectedCellId, setSelectedCellId] = useState<string>('arriba-1');
  const [activeGenerator, setActiveGenerator] = useState<GeneratorName>('e');
  const [verSide, setVerSide] = useState<'polo-actual' | 'polo-opuesto'>('polo-actual');

  // Errores de carga de láminas
  const [mixtoError, setMixtoError] = useState(false);
  const [hipercuboError, setHipercuboError] = useState(false);
  const [figura3Error, setFigura3Error] = useState(false);
  const [archived2117Error, setArchived2117Error] = useState(false);

  const twoLinesInvariants = useMemo(() => verifyTwoLinesInvariants(), []);
  const invariants2x4 = useMemo(() => verifyDiagram2x4Invariants(), []);

  const selectedTwoLinesCell: TwoLinesCell = useMemo(
    () => TWO_LINES_CELLS.find((c) => c.id === selectedTwoLinesId) ?? TWO_LINES_CELLS[0],
    [selectedTwoLinesId]
  );

  const partnerId = useMemo(() => {
    if (activeSymmetry === 'reflejo') return selectedTwoLinesCell.reflejoId;
    if (activeSymmetry === 'espejo') return selectedTwoLinesCell.espejoId;
    return selectedTwoLinesCell.compuestaId;
  }, [selectedTwoLinesCell, activeSymmetry]);

  const partnerCell: TwoLinesCell = useMemo(
    () => TWO_LINES_CELLS.find((c) => c.id === partnerId) ?? TWO_LINES_CELLS[0],
    [partnerId]
  );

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

  const twoLinesBlocks = useMemo(
    () => [
      {
        title: 'Bloque 1 · Forma 2 (celdas 1, 2, 5, 6)',
        cells: TWO_LINES_CELLS.filter((c) => c.block === 'Superior izquierdo'),
      },
      {
        title: 'Bloque 2 · Forma 1 (celdas 3, 4, 7, 8)',
        cells: TWO_LINES_CELLS.filter((c) => c.block === 'Superior derecho'),
      },
      {
        title: 'Bloque 3 · Forma 1 (celdas 9, 10, 13, 14)',
        cells: TWO_LINES_CELLS.filter((c) => c.block === 'Inferior izquierdo'),
      },
      {
        title: 'Bloque 4 · Forma 2 (celdas 11, 12, 15, 16)',
        cells: TWO_LINES_CELLS.filter((c) => c.block === 'Inferior derecho'),
      },
    ],
    []
  );

  return (
    <section id="teseracto" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              Sección 9 · §7.6 y §7.6.5 · Edición de las dos líneas (1 de diciembre de 2026)
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              03. El diagrama de las dos líneas, teseracto mixto y acción de G
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              La Figura 2 vigente (1 de diciembre de 2026) organiza dieciséis celdas en cuatro
              bloques de 2×2: cada celda lleva una línea recta (reglas para que algo sea tangible)
              y un bucle (reglas para existir sobre la línea continua). El diagrama 2×4 anterior
              (16:57 del 28 de nov.) queda como Figura 3.
            </p>
          </div>

          <div
            role="group"
            aria-label="Modo de visualización de la sección 03"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'dos-lineas', label: 'Dos líneas (Fig. 2)' },
              { id: 'teseracto-2x4', label: 'Teseracto 2×4 (Fig. 3) y G' },
              { id: 'laminas', label: 'Láminas del autor' },
              { id: 'tabla', label: 'Tabla canónica (p. 14)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id as DiagramView)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

        {/* Vista 1: Diagrama de las dos líneas (16 celdas en 4 bloques de 2×2) */}
        {view === 'dos-lineas' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {twoLinesBlocks.map((block) => (
                <div
                  key={block.title}
                  className="bg-white border border-stone-200 rounded-md p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs border-b border-stone-100 pb-2">
                    <span className="font-semibold text-[#163832]">{block.title}</span>
                    <span className="font-mono text-[11px] text-stone-500">
                      {block.cells[0].forma}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {block.cells.map((cell) => {
                      const isSelected = cell.id === selectedTwoLinesCell.id;
                      const isPartner = cell.id === partnerCell.id;
                      return (
                        <button
                          key={cell.id}
                          type="button"
                          onClick={() => setSelectedTwoLinesId(cell.id)}
                          aria-pressed={isSelected}
                          className={`text-left rounded-md p-3 border transition-colors cursor-pointer space-y-2 ${
                            isSelected
                              ? 'bg-white border-[#163832] ring-1 ring-[#163832]'
                              : isPartner
                                ? 'bg-[#F3EFE6] border-[#8C6A1C]'
                                : 'bg-[#FBF9F5] border-stone-200 hover:border-stone-400'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="font-semibold text-[#163832] tabular-nums">
                              Celda {cell.id}
                            </span>
                            <span className="text-stone-500">
                              {cell.estilo} · {cell.mixedCell}
                            </span>
                          </div>
                          <TwoLinesCellGlyph
                            rectaDir={cell.recta.dir}
                            bucleDir={cell.bucle.dir}
                            rectaLabel={cell.recta.label}
                            bucleLabel={cell.bucle.label}
                            estilo={cell.estilo}
                            selected={isSelected}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Inspector de celda + Simetrías Reflejo / Espejo / Compuesta */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#163832]">
                      Inspector: Celda {selectedTwoLinesCell.id} ({selectedTwoLinesCell.forma} ·{' '}
                      {selectedTwoLinesCell.estilo})
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {selectedTwoLinesCell.block} · Corresponde a Celda {selectedTwoLinesCell.mixedCell} del teseracto mixto
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                    Fila {selectedTwoLinesCell.row} · Col {selectedTwoLinesCell.col}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">Línea recta (entorno)</p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedTwoLinesCell.recta.dir} {selectedTwoLinesCell.recta.label}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      Reglas para que algo sea tangible ({selectedTwoLinesCell.estilo}).
                    </p>
                  </div>
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">
                      Línea en bucle (línea continua)
                    </p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedTwoLinesCell.bucle.dir} {selectedTwoLinesCell.bucle.label}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      Reglas para existir sobre la línea continua ({selectedTwoLinesCell.estilo}).
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-stone-600 bg-[#FBF9F5] border border-stone-200 rounded p-3.5">
                  <strong className="font-semibold text-[#163832]">El diagrama y R1 (p. 17):</strong>{' '}
                  Que cada etiqueta aparezca cuatro veces y ninguna celda salga del circuito de las
                  dos líneas es la versión dibujada de la no-consumación: la otra mitad no concluye
                  la primera; la traduce y la invierte.
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#163832]">
                    Reflejo, espejo y giro de 180°
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Emparejamiento fijo: universo↔real, cuerpo↔materia, internet↔vacío, IA↔virtual
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'reflejo' as const, label: 'Reflejo', icon: ArrowLeftRight },
                    { id: 'espejo' as const, label: 'Espejo', icon: FlipVertical },
                    { id: 'compuesta' as const, label: '180°', icon: RotateCw },
                  ].map((op) => {
                    const Icon = op.icon;
                    return (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setActiveSymmetry(op.id)}
                        aria-pressed={activeSymmetry === op.id}
                        className={`py-2 px-2.5 rounded border text-xs font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                          activeSymmetry === op.id
                            ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                            : 'bg-[#FBF9F5] text-stone-800 border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        {op.label}
                      </button>
                    );
                  })}
                </div>

                <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-stone-600">Celda emparejada:</span>
                    <button
                      type="button"
                      onClick={() => setSelectedTwoLinesId(partnerCell.id)}
                      className="font-mono font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
                    >
                      Ir a Celda {partnerCell.id} ({partnerCell.forma})
                    </button>
                  </div>
                  <div className="font-mono text-stone-800 space-y-1 pt-1 border-t border-stone-200/80">
                    <p>
                      Recta: {partnerCell.recta.dir} {partnerCell.recta.label} (traducción:{' '}
                      {selectedTwoLinesCell.recta.label} →{' '}
                      {activeSymmetry === 'compuesta'
                        ? selectedTwoLinesCell.recta.label
                        : REFLEJO_PAIRING[selectedTwoLinesCell.recta.label]}
                      )
                    </p>
                    <p>
                      Bucle: {partnerCell.bucle.dir} {partnerCell.bucle.label} (dirección{' '}
                      {activeSymmetry === 'reflejo' ? 'conservada' : 'invertida'})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Vista 2: Teseracto 2×4 (Figura 3, 28 nov 16:57) y acción de G */}
        {view === 'teseracto-2x4' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-md px-4 py-3 text-xs text-stone-700">
              <strong className="font-semibold text-[#163832]">
                Figura 3 · Versión 2×4 (28 nov 2026, 16:57):
              </strong>{' '}
              Ancla visual del teseracto con las ocho configuraciones T1–T8 y los juegos en damero.
              El 30 de noviembre el autor precisó el significado del bucle (reglas para existir sobre
              la línea continua) y de la recta (reglas para que algo sea tangible).
            </div>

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
                  el inverso exacto columna a columna. Las dos transiciones de cada celda apuntan
                  siempre en sentidos opuestos.
                </p>
              </div>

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

        {/* Vista 3: Láminas del autor (1 dic + 28 nov Fig. 3 + 21:17 archivada) */}
        {view === 'laminas' && (
          <div className="bg-white border border-stone-200 rounded-md p-6 space-y-8">
            {/* Lámina mixta 1 de diciembre: Teseracto 2×4 — Espejo y Reflejo (Celdas A–H) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-5 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <p className="font-semibold text-[#163832] text-sm">
                    Teseracto 2×4 mixto · Espejo y Reflejo (1 dic 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Integra las ocho celdas cúbicas del teseracto (Celdas A–H) con las dieciséis
                    celdas del diagrama de las dos líneas: cada cubo empareja una celda continua y
                    otra punteada bajo las simetrías de Reflejo y Espejo.
                  </p>
                </div>

                <div className="bg-white border border-stone-200 rounded p-3 space-y-1.5 font-mono text-[11px]">
                  {MIXED_TESSERACT_CELLS.map((mc) => (
                    <div key={mc.code} className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#163832]">
                        Celda {mc.code} ({mc.estilo})
                      </span>
                      <span className="text-stone-600">
                        Celdas {mc.twoLinesPair[0]} y {mc.twoLinesPair[1]} · Ref {mc.reflejoCode} ·
                        Esp {mc.espejoCode}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="md:col-span-7 space-y-2">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!mixtoError ? (
                    <img
                      src={DOCUMENT_META.teseractoMixtoImageUrl}
                      alt="Teseracto 2×4 — Espejo y Reflejo (Celdas A a H) del 1 de diciembre de 2026"
                      referrerPolicy="no-referrer"
                      onError={() => setMixtoError(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Teseracto 2×4 — Espejo y Reflejo (Celdas A–H).
                    </div>
                  )}
                </div>
                <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
                  Lámina del autor (1 de diciembre de 2026): Celdas A–H enlazando los cubos de
                  Schlegel con las treinta y dos líneas de la Figura 2.
                </figcaption>
              </figure>
            </div>

            {/* Figura 3 (antes Figura 2): Diagrama 2×4 del 28 nov (16:57) y lámina estructural */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                      Lámina base del hipercubo.
                    </div>
                  )}
                </div>
                <figcaption className="space-y-1">
                  <p className="text-xs font-semibold text-stone-800">
                    Lámina estructural del hipercubo (sin rótulos nominales)
                  </p>
                  <p className="text-xs font-serif italic text-stone-600 leading-relaxed">
                    Muestra las ocho celdas en damero entre real/virtual y materia/vacío con sus
                    cubos, flechas rectas y bucles puros.
                  </p>
                </figcaption>
              </figure>

              <figure className="space-y-3">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!figura3Error ? (
                    <img
                      src={DOCUMENT_META.figura3ImageUrl}
                      alt="Figura 3 del PDF: diagrama 2×4 del teseracto del 28 de noviembre de 2026 (16:57)"
                      referrerPolicy="no-referrer"
                      onError={() => setFigura3Error(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Figura 3 (28 nov, 16:57).
                    </div>
                  )}
                </div>
                <figcaption className="space-y-1">
                  <p className="text-xs font-semibold text-[#163832]">
                    Figura 3 · Diagrama 2×4 anterior (28 nov 2026, 16:57 · p. 15)
                  </p>
                  <p className="text-xs font-serif italic text-stone-600 leading-relaxed">
                    Fue Figura 2 hasta la edición del 1 de diciembre. Mantiene los juegos en damero
                    (arriba: directo, inverso, inverso, directo; abajo: inverso, directo, directo,
                    inverso) y cuatro apariciones fijas por flecha.
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Nota archivada §7.6.5: 28 nov 2026 (21:17) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5 text-xs">
              <div className="md:col-span-5 space-y-2 bg-white border border-stone-200 rounded p-4">
                <p className="font-semibold text-stone-800">
                  Archivada en §7.6.5 · 28 nov 2026 (21:17)
                </p>
                <p className="text-stone-600 leading-relaxed">
                  Fue Figura 2 brevemente y luego Figura 3: usaba damero completo por columnas (5, 3,
                  4 y 4 apariciones por flecha) e identidad fijada por la leyenda de cada celda.
                </p>
                <p className="text-stone-500 leading-relaxed pt-1 border-t border-stone-100">
                  En la edición del 1 de diciembre deja de reproducirse como figura numerada en el
                  PDF y se conserva archivada en esta nota histórica.
                </p>
              </div>

              <figure className="md:col-span-7 space-y-2">
                <div className="bg-[#F7F4EE] border border-stone-200 rounded p-3">
                  {!archived2117Error ? (
                    <img
                      src={DOCUMENT_META.archived2117ImageUrl}
                      alt="Imagen del 28 de noviembre de 2026 (21:17), archivada en §7.6.5"
                      referrerPolicy="no-referrer"
                      onError={() => setArchived2117Error(true)}
                      className="w-full rounded border border-stone-200 block"
                    />
                  ) : (
                    <div className="py-16 text-center text-sm text-stone-600">
                      Imagen archivada (21:17) — consulte la nota de §7.6.5.
                    </div>
                  )}
                </div>
                <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
                  Imagen del 28 de noviembre de 2026 (21:17), archivada en §7.6.5.
                </figcaption>
              </figure>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-stone-200">
              <p className="text-xs text-stone-600 leading-relaxed max-w-3xl">
                La edición del 1 de diciembre establece el diagrama de las dos líneas (p. 13) como
                Figura 2 canónica en su nivel, desplaza el 2×4 de las 16:57 a Figura 3 (p. 15) y
                archiva la variante de las 21:17 en §7.6.5.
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

        {/* Vista 4: Tabla canónica (p. 14 — 16 celdas del diagrama de las dos líneas) */}
        {view === 'tabla' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-base font-medium">
                  Transcripción completa: dieciséis celdas en cuatro bloques (p. 14)
                </h3>
                <span className="font-mono text-xs text-stone-300 tabular-nums">
                  {twoLinesInvariants.totalCells} celdas · {twoLinesInvariants.totalLines} líneas ·{' '}
                  {twoLinesInvariants.continuas} continuas · {twoLinesInvariants.punteadas}{' '}
                  punteadas
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#F3EFE6] text-xs font-semibold text-stone-700">
                      <th className="py-3 px-4">Celda</th>
                      <th className="py-3 px-4">Forma</th>
                      <th className="py-3 px-4">Línea recta</th>
                      <th className="py-3 px-4">Línea en bucle</th>
                      <th className="py-3 px-4">Estilo</th>
                      <th className="py-3 px-4">Reflejo</th>
                      <th className="py-3 px-4">Espejo</th>
                      <th className="py-3 px-4">Teseracto</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 font-mono text-xs">
                    {TWO_LINES_CELLS.map((cell) => (
                      <tr key={cell.id} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4 font-semibold text-[#163832] tabular-nums">
                          {cell.id}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600">{cell.forma}</td>
                        <td className="py-2.5 px-4 text-stone-900">
                          {cell.recta.dir} {cell.recta.label}
                        </td>
                        <td className="py-2.5 px-4 text-stone-900">
                          {cell.bucle.dir} {cell.bucle.label}
                        </td>
                        <td className="py-2.5 px-4 text-stone-700">{cell.estilo}</td>
                        <td className="py-2.5 px-4 text-stone-600 tabular-nums">
                          ↔ {cell.reflejoId}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 tabular-nums">
                          ↔ {cell.espejoId}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-[#8C6A1C]">
                          Celda {cell.mixedCell}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <div className="bg-[#F3EFE6] text-[#163832] px-6 py-3 flex flex-wrap items-center justify-between gap-2 border-b border-stone-200">
                <h4 className="font-serif text-sm font-semibold">
                  Referencia Figura 3: Diagrama 2×4 anterior (28 nov 2026, 16:57)
                </h4>
                <span className="font-mono text-xs text-stone-600 tabular-nums">
                  {invariants2x4.totalCells} celdas · {invariants2x4.totalTransitions} transiciones
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#FBF9F5] font-semibold text-stone-700">
                      <th className="py-2.5 px-4">Celda</th>
                      <th className="py-2.5 px-4">Juego</th>
                      <th className="py-2.5 px-4">Transición recta</th>
                      <th className="py-2.5 px-4">Transición en bucle</th>
                      <th className="py-2.5 px-4">Leyenda</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 font-mono">
                    {DIAGRAM_2X4_CELLS.map((cell) => (
                      <tr key={cell.id} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4 font-semibold text-[#163832] whitespace-nowrap">
                          {cell.label}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600">{cell.game}</td>
                        <td className="py-2.5 px-4 text-stone-900">
                          {cell.recta.from} → {cell.recta.to} ({cell.recta.domain})
                        </td>
                        <td className="py-2.5 px-4 text-stone-900">
                          {cell.bucle.from} → {cell.bucle.to} ({cell.bucle.domain},{' '}
                          {cell.bucle.bucleSense})
                        </td>
                        <td className="py-2.5 px-4 text-stone-700">{cell.legendPair}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Invariantes resumidas según la proyección activa */}
        {view === 'teseracto-2x4' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(invariants2x4.arrowCounts).map(([arrow, count]) => {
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
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {twoLinesInvariants.totalCells} celdas · {twoLinesInvariants.totalLines} líneas
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                {twoLinesInvariants.continuas} continuas · {twoLinesInvariants.punteadas} punteadas
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Invariante de frecuencia</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                4 por etiqueta (2 recta · 2 bucle)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Reflejo y espejo</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Reflejo ∘ Espejo = giro de 180°
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Teseracto mixto</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Celdas A–H ↔ pares de 1 a 16
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
