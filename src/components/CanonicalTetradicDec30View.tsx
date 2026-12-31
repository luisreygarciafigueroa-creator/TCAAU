import { useMemo, useState } from 'react';
import { Download, Play, ShieldCheck } from 'lucide-react';
import {
  CANONICAL_TETRADIC_DEC30,
  EXPECTED_PRESENT_PAIRS_DEC30,
  TETRADIC_DIAGRAMS_DEC30,
  TETRADIC_DOMAIN_ORDER_DEC30,
  TETRADIC_TERM_ORDER_DEC30,
  expectedCubeStyleDec30,
  expectedLineTypeDec30,
  expectedPhaseDec30,
  runCanonicalTetradicDec30NegativeControl,
  verifyCanonicalTetradicDec30Invariants,
  type CanonicalCrossBranchDec13,
  type CanonicalCrossPolarityDec13,
  type DomainLabel,
  type MediatorTerm,
  type TetradicCardDec30,
  type TetradicDiagramIdDec30,
  type TetradicDiagramSpecDec30,
  type TetradicTesseractOuter,
} from '../core/iomCore';
import {
  DOCUMENT_META,
  PYTHON_AUDIT_SUITE_DEC30_TETRADIC,
  TETRADIC_ANALYSIS_DEC30_META,
} from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type TetradicScopeMode = 'todos' | TetradicDiagramIdDec30 | 'matriz' | 'laminas';
type TetradicFilterMode =
  | 'todas'
  | 'evolución'
  | 'involución'
  | 'directa'
  | 'especular'
  | 'solid'
  | 'dotted';

const ROLE_FULL: Record<'ind' | 'tot', string> = {
  ind: 'individualidad',
  tot: 'totalidad',
};

const POL_SYMBOL: Record<CanonicalCrossPolarityDec13, string> = {
  '->': '→',
  '<-': '←',
  cw: '↻',
  ccw: '↺',
};

function WireframeCubeSvg({ style }: { style: 'solid' | 'dotted' }) {
  const isSolid = style === 'solid';
  const stroke = isSolid ? '#163832' : '#8C6A1C';
  const dash = isSolid ? undefined : '2.2 1.8';
  return (
    <svg
      viewBox="0 0 36 32"
      role="img"
      aria-label={isSolid ? 'cubo sólido' : 'cubo punteado'}
      className="w-7 h-6 shrink-0 mx-auto"
    >
      <rect
        x="4"
        y="4"
        width="20"
        height="18"
        fill="none"
        stroke={stroke}
        strokeWidth={isSolid ? '1.15' : '1.2'}
        strokeDasharray={dash}
        opacity={isSolid ? '0.65' : '0.85'}
      />
      <line x1="4" y1="4" x2="12" y2="10" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="24" y1="4" x2="32" y2="10" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="4" y1="22" x2="12" y2="28" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="24" y1="22" x2="32" y2="28" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <rect
        x="12"
        y="10"
        width="20"
        height="18"
        fill="none"
        stroke={stroke}
        strokeWidth={isSolid ? '1.55' : '1.45'}
        strokeDasharray={dash}
      />
    </svg>
  );
}

