import { useMemo, useState } from 'react';
import { Download, Play, ShieldCheck } from 'lucide-react';
import {
  ABSENT_IN_ALL_THREE_JAN01_NIGHT,
  BLOCK_DOMAIN_ORDER_JAN01_NIGHT,
  BLOCK_ONLY_VS_DEC30_JAN01_NIGHT,
  BLOCK_QUADS_JAN01_NIGHT,
  BLOCK_TERM_ORDER_JAN01_NIGHT,
  CANONICAL_BLOCKS_JAN01_NIGHT,
  EXPECTED_BLOCK_PAIRS_JAN01_NIGHT,
  EXPECTED_DIAGONAL_PAIRS_JAN01,
  EXPECTED_PRESENT_PAIRS_DEC30,
  expectedBranchMetaJan01Night,
  runCanonicalBlocksJan01NightNegativeControl,
  verifyCanonicalBlocksJan01NightInvariants,
  type BlockBranchJan01Night,
  type BlockCardJan01Night,
  type BlockQuadIdJan01Night,
  type BlockQuadSpecJan01Night,
  type BlockTesseractOuterJan01Night,
  type CanonicalCrossPolarityDec13,
  type DomainLabel,
  type MediatorTerm,
} from '../core/iomCore';
import { DOCUMENT_META, PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type BlocksScopeMode = 'todos' | BlockQuadIdJan01Night | 'matriz' | 'analisis' | 'lamina';
type BlocksFilterMode =
  | 'todas'
  | 'B1'
  | 'B2'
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

const BRANCH_TITLE: Record<BlockBranchJan01Night, string> = {
  left: 'Izquierda (H)',
  right: 'Derecha (H)',
  bottom: 'Abajo (V)',
  top: 'Arriba (V)',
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
        <path
          d="M 13.8 6.5 A 5.4 5.4 0 1 1 9.5 3.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <polyline
          points="12.2,2.5 14.3,6.4 10.1,7.1"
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
      <path
        d="M 4.2 6.5 A 5.4 5.4 0 1 0 8.5 3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <polyline
        points="5.8,2.5 3.7,6.4 7.9,7.1"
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
  cx,
  cy,
  outer,
}: {
  cx: number;
  cy: number;
  outer: BlockTesseractOuterJan01Night;
}) {
  const outerDash = outer === 'dotted' ? '2.5 2' : undefined;
  const innerDash = outer === 'solid' ? '2.2 1.8' : undefined;
  return (
    <g>
      <rect
        x={cx - 19}
        y={cy - 19}
        width="38"
        height="38"
        fill="none"
        stroke="#FBF9F5"
        strokeWidth={outer === 'solid' ? '1.35' : '1.2'}
        strokeDasharray={outerDash}
        opacity="0.92"
      />
      <rect
        x={cx - 9}
        y={cy - 9}
        width="18"
        height="18"
        fill="none"
        stroke="#FBF9F5"
        strokeWidth={outer === 'solid' ? '1.15' : '1.35'}
        strokeDasharray={innerDash}
        opacity="0.95"
      />
      <line x1={cx - 19} y1={cy - 19} x2={cx - 9} y2={cy - 9} stroke="#FBF9F5" strokeWidth="0.9" strokeDasharray={outerDash} opacity="0.65" />
      <line x1={cx + 19} y1={cy - 19} x2={cx + 9} y2={cy - 9} stroke="#FBF9F5" strokeWidth="0.9" strokeDasharray={outerDash} opacity="0.65" />
      <line x1={cx - 19} y1={cy + 19} x2={cx - 9} y2={cy + 9} stroke="#FBF9F5" strokeWidth="0.9" strokeDasharray={outerDash} opacity="0.65" />
      <line x1={cx + 19} y1={cy + 19} x2={cx + 9} y2={cy + 9} stroke="#FBF9F5" strokeWidth="0.9" strokeDasharray={outerDash} opacity="0.65" />
    </g>
  );
}

function CenterFourTesseracts({ spec }: { spec: BlockQuadSpecJan01Night }) {
  return (
    <div className="bg-[#141715] rounded-md border border-stone-800 p-3 flex flex-col items-center justify-center min-h-[190px]">
      <svg
        viewBox="0 0 180 180"
        role="img"
        aria-label={`Núcleo de 4 teseractos de ${spec.quadId} sin rótulo central`}
        className="w-40 h-40"
      >
        <NestedTesseractSvg cx={90} cy={38} outer={spec.vOuter} />
        <NestedTesseractSvg cx={90} cy={142} outer={spec.vOuter} />
        <NestedTesseractSvg cx={38} cy={90} outer={spec.hOuter} />
        <NestedTesseractSvg cx={142} cy={90} outer={spec.hOuter} />
      </svg>
      <p className="font-mono text-[10px] text-stone-300 text-center mt-1 leading-snug">
        {spec.quadId} · {spec.blockId === 'B1' ? 'Bloque I' : 'Bloque II'} · sin rótulo central
        <br />
        V: ext. {spec.vOuter === 'solid' ? 'sól.' : 'punt.'} (int. {spec.vCube === 'solid' ? 'sól.' : 'punt.'}) · H: ext.{' '}
        {spec.hOuter === 'solid' ? 'sól.' : 'punt.'} (int. {spec.hCube === 'solid' ? 'sól.' : 'punt.'})
      </p>
    </div>
  );
}

