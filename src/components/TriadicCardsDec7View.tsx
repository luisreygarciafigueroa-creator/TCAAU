import { useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  TRIADIC_CARDS_DEC7,
  verifyTriadicCardsDec7Invariants,
  type DualCubeDir,
  type TriadicCardDec7,
} from '../core/iomCore';
import { DOCUMENT_META } from '../data/tcaauContent';
import { StyleGlyph } from './StyleGlyph';

type CardFilter =
  | 'todas'
  | 'involución'
  | 'evolución'
  | 'recta'
  | 'bucle'
  | 'cosmo'
  | 'tech';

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
      {/* Back face */}
      <rect
        x="4"
        y="4"
        width="20"
        height="18"
        fill="none"
        stroke={stroke}
        strokeWidth={isSolid ? '1.15' : '1.2'}
        strokeDasharray={dash}
        opacity={isSolid ? '0.65' : '0.8'}
      />
      {/* Connecting depth edges */}
      <line x1="4" y1="4" x2="12" y2="10" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="24" y1="4" x2="32" y2="10" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="4" y1="22" x2="12" y2="28" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      <line x1="24" y1="22" x2="32" y2="28" stroke={stroke} strokeWidth="0.95" strokeDasharray={dash} />
      {/* Front face */}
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

function SchlegelCapBanner({
  variant,
  caption,
}: {
  variant: 'outer-solid' | 'outer-dashed';
  caption: string;
}) {
  const outerSolid = variant === 'outer-solid';
  return (
    <div className="bg-[#161918] text-[#FBF9F5] px-4 py-3 flex items-center justify-between gap-4 rounded-md">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 72 56" className="w-12 h-9 shrink-0" aria-hidden="true">
          <rect
            x="10"
            y="8"
            width="40"
            height="34"
            fill="none"
            stroke="#FBF9F5"
            strokeWidth={outerSolid ? '1.9' : '1.7'}
            strokeDasharray={outerSolid ? undefined : '3 2.5'}
          />
          <rect
            x="22"
            y="14"
            width="40"
            height="34"
            fill="none"
            stroke="#D6D3D1"
            strokeWidth="1.2"
            strokeDasharray={outerSolid ? undefined : '2.5 2.5'}
            opacity="0.7"
          />
          <line x1="10" y1="8" x2="22" y2="14" stroke="#A8A29E" strokeWidth="1" />
          <line x1="50" y1="8" x2="62" y2="14" stroke="#A8A29E" strokeWidth="1" />
          <line x1="10" y1="42" x2="22" y2="48" stroke="#A8A29E" strokeWidth="1" />
          <line x1="50" y1="42" x2="62" y2="48" stroke="#A8A29E" strokeWidth="1" />
          <rect
            x="24"
            y="19"
            width="20"
            height="17"
            fill="none"
            stroke="#FBF9F5"
            strokeWidth={outerSolid ? '1.6' : '1.9'}
            strokeDasharray={outerSolid ? '2.5 2.2' : undefined}
          />
          <line x1="10" y1="8" x2="24" y2="19" stroke="#78716C" strokeWidth="0.9" />
          <line x1="50" y1="8" x2="44" y2="19" stroke="#78716C" strokeWidth="0.9" />
          <line x1="10" y1="42" x2="24" y2="36" stroke="#78716C" strokeWidth="0.9" />
          <line x1="50" y1="42" x2="44" y2="36" stroke="#78716C" strokeWidth="0.9" />
        </svg>
        <div className="space-y-0.5">
          <p className="font-mono text-[11px] font-semibold tracking-wide text-[#E5D7B8]">
            {outerSolid ? 'Teseracto superior' : 'Teseracto inferior'}
          </p>
          <p className="text-xs text-stone-200">{caption}</p>
        </div>
      </div>
      <span className="font-mono text-[10.5px] text-stone-300 hidden sm:inline">
        {outerSolid ? 'ext. continuo / int. punteado' : 'ext. punteado / int. continuo'}
      </span>
    </div>
  );
}