function PolarityGlyph({ polarity }: { polarity: CanonicalCrossPolarityDec13 }) {
  if (polarity === '->') {
    return (
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-4 h-3 text-stone-700">
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.4" />
        <polyline
          points="15.5,3.5 20,7 15.5,10.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (polarity === '<-') {
    return (
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-4 h-3 text-stone-700">
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.4" />
        <polyline
          points="6.5,3.5 2,7 6.5,10.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (polarity === 'cw') {
    return (
      <svg viewBox="0 0 18 18" aria-hidden="true" className="w-3.5 h-3.5 text-stone-700">
        <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.35" />
        <polyline
          points="12.2,7.2 14.5,10.2 16.4,7.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className="w-3.5 h-3.5 text-stone-700">
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.35" />
      <polyline
        points="1.6,7.4 3.5,10.2 5.8,7.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NestedTesseractSvg({
  x,
  y,
  outer,
  active,
}: {
  x: number;
  y: number;
  outer: TetradicTesseractOuter;
  active: boolean;
}) {
  const outerSolid = outer === 'outer-solid';
  const stroke = active ? '#E5D7B8' : '#FBF9F5';
  const oDash = outerSolid ? undefined : '2.8 2.2';
  const iDash = outerSolid ? '2.2 1.8' : undefined;
  const s = 44;
  const ins = 13;
  const inner = s - ins * 2;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={active ? 1 : 0.78}>
      <rect
        x="0"
        y="0"
        width={s}
        height={s}
        fill="none"
        stroke={stroke}
        strokeWidth="1.35"
        strokeDasharray={oDash}
      />
      <rect
        x={ins}
        y={ins}
        width={inner}
        height={inner}
        fill="none"
        stroke={stroke}
        strokeWidth="1.25"
        strokeDasharray={iDash}
      />
      <line x1="0" y1="0" x2={ins} y2={ins} stroke={stroke} strokeWidth="0.9" strokeDasharray={oDash} />
      <line x1={s} y1="0" x2={s - ins} y2={ins} stroke={stroke} strokeWidth="0.9" strokeDasharray={oDash} />
      <line x1="0" y1={s} x2={ins} y2={s - ins} stroke={stroke} strokeWidth="0.9" strokeDasharray={oDash} />
      <line x1={s} y1={s} x2={s - ins} y2={s - ins} stroke={stroke} strokeWidth="0.9" strokeDasharray={oDash} />
    </g>
  );
}

function TetradicCenterSvg({
  spec,
  activeBranch,
}: {
  spec: TetradicDiagramSpecDec30;
  activeBranch: CanonicalCrossBranchDec13 | null;
}) {
  const vActive = activeBranch === 'arriba' || activeBranch === 'abajo';
  const hActive = activeBranch === 'izquierda' || activeBranch === 'derecha';
  return (
    <div className="bg-[#141716] border border-stone-800 rounded-md p-3 flex flex-col items-center justify-center gap-2 h-full min-h-[168px]">
      <svg
        viewBox="0 0 180 154"
        role="img"
        aria-label={`Centro de 4 teseractos de ${spec.diagramId}: vertical ${spec.centerVerticalOuter === 'outer-solid' ? 'exterior sólido' : 'exterior punteado'}, horizontal ${spec.centerHorizontalOuter === 'outer-solid' ? 'exterior sólido' : 'exterior punteado'}, sin rótulo central`}
        className="w-40 h-32"
      >
        <NestedTesseractSvg x={68} y={6} outer={spec.centerVerticalOuter} active={vActive} />
        <NestedTesseractSvg x={68} y={104} outer={spec.centerVerticalOuter} active={vActive} />
        <NestedTesseractSvg x={10} y={55} outer={spec.centerHorizontalOuter} active={hActive} />
        <NestedTesseractSvg x={126} y={55} outer={spec.centerHorizontalOuter} active={hActive} />
      </svg>
      <p className="font-mono text-[10px] text-stone-300 text-center leading-snug">
        {spec.diagramId} · sin rótulo central
        <br />
        V: {spec.centerVerticalOuter === 'outer-solid' ? 'ext. sól.' : 'ext. punt.'} · H:{' '}
        {spec.centerHorizontalOuter === 'outer-solid' ? 'ext. sól.' : 'ext. punt.'}
      </p>
    </div>
  );
}

function ArmStack({
  cards,
  branch,
  selectedCardId,
  matchesFilter,
  onSelect,
  compact,
}: {
  cards: TetradicCardDec30[];
  branch: CanonicalCrossBranchDec13;
  selectedCardId: number;
  matchesFilter: (c: TetradicCardDec30) => boolean;
  onSelect: (card: TetradicCardDec30) => void;
  compact: boolean;
}) {
  const sample = cards[0];
  if (!sample) return null;
  const isDirect = sample.chirality === 'directa';
  const isEvol = sample.phase === 'evolución';
  const armDimmed = !matchesFilter(sample);

  return (
    <div
      className={`border rounded-md overflow-hidden transition-opacity ${
        armDimmed ? 'opacity-30' : 'opacity-100'
      } ${isEvol ? 'border-[#8C6A1C]/45' : 'border-[#163832]/40'}`}
    >
      <div
        className={`${
          isEvol ? 'bg-[#8C6A1C]' : 'bg-[#163832]'
        } text-[#FBF9F5] px-2.5 py-1 flex items-center justify-between gap-2 text-[10.5px]`}
      >
        <span className="font-semibold capitalize">{branch}</span>
        <span className="font-mono text-[10px]">
          {isDirect ? 'directa' : 'especular'} · {POL_SYMBOL[sample.polarity]} ×4
        </span>
      </div>

      <div className={`bg-white p-2 space-y-1.5 ${compact ? '' : 'sm:p-2.5'}`}>
        {cards.map((card) => {
          const isSelected = card.cardId === selectedCardId;
          return (
            <button
              key={card.cardId}
              type="button"
              onClick={() => onSelect(card)}
              className={`w-full text-left rounded border px-2 py-1.5 transition-colors cursor-pointer ${
                isSelected
                  ? 'border-[#8C6A1C] bg-[#F3EFE6]/90 ring-1 ring-[#8C6A1C]/40'
                  : 'border-stone-200 bg-[#FBF9F5]/60 hover:bg-[#F3EFE6]/60'
              }`}
              aria-pressed={isSelected}
              title={`Tarjeta #${card.cardId} (${card.diagramId}, ${card.branch}, copia ${card.copyIndex}/4)`}
            >
              <div className="flex items-center justify-between gap-1 text-[10px] font-mono text-stone-500">
                <span>
                  #{card.cardId} · c{card.copyIndex}/4
                </span>
                <span className={card.phase === 'evolución' ? 'text-[#8C6A1C]' : 'text-[#163832]'}>
                  {card.phase}
                </span>
              </div>
              <div className="mt-1 grid grid-cols-3 items-center gap-1 text-center">
                <div className="text-[10.5px] font-mono font-semibold text-stone-900 leading-tight">
                  {card.leftSide}
                  <div className="text-[9px] font-normal text-stone-500">
                    {ROLE_FULL[card.leftRole]}
                  </div>
                </div>
                <div className="flex flex-col items-center">
                  <WireframeCubeSvg style={card.cubeStyle} />
                  <span className="font-mono text-[10px] font-semibold text-[#163832]">
                    {card.domain}
                  </span>
                </div>
                <div className="text-[10.5px] font-mono font-semibold text-stone-900 leading-tight">
                  {card.rightSide}
                  <div className="text-[9px] font-normal text-stone-500">
                    {ROLE_FULL[card.rightRole]}
                  </div>
                </div>
              </div>
              <div className="mt-1 pt-1 border-t border-stone-200/70 flex items-center justify-between text-[9.5px] font-mono text-stone-600">
                <span className="inline-flex items-center gap-1">
                  <PolarityGlyph polarity={card.polarity} />
                  {card.lineType === 'straight' ? 'recta' : 'bucle'}
                </span>
                <span>{isDirect ? 'ind→tot' : 'tot→ind'}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function CanonicalTetradicDec30View() {
  const [scope, setScope] = useState<TetradicScopeMode>('todos');
  const [filter, setFilter] = useState<TetradicFilterMode>('todas');
  const [selectedCardId, setSelectedCardId] = useState<number>(1);
  const [selectedPair, setSelectedPair] = useState<{
    term: MediatorTerm;
    domain: DomainLabel;
  } | null>({ term: 'universo', domain: 'materia' });
  const [negResult, setNegResult] = useState<ReturnType<
    typeof runCanonicalTetradicDec30NegativeControl
  > | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const inv = useMemo(() => verifyCanonicalTetradicDec30Invariants(), []);

  const currentCard = useMemo(
    () =>
      CANONICAL_TETRADIC_DEC30.find((c) => c.cardId === selectedCardId) ??
      CANONICAL_TETRADIC_DEC30[0],
    [selectedCardId]
  );

  const matchesFilter = (c: TetradicCardDec30) => {
    if (filter === 'todas') return true;
    if (filter === 'evolución' || filter === 'involución') return c.phase === filter;
    if (filter === 'directa' || filter === 'especular') return c.chirality === filter;
    return c.cubeStyle === filter;
  };

  const handleSelectCard = (card: TetradicCardDec30) => {
    setSelectedCardId(card.cardId);
    setSelectedPair({ term: card.term, domain: card.domain });
  };

  const visibleDiagrams = useMemo(() => {
    if (scope === 'D1' || scope === 'D2' || scope === 'D3' || scope === 'D4') {
      return TETRADIC_DIAGRAMS_DEC30.filter((d) => d.diagramId === scope);
    }
    return TETRADIC_DIAGRAMS_DEC30;
  }, [scope]);

  const pairOccurrences = useMemo(() => {
    if (!selectedPair) return [];
    return CANONICAL_TETRADIC_DEC30.filter(
      (c) => c.term === selectedPair.term && c.domain === selectedPair.domain
    );
  }, [selectedPair]);

  const renderDiagramCross = (spec: TetradicDiagramSpecDec30, compact: boolean) => {
    const getArm = (b: CanonicalCrossBranchDec13) =>
      CANONICAL_TETRADIC_DEC30.filter((c) => c.diagramId === spec.diagramId && c.branch === b);
    const activeBranch =
      currentCard.diagramId === spec.diagramId ? currentCard.branch : null;

    return (
      <div
        key={spec.diagramId}
        className="bg-[#F3EFE6]/45 border border-stone-200 rounded-md p-3.5 sm:p-4 space-y-3"
      >
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-200 pb-2.5">
          <div>
            <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C]">
              {spec.diagramId} ·{' '}
              {spec.pairGroup === 'cosmos-sintetico'
                ? 'Par cosmos–sintético (V sól. / H punt.)'
                : 'Par orgánico–reticular (V punt. / H sól.)'}
            </p>
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              {spec.title}
            </h3>
            <p className="font-mono text-[10px] text-stone-600 mt-0.5">
              H (evolución): {spec.horizontalTerm}–{spec.horizontalDomain} · V (involución):{' '}
              {spec.verticalTerm}–{spec.verticalDomain} · {spec.dimensions}
            </p>
          </div>
          <a
            href={spec.imageUrl}
            download={spec.downloadName}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3 h-3 shrink-0" />
            {spec.diagramId} ({spec.sizeLabel})
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch">
          <div className="lg:col-start-5 lg:col-span-4">
            <ArmStack
              cards={getArm('arriba')}
              branch="arriba"
              selectedCardId={selectedCardId}
              matchesFilter={matchesFilter}
              onSelect={handleSelectCard}
              compact={compact}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch">
          <div className="lg:col-span-4">
            <ArmStack
              cards={getArm('izquierda')}
              branch="izquierda"
              selectedCardId={selectedCardId}
              matchesFilter={matchesFilter}
              onSelect={handleSelectCard}
              compact={compact}
            />
          </div>
          <div className="lg:col-span-4">
            <TetradicCenterSvg spec={spec} activeBranch={activeBranch} />
          </div>
          <div className="lg:col-span-4">
            <ArmStack
              cards={getArm('derecha')}
              branch="derecha"
              selectedCardId={selectedCardId}
              matchesFilter={matchesFilter}
              onSelect={handleSelectCard}
              compact={compact}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch">
          <div className="lg:col-start-5 lg:col-span-4">
            <ArmStack
              cards={getArm('abajo')}
              branch="abajo"
              selectedCardId={selectedCardId}
              matchesFilter={matchesFilter}
              onSelect={handleSelectCard}
              compact={compact}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Cabecera de edición principal vigente */}
      <div className="bg-white border-2 border-[#163832]/35 rounded-md px-5 py-4 flex flex-col xl:flex-row xl:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#163832]">
            Edición Principal Vigente · Configuración Tetrádica Matricial (30 dic. 2026 · 4×16 = 64 tarjetas) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Cuatro diagramas cruciformes sin rótulo central (<strong>D1–D4</strong>) con{' '}
            <strong>4 copias idénticas por brazo</strong>. En conjunto trazan{' '}
            <strong>8 estados únicos</strong> de una <strong>sola clase de paridad (8/16)</strong>,{' '}
            <strong>16 enunciaciones dirigidas</strong> y <strong>64 inscripciones</strong>, con{' '}
            <strong>vector por sustrato</strong> (<span className="font-mono">{'{vacío, materia}'} = evolución</span>,{' '}
            <span className="font-mono">{'{real, virtual}'} = involución</span>), glifo por clase (
            <span className="font-mono">{'{universo, internet}'} = recta</span>,{' '}
            <span className="font-mono">{'{cuerpo, IA}'} = bucle</span>) y cubo por dominio (
            <StyleGlyph estilo="continuo" /> sólido / <StyleGlyph estilo="superpuesto" /> punteado).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2 shrink-0">
          <a
            href={DOCUMENT_META.tetradicSynthesisPngUrl}
            download={DOCUMENT_META.tetradicSynthesisPngDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Síntesis PNG ({TETRADIC_ANALYSIS_DEC30_META.synthesisSizeLabel})
          </a>
          <a
            href={DOCUMENT_META.tetradicAnalysisPdfUrl}
            download={DOCUMENT_META.tetradicAnalysisPdfDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Análisis PDF ({TETRADIC_ANALYSIS_DEC30_META.pdfPages} pp.)
          </a>
          <a
            href={DOCUMENT_META.tetradicAnalysisMdUrl}
            download={DOCUMENT_META.tetradicAnalysisMdDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Análisis MD ({TETRADIC_ANALYSIS_DEC30_META.mdLines} lín.)
          </a>
          <a
            href={DOCUMENT_META.pythonSuiteDec30Url}
            download={DOCUMENT_META.pythonSuiteDec30DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A1C] underline underline-offset-4 hover:text-[#163832] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Suite Python ({PYTHON_AUDIT_SUITE_DEC30_TETRADIC.lines} lín.)
          </a>
        </div>
      </div>

      {/* Cinta de redundancia y migración vectorial */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-5 bg-[#F3EFE6] border border-stone-200 rounded-md p-4 space-y-2">
          <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C] uppercase tracking-wide">
            Redundancia verificable
          </p>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs sm:text-sm font-semibold text-[#163832] tabular-nums">
            <span className="bg-white border border-stone-200 rounded px-2 py-1">8 estados</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 rounded px-2 py-1">
              16 enunciaciones
            </span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 rounded px-2 py-1">
              64 inscripciones
            </span>
          </div>
          <p className="text-[11.5px] text-stone-600 leading-relaxed">
            4 copias idénticas por brazo sin diferencia interna; equilibrio exacto{' '}
            <span className="font-mono tabular-nums">16→ · 16← · 16↺ · 16↻</span>,{' '}
            <span className="font-mono tabular-nums">32 evol. / 32 invol.</span> y{' '}
            <span className="font-mono tabular-nums">32 directa / 32 especular</span>.
          </p>
        </div>
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-4 space-y-2">
          <p className="font-mono text-[10.5px] font-semibold text-[#163832] uppercase tracking-wide">
            Ciclo de migración vectorial (3 asignaciones)
          </p>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
            <li className="border border-stone-200 rounded p-2.5 bg-[#FBF9F5]">
              <p className="font-mono text-[10px] text-stone-500">1 · 25 / 27 dic.</p>
              <p className="font-semibold text-stone-900 mt-0.5">Relación</p>
              <p className="text-[11px] text-stone-600">Par (término, dominio)</p>
            </li>
            <li className="border border-stone-200 rounded p-2.5 bg-[#FBF9F5]">
              <p className="font-mono text-[10px] text-stone-500">2 · 30 dic. mañana</p>
              <p className="font-semibold text-stone-900 mt-0.5">Término</p>
              <p className="text-[11px] text-stone-600">Clase del término</p>
            </li>
            <li className="border-2 border-[#8C6A1C]/50 rounded p-2.5 bg-[#F3EFE6]/70">
              <p className="font-mono text-[10px] text-[#8C6A1C] font-semibold">
                3 · 30 dic. tarde (vigente)
              </p>
              <p className="font-semibold text-[#163832] mt-0.5">Sustrato (dominio)</p>
              <p className="text-[11px] text-stone-700">
                vacío/materia = evol. · real/virtual = invol.
              </p>
            </li>
          </ol>
        </div>
      </div>

      {/* Barra de controles en dos filas: VISTA y FILTRO */}
      <div className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] font-semibold text-stone-500 uppercase tracking-wide w-12 shrink-0">
            Vista
          </span>
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Disposición Tetrádica Matricial 30 dic"
          >
            {(
              [
                { id: 'todos', label: '4 diagramas (64)' },
                { id: 'D1', label: 'D1 (15:25)' },
                { id: 'D2', label: 'D2 (17:04)' },
                { id: 'D3', label: 'D3 (17:39)' },
                { id: 'D4', label: 'D4 (15:16)' },
                { id: 'matriz', label: 'Matriz 4×4 de paridad (8/8)' },
                { id: 'laminas', label: 'Láminas originales + síntesis' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setScope(s.id)}
                aria-pressed={scope === s.id}
                className={`px-2.5 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors whitespace-nowrap ${
                  scope === s.id
                    ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                    : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">
          <span className="font-mono text-[10.5px] font-semibold text-stone-500 uppercase tracking-wide w-12 shrink-0">
            Filtro
          </span>
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filtrar 64 tarjetas"
          >
            {(
              [
                { id: 'todas', label: 'Todas (64)' },
                { id: 'evolución', label: 'Evolución (32)' },
                { id: 'involución', label: 'Involución (32)' },
                { id: 'directa', label: 'Directa (32)' },
                { id: 'especular', label: 'Especular (32)' },
                { id: 'solid', label: 'Sólido (32)' },
                { id: 'dotted', label: 'Punteado (32)' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`px-2.5 py-1 text-[11px] font-mono rounded border cursor-pointer transition-colors whitespace-nowrap ${
                  filter === f.id
                    ? 'bg-[#8C6A1C] text-[#FBF9F5] border-[#8C6A1C]'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vistas de diagramas D1–D4 */}
      {(scope === 'todos' ||
        scope === 'D1' ||
        scope === 'D2' ||
        scope === 'D3' ||
        scope === 'D4') && (
        <div className="space-y-6">
          {visibleDiagrams.map((spec) => renderDiagramCross(spec, scope === 'todos'))}
        </div>
      )}

      {/* Matriz interactiva 4×4 de paridad */}
      {scope === 'matriz' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Matriz 4×4 (término × dominio) — Sección diagonal y paridad 8/16
              </h3>
              <p className="text-xs text-stone-600 mt-0.5">
                Haz clic en cualquier celda para inspeccionar si pertenece a la mitad enunciada
                (×8 inscripciones) o a la mitad excluida por paridad (×0, inenunciable).
              </p>
            </div>
            <span className="font-mono text-xs text-[#8C6A1C] tabular-nums">
              8 presentes (×8 = 64) · 8 ausentes (×0)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-xs">
              <thead>
                <tr className="bg-[#163832] text-[#FBF9F5]">
                  <th className="text-left px-3 py-2 font-mono text-[11px] font-medium border border-[#163832]">
                    Término \ Dominio
                  </th>
                  {TETRADIC_DOMAIN_ORDER_DEC30.map((domain) => (
                    <th
                      key={domain}
                      className="px-3 py-2 font-mono text-[11px] font-medium border border-[#163832] text-center"
                    >
                      {domain}
                      <div className="text-[9.5px] text-[#E5D7B8] font-normal">
                        {expectedPhaseDec30(domain)} ·{' '}
                        {expectedCubeStyleDec30(domain) === 'solid' ? 'sólido' : 'punteado'}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TETRADIC_TERM_ORDER_DEC30.map((term) => (
                  <tr key={term}>
                    <th className="text-left px-3 py-2.5 bg-[#F3EFE6] border border-stone-200 font-mono font-semibold text-[#163832]">
                      {term}
                      <div className="text-[9.5px] font-normal text-stone-600">
                        {expectedLineTypeDec30(term) === 'straight' ? 'recta' : 'bucle'}
                      </div>
                    </th>
                    {TETRADIC_DOMAIN_ORDER_DEC30.map((domain) => {
                      const key = `${term}|${domain}`;
                      const present = EXPECTED_PRESENT_PAIRS_DEC30.has(key);
                      const isSel =
                        selectedPair?.term === term && selectedPair?.domain === domain;
                      const matchSpec = TETRADIC_DIAGRAMS_DEC30.find(
                        (s) =>
                          (s.horizontalTerm === term && s.horizontalDomain === domain) ||
                          (s.verticalTerm === term && s.verticalDomain === domain)
                      );
                      return (
                        <td key={key} className="border border-stone-200 p-1.5 text-center">
                          <button
                            type="button"
                            onClick={() => setSelectedPair({ term, domain })}
                            className={`w-full rounded px-2 py-2.5 transition-colors cursor-pointer ${
                              present
                                ? isSel
                                  ? 'bg-[#163832] text-[#FBF9F5] ring-2 ring-[#8C6A1C]'
                                  : 'bg-[#FBF9F5] text-[#163832] hover:bg-[#F3EFE6]'
                                : isSel
                                  ? 'bg-stone-200 text-stone-900 ring-2 ring-[#8C6A1C]'
                                  : 'bg-stone-50 text-stone-400 hover:bg-stone-100'
                            }`}
                          >
                            <div className="font-mono text-xs font-semibold tabular-nums">
                              {present ? '×8 presente' : '×0 ausente'}
                            </div>
                            <div
                              className={`font-mono text-[10px] mt-0.5 ${
                                present
                                  ? isSel
                                    ? 'text-[#E5D7B8]'
                                    : 'text-[#8C6A1C]'
                                  : 'text-stone-400'
                              }`}
                            >
                              {present && matchSpec
                                ? `${matchSpec.diagramId} · ${
                                    matchSpec.horizontalTerm === term &&
                                    matchSpec.horizontalDomain === domain
                                      ? 'eje H'
                                      : 'eje V'
                                  }`
                                : 'otra paridad'}
                            </div>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedPair && (
            <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 text-xs space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-mono font-semibold text-[#163832]">
                  Par seleccionado: {selectedPair.term}–{selectedPair.domain}
                </p>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    EXPECTED_PRESENT_PAIRS_DEC30.has(
                      `${selectedPair.term}|${selectedPair.domain}`
                    )
                      ? 'text-[#163832]'
                      : 'text-[#8C6A1C]'
                  }`}
                >
                  {EXPECTED_PRESENT_PAIRS_DEC30.has(
                    `${selectedPair.term}|${selectedPair.domain}`
                  )
                    ? 'Clase enunciada (×8 inscripciones)'
                    : 'Clase excluida / inenunciable (×0)'}
                </span>
              </div>
              {pairOccurrences.length > 0 ? (
                <div className="space-y-1.5 text-stone-700 leading-relaxed">
                  <p>
                    Presente en <strong>{pairOccurrences[0].diagramId}</strong> (eje{' '}
                    <span className="font-mono">{pairOccurrences[0].axis}</span>), con fase{' '}
                    <span className="font-mono">{pairOccurrences[0].phase}</span>, cubo{' '}
                    <span className="font-mono">
                      {pairOccurrences[0].cubeStyle === 'solid' ? 'sólido' : 'punteado'}
                    </span>{' '}
                    y línea{' '}
                    <span className="font-mono">
                      {pairOccurrences[0].lineType === 'straight' ? 'recta' : 'bucle'}
                    </span>
                    : 4 copias directas (<span className="font-mono">ind→tot</span>) y 4
                    especulares (<span className="font-mono">tot→ind</span>).
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {pairOccurrences.map((occ) => (
                      <button
                        key={occ.cardId}
                        type="button"
                        onClick={() => {
                          setSelectedCardId(occ.cardId);
                          setScope(occ.diagramId);
                        }}
                        className="font-mono text-[10.5px] px-2 py-1 rounded border border-stone-300 bg-white hover:bg-[#F3EFE6] cursor-pointer"
                      >
                        #{occ.cardId} {occ.branch} c{occ.copyIndex} {POL_SYMBOL[occ.polarity]}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-stone-600 leading-relaxed">
                  Esta combinación no aparece en ninguno de los cuatro diagramas (D1–D4). Pertenece
                  a la clase de paridad complementaria{' '}
                  <span className="font-mono">
                    {'{universo, IA}×{vacío, real} ∪ {cuerpo, internet}×{materia, virtual}'}
                  </span>
                  , ausente por recuento pese a las expresiones de «cuatripartición completa» en la
                  glosa PDF/PNG (ver <strong>E-19</strong>).
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {/* Láminas originales D1–D4 + síntesis PNG */}
      {scope === 'laminas' && (
        <div className="space-y-5">
          <figure className="bg-white border border-stone-200 rounded-md p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <figcaption className="font-semibold text-[#163832]">
                Epistemología del Diagrama Tetrádico — Lámina de síntesis (PNG · 2720×1530 px · glosa, ver E-19)
              </figcaption>
              <a
                href={DOCUMENT_META.tetradicSynthesisPngUrl}
                download={DOCUMENT_META.tetradicSynthesisPngDownloadName}
                className="inline-flex items-center gap-1 font-medium text-[#163832] underline underline-offset-4"
              >
                <Download className="w-3.5 h-3.5 shrink-0" />
                Descargar PNG ({TETRADIC_ANALYSIS_DEC30_META.synthesisSizeLabel})
              </a>
            </div>
            <div className="bg-[#141716] rounded p-2 flex justify-center">
              {!imgErrors.synthesis ? (
                <img
                  src={DOCUMENT_META.tetradicSynthesisPngUrl}
                  alt="Epistemología del Diagrama Tetrádico — lámina de síntesis (30 dic. 2026)"
                  onError={() => setImgErrors((p) => ({ ...p, synthesis: true }))}
                  className="max-h-[540px] w-auto object-contain rounded"
                />
              ) : (
                <p className="text-xs text-stone-300 py-8">No se pudo cargar la lámina de síntesis.</p>
              )}
            </div>
          </figure>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TETRADIC_DIAGRAMS_DEC30.map((spec) => (
              <figure
                key={spec.diagramId}
                className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <figcaption className="font-semibold text-[#163832]">
                    {spec.diagramId} · {spec.title}
                  </figcaption>
                  <a
                    href={spec.imageUrl}
                    download={spec.downloadName}
                    className="inline-flex items-center gap-1 font-medium text-[#163832] underline underline-offset-4"
                  >
                    <Download className="w-3 h-3 shrink-0" />
                    {spec.sizeLabel}
                  </a>
                </div>
                <div className="bg-[#141716] rounded p-2 flex justify-center">
                  {!imgErrors[spec.diagramId] ? (
                    <img
                      src={spec.imageUrl}
                      alt={`Diagrama Tetrádico ${spec.diagramId}: ${spec.title}`}
                      onError={() =>
                        setImgErrors((p) => ({ ...p, [spec.diagramId]: true }))
                      }
                      className="max-h-[420px] w-auto object-contain rounded"
                    />
                  ) : (
                    <p className="text-xs text-stone-300 py-8">
                      No se pudo cargar la lámina {spec.diagramId}.
                    </p>
                  )}
                </div>
                <p className="font-mono text-[10px] text-stone-500">
                  {spec.dimensions} · {spec.sizeBytes} · SHA-256 {spec.sha256Prefix} · MD5{' '}
                  {spec.md5Prefix}
                </p>
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Verificación en vivo T5-a..T5-f */}
      <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-base font-semibold text-[#163832] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#163832]" />
              Verificación en vivo de invariantes (T5-a..T5-f · 30 dic. 2026)
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">
              Ejecutada en navegador sobre el mismo modelo que valida{' '}
              <span className="font-mono">suite_validacion_tetradica_30dic2026.py</span> (480 lín.).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNegResult(runCanonicalTetradicDec30NegativeControl())}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#163832] text-[#FBF9F5] rounded hover:bg-[#1E4A42] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Play className="w-3.5 h-3.5 shrink-0" />
            Ejecutar control negativo T5-f
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          {[
            {
              code: 'T5-a',
              label: 'Transcripción 64/64',
              ok: inv.t5aTranscriptionOk,
              detail: `${inv.diagramsCount} diagramas × 4 brazos × 4 copias = ${inv.totalCards} tarjetas`,
            },
            {
              code: 'T5-b',
              label: 'Glifo, cubo y vector por sustrato',
              ok: inv.t5bLocalLawsOk,
              detail: 'recta/bucle, sólido/punteado, {vacío, materia}=evol.',
            },
            {
              code: 'T5-c',
              label: 'Copias idénticas y espejo quiral',
              ok: inv.t5cMirrorRedundancyOk,
              detail: '4 copias sin diferencia · sin rótulo central',
            },
            {
              code: 'T5-d',
              label: 'Paridad exacta 8/16',
              ok: inv.t5dParitySectionOk,
              detail: `${inv.distinctStates} presentes (×8) · ${inv.absentPairs.length} ausentes (×0)`,
            },
            {
              code: 'T5-e',
              label: 'Equilibrio e inversión central',
              ok: inv.t5eBalanceGeometryOk,
              detail: `${inv.polarityCounts['->']}→ · ${inv.polarityCounts['<-']}← · ${inv.polarityCounts.ccw}↺ · ${inv.polarityCounts.cw}↻`,
            },
            {
              code: 'T5-f',
              label: 'Control negativo exhaustivo',
              ok: negResult ? negResult.passed : true,
              detail: negResult
                ? `${negResult.detectedMutations}/${negResult.totalMutations} mut. · ${negResult.detectedSwaps}/${negResult.totalSwaps} intercambios`
                : 'Pulsa el botón para verificar 768 + 1.920 casos',
            },
          ].map((row) => (
            <div
              key={row.code}
              className="border border-stone-200 rounded p-3 bg-[#FBF9F5] space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#163832]">
                  <span className="font-mono text-[#8C6A1C] mr-1.5">{row.code}</span>
                  {row.label}
                </span>
                <span
                  className={`font-mono text-[10.5px] font-semibold ${
                    row.code === 'T5-f' && !negResult
                      ? 'text-stone-500'
                      : row.ok
                        ? 'text-[#163832]'
                        : 'text-[#B91C1C]'
                  }`}
                >
                  {row.code === 'T5-f' && !negResult ? 'PEND.' : row.ok ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <p className="font-mono text-[10.5px] text-stone-600 tabular-nums">{row.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Nota crítica E-19 */}
      <div className="bg-[#F3EFE6]/70 border border-[#8C6A1C]/40 rounded-md px-5 py-4 text-xs text-stone-700 leading-relaxed space-y-1">
        <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
          Nota de trazabilidad y delimitación crítica · E-19
        </p>
        <p>
          El PDF de análisis (5 pp.) y la lámina de síntesis PNG describen la configuración como
          «cuatripartición completa» y «permutación metódica» sin registrar tres hechos verificados
          por recuento: (1) faltan <strong>8/16 combinaciones</strong> (mitad de paridad excluida),
          (2) cada brazo repite <strong>4 copias idénticas</strong> sin diferencia interna y (3) el{' '}
          <strong>vector migró al sustrato</strong> ({'{vacío, materia}'} = evolución,{' '}
          {'{real, virtual}'} = involución). Además emplean vocabulario externo no asumido por el
          núcleo formal. Ver detalle completo en{' '}
          <a
            href="#fe-de-erratas"
            className="font-medium text-[#163832] underline underline-offset-4"
          >
            Fe de erratas (E-19)
          </a>
          .
        </p>
      </div>
    </div>
  );
}
