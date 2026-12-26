import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  AXIS_DOMAIN_MAP_DEC25,
  CANONICAL_DUAL_FACES_DEC25,
  DUAL_FACE_CENTER_TESSERACTS_DEC25,
  runCanonicalDualFacesDec25NegativeControl,
  verifyCanonicalDualFacesDec25Invariants,
  type CanonicalCardDec25,
  type CanonicalCrossBranchDec13,
  type CanonicalCrossPolarityDec13,
  type DomainLabel,
  type DualFaceAxisDec25,
  type DualFaceIdDec25,
  type MediatorTerm,
} from '../core/iomCore';
import { DOCUMENT_META, PYTHON_AUDIT_SUITE_DEC25_DUAL } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type DualScopeMode = 'ambas' | 'ladoA' | 'ladoB' | 'cruce' | 'laminas';
type DualAttrFilter = 'todas' | 'evolución' | 'involución' | 'solid' | 'dotted';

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

const TERM_ORDER: MediatorTerm[] = ['internet', 'cuerpo', 'universo', 'IA'];
const DOMAIN_ORDER: DomainLabel[] = ['vacío', 'real', 'materia', 'virtual'];
const AXIS_ORDER: DualFaceAxisDec25[] = ['A-V', 'A-H', 'B-V', 'B-H'];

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

function DualFaceCenterSvg({
  face,
  activeFace,
  activeBranch,
}: {
  face: DualFaceIdDec25;
  activeFace: DualFaceIdDec25;
  activeBranch: CanonicalCrossBranchDec13;
}) {
  const cfg = DUAL_FACE_CENTER_TESSERACTS_DEC25[face];
  const isFaceActive = activeFace === face;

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

  const vertLabel = cfg.vertical === 'outer-dotted' ? 'ext. ⿻ / int. ⧠' : 'ext. ⧠ / int. ⿻';
  const horizLabel = cfg.horizontal === 'outer-dotted' ? 'ext. ⿻ / int. ⧠' : 'ext. ⧠ / int. ⿻';

  return (
    <div className="bg-[#161918] text-[#FBF9F5] border border-stone-800 rounded-md p-4 flex flex-col justify-between items-center text-center gap-3 h-full">
      <div className="space-y-1">
        <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#E5D7B8]">
          Núcleo Lado {face} · Sin rótulo central
        </p>
        <p className="text-[11px] text-stone-300 leading-snug">
          Vertical: {cfg.vertical === 'outer-dotted' ? 'ext. punteado / int. continuo' : 'ext. continuo / int. punteado'}
          {' · '}
          Horizontal: {cfg.horizontal === 'outer-dotted' ? 'ext. punteado / int. continuo' : 'ext. continuo / int. punteado'}
        </p>
      </div>

      <svg
        viewBox="0 0 210 210"
        role="img"
        aria-label={`Cruz central de cuatro teseractos del Lado ${face} sin rótulo central`}
        className="w-full max-w-[220px] h-auto my-auto"
      >
        <line x1="105" y1="12" x2="105" y2="198" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="12" y1="105" x2="198" y2="105" stroke="#292D2B" strokeWidth="1" strokeDasharray="3 3" />
        {renderMiniTesseract(105, 40, cfg.vertical, isFaceActive && activeBranch === 'arriba')}
        {renderMiniTesseract(105, 170, cfg.vertical, isFaceActive && activeBranch === 'abajo')}
        {renderMiniTesseract(38, 105, cfg.horizontal, isFaceActive && activeBranch === 'izquierda')}
        {renderMiniTesseract(172, 105, cfg.horizontal, isFaceActive && activeBranch === 'derecha')}
      </svg>

      <div className="grid grid-cols-2 gap-2 w-full text-[10px] font-mono text-stone-300 border-t border-stone-800 pt-2.5">
        <div className="text-left">
          <span className="text-[#E5D7B8] block">
            Eje {face}-V ({face === 'A' ? '1–8' : '17–24'})
          </span>
          <span>{vertLabel}</span>
        </div>
        <div className="text-right">
          <span className="text-[#E5D7B8] block">
            Eje {face}-H ({face === 'A' ? '9–16' : '25–32'})
          </span>
          <span>{horizLabel}</span>
        </div>
      </div>
    </div>
  );
}