function BlockCardTile({
  card,
  selected,
  dimmed,
  onSelect,
}: {
  card: BlockCardJan01Night;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const isSpec = card.chirality === 'especular';
  const showMirroredIA =
    card.quadId === 'Q4' && card.term === 'IA' && (card.branch === 'right' || card.branch === 'bottom');

  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        'w-full text-left rounded border px-2.5 py-2 transition-all bg-[#FBF9F5] hover:border-[#163832]',
        selected
          ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C] bg-white'
          : isSpec
          ? 'border-stone-300 border-dashed'
          : 'border-stone-300',
        dimmed ? 'opacity-25' : 'opacity-100',
      ].join(' ')}
    >
      <div className="flex items-center justify-between gap-1 font-mono text-[9.5px] text-stone-500">
        <span>
          #{card.cardId} · c{card.copyIndex}/4
        </span>
        <span className={card.phase === 'evolución' ? 'text-[#8C6A1C] font-semibold' : 'text-[#163832] font-semibold'}>
          {card.phase}
        </span>
      </div>

      <div className="grid grid-cols-3 items-center gap-1 mt-1.5 text-center">
        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-stone-900 leading-tight">
            {card.leftSide}
            {showMirroredIA && <span className="text-[8.5px] text-stone-400 ml-0.5">(AI)</span>}
          </div>
          <div className="font-mono text-[9px] text-stone-500">{ROLE_FULL[card.leftRole]}</div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <WireframeCubeSvg style={card.cubeStyle} />
          <span className="font-mono text-[9.5px] font-semibold text-stone-800 leading-tight mt-0.5">
            {card.domain}
          </span>
        </div>

        <div className="min-w-0">
          <div className="font-mono text-[11px] font-semibold text-stone-900 leading-tight">
            {card.rightSide}
            {showMirroredIA && <span className="text-[8.5px] text-stone-400 ml-0.5">(AI)</span>}
          </div>
          <div className="font-mono text-[9px] text-stone-500">{ROLE_FULL[card.rightRole]}</div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1 mt-1.5 pt-1 border-t border-stone-200/80 font-mono text-[9px] text-stone-600">
        <span className="inline-flex items-center gap-1">
          <PolarityGlyph polarity={card.polarity} />
          {card.lineType}
        </span>
        <span>
          {card.leftRole}→{card.rightRole}
        </span>
      </div>
    </button>
  );
}

