import { useMemo, useState } from 'react';
import { Download, Play, ShieldCheck } from 'lucide-react';
import {
  CANONICAL_HOMOGENEOUS_JAN01,
  EXPECTED_DIAGONAL_PAIRS_JAN01,
  EXPECTED_PRESENT_PAIRS_DEC30,
  HOMOGENEOUS_DOMAIN_ORDER_JAN01,
  HOMOGENEOUS_QUADS_JAN01,
  HOMOGENEOUS_TERM_ORDER_JAN01,
  runCanonicalHomogeneousJan01NegativeControl,
  verifyCanonicalHomogeneousJan01Invariants,
  type HomogeneousBranchJan01,
  type CanonicalCrossPolarityDec13,
  type DomainLabel,
  type HomogeneousCardJan01,
  type HomogeneousQuadIdJan01,
  type HomogeneousQuadSpecJan01,
  type HomogeneousTesseractOuterJan01,
  type MediatorTerm,
} from '../core/iomCore';
import { DOCUMENT_META, PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type HomogeneousScopeMode = 'todos' | HomogeneousQuadIdJan01 | 'matriz' | 'lamina';
type HomogeneousFilterMode =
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

const BRANCH_META: Record<
  HomogeneousBranchJan01,
  { title: string; subtitle: string; isDirect: boolean }
> = {
  left: { title: 'Izquierda (H)', subtitle: 'directa · evol. · → ×4', isDirect: true },
  right: { title: 'Derecha (H)', subtitle: 'especular · evol. · ← ×4', isDirect: false },
  bottom: { title: 'Abajo (V)', subtitle: 'directa · invol. · ↻ ×4', isDirect: true },
  top: { title: 'Arriba (V)', subtitle: 'especular · invol. · ↺ ×4', isDirect: false },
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
  outer: HomogeneousTesseractOuterJan01;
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

function CenterFourTesseracts({ spec }: { spec: HomogeneousQuadSpecJan01 }) {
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
        {spec.quadId} · sin rótulo central
        <br />
        V: ext. {spec.vOuter === 'solid' ? 'sól.' : 'punt.'} (int. {spec.vCube === 'solid' ? 'sól.' : 'punt.'}) · H: ext.{' '}
        {spec.hOuter === 'solid' ? 'sól.' : 'punt.'} (int. {spec.hCube === 'solid' ? 'sól.' : 'punt.'})
      </p>
    </div>
  );
}

function HomogeneousCardTile({
  card,
  selected,
  dimmed,
  onSelect,
}: {
  card: HomogeneousCardJan01;
  selected: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const isSpec = card.chirality === 'especular';
  const showMirroredIA = isSpec && card.branch === 'right' && card.term === 'IA';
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

export function CanonicalHomogeneousJan01View() {
  const [scope, setScope] = useState<HomogeneousScopeMode>('todos');
  const [filter, setFilter] = useState<HomogeneousFilterMode>('todas');
  const [selectedCardId, setSelectedCardId] = useState<number>(1);
  const [selectedMatrixPair, setSelectedMatrixPair] = useState<string>('universo|materia');
  const [negResult, setNegResult] = useState<ReturnType<
    typeof runCanonicalHomogeneousJan01NegativeControl
  > | null>(null);

  const inv = useMemo(() => verifyCanonicalHomogeneousJan01Invariants(), []);
  const diagSet = useMemo(() => new Set(EXPECTED_DIAGONAL_PAIRS_JAN01), []);
  const dec30Set = useMemo(() => new Set(EXPECTED_PRESENT_PAIRS_DEC30), []);

  const selectedCard = useMemo(
    () =>
      CANONICAL_HOMOGENEOUS_JAN01.find((c) => c.cardId === selectedCardId) ??
      CANONICAL_HOMOGENEOUS_JAN01[0],
    [selectedCardId]
  );

  const matchesFilter = (c: HomogeneousCardJan01) => {
    if (filter === 'todas') return true;
    if (filter === 'evolución' || filter === 'involución') return c.phase === filter;
    if (filter === 'directa' || filter === 'especular') return c.chirality === filter;
    return c.cubeStyle === filter;
  };

  const visibleQuads = useMemo(() => {
    if (scope === 'Q1' || scope === 'Q2' || scope === 'Q3' || scope === 'Q4') {
      return HOMOGENEOUS_QUADS_JAN01.filter((q) => q.quadId === scope);
    }
    return HOMOGENEOUS_QUADS_JAN01;
  }, [scope]);

  const matchingCount = useMemo(
    () => CANONICAL_HOMOGENEOUS_JAN01.filter(matchesFilter).length,
    [filter]
  );

  const renderBranch = (spec: HomogeneousQuadSpecJan01, branch: HomogeneousBranchJan01) => {
    const cards = CANONICAL_HOMOGENEOUS_JAN01.filter(
      (c) => c.quadId === spec.quadId && c.branch === branch
    );
    const meta = BRANCH_META[branch];
    return (
      <div
        className={[
          'rounded-md border p-2.5 space-y-2',
          meta.isDirect ? 'bg-[#F3EFE6]/70 border-[#163832]/30' : 'bg-[#FBF9F5] border-[#8C6A1C]/35',
        ].join(' ')}
      >
        <div
          className={[
            'flex items-center justify-between gap-2 px-2 py-1 rounded text-[10px] font-mono',
            meta.isDirect ? 'bg-[#163832] text-[#FBF9F5]' : 'bg-[#8C6A1C] text-[#FBF9F5]',
          ].join(' ')}
        >
          <span className="font-semibold">{meta.title}</span>
          <span>{meta.subtitle}</span>
        </div>
        <div className="space-y-1.5">
          {cards.map((card) => (
            <HomogeneousCardTile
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

  const renderQuad = (spec: HomogeneousQuadSpecJan01) => {
    return (
      <article
        key={spec.quadId}
        className="bg-white border border-stone-200 rounded-md overflow-hidden"
      >
        <div className="px-4 py-3 border-b border-stone-200 bg-[#FBF9F5] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C]">
              {spec.quadId} · Posición {spec.position} ·{' '}
              {spec.pairFamily === 'cosmos-sintetico'
                ? 'V ext. sólido / H ext. punteado'
                : 'V ext. punteado / H ext. sólido'}
            </p>
            <h3 className="font-serif text-base font-semibold text-[#163832]">{spec.label}</h3>
            <p className="font-mono text-[10.5px] text-stone-600 mt-0.5">{spec.note}</p>
          </div>
          <span className="font-mono text-[10.5px] text-stone-500 shrink-0 tabular-nums">
            16 inscripciones · 1 par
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
  const selIsPresent = diagSet.has(selectedMatrixPair);
  const selWasDec30Only = !selIsPresent && dec30Set.has(selectedMatrixPair);
  const selQuad = HOMOGENEOUS_QUADS_JAN01.find((q) => q.term === selTerm && q.domain === selDomain);

  return (
    <div className="space-y-6">
      {/* Cabecera de edición principal vigente */}
      <div className="bg-white border-2 border-[#163832]/35 rounded-md px-5 py-4 space-y-3">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] font-semibold text-[#163832]">
            Edición Principal Vigente · Cuádruple Homogénea 2×2 (1 ene. 2027 · 4×16 = 64 tarjetas · diagonal 4/16) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Lámina compuesta única (<strong>3323×3323 px</strong>) con cuatro diagramas cruciformes{' '}
            <strong>homogéneos</strong> sin rótulo central (<strong>Q1</strong> universo–materia,{' '}
            <strong>Q2</strong> internet–vacío, <strong>Q3</strong> cuerpo–real, <strong>Q4</strong> IA–virtual).
            Cada brazo repite <strong>4 copias idénticas</strong>; el <strong>vector y el glifo migran al eje</strong>{' '}
            (<span className="font-mono">H = evolución · recta →/←</span>,{' '}
            <span className="font-mono">V = involución · bucle ↻/↺</span>) y el minicubo coincide con el{' '}
            <strong>cubo interior del teseracto del eje</strong> (<StyleGlyph estilo="continuo" /> sólido /{' '}
            <StyleGlyph estilo="superpuesto" /> punteado).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 border-t border-stone-100">
          <a
            href={DOCUMENT_META.homogeneousJan01Url}
            download={DOCUMENT_META.homogeneousJan01DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lámina 2×2 original ({DOCUMENT_META.homogeneousJan01SizeLabel})
          </a>
          <a
            href={DOCUMENT_META.pythonSuiteJan01Url}
            download={DOCUMENT_META.pythonSuiteJan01DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A1C] underline underline-offset-4 hover:text-[#163832] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Suite Python ({PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.lines} lín. · {PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.sizeLabel})
          </a>
        </div>
      </div>

      {/* Redundancia verificable y ciclo de migración vectorial (4 pasos) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 bg-[#F3EFE6] border border-stone-200 rounded-md p-4 space-y-2">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#8C6A1C]">
            Redundancia verificable (1 ene. 2027)
          </p>
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs sm:text-sm font-semibold text-[#163832]">
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">4 estados</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">8 (eje)</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">16 dir.</span>
            <span className="text-stone-400">→</span>
            <span className="bg-white border border-stone-200 px-2 py-1 rounded">64 inscr.</span>
          </div>
          <p className="text-[11.5px] text-stone-700 leading-relaxed">
            4 copias idénticas por brazo; equilibrio exacto{' '}
            <span className="font-mono tabular-nums">16→ · 16← · 16↻ · 16↺</span>,{' '}
            <span className="font-mono tabular-nums">32 evol. / 32 invol.</span> y{' '}
            <span className="font-mono tabular-nums">32 sól. / 32 punt.</span>
          </p>
        </div>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-4 space-y-2.5">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#163832]">
            Ciclo de migración vectorial (4 asignaciones)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 text-[11px]">
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-2">
              <p className="font-mono text-[9.5px] text-stone-500">1 · 25/27 dic.</p>
              <p className="font-semibold text-stone-800 mt-0.5">Relación</p>
              <p className="text-stone-600 leading-snug">Par (término, dominio)</p>
            </div>
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-2">
              <p className="font-mono text-[9.5px] text-stone-500">2 · 30 dic. mañana</p>
              <p className="font-semibold text-stone-800 mt-0.5">Término</p>
              <p className="text-stone-600 leading-snug">Clase del término</p>
            </div>
            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-2">
              <p className="font-mono text-[9.5px] text-stone-500">3 · 30 dic. tarde</p>
              <p className="font-semibold text-stone-800 mt-0.5">Sustrato</p>
              <p className="text-stone-600 leading-snug">vacío/materia = evol.</p>
            </div>
            <div className="bg-[#F3EFE6] border border-[#8C6A1C] rounded p-2">
              <p className="font-mono text-[9.5px] font-semibold text-[#8C6A1C]">4 · 1 ene. 2027 (vigente)</p>
              <p className="font-semibold text-[#163832] mt-0.5">Eje espacial H/V</p>
              <p className="text-stone-700 leading-snug">H=evol./recta · V=invol./bucle</p>
            </div>
          </div>
        </div>
      </div>

      {/* Barra de control VISTA / FILTRO */}
      <div className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2.5">
        <div role="group" aria-label="Seleccionar vista del diagrama 1 ene. 2027" className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 mr-1.5">
            Vista
          </span>
          {(
            [
              { id: 'todos', label: '4 cuadrantes (64)' },
              { id: 'Q1', label: 'Q1 (uni–mat)' },
              { id: 'Q2', label: 'Q2 (int–vac)' },
              { id: 'Q3', label: 'Q3 (cue–rea)' },
              { id: 'Q4', label: 'Q4 (IA–vir)' },
              { id: 'matriz', label: 'Matriz 4×4 diagonal (4/16)' },
              { id: 'lamina', label: 'Lámina original' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScope(item.id)}
              className={[
                'px-2.5 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap',
                scope === item.id
                  ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:border-[#163832]',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div role="group" aria-label="Filtrar tarjetas del diagrama 1 ene. 2027" className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-stone-500 mr-1.5">
            Filtro
          </span>
          {(
            [
              { id: 'todas', label: 'Todas (64)' },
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
                'px-2.5 py-1 text-xs font-medium rounded border transition-colors whitespace-nowrap',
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

      {/* Contenido principal según vista */}
      {(scope === 'todos' || scope === 'Q1' || scope === 'Q2' || scope === 'Q3' || scope === 'Q4') && (
        <div className="space-y-5">
          {/* Inspector breve de tarjeta seleccionada */}
          <div className="bg-[#F3EFE6]/70 border border-stone-200 rounded-md px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <p className="font-mono font-semibold text-[#163832]">
                Tarjeta #{selectedCard.cardId} · {selectedCard.quadId} · {selectedCard.branch} (c{selectedCard.copyIndex}/4) ·{' '}
                {selectedCard.term}–{selectedCard.domain}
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

      {scope === 'matriz' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-semibold text-[#163832]">
              Matriz 4×4 (término × dominio) — Biyección diagonal 4/16 vs paridad 8/16 (30 dic.)
            </h3>
            <p className="text-xs sm:text-sm text-stone-600">
              Haz clic en cualquier celda para inspeccionar si pertenece a la biyección vigente (×16), a los 4 pares
              cruzados retirados respecto del 30 dic., o a la mitad excluida en ambas ediciones.
            </p>
            <p className="font-mono text-xs font-semibold text-[#8C6A1C] tabular-nums pt-0.5">
              4 presentes (×16 = 64) · 4 retirados de 30 dic. (×0) · 8 ausentes en ambas (×0)
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-xs">
              <thead>
                <tr className="bg-[#163832] text-[#FBF9F5]">
                  <th className="text-left font-mono font-semibold px-3 py-2.5 border border-[#1E4A42]">
                    Término \ Dominio
                  </th>
                  {HOMOGENEOUS_DOMAIN_ORDER_JAN01.map((domain) => (
                    <th key={domain} className="text-center font-mono font-semibold px-3 py-2.5 border border-[#1E4A42]">
                      <div>{domain}</div>
                      <div className="text-[9.5px] font-normal text-stone-300">evol.(H) y invol.(V)</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {HOMOGENEOUS_TERM_ORDER_JAN01.map((term) => (
                  <tr key={term}>
                    <th className="text-left bg-[#F3EFE6] px-3 py-2.5 border border-stone-200 font-mono font-semibold text-stone-900">
                      <div>{term}</div>
                      <div className="text-[9.5px] font-normal text-stone-500">recta(H) y bucle(V)</div>
                    </th>
                    {HOMOGENEOUS_DOMAIN_ORDER_JAN01.map((domain) => {
                      const key = `${term}|${domain}`;
                      const present = diagSet.has(key);
                      const dec30Only = !present && dec30Set.has(key);
                      const quad = HOMOGENEOUS_QUADS_JAN01.find(
                        (q) => q.term === term && q.domain === domain
                      );
                      const active = selectedMatrixPair === key;
                      return (
                        <td key={key} className="p-1.5 border border-stone-200 bg-white">
                          <button
                            type="button"
                            onClick={() => setSelectedMatrixPair(key)}
                            className={[
                              'w-full rounded px-2 py-2.5 text-center transition-all border',
                              present
                                ? active
                                  ? 'bg-[#163832] text-[#FBF9F5] border-[#8C6A1C] ring-2 ring-[#8C6A1C]'
                                  : 'bg-[#F3EFE6] text-[#163832] border-[#163832]/30 hover:border-[#163832]'
                                : dec30Only
                                ? active
                                  ? 'bg-[#F3EFE6] text-[#8C6A1C] border-[#8C6A1C] ring-2 ring-[#8C6A1C]'
                                  : 'bg-[#FBF9F5] text-[#8C6A1C] border-dashed border-[#8C6A1C]/50 hover:border-[#8C6A1C]'
                                : active
                                ? 'bg-stone-100 text-stone-700 border-stone-500 ring-2 ring-stone-400'
                                : 'bg-stone-50/70 text-stone-400 border-stone-200 hover:border-stone-400',
                            ].join(' ')}
                          >
                            <div className="font-mono font-semibold text-[11px]">
                              {present ? '×16 presente' : dec30Only ? '×0 (30 dic.)' : '×0 ausente'}
                            </div>
                            <div
                              className={[
                                'font-mono text-[9.5px] mt-0.5',
                                present
                                  ? active
                                    ? 'text-stone-200'
                                    : 'text-[#8C6A1C]'
                                  : dec30Only
                                  ? 'text-[#8C6A1C]/80'
                                  : 'text-stone-400',
                              ].join(' ')}
                            >
                              {present && quad
                                ? `${quad.quadId} · ${quad.position}`
                                : dec30Only
                                ? 'paridad 8/16 previa'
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

          <div className="bg-[#FBF9F5] border border-stone-200 rounded-md p-4 text-xs space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono font-semibold text-stone-900">
                Par seleccionado: {selTerm}–{selDomain}
              </p>
              <span className="font-mono font-semibold text-[#8C6A1C]">
                {selIsPresent
                  ? `Biyección diagonal vigente (×16 · ${selQuad?.quadId})`
                  : selWasDec30Only
                  ? 'Retirado respecto del 30 dic. (×0)'
                  : 'Ausente en ambas ediciones (×0)'}
              </span>
            </div>
            <p className="text-stone-700 leading-relaxed">
              {selIsPresent && selQuad
                ? `Inscripción homogénea exclusiva de ${selQuad.quadId} (${selQuad.position}): 4 copias en cada brazo (8 en H=evolución/recta con cubo ${selQuad.hCube === 'solid' ? 'sólido' : 'punteado'} y 8 en V=involución/bucle con cubo ${selQuad.vCube === 'solid' ? 'sólido' : 'punteado'}).`
                : selWasDec30Only
                ? 'Este par sí figuraba en la clase de paridad 8/16 del 30 dic. 2026 (D1–D4), pero no aparece en la edición homogénea 2×2 del 1 ene. 2027 (ver E-20).'
                : 'No aparece ni en la edición Tetrádica del 30 dic. (8/16) ni en la Cuádruple Homogénea del 1 ene. 2027 (4/16).'}
            </p>
          </div>
        </div>
      )}

      {scope === 'lamina' && (
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Lámina compuesta original 2×2 (1 ene. 2027 · {DOCUMENT_META.homogeneousJan01Dims})
              </h3>
              <p className="font-mono text-[11px] text-stone-500 mt-0.5">
                {DOCUMENT_META.homogeneousJan01SizeBytes} · SHA-256 56f094511c36…19b3dbf · MD5 58b0f92b6138…a968
              </p>
            </div>
            <a
              href={DOCUMENT_META.homogeneousJan01Url}
              download={DOCUMENT_META.homogeneousJan01DownloadName}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3.5 h-3.5" />
              Descargar JPG ({DOCUMENT_META.homogeneousJan01SizeLabel})
            </a>
          </div>
          <div className="bg-[#141715] rounded-md p-2 border border-stone-800">
            <img
              src={DOCUMENT_META.homogeneousJan01Url}
              alt="Diagrama Cuádruple Homogéneo 2×2 (1 ene. 2027): Q1 universo-materia, Q2 internet-vacío, Q3 cuerpo-real, Q4 IA-virtual"
              className="w-full h-auto rounded object-contain max-h-[820px] mx-auto"
              loading="lazy"
            />
          </div>
        </div>
      )}

      {/* Verificación en vivo T6-a..T6-f */}
      <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h3 className="font-serif text-lg font-semibold text-[#163832] inline-flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#163832] shrink-0" />
              Verificación en vivo de invariantes (T6-a..T6-f · 1 ene. 2027)
            </h3>
            <p className="text-xs text-stone-600">
              Ejecutada en navegador sobre el mismo modelo que valida{' '}
              <span className="font-mono">suite_validacion_cuadruple_homogenea_01ene2027.py</span> ({PYTHON_AUDIT_SUITE_JAN01_HOMOGENEOUS.lines} lín.).
            </p>
          </div>
          <button
            type="button"
            onClick={() => setNegResult(runCanonicalHomogeneousJan01NegativeControl())}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#FBF9F5] bg-[#163832] rounded-md hover:bg-[#1E4A42] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Play className="w-3.5 h-3.5" />
            Ejecutar control negativo T6-f
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          {[
            {
              code: 'T6-a',
              title: 'Transcripción 64/64',
              detail: '4 cuadrantes × 4 brazos × 4 copias · sin rótulo',
              ok: inv.t6aTranscriptionOk,
            },
            {
              code: 'T6-b',
              title: 'Eje→vector/glifo y cubo interior',
              detail: 'H=evol./recta, V=invol./bucle, cubo=int. teseracto',
              ok: inv.t6bLocalLawsOk,
            },
            {
              code: 'T6-c',
              title: 'Copias idénticas y espejo quiral',
              detail: '4→8→16→64 · copias 4× sin diferencia',
              ok: inv.t6cMirrorRedundancyOk,
            },
            {
              code: 'T6-d',
              title: 'Biyección diagonal 4/16',
              detail: '4 presentes (×16) · 12 ausentes (⊂ 8/16)',
              ok: inv.t6dDiagonalSectionOk,
            },
            {
              code: 'T6-e',
              title: 'Equilibrio e inversión central',
              detail: '16→ · 16← · 16↻ · 16↺ · {Q1,Q4} vs {Q2,Q3}',
              ok: inv.t6eBalanceGeometryOk,
            },
            {
              code: 'T6-f',
              title: 'Control negativo exhaustivo',
              detail: negResult
                ? `${negResult.detectedMutations}/${negResult.totalMutations} mut. · ${negResult.detectedSwaps}/${negResult.totalSwaps} intercambios`
                : '832 mut. + 1920 intercambios (bajo demanda)',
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

      {/* Nota crítica E-20 */}
      <div className="bg-[#F3EFE6]/70 border border-[#8C6A1C]/35 rounded-md p-4 space-y-1.5 text-xs text-stone-700">
        <p className="font-mono text-[10.5px] font-semibold text-[#8C6A1C]">
          Nota de trazabilidad y delimitación · E-20
        </p>
        <p className="leading-relaxed">
          Esta lámina única del 1 ene. 2027 reduce la cobertura del 30 dic. (8/16) a la biyección diagonal{' '}
          <strong>4/16</strong> (retira los cuatro pares cruzados{' '}
          <span className="font-mono">universo–virtual</span>, <span className="font-mono">IA–materia</span>,{' '}
          <span className="font-mono">internet–real</span> y <span className="font-mono">cuerpo–vacío</span>), traslada el
          vector y el glifo al <strong>eje espacial H/V</strong> y acopla el minicubo al cubo interior del teseracto del
          eje. En el brazo derecho especular de Q4, la grafía invertida de <span className="font-mono">IA</span> se lee
          visualmente como <span className="font-mono">AI</span> por reflexión tipográfica, sin cambio de término. Ver{' '}
          <a href="#fe-de-erratas" className="font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]">
            Fe de erratas (E-20)
          </a>
          .
        </p>
      </div>
    </div>
  );
}
