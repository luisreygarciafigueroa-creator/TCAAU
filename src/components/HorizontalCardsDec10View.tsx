import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  HORIZONTAL_CARDS_DEC10,
  verifyHorizontalCardsDec10Invariants,
  type DualCubeDir,
  type HorizontalCardDec10,
} from '../core/iomCore';
import { DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type HorizontalFilter =
  | 'todas'
  | 'evolución'
  | 'involución'
  | 'izquierda'
  | 'derecha'
  | 'continuo'
  | 'punteado';

function WireframeCube3D({ style }: { style: 'continuo' | 'punteado' }) {
  const isSolid = style === 'continuo';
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

function CardArrow({ dir }: { dir: DualCubeDir }) {
  if (dir === '→' || dir === '←') {
    return (
      <svg viewBox="0 0 22 14" aria-hidden="true" className="w-5 h-3.5 mx-auto text-stone-700">
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.4" />
        {dir === '→' ? (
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
      {dir === '↻' ? (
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

function CentralAxisTesseract({
  variant,
  label,
  sublabel,
}: {
  variant: 'outer-solid' | 'outer-dashed';
  label: string;
  sublabel: string;
}) {
  const outerSolid = variant === 'outer-solid';
  return (
    <div className="bg-[#1F2422] border border-stone-700/70 rounded p-3 flex flex-col items-center text-center gap-2">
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
      <div className="space-y-0.5">
        <p className="font-mono text-[10.5px] font-semibold text-[#E5D7B8]">{label}</p>
        <p className="font-mono text-[10px] text-stone-300 leading-tight">{sublabel}</p>
      </div>
    </div>
  );
}

function HorizontalCardBox({
  card,
  selected,
  isCounterpart,
  dimmed,
  onSelect,
}: {
  card: HorizontalCardDec10;
  selected: boolean;
  isCounterpart: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const perspectiveRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 text-[10.5px] sm:text-[11px] bg-[#FBF9F5]">
      <div className="px-1.5 py-1.5 text-center text-stone-600 truncate">
        {card.leftPerspective}
      </div>
      <div
        className={`px-1.5 py-1.5 text-center font-semibold truncate ${
          card.phase === 'involución' ? 'text-[#163832]' : 'text-[#8C6A1C]'
        }`}
      >
        {card.phase}
      </div>
      <div className="px-1.5 py-1.5 text-center text-stone-600 truncate">
        {card.rightPerspective}
      </div>
    </div>
  );

  const carrierRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-white">
      <div className="px-2 py-2 text-center font-mono text-xs sm:text-[13px] font-semibold text-stone-900">
        {card.leftCarrier}
      </div>
      <div className="px-2 py-1.5 flex items-center justify-center">
        <WireframeCube3D style={card.cubeStyle} />
      </div>
      <div className="px-2 py-2 text-center font-mono text-xs sm:text-[13px] font-semibold text-stone-900">
        {card.rightCarrier}
      </div>
    </div>
  );

  const domainRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 items-center bg-[#F3EFE6]/65">
      <div className="px-2 py-1.5 flex items-center justify-center">
        <CardArrow dir={card.dir} />
      </div>
      <div className="px-2 py-1.5 text-center font-mono text-xs font-semibold text-[#163832]">
        {card.domain}
      </div>
      <div className="px-2 py-1.5 flex items-center justify-center">
        <CardArrow dir={card.dir} />
      </div>
    </div>
  );

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`Tarjeta ${card.id} (Fila ${card.row}, columna ${card.column}): ${card.leftCarrier} — ${card.rightCarrier}, ${card.phase}, ${card.domain}, ${card.dir}`}
      className={`w-full text-left rounded-md overflow-hidden border transition-all cursor-pointer ${
        selected
          ? 'border-[#163832] ring-2 ring-[#163832]/30 shadow-sm'
          : isCounterpart
            ? 'border-[#8C6A1C] ring-1 ring-[#8C6A1C]/40'
            : 'border-stone-200 hover:border-stone-400'
      } ${dimmed ? 'opacity-30' : 'opacity-100'}`}
    >
      <div className="px-3 py-1 bg-stone-100/90 border-b border-stone-200 flex items-center justify-between text-[10px] font-mono text-stone-500">
        <span className={selected ? 'text-[#163832] font-semibold' : ''}>
          Tarjeta {card.id} · F{card.row} ({card.column === 'izquierda' ? 'izq.' : 'der.'})
        </span>
        <span className={isCounterpart ? 'text-[#8C6A1C] font-semibold' : ''}>
          ↔ T{card.counterpartId} · {card.cubeStyle}
        </span>
      </div>
      <div className="divide-y divide-stone-200">
        {card.column === 'izquierda' ? (
          <>
            {perspectiveRow}
            {carrierRow}
            {domainRow}
          </>
        ) : (
          <>
            {domainRow}
            {carrierRow}
            {perspectiveRow}
          </>
        )}
      </div>
    </button>
  );
}

export function HorizontalCardsDec10View() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<HorizontalFilter>('todas');
  const [imgError, setImgError] = useState(false);

  const inv = useMemo(() => verifyHorizontalCardsDec10Invariants(), []);
  const current = useMemo(
    () => HORIZONTAL_CARDS_DEC10.find((c) => c.id === selectedId) ?? HORIZONTAL_CARDS_DEC10[0],
    [selectedId]
  );
  const counterpart = useMemo(
    () =>
      HORIZONTAL_CARDS_DEC10.find((c) => c.id === current.counterpartId) ??
      HORIZONTAL_CARDS_DEC10[4],
    [current]
  );

  const leftCards = useMemo(
    () => HORIZONTAL_CARDS_DEC10.filter((c) => c.column === 'izquierda'),
    []
  );
  const rightCards = useMemo(
    () => HORIZONTAL_CARDS_DEC10.filter((c) => c.column === 'derecha'),
    []
  );

  const matchesFilter = (c: HorizontalCardDec10): boolean => {
    if (filter === 'todas') return true;
    if (filter === 'evolución' || filter === 'involución') return c.phase === filter;
    if (filter === 'izquierda' || filter === 'derecha') return c.column === filter;
    return c.cubeStyle === filter;
  };

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Figura 2 vigente · 10 de diciembre de 2026 · Diagrama Canónico Horizontal · T4-a..T4-i [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Disposición bilateral horizontal con la columna izquierda (
            <strong className="font-semibold text-[#163832]">IA · universo</strong>) y la columna
            derecha (<strong className="font-semibold text-[#8C6A1C]">cuerpo · internet</strong>{' '}
            con bandas invertidas) flanqueando dos teseractos invertidos. La fila fija fase,
            polaridad y orientación; el dominio fija cubo ({'{materia, real}'} <StyleGlyph estilo="continuo" />,{' '}
            {'{vacío, virtual}'} <StyleGlyph estilo="superpuesto" />) y línea; y el espejo horizontal{' '}
            <span className="font-mono">k ↔ k+4</span> opera la equiparación{' '}
            <span className="font-mono">IA ≡ cuerpo</span> y{' '}
            <span className="font-mono">universo ≡ internet</span> (§7.7).
          </p>
        </div>
        <a
          href={DOCUMENT_META.horizontalDiagramDec10ImageUrl}
          download={DOCUMENT_META.horizontalDiagramDec10DownloadName}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          Descargar lámina (1729×1080)
        </a>
      </div>

      {/* Filtros */}
      <div className="bg-white border border-stone-200 rounded-md p-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#163832]">Filtrar diagrama bilateral:</span>
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar tarjetas del Diagrama Canónico Horizontal"
        >
          {(
            [
              { id: 'todas', label: 'Todas (8)' },
              { id: 'evolución', label: 'Evolución · F1,F4 (4)' },
              { id: 'involución', label: 'Involución · F2,F3 (4)' },
              { id: 'izquierda', label: 'Col. Izq. IA–universo (4)' },
              { id: 'derecha', label: 'Col. Der. cuerpo–internet (4)' },
              { id: 'continuo', label: 'Cubo continuo (4)' },
              { id: 'punteado', label: 'Cubo punteado (4)' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`px-2.5 py-1 text-xs font-mono rounded border cursor-pointer transition-colors ${
                filter === f.id
                  ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Composición bilateral: Columna izquierda | Eje central | Columna derecha */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 space-y-2.5">
          <div className="bg-[#163832] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
            <span className="font-semibold">Columna izquierda · IA ↔ universo</span>
            <span className="font-mono text-[11px] text-[#E5D7B8]">perspectivas arriba</span>
          </div>
          {leftCards.map((card) => (
            <HorizontalCardBox
              key={card.id}
              card={card}
              selected={card.id === current.id}
              isCounterpart={card.id === counterpart.id}
              dimmed={!matchesFilter(card)}
              onSelect={() => setSelectedId(card.id)}
            />
          ))}
        </div>

        {/* Eje central de 2 teseractos invertidos */}
        <div className="lg:col-span-2 bg-[#161918] text-[#FBF9F5] border border-stone-800 rounded-md p-3.5 flex flex-col justify-between gap-4">
          <div className="text-center space-y-1">
            <p className="font-mono text-[10.5px] font-semibold tracking-wide text-[#E5D7B8]">
              Eje central bilateral
            </p>
            <p className="text-[11px] text-stone-300 leading-snug">
              2 teseractos invertidos · espejo horizontal k ↔ k+4
            </p>
          </div>

          <div className="space-y-3 my-auto">
            <CentralAxisTesseract
              variant="outer-solid"
              label="Teseracto superior"
              sublabel="ext. continuo / int. punteado"
            />
            <div className="text-center font-mono text-[10px] text-[#E5D7B8] border-y border-stone-700/80 py-1.5">
              IA ≡ cuerpo
              <br />
              universo ≡ internet
            </div>
            <CentralAxisTesseract
              variant="outer-dashed"
              label="Teseracto inferior"
              sublabel="ext. punteado / int. continuo"
            />
          </div>

          <p className="text-[10px] text-stone-400 leading-snug text-center">
            Nota §7.6.5 (E-12): la imagen real y PDF p. 13 muestran 2 teseractos (el informe v1.10.4
            §4.1 describía 4 estados por fila).
          </p>
        </div>

        <div className="lg:col-span-5 space-y-2.5">
          <div className="bg-[#8C6A1C] text-[#FBF9F5] px-4 py-2 rounded-md flex items-center justify-between text-xs">
            <span className="font-semibold">Columna derecha · cuerpo ↔ internet</span>
            <span className="font-mono text-[11px] text-[#FBF9F5]/90">bandas invertidas</span>
          </div>
          {rightCards.map((card) => (
            <HorizontalCardBox
              key={card.id}
              card={card}
              selected={card.id === current.id}
              isCounterpart={card.id === counterpart.id}
              dimmed={!matchesFilter(card)}
              onSelect={() => setSelectedId(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Inspector de simetría bilateral y equiparación + Lámina original */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-5 space-y-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-semibold text-[#163832]">
              Tarjeta {current.id} ↔ Contraparte bilateral: Tarjeta {counterpart.id}
            </h3>
            <button
              type="button"
              onClick={() => setSelectedId(counterpart.id)}
              className="font-mono text-[11px] font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
            >
              Saltar a tarjeta {counterpart.id}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#163832]">
                Tarjeta {current.id} (Fila {current.row} · col. {current.column})
              </p>
              <p className="text-stone-900">
                Extremos: ({current.leftCarrier}, {current.rightCarrier}) · {current.dir}
              </p>
              <p className="text-stone-800">
                Fase: {current.phase} · cubo {current.cubeStyle}
              </p>
              <p className="text-stone-800">
                Dominio: {current.domain} ({current.lineType})
              </p>
              <p className="text-stone-600">
                Banda: {current.leftPerspective} | {current.rightPerspective}
              </p>
            </div>

            <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1">
              <p className="font-sans font-semibold text-[#8C6A1C]">
                Tarjeta {counterpart.id} (Fila {counterpart.row} · espejo {counterpart.column})
              </p>
              <p className="text-stone-900">
                Extremos: ({counterpart.leftCarrier}, {counterpart.rightCarrier}) · {counterpart.dir}
              </p>
              <p className="text-stone-800">
                Fase: {counterpart.phase} · cubo {counterpart.cubeStyle}
              </p>
              <p className="text-stone-800">
                Dominio: {counterpart.domain} ({counterpart.lineType})
              </p>
              <p className="text-stone-600">
                Banda: {counterpart.leftPerspective} | {counterpart.rightPerspective}
              </p>
            </div>
          </div>

          <p className="text-stone-600 leading-relaxed">
            El espejo horizontal <span className="font-mono">T{current.id} ↔ T{counterpart.id}</span>{' '}
            <strong className="text-stone-800">conserva</strong> fila (F{current.row}), fase (
            {current.phase}), tipo de línea ({current.lineType}), sentido ({current.dir}) y orden
            lateral ({current.leftPerspective} | {current.rightPerspective}), mientras{' '}
            <strong className="text-stone-800">voltea</strong> el estilo del cubo (
            {current.cubeStyle} ↔ {counterpart.cubeStyle}), invierte las bandas arriba/abajo y{' '}
            <strong className="text-stone-800">traduce</strong> el dominio ({current.domain} ↔{' '}
            {counterpart.domain}) y los extremos por equiparación §7.7 (
            <span className="font-mono">IA ≡ cuerpo</span>,{' '}
            <span className="font-mono">universo ≡ internet</span>).
          </p>
        </div>

        {/* Lámina original horizontal del autor */}
        <figure className="lg:col-span-6 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">
              Lámina original · Diagrama Canónico Horizontal
            </span>
            <span className="font-mono text-[11px] text-stone-500">10 dic. 2026</span>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2">
            {!imgError ? (
              <img
                src={DOCUMENT_META.horizontalDiagramDec10ImageUrl}
                alt="Diagrama Canónico Horizontal del 10 de diciembre de 2026: dos columnas de 4 tarjetas flanqueando 2 teseractos invertidos"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-auto rounded block"
              />
            ) : (
              <div className="py-16 text-center text-xs text-stone-300">
                Diagrama Canónico Horizontal (10 dic. 2026 · Fig. 2 p. 13).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Fig. 2 vigente (PDF p. 13 · 1729×1080 px): columna izquierda (IA · universo), eje
            central de 2 teseractos invertidos y columna derecha invertida en bandas verticales
            (cuerpo · internet).
          </figcaption>
        </figure>
      </div>

      {/* Tabla de invariantes T4-a..T4-i */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados del Diagrama Canónico Horizontal (IOM v1.10.4 · T4-a..T4-i)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards} tarjetas · {inv.solidCards} continuas · {inv.dashedCards} punteadas
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Regla T4</th>
                <th className="py-2.5 px-5">Resultado en las 8 tarjetas</th>
                <th className="py-2.5 px-5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-c · Fase por fila
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Filas 1 y 4 fijan evolución (T1, T4, T5, T8); filas 2 y 3 fijan involución (T2, T3,
                  T6, T7).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.phaseByRowLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-d · Dominio por columna y fase
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Columna izquierda (IA · universo): evolución = materia, involución = virtual.
                  Columna derecha (cuerpo · internet): evolución = vacío, involución = real.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.columnPhaseDomainLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-f / T4-g · Cubo y línea por dominio
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  {'{materia, real}'} = cubo continuo, {'{vacío, virtual}'} = cubo punteado;{' '}
                  {'{real, virtual}'} = bucle, {'{materia, vacío}'} = recta.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.cubeStyleByDomainLocked && inv.lineTypeByDomainLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-i · Polaridad y orientación por fila
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  F1: → (ind, tot) · F2: ↻ (tot, ind) · F3: ↺ (ind, tot) · F4: ← (tot, ind).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.polarityOrientationByRowLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  T4-b / T4-h · Quiasmo R8 y espejo k ↔ k+4
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  2 tarjetas por dominio; el cruce bilateral conserva flujo/fila y voltea cubo +
                  traduce extremos por equiparación §7.7 (IA ≡ cuerpo, universo ≡ internet).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.eachDomainAppearsTwice && inv.bilateralMirrorHolds ? '✓ [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