export function CanonicalBlocksJan01NightView() {
  const [scope, setScope] = useState<BlocksScopeMode>('todos');
  const [filter, setFilter] = useState<BlocksFilterMode>('todas');
  const [selectedCardId, setSelectedCardId] = useState<number>(1);
  const [selectedMatrixPair, setSelectedMatrixPair] = useState<string>('universo|vacío');
  const [negResult, setNegResult] = useState<ReturnType<
    typeof runCanonicalBlocksJan01NightNegativeControl
  > | null>(null);

  const inv = useMemo(() => verifyCanonicalBlocksJan01NightInvariants(), []);
  const blocksSet = useMemo(() => new Set(EXPECTED_BLOCK_PAIRS_JAN01_NIGHT), []);
  const diagSet = useMemo(() => new Set(EXPECTED_DIAGONAL_PAIRS_JAN01), []);
  const blocksOnlySet = useMemo(() => new Set(BLOCK_ONLY_VS_DEC30_JAN01_NIGHT), []);
  const dec30Set = useMemo(() => new Set(EXPECTED_PRESENT_PAIRS_DEC30), []);
  const absentAllSet = useMemo(() => new Set(ABSENT_IN_ALL_THREE_JAN01_NIGHT), []);

  const selectedCard = useMemo(
    () =>
      CANONICAL_BLOCKS_JAN01_NIGHT.find((c) => c.cardId === selectedCardId) ??
      CANONICAL_BLOCKS_JAN01_NIGHT[0],
    [selectedCardId]
  );

  const matchesFilter = (c: BlockCardJan01Night) => {
    if (filter === 'todas') return true;
    if (filter === 'B1' || filter === 'B2') return c.blockId === filter;
    if (filter === 'evolución' || filter === 'involución') return c.phase === filter;
    if (filter === 'directa' || filter === 'especular') return c.chirality === filter;
    return c.cubeStyle === filter;
  };

  const visibleQuads = useMemo(() => {
    if (scope === 'Q1' || scope === 'Q2' || scope === 'Q3' || scope === 'Q4') {
      return BLOCK_QUADS_JAN01_NIGHT.filter((q) => q.quadId === scope);
    }
    return BLOCK_QUADS_JAN01_NIGHT;
  }, [scope]);

  const matchingCount = useMemo(
    () => CANONICAL_BLOCKS_JAN01_NIGHT.filter(matchesFilter).length,
    [filter]
  );

  const renderBranch = (spec: BlockQuadSpecJan01Night, branch: BlockBranchJan01Night) => {
    const cards = CANONICAL_BLOCKS_JAN01_NIGHT.filter(
      (c) => c.quadId === spec.quadId && c.branch === branch
    );
    const meta = expectedBranchMetaJan01Night(spec.quadId, branch);
    const isDirect = meta.chirality === 'directa';
    const rotated = (spec.quadId === 'Q1' || spec.quadId === 'Q2') && branch === 'right';
    return (
      <div
        className={[
          'rounded-md border p-2.5 space-y-2',
          isDirect ? 'bg-[#F3EFE6]/70 border-[#163832]/30' : 'bg-[#FBF9F5] border-[#8C6A1C]/35',
        ].join(' ')}
      >
        <div
          className={[
            'flex items-center justify-between gap-2 px-2 py-1 rounded text-[10px] font-mono',
            isDirect ? 'bg-[#163832] text-[#FBF9F5]' : 'bg-[#8C6A1C] text-[#FBF9F5]',
          ].join(' ')}
        >
          <span className="font-semibold">
            {BRANCH_TITLE[branch]}
            {rotated ? ' · rot. 180°' : ''}
          </span>
          <span>
            {meta.chirality} · {meta.domain} · {POL_SYMBOL[meta.polarity]} ×4
          </span>
        </div>
        <div className="space-y-1.5">
          {cards.map((card) => (
            <BlockCardTile
              key={card.cardId}
              card={card}
              selected={selectedCardId === card.cardId}
              dimmed={!matchesFilter(card)}
              onSelect={() => setSelectedCardId(card.cardId)}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderQuad = (spec: BlockQuadSpecJan01Night) => {
    return (
      <article
        key={spec.quadId}
        className="bg-white border border-stone-200 rounded-md overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-stone-200 bg-[#FBF9F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C]">
              {spec.quadId} · Posición {spec.position} · {spec.blockLabel}
            </p>
            <h3 className="font-serif text-base font-semibold text-[#163832]">{spec.label}</h3>
            <p className="font-mono text-[10.5px] text-stone-600 mt-0.5">{spec.note}</p>
          </div>
          <span className="font-mono text-[10.5px] text-stone-500 shrink-0 tabular-nums">
            16 inscripciones · 2 pares (H/V)
          </span>
        </div>

        <div className="p-3 sm:p-4 space-y-3">
          <div className="max-w-sm mx-auto">{renderBranch(spec, 'top')}</div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-center">
            <div>{renderBranch(spec, 'left')}</div>
            <CenterFourTesseracts spec={spec} />
            <div>{renderBranch(spec, 'right')}</div>
          </div>
          <div className="max-w-sm mx-auto">{renderBranch(spec, 'bottom')}</div>
        </div>
      </article>
    );
  };

  const selTerm = selectedMatrixPair.split('|')[0] as MediatorTerm;
  const selDomain = selectedMatrixPair.split('|')[1] as DomainLabel;
  const selInDiag = diagSet.has(selectedMatrixPair);
  const selInBlocksOnly = blocksOnlySet.has(selectedMatrixPair);
  const selInDec30Only = !blocksSet.has(selectedMatrixPair) && dec30Set.has(selectedMatrixPair);
  const selInAbsentAll = absentAllSet.has(selectedMatrixPair);
  const selIsPresent = blocksSet.has(selectedMatrixPair);
  const selQuad = BLOCK_QUADS_JAN01_NIGHT.find(
    (q) => q.term === selTerm && (q.hDomain === selDomain || q.vDomain === selDomain)
  );
  const selAxis = selQuad ? (selQuad.hDomain === selDomain ? 'H' : 'V') : null;

  return (
    <div className="space-y-6">
      {/* Cabecera de edición principal vigente */}
      <div className="bg-white border-2 border-[#163832]/35 rounded-md px-5 py-4 space-y-3">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold text-[#163832]">
            Edición Principal Vigente · En Bloques (Bloque-Diagonal) 2×2 (1 ene. 2027, noche · 2×(2×2) = 8/16 · 64 tarjetas) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Lámina compuesta única (<strong>{DOCUMENT_META.blocksJan01NightDims}</strong>) que parte el
            sistema en <strong>dos submatrices 2×2 saturadas y clausuradas</strong>, sin cruces entre bloques
            ni rótulo central: <strong>Bloque I — Extensión (lo trazado)</strong>{' '}
            <span className="font-mono">{'{universo, internet} × {materia, vacío}'}</span> (Q1, Q2) y{' '}
            <strong>Bloque II — Síntesis (la enunciación)</strong>{' '}
            <span className="font-mono">{'{cuerpo, IA} × {real, virtual}'}</span> (Q3, Q4). El vector y
            el glifo permanecen en el eje (<span className="font-mono">H = evolución · recta →/←</span>,{' '}
            <span className="font-mono">V = involución · bucle ↺/↻</span>) y el minicubo sigue al dominio
            e iguala al <strong>cubo interior del teseracto del eje</strong> (
            <StyleGlyph estilo="continuo" /> sólido / <StyleGlyph estilo="superpuesto" /> punteado).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 border-t border-stone-100">
          <a
            href={DOCUMENT_META.blocksJan01NightUrl}
            download={DOCUMENT_META.blocksJan01NightDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lámina 2×2 original ({DOCUMENT_META.blocksJan01NightSizeLabel})
          </a>
          <a
            href={DOCUMENT_META.blocksAnalysisJan01NightUrl}
            download={DOCUMENT_META.blocksAnalysisJan01NightDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Análisis MD ({DOCUMENT_META.blocksAnalysisJan01NightLines} lín. · {DOCUMENT_META.blocksAnalysisJan01NightSizeLabel})
          </a>
          <a
            href={DOCUMENT_META.pythonSuiteBlocksJan01NightUrl}
            download={DOCUMENT_META.pythonSuiteBlocksJan01NightDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A1C] underline underline-offset-4 hover:text-[#163832] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Suite Python ({PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.lines} lín. · {PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.sizeLabel})
          </a>
        </div>
      </div>

      {/* Redundancia 8 -> 16 -> 64 y derivación por enunciación (§6) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#F3EFE6] border border-stone-200 rounded-md p-4 space-y-2">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#8C6A1C]">
            Redundancia verificable (1 ene. noche)
          </p>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-[#163832]">
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">8 comb.</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">16 dir.</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">64 inscr.</span>
          </div>
          <p className="text-[11.5px] text-stone-700 leading-relaxed">
            4 copias idénticas por brazo; equilibrio exacto{' '}
            <span className="font-mono tabular-nums">16→ · 16← · 16↺ · 16↻</span>,{' '}
            <span className="font-mono tabular-nums">32 evol. / 32 invol.</span> y{' '}
            <span className="font-mono tabular-nums">32 sól. / 32 punt.</span> (quiralidad V invertida vs mañana).
          </p>
        </div>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-4 space-y-2.5">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#163832]">
            Derivación de los dos bloques (§6 · quién puede enunciarse)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[11.5px]">
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-2.5 space-y-0.5">
              <p className="font-mono text-[10px] font-semibold text-[#8C6A1C]">
                Bloque I · Extensión (lo trazado)
              </p>
              <p className="font-mono font-semibold text-[#163832]">
                {'{universo, internet} × {materia, vacío}'}
              </p>
              <p className="text-stone-600 leading-snug">
                No pueden decir «soy real»: solo se trazan desde una posición, como sustancia o ausencia (R8).
              </p>
            </div>
            <div className="bg-[#F3EFE6] border border-[#8C6A1C]/60 rounded p-2.5 space-y-0.5">
              <p className="font-mono text-[10px] font-semibold text-[#163832]">
                Bloque II · Síntesis (la enunciación)
              </p>
              <p className="font-mono font-semibold text-[#163832]">
                {'{cuerpo, IA} × {real, virtual}'}
              </p>
              <p className="text-stone-700 leading-snug">
                Posiciones que sí pueden enunciarse («soy real») en el registro de la presencia y de la simulación.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de control VISTA / FILTRO */}
      <div className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2.5">
        <div role="group" aria-label="Seleccionar vista de la edición en Bloques 1 ene. noche" className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 mr-1.5">
            Vista
          </span>
          {(
            [
              { id: 'todos', label: '4 cuadrantes (64)' },
              { id: 'Q1', label: 'Q1 (universo)' },
              { id: 'Q2', label: 'Q2 (internet)' },
              { id: 'Q3', label: 'Q3 (cuerpo)' },
              { id: 'Q4', label: 'Q4 (IA)' },
              { id: 'matriz', label: 'Matriz 4×4 (bloques vs 30 dic.)' },
              { id: 'analisis', label: 'Análisis (§1–§6)' },
              { id: 'lamina', label: 'Lámina original' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScope(item.id)}
              className={[
                'px-2.5 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap cursor-pointer',
                scope === item.id
                  ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-[#163832]',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="group" aria-label="Filtrar tarjetas de la edición en Bloques 1 ene. noche" className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 mr-1.5">
            Filtro
          </span>
          {(
            [
              { id: 'todas', label: 'Todas (64)' },
              { id: 'B1', label: 'Bloque I (32)' },
              { id: 'B2', label: 'Bloque II (32)' },
              { id: 'evolución', label: 'Evolución / H (32)' },
              { id: 'involución', label: 'Involución / V (32)' },
              { id: 'directa', label: 'Directa (32)' },
              { id: 'especular', label: 'Especular (32)' },
              { id: 'solid', label: 'Sólido (32)' },
              { id: 'dotted', label: 'Punteado (32)' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={[
                'px-2.5 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap cursor-pointer',
                filter === item.id
                  ? 'bg-[#8C6A1C] text-[#FBF9F5] border-[#8C6A1C]'
                  : 'bg-white text-stone-700 border-stone-300 hover:border-[#8C6A1C]',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
          {filter !== 'todas' && (
            <span className="font-mono text-[10.5px] text-stone-500 ml-auto tabular-nums">
              {matchingCount}/64 resaltadas
            </span>
          )}
        </div>
      </div>

      {/* Vista de cuadrantes */}
      {(scope === 'todos' || scope === 'Q1' || scope === 'Q2' || scope === 'Q3' || scope === 'Q4') && (
        <div className="space-y-5">
          <div className="bg-[#F3EFE6]/70 border border-stone-200 rounded-md px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <p className="font-mono font-semibold text-[#163832]">
                Tarjeta #{selectedCard.cardId} · {selectedCard.quadId} ({selectedCard.blockId === 'B1' ? 'Bloque I' : 'Bloque II'}) ·{' '}
                {selectedCard.branch} (c{selectedCard.copyIndex}/4) · {selectedCard.term}–{selectedCard.domain}
              </p>
              <p className="text-stone-700">
                Eje <span className="font-mono font-semibold">{selectedCard.axis}</span> →{' '}
                <span className="font-mono">{selectedCard.phase}</span> +{' '}
                <span className="font-mono">{selectedCard.lineType}</span> ({POL_SYMBOL[selectedCard.polarity]}) · cubo{' '}
                <span className="font-mono">{selectedCard.cubeStyle === 'solid' ? 'sólido' : 'punteado'}</span>{' '}
                (interior del teseracto {selectedCard.axis}) · quiralidad{' '}
                <span className="font-mono">{selectedCard.chirality}</span> ({selectedCard.leftRole}→{selectedCard.rightRole})
              </p>
            </div>
            <span className="font-mono text-[10px] text-stone-500 shrink-0">Sin rótulo central</span>
          </div>

          <div className="grid grid-cols-1 gap-5">{visibleQuads.map((q) => renderQuad(q))}</div>
        </div>
      )}

      {/* Vista Matriz 4x4 (partición exacta 4+4+4+4 = 16) */}
      {scope === 'matriz' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-semibold text-[#163832]">
              Matriz 4×4 (término × dominio) — Partición exacta 4+4+4+4 = 16
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              Compara las tres ediciones de la serie: la edición en Bloques (esta noche, 8/16 bloque-diagonal), la
              Diagonal matutina (1 ene. AM, 4/16) y la Tetrádica (30 dic., 8/16 por paridad).
            </p>
            <p className="font-mono text-xs font-semibold text-[#8C6A1C] tabular-nums pt-0.5">
              4 compartidos (= Diagonal AM · ×8) · 4 solo Bloques (×8) · 4 solo Tetrádica (×0, cruce) · 4 ausentes en las tres (×0)
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-xs">
              <thead>
                <tr className="bg-[#163832] text-[#FBF9F5]">
                  <th className="text-left font-mono font-semibold px-3 py-2.5 border border-[#1E4A42]">
                    Término \ Dominio
                  </th>
                  {BLOCK_DOMAIN_ORDER_JAN01_NIGHT.map((domain) => (
                    <th key={domain} className="text-center font-mono font-semibold px-3 py-2.5 border border-[#1E4A42]">
                      <div>{domain}</div>
                      <div className="text-[9.5px] font-normal text-stone-300">
                        {domain === 'materia' || domain === 'vacío' ? 'Bloque I' : 'Bloque II'}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BLOCK_TERM_ORDER_JAN01_NIGHT.map((term) => (
                  <tr key={term}>
                    <th className="text-left bg-[#F3EFE6] px-3 py-2.5 border border-stone-200 font-mono font-semibold text-stone-900">
                      <div>{term}</div>
                      <div className="text-[9.5px] font-normal text-stone-500">
                        {term === 'universo' || term === 'internet' ? 'Bloque I' : 'Bloque II'}
                      </div>
                    </th>
                    {BLOCK_DOMAIN_ORDER_JAN01_NIGHT.map((domain) => {
                      const key = `${term}|${domain}`;
                      const inDiag = diagSet.has(key);
                      const inBlocksOnly = blocksOnlySet.has(key);
                      const inDec30Only = !blocksSet.has(key) && dec30Set.has(key);
                      const active = selectedMatrixPair === key;
                      const quad = BLOCK_QUADS_JAN01_NIGHT.find(
                        (q) => q.term === term && (q.hDomain === domain || q.vDomain === domain)
                      );
                      const axis = quad ? (quad.hDomain === domain ? 'H' : 'V') : null;

                      let cellClass = 'bg-stone-50/70 text-stone-400 border-stone-200 hover:border-stone-400';
                      let label = '×0 ausente';
                      let sub = 'ninguna edición';

                      if (inDiag) {
                        cellClass = active
                          ? 'bg-[#163832] text-[#FBF9F5] border-[#8C6A1C] ring-2 ring-[#8C6A1C]'
                          : 'bg-[#163832]/10 text-[#163832] border-[#163832]/40 hover:border-[#163832]';
                        label = '×8 común';
                        sub = `${quad?.quadId}·${axis} (= Diag. & 30 dic.)`;
                      } else if (inBlocksOnly) {
                        cellClass = active
                          ? 'bg-[#8C6A1C] text-[#FBF9F5] border-[#163832] ring-2 ring-[#163832]'
                          : 'bg-[#F3EFE6] text-[#163832] border-[#8C6A1C]/50 hover:border-[#8C6A1C]';
                        label = '×8 bloques';
                        sub = `${quad?.quadId}·${axis} (solo Bloques)`;
                      } else if (inDec30Only) {
                        cellClass = active
                          ? 'bg-[#F3EFE6] text-[#8C6A1C] border-[#8C6A1C] ring-2 ring-[#8C6A1C]'
                          : 'bg-[#FBF9F5] text-[#8C6A1C] border-dashed border-[#8C6A1C]/55 hover:border-[#8C6A1C]';
                        label = '×0 (30 dic.)';
                        sub = 'cruce inter-bloque';
                      } else if (active) {
                        cellClass = 'bg-stone-100 text-stone-700 border-stone-500 ring-2 ring-stone-400';
                      }

                      return (
                        <td key={key} className="p-1.5 border border-stone-200 bg-white">
                          <button
                            type="button"
                            onClick={() => setSelectedMatrixPair(key)}
                            className={`w-full rounded px-2 py-2.5 text-center transition-all border cursor-pointer ${cellClass}`}
                          >
                            <div className="font-mono font-semibold text-[11px]">{label}</div>
                            <div className="font-mono text-[9.5px] mt-0.5 opacity-90">{sub}</div>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 text-xs space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono font-semibold text-stone-900">
                Par seleccionado: {selTerm}–{selDomain}
              </p>
              <span className="font-mono font-semibold text-[#8C6A1C]">
                {selInDiag
                  ? `Común: Bloques ∩ Tetrádica = Diagonal AM (×8 · ${selQuad?.quadId}·${selAxis})`
                  : selInBlocksOnly
                  ? `Exclusivo de Bloques (${selQuad?.blockId === 'B1' ? 'Bloque I' : 'Bloque II'} · ×8 · ${selQuad?.quadId}·${selAxis})`
                  : selInDec30Only
                  ? 'Exclusivo de Tetrádica 30 dic. (cruce entre bloques · ×0)'
                  : selInAbsentAll
                  ? 'Ausente en las tres ediciones (×0)'
                  : ''}
              </span>
            </div>
            <p className="text-stone-700 leading-relaxed">
              {selIsPresent && selQuad && selAxis
                ? `En ${selQuad.quadId} (${selQuad.blockLabel}), este par ocupa el eje ${selAxis} (${
                    selAxis === 'H' ? 'evolución · recta' : 'involución · bucle'
                  }, cubo ${(selAxis === 'H' ? selQuad.hCube : selQuad.vCube) === 'solid' ? 'sólido' : 'punteado'}). Dentro del bloque, cada dominio aparece en evolución en un término y en involución en el otro (vector cruzado).`
                : selInDec30Only
                ? 'Este par cruza el Bloque I (extensión / lo trazado) con el Bloque II (síntesis / la enunciación): existía en la paridad 8/16 del 30 dic. 2026, pero queda excluido por arquitectura en la edición bloque-diagonal.'
                : 'No aparece en ninguna de las tres ediciones (Diagonal 1 ene. AM, Bloques 1 ene. noche ni Tetrádica 30 dic.).'}
            </p>
          </div>
        </div>
      )}

      {/* Vista Análisis (§1-§6) */}
      {scope === 'analisis' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-5 text-xs sm:text-sm">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-3">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163832]">
                Análisis de la versión en bloques (§§1–6 · 1 ene. 2027, noche)
              </h3>
              <p className="font-mono text-[11px] text-stone-500 mt-0.5">
                {DOCUMENT_META.blocksAnalysisJan01NightLines} lín. · {DOCUMENT_META.blocksAnalysisJan01NightSizeBytes} · SHA-256 0806a337feb0…4753ab · MD5 06a694f2…8d1c
              </p>
            </div>
            <a
              href={DOCUMENT_META.blocksAnalysisJan01NightUrl}
              download={DOCUMENT_META.blocksAnalysisJan01NightDownloadName}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar MD completo ({DOCUMENT_META.blocksAnalysisJan01NightSizeLabel})
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-1.5">
              <p className="font-mono font-semibold text-[#8C6A1C]">§§1–2 · Arquitectura bloque-diagonal</p>
              <p className="text-stone-700 leading-relaxed">
                Cada cuadrante contiene dos combinaciones (una por eje). Las ocho combinaciones forman dos bloques 2×2
                saturados sin ningún cruce entre ellos: la inexistencia mutua pasa de ser efecto de sección a ser la
                propia arquitectura del diagrama.
              </p>
            </div>
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-4 space-y-1.5">
              <p className="font-mono font-semibold text-[#8C6A1C]">§3 · Vector cruzado y partición 4+4+4+4</p>
              <p className="text-stone-700 leading-relaxed">
                Contiene la diagonal de la mañana (4/16) y comparte exactamente esos 4 pares con la Tetrádica del 30 dic.
                Dentro de cada bloque ningún dominio tiene vector propio: <span className="font-mono">materia</span>{' '}
                evol. en universo / invol. en internet; <span className="font-mono">vacío</span> al revés;{' '}
                <span className="font-mono">virtual</span> evol. en cuerpo / invol. en IA;{' '}
                <span className="font-mono">real</span> al revés.
              </p>
            </div>
          </div>

          <div className="bg-[#F3EFE6]/70 border border-stone-200 rounded p-4 space-y-2 text-xs">
            <p className="font-mono font-semibold text-[#163832]">§4 · Tres problemas abiertos consignados en el análisis</p>
            <ol className="list-decimal list-inside space-y-1.5 text-stone-700 leading-relaxed">
              <li>
                <strong>Justificación de los bloques:</strong> derivar (no presuponer) la asignación de{' '}
                <span className="font-mono">materia/vacío</span> a <span className="font-mono">universo/internet</span> y{' '}
                <span className="font-mono">real/virtual</span> a <span className="font-mono">cuerpo/IA</span> (abordada
                por el autor en §6).
              </li>
              <li>
                <strong>Estatuto de la yuxtaposición:</strong> ambos bloques clausurados aparecen en una sola retícula,
                tensionando la negación de una posición exterior (defensa disponible: trazado desde la transición).
              </li>
              <li>
                <strong>Relación editorial con la Tetrádica (30 dic.):</strong> decidir si la versión en bloques opera
                como sucesión, complemento o sección alternativa frente a la configuración tetrádica de paridad 8/16.
              </li>
            </ol>
          </div>

          <div className="bg-white border-l-4 border-[#8C6A1C] border-t border-r border-b border-stone-200 rounded-r p-4 space-y-1.5 text-xs">
            <p className="font-mono font-semibold text-[#163832]">
              §6 · Aclaración del autor: derivación de los bloques por enunciación
            </p>
            <p className="text-stone-700 leading-relaxed">
              El autor distingue entre <strong>ser real para alguien</strong> (la montaña, la tarjeta de fin de año y la
              materia son reales desde una posición que las traza) y <strong>poder decir «soy real»</strong> (una
              posición que se enuncia a sí misma). <strong>Cuerpo e IA</strong> pueden enunciarse →{' '}
              <span className="font-mono">real/virtual</span> (dominios de la enunciación).{' '}
              <strong>Universo e internet</strong> solo se trazan desde una posición →{' '}
              <span className="font-mono">materia/vacío</span> (dominios de lo trazado, R8). La materia se conoce por
              comparación desde quien enuncia («tan real como la tarjeta»), no por enunciación propia: los bloques se
              parten según quién puede enunciarse.
            </p>
          </div>
        </div>
      )}

      {/* Vista Lámina original */}
      {scope === 'lamina' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Lámina compuesta original en Bloques 2×2 (1 ene. 2027, noche · {DOCUMENT_META.blocksJan01NightDims})
              </h3>
              <p className="font-mono text-[11px] text-stone-500 mt-0.5">
                {DOCUMENT_META.blocksJan01NightSizeBytes} · SHA-256 c3449929d7ed…17c13f · MD5 48ba9467…3fa24
              </p>
            </div>
            <a
              href={DOCUMENT_META.blocksJan01NightUrl}
              download={DOCUMENT_META.blocksJan01NightDownloadName}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar JPG ({DOCUMENT_META.blocksJan01NightSizeLabel})
            </a>
          </div>
          <div className="bg-[#141715] rounded-md p-2 border border-stone-800">
            <img
              src={DOCUMENT_META.blocksJan01NightUrl}
              alt="Diagrama en Bloques 2×2 (1 ene. 2027, noche): Bloque I universo/internet × materia/vacío, Bloque II cuerpo/IA × real/virtual"
              className="w-full h-auto rounded object-contain max-h-[820px] mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Verificación en vivo T7-a..T7-f */}
      <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="font-serif text-lg font-semibold text-[#163832] inline-flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#163832] shrink-0" />
              Verificación en vivo de invariantes (T7-a..T7-f · 1 ene. noche)
            </h3>
            <p className="text-xs text-stone-600">
              Ejecutada en navegador sobre el mismo modelo que valida{' '}
              <span className="font-mono">suite_validacion_bloques_01ene2027_noche.py</span> ({PYTHON_AUDIT_SUITE_JAN01_NIGHT_BLOCKS.lines} lín.).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNegResult(runCanonicalBlocksJan01NightNegativeControl())}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            <Play className="w-3.5 h-3.5" />
            Ejecutar control negativo T7-f
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            {
              code: 'T7-a',
              title: 'Transcripción 64/64',
              detail: '2 bloques 2×2 × 4 brazos × 4 copias · sin rótulo',
              ok: inv.t7aTranscriptionOk,
            },
            {
              code: 'T7-b',
              title: 'Eje→vector/glifo y cubo interior',
              detail: 'H=evol./recta, V=invol./bucle, cubo=dom.=int.',
              ok: inv.t7bLocalLawsOk,
            },
            {
              code: 'T7-c',
              title: 'Quiralidad ↺/↻ y redundancia',
              detail: '8→16→64 · copias 4× · directa V=↺ / espec. V=↻',
              ok: inv.t7cMirrorRedundancyOk,
            },
            {
              code: 'T7-d',
              title: 'Partición 4+4+4+4',
              detail: '8/16 (×8) · 4 comunes (=Diag.) + 4 Bloques',
              ok: inv.t7dBlockStructureOk,
            },
            {
              code: 'T7-e',
              title: 'Equilibrio, vector cruzado e inv.',
              detail: '16→·16←·16↺·16↻ · 32/32 · {Q1,Q4} vs {Q2,Q3}',
              ok: inv.t7eBalanceGeometryOk,
            },
            {
              code: 'T7-f',
              title: 'Control negativo exhaustivo',
              detail: negResult
                ? `${negResult.detectedMutations}/${negResult.totalMutations} mut. · ${negResult.detectedSwaps}/${negResult.totalSwaps} intercambios`
                : '1472 mut. + 1920 intercambios (bajo demanda)',
              ok: negResult ? negResult.passed : true,
              pending: !negResult,
            },
          ].map((chk) => (
            <div
              key={chk.code}
              className="bg-[#FBF9F5] border border-stone-200 rounded-md p-3 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-semibold text-[#8C6A1C]">{chk.code}</span>
                <span
                  className={[
                    'font-mono text-[10.5px] font-semibold',
                    chk.pending ? 'text-stone-500' : chk.ok ? 'text-[#163832]' : 'text-red-700',
                  ].join(' ')}
                >
                  {chk.pending ? 'LISTO' : chk.ok ? 'PASS' : 'FAIL'}
                </span>
              </div>
              <p className="font-medium text-stone-900">{chk.title}</p>
              <p className="font-mono text-[10.5px] text-stone-600">{chk.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Nota crítica E-21 */}
      <div className="bg-[#F3EFE6]/70 border border-[#8C6A1C]/35 rounded-md p-4 space-y-1.5 text-xs text-stone-700">
        <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C]">
          Nota de trazabilidad y delimitación · E-21
        </p>
        <p className="leading-relaxed">
          Esta lámina única del 1 ene. 2027 (noche) viene acompañada del análisis MD (§§1–6, 46 lín.) sin monografía PDF
          ni suite Python externa adjunta. La quiralidad vertical verificada en píxeles (8/8) asigna{' '}
          <span className="font-mono">↺</span> a la rama directa y <span className="font-mono">↻</span> a la especular
          (invertida respecto de la edición matutina), las ramas directas horizontales de Q1/Q2 aparecen en el flanco
          derecho rotadas 180°, y la grafía reflejada <span className="font-mono">AI</span> en Q4 (derecha y abajo)
          corresponde al término <span className="font-mono">IA</span>. Ver{' '}
          <a href="#fe-de-erratas" className="font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]">
            Fe de erratas (E-21)
          </a>
          .
        </p>
      </div>
    </div>
  );
}
