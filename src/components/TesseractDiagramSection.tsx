import { useMemo, useState } from 'react';
import { ArrowLeftRight, Download, FlipVertical, Layers, MoveHorizontal, RotateCcw } from 'lucide-react';
import {
  actVerOnConfig,
  applyGroupAction,
  CONFIG_COORDS,
  DIAGRAM_2X4_CELLS,
  MIXED_TESSERACT_CELLS,
  TWO_LINES_CELLS,
  TETRADIC_DIAGRAMS_DEC30,
  verifyCanonicalBlocksJan01NightInvariants,
  verifyCanonicalCardsDec12V11Invariants,
  verifyCanonicalCrossDec13V11Invariants,
  verifyCanonicalCrossDec14V11Invariants,
  verifyCanonicalCrossDec16V11Invariants,
  verifyCanonicalCrossDec18V11Invariants,
  verifyCanonicalDualFacesDec25Invariants,
  verifyCanonicalHomogeneousJan01Invariants,
  verifyCanonicalTetradicDec30Invariants,
  verifyDiagram2x4Invariants,
  verifyHorizontalCardsDec10Invariants,
  verifyTwoLinesInvariants,
  verifyVerEquivariance,
  type ConfigId,
  type GeneratorName,
  type MinimalPairId,
  type TesseractCell,
  type TwoLinesCell,
  type TwoLinesStyle,
} from '../core/iomCore';
import {
  CONJUGATIONS_ALPHA_BETA,
  DOCUMENT_META,
  TCD_RECTIFICATIONS,
  TCD_TRACEABILITY_TABLE,
  TWO_LINES_VERSION_NOTE,
} from '../data/tcaauContent';
import { Canonical16CardsDec12View } from './Canonical16CardsDec12View';
import { CanonicalBlocksJan01NightView } from './CanonicalBlocksJan01NightView';
import { CanonicalCrossDec13View } from './CanonicalCrossDec13View';
import { CanonicalCrossDec14View } from './CanonicalCrossDec14View';
import { CanonicalCrossDec16View } from './CanonicalCrossDec16View';
import { CanonicalCrossDec18View } from './CanonicalCrossDec18View';
import { CanonicalDualFacesDec25View } from './CanonicalDualFacesDec25View';
import { CanonicalHomogeneousJan01View } from './CanonicalHomogeneousJan01View';
import { CanonicalTetradicDec30View } from './CanonicalTetradicDec30View';
import { DualCubeMatrixView } from './DualCubeMatrixView';
import { HorizontalCardsDec10View } from './HorizontalCardsDec10View';
import { StyleGlyph, TcdText } from './StyleGlyph';
import { TriadicCardsDec7View } from './TriadicCardsDec7View';

type DiagramView =
  | 'bloques-01ene-noche'
  | 'homogenea-01ene'
  | 'tetradica-30dic'
  | 'dos-caras-25dic'
  | 'cruz-18dic'
  | 'cruz-16dic'
  | 'cruz-14dic'
  | 'cruz-13dic'
  | 'canon-16-12dic'
  | 'horizontal-10dic'
  | 'tarjetas-3x3'
  | 'matriz-dual'
  | 'dos-lineas'
  | 'teseracto-2x4'
  | 'laminas'
  | 'tabla';
type TwoLinesOp = 'd' | 's' | 'espejo' | 'reflejo';

const PAIR_LABEL: Record<MinimalPairId, string> = {
  'universo-cuerpo': '(universo, cuerpo) · portador cosmológico',
  'internet-IA': '(internet, IA) · portador tecnológico',
  'vacio-virtual': '(vacío, virtual) · dominio fijo ⿻',
  'materia-real': '(materia, real) · dominio fijo ⧠',
};