function DualCardTile({
  card,
  selected,
  isOpposite,
  isKleinOrbit,
  dimmed,
  onSelect,
}: {
  card: CanonicalCardDec25;
  selected: boolean;
  isOpposite: boolean;
  isKleinOrbit: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Card ${card.cardId} (Lado ${card.face} · ${card.branch}): ${card.leftSide} (${card.leftRole}) — ${card.rightSide} (${card.rightRole}), ${card.phase}, ${card.domain}, ${POL_SYMBOL[card.leftPolarity]}`}
      className={`w-full text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
        selected
          ? 'border-[#163832] ring-2 ring-[#163832]/35 shadow-sm'
          : isOpposite
            ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C]/50'
            : isKleinOrbit
              ? 'border-[#163832]/65 ring-1 ring-[#163832]/25'
              : 'border-stone-200 hover:border-stone-400'
      } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="px-2.5 py-1 bg-stone-100/90 border-b border-stone-200 flex flex-wrap items-center justify-between gap-1 text-[10px] font-mono text-stone-600 tabular-nums">
        <span className={selected ? 'text-[#163832] font-semibold' : ''}>
          Card {card.cardId} · {card.axis}
        </span>
        <span
          className={
            isOpposite
              ? 'text-[#8C6A1C] font-semibold'
              : isKleinOrbit
                ? 'text-[#163832] font-semibold'
                : ''
          }
        >
          {selected
            ? 'Sel.'
            : isOpposite
              ? 'Opuesto O'
              : isKleinOrbit
                ? AXIS_DOMAIN_MAP_DEC25[card.axis].kleinElement
                : `O ↔ C${card.oppositePartnerId}`}
        </span>
      </div>
      <div className="divide-y divide-stone-200">
        <div className="grid grid-cols-3 divide-x divide-stone-200 text-[10px] bg-[#FBF9F5]">
          <div className="px-1 py-1 text-center text-stone-600 leading-tight break-words">
            {ROLE_FULL[card.leftRole]}
          </div>
          <div
            className={`px-1 py-1 text-center font-semibold leading-tight break-words ${
              card.phase === 'involución' ? 'text-[#163832]' : 'text-[#8C6A1C]'
            }`}
          >
            {card.phase}
          </div>
          <div className="px-1 py-1 text-center text-stone-600 leading-tight break-words">
            {ROLE_FULL[card.rightRole]}
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-white">
          <div className="px-1 py-1.5 text-center font-mono text-[11.5px] font-semibold text-stone-900">
            {card.leftSide}
          </div>
          <div className="px-1 py-1 flex items-center justify-center">
            <WireframeCubeSvg style={card.cubeStyle} />
          </div>
          <div className="px-1 py-1.5 text-center font-mono text-[11.5px] font-semibold text-stone-900">
            {card.rightSide}
          </div>
        </div>
        <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-[#F3EFE6]/65">
          <div className="px-1 py-1 flex items-center justify-center">
            <PolarityGlyph polarity={card.leftPolarity} />
          </div>
          <div className="px-1 py-1 text-center font-mono text-[11px] font-semibold text-[#163832]">
            {card.domain}
          </div>
          <div className="px-1 py-1 flex items-center justify-center">
            <PolarityGlyph polarity={card.rightPolarity} />
          </div>
        </div>
      </div>
    </button>
  );
}