function TriadicCardBox({
  card,
  selected,
  isCounterpart,
  dimmed,
  onSelect,
}: {
  card: TriadicCardDec7;
  selected: boolean;
  isCounterpart: boolean;
  dimmed: boolean;
  onSelect: () => void;
}) {
  const perspectiveRow = (
    <div className="grid grid-cols-3 divide-x divide-stone-200 text-[10.5px] sm:text-[11px] bg-[#FBF9F5]">
      <div className="px-1.5 py-1.5 text-center text-stone-600 truncate">{card.leftPerspective}</div>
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
      aria-label={`Tarjeta ${card.id}: ${card.leftCarrier} — ${card.rightCarrier}, ${card.phase}, ${card.domain}, ${card.dir}`}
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
          Tarjeta {card.id} · {card.half === 'superior' ? 'mitad sup.' : 'mitad inf.'}
        </span>
        <span className={isCounterpart ? 'text-[#8C6A1C] font-semibold' : ''}>
          ↔ T{card.counterpartId} · cubo {card.cubeStyle}
        </span>
      </div>
      <div className="divide-y divide-stone-200">
        {card.half === 'superior' ? (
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

export function TriadicCardsDec7View() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<CardFilter>('todas');
  const [imgError, setImgError] = useState(false);

  const inv = useMemo(() => verifyTriadicCardsDec7Invariants(), []);
  const current = useMemo(
    () => TRIADIC_CARDS_DEC7.find((c) => c.id === selectedId) ?? TRIADIC_CARDS_DEC7[0],
    [selectedId]
  );
  const counterpart = useMemo(
    () => TRIADIC_CARDS_DEC7.find((c) => c.id === current.counterpartId) ?? TRIADIC_CARDS_DEC7[4],
    [current]
  );

  const matchesFilter = (c: TriadicCardDec7): boolean => {
    if (filter === 'todas') return true;
    if (filter === 'involución' || filter === 'evolución') return c.phase === filter;
    if (filter === 'recta' || filter === 'bucle') return c.lineType === filter;
    const isCosmo = c.leftCarrier === 'universo' || c.leftCarrier === 'cuerpo';
    return filter === 'cosmo' ? isCosmo : !isCosmo;
  };

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div className="space-y-1 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Actualización gráfica · 7 de diciembre de 2026 · 8 tarjetas 3×3 verificadas [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Lámina que acopla los dos teseractos invertidos con{' '}
            <strong className="font-semibold text-[#163832]">8 tarjetas triádicas 3×3</strong> (4
            arriba + 4 abajo del espejo central). Fija de forma exacta el vínculo{' '}
            <strong className="font-semibold text-[#163832]">
              involución ↔ cubo continuo (<StyleGlyph estilo="continuo" />) ↔ materia/real
            </strong>{' '}
            y{' '}
            <strong className="font-semibold text-[#8C6A1C]">
              evolución ↔ cubo punteado (<StyleGlyph estilo="superpuesto" />) ↔ vacío/virtual
            </strong>
            ; la quinta perspectiva (<em>dualidad</em>) ocupa el cubo central sin rótulo nominal.
          </p>
        </div>
        <a
          href={DOCUMENT_META.triadicCardsDec7ImageUrl}
          download={DOCUMENT_META.triadicCardsDec7DownloadName}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          Descargar lámina (1080×5898)
        </a>
      </div>

      {/* Filtros rápidos */}
      <div className="bg-white border border-stone-200 rounded-md p-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#163832]">Filtrar tarjetas:</span>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar tarjetas 3×3">
          {(
            [
              { id: 'todas', label: 'Todas (8)' },
              { id: 'involución', label: 'Involución / continuo (4)' },
              { id: 'evolución', label: 'Evolución / punteado (4)' },
              { id: 'recta', label: 'Recta · materia/vacío (4)' },
              { id: 'bucle', label: 'Bucle · real/virtual (4)' },
              { id: 'cosmo', label: 'Cosmológico →/↻ (4)' },
              { id: 'tech', label: 'Tecnológico ←/↺ (4)' },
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

      {/* 8 tarjetas interactivas + lámina original lado a lado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <SchlegelCapBanner
            variant="outer-solid"
            caption="Arriba: individualidad | fase | totalidad · cosmológico continuo, tecnológico punteado"
          />

          <div className="space-y-2.5">
            {TRIADIC_CARDS_DEC7.slice(0, 4).map((card) => (
              <TriadicCardBox
                key={card.id}
                card={card}
                selected={card.id === current.id}
                isCounterpart={card.id === counterpart.id}
                dimmed={!matchesFilter(card)}
                onSelect={() => setSelectedId(card.id)}
              />
            ))}
          </div>

          <div className="bg-[#163832]/5 border-y-2 border-dashed border-[#163832]/55 rounded px-4 py-2 text-center font-mono text-[11px] font-semibold text-[#163832] tracking-wide">
            ———— espejo central (k ↔ k+4 · voltea cubo, fase, dominio y perspectivas) ————
          </div>

          <div className="space-y-2.5">
            {TRIADIC_CARDS_DEC7.slice(4, 8).map((card) => (
              <TriadicCardBox
                key={card.id}
                card={card}
                selected={card.id === current.id}
                isCounterpart={card.id === counterpart.id}
                dimmed={!matchesFilter(card)}
                onSelect={() => setSelectedId(card.id)}
              />
            ))}
          </div>

          <SchlegelCapBanner
            variant="outer-dashed"
            caption="Abajo: totalidad | fase | individualidad · quiasmo R8 (cosmológico punteado, tech continuo)"
          />

          {/* Inspector de tarjeta seleccionada y su contraparte espejo k ↔ k+4 */}
          <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Tarjeta {current.id} ↔ Contraparte espejo: Tarjeta {counterpart.id}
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
                  Tarjeta {current.id} ({current.half})
                </p>
                <p className="text-stone-900">
                  Par: ({current.leftCarrier}, {current.rightCarrier}) · {current.dir}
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
                  Tarjeta {counterpart.id} ({counterpart.half} · espejo)
                </p>
                <p className="text-stone-900">
                  Par: ({counterpart.leftCarrier}, {counterpart.rightCarrier}) · {counterpart.dir}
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
              Al cruzar el espejo (T{current.id} ↔ T{counterpart.id}) se{' '}
              <strong className="text-stone-800">conservan</strong> el par ordenado (
              {current.leftCarrier}, {current.rightCarrier}) y el sentido ({current.dir}), mientras
              se <strong className="text-stone-800">invierten</strong> la fase ({current.phase} ↔{' '}
              {counterpart.phase}), el cubo ({current.cubeStyle} ↔ {counterpart.cubeStyle}), el
              dominio ({current.domain} ↔ {counterpart.domain}), la posición vertical de la tarjeta
              y el orden horizontal (individualidad ↔ totalidad).
            </p>
          </div>
        </div>

        {/* Lámina original del autor */}
        <figure className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">Lámina original del autor</span>
            <span className="font-mono text-[11px] text-stone-500">7 dic. 2026</span>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[960px] overflow-y-auto flex justify-center">
            {!imgError ? (
              <img
                src={DOCUMENT_META.triadicCardsDec7ImageUrl}
                alt="Lámina del 7 de diciembre de 2026: 8 tarjetas triádicas 3×3 entre dos teseractos invertidos"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full max-w-[330px] h-auto rounded block"
              />
            ) : (
              <div className="py-20 text-center text-xs text-stone-300">
                Lámina de 8 tarjetas triádicas 3×3 (7 dic. 2026).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Vista íntegra desplazable (1080×5898 px): teseracto superior (exterior continuo), 4
            tarjetas superiores, línea discontinua de espejo, 4 tarjetas inferiores invertidas y
            teseracto inferior (exterior punteado).
          </figcaption>
        </figure>
      </div>

      {/* Tabla de acoplamientos verificados */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Invariantes verificados de la lámina del 7 de diciembre de 2026 [V]
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {inv.totalCards} tarjetas · {inv.solidCards} continuas · {inv.dashedCards} punteadas
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Ley estructural</th>
                <th className="py-2.5 px-5">Resultado en las 8 tarjetas</th>
                <th className="py-2.5 px-5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Fase ↔ Cubo ↔ Dominio
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Involución siempre cubo continuo + {'{materia, real}'} (T1, T4, T6, T7); evolución
                  siempre cubo punteado + {'{vacío, virtual}'} (T2, T3, T5, T8).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.phaseCubeDomainLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Tipo de línea ↔ Dominio
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Recta (→/←) exclusivamente en {'{materia, vacío}'} (T1, T3, T5, T7); bucle (↻/↺)
                  exclusivamente en {'{real, virtual}'} (T2, T4, T6, T8).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.lineTypeDomainLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Familia ↔ Sentido
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Cosmológico {'{universo, cuerpo}'} siempre adelante (→/↻); tecnológico{' '}
                  {'{internet, IA}'} siempre atrás (←/↺).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.carrierDirectionLocked ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">
                  Involución espejo (k ↔ k+4)
                </td>
                <td className="py-2.5 px-5 text-stone-700">
                  Conserva par ordenado y flecha; invierte cubo, fase, dominio, orden vertical y
                  perspectivas (individualidad ↔ totalidad).
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.mirrorInvolutionHolds ? '✓ [V]' : '✗'}
                </td>
              </tr>
              <tr>
                <td className="py-2.5 px-5 font-semibold text-[#163832]">Quiasmo R8</td>
                <td className="py-2.5 px-5 text-stone-700">
                  Arriba: cosmológico=continuo, tech=punteado. Abajo: cosmológico=punteado,
                  tech=continuo. Cada dominio aparece exactamente 2 veces.
                </td>
                <td className="py-2.5 px-5 font-mono text-[#15803D]">
                  {inv.chiasmR8Holds && inv.eachDomainAppearsTwice ? '✓ [V]' : '✗'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