function TwoLinesCellEntry({
  cell,
  selected,
}: {
  cell: TwoLinesCell;
  selected: boolean;
}) {
  const stroke = selected ? '#163832' : '#292524';
  const overlayStroke = selected ? '#8C6A1C' : '#78716C';
  const isSuperposed = cell.estilo === 'superpuesto';

  const rectaFragment = (
    <div className="flex items-center gap-1.5 min-w-0">
      <svg viewBox="0 0 38 18" className="w-8 h-4 shrink-0" aria-hidden="true">
        {isSuperposed && (
          <line
            x1="4"
            y1="12"
            x2="34"
            y2="12"
            stroke={overlayStroke}
            strokeWidth="1.2"
          />
        )}
        <line
          x1="4"
          y1={isSuperposed ? '7.5' : '9'}
          x2="34"
          y2={isSuperposed ? '7.5' : '9'}
          stroke={stroke}
          strokeWidth="1.6"
        />
        {cell.recta.dir === '→' ? (
          <polyline
            points={isSuperposed ? '29,3.5 34,7.5 29,11.5' : '29,5 34,9 29,13'}
            fill="none"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points={isSuperposed ? '9,3.5 4,7.5 9,11.5' : '9,5 4,9 9,13'}
            fill="none"
            stroke={stroke}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span className="font-mono text-[11px] font-semibold text-stone-900 truncate">
        {cell.recta.label}
      </span>
    </div>
  );

  const bucleFragment = (
    <div className="flex items-center gap-1.5 min-w-0">
      <svg viewBox="0 0 22 22" className="w-5 h-5 shrink-0" aria-hidden="true">
        {isSuperposed && (
          <circle
            cx="12.2"
            cy="12.2"
            r="6.2"
            fill="none"
            stroke={overlayStroke}
            strokeWidth="1.15"
          />
        )}
        <circle
          cx={isSuperposed ? '9.8' : '11'}
          cy={isSuperposed ? '9.8' : '11'}
          r="6.2"
          fill="none"
          stroke={stroke}
          strokeWidth="1.5"
        />
        {cell.bucle.dir === '↻' ? (
          <polyline
            points={isSuperposed ? '13.5,4.2 16.4,7.8 12.2,8.5' : '14.5,5.2 17.4,8.8 13.2,9.5'}
            fill="none"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points={isSuperposed ? '6.1,4.2 3.2,7.8 7.4,8.5' : '7.5,5.2 4.6,8.8 8.8,9.5'}
            fill="none"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
      <span className="font-mono text-[11px] font-semibold text-stone-900 truncate">
        {cell.bucle.label}
      </span>
    </div>
  );

  return (
    <div className="flex items-center justify-between gap-2 pt-0.5">
      {cell.spatialOrder === 'recta-bucle' ? (
        <>
          {rectaFragment}
          {bucleFragment}
        </>
      ) : (
        <>
          {bucleFragment}
          {rectaFragment}
        </>
      )}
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
  const [view, setView] = useState<DiagramView>('bloques-01ene-noche');

  // Estado del modelo finito revisado TCD §3 (16 celdas en 4 bloques)
  const [selectedTwoLinesId, setSelectedTwoLinesId] = useState<number>(1);
  const [activeOp, setActiveOp] = useState<TwoLinesOp>('d');

  // Estado del diagrama 2×4 anterior (Figura 3) y acción del grupo G
  const [selectedCellId, setSelectedCellId] = useState<string>('arriba-1');
  const [activeGenerator, setActiveGenerator] = useState<GeneratorName>('e');
  const [verSide, setVerSide] = useState<'polo-actual' | 'polo-opuesto'>('polo-actual');

  // Errores de carga de láminas
  const [blocksJan01NightImgError, setBlocksJan01NightImgError] = useState(false);
  const [homogeneousJan01ImgError, setHomogeneousJan01ImgError] = useState(false);
  const [ladoAError, setLadoAError] = useState(false);
  const [ladoBError, setLadoBError] = useState(false);
  const [mainCrossDec18Error, setMainCrossDec18Error] = useState(false);
  const [mainCrossDec16Error, setMainCrossDec16Error] = useState(false);
  const [mainCrossDec14Error, setMainCrossDec14Error] = useState(false);
  const [mainCrossDec13Error, setMainCrossDec13Error] = useState(false);
  const [morningCrossDec13Error, setMorningCrossDec13Error] = useState(false);
  const [canon16Dec12Error, setCanon16Dec12Error] = useState(false);
  const [horizontalDec10Error, setHorizontalDec10Error] = useState(false);
  const [dualCubeError, setDualCubeError] = useState(false);
  const [mixtoError, setMixtoError] = useState(false);
  const [hipercuboError, setHipercuboError] = useState(false);
  const [figura3Error, setFigura3Error] = useState(false);
  const [archived2117Error, setArchived2117Error] = useState(false);

  const [tetradicImgErrors, setTetradicImgErrors] = useState<Record<string, boolean>>({});

  const blocksJan01NightInvariants = useMemo(() => verifyCanonicalBlocksJan01NightInvariants(), []);
  const homogeneousJan01Invariants = useMemo(() => verifyCanonicalHomogeneousJan01Invariants(), []);
  const tetradicDec30Invariants = useMemo(() => verifyCanonicalTetradicDec30Invariants(), []);
  const dualFacesDec25Invariants = useMemo(() => verifyCanonicalDualFacesDec25Invariants(), []);
  const crossDec18Invariants = useMemo(() => verifyCanonicalCrossDec18V11Invariants(), []);
  const crossDec16Invariants = useMemo(() => verifyCanonicalCrossDec16V11Invariants(), []);
  const crossDec14Invariants = useMemo(() => verifyCanonicalCrossDec14V11Invariants(), []);
  const crossDec13Invariants = useMemo(() => verifyCanonicalCrossDec13V11Invariants(), []);
  const canon16Dec12Invariants = useMemo(() => verifyCanonicalCardsDec12V11Invariants(), []);
  const horizontalDec10Invariants = useMemo(() => verifyHorizontalCardsDec10Invariants(), []);
  const twoLinesInvariants = useMemo(() => verifyTwoLinesInvariants(), []);
  const invariants2x4 = useMemo(() => verifyDiagram2x4Invariants(), []);

  const selectedTwoLinesCell: TwoLinesCell = useMemo(
    () => TWO_LINES_CELLS.find((c) => c.id === selectedTwoLinesId) ?? TWO_LINES_CELLS[0],
    [selectedTwoLinesId]
  );

  const partnerId = useMemo(() => {
    if (activeOp === 'd') return selectedTwoLinesCell.dTargetId;
    if (activeOp === 's') return selectedTwoLinesCell.sTargetId;
    if (activeOp === 'espejo') return selectedTwoLinesCell.espejoId;
    return selectedTwoLinesCell.reflejoId;
  }, [selectedTwoLinesCell, activeOp]);

  const partnerCell: TwoLinesCell | null = useMemo(
    () => (partnerId ? TWO_LINES_CELLS.find((c) => c.id === partnerId) ?? null : null),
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

  const block1 = useMemo(() => TWO_LINES_CELLS.filter((c) => c.blockId === 1), []);
  const block2 = useMemo(() => TWO_LINES_CELLS.filter((c) => c.blockId === 2), []);
  const block3 = useMemo(() => TWO_LINES_CELLS.filter((c) => c.blockId === 3), []);
  const block4 = useMemo(() => TWO_LINES_CELLS.filter((c) => c.blockId === 4), []);

  const renderBlockCard = (
    title: string,
    subtitle: string,
    cells: TwoLinesCell[]
  ) => (
    <div className="bg-white border border-stone-200 rounded-md p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-b border-stone-100 pb-2">
        <span className="font-semibold text-[#163832]">{title}</span>
        <span className="font-mono text-[11px] text-stone-500">{subtitle}</span>
      </div>
      <div className="space-y-2">
        {cells.map((cell, idx) => {
          const isSelected = cell.id === selectedTwoLinesCell.id;
          const isPartner = partnerCell !== null && cell.id === partnerCell.id;
          return (
            <div key={cell.id} className={idx === 2 ? 'pt-2 border-t border-dashed border-stone-200' : ''}>
              <button
                type="button"
                onClick={() => setSelectedTwoLinesId(cell.id)}
                aria-pressed={isSelected}
                aria-label={`Celda ${cell.id}: ${cell.recta.dir} ${cell.recta.label}, ${cell.bucle.dir} ${cell.bucle.label}, estilo ${cell.estilo}`}
                className={`w-full text-left rounded-md px-3 py-2.5 border transition-colors cursor-pointer space-y-1 ${
                  isSelected
                    ? 'bg-white border-[#163832] ring-1 ring-[#163832]'
                    : isPartner
                      ? 'bg-[#F3EFE6] border-[#8C6A1C]'
                      : 'bg-[#FBF9F5] border-stone-200 hover:border-stone-400'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="font-semibold text-[#163832] tabular-nums">
                    Celda {cell.id} · {cell.pairRole === 'portador' ? 'portador' : 'dominio fijo'}
                  </span>
                  <span className="text-stone-600 inline-flex items-center gap-1">
                    <StyleGlyph estilo={cell.estilo} /> {cell.estilo}
                  </span>
                </div>
                <TwoLinesCellEntry cell={cell} selected={isSelected} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section id="teseracto" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
              TCD §3 y §7.6 · Polaridad fija de la inscripción y modalidad superpuesta (
              <StyleGlyph estilo="continuo" /> / <StyleGlyph estilo="superpuesto" />)
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#163832]">
              03. El diagrama de las dos líneas revisado y modelo finito TCD
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-stone-700">
              La doble inscripción adquiere polaridad fija: el registro de entorno habita en la línea
              recta (universo, internet, vacío, materia) y el de habitante en el bucle (cuerpo, IA,
              virtual, real). La modalidad antes punteada se nota como superposición (
              <StyleGlyph estilo="superpuesto" />).
            </p>
          </div>

          <div
            role="group"
            aria-label="Modo de visualización de la sección 03"
            className="inline-flex flex-wrap max-w-full items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start lg:self-auto"
          >
            {[
              { id: 'bloques-01ene-noche', label: 'Bloques 2×2 · 1 ene noche (principal · 64)' },
              { id: 'homogenea-01ene', label: '2×2 Homogénea 1 ene (previa · 64)' },
              { id: 'tetradica-30dic', label: 'Tetrádica 30 dic (previa · 64)' },
              { id: 'dos-caras-25dic', label: 'Dos caras 25 dic (previa · 32)' },
              { id: 'cruz-18dic', label: 'Composición 18 dic (previa · v1.1.0)' },
              { id: 'cruz-16dic', label: 'Composición 16 dic (previa)' },
              { id: 'cruz-14dic', label: 'Composición 14 dic (Fig. 3 arch.)' },
              { id: 'cruz-13dic', label: 'Composición 13 dic (arch.)' },
              { id: 'canon-16-12dic', label: '16 tarjetas 12 dic (arch.)' },
              { id: 'horizontal-10dic', label: 'Horizontal 10 dic (arch.)' },
              { id: 'tarjetas-3x3', label: '8 tarjetas 3×3 (7 dic)' },
              { id: 'matriz-dual', label: 'Matriz dual 16×2 (5 dic)' },
              { id: 'dos-lineas', label: 'Dos líneas (TCD §3)' },
              { id: 'teseracto-2x4', label: 'Teseracto 2×4 (Fig. 3) y G' },
              { id: 'laminas', label: 'Láminas del autor' },
              { id: 'tabla', label: 'Tabla y trazabilidad' },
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

        {/* Vista principal vigente: Edición en Bloques (Bloque-Diagonal) 2×2 (1 ene 2027, noche · 8/16 · 64 tarjetas) */}
        {view === 'bloques-01ene-noche' && <CanonicalBlocksJan01NightView />}

        {/* Vista previa: Edición Cuádruple Homogénea 2×2 (1 ene 2027 AM · 4×16 = 64 tarjetas) */}
        {view === 'homogenea-01ene' && <CanonicalHomogeneousJan01View />}

        {/* Vista previa: Edición Tetrádica Matricial (30 dic 2026 · 4×16 = 64 tarjetas) */}
        {view === 'tetradica-30dic' && <CanonicalTetradicDec30View />}

        {/* Vista previa: Edición Dos Caras Lado A / Lado B (25 dic 2026 · 32 configuraciones) */}
        {view === 'dos-caras-25dic' && <CanonicalDualFacesDec25View />}

        {/* Vista previa: Composición Principal Centro «inexistencia» IOM/TCD v1.1.0 (18 dic 2026) */}
        {view === 'cruz-18dic' && <CanonicalCrossDec18View />}

        {/* Vista previa: Composición Principal Autoemparejamiento IOM/TCD v1.1.0 (16 dic 2026) */}
        {view === 'cruz-16dic' && <CanonicalCrossDec16View />}

        {/* Vista previa archivada (Figura 3, p. 15 en ed. 16 dic.): Composición Autoemparejamiento (14 dic 2026) */}
        {view === 'cruz-14dic' && <CanonicalCrossDec14View />}

        {/* Vista previa archivada §7.6.5: Composición Principal de la Tarde (13 dic 2026) */}
        {view === 'cruz-13dic' && <CanonicalCrossDec13View />}

        {/* Vista previa: 16 Tarjetas Canónicas IOM/TCD v1.1.0 (11–12 dic 2026) */}
        {view === 'canon-16-12dic' && <Canonical16CardsDec12View />}

        {/* Vista anterior: Diagrama Canónico Horizontal (10 dic 2026) */}
        {view === 'horizontal-10dic' && <HorizontalCardsDec10View />}

        {/* Vista histórica: 8 tarjetas triádicas 3×3 (7 dic 2026) */}
        {view === 'tarjetas-3x3' && <TriadicCardsDec7View />}

        {/* Vista 0: Lámina dual de teseractos y matriz 16×2 (5 dic 2026) */}
        {view === 'matriz-dual' && <DualCubeMatrixView />}

        {/* Vista 1: Diagrama de las dos líneas revisado (polaridad fija, ⧠ y ⿻) */}
        {view === 'dos-lineas' && (
          <div className="space-y-6">
            {/* Mitad superior: Bloque 1 --- reflejo --- Bloque 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
              <div className="lg:col-span-5">
                {renderBlockCard('Bloque 1 · Portadores', 'Celdas 1–4 · (recta, bucle)', block1)}
              </div>
              <div className="lg:col-span-1 flex items-center justify-center py-1">
                <span className="font-mono text-[11px] font-medium text-[#8C6A1C] tracking-wide whitespace-nowrap">
                  — reflejo —
                </span>
              </div>
              <div className="lg:col-span-5">
                {renderBlockCard(
                  'Bloque 2 · Dominios fijos',
                  'Celdas 5–8 · (bucle, recta)',
                  block2
                )}
              </div>
            </div>

            {/* Separador Espejo */}
            <div className="flex items-center gap-4">
              <div className="h-px bg-stone-300 flex-1" />
              <span className="font-mono text-xs font-semibold text-[#163832] tracking-wide text-center">
                — espejo (bloque 1 ↔ 4 intercambio · bloque 2 ↔ 3 identidad) —
              </span>
              <div className="h-px bg-stone-300 flex-1" />
            </div>

            {/* Mitad inferior: Bloque 3 --- reflejo --- Bloque 4 */}
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-stretch">
              <div className="lg:col-span-5">
                {renderBlockCard(
                  'Bloque 3 · Dominios fijos',
                  'Celdas 9–12 · copia de B2 (recta, bucle)',
                  block3
                )}
              </div>
              <div className="lg:col-span-1 flex items-center justify-center py-1">
                <span className="font-mono text-[11px] font-medium text-[#8C6A1C] tracking-wide whitespace-nowrap">
                  — reflejo —
                </span>
              </div>
              <div className="lg:col-span-5">
                {renderBlockCard(
                  'Bloque 4 · Portadores',
                  'Celdas 13–16 · (bucle, recta)',
                  block4
                )}
              </div>
            </div>

            {/* Inspector de celda + Operaciones parciales d, s, espejo y reflejo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-[#163832]">
                      Inspector: Celda {selectedTwoLinesCell.id} (
                      <StyleGlyph estilo={selectedTwoLinesCell.estilo} />{' '}
                      {selectedTwoLinesCell.estilo})
                    </h3>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {selectedTwoLinesCell.blockName} ·{' '}
                      <TcdText text={PAIR_LABEL[selectedTwoLinesCell.pairId]} />
                    </p>
                  </div>
                  <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                    {selectedTwoLinesCell.pairRole === 'portador'
                      ? 'Torsor portador ⟨d, s⟩ ≅ (Z₂)²'
                      : 'Dominio fijo · solo par d (Z₂)'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">
                      Línea recta · Registro de entorno
                    </p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedTwoLinesCell.recta.dir}{' '}
                      <StyleGlyph estilo={selectedTwoLinesCell.estilo} />{' '}
                      {selectedTwoLinesCell.recta.label}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      Regla de manifestación (cómo se da a otra posición). Polaridad fija en recta.
                    </p>
                  </div>
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-1">
                    <p className="text-xs font-medium text-stone-500">
                      Línea en bucle · Registro de habitante
                    </p>
                    <p className="font-mono text-sm font-semibold text-stone-900">
                      {selectedTwoLinesCell.bucle.dir}{' '}
                      <StyleGlyph estilo={selectedTwoLinesCell.estilo} />{' '}
                      {selectedTwoLinesCell.bucle.label}
                    </p>
                    <p className="text-xs text-stone-700 leading-relaxed">
                      Regla de persistencia (cómo se mantiene a través del cambio). Polaridad fija en
                      bucle.
                    </p>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-stone-600 bg-[#FBF9F5] border border-stone-200 rounded p-3.5">
                  <strong className="font-semibold text-[#163832]">
                    Dos órbitas portadoras y dominios fijos (TCD §5.3 · R-1, R-2, R-7):
                  </strong>{' '}
                  ⟨d, s⟩ ≅ (Z₂)² forma dos órbitas disjuntas de tamaño 4 —U ={' '}
                  {'{'}{twoLinesInvariants.carrierOrbits[0].join(', ')}{'}'} e I ={' '}
                  {'{'}{twoLinesInvariants.carrierOrbits[1].join(', ')}{'}'}— sin origen privilegiado;
                  los dominios (materia, real) en <StyleGlyph estilo="continuo" /> y (vacío, virtual)
                  en <StyleGlyph estilo="superpuesto" /> admiten únicamente d (s no está definida).
                </p>
              </div>

              <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#163832]">
                    Operaciones d, s y simetrías (§5.3)
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    d es global y local a cada bloque; s = (1 14)(4 15)(2 13)(3 16) intercambia
                    bloques 1 ↔ 4.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { id: 'd' as const, label: 'd (dir.)', icon: MoveHorizontal },
                    { id: 's' as const, label: 's (estilo)', icon: Layers },
                    { id: 'espejo' as const, label: 'Espejo', icon: FlipVertical },
                    { id: 'reflejo' as const, label: 'Reflejo', icon: ArrowLeftRight },
                  ].map((op) => {
                    const Icon = op.icon;
                    return (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setActiveOp(op.id)}
                        aria-pressed={activeOp === op.id}
                        className={`py-2 px-2 rounded border text-xs font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-1 ${
                          activeOp === op.id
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
                  {partnerCell ? (
                    <>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-stone-600">Celda imagen:</span>
                        <button
                          type="button"
                          onClick={() => setSelectedTwoLinesId(partnerCell.id)}
                          className="font-mono font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
                        >
                          Ir a Celda {partnerCell.id} (Bloque {partnerCell.blockId})
                        </button>
                      </div>
                      <div className="font-mono text-stone-800 space-y-1 pt-1 border-t border-stone-200/80">
                        <p>
                          ({partnerCell.recta.dir} {partnerCell.recta.label}, {partnerCell.bucle.dir}{' '}
                          {partnerCell.bucle.label}) · <StyleGlyph estilo={partnerCell.estilo} />{' '}
                          {partnerCell.estilo}
                        </p>
                        <p className="text-stone-600">
                          {activeOp === 'd' ? (
                            'Invierte dirección conservando pareja y estilo.'
                          ) : activeOp === 's' ? (
                            <>
                              Voltea estilo (<StyleGlyph estilo="continuo" /> ↔{' '}
                              <StyleGlyph estilo="superpuesto" />) conservando pareja portadora y
                              dirección.
                            </>
                          ) : activeOp === 'espejo' ? (
                            selectedTwoLinesCell.blockId === 1 ||
                            selectedTwoLinesCell.blockId === 4 ? (
                              'Bloque 1 ↔ 4: intercambia bloques portadores invirtiendo estilo (s), conservando pareja y dirección.'
                            ) : (
                              'Bloque 2 ↔ 3: identidad exacta celda a celda del dominio.'
                            )
                          ) : (
                            'Invierte la disposición espacial (recta, bucle) ↔ (bucle, recta) con conjugación α o β.'
                          )}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-1.5 text-stone-700">
                      <p className="font-semibold text-[#8C6A1C]">
                        s no está definida sobre esta celda (dominio fijo)
                      </p>
                      <p className="leading-relaxed">
                        <TcdText text={PAIR_LABEL[selectedTwoLinesCell.pairId]} /> tiene estilo
                        constante <StyleGlyph estilo={selectedTwoLinesCell.estilo} /> (
                        {selectedTwoLinesCell.estilo}); solo las 8 celdas portadoras admiten volteo de
                        estilo s.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Conjugaciones α, β y Nota sobre la versión vigente (§5.4 y Apéndice A) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-lg font-semibold text-[#163832]">
                    Conjugaciones de registro α, β y alineación con R8 (§5.4)
                  </h3>
                  <span className="font-mono text-xs text-[#8C6A1C]">
                    αβ = (U I)(V M)
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  {CONJUGATIONS_ALPHA_BETA.map((conj) => (
                    <div
                      key={conj.name}
                      className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1"
                    >
                      <p className="font-mono font-semibold text-[#163832]">{conj.name}</p>
                      <p className="font-mono text-[11px] text-stone-900">{conj.mapping}</p>
                      <p className="text-[11px] text-[#8C6A1C]">{conj.separators}</p>
                      <p className="text-stone-600 leading-relaxed pt-1">{conj.reading}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F3EFE6] border border-stone-200 rounded-md p-6 space-y-2.5 flex flex-col justify-center">
                <h3 className="font-serif text-base font-semibold text-[#163832]">
                  {TWO_LINES_VERSION_NOTE.title}
                </h3>
                <p className="text-xs leading-relaxed text-stone-700">
                  {TWO_LINES_VERSION_NOTE.body}
                </p>
              </div>
            </div>

            {/* Rectificaciones explícitas respecto de la edición anterior (TCD §5.3 / §3.4) */}
            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-base font-medium">
                  Rectificaciones explícitas respecto de la edición anterior (TCD §5.3)
                </h3>
                <span className="text-xs text-stone-300">
                  Tres supuestos superados por el modelo revisado vigente
                </span>
              </div>
              <div className="divide-y divide-stone-200">
                {TCD_RECTIFICATIONS.map((r) => (
                  <div
                    key={r.id}
                    className="px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start text-xs"
                  >
                    <div className="md:col-span-5 text-stone-500">
                      <span className="font-semibold text-stone-700 block mb-0.5">
                        Superado:
                      </span>
                      <TcdText text={r.superseded} />
                    </div>
                    <div className="md:col-span-7 text-stone-800 leading-relaxed">
                      <span className="font-semibold text-[#163832] block mb-0.5">
                        Revisión TCD vigente:
                      </span>
                      <TcdText text={r.replacement} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Vista 2: Teseracto 2×4 (Figura 3, 28 nov 16:57) y acción independiente de G */}
        {view === 'teseracto-2x4' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-md px-4 py-3 text-xs text-stone-700 leading-relaxed">
              <strong className="font-semibold text-[#163832]">
                Figura 3 · Versión 2×4 (28 nov 2026) y torsor G ≅ (Z₂)³:
              </strong>{' '}
              Conforme a TCD §3.4, el torsor grueso (Z₂)³ sobre ocho configuraciones T1–T8 se
              conserva como afirmación independiente de la fuente (no rederivada de la Figura 2 de
              polaridad fija).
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
                      <span className="inline-flex items-center gap-1">
                        {cell.legendOrder[0]}:{' '}
                        <StyleGlyph
                          estilo={
                            cell.legendOrder[0] === 'real' || cell.legendOrder[0] === 'materia'
                              ? 'continuo'
                              : 'superpuesto'
                          }
                        />
                      </span>
                      <span className="inline-flex items-center gap-1">
                        {cell.legendOrder[1]}:{' '}
                        <StyleGlyph
                          estilo={
                            cell.legendOrder[1] === 'real' || cell.legendOrder[1] === 'materia'
                              ? 'continuo'
                              : 'superpuesto'
                          }
                        />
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

        {/* Vista 3: Láminas del autor */}
        {view === 'laminas' && (
          <div className="bg-white border border-stone-200 rounded-md p-6 space-y-8">
            <div className="space-y-4 bg-[#FBF9F5] border-2 border-[#163832]/35 rounded p-4 sm:p-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 text-xs">
                <div className="space-y-1.5 max-w-3xl">
                  <span className="font-mono text-[11px] font-semibold text-[#163832]">
                    Lámina principal vigente · 1 ene. 2027, noche (En Bloques 2×2 · 2×(2×2) = 8/16 · 64)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Edición en Bloques (Bloque-Diagonal) 2×2 (1 ene. 2027, noche · IMG_20270101_184305)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Lámina única compuesta (<span className="font-mono">{DOCUMENT_META.blocksJan01NightDims}</span>,{' '}
                    <span className="font-mono">{DOCUMENT_META.blocksJan01NightSizeBytes}</span>, SHA-256{' '}
                    <span className="font-mono">c3449929…17c13f</span>) con dos bloques 2×2 saturados sin cruces ni
                    rótulo central: <strong>Bloque I</strong>{' '}
                    <span className="font-mono">{'{universo, internet}×{materia, vacío}'}</span> y{' '}
                    <strong>Bloque II</strong>{' '}
                    <span className="font-mono">{'{cuerpo, IA}×{real, virtual}'}</span>. Quiralidad V{' '}
                    <span className="font-mono">↺/↻</span> verificada en píxeles, partición{' '}
                    <strong>4+4+4+4 = 16</strong> frente a Diagonal y Tetrádica, y nota <strong>E-21</strong>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setView('bloques-01ene-noche')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir vista Bloques 2×2 (64)
                  </button>
                  <a
                    href={DOCUMENT_META.blocksJan01NightUrl}
                    download={DOCUMENT_META.blocksJan01NightDownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar JPG ({DOCUMENT_META.blocksJan01NightSizeLabel})
                  </a>
                </div>
              </div>
              <figure className="space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!blocksJan01NightImgError ? (
                    <img
                      src={DOCUMENT_META.blocksJan01NightUrl}
                      alt="Edición en Bloques 2×2 (1 ene. 2027, noche · Bloque I universo/internet × materia/vacío, Bloque II cuerpo/IA × real/virtual)"
                      onError={() => setBlocksJan01NightImgError(true)}
                      className="max-h-[480px] w-auto object-contain rounded"
                    />
                  ) : (
                    <p className="text-xs text-stone-300 py-8">
                      No se pudo cargar la lámina en bloques del 1 de enero de 2027 (noche).
                    </p>
                  )}
                </div>
                <figcaption className="font-mono text-[10.5px] text-stone-500">
                  Lámina principal · {DOCUMENT_META.blocksJan01NightDims} ·{' '}
                  {DOCUMENT_META.blocksJan01NightSizeBytes} · SHA-256 c3449929…17c13f · MD5
                  48ba9467…3fa24 · 64 tarjetas sin rótulo central (ver E-21)
                </figcaption>
              </figure>
            </div>

            <div className="space-y-4 bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 text-xs">
                <div className="space-y-1.5 max-w-3xl">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina previa · 1 ene. 2027 AM (2×2 Homogénea · 4×16 = 64)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Edición Cuádruple Homogénea 2×2 (previa · 1 ene. 2027 AM · IMG_20270101_073638)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Lámina única compuesta (<span className="font-mono">{DOCUMENT_META.homogeneousJan01Dims}</span>,{' '}
                    <span className="font-mono">{DOCUMENT_META.homogeneousJan01SizeBytes}</span>, SHA-256{' '}
                    <span className="font-mono">56f09451…19b3dbf</span>) con cuatro cruces homogéneas sin
                    rótulo central (<strong>Q1 universo–materia</strong>, <strong>Q2 internet–vacío</strong>,{' '}
                    <strong>Q3 cuerpo–real</strong>, <strong>Q4 IA–virtual</strong>). Biyección diagonal{' '}
                    <strong>4/16</strong> contenida en la Edición en Bloques de la noche (ver <strong>E-20</strong>).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setView('homogenea-01ene')}
                    className="px-3.5 py-2 text-xs font-medium bg-white text-[#163832] border border-stone-300 rounded hover:border-[#163832] cursor-pointer"
                  >
                    Abrir vista 2×2 Homogénea (previa)
                  </button>
                  <a
                    href={DOCUMENT_META.homogeneousJan01Url}
                    download={DOCUMENT_META.homogeneousJan01DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar JPG ({DOCUMENT_META.homogeneousJan01SizeLabel})
                  </a>
                </div>
              </div>
              <figure className="space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!homogeneousJan01ImgError ? (
                    <img
                      src={DOCUMENT_META.homogeneousJan01Url}
                      alt="Edición Cuádruple Homogénea 2×2 (previa · 1 ene. 2027 AM · Q1 universo-materia, Q2 internet-vacío, Q3 cuerpo-real, Q4 IA-virtual)"
                      onError={() => setHomogeneousJan01ImgError(true)}
                      className="max-h-[480px] w-auto object-contain rounded"
                    />
                  ) : (
                    <p className="text-xs text-stone-300 py-8">
                      No se pudo cargar la lámina matutina del 1 de enero de 2027.
                    </p>
                  )}
                </div>
                <figcaption className="font-mono text-[10.5px] text-stone-500">
                  Lámina previa · {DOCUMENT_META.homogeneousJan01Dims} ·{' '}
                  {DOCUMENT_META.homogeneousJan01SizeBytes} · SHA-256 56f09451…19b3dbf · MD5
                  58b0f92b…a968 · 64 tarjetas sin rótulo central (ver E-20)
                </figcaption>
              </figure>
            </div>

            <div className="space-y-4 bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 text-xs">
                <div className="space-y-1.5 max-w-3xl">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Láminas previas · 30 dic. 2026 (D1–D4 + síntesis PNG · 4×16 = 64)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Configuración Tetrádica Matricial (previa · 30 dic. 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Cuatro diagramas cruciformes sin rótulo central (<strong>D1–D4</strong>) con{' '}
                    <strong>4 copias idénticas por brazo</strong>, clase de paridad única{' '}
                    <strong>8/16</strong> y vector por sustrato (
                    <span className="font-mono">{'{vacío, materia}'}=evol., {'{real, virtual}'}=invol.</span>
                    ), acompañados por la lámina de síntesis divulgativa (PNG{' '}
                    <span className="font-mono">2720×1530 px</span>; ver delimitación{' '}
                    <strong>E-19</strong>).
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setView('tetradica-30dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir vista Tetrádica (64)
                  </button>
                  <a
                    href={DOCUMENT_META.tetradicSynthesisPngUrl}
                    download={DOCUMENT_META.tetradicSynthesisPngDownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Síntesis PNG
                  </a>
                </div>
              </div>
              <figure className="space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!tetradicImgErrors.synthesis ? (
                    <img
                      src={DOCUMENT_META.tetradicSynthesisPngUrl}
                      alt="Epistemología del Diagrama Tetrádico — lámina de síntesis (30 dic. 2026)"
                      onError={() =>
                        setTetradicImgErrors((p) => ({ ...p, synthesis: true }))
                      }
                      className="max-h-[420px] w-auto object-contain rounded"
                    />
                  ) : (
                    <p className="text-xs text-stone-300 py-8">
                      No se pudo cargar la lámina de síntesis.
                    </p>
                  )}
                </div>
                <figcaption className="font-mono text-[10.5px] text-stone-500">
                  Lámina de síntesis · 2720×1530 px · 4.772.389 bytes · glosa visual (ver E-19)
                </figcaption>
              </figure>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                {TETRADIC_DIAGRAMS_DEC30.map((spec) => (
                  <figure key={spec.diagramId} className="space-y-1.5">
                    <div className="bg-[#161918] border border-stone-200 rounded p-1.5 flex justify-center">
                      {!tetradicImgErrors[spec.diagramId] ? (
                        <img
                          src={spec.imageUrl}
                          alt={`Diagrama Tetrádico ${spec.diagramId}: ${spec.title}`}
                          onError={() =>
                            setTetradicImgErrors((p) => ({ ...p, [spec.diagramId]: true }))
                          }
                          className="h-56 w-auto object-contain rounded"
                        />
                      ) : (
                        <p className="text-[11px] text-stone-300 py-6">Error {spec.diagramId}</p>
                      )}
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-stone-600">
                      <span>
                        {spec.diagramId} · {spec.dimensions}
                      </span>
                      <a
                        href={spec.imageUrl}
                        download={spec.downloadName}
                        className="text-[#163832] underline underline-offset-2"
                      >
                        {spec.sizeLabel}
                      </a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="space-y-4 bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 text-xs">
                <div className="space-y-1.5 max-w-3xl">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Edición previa · 25 dic. 2026 (Lado A + Lado B · 32 configuraciones)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico — Edición Dos Caras Lado A / Lado B (previa · 25 dic. 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Dos láminas complementarias sin rótulo central con inversión exacta del núcleo de
                    4 teseractos (<span className="font-mono">A ↔ B</span>). En conjunto restauran
                    los <strong>16/16 pares (término, dominio) × 2 = 32</strong> bajo la acción de
                    Klein <span className="font-mono">V₄ = {'{e, d₁, d₂, d₁∘d₂}'}</span>, en
                    equilibrio <span className="font-mono">8→ · 8← · 8↺ · 8↻</span> (
                    <span className="font-mono">4/4/4/4</span> por cara) y{' '}
                    <span className="font-mono">16 evolución / 16 involución</span>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() => setView('dos-caras-25dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir vista Dos caras (32)
                  </button>
                  <a
                    href={DOCUMENT_META.dualFaceLadoAUrl}
                    download={DOCUMENT_META.dualFaceLadoADownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Lado A
                  </a>
                  <a
                    href={DOCUMENT_META.dualFaceLadoBUrl}
                    download={DOCUMENT_META.dualFaceLadoBDownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Lado B
                  </a>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <figure className="space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                    {!ladoAError ? (
                      <img
                        src={DOCUMENT_META.dualFaceLadoAUrl}
                        alt="Diagrama Canónico Dos Caras — Lado A (25 dic. 2026)"
                        referrerPolicy="no-referrer"
                        onError={() => setLadoAError(true)}
                        className="w-full max-w-[360px] h-auto rounded block"
                      />
                    ) : (
                      <div className="py-16 text-center text-xs text-stone-300">
                        Lado A · 25 dic. 2026 (2048×1990 px).
                      </div>
                    )}
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                    Lado A (Cards 1–16 · 2048×1990 px · SHA-256 210306e0…20e9f2 · sin rótulo central).
                  </figcaption>
                </figure>
                <figure className="space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                    {!ladoBError ? (
                      <img
                        src={DOCUMENT_META.dualFaceLadoBUrl}
                        alt="Diagrama Canónico Dos Caras — Lado B (25 dic. 2026)"
                        referrerPolicy="no-referrer"
                        onError={() => setLadoBError(true)}
                        className="w-full max-w-[360px] h-auto rounded block"
                      />
                    ) : (
                      <div className="py-16 text-center text-xs text-stone-300">
                        Lado B · 25 dic. 2026 (2048×2220 px).
                      </div>
                    )}
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                    Lado B (Cards 17–32 · 2048×2220 px · SHA-256 7d101082…54dd96 · núcleo invertido A↔B).
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina previa · 18 dic. 2026 (Figura 2 de la última monografía PDF · p. 13)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico v1.1.0 — Centro «inexistencia» (18 dic. 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Dispone las 16 tarjetas autoemparejadas (<span className="font-mono">x | x</span>) en
                    cuatro ramas alrededor de los 4 teseractos centrales con el rótulo central{' '}
                    <strong>«inexistencia»</strong>. Invierte la polaridad horizontal respecto al 16 dic.:{' '}
                    arriba y derecha avanzan (<span className="font-mono font-semibold">→/↺</span>) e
                    izquierda y abajo retroceden (<span className="font-mono font-semibold">←/↻</span>) en
                    equilibrio <span className="font-mono">8→ · 8← · 8↺ · 8↻</span>.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Centro rotulado «inexistencia» (en lámina; no es campo de transcripción)</li>
                  <li>• Fase por línea: recta → evolución · bucle → involución</li>
                  <li>• Klein V₄ = {'{e, O, V, C}'}: O (1↔5..12↔16), V (1↔2..15↔16), C = O∘V (1↔6..12↔15)</li>
                  <li>• Suite Python corregida 18 dic. (145 lín.) · 208 mut. + 120 swaps · Exit Code 0</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('cruz-18dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir composición previa (18 dic.)
                  </button>
                  <a
                    href={DOCUMENT_META.mainCrossDec18ImageUrl}
                    download={DOCUMENT_META.mainCrossDec18DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina 18 dic. (864×1152)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!mainCrossDec18Error ? (
                    <img
                      src={DOCUMENT_META.mainCrossDec18ImageUrl}
                      alt="Diagrama Canónico v1.1.0 (Composición previa con centro inexistencia, 18 dic. 2026)"
                      referrerPolicy="no-referrer"
                      onError={() => setMainCrossDec18Error(true)}
                      className="w-full max-w-[340px] h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Figura 2 previa · Centro «inexistencia» (18 dic. 2026).
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Figura 2 previa · centro «inexistencia» y adelante arriba/derecha (18 de diciembre de 2026 · 864×1152 px).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina previa · 16 dic. 2026 (anterior a la ed. 18 dic.)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico v1.1.0 — Autoemparejamiento y Fase por Línea (16 dic. 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Dispone las 16 tarjetas autoemparejadas (<span className="font-mono">x | x</span>) en
                    cuatro ramas de transversal completo alrededor de los 4 teseractos centrales (eje
                    vertical <span className="font-mono">1–8</span>; eje horizontal{' '}
                    <span className="font-mono">9–16</span>). La fase sigue a la línea (recta =
                    evolución · bucle = involución), los equiparados por vecindad comparten
                    dominios, arriba e izquierda avanzan (<span className="font-mono font-semibold">→/↺</span>)
                    y abajo y derecha retroceden (<span className="font-mono font-semibold">←/↻</span>) en
                    equilibrio <span className="font-mono">8→ · 8← · 8↺ · 8↻</span>.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Fase por línea: recta → evolución · bucle → involución</li>
                  <li>• Confinamiento: {'{cuerpo, universo}×{vacío, real}'} · {'{IA, internet}×{materia, virtual}'}</li>
                  <li>• Klein V₄ = {'{e, O, V, C}'}: O (1↔5..12↔16), V (1↔2..15↔16), C = O∘V (1↔6..12↔15)</li>
                  <li>• Suite Python 16 dic. (145 lín.) · 208 mutaciones + 120 intercambios · Exit Code 0</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('cruz-16dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir composición previa (16 dic.)
                  </button>
                  <a
                    href={DOCUMENT_META.mainCrossDec16ImageUrl}
                    download={DOCUMENT_META.mainCrossDec16DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina 16 dic. (864×1152)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!mainCrossDec16Error ? (
                    <img
                      src={DOCUMENT_META.mainCrossDec16ImageUrl}
                      alt="Diagrama Canónico v1.1.0 (Lámina previa, 16 dic. 2026)"
                      referrerPolicy="no-referrer"
                      onError={() => setMainCrossDec16Error(true)}
                      className="w-full max-w-[340px] h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Lámina previa · Autoemparejamiento y Fase por Línea (16 dic. 2026).
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Lámina previa · sin rótulo central y adelante arriba/izquierda (16 de diciembre de 2026 · 864×1152 px).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina previa (Figura 3, p. 15) · 14 dic. 2026
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico v1.1.0 — Autoemparejamiento y Fase por Línea (14 dic. 2026)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Dispone las 16 tarjetas autoemparejadas (<span className="font-mono">x | x</span>) en
                    cuatro ramas de transversal completo alrededor de los 4 teseractos centrales (eje
                    vertical <span className="font-mono">1–8</span>; eje horizontal{' '}
                    <span className="font-mono">9–16</span>). La fase sigue a la línea (recta =
                    evolución · bucle = involución), arriba e izquierda avanzan (
                    <span className="font-mono font-semibold">→/↺</span>) y abajo y derecha retroceden (
                    <span className="font-mono font-semibold">←/↻</span>) en equilibrio{' '}
                    <span className="font-mono">8→ · 8← · 8↺ · 8↻</span>.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Fase por línea: recta → evolución · bucle → involución</li>
                  <li>• Confinamiento: {'{IA, cuerpo}×{vacío, real}'} · {'{internet, universo}×{materia, virtual}'}</li>
                  <li>• Klein V₄ = {'{e, O, V, C}'}: O (1↔8..12↔16), V (1↔2..15↔16), C = O∘V (1↔7..12↔15)</li>
                  <li>• Suite Python v2 (144 lín.) · 208 mutaciones + 120 intercambios · Exit Code 0</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('cruz-14dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir composición 14 dic. (Fig. 3)
                  </button>
                  <a
                    href={DOCUMENT_META.mainCrossDec14ImageUrl}
                    download={DOCUMENT_META.mainCrossDec14DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina 14 dic. (864×1152)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!mainCrossDec14Error ? (
                    <img
                      src={DOCUMENT_META.mainCrossDec14ImageUrl}
                      alt="Diagrama Canónico v1.1.0 (Figura 3, 14 dic. 2026)"
                      referrerPolicy="no-referrer"
                      onError={() => setMainCrossDec14Error(true)}
                      className="w-full max-w-[340px] h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Figura 3 · Autoemparejamiento y Fase por Línea (14 dic. 2026).
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Figura 3 (p. 15) · autoemparejamiento y fase por línea (14 de diciembre de 2026 · 864×1152 px).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina archivada (§7.6.5) · Tarde 13 dic. 2026 (pares cruzados · Figura 2 previa)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico v1.1.0 — Composición Principal de la Tarde (16 tarjetas)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Disposición previa de pares cruzados en cuatro ramas alrededor de los 4
                    teseractos centrales (eje vertical <span className="font-mono">1–8</span>; eje
                    horizontal <span className="font-mono">9–16</span>). Aquí la fase seguía al
                    dominio (<span className="font-mono">{'{materia, real}'}</span> evol. ·{' '}
                    <span className="font-mono">{'{vacío, virtual}'}</span> invol.), arriba e izquierda
                    avanzan (<span className="font-mono font-semibold">→/↺</span>) y abajo y derecha
                    retroceden (<span className="font-mono font-semibold">←/↻</span>).
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Fase previa por dominio: {'{materia, real}'} evol. · {'{vacío, virtual}'} invol.</li>
                  <li>• Polaridad T4-b por brazo: arriba/izq. →,↺ · abajo/der. ←,↻</li>
                  <li>• Klein V₄ = {'{e, M, I, D}'}: M (1↔6..12↔15), I (1↔5..12↔16), D (1↔2..15↔16)</li>
                  <li>• Traslación V ↔ H (1↔15..8↔10) · Auditoría v1.1.0 (6 pp. · Exit Code 0)</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('cruz-13dic')}
                    className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir composición 13 dic. (arch.)
                  </button>
                  <a
                    href={DOCUMENT_META.mainCrossDec13ImageUrl}
                    download={DOCUMENT_META.mainCrossDec13DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina tarde (864×1152)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!mainCrossDec13Error ? (
                    <img
                      src={DOCUMENT_META.mainCrossDec13ImageUrl}
                      alt="Diagrama Canónico v1.1.0 (Composición Principal de la Tarde archivada, 13 dic. 2026)"
                      referrerPolicy="no-referrer"
                      onError={() => setMainCrossDec13Error(true)}
                      className="w-full max-w-[340px] h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Figura 2 archivada · Composición Principal de la Tarde (13 dic. 2026).
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Figura 2 archivada (§7.6.5) · composición de la tarde (13 de diciembre de 2026 · 864×1152 px).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina previa · Mañana del 13 de diciembre de 2026 (archivada en reemisión)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Composición Principal en Cruz — Emisión de la Mañana (16 tarjetas)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Emisión matutina previa a la lámina de la tarde (monografía{' '}
                    <span className="font-mono">177c2282.pdf</span>): fijaba polaridades uniformes{' '}
                    <span className="font-mono font-semibold">→/→</span> y{' '}
                    <span className="font-mono font-semibold">↺/↺</span> en las 4 ramas y fase según
                    familia izquierda, auditada en el informe previo de 5 pp. y suite Python de 217 lín.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Fase previa: izq. {'{universo, cuerpo}'} evol. · {'{internet, IA}'} invol.</li>
                  <li>• Polaridad uniforme T4-b: toda recta →/→ · todo bucle ↺/↺</li>
                  <li>• Conservada junto a su reemisión PDF (1.158.051 bytes) y suite 217 lín.</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href={DOCUMENT_META.morningCrossDec13ImageUrl}
                    download={DOCUMENT_META.morningCrossDec13DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina mañana (864×1152)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                  {!morningCrossDec13Error ? (
                    <img
                      src={DOCUMENT_META.morningCrossDec13ImageUrl}
                      alt="Diagrama Canónico v1.1.0 (Composición en Cruz de la mañana, 13 dic. 2026)"
                      referrerPolicy="no-referrer"
                      onError={() => setMorningCrossDec13Error(true)}
                      className="w-full max-w-[340px] h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Composición en Cruz · Mañana 13 dic. 2026.
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Composición previa de la mañana (13 de diciembre de 2026 · 864×1152 px).
                </figcaption>
              </figure>
            </div>

            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5 max-w-3xl text-xs">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Edición previa (archivada §7.6.5) · 11–12 de diciembre de 2026 (IOM/TCD v1.1.0)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    16 Tarjetas Canónicas (Imagen 1 vertical + Imagen 2 horizontal) y Cruz de 4 Teseractos
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Versión previa de las 16 tarjetas (polaridad ←/↻ según <span className="font-mono">left_role</span>):
                    8 tarjetas verticales (Imagen 1: Cards 1–8), 8 tarjetas en cuadrícula horizontal
                    (Imagen 2: Cards 9–16) y Cruz Central de 4 Teseractos del 11 dic.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setView('canon-16-12dic')}
                  className="px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer whitespace-nowrap self-start md:self-auto"
                >
                  Abrir versión 12 dic. (arch.)
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                <figure className="lg:col-span-5 space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-2">
                    {!canon16Dec12Error ? (
                      <img
                        src={DOCUMENT_META.horizontalCardsDec12ImageUrl}
                        alt="Imagen 2 del 12 dic. 2026: cuadrícula horizontal (Cards 9–16)"
                        referrerPolicy="no-referrer"
                        onError={() => setCanon16Dec12Error(true)}
                        className="w-full h-auto rounded block"
                      />
                    ) : (
                      <div className="py-12 text-center text-xs text-stone-300">
                        Imagen 2 · Cuadrícula Horizontal (12 dic. 2026).
                      </div>
                    )}
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 flex items-center justify-between gap-2">
                    <span>Imagen 2 · Cuadrícula Horizontal (2503×1303 px)</span>
                    <a
                      href={DOCUMENT_META.horizontalCardsDec12ImageUrl}
                      download={DOCUMENT_META.horizontalCardsDec12DownloadName}
                      className="not-italic font-mono text-[#163832] underline underline-offset-4"
                    >
                      Descargar
                    </a>
                  </figcaption>
                </figure>

                <figure className="lg:col-span-4 space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
                    <img
                      src={DOCUMENT_META.tesseractCrossDec11ImageUrl}
                      alt="Cruz de 4 Teseractos del 11 dic. 2026"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[240px] h-auto rounded block"
                    />
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 flex items-center justify-between gap-2">
                    <span>Cruz de 4 Teseractos · 11 dic. (1813×1716 px)</span>
                    <a
                      href={DOCUMENT_META.tesseractCrossDec11ImageUrl}
                      download={DOCUMENT_META.tesseractCrossDec11DownloadName}
                      className="not-italic font-mono text-[#163832] underline underline-offset-4"
                    >
                      Descargar
                    </a>
                  </figcaption>
                </figure>

                <figure className="lg:col-span-3 space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[260px] overflow-y-auto flex justify-center">
                    <img
                      src={DOCUMENT_META.verticalCardsDec12ImageUrl}
                      alt="Imagen 1 del 12 dic. 2026: columna vertical (Cards 1–8)"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-[130px] h-auto rounded block"
                    />
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 flex items-center justify-between gap-2">
                    <span>Imagen 1 · Vertical (591×2503 px)</span>
                    <a
                      href={DOCUMENT_META.verticalCardsDec12ImageUrl}
                      download={DOCUMENT_META.verticalCardsDec12DownloadName}
                      className="not-italic font-mono text-[#163832] underline underline-offset-4"
                    >
                      Descargar
                    </a>
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina archivada (§7.6.5) · 10 de diciembre de 2026
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Diagrama Canónico Horizontal — Simetría bilateral y equiparación §7.7
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Enfrenta la columna izquierda (IA · universo) con la columna derecha (cuerpo ·
                    internet, bandas verticales invertidas) alrededor de dos teseractos invertidos.
                    La fila determina fase, polaridad y orientación; el dominio fija cubo y línea.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Filas 1 y 4: evolución · Filas 2 y 3: involución (T4-c)</li>
                  <li>• Dominios {'{materia, real}'} continuo · {'{vacío, virtual}'} punteado</li>
                  <li>• Espejo k ↔ k+4: voltea cubo y traduce IA≡cuerpo / universo≡internet</li>
                  <li>• Auditada en IOM v1.10.4 (T4-a..T4-i y trampa T5.7)</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('horizontal-10dic')}
                    className="px-3 py-1.5 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir explorador horizontal 10 dic.
                  </button>
                  <a
                    href={DOCUMENT_META.horizontalDiagramDec10ImageUrl}
                    download={DOCUMENT_META.horizontalDiagramDec10DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina (1729×1080)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2">
                  {!horizontalDec10Error ? (
                    <img
                      src={DOCUMENT_META.horizontalDiagramDec10ImageUrl}
                      alt="Diagrama Canónico Horizontal del 10 de diciembre de 2026: columna IA-universo, 2 teseractos invertidos y columna cuerpo-internet"
                      referrerPolicy="no-referrer"
                      onError={() => setHorizontalDec10Error(true)}
                      className="w-full h-auto rounded block"
                    />
                  ) : (
                    <div className="py-16 text-center text-xs text-stone-300">
                      Diagrama Canónico Horizontal (10 dic. 2026 · Fig. 2 p. 13).
                    </div>
                  )}
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Figura 2 vigente (10 de diciembre de 2026 · 1729×1080 px).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina archivada · 7 de diciembre de 2026 (§7.6.5 · precursora de Fig. 3)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    8 tarjetas triádicas 3×3 entre teseractos invertidos
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Enlaza las perspectivas extremas (individualidad, totalidad, involución,
                    evolución) con los cuatro pares ordenados de portadores, el cubo 3D central
                    (continuo o punteado, en el lugar de la <em>dualidad</em>), los dominios y el
                    sentido. La revisión del 9 dic. pasa a Figura 3 (p. 15) y la versión del 7 dic.
                    se archiva en §7.6.5 (p. 16).
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• Involución ↔ cubo continuo ↔ materia / real (T1, T4, T6, T7)</li>
                  <li>• Evolución ↔ cubo punteado ↔ vacío / virtual (T2, T3, T5, T8)</li>
                  <li>• Espejo k ↔ k+4: conserva par y flecha; invierte todo lo demás</li>
                  <li>• Quiasmo R8 exacto entre mitad superior e inferior</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('tarjetas-3x3')}
                    className="px-3 py-1.5 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir explorador interactivo 3×3
                  </button>
                  <a
                    href={DOCUMENT_META.triadicCardsDec7ImageUrl}
                    download={DOCUMENT_META.triadicCardsDec7DownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Descargar lámina (1080×5898)
                  </a>
                </div>
              </div>
              <figure className="md:col-span-6 space-y-2">
                <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[500px] overflow-y-auto flex justify-center">
                  <img
                    src={DOCUMENT_META.triadicCardsDec7ImageUrl}
                    alt="Lámina del 7 de diciembre de 2026: 8 tarjetas triádicas 3×3 entre dos teseractos invertidos"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-[260px] h-auto rounded block"
                  />
                </div>
                <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                  Lámina del autor (7 de diciembre de 2026 · 1080×5898 px, desplazable).
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-6 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <span className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
                    Lámina · 5 / 6 de diciembre de 2026 (Figura 2 del PDF)
                  </span>
                  <p className="font-semibold text-[#163832] text-sm">
                    Teseractos duales invertidos y matriz 16×2 (32 entradas)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Acopla dos proyecciones de Schlegel invertidas (arriba: cubo exterior continuo{' '}
                    <StyleGlyph estilo="continuo" /> e interior punteado; abajo: cubo exterior
                    punteado e interior continuo) con 16 filas × 2 columnas en cuatro bloques. Cada
                    fila combina una entrada continua y una superpuesta punteada.
                  </p>
                </div>
                <ul className="space-y-1.5 text-stone-700 bg-white border border-stone-200 rounded p-3.5 font-mono text-[11px]">
                  <li>• 16 filas = 32 entradas (16 continuas + 16 superpuestas)</li>
                  <li>• Portadores: 2 recta + 2 bucle por término (B1 ↔ B4 voltea estilo)</li>
                  <li>• Dominios: materia/vacío 4 recta; real/virtual 4 bucle</li>
                  <li>• Espejo B2 ↔ B3: cruza columnas e invierte sentidos</li>
                </ul>
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => setView('matriz-dual')}
                    className="px-3 py-1.5 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] cursor-pointer"
                  >
                    Abrir explorador interactivo 16×2
                  </button>
                  <a
                    href={DOCUMENT_META.dualCubeMatrixImageUrl}
                    download={DOCUMENT_META.dualCubeMatrixDownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Fig. 2 vigente (B&amp;N)
                  </a>
                  <a
                    href={DOCUMENT_META.dualCubeColorImageUrl}
                    download={DOCUMENT_META.dualCubeColorDownloadName}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" />
                    Color anterior
                  </a>
                </div>
              </div>

              <div className="md:col-span-6 grid grid-cols-2 gap-3">
                <figure className="space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-1.5 max-h-[500px] overflow-y-auto flex justify-center">
                    {!dualCubeError ? (
                      <img
                        src={DOCUMENT_META.dualCubeMatrixImageUrl}
                        alt="Figura 2 vigente del PDF: matriz 16×2 en B&N con teseractos invertidos"
                        referrerPolicy="no-referrer"
                        onError={() => setDualCubeError(true)}
                        className="w-full h-auto rounded block"
                      />
                    ) : (
                      <div className="py-16 text-center text-xs text-stone-300">
                        Figura 2 vigente · B&amp;N (PDF p. 13).
                      </div>
                    )}
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                    Figura 2 vigente · B&amp;N (PDF p. 13 · 1080×4154 px).
                  </figcaption>
                </figure>
                <figure className="space-y-2">
                  <div className="bg-[#161918] border border-stone-200 rounded p-1.5 max-h-[500px] overflow-y-auto flex justify-center">
                    <img
                      src={DOCUMENT_META.dualCubeColorImageUrl}
                      alt="Figura 2 anterior en color (archivada, 5 de diciembre de 2026)"
                      referrerPolicy="no-referrer"
                      className="w-full h-auto rounded block"
                    />
                  </div>
                  <figcaption className="text-[11px] font-serif italic text-stone-600 leading-snug">
                    Color anterior · archivada (840×3152 px; difiere en B2 y B4, E-1).
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5">
              <div className="md:col-span-5 space-y-3 text-xs">
                <div className="space-y-1.5">
                  <p className="font-semibold text-[#163832] text-sm">
                    Teseracto 2×4 mixto · Espejo y Reflejo (1 dic 2026, variante previa a TCD)
                  </p>
                  <p className="text-stone-600 leading-relaxed">
                    Integra las ocho celdas cúbicas (Celdas A–H) con la primera versión de las 16
                    celdas del 1 de diciembre; la revisión TCD posterior fija la polaridad y sustituye
                    el trazo punteado por la modalidad superpuesta <StyleGlyph estilo="superpuesto" />.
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
                  Schlegel con las treinta y dos líneas.
                </figcaption>
              </figure>
            </div>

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
                    Conserva los juegos en damero y cuatro apariciones fijas por flecha; la acción
                    del torsor (Z₂)³ queda como afirmación independiente de la fuente.
                  </p>
                </figcaption>
              </figure>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FBF9F5] border border-stone-200 rounded p-4 sm:p-5 text-xs">
              <div className="md:col-span-5 space-y-2 bg-white border border-stone-200 rounded p-4">
                <p className="font-semibold text-stone-800">
                  Archivada en §7.6.5 · 28 nov 2026 (21:17)
                </p>
                <p className="text-stone-600 leading-relaxed">
                  Usaba damero completo por columnas (5, 3, 4 y 4 apariciones por flecha) e
                  identidad fijada por la leyenda de cada celda.
                </p>
                <p className="text-stone-500 leading-relaxed pt-1 border-t border-stone-100">
                  Se conserva como registro histórico de desarrollo.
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
                La edición PDF del 16 de diciembre de 2026 ({DOCUMENT_META.pdfPages} pp. ·{' '}
                {DOCUMENT_META.pdfSizeBytes}) promueve la nueva Composición Principal con
                autoemparejamiento (<span className="font-mono">x | x</span>) y fase por línea como
                Figura 2 (p. 13), formaliza el grupo de Klein{' '}
                <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> y el confinamiento por
                equiparación (<span className="font-mono">cuerpo↔universo</span> en{' '}
                <span className="font-mono">{'{vacío, real}'}</span>;{' '}
                <span className="font-mono">IA↔internet</span> en{' '}
                <span className="font-mono">{'{materia, virtual}'}</span>), reubica la edición del
                14 dic. como Figura 3 (p. 15) y archiva las composiciones previas en §7.6.5.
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

        {/* Vista 4: Tabla verificada TCD §3.1 + Trazabilidad TCD §12 + Referencia Fig. 3 */}
        {view === 'tabla' && (
          <div className="space-y-6">
            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif text-base font-medium">
                  Transcripción verificada del modelo finito revisado (TCD §3.1)
                </h3>
                <span className="font-mono text-xs text-stone-300 tabular-nums inline-flex items-center gap-1.5">
                  {twoLinesInvariants.totalCells} celdas · {twoLinesInvariants.totalLines} líneas ·{' '}
                  {twoLinesInvariants.continuas} <StyleGlyph estilo="continuo" /> ·{' '}
                  {twoLinesInvariants.superpuestas} <StyleGlyph estilo="superpuesto" />
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#F3EFE6] text-xs font-semibold text-stone-700">
                      <th className="py-3 px-4">Celda</th>
                      <th className="py-3 px-4">Bloque</th>
                      <th className="py-3 px-4">Recta (entorno)</th>
                      <th className="py-3 px-4">Bucle (habitante)</th>
                      <th className="py-3 px-4">Dir.</th>
                      <th className="py-3 px-4">Est.</th>
                      <th className="py-3 px-4">d</th>
                      <th className="py-3 px-4">s (parcial)</th>
                      <th className="py-3 px-4">Espejo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 font-mono text-xs">
                    {TWO_LINES_CELLS.map((cell) => (
                      <tr key={cell.id} className="hover:bg-stone-50">
                        <td className="py-2.5 px-4 font-semibold text-[#163832] tabular-nums">
                          {cell.id}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600">B{cell.blockId}</td>
                        <td className="py-2.5 px-4 text-stone-900">{cell.recta.label}</td>
                        <td className="py-2.5 px-4 text-stone-900">{cell.bucle.label}</td>
                        <td className="py-2.5 px-4 text-stone-800">{cell.recta.dir}</td>
                        <td className="py-2.5 px-4 text-stone-800 whitespace-nowrap">
                          <span className="inline-flex items-center gap-1">
                            <StyleGlyph estilo={cell.estilo} /> {cell.estilo}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 tabular-nums">
                          ↔ {cell.dTargetId}
                        </td>
                        <td className="py-2.5 px-4 text-stone-600 tabular-nums">
                          {cell.sTargetId ? `↔ ${cell.sTargetId}` : '— (fijo)'}
                        </td>
                        <td className="py-2.5 px-4 font-semibold text-[#8C6A1C] tabular-nums">
                          ↔ {cell.espejoId}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif text-base font-medium">
                  Tabla de correspondencia y trazabilidad (TCD §12)
                </h4>
                <span className="text-xs text-stone-300">TCD revisado ↔ Fuente / figura</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                      <th className="py-2.5 px-6">TCD (revisado)</th>
                      <th className="py-2.5 px-6">Fuente / figura</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {TCD_TRACEABILITY_TABLE.map((row) => (
                      <tr key={row.tcd} className="hover:bg-stone-50">
                        <td className="py-2.5 px-6 font-medium text-[#163832]">
                          <TcdText text={row.tcd} />
                        </td>
                        <td className="py-2.5 px-6 font-mono text-stone-800">
                          <TcdText text={row.source} />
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
        ) : view === 'cruz-18dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {crossDec18Invariants.totalCards} tarjetas · Centro «{crossDec18Invariants.centerLabel}» (18 dic)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {crossDec18Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {crossDec18Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> ·{' '}
                {crossDec18Invariants.selfPairedOk ? '16/16' : 'ERR'} (x | x)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Fase por línea &amp; T4-b [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                recta = evolución · bucle = involución
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Geometría T4-e &amp; polaridad</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Arr/Der →,↺ · Izq/Abj ←,↻ (8×4)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Klein V₄ = {'{e, O, V, C}'} · T4-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                4 órbitas · 208 mut. + 120 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'bloques-01ene-noche' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#163832] tabular-nums">
                {blocksJan01NightInvariants.totalCards} tarjetas · Bloques 2×2 (1 ene noche)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                {blocksJan01NightInvariants.distinctPairs} comb. →{' '}
                {blocksJan01NightInvariants.directedEnunciations} dir. →{' '}
                {blocksJan01NightInvariants.totalInscriptions} inscr.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Partición 4+4+4+4 · T7-d [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                {blocksJan01NightInvariants.presentPairs.length}/16 (×8) · 4 comunes (=Diag.)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Quiralidad V · T7-c [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                H →/← · V ↺ directa / ↻ espec.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equilibrio · T7-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                16×4 · 1.472 mut. + 1.920 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'homogenea-01ene' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {homogeneousJan01Invariants.totalCards} tarjetas · 2×2 Homogénea (previa)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                {homogeneousJan01Invariants.distinctStates} estados →{' '}
                {homogeneousJan01Invariants.stateAxisEnunciations} eje →{' '}
                {homogeneousJan01Invariants.directedEnunciations} dir. →{' '}
                {homogeneousJan01Invariants.totalInscriptions} inscr.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Biyección diagonal T6-d [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                {homogeneousJan01Invariants.presentPairs.length}/16 presentes (×16) · 12 ausentes
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Eje H/V · T6-b [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                H evol./recta · V invol./bucle
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equilibrio · T6-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                16×4 · 832 mut. + 1.920 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'tetradica-30dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {tetradicDec30Invariants.totalCards} tarjetas · Tetrádica (30 dic)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                {tetradicDec30Invariants.distinctStates} estados →{' '}
                {tetradicDec30Invariants.directedEnunciations} enunc. →{' '}
                {tetradicDec30Invariants.totalInscriptions} inscr.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Paridad T5-d [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                8/16 presentes (×8) · 8 ausentes
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Vector por sustrato</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                vacío/mat. evol. · real/virt. invol.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equilibrio · T5-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                16×4 · 768 mut. + 1.920 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'dos-caras-25dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {dualFacesDec25Invariants.totalCards} tarjetas · Previa (25 dic)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {dualFacesDec25Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {dualFacesDec25Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> ·{' '}
                {dualFacesDec25Invariants.distinctTermDomainPairs}/16 × 2
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equilibrio T4-e [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                8→ · 8← · 8↺ · 8↻ (4/4/4/4 cara)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Núcleos A ↔ B</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Invertidos · sin rótulo central
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Klein V₄ = {'{e, d₁, d₂, d₁∘d₂}'}</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                16 O · 416 mut. + 496 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'cruz-16dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {crossDec16Invariants.totalCards} tarjetas · Previa (16 dic)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {crossDec16Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {crossDec16Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> ·{' '}
                {crossDec16Invariants.selfPairedOk ? '16/16' : 'ERR'} (x | x)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Fase por línea &amp; T4-b [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                recta = evolución · bucle = involución
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Geometría T4-e &amp; confinamiento</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Arr/Izq →,↺ · Abj/Der ←,↻ (8×4)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Klein V₄ = {'{e, O, V, C}'} · T4-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                4 órbitas · 208 mut. + 120 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'cruz-14dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {crossDec14Invariants.totalCards} tarjetas · Fig. 3 (14 dic)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {crossDec14Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {crossDec14Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> ·{' '}
                {crossDec14Invariants.selfPairedOk ? '16/16' : 'ERR'} (x | x)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Fase por línea &amp; T4-b [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                recta = evolución · bucle = involución
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Geometría T4-e &amp; confinamiento</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Arr/Izq →,↺ · Abj/Der ←,↻ (8×4)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Klein V₄ = {'{e, O, V, C}'} · T4-f</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                4 órbitas · 208 mut. + 120 swaps [V]
              </p>
            </div>
          </div>
        ) : view === 'cruz-13dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {crossDec13Invariants.totalCards} tarjetas · Cruz Tarde (13 dic · arch.)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {crossDec13Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {crossDec13Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> · transversal × 4
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Fase por dominio &amp; T4-a [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                {'{materia, real}'} evol. · {'{vacío, virtual}'} invol.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Geometría T4-b por brazo [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Arr/Izq →, ↺ · Der/Abj ←, ↻ (8×4)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Grupo de Klein V₄ = {'{e, M, I, D}'}</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                3 involuciones (8+8+8) · 4 órbitas
              </p>
            </div>
          </div>
        ) : view === 'canon-16-12dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {canon16Dec12Invariants.totalCards} tarjetas canónicas · Img 1 (8) + Img 2 (8)
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {canon16Dec12Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {canon16Dec12Invariants.dottedCards} <StyleGlyph estilo="superpuesto" /> (Cruz 2+2)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Clausura T4-a (16/16 [V])</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                materia/vacío (evol) · real/virtual (invol)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Geometría T4-b (16/16 [V])</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                recta: ind→ / tot← · bucle: tot↻ / ind↺
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Simetría T4-c (v1.1.0)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                8 pares inversos exactos · 0 fallos
              </p>
            </div>
          </div>
        ) : view === 'horizontal-10dic' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {horizontalDec10Invariants.totalCards} tarjetas bilaterales · 4 filas × 2 col.
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {horizontalDec10Invariants.solidCards} <StyleGlyph estilo="continuo" /> +{' '}
                {horizontalDec10Invariants.dashedCards} <StyleGlyph estilo="superpuesto" /> (eje 2
                teseractos)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Fase y polaridad por fila [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                F1(→), F4(←) evol. · F2(↻), F3(↺) invol.
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equiparación §7.7 (k ↔ k+4)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                IA ≡ cuerpo · universo ≡ internet
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Suite T4-a..T4-i (v1.10.4)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Quiasmo R8 · 2 por dominio · 0 fallos
              </p>
            </div>
          </div>
        ) : view === 'tarjetas-3x3' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                8 tarjetas 3×3 · 4 sup. + 4 inf.
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                4 <StyleGlyph estilo="continuo" /> involución · 4{' '}
                <StyleGlyph estilo="superpuesto" /> evolución
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Línea ↔ Dominio [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Recta: materia/vacío · Bucle: real/virtual
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Espejo central (k ↔ k+4)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Conserva par y flecha · voltea cubo y fase
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Quiasmo R8 [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Cruce exacto de estilo arriba / abajo
              </p>
            </div>
          </div>
        ) : view === 'matriz-dual' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                16 filas × 2 col. · 32 entradas
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                16 <StyleGlyph estilo="continuo" /> + 16 <StyleGlyph estilo="superpuesto" /> (1+1/fila)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Equilibrio de flechas [V]</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 tabular-nums">
                8 → · 8 ← · 8 ↻ · 8 ↺
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Portadores (B1 ↔ B4)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                2 recta + 2 bucle · volteo <StyleGlyph estilo="continuo" />/
                <StyleGlyph estilo="superpuesto" />
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Espejo central (B2 ↔ B3)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Cruza columnas e invierte sentido
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C] tabular-nums">
                {twoLinesInvariants.totalCells} celdas · {twoLinesInvariants.totalLines} líneas
              </p>
              <p className="text-sm font-semibold text-stone-900 mt-1 inline-flex items-center gap-1 flex-wrap">
                {twoLinesInvariants.continuas} continuas (<StyleGlyph estilo="continuo" />) ·{' '}
                {twoLinesInvariants.superpuestas} superpuestas (<StyleGlyph estilo="superpuesto" />)
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Polaridad fija (§5.2)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                Recta: entorno · Bucle: habitante
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Estilo por (pareja, bloque)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                4 parejas fijas · Bloques 2 = 3
              </p>
            </div>
            <div className="bg-white border border-stone-200 rounded-md p-4">
              <p className="font-mono text-xs text-[#8C6A1C]">Operaciones y órbitas (§5.3)</p>
              <p className="text-sm font-semibold text-stone-900 mt-1">
                d local por bloque · 2 órbitas (U, I)
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
