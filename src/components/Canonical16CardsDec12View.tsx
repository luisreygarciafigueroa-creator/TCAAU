import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  CANONICAL_CARDS_DEC12_V1_1,
  verifyCanonicalCardsDec12V11Invariants,
  type CanonicalCardDec12,
  type CardPolarityCode,
} from '../core/iomCore';
import { AUDIT_REPORT_DEC12_V1_1_0, DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type ScopeMode = 'ambas' | 'imagen2' | 'imagen1' | 'cruz';
type AttrFilter = 'todas' | 'evolución' | 'involución' | 'solid' | 'dotted';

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

function PolarityGlyph({ polarity }: { polarity: CardPolarityCode }) {
  if (polarity === '->' || polarity === '<-') {
    return (
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-5 h-3.5 mx-auto text-stone-700">
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.4" />
        {polarity === '->' ? (
          <polyline
            points="15.5,3.5 20,7 15.5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points="6.5,3.5 2,7 6.5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className="w-4 h-4 mx-auto text-stone-700">
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.35" />
      {polarity === 'cw' ? (
        <polyline
          points="12.2,7.2 14.5,10.2 16.4,7.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <polyline
          points="1.6,7.4 3.5,10.2 5.8,7.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function AxisTesseractGlyph({
  variant,
  label,
  sublabel,
}: {
  variant: 'outer-solid' | 'outer-dotted';
  label: string;
  sublabel: string;
}) {
  const outerSolid = variant === 'outer-solid';
  return (
    <div className="bg-[#1F2422] border border-stone-700/70 rounded p-3 flex flex-col items-center text-center gap-1.5">
      <svg viewBox="0 0 72 60" className="w-16 h-14" aria-hidden="true">
        <rect
          x="10"
          y="8"
          width="40"
          height="36"
          fill="none"
          stroke="#FBF9F5"
          strokeWidth={outerSolid ? '1.9' : '1.6'}
          strokeDasharray={outerSolid ? undefined : '3 2.5'}
        />
        <rect
          x="22"
          y="14"
          width="40"
          height="36"
          fill="none"
          stroke="#D6D3D1"
          strokeWidth="1.15"
          strokeDasharray={outerSolid ? undefined : '2.5 2.5'}
          opacity="0.7"
        />
        <line x1="10" y1="8" x2="22" y2="14" stroke="#A8A29E" strokeWidth="0.9" />
        <line x1="50" y1="8" x2="62" y2="14" stroke="#A8A29E" strokeWidth="0.9" />
        <line x1="10" y1="44" x2="22" y2="50" stroke="#A8A29E" strokeWidth="0.9" />
        <line x1="50" y1="44" x2="62" y2="50" stroke="#A8A29E" strokeWidth="0.9" />
        <rect
          x="24"
          y="20"
          width="20"
          height="18"
          fill="none"
          stroke="#FBF9F5"
          strokeWidth={outerSolid ? '1.6' : '1.9'}
          strokeDasharray={outerSolid ? '2.5 2.2' : undefined}
        />
        <line x1="10" y1="8" x2="24" y2="20" stroke="#78716C" strokeWidth="0.85" />
        <line x1="50" y1="8" x2="44" y2="20" stroke="#78716C" strokeWidth="0.85" />
        <line x1="10" y1="44" x2="24" y2="38" stroke="#78716C" strokeWidth="0.85" />
        <line x1="50" y1="44" x2="44" y2="38" stroke="#78716C" strokeWidth="0.85" />
      </svg>
      <p className="font-mono text-[10.5px] font-semibold text-[#E5D7B8]">{label}</p>
      <p className="font-mono text-[10px] text-stone-300 leading-tight">{sublabel}</p>
    </div>
  );
}

const ROLE_FULL: Record<'ind' | 'tot', string> = {
  ind: 'individualidad',
  tot: 'totalidad',
};

const POL_SYMBOL: Record<CardPolarityCode, string> = {
  '->': '→',
  '<-': '←',
  cw: '↻',
  ccw: '↺',
};

function DiagramCardTile({
  card,
  selected,
  isInverse,
  isVisualDual,
  dimmed,
  onSelect,
}: {
  card: CanonicalCardDec12;
  selected: boolean;
  isInverse: boolean;
  isVisualDual: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const roleRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 text-[10.5px] sm:text-[11px] bg-[#FBF9F5]">
      <div className="px-1.5 py-1.5 text-center text-stone-600 truncate">
        {ROLE_FULL[card.leftRole]}
      </div>
      <div
        className={`px-1.5 py-1.5 text-center font-semibold truncate ${
          card.phase === 'involución' ? 'text-[#163832]' : 'text-[#8C6A1C]'
        }`}
      >
        {card.phase}
      </div>
      <div className="px-1.5 py-1.5 text-center text-stone-600 truncate">
        {ROLE_FULL[card.rightRole]}
      </div>
    </div>
  );

  const carrierRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-white">
      <div className="px-2 py-2 text-center font-mono text-xs sm:text-[13px] font-semibold text-stone-900">
        {card.leftSide}
      </div>
      <div className="px-2 py-1.5 flex items-center justify-center">
        <WireframeCubeSvg style={card.cubeStyle} />
      </div>
      <div className="px-2 py-2 text-center font-mono text-xs sm:text-[13px] font-semibold text-stone-900">
        {card.rightSide}
      </div>
    </div>
  );

  const domainRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-[#F3EFE6]/65">
      <div className="px-2 py-1.5 flex items-center justify-center">
        <PolarityGlyph polarity={card.leftPolarity} />
      </div>
      <div className="px-2 py-1.5 text-center font-mono text-xs font-semibold text-[#163832]">
        {card.domain}
      </div>
      <div className="px-2 py-1.5 flex items-center justify-center">
        <PolarityGlyph polarity={card.rightPolarity} />
      </div>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Card ${card.cardId} (Img ${card.sourceImg}): ${card.leftSide} (${card.leftRole}) — ${card.rightSide} (${card.rightRole}), ${card.phase}, ${card.domain}, ${POL_SYMBOL[card.leftPolarity]}`}
      className={`w-full text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
        selected
          ? 'border-[#163832] ring-2 ring-[#163832]/35 shadow-sm'
          : isInverse
            ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C]/45'
            : isVisualDual
              ? 'border-stone-500 ring-1 ring-stone-400/40'
              : 'border-stone-200 hover:border-stone-400'
      } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="px-3 py-1 bg-stone-100/90 border-b border-stone-200 flex items-center justify-between text-[10px] font-mono text-stone-600 tabular-nums">
        <span className={selected ? 'text-[#163832] font-semibold' : ''}>
          Card {card.cardId} · Img {card.sourceImg}
        </span>
        <span className={isInverse ? 'text-[#8C6A1C] font-semibold' : ''}>
          inv ↔ C{card.inversePartnerId} · {card.cubeStyle === 'solid' ? 'continuo' : 'punteado'}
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

export function Canonical16CardsDec12View() {
  const [selectedId, setSelectedId] = useState<number>(9);
  const [scope, setScope] = useState<ScopeMode>('ambas');
  const [attrFilter, setAttrFilter] = useState<AttrFilter>('todas');
  const [img2Error, setImg2Error] = useState(false);
  const [img1Error, setImg1Error] = useState(false);
  const [crossError, setCrossError] = useState(false);

  const inv = useMemo(() => verifyCanonicalCardsDec12V11Invariants(), []);
  const current = useMemo(
    () =>
      CANONICAL_CARDS_DEC12_V1_1.find((c) => c.cardId === selectedId) ??
      CANONICAL_CARDS_DEC12_V1_1[8],
    [selectedId]
  );
  const inverseCard = useMemo(
    () =>
      CANONICAL_CARDS_DEC12_V1_1.find((c) => c.cardId === current.inversePartnerId) ??
      CANONICAL_CARDS_DEC12_V1_1[15],
    [current]
  );
  const visualDualCard = useMemo(
    () =>
      CANONICAL_CARDS_DEC12_V1_1.find((c) => c.cardId === current.visualDualId) ??
      CANONICAL_CARDS_DEC12_V1_1[12],
    [current]
  );

  const img1Top = useMemo(
    () => CANONICAL_CARDS_DEC12_V1_1.filter((c) => c.sourceImg === 1 && c.half === 'superior'),
    []
  );
  const img1Bottom = useMemo(
    () => CANONICAL_CARDS_DEC12_V1_1.filter((c) => c.sourceImg === 1 && c.half === 'inferior'),
    []
  );
  const img2Left = useMemo(
    () => CANONICAL_CARDS_DEC12_V1_1.filter((c) => c.sourceImg === 2 && c.column === 'izquierda'),
    []
  );
  const img2Right = useMemo(
    () => CANONICAL_CARDS_DEC12_V1_1.filter((c) => c.sourceImg === 2 && c.column === 'derecha'),
    []
  );

  const matchesFilter = (c: CanonicalCardDec12): boolean => {
    if (attrFilter === 'todas') return true;
    if (attrFilter === 'evolución' || attrFilter === 'involución') return c.phase === attrFilter;
    return c.cubeStyle === attrFilter;
  };

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Referencia Canónica Exclusiva · IOM/TCD v1.1.0 · 11–12 de diciembre de 2026 · 16 Tarjetas [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Unifica las <strong>16 configuraciones canónicas</strong> en dos arreglos (Imagen 1
            vertical: <span className="font-mono">Cards 1–8</span>; Imagen 2 cuadrícula horizontal:{' '}
            <span className="font-mono">Cards 9–16</span>) junto con la{' '}
            <strong>Cruz de 4 Teseractos (11 dic.)</strong>. Cada tarjeta satisface la biyección{' '}
            <span className="font-mono">T4-a</span> (dominio → fase, cubo{' '}
            <StyleGlyph estilo="continuo" />/<StyleGlyph estilo="superpuesto" /> y línea),{' '}
            <span className="font-mono">T4-b</span> (rol → polaridad) y{' '}
            <span className="font-mono">T4-c</span> (8 pares inversos bidireccionales exactos).
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={DOCUMENT_META.horizontalCardsDec12ImageUrl}
            download={DOCUMENT_META.horizontalCardsDec12DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Img. 2 (2503×1303)
          </a>
          <a
            href={DOCUMENT_META.verticalCardsDec12ImageUrl}
            download={DOCUMENT_META.verticalCardsDec12DownloadName}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            Img. 1 (591×2503)
          </a>
        </div>
      </div>

      {/* Controles de ámbito y filtro */}
      <div className="bg-white border border-stone-200 rounded-md p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Arreglo visual v1.1.0">
          {(
            [
              { id: 'ambas', label: 'Ambas láminas (16)' },
              { id: 'imagen2', label: 'Img. 2 · Horizontal (9–16)' },
              { id: 'imagen1', label: 'Img. 1 · Vertical (1–8)' },
              { id: 'cruz', label: 'Cruz 4 Teseractos (11 dic.)' },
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

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filtrar atributos">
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

      {/* Imagen 2 · Cuadrícula Horizontal (Cards 9–16) */}
      {(scope === 'ambas' || scope === 'imagen2') && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <h3 className="font-serif text-lg font-semibold text-[#163832]">
              Imagen 2 · Cuadrícula Horizontal (Cards 9–16 · 12 dic. 2026)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              Eje horizontal: 2 teseractos ext. continuo / int. punteado · Pares inversos 9↔16, 10↔15, 11↔14, 12↔13
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Columna izquierda · Cards 9–12</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
              </div>
              {img2Left.map((card) => (
                <DiagramCardTile
                  key={card.cardId}
                  card={card}
                  selected={card.cardId === current.cardId}
                  isInverse={card.cardId === inverseCard.cardId}
                  isVisualDual={card.cardId === visualDualCard.cardId}
                  dimmed={!matchesFilter(card)}
                  onSelect={() => setSelectedId(card.cardId)}
                />
              ))}
            </div>

            <div className="lg:col-span-2 bg-[#161918] text-[#FBF9F5] border border-stone-800 rounded-md p-3.5 flex flex-col justify-between gap-3">
              <div className="text-center space-y-1">
                <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#E5D7B8] leading-snug">
                  Eje horizontal · Img. 2
                </p>
                <p className="text-[11px] text-stone-300 leading-snug">
                  2 teseractos duales · brazalete horizontal de la Cruz (11 dic.)
                </p>
              </div>
              <div className="space-y-3 my-auto">
                <AxisTesseractGlyph
                  variant="outer-solid"
                  label="Teseracto izquierdo"
                  sublabel="ext. continuo / int. punteado"
                />
                <AxisTesseractGlyph
                  variant="outer-solid"
                  label="Teseracto derecho"
                  sublabel="ext. continuo / int. punteado"
                />
              </div>
              <p className="text-[10px] text-stone-400 text-center leading-snug">
                Cada fila cruza el mismo par portador volteando cubo y dominio.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Columna derecha · Cards 13–16</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">dominio arriba</span>
              </div>
              {img2Right.map((card) => (
                <DiagramCardTile
                  key={card.cardId}
                  card={card}
                  selected={card.cardId === current.cardId}
                  isInverse={card.cardId === inverseCard.cardId}
                  isVisualDual={card.cardId === visualDualCard.cardId}
                  dimmed={!matchesFilter(card)}
                  onSelect={() => setSelectedId(card.cardId)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Imagen 1 · Columna Vertical (Cards 1–8) */}
      {(scope === 'ambas' || scope === 'imagen1') && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <h3 className="font-serif text-lg font-semibold text-[#163832]">
              Imagen 1 · Columna Vertical (Cards 1–8 · 12 dic. 2026)
            </h3>
            <span className="font-mono text-[11px] text-[#8C6A1C]">
              Eje vertical: 2 teseractos ext. punteado / int. continuo · Pares inversos 1↔8, 2↔7, 3↔6, 4↔5
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Mitad superior · Cards 1–4</span>
                <span className="font-mono text-[11px] text-[#FBF9F5]/90">dominio arriba</span>
              </div>
              {img1Top.map((card) => (
                <DiagramCardTile
                  key={card.cardId}
                  card={card}
                  selected={card.cardId === current.cardId}
                  isInverse={card.cardId === inverseCard.cardId}
                  isVisualDual={card.cardId === visualDualCard.cardId}
                  dimmed={!matchesFilter(card)}
                  onSelect={() => setSelectedId(card.cardId)}
                />
              ))}
            </div>

            <div className="lg:col-span-2 bg-[#161918] text-[#FBF9F5] border border-stone-800 rounded-md p-3.5 flex flex-col justify-between gap-3">
              <div className="text-center space-y-1">
                <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#E5D7B8]">
                  Eje vertical (Img. 1)
                </p>
                <p className="text-[11px] text-stone-300 leading-snug">
                  2 teseractos duales · columna vertical de la Cruz (11 dic.)
                </p>
              </div>
              <div className="space-y-3 my-auto">
                <AxisTesseractGlyph
                  variant="outer-dotted"
                  label="Teseracto superior"
                  sublabel="ext. punteado / int. continuo"
                />
                <AxisTesseractGlyph
                  variant="outer-dotted"
                  label="Teseracto inferior"
                  sublabel="ext. punteado / int. continuo"
                />
              </div>
              <p className="text-[10px] text-stone-400 text-center leading-snug">
                Invierte bandas y voltea el dominio respecto a Cards 5–8.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
                <span className="font-semibold">Mitad inferior · Cards 5–8</span>
                <span className="font-mono text-[11px] text-[#E5D7B8]">roles arriba</span>
              </div>
              {img1Bottom.map((card) => (
                <DiagramCardTile
                  key={card.cardId}
                  card={card}
                  selected={card.cardId === current.cardId}
                  isInverse={card.cardId === inverseCard.cardId}
                  isVisualDual={card.cardId === visualDualCard.cardId}
                  dimmed={!matchesFilter(card)}
                  onSelect={() => setSelectedId(card.cardId)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Inspector de Simetría e Inversión T4-c + Láminas Originales */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-5 space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Inspector T4-c: Card {current.cardId} ↔ Inversa exacta Card {inverseCard.cardId}
            </h3>
            <div className="flex items-center gap-3 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedId(inverseCard.cardId)}
                className="font-semibold text-[#8C6A1C] underline underline-offset-4 cursor-pointer"
              >
                Ir a inversa (C{inverseCard.cardId})
              </button>
              <button
                type="button"
                onClick={() => setSelectedId(visualDualCard.cardId)}
                className="font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
              >
                Dual visual (C{visualDualCard.cardId})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Card {current.cardId} (Imagen {current.sourceImg})
              </p>
              <p className="text-stone-900">
                {current.leftSide} ({current.leftRole}) — {current.rightSide} ({current.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {current.domain} · {current.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {current.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {current.lineType === 'straight' ? 'recta' : 'bucle'} ·{' '}
                {POL_SYMBOL[current.leftPolarity]}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#8C6A1C]">
                Inversa T4-c: Card {inverseCard.cardId} (Imagen {inverseCard.sourceImg})
              </p>
              <p className="text-stone-900">
                {inverseCard.leftSide} ({inverseCard.leftRole}) — {inverseCard.rightSide} (
                {inverseCard.rightRole})
              </p>
              <p className="text-stone-800">
                Dominio: {inverseCard.domain} · {inverseCard.phase}
              </p>
              <p className="text-stone-700">
                Cubo: {inverseCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'} ·{' '}
                {inverseCard.lineType === 'straight' ? 'recta' : 'bucle'} ·{' '}
                {POL_SYMBOL[inverseCard.leftPolarity]}
              </p>
            </div>
          </div>

          <p className="text-stone-600 leading-relaxed">
            El operador <span className="font-mono">invert_card(C{current.cardId})</span>{' '}
            <strong className="text-stone-800">permuta</strong> lados y roles ({current.leftSide}{' '}
            ↔ {current.rightSide}), <strong className="text-stone-800">invierte</strong> la
            polaridad ({POL_SYMBOL[current.leftPolarity]} ↔ {POL_SYMBOL[inverseCard.leftPolarity]})
            y <strong className="text-stone-800">conserva intactos</strong> dominio ({current.domain}
            ), fase ({current.phase}) y cubo. Su dual visual en la misma lámina es{' '}
            <span className="font-mono">Card {visualDualCard.cardId}</span> (dominio{' '}
            {visualDualCard.domain}, cubo{' '}
            {visualDualCard.cubeStyle === 'solid' ? 'continuo' : 'punteado'}).
          </p>
        </div>

        {/* Cruz Central de 4 Teseractos (11 dic. 2026) */}
        <figure className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">
              Cruz Central de 4 Teseractos (11 dic. 2026)
            </span>
            <a
              href={DOCUMENT_META.tesseractCrossDec11ImageUrl}
              download={DOCUMENT_META.tesseractCrossDec11DownloadName}
              className="inline-flex items-center gap-1 font-mono text-[11px] text-[#163832] underline underline-offset-4 hover:text-[#1E4A42]"
            >
              <Download className="w-3 h-3 shrink-0" />
              Descargar (1813×1716)
            </a>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2 flex justify-center">
            {!crossError ? (
              <img
                src={DOCUMENT_META.tesseractCrossDec11ImageUrl}
                alt="Cruz Central de 4 Teseractos del 11 de diciembre de 2026: eje horizontal continuo-en-punteado y eje vertical punteado-en-continuo"
                referrerPolicy="no-referrer"
                onError={() => setCrossError(true)}
                className="w-full max-w-[340px] h-auto rounded block"
              />
            ) : (
              <div className="py-16 text-center text-xs text-stone-300">
                Cruz Central de 4 Teseractos (11 dic. 2026).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Ensamble cuaternario del 11 dic.: el brazo horizontal (ext. continuo / int. punteado)
            corresponde al eje de la Imagen 2 y el eje vertical (ext. punteado / int. continuo) al
            eje de la Imagen 1.
          </figcaption>
        </figure>
      </div>

      {/* Láminas originales de las 16 tarjetas (12 dic. 2026) */}
      {(scope === 'ambas' || scope === 'imagen2' || scope === 'imagen1' || scope === 'cruz') && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <figure className="lg:col-span-8 bg-white border border-stone-200 rounded-md p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#163832]">
                Lámina original · Imagen 2 · Cuadrícula Horizontal (Cards 9–16)
              </span>
              <span className="font-mono text-[11px] text-stone-500">12 dic. 2026 · 2503×1303 px</span>
            </div>
            <div className="bg-[#161918] border border-stone-200 rounded p-2">
              {!img2Error ? (
                <img
                  src={DOCUMENT_META.horizontalCardsDec12ImageUrl}
                  alt="Imagen 2 del 12 de diciembre de 2026: cuadrícula bilateral con Cards 9–12, dos teseractos ext. continuo / int. punteado y Cards 13–16"
                  referrerPolicy="no-referrer"
                  onError={() => setImg2Error(true)}
                  className="w-full h-auto rounded block"
                />
              ) : (
                <div className="py-16 text-center text-xs text-stone-300">
                  Imagen 2 · Cuadrícula Horizontal (12 dic. 2026).
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
              Referencia visual de Cards 9–16 (suite v1.1.0): cada fila conserva los mismos términos
              portadores en ambos lados y voltea dominio/cubo a través de los dos teseractos.
            </figcaption>
          </figure>

          <figure className="lg:col-span-4 bg-white border border-stone-200 rounded-md p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#163832]">
                Imagen 1 · Vertical (Cards 1–8)
              </span>
              <span className="font-mono text-[11px] text-stone-500">591×2503 px</span>
            </div>
            <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[380px] overflow-y-auto flex justify-center">
              {!img1Error ? (
                <img
                  src={DOCUMENT_META.verticalCardsDec12ImageUrl}
                  alt="Imagen 1 del 12 de diciembre de 2026: columna vertical con Cards 1–4, dos teseractos ext. punteado / int. continuo y Cards 5–8"
                  referrerPolicy="no-referrer"
                  onError={() => setImg1Error(true)}
                  className="w-full max-w-[200px] h-auto rounded block"
                />
              ) : (
                <div className="py-16 text-center text-xs text-stone-300">
                  Imagen 1 · Columna Vertical (12 dic. 2026).
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
              Columna vertical desplazable (Cards 1–4 arriba, 2 teseractos ext. punteado / int.
              continuo al centro y Cards 5–8 abajo).
            </figcaption>
          </figure>
        </div>
      )}

      {/* Tabla de verificación T4-a, T4-b, T4-c y 8 Pares Inversos */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados IOM/TCD v1.1.0 (16 Tarjetas · T4-a, T4-b, T4-c)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards}/16 tarjetas · {inv.inversePairs.length} pares inversos · 0 discrepancias
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Prueba T4</th>
                <th className="py-2.5 px-5">Criterio auditado en las 16 tarjetas</th>
                <th className="py-2.5 px-5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-a · Clausura Ontológico-Estructural
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Biyección dominio → (fase, cubo, línea): materia=(evol, continuo, recta),
                  real=(invol, continuo, bucle), virtual=(invol, punteado, bucle), vacío=(evol,
                  punteado, recta).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.t4aClosureOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-b · Consistencia Geométrica
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Recta: izq. ind → (→) y tot → (←). Bucle: izq. tot → (↻) e ind → (↺). Polaridades
                  idénticas en ambos extremos.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.t4bGeometryOk ? '✓ 16/16 [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-c · Simetría e Inversión Especular
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  {AUDIT_REPORT_DEC12_V1_1_0.inversePairs.map((p) => (
                    <span key={p.pair} className="inline-block mr-3 font-mono text-[11px]">
                      {p.pair}: {p.a.split(' ')[1]}↔{p.b.split(' ')[1]}
                    </span>
                  ))}
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.t4cSymmetryOk ? '✓ 8/8 pares [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
