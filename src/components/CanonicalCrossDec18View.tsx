import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  CANONICAL_CROSS_DEC18_V1_1,
  runCanonicalCrossDec18NegativeControl,
  verifyCanonicalCrossDec18V11Invariants,
  type CanonicalCardDec18,
  type CanonicalCrossBranchDec13,
  type CanonicalCrossPolarityDec13,
} from '../core/iomCore';
import { DOCUMENT_META, PYTHON_AUDIT_SUITE_DEC18_V1_1_0 } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type CrossScopeMode = 'cruz' | 'vertical' | 'horizontal' | 'lamina';
type CrossAttrFilter = 'todas' | 'evolución' | 'involución' | 'solid' | 'dotted';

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

const BRANCH_LABEL: Record<CanonicalCrossBranchDec13, string> = {
  arriba: 'Arriba (vertical · 1–4)',
  abajo: 'Abajo (vertical · 5–8)',
  izquierda: 'Izquierda (horizontal · 9–12)',
  derecha: 'Derecha (horizontal · 13–16)',
};

function WireframeCubeSvg({ style }: { style: 'solid' | 'dotted' }) {
  const isSolid = style === 'solid';
  const stroke = isSolid ? '#163832' : '#8C6A1C';
  const dash = isSolid ? undefined : '2.2 1.8';
  return (
    <svg
      viewBox="0 0 36 32"
      role="img"
      aria-label={isSolid ? 'cubo continuo' : 'cubo punteado'}
      className="w-8 h-7 shrink-0 mx-auto"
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
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-5 h-3.5 mx-auto text-stone-700">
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
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-5 h-3.5 mx-auto text-stone-700">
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
      <svg viewBox="0 0 18 18" aria-hidden="true" className="w-4 h-4 mx-auto text-stone-700">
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
    <svg viewBox="0 0 18 18" aria-hidden="true" className="w-4 h-4 mx-auto text-stone-700">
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

function CrossCenterSvg({ activeBranch }: { activeBranch: CanonicalCrossBranchDec13 }) {
  const renderMiniTesseract = (
    cx: number,
    cy: number,
    variant: 'outer-dotted' | 'outer-solid',
    highlight: boolean
  ) => {
    const outerDotted = variant === 'outer-dotted';
    const mainStroke = highlight ? '#E5D7B8' : '#FBF9F5';
    const subStroke = highlight ? '#D4B774' : '#A8A29E';
    return (
      <g transform={`translate(${cx - 26}, ${cy - 24})`}>
        {highlight && (
          <rect
            x="-4"
            y="-4"
            width="60"
            height="56"
            rx="4"
            fill="#8C6A1C"
            fillOpacity="0.14"
            stroke="#8C6A1C"
            strokeWidth="0.9"
          />
        )}
        <rect
          x="4"
          y="4"
          width="34"
          height="32"
          fill="none"
          stroke={mainStroke}
          strokeWidth={outerDotted ? '1.35' : '1.7'}
          strokeDasharray={outerDotted ? '2.8 2.2' : undefined}
        />
        <rect
          x="14"
          y="10"
          width="34"
          height="32"
          fill="none"
          stroke={subStroke}
          strokeWidth="1"
          strokeDasharray={outerDotted ? '2.5 2.2' : undefined}
          opacity="0.72"
        />
        <line x1="4" y1="4" x2="14" y2="10" stroke={subStroke} strokeWidth="0.8" />
        <line x1="38" y1="4" x2="48" y2="10" stroke={subStroke} strokeWidth="0.8" />
        <line x1="4" y1="36" x2="14" y2="42" stroke={subStroke} strokeWidth="0.8" />
        <line x1="38" y1="36" x2="48" y2="42" stroke={subStroke} strokeWidth="0.8" />
        <rect
          x="17"
          y="14"
          width="18"
          height="16"
          fill="none"
          stroke={mainStroke}
          strokeWidth={outerDotted ? '1.7' : '1.35'}
          strokeDasharray={outerDotted ? undefined : '2.4 2.0'}
        />
        <line x1="4" y1="4" x2="17" y2="14" stroke="#78716C" strokeWidth="0.7" />
        <line x1="38" y1="4" x2="35" y2="14" stroke="#78716C" strokeWidth="0.7" />
        <line x1="4" y1="36" x2="17" y2="30" stroke="#78716C" strokeWidth="0.7" />
        <line x1="38" y1="36" x2="35" y2="30" stroke="#78716C" strokeWidth="0.7" />
      </g>
    );
  };

  return (
    <div className="bg-[#161918] text-[#FBF9F5] border border-stone-800 rounded-md p-4 flex flex-col justify-between items-center text-center gap-3 h-full">
      <div className="space-y-1">
        <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#E5D7B8]">
          Núcleo Central · Centro «inexistencia»
        </p>
        <p className="text-[11px] text-stone-300 leading-snug">
          Vertical: ext. punteado / int. continuo · Horizontal: ext. continuo / int. punteado
        </p>
      </div>

      <svg
        viewBox="0 0 210 210"
        role="img"
        aria-label="Cruz central de cuatro teseractos con rótulo central inexistencia: superior e inferior con exterior punteado e interior continuo; izquierdo y derecho con exterior continuo e interior punteado"
        className="w-full max-w-[230px] h-auto my-auto"
      >
        <line x1="105" y1="12" x2="105" y2="198" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="12" y1="105" x2="198" y2="105" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />
        {renderMiniTesseract(105, 40, 'outer-dotted', activeBranch === 'arriba')}
        {renderMiniTesseract(105, 170, 'outer-dotted', activeBranch === 'abajo')}
        {renderMiniTesseract(38, 105, 'outer-solid', activeBranch === 'izquierda')}
        {renderMiniTesseract(172, 105, 'outer-solid', activeBranch === 'derecha')}
        <rect
          x="70"
          y="93"
          width="70"
          height="24"
          rx="3"
          fill="#161918"
          stroke="#292D2B"
          strokeWidth="0.8"
        />
        <text
          x="105"
          y="108.5"
          textAnchor="middle"
          fill="#FBF9F5"
          fontSize="10.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontWeight="600"
          letterSpacing="0.015em"
        >
          inexistencia
        </text>
      </svg>

      <div className="grid grid-cols-2 gap-2 w-full text-[10px] font-mono text-stone-300 border-t border-stone-800 pt-2.5">
        <div className="text-left">
          <span className="text-[#E5D7B8] block">Vertical (1–8)</span>
          <span>ext. ⿻ / int. ⧠</span>
        </div>
        <div className="text-right">
          <span className="text-[#E5D7B8] block">Horizontal (9–16)</span>
          <span>ext. ⧠ / int. ⿻</span>
        </div>
      </div>
    </div>
  );
}

function CrossCardTile({
  card,
  selected,
  isOpposite,
  isNeighbor,
  isComp,
  dimmed,
  onSelect,
}: {
  card: CanonicalCardDec18;
  selected: boolean;
  isOpposite: boolean;
  isNeighbor: boolean;
  isComp: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const roleRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 text-[10px] sm:text-[10.5px] bg-[#FBF9F5]">
      <div className="px-1.5 py-1.5 text-center text-stone-600 leading-tight break-words">
        {ROLE_FULL[card.leftRole]}
      </div>
      <div
        className={`px-1.5 py-1.5 text-center font-semibold leading-tight break-words ${
          card.phase === 'involución' ? 'text-[#163832]' : 'text-[#8C6A1C]'
        }`}
      >
        {card.phase}
      </div>
      <div className="px-1.5 py-1.5 text-center text-stone-600 leading-tight break-words">
        {ROLE_FULL[card.rightRole]}
      </div>
    </div>
  );

  const carrierRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-white">
      <div className="px-1.5 py-2 text-center font-mono text-xs font-semibold text-stone-900">
        {card.leftSide}
      </div>
      <div className="px-1.5 py-1.5 flex items-center justify-center">
        <WireframeCubeSvg style={card.cubeStyle} />
      </div>
      <div className="px-1.5 py-2 text-center font-mono text-xs font-semibold text-stone-900">
        {card.rightSide}
      </div>
    </div>
  );

  const domainRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-[#F3EFE6]/65">
      <div className="px-1.5 py-1.5 flex items-center justify-center">
        <PolarityGlyph polarity={card.leftPolarity} />
      </div>
      <div className="px-1.5 py-1.5 text-center font-mono text-[11.5px] font-semibold text-[#163832]">
        {card.domain}
      </div>
      <div className="px-1.5 py-1.5 flex items-center justify-center">
        <PolarityGlyph polarity={card.rightPolarity} />
      </div>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Card ${card.cardId} (${card.branch}): ${card.leftSide} (${card.leftRole}) — ${card.rightSide} (${card.rightRole}), ${card.phase}, ${card.domain}, ${POL_SYMBOL[card.leftPolarity]}`}
      className={`w-full text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
        selected
          ? 'border-[#163832] ring-2 ring-[#163832]/35 shadow-sm'
          : isOpposite
            ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C]/50'
            : isNeighbor
              ? 'border-[#163832]/75 ring-1 ring-[#163832]/30'
              : isComp
                ? 'border-stone-500 ring-1 ring-stone-400/45'
                : 'border-stone-200 hover:border-stone-400'
      } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="px-2.5 py-1 bg-stone-100/90 border-b border-stone-200 flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-stone-600 tabular-nums">
        <span className={selected ? 'text-[#163832] font-semibold' : ''}>
          Card {card.cardId} · {card.axis === 'vertical' ? 'Vert.' : 'Horiz.'}
        </span>
        <span
          className={
            isOpposite
              ? 'text-[#8C6A1C] font-semibold'
              : isNeighbor
                ? 'text-[#163832] font-semibold'
                : ''
          }
        >
          {selected
            ? 'Seleccionada'
            : isOpposite
              ? 'Opuesto O'
              : isNeighbor
                ? 'Vecina V'
                : isComp
                  ? 'Comp. C = O∘V'
                  : `O ↔ C${card.oppositePartnerId}`}
        </span>
      </div>
      <div className="divide-y divide-stone-200">
        {card.bandOrder === 'roles-arriba' ? (
          <>
            {roleRow}
            {carrierRow}
            {domainRow}
          </>
        ) : (
          <>
            {domainRow}
            {carrierRow}
            {roleRow}
          </>
        )}
      </div>
    </button>
  );
}

