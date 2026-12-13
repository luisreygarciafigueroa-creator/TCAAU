import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  CANONICAL_CROSS_DEC13_V1_1,
  verifyCanonicalCrossDec13V11Invariants,
  type CanonicalCardDec13,
  type CanonicalCrossBranchDec13,
} from '../core/iomCore';
import { AUDIT_REPORT_DEC13_V1_1_0, DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type CrossScopeMode = 'cruz' | 'vertical' | 'horizontal' | 'lamina';
type CrossAttrFilter = 'todas' | 'evolución' | 'involución' | 'solid' | 'dotted';

const ROLE_FULL: Record<'ind' | 'tot', string> = {
  ind: 'individualidad',
  tot: 'totalidad',
};

const POL_SYMBOL: Record<'->' | 'ccw', string> = {
  '->': '→',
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

function PolarityGlyph({ polarity }: { polarity: '->' | 'ccw' }) {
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
          Núcleo Central · Cruz de 4 Teseractos
        </p>
        <p className="text-[11px] text-stone-300 leading-snug">
          Vertical: ext. punteado / int. continuo · Horizontal: ext. continuo / int. punteado
        </p>
      </div>

      <svg
        viewBox="0 0 210 210"
        role="img"
        aria-label="Cruz central de cuatro teseractos: superior e inferior con exterior punteado e interior continuo; izquierdo y derecho con exterior continuo e interior punteado"
        className="w-full max-w-[230px] h-auto my-auto"
      >
        {/* Líneas guía de eje */}
        <line x1="105" y1="12" x2="105" y2="198" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="12" y1="105" x2="198" y2="105" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />

        {/* Arriba */}
        {renderMiniTesseract(105, 42, 'outer-dotted', activeBranch === 'arriba')}
        {/* Abajo */}
        {renderMiniTesseract(105, 168, 'outer-dotted', activeBranch === 'abajo')}
        {/* Izquierda */}
        {renderMiniTesseract(42, 105, 'outer-solid', activeBranch === 'izquierda')}
        {/* Derecha */}
        {renderMiniTesseract(168, 105, 'outer-solid', activeBranch === 'derecha')}
      </svg>

      <div className="grid grid-cols-2 gap-2 w-full text-[10px] font-mono text-stone-300 border-t border-stone-800 pt-2.5">
        <div className="text-left">
          <span className="text-[#E5D7B8] block">Vertical (1–8)</span>
          <span>universo/IA: tot · ext. ⿻</span>
        </div>
        <div className="text-right">
          <span className="text-[#E5D7B8] block">Horizontal (9–16)</span>
          <span>universo/IA: ind · ext. ⧠</span>
        </div>
      </div>
    </div>
  );
}

function CrossCardTile({
  card,
  selected,
  isInverse,
  isOppositeArm,
  isAntipode,
  isCrossDual,
  dimmed,
  onSelect,
}: {
  card: CanonicalCardDec13;
  selected: boolean;
  isInverse: boolean;
  isOppositeArm: boolean;
  isAntipode: boolean;
  isCrossDual: boolean;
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
          : isInverse
            ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C]/50'
            : isOppositeArm
              ? 'border-[#163832]/75 ring-1 ring-[#163832]/30'
              : isAntipode
                ? 'border-stone-500 ring-1 ring-stone-400/45'
                : isCrossDual
                  ? 'border-[#1E4A42] border-dashed'
                  : 'border-stone-200 hover:border-stone-400'
      } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="px-2.5 py-1 bg-stone-100/90 border-b border-stone-200 flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-stone-600 tabular-nums">
        <span className={selected ? 'text-[#163832] font-semibold' : ''}>
          Card {card.cardId} · {card.axis === 'vertical' ? 'Vert.' : 'Horiz.'}
        </span>
        <span
          className={
            isInverse
              ? 'text-[#8C6A1C] font-semibold'
              : isOppositeArm
                ? 'text-[#163832] font-semibold'
                : ''
          }
        >
          {selected
            ? 'Seleccionada'
            : isInverse
              ? 'Inversa T4-c'
              : isOppositeArm
                ? 'Brazos op.'
                : isAntipode
                  ? 'Antípoda vec.'
                  : isCrossDual
                    ? 'Dual cruz.'
                    : `inv ↔ C${card.inversePartnerId}`}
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

export function CanonicalCrossDec13View() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [scope, setScope] = useState<CrossScopeMode>('cruz');
  const [attrFilter, setAttrFilter] = useState<CrossAttrFilter>('todas');
  const [plateError, setPlateError] = useState(false);

  const inv = useMemo(() => verifyCanonicalCrossDec13V11Invariants(), []);

  const current = useMemo(
    () =>
      CANONICAL_CROSS_DEC13_V1_1.find((c) => c.cardId === selectedId) ??
      CANONICAL_CROSS_DEC13_V1_1[0],
    [selectedId]
  );
  const inverseCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC13_V1_1.find((c) => c.cardId === current.inversePartnerId) ??
      CANONICAL_CROSS_DEC13_V1_1[5],
    [current]
  );
  const oppositeArmCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC13_V1_1.find((c) => c.cardId === current.oppositeArmPartnerId) ??
      CANONICAL_CROSS_DEC13_V1_1[4],
    [current]
  );
  const antipodeNeighborCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC13_V1_1.find((c) => c.cardId === current.antipodeNeighborId) ??
      CANONICAL_CROSS_DEC13_V1_1[1],
    [current]
  );
  const crossDualCard = useMemo(
    () =>
      CANONICAL_CROSS_DEC13_V1_1.find((c) => c.cardId === current.crossDispositionPartnerId) ??
      CANONICAL_CROSS_DEC13_V1_1[14],
    [current]
  );
  const currentKleinOrbit = useMemo(
    () =>
      [current.cardId, inverseCard.cardId, oppositeArmCard.cardId, antipodeNeighborCard.cardId].sort(
        (a, b) => a - b
      ),
    [current, inverseCard, oppositeArmCard, antipodeNeighborCard]
  );

  const arribaCards = useMemo(
    () => CANONICAL_CROSS_DEC13_V1_1.filter((c) => c.branch === 'arriba'),
    []
  );
  const abajoCards = useMemo(
    () => CANONICAL_CROSS_DEC13_V1_1.filter((c) => c.branch === 'abajo'),
    []
  );
  const izquierdaCards = useMemo(
    () => CANONICAL_CROSS_DEC13_V1_1.filter((c) => c.branch === 'izquierda'),
    []
  );
  const derechaCards = useMemo(
    () => CANONICAL_CROSS_DEC13_V1_1.filter((c) => c.branch === 'derecha'),
    []
  );

  const matchesFilter = (c: CanonicalCardDec13): boolean => {
    if (attrFilter === 'todas') return true;
    if (attrFilter === 'evolución' || attrFilter === 'involución') return c.phase === attrFilter;
    return c.cubeStyle === attrFilter;
  };

  const renderBranchCards = (cards: CanonicalCardDec13[]) => (
    <div className="space-y-2.5">
      {cards.map((card) => (
        <CrossCardTile
          key={card.cardId}
          card={card}
          selected={card.cardId === current.cardId}
          isInverse={card.cardId === inverseCard.cardId}
          isOppositeArm={card.cardId === oppositeArmCard.cardId}
          isAntipode={card.cardId === antipodeNeighborCard.cardId}
          isCrossDual={card.cardId === crossDualCard.cardId}
          dimmed={!matchesFilter(card)}
          onSelect={() => setSelectedId(card.cardId)}
        />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Cabecera de edición principal vigente (reemisión 13 dic 2026) */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Edición Principal Vigente · IOM/TCD v1.1.0 · Reemisión 13 dic. 2026 · Fig. 2 (p. 13) y Fig. 3 (p. 15) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            La <strong>Composición Principal en Cruz</strong> reúne las 16 configuraciones en 4 ramas
            de 4 tarjetas alrededor de los 4 teseractos centrales (<span className="font-mono">1–4</span>{' '}
            arriba y <span className="font-mono">5–8</span> abajo en el eje vertical —Fig. 3, p. 15—;{' '}
            <span className="font-mono">9–12</span> izquierda y{' '}
            <span className="font-mono">13–16</span> derecha en el eje horizontal). Todas las
            rectas portan <span className="font-mono font-semibold">→/→</span> y todos los bucles{' '}
            <span className="font-mono font-semibold">↺/↺</span> (<span className="font-mono">T4-b</span>);
            dentro de cada disposición actúan <strong>tres involuciones</strong> en grupo de Klein{' '}
            <span className="font-mono">V₄</span> (inversión <span className="font-mono">T4-c</span>,
            brazos opuestos con cubo invertido y antípoda vecina, con cubos{' '}
            <StyleGlyph estilo="continuo" />/<StyleGlyph estilo="superpuesto" />).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={DOCUMENT_META.mainCrossDec13ImageUrl}
            download={DOCUMENT_META.mainCrossDec13DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lámina Fig. 2 (864×1152)
          </a>
        </div>
      </div>

      {/* Controles de disposición y filtros */}
      <div className="bg-white border border-stone-200 rounded-md p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Disposición de la cruz 13 dic">
          {(
            [
              { id: 'cruz', label: 'Composición en cruz (16)' },
              { id: 'vertical', label: 'Eje vertical · Fig. 3 (1–8)' },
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

      {/* Vista espacial en cruz (16 tarjetas alrededor de la cruz central) */}
      {scope === 'cruz' && (
        <div className="space-y-4">
          {/* Brazo superior (Cards 1–4) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-start-5 lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama arriba · Cards 1–4</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">dominio arriba</span>
              </div>
              {renderBranchCards(arribaCards)}
            </div>
          </div>

          {/* Brazos horizontales + Cruz central */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama izquierda · Cards 9–12</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
              </div>
              {renderBranchCards(izquierdaCards)}
            </div>

            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>

            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama derecha · Cards 13–16</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">dominio arriba</span>
              </div>
              {renderBranchCards(derechaCards)}
            </div>
          </div>

          {/* Brazo inferior (Cards 5–8) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-start-5 lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama abajo · Cards 5–8</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
              </div>
              {renderBranchCards(abajoCards)}
            </div>
          </div>
        </div>
      )}

      {/* Vista Eje Vertical (Fig. 3 · p. 15: Cards 1–8) */}
      {scope === 'vertical' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <h3 className="font-serif text-lg font-semibold text-[#163832]">
              Disposición Vertical · Figura 3 (p. 15 · Cards 1–8)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              universo/IA: tot · cuerpo/internet: ind · pares inversos T4-c: 1↔6, 2↔5, 3↔8, 4↔7
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama arriba · Cards 1–4</span>
                <span className="font-mono text-[11px]">dominio arriba</span>
              </div>
              {renderBranchCards(arribaCards)}
            </div>
            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama abajo · Cards 5–8</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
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
              Disposición Horizontal (Cards 9–16)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              universo/IA: ind · cuerpo/internet: tot · pares inversos T4-c: 9↔14, 10↔13, 11↔16, 12↔15
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama izquierda · Cards 9–12</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
              </div>
              {renderBranchCards(izquierdaCards)}
            </div>
            <div className="lg:col-span-4">
              <CrossCenterSvg activeBranch={current.branch} />
            </div>
            <div className="lg:col-span-4 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Rama derecha · Cards 13–16</span>
                <span className="font-mono text-[11px]">dominio arriba</span>
              </div>
              {renderBranchCards(derechaCards)}
            </div>
          </div>
        </div>
      )}

      {/* Inspector del grupo de Klein (3 involuciones) + Dual entre disposiciones + Lámina original */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Inspector grupo de Klein (3 involuciones): Card {current.cardId} ({BRANCH_LABEL[current.branch]})
            </h3>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedId(inverseCard.cardId)}
                className="font-semibold text-[#8C6A1C] underline underline-offset-4 cursor-pointer"
              >
                Inversa T4-c (C{inverseCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(oppositeArmCard.cardId)}
                className="font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
              >
                Brazos opuestos (C{oppositeArmCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(antipodeNeighborCard.cardId)}
                className="font-semibold text-stone-700 underline underline-offset-4 cursor-pointer"
              >
                Antípoda vecina (C{antipodeNeighborCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(crossDualCard.cardId)}
                className="font-semibold text-[#1E4A42] underline underline-offset-4 cursor-pointer"
              >
                Dual cruzada (C{crossDualCard.cardId})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Identidad · Card {current.cardId} ({current.axis} · {current.branch})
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
                1ª invol. · Inversa T4-c: Card {inverseCard.cardId} ({inverseCard.branch})
              </p>
              <p className="text-stone-900">
                {inverseCard.leftSide} ({inverseCard.leftRole}) — {inverseCard.rightSide} (
                {inverseCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {inverseCard.domain} · Fase: {inverseCard.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {inverseCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {inverseCard.lineType === 'straight' ? 'recta' : 'bucle'} ·{' '}
                {POL_SYMBOL[inverseCard.leftPolarity]}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-[#163832]/35 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                2ª invol. · Brazos opuestos: Card {oppositeArmCard.cardId} ({oppositeArmCard.branch})
              </p>
              <p className="text-stone-900">
                {oppositeArmCard.leftSide} ({oppositeArmCard.leftRole}) —{' '}
                {oppositeArmCard.rightSide} ({oppositeArmCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {oppositeArmCard.domain} · Fase: {oppositeArmCard.phase}
              </p>
              <p className="text-stone-700">
                Cubo invertido: {oppositeArmCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {oppositeArmCard.lineType === 'straight' ? 'recta' : 'bucle'}
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-stone-800">
                3ª invol. · Antípoda vecina (inv ∘ arm): Card {antipodeNeighborCard.cardId}
              </p>
              <p className="text-stone-800">
                {antipodeNeighborCard.leftSide} ({antipodeNeighborCard.leftRole}) —{' '}
                {antipodeNeighborCard.rightSide} ({antipodeNeighborCard.rightRole})
              </p>
              <p className="text-stone-600">
                Dominio: {antipodeNeighborCard.domain} (
                {antipodeNeighborCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'}) ·{' '}
                {antipodeNeighborCard.phase}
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
                inv(C{current.cardId})=C{inverseCard.cardId} · arm=C{oppositeArmCard.cardId} · inv∘arm=C
                {antipodeNeighborCard.cardId}
              </p>
            </div>

            <div className="bg-stone-50 border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Dual entre disposiciones: Card {crossDualCard.cardId} ({crossDualCard.axis})
              </p>
              <p className="text-stone-800">
                {crossDualCard.leftSide} ({crossDualCard.leftRole}) — {crossDualCard.rightSide} (
                {crossDualCard.rightRole})
              </p>
              <p className="text-stone-600">
                Traduce {current.domain} ↔ {crossDualCard.domain} · misma fase ({crossDualCard.phase})
              </p>
            </div>
          </div>

          <p className="text-stone-600 leading-relaxed">
            Dentro de cada disposición actúan tres involuciones en grupo de Klein{' '}
            <span className="font-mono">V₄</span> (p. 14):{' '}
            <strong className="text-stone-800">1) Inversión</strong> (permuta lados/roles y alterna
            fase preservando {current.domain});{' '}
            <strong className="text-stone-800">2) Brazos opuestos</strong> (conserva par, roles, fase
            y línea, cambiando {current.domain} ↔ {oppositeArmCard.domain} con el cubo invertido); y{' '}
            <strong className="text-stone-800">3) Antípoda vecina</strong> (composición exacta de las
            dos primeras). Entre ejes,{' '}
            <span className="font-mono">C{current.cardId} ↔ C{crossDualCard.cardId}</span> traduce{' '}
            <span className="font-mono">materia ↔ real</span> y{' '}
            <span className="font-mono">vacío ↔ virtual</span>.
          </p>
        </div>

        {/* Lámina principal original (Fig. 2 p. 13 · 13 dic. 2026) */}
        <figure className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">
              Figura 2 vigente · Composición Principal en Cruz
            </span>
            <a
              href={DOCUMENT_META.mainCrossDec13ImageUrl}
              download={DOCUMENT_META.mainCrossDec13DownloadName}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3 h-3 shrink-0" />
              Descargar (864×1152)
            </a>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
            {!plateError ? (
              <img
                src={DOCUMENT_META.mainCrossDec13ImageUrl}
                alt="Diagrama Canónico v1.1.0 (Composición Principal en Cruz, 13 de diciembre de 2026): 16 tarjetas dispuestas en 4 ramas alrededor de los 4 teseractos centrales"
                referrerPolicy="no-referrer"
                onError={() => setPlateError(true)}
                className={`w-full h-auto rounded block ${scope === 'lamina' ? 'max-w-full' : 'max-w-[340px]'}`}
              />
            ) : (
              <div className="py-16 text-center text-xs text-stone-300">
                Figura 2 · Composición Principal en Cruz (13 dic. 2026).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Lámina del autor (13 de diciembre de 2026 · p. 13 de la monografía): las 4 ramas
            integran en un solo plano los ejes vertical (Cards 1–8) y horizontal (Cards 9–16).
          </figcaption>
        </figure>
      </div>

      {/* Tabla de verificación T4-a, T4-b, T4-c, grupo de Klein y leyes internas */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados IOM/TCD v1.1.0 — Composición Principal en Cruz (reemisión 13 dic. 2026)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards}/16 tarjetas · 3 involuciones Klein V₄ · {inv.kleinOrbits.length} órbitas · 0 discrepancias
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
                  T4-a · Clausura Dominio → Cubo/Línea
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  materia=(continuo, recta), vacío=(punteado, recta), real=(continuo, bucle),
                  virtual=(punteado, bucle). 4 tarjetas por dominio.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4aClosureOk && inv.eachDomainAppearsFourTimes ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-b · Direccionalidad Universal
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Toda recta (materia, vacío; 8 tarjetas) porta →/→; todo bucle (real, virtual; 8
                  tarjetas) porta ccw/ccw (↺). Cero flechas opuestas locales.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4bGeometryOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Leyes de Fase y Rol por Eje
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Fase: izq. {'{universo, cuerpo}'} → evolución; {'{internet, IA}'} → involución.
                  Roles: vertical {'{universo, IA}'}=tot; horizontal {'{universo, IA}'}=ind.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.phaseByLeftFamilyOk && inv.roleByGroupDispositionOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-c · 1ª Involución: Inversión Especular
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  {AUDIT_REPORT_DEC13_V1_1_0.inversePairs.map((p) => (
                    <span key={p.pair} className="inline-block mr-3 font-mono text-[11px]">
                      {p.pair}: C{p.a.split(' ')[1]}↔C{p.b.split(' ')[1]}
                    </span>
                  ))}
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4cSymmetryOk ? '✓ 8/8 pares [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Grupo de Klein V₄ · 3 Involuciones (pp. 14/16/38)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  1) Inversión (<span className="font-mono">1↔6..12↔15</span>); 2) Brazos opuestos con
                  cubo invertido (<span className="font-mono">1↔5..12↔16</span>); 3) Antípoda vecina (
                  <span className="font-mono">1↔2..15↔16</span> = inv ∘ arm). 4 órbitas:{' '}
                  <span className="font-mono">
                    {'{1,2,5,6}, {3,4,7,8}, {9,10,13,14}, {11,12,15,16}'}
                  </span>
                  .
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.kleinThreeInvolutionsHold && inv.oppositeArmHolds && inv.antipodeNeighborsHold
                    ? '✓ 3×8 · 4 órb. [V]'
                    : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Traducción Cruzada Entre Disposiciones
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Eje vertical (1–8) ↔ horizontal (9–16) conserva extremos y fase, traduce{' '}
                  <span className="font-mono">materia↔real</span> y{' '}
                  <span className="font-mono">vacío↔virtual</span> e invierte{' '}
                  <span className="font-mono">ind↔tot</span>.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.crossDispositionDualsHold ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