export function CanonicalDualFacesDec25View() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [scope, setScope] = useState<DualScopeMode>('ambas');
  const [attrFilter, setAttrFilter] = useState<DualAttrFilter>('todas');
  const [ladoAError, setLadoAError] = useState(false);
  const [ladoBError, setLadoBError] = useState(false);

  const inv = useMemo(() => verifyCanonicalDualFacesDec25Invariants(), []);
  const negControl = useMemo(() => runCanonicalDualFacesDec25NegativeControl(), []);

  const current = useMemo(
    () =>
      CANONICAL_DUAL_FACES_DEC25.find((c) => c.cardId === selectedId) ??
      CANONICAL_DUAL_FACES_DEC25[0],
    [selectedId]
  );

  const oppositeCard = useMemo(
    () =>
      CANONICAL_DUAL_FACES_DEC25.find((c) => c.cardId === current.oppositePartnerId) ??
      CANONICAL_DUAL_FACES_DEC25[4],
    [current]
  );

  // Órbita de Klein V₄ del término seleccionado a través de los 4 ejes (A-V, A-H, B-V, B-H)
  const kleinAxisOrbit = useMemo(() => {
    return AXIS_ORDER.map((axis) => {
      const pair = CANONICAL_DUAL_FACES_DEC25.filter(
        (c) => c.axis === axis && c.term === current.term
      );
      const preferred =
        pair.find((c) => c.cardId === current.cardId) ??
        pair.find((c) => c.leftRole === 'ind') ??
        pair[0];
      return {
        axis,
        kleinElement: AXIS_DOMAIN_MAP_DEC25[axis].kleinElement,
        preferred,
        pair,
      };
    });
  }, [current]);

  const kleinOrbitCardIds = useMemo(() => {
    const s = new Set<number>();
    for (const c of CANONICAL_DUAL_FACES_DEC25) {
      if (c.term === current.term && c.cardId !== current.cardId && c.cardId !== oppositeCard.cardId) {
        s.add(c.cardId);
      }
    }
    return s;
  }, [current, oppositeCard]);

  const matchesFilter = (c: CanonicalCardDec25): boolean => {
    if (attrFilter === 'todas') return true;
    if (attrFilter === 'evolución' || attrFilter === 'involución') return c.phase === attrFilter;
    return c.cubeStyle === attrFilter;
  };

  const getBranchCards = (face: DualFaceIdDec25, branch: CanonicalCrossBranchDec13) =>
    CANONICAL_DUAL_FACES_DEC25.filter((c) => c.face === face && c.branch === branch);

  const renderBranch = (
    face: DualFaceIdDec25,
    branch: CanonicalCrossBranchDec13,
    title: string,
    meta: string,
    accent: 'ochre' | 'forest'
  ) => (
    <div className="space-y-2.5">
      <div
        className={`${
          accent === 'ochre' ? 'bg-[#8C6A1C]' : 'bg-[#163832]'
        } text-[#FBF9F5] px-3 py-1.5 rounded-md flex flex-wrap items-center justify-between gap-1 text-[11px]`}
      >
        <span className="font-semibold">{title}</span>
        <span className="font-mono text-[10px] text-[#FBF9F5]/90">{meta}</span>
      </div>
      <div className="space-y-2">
        {getBranchCards(face, branch).map((card) => (
          <DualCardTile
            key={card.cardId}
            card={card}
            selected={card.cardId === current.cardId}
            isOpposite={card.cardId === oppositeCard.cardId}
            isKleinOrbit={kleinOrbitCardIds.has(card.cardId)}
            dimmed={!matchesFilter(card)}
            onSelect={() => setSelectedId(card.cardId)}
          />
        ))}
      </div>
    </div>
  );

  const renderFaceCross = (face: DualFaceIdDec25) => {
    const isA = face === 'A';
    return (
      <div className="space-y-3 bg-[#F3EFE6]/45 border border-stone-200 rounded-md p-3.5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2.5">
          <div>
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Lado {face} · Cards {isA ? '1–16' : '17–32'} ({isA ? '2048×1990' : '2048×2220'} px)
            </h3>
            <p className="font-mono text-[10.5px] text-stone-600">
              {isA
                ? 'A-V (e): ext. ⿻ / int. ⧠ · A-H (d₁): ext. ⧠ / int. ⿻ · ind→tot usa →/↺'
                : 'B-V (d₂): ext. ⧠ / int. ⿻ · B-H (d₁∘d₂): ext. ⿻ / int. ⧠ · ind→tot usa ←/↻'}
            </p>
          </div>
          <span className="font-mono text-[10.5px] font-semibold text-[#8C6A1C] tabular-nums">
            4→ · 4← · 4↺ · 4↻ · 8 evol. / 8 invol.
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-start-5 lg:col-span-4">
            {renderBranch(
              face,
              'arriba',
              isA ? 'Arriba · 1–4' : 'Arriba · 17–20',
              isA ? 'ind→tot · →/↺ · 0°' : 'ind→tot · ←/↻ · 90° CW',
              isA ? 'ochre' : 'forest'
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
          <div className="lg:col-span-4">
            {renderBranch(
              face,
              'izquierda',
              isA ? 'Izquierda · 9–12' : 'Izquierda · 25–28',
              isA ? 'ind→tot · ↺/→ · 90° CCW' : 'tot→ind · ↺/→ · 0°',
              isA ? 'ochre' : 'forest'
            )}
          </div>
          <div className="lg:col-span-4">
            <DualFaceCenterSvg face={face} activeFace={current.face} activeBranch={current.branch} />
          </div>
          <div className="lg:col-span-4">
            {renderBranch(
              face,
              'derecha',
              isA ? 'Derecha · 13–16' : 'Derecha · 29–32',
              isA ? 'tot→ind · ↻/← · 90° CW' : 'ind→tot · ↻/← · 0°',
              isA ? 'forest' : 'ochre'
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-start-5 lg:col-span-4">
            {renderBranch(
              face,
              'abajo',
              isA ? 'Abajo · 5–8' : 'Abajo · 21–24',
              isA ? 'tot→ind · ←/↻ · 180°' : 'tot→ind · →/↺ · 90° CW',
              isA ? 'forest' : 'ochre'
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Cabecera de edición vigente Dos Caras (25 dic. 2026) */}
      <div className="bg-white border-2 border-[#163832]/30 rounded-md px-5 py-4 flex flex-col xl:flex-row xl:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#163832]">
            Edición Principal Vigente · Dos Caras Lado A / Lado B (25 dic. 2026 · 32 configuraciones) [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Las dos láminas aportadas el <strong>25 de diciembre de 2026</strong> forman una sola
            versión de <strong>32 tarjetas autoemparejadas</strong> (<span className="font-mono">x | x</span>)
            sin rótulo central y con <strong>inversión exacta de los 4 teseractos centrales</strong>{' '}
            entre <strong>Lado A (1–16)</strong> y <strong>Lado B (17–32)</strong>. Frente a las
            ediciones del 14, 16 y 18 dic. (<span className="font-mono">8×2 = 16</span>), la unión{' '}
            <strong>A ∪ B</strong> restaura la cobertura completa{' '}
            <strong>16/16 pares (término, dominio) × 2 = 32</strong> bajo la acción del grupo de
            Klein <span className="font-mono">V₄ = {'{e, d₁, d₂, d₁∘d₂}'}</span> sobre los 4 ejes
            (<span className="font-mono">A-V, A-H, B-V, B-H</span>), con equilibrio{' '}
            <span className="font-mono">8→ · 8← · 8↺ · 8↻</span> (<span className="font-mono">4/4/4/4</span> por cara),{' '}
            <span className="font-mono">16 evolución / 16 involución</span> y cubos{' '}
            <StyleGlyph estilo="continuo" />/<StyleGlyph estilo="superpuesto" />.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3.5 shrink-0">
          <a
            href={DOCUMENT_META.dualFaceLadoAUrl}
            download={DOCUMENT_META.dualFaceLadoADownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lado A (2048×1990)
          </a>
          <a
            href={DOCUMENT_META.dualFaceLadoBUrl}
            download={DOCUMENT_META.dualFaceLadoBDownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Lado B (2048×2220)
          </a>
          <a
            href={DOCUMENT_META.pythonSuiteDec25Url}
            download={DOCUMENT_META.pythonSuiteDec25DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6A1C] underline underline-offset-4 hover:text-[#163832] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Suite Python ({PYTHON_AUDIT_SUITE_DEC25_DUAL.lines} lín.)
          </a>
        </div>
      </div>

      {/* Controles de disposición y filtros */}
      <div className="bg-white border border-stone-200 rounded-md p-3.5 space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10.5px] font-semibold text-stone-500 uppercase tracking-wide w-12 shrink-0">
            Vista
          </span>
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Disposición Dos Caras 25 dic">
            {(
              [
                { id: 'ambas', label: 'Ambas caras (32)' },
                { id: 'ladoA', label: 'Lado A (16)' },
                { id: 'ladoB', label: 'Lado B (16)' },
                { id: 'cruce', label: 'Cruce A↔B (16 pares)' },
                { id: 'laminas', label: 'Láminas originales' },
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
          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar 32 tarjetas por fase o cubo">
            {(
              [
                { id: 'todas', label: 'Todas (32)' },
                { id: 'evolución', label: 'Evolución (16)' },
                { id: 'involución', label: 'Involución (16)' },
                { id: 'solid', label: 'Continuo (16)' },
                { id: 'dotted', label: 'Punteado (16)' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setAttrFilter(f.id)}
                aria-pressed={attrFilter === f.id}
                className={`px-2.5 py-1 text-[11px] font-mono rounded border cursor-pointer transition-colors whitespace-nowrap ${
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
      </div>

      {/* Vistas principales */}
      {scope === 'ambas' && (
        <div className="space-y-6">
          {renderFaceCross('A')}
          {renderFaceCross('B')}
        </div>
      )}

      {scope === 'ladoA' && renderFaceCross('A')}
      {scope === 'ladoB' && renderFaceCross('B')}

      {/* Vista Cruce A↔B: Matriz 4×4 restaurada (16/16 pares × 2 = 32) */}
      {scope === 'cruce' && (
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-medium">
              Cruce completo A ↔ B: 16/16 pares (término, dominio) × 2 = 32 configuraciones
            </h3>
            <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
              Acción regular de Klein V₄ = {'{e, d₁, d₂, d₁∘d₂}'}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                  <th className="py-2.5 px-4">Término \ Dominio</th>
                  {DOMAIN_ORDER.map((dom) => (
                    <th key={dom} className="py-2.5 px-4 font-mono">
                      {dom} ({dom === 'materia' || dom === 'real' ? '⧠' : '⿻'})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {TERM_ORDER.map((term) => (
                  <tr key={term}>
                    <td className="py-3 px-4 font-mono font-semibold text-[#163832] bg-[#FBF9F5]">
                      {term}
                      <span className="block text-[10px] font-normal text-stone-500 mt-0.5 tabular-nums">
                        {inv.phaseByTerm[term].evolución} evol. / {inv.phaseByTerm[term].involución} invol.
                      </span>
                    </td>
                    {DOMAIN_ORDER.map((dom) => {
                      const pair = CANONICAL_DUAL_FACES_DEC25.filter(
                        (c) => c.term === term && c.domain === dom
                      );
                      const first = pair[0];
                      const second = pair[1];
                      const isSel =
                        pair.some((c) => c.cardId === current.cardId);
                      const dim = !pair.some(matchesFilter);
                      return (
                        <td
                          key={dom}
                          className={`py-2.5 px-3 align-top ${
                            isSel ? 'bg-[#F3EFE6]' : 'bg-white'
                          } ${dim ? 'opacity-30' : ''}`}
                        >
                          {first && second && (
                            <button
                              type="button"
                              onClick={() => setSelectedId(first.cardId)}
                              className="w-full text-left rounded border border-stone-200 hover:border-[#163832] p-2 space-y-1 cursor-pointer transition-colors"
                            >
                              <div className="flex items-center justify-between gap-1 font-mono text-[10.5px]">
                                <span className="font-semibold text-[#163832]">
                                  {first.axis} ({AXIS_DOMAIN_MAP_DEC25[first.axis].kleinElement})
                                </span>
                                <span
                                  className={
                                    first.phase === 'involución'
                                      ? 'text-[#163832]'
                                      : 'text-[#8C6A1C]'
                                  }
                                >
                                  {first.phase}
                                </span>
                              </div>
                              <div className="font-mono text-[11px] text-stone-800 tabular-nums">
                                C{first.cardId} ({first.leftRole} {POL_SYMBOL[first.leftPolarity]}) ↔ C{second.cardId} ({second.leftRole} {POL_SYMBOL[second.leftPolarity]})
                              </div>
                              <div className="text-[10px] text-stone-500">
                                Lado {first.face} · {first.branch} ↔ {second.branch}
                              </div>
                            </button>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Inspector Klein V₄ entre los 4 ejes + Láminas originales lado a lado */}
      <div className="space-y-6">
        <div className="bg-white border border-stone-200 rounded-md p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Inspector Dos Caras · Card {current.cardId} (Lado {current.face} · {current.axis} · {current.branch})
            </h3>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedId(oppositeCard.cardId)}
                className="font-semibold text-[#8C6A1C] underline underline-offset-4 cursor-pointer"
              >
                Saltar a opuesto O (C{oppositeCard.cardId})
              </button>
              <span className="text-stone-500">
                Rotación en lámina: <strong className="text-stone-800">{current.plateRotation}</strong>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6] border border-[#163832]/30 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Identidad (e) · Card {current.cardId} — Lado {current.face} · {current.axis} ({current.branch})
              </p>
              <p className="text-stone-900">
                {current.leftSide} ({current.leftRole}) — {current.rightSide} ({current.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {current.domain} · Fase: {current.phase} · {current.lineType === 'straight' ? 'recta' : 'bucle'}
              </p>
              <p className="text-stone-600">
                Cubo: {current.cubeStyle === 'solid' ? 'continuo ⧠' : 'punteado ⿻'} · Polaridad: {POL_SYMBOL[current.leftPolarity]} · Rot.: {current.plateRotation}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-[#8C6A1C]/40 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#8C6A1C]">
                Opuesto O · misma cara · Card {oppositeCard.cardId} ({oppositeCard.axis} · {oppositeCard.branch})
              </p>
              <p className="text-stone-900">
                {oppositeCard.leftSide} ({oppositeCard.leftRole}) — {oppositeCard.rightSide} ({oppositeCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {oppositeCard.domain} · Fase: {oppositeCard.phase} · {oppositeCard.lineType === 'straight' ? 'recta' : 'bucle'}
              </p>
              <p className="text-stone-600">
                Cubo: {oppositeCard.cubeStyle === 'solid' ? 'continuo ⧠' : 'punteado ⿻'} · Polaridad: {POL_SYMBOL[oppositeCard.leftPolarity]} · Rot.: {oppositeCard.plateRotation}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-sans font-semibold text-[#163832]">
              Órbita de Klein V₄ = {'{e, d₁, d₂, d₁∘d₂}'} del término «{current.term}» a través de los 4 ejes:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 font-mono text-[11px]">
              {kleinAxisOrbit.map(({ axis, kleinElement, preferred, pair }) => {
                const activeAxis = axis === current.axis;
                return (
                  <button
                    key={axis}
                    type="button"
                    onClick={() => setSelectedId(preferred.cardId)}
                    className={`text-left rounded p-3 border transition-colors cursor-pointer space-y-1 ${
                      activeAxis
                        ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                        : 'bg-[#FBF9F5] text-stone-800 border-stone-200 hover:border-[#8C6A1C]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold">
                        {axis} ({kleinElement})
                      </span>
                      <span className={activeAxis ? 'text-[#E5D7B8]' : 'text-[#8C6A1C]'}>
                        Lado {preferred.face}
                      </span>
                    </div>
                    <p className={activeAxis ? 'text-white font-semibold' : 'text-[#163832] font-semibold'}>
                      {preferred.term} · {preferred.domain}
                    </p>
                    <p className={activeAxis ? 'text-stone-200' : 'text-stone-600'}>
                      {preferred.phase} · {POL_SYMBOL[preferred.leftPolarity]} ({preferred.leftRole})
                    </p>
                    <p className={`text-[10px] ${activeAxis ? 'text-stone-300' : 'text-stone-500'}`}>
                      Par O: C{pair[0].cardId} ↔ C{pair[1].cardId} · {preferred.plateRotation}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-stone-600 leading-relaxed">
            <strong className="text-stone-800">Nota de trazabilidad (E-18):</strong> en el eje{' '}
            <span className="font-mono">A-V</span> rige{' '}
            <span className="font-mono">recta = evolución / bucle = involución</span>, mientras que
            en <span className="font-mono">A-H, B-V, B-H</span> rige{' '}
            <span className="font-mono">recta = involución / bucle = evolución</span>. Aunque el
            total global es exactamente <span className="font-mono">16/16</span>, el reparto por
            término resulta asimétrico:{' '}
            <span className="font-mono">
              internet={inv.phaseByTerm.internet.evolución} evol./{inv.phaseByTerm.internet.involución} invol.,
              cuerpo={inv.phaseByTerm.cuerpo.evolución}/{inv.phaseByTerm.cuerpo.involución},
              universo={inv.phaseByTerm.universo.evolución}/{inv.phaseByTerm.universo.involución},
              IA={inv.phaseByTerm.IA.evolución}/{inv.phaseByTerm.IA.involución}
            </span>
            . Además, en Lado A <span className="font-mono">ind→tot</span> usa{' '}
            <span className="font-mono">→/↺</span> y en Lado B usa{' '}
            <span className="font-mono">←/↻</span>.
          </p>
        </div>

        {/* Láminas originales lado a lado */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-6 items-start ${
            scope === 'laminas' ? 'ring-1 ring-[#163832]/20 rounded-md p-2 bg-[#F3EFE6]/40' : ''
          }`}
        >
          <figure className="bg-white border border-stone-200 rounded-md p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#163832]">
                Lámina original · Lado A (Cards 1–16)
              </span>
              <a
                href={DOCUMENT_META.dualFaceLadoAUrl}
                download={DOCUMENT_META.dualFaceLadoADownloadName}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
              >
                <Download className="w-3 h-3 shrink-0" />
                Descargar (2048×1990)
              </a>
            </div>
            <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
              {!ladoAError ? (
                <img
                  src={DOCUMENT_META.dualFaceLadoAUrl}
                  alt="Edición Dos Caras Lado A (25 dic. 2026): 16 tarjetas autoemparejadas alrededor de 4 teseractos sin rótulo central"
                  referrerPolicy="no-referrer"
                  onError={() => setLadoAError(true)}
                  className="w-full max-w-[480px] h-auto rounded block"
                />
              ) : (
                <div className="py-16 text-center text-xs text-stone-300">
                  Lado A · 25 dic. 2026 (2048×1990 px).
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
              Lado A (652 KB · 667.904 bytes · SHA-256 210306e0…20e9f2): eje vertical A-V (ext. ⿻ /
              int. ⧠) y eje horizontal A-H (ext. ⧠ / int. ⿻). Brazos rotados radialmente (0°, 180°,
              90° CCW, 90° CW).
            </figcaption>
          </figure>

          <figure className="bg-white border border-stone-200 rounded-md p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#163832]">
                Lámina original · Lado B (Cards 17–32)
              </span>
              <a
                href={DOCUMENT_META.dualFaceLadoBUrl}
                download={DOCUMENT_META.dualFaceLadoBDownloadName}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
              >
                <Download className="w-3 h-3 shrink-0" />
                Descargar (2048×2220)
              </a>
            </div>
            <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
              {!ladoBError ? (
                <img
                  src={DOCUMENT_META.dualFaceLadoBUrl}
                  alt="Edición Dos Caras Lado B (25 dic. 2026): 16 tarjetas autoemparejadas con núcleo de 4 teseractos invertido respecto al Lado A"
                  referrerPolicy="no-referrer"
                  onError={() => setLadoBError(true)}
                  className="w-full max-w-[480px] h-auto rounded block"
                />
              ) : (
                <div className="py-16 text-center text-xs text-stone-300">
                  Lado B · 25 dic. 2026 (2048×2220 px).
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
              Lado B (591 KB · 605.596 bytes · SHA-256 7d101082…54dd96): eje vertical B-V (ext. ⧠ /
              int. ⿻) y eje horizontal B-H (ext. ⿻ / int. ⧠). Inversión exacta del núcleo central
              respecto al Lado A.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Tabla de verificación T4-a..T4-f */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados — Edición Dos Caras (25 dic. 2026 · T4-a..T4-f)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards}/32 tarjetas · {inv.distinctTermDomainPairs}/16 pares × 2 · sin rótulo central
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Regla / Prueba</th>
                <th className="py-2.5 px-5">Criterio verificado en las 32 tarjetas (Lado A + Lado B)</th>
                <th className="py-2.5 px-5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-a · Transcripción y 8 Transversales
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Numeración exacta <span className="font-mono">1..16</span> (Lado A) y{' '}
                  <span className="font-mono">17..32</span> (Lado B). Cada uno de los 8 brazos porta
                  los 4 términos y los 4 dominios una vez.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4aTranscriptionOk ? '✓ 32/32 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-b · Autoemparejamiento, Cubo, Fase y Polaridad por Cara
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  <span className="font-mono">x | x</span>;{' '}
                  <span className="font-mono">{'{materia, real}'} ↦ ⧠</span> y{' '}
                  <span className="font-mono">{'{vacío, virtual}'} ↦ ⿻</span>; fase por eje/línea
                  (<span className="font-mono">E-18</span>); en A <span className="font-mono">ind→tot</span>{' '}
                  usa <span className="font-mono">→/↺</span> y en B usa{' '}
                  <span className="font-mono">←/↻</span>.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4bSymmetryOk ? '✓ 32/32 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-c · 16 Pares Opuestos O y Klein V₄ entre Ejes
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Involución <span className="font-mono">O</span> (<span className="font-mono">k ↔ k+4</span>{' '}
                  en la misma cara, 16 pares exactos) y acción regular{' '}
                  <span className="font-mono">V₄ = {'{e, d₁, d₂, d₁∘d₂}'}</span> sobre{' '}
                  <span className="font-mono">A-V, A-H, B-V, B-H</span>.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4cKleinOk ? '✓ 16 O · V₄ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-d · Clausura Completa Restaurada (16/16 × 2)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  La unión <span className="font-mono">Lado A ∪ Lado B</span> cubre exactamente los
                  16 pares <span className="font-mono">(término, dominio)</span> distintos, dos veces
                  cada uno (<span className="font-mono">32</span> tarjetas).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4dClosureOk ? '✓ 16×2 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-e · Equilibrio Global/Por Cara y Núcleo Invertido A↔B
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Global <span className="font-mono">8→ · 8← · 8↺ · 8↻</span> (<span className="font-mono">4/4/4/4</span>{' '}
                  por cara), <span className="font-mono">16 evol. / 16 invol.</span>,{' '}
                  <span className="font-mono">16 ⧠ / 16 ⿻</span>, 8 por término y dominio, e inversión
                  exacta de los 4 teseractos centrales <span className="font-mono">A ↔ B</span>.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {inv.t4eGeometryOk ? '✓ 8/8/8/8 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-f · Control Negativo Exhaustivo (suite derivada)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Toda mutación individual de campo (
                  <span className="font-mono tabular-nums">
                    {negControl.detectedMutations}/{negControl.totalMutations}
                  </span>
                  ) y todo intercambio entre pares (
                  <span className="font-mono tabular-nums">
                    {negControl.detectedSwaps}/{negControl.totalSwaps}
                  </span>
                  ) rompe al menos una ley estructural o la clausura.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D] whitespace-nowrap">
                  {negControl.passed ? '✓ 416+496 [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