export function CanonicalCrossDec18View() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [scope, setScope] = useState<CrossScopeMode>('cruz');
  const [attrFilter, setAttrFilter] = useState<CrossAttrFilter>('todas');
  const [plateError, setPlateError] = useState(false);

  const inv = useMemo(() => verifyCanonicalCrossDec18V11Invariants(), []);
  const negControl = useMemo(() => runCanonicalCrossDec18NegativeControl(), []);

  const current = useMemo(
    () =>
      CANONICAL_CROSS_DEC18_V1_1.find((c) => c.cardId === selectedId) ??
      CANONICAL_CROSS_DEC18_V1_1[0],
    [selectedId]
  );
  const oppositeCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC18_V1_1.find((c) => c.cardId === current.oppositePartnerId) ??
      CANONICAL_CROSS_DEC18_V1_1[4],
    [current]
  );
  const neighborCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC18_V1_1.find((c) => c.cardId === current.neighborPartnerId) ??
      CANONICAL_CROSS_DEC18_V1_1[1],
    [current]
  );
  const compCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC18_V1_1.find((c) => c.cardId === current.compPartnerId) ??
      CANONICAL_CROSS_DEC18_V1_1[5],
    [current]
  );

  const currentKleinOrbit = useMemo(
    () =>
      [current.cardId, oppositeCard.cardId, neighborCard.cardId, compCard.cardId].sort(
        (a, b) => a - b
      ),
    [current, oppositeCard, neighborCard, compCard]
  );

  const arribaCards = useMemo(
    () => CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'arriba'),
    []
  );
  const abajoCards = useMemo(
    () => CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'abajo'),
    []
  );
  const izquierdaCards = useMemo(
    () => CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'izquierda'),
    []
  );
  const derechaCards = useMemo(
    () => CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'derecha'),
    []
  );

  const matchesFilter = (c: CanonicalCardDec18): boolean => {
    if (attrFilter === 'todas') return true;
    if (attrFilter === 'evolución' || attrFilter === 'involución') return c.phase === attrFilter;
    return c.cubeStyle === attrFilter;
  };

  const renderBranchCards = (cards: CanonicalCardDec18[]) => (
    <div className="space-y-2.5">
      {cards.map((card) => (
        <CrossCardTile
          key={card.cardId}
          card={card}
          selected={card.cardId === current.cardId}
          isOpposite={card.cardId === oppositeCard.cardId}
          isNeighbor={card.cardId === neighborCard.cardId}
          isComp={card.cardId === compCard.cardId}
          dimmed={!matchesFilter(card)}
          onSelect={() => setSelectedId(card.cardId)}
        />
      ))}
    </div>
  );

  const isIdentityGroupCuerpoUniverso =
    current.term === 'cuerpo' || current.term === 'universo';

  return (
    <div className="space-y-6">
      {/* Cabecera de edición previa (18 dic 2026 · Fig. 2 p. 13 · centro «inexistencia») */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Edición previa · IOM/TCD v1.1.0 · Centro «inexistencia» (18 dic. 2026 · Fig. 2 p. 13) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            La edición previa del <strong>18 de diciembre de 2026</strong> (Figura 2, p. 13 de la
            última monografía PDF publicada) rotula explícitamente el centro de la cruz como{' '}
            <strong>«inexistencia»</strong> e invierte la polaridad del eje horizontal respecto al
            16 de diciembre: ahora{' '}
            <strong>arriba (1–4) y derecha (13–16) avanzan</strong> (
            <span className="font-mono">ind→tot · →/↺</span>), mientras que{' '}
            <strong>izquierda (9–12) y abajo (5–8) retroceden</strong> (
            <span className="font-mono">tot→ind · ←/↻</span>). Se preservan el{' '}
            <strong>autoemparejamiento</strong> (<span className="font-mono">x | x</span>), la{' '}
            <strong>fase por línea</strong> (<span className="font-mono">{'{materia, vacío}'}</span> →
            evolución; <span className="font-mono">{'{real, virtual}'}</span> → involución), el
            confinamiento por equiparación (<span className="font-mono">cuerpo↔universo</span> en{' '}
            <span className="font-mono">{'{vacío, real}'}</span>;{' '}
            <span className="font-mono">IA↔internet</span> en{' '}
            <span className="font-mono">{'{materia, virtual}'}</span>) y el grupo de Klein{' '}
            <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> con cubos{' '}
            <StyleGlyph estilo="continuo" />/<StyleGlyph estilo="superpuesto" />.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href={DOCUMENT_META.mainCrossDec18ImageUrl}
            download={DOCUMENT_META.mainCrossDec18DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lámina Fig. 2 (864×1152)
          </a>
          <a
            href={DOCUMENT_META.pythonSuiteDec18Url}
            download={DOCUMENT_META.pythonSuiteDec18DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A1C] underline underline-offset-4 hover:text-[#163832] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Suite Python T4-a..T4-f ({PYTHON_AUDIT_SUITE_DEC18_V1_1_0.lines} lín.)
          </a>
        </div>
      </div>

      {/* Controles de disposición y filtros */}
      <div className="bg-white border border-stone-200 rounded-md p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Disposición de la cruz 18 dic">
          {(
            [
              { id: 'cruz', label: 'Composición en cruz (16)' },
              { id: 'vertical', label: 'Eje vertical (1–8)' },
              { id: 'horizontal', label: 'Eje horizontal (9–16)' },
              { id: 'lamina', label: 'Lámina Fig. 2 original' },
            ] as const
          ).map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setScope(s.id)}
              aria-pressed={scope === s.id}
              className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors ${
                scope === s.id
                  ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar tarjetas por fase o cubo">
          {(
            [
              { id: 'todas', label: 'Todas (16)' },
              { id: 'evolución', label: 'Evolución (8)' },
              { id: 'involución', label: 'Involución (8)' },
              { id: 'solid', label: 'Continuo (8)' },
              { id: 'dotted', label: 'Punteado (8)' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setAttrFilter(f.id)}
              aria-pressed={attrFilter === f.id}
              className={`px-2.5 py-1 text-xs font-mono rounded border cursor-pointer transition-colors ${
                attrFilter === f.id
                  ? 'bg-[#8C6A1C] text-[#FBF9F5] border-[#8C6A1C]'
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vista espacial en cruz (16 tarjetas alrededor de la cruz central «inexistencia») */}
      {scope === 'cruz' && (
        <div className="space-y-4">
          {/* Brazo superior (Cards 1–4 · adelante) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-start-5 lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama arriba · Cards 1–4</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">ind→tot · →/↺ · dom. arriba</span>
              </div>
              {renderBranchCards(arribaCards)}
            </div>
          </div>

          {/* Brazos horizontales + Cruz central */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama izquierda · Cards 9–12</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">tot→ind · ←/↻ · roles arriba</span>
              </div>
              {renderBranchCards(izquierdaCards)}
            </div>

            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>

            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama derecha · Cards 13–16</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">ind→tot · →/↺ · dom. arriba</span>
              </div>
              {renderBranchCards(derechaCards)}
            </div>
          </div>

          {/* Brazo inferior (Cards 5–8 · atrás) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-start-5 lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama abajo · Cards 5–8</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">tot→ind · ←/↻ · roles arriba</span>
              </div>
              {renderBranchCards(abajoCards)}
            </div>
          </div>
        </div>
      )}

      {/* Vista Eje Vertical (Cards 1–8) */}
      {scope === 'vertical' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <h3 className="font-serif text-lg font-semibold text-[#163832]">
              Eje Vertical · Centro «inexistencia» 18 dic. (Cards 1–8)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              O: 1↔5, 2↔6, 3↔7, 4↔8 · V: 1↔2, 3↔4, 5↔6, 7↔8 · C = O∘V: 1↔6, 2↔5, 3↔8, 4↔7
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama arriba · Cards 1–4</span>
                <span className="font-mono text-[11px]">ind→tot · →/↺ · dom. arriba</span>
              </div>
              {renderBranchCards(arribaCards)}
            </div>
            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama abajo · Cards 5–8</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">tot→ind · ←/↻ · roles arriba</span>
              </div>
              {renderBranchCards(abajoCards)}
            </div>
          </div>
        </div>
      )}

      {/* Vista Eje Horizontal (Cards 9–16) */}
      {scope === 'horizontal' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <h3 className="font-serif text-lg font-semibold text-[#163832]">
              Eje Horizontal · Polaridad invertida 18 dic. (Cards 9–16)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              O: 9↔13..12↔16 · V: 9↔10..15↔16 · C = O∘V: 9↔14, 10↔13, 11↔16, 12↔15
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama izquierda · Cards 9–12</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">tot→ind · ←/↻ · roles arriba</span>
              </div>
              {renderBranchCards(izquierdaCards)}
            </div>
            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold">Rama derecha · Cards 13–16</span>
                <span className="font-mono text-[11px]">ind→tot · →/↺ · dom. arriba</span>
              </div>
              {renderBranchCards(derechaCards)}
            </div>
          </div>
        </div>
      )}

      {/* Inspector del grupo de Klein V₄ = {e, O, V, C} + Confinamiento por identidad + Lámina original */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Inspector Grupo de Klein V₄ = {'{e, O, V, C}'}: Card {current.cardId} ({BRANCH_LABEL[current.branch]})
            </h3>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedId(oppositeCard.cardId)}
                className="font-semibold text-[#8C6A1C] underline underline-offset-4 cursor-pointer"
              >
                Opuestos O (C{oppositeCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(neighborCard.cardId)}
                className="font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
              >
                Vecinas V (C{neighborCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(compCard.cardId)}
                className="font-semibold text-stone-700 underline underline-offset-4 cursor-pointer"
              >
                Composición C (C{compCard.cardId})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Identidad (e) · Card {current.cardId} ({current.axis} · {current.branch})
              </p>
              <p className="text-stone-900">
                {current.leftSide} ({current.leftRole}) — {current.rightSide} ({current.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {current.domain} · Fase: {current.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {current.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {current.lineType === 'straight' ? 'recta' : 'bucle'} · {POL_SYMBOL[current.leftPolarity]}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-[#8C6A1C]/40 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#8C6A1C]">
                Operador O · Brazos opuestos: Card {oppositeCard.cardId} ({oppositeCard.branch})
              </p>
              <p className="text-stone-900">
                {oppositeCard.leftSide} ({oppositeCard.leftRole}) — {oppositeCard.rightSide} (
                {oppositeCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {oppositeCard.domain} · Fase: {oppositeCard.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {oppositeCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {oppositeCard.lineType === 'straight' ? 'recta' : 'bucle'} ·{' '}
                {POL_SYMBOL[oppositeCard.leftPolarity]}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-[#163832]/35 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Operador V · Vecinas (§7.7): Card {neighborCard.cardId} ({neighborCard.branch})
              </p>
              <p className="text-stone-900">
                {neighborCard.leftSide} ({neighborCard.leftRole}) —{' '}
                {neighborCard.rightSide} ({neighborCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {neighborCard.domain} · Fase: {neighborCard.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {neighborCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {neighborCard.lineType === 'straight' ? 'recta' : 'bucle'} ·{' '}
                {POL_SYMBOL[neighborCard.leftPolarity]}
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-stone-800">
                Operador C = O ∘ V · Composición: Card {compCard.cardId} ({compCard.branch})
              </p>
              <p className="text-stone-800">
                {compCard.leftSide} ({compCard.leftRole}) —{' '}
                {compCard.rightSide} ({compCard.rightRole})
              </p>
              <p className="text-stone-600">
                Dominio: {compCard.domain} (
                {compCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'}) ·{' '}
                {compCard.phase} · {POL_SYMBOL[compCard.leftPolarity]}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6]/60 border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Órbita de Klein V₄ ≅ (Z₂)²
              </p>
              <p className="text-stone-900 font-semibold">
                {`{${currentKleinOrbit.map((id) => `C${id}`).join(', ')}}`}
              </p>
              <p className="text-stone-600">
                O(C{current.cardId})=C{oppositeCard.cardId} · V=C{neighborCard.cardId} · C=C
                {compCard.cardId}
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Confinamiento por equiparación (§7.7)
              </p>
              <p className="text-stone-800">
                {isIdentityGroupCuerpoUniverso
                  ? '{cuerpo, universo} ↦ {vacío, real}'
                  : '{IA, internet} ↦ {materia, virtual}'}
              </p>
              <p className="text-stone-600">
                Par ({current.term}, {current.domain}) × 2: C{current.cardId} y C{oppositeCard.cardId}
              </p>
            </div>
          </div>

          <p className="text-stone-600 leading-relaxed">
            La composición principal del 18 de diciembre conserva las mismas tres involuciones de{' '}
            <span className="font-mono">V₄ = {'{e, O, V, C}'}</span> y añade el rótulo central{' '}
            <strong className="text-stone-800">«inexistencia»</strong> (visible en la lámina, no
            codificado como campo en la transcripción de <span className="font-mono">0b2e1362.py</span>):{' '}
            <strong className="text-stone-800">1) Opuestos O</strong> (
            <span className="font-mono">C{current.cardId} ↔ C{oppositeCard.cardId}</span>: conserva
            término <span className="font-mono">{current.term}</span>, dominio{' '}
            <span className="font-mono">{current.domain}</span> y fase; invierte roles y flecha);{' '}
            <strong className="text-stone-800">2) Vecinas V</strong> (en la misma rama:{' '}
            <span className="font-mono">cuerpo↔universo</span> e{' '}
            <span className="font-mono">IA↔internet</span>, salto diagonal{' '}
            <span className="font-mono">{current.domain}↔{neighborCard.domain}</span> y cambio de
            fase); y <strong className="text-stone-800">3) Composición C = O ∘ V</strong> (
            <span className="font-mono">C{current.cardId} ↔ C{compCard.cardId}</span>). En el eje
            horizontal, los roles y flechas se permutan respecto al 16 dic.:{' '}
            <span className="font-mono">arriba/derecha</span> avanzan (<span className="font-mono">→/↺</span>)
            y <span className="font-mono">izquierda/abajo</span> retroceden (<span className="font-mono">←/↻</span>).
          </p>
        </div>

        {/* Lámina principal vigente (Fig. 2 p. 13 · 18 dic. 2026) */}
        <figure className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">
              Figura 2 vigente · Centro «inexistencia» (18 dic.)
            </span>
            <a
              href={DOCUMENT_META.mainCrossDec18ImageUrl}
              download={DOCUMENT_META.mainCrossDec18DownloadName}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3 h-3 shrink-0" />
              Descargar (864×1152)
            </a>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
            {!plateError ? (
              <img
                src={DOCUMENT_META.mainCrossDec18ImageUrl}
                alt="Diagrama Canónico v1.1.0 (Composición Principal con centro inexistencia, 18 de diciembre de 2026): 16 tarjetas autoemparejadas dispuestas en 4 ramas alrededor de los 4 teseractos centrales con rótulo inexistencia"
                referrerPolicy="no-referrer"
                onError={() => setPlateError(true)}
                className={`w-full h-auto rounded block ${scope === 'lamina' ? 'max-w-full' : 'max-w-[340px]'}`}
              />
            ) : (
              <div className="py-16 text-center text-xs text-stone-300">
                Figura 2 · Centro «inexistencia» (18 dic. 2026).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Lámina vigente del autor (18 de diciembre de 2026 · p. 13 de la monografía): centro
            rotulado «inexistencia», autoemparejamiento con fase por línea y polaridad hacia adelante
            en arriba y derecha.
          </figcaption>
        </figure>
      </div>

      {/* Tabla de verificación T4-a..T4-f */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados IOM/TCD v1.1.0 — Centro «inexistencia» (18 dic. 2026 · T4-a..T4-f)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards}/16 tarjetas · V₄ = {'{e, O, V, C}'} · {inv.kleinOrbits.length} órbitas · centro «{inv.centerLabel}»
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Regla / Prueba</th>
                <th className="py-2.5 px-5">Criterio verificado en las 16 tarjetas</th>
                <th className="py-2.5 px-5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-a · Transcripción y Transversal por Brazo
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Numeración exacta <span className="font-mono">1..16</span> en 4 brazos de 4
                  tarjetas; cada rama porta los 4 términos y los 4 dominios una vez.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4aTranscriptionOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-b · Autoemparejamiento, Cubo y Fase por Línea
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  <span className="font-mono">izq = der</span>;{' '}
                  <span className="font-mono">{'{materia, real}'} ↦ ⧠</span> y{' '}
                  <span className="font-mono">{'{vacío, virtual}'} ↦ ⿻</span>; recta (
                  <span className="font-mono">{'{materia, vacío}'}</span>) = evolución y bucle (
                  <span className="font-mono">{'{real, virtual}'}</span>) = involución; roles{' '}
                  <span className="font-mono">ind→tot</span> en <strong>arr./der.</strong> y{' '}
                  <span className="font-mono">tot→ind</span> en <strong>izq./abj.</strong>
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4bSymmetryOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-c · Grupo de Klein V₄ = {'{e, O, V, C}'} · 3×8 Pares
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Opuestos O (<span className="font-mono">1↔5..12↔16</span>), Vecinas V (
                  <span className="font-mono">1↔2..15↔16</span>) y Composición C = O ∘ V (
                  <span className="font-mono">1↔6..12↔15</span>). 4 órbitas:{' '}
                  <span className="font-mono">
                    {'{1,2,5,6}, {3,4,7,8}, {9,10,13,14}, {11,12,15,16}'}
                  </span>
                  .
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4cKleinOk ? '✓ 3×8 · 4 órb. [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-d · Clausura y Confinamiento por Equiparación (§7.7)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  <span className="font-mono">{'{cuerpo, universo}'}</span> confinado a{' '}
                  <span className="font-mono">{'{vacío, real}'}</span> y{' '}
                  <span className="font-mono">{'{IA, internet}'}</span> a{' '}
                  <span className="font-mono">{'{materia, virtual}'}</span>; 8 pares{' '}
                  <span className="font-mono">(término, dominio)</span> distintos × 2 en brazos
                  opuestos.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4dClosureOk ? '✓ 8×2 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-e · Orientación por Brazo y Rótulo Central
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Arriba y derecha avanzan (<span className="font-mono">→/↺</span>); izquierda y abajo
                  retroceden (<span className="font-mono">←/↻</span>). Equilibrio{' '}
                  <span className="font-mono">8→ · 8← · 8↺ · 8↻</span>. El rótulo central{' '}
                  <span className="font-mono">«inexistencia»</span> consta en la lámina (no es un
                  campo de la transcripción).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4eGeometryOk ? '✓ 8/8/8/8 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-f · Control Negativo Exhaustivo (0b2e1362.py)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Toda mutación individual de campo (
                  <span className="font-mono tabular-nums">
                    {negControl.detectedMutations}/{negControl.totalMutations}
                  </span>
                  ) y todo intercambio entre pares de tarjetas (
                  <span className="font-mono tabular-nums">
                    {negControl.detectedSwaps}/{negControl.totalSwaps}
                  </span>
                  ) rompe las leyes o el cierre de Klein.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {negControl.passed ? '✓ 208+120 [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
