import { Fragment, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  DUAL_CUBE_MATRIX_ROWS,
  verifyDualCubeMatrixInvariants,
  type DualCubeEntry,
  type TwoLinesLabel,
} from '../core/iomCore';
import { DOCUMENT_META, DUAL_CUBE_COMPARISON_ROWS } from '../data/tcaauContent';
import { StyleGlyph, TcdText } from './StyleGlyph';

const ALL_TERMS: readonly TwoLinesLabel[] = [
  'cuerpo',
  'universo',
  'internet',
  'IA',
  'materia',
  'real',
  'vacío',
  'virtual',
];

function DualCubeGlyph({ estilo }: { estilo: 'continuo' | 'superpuesto' }) {
  if (estilo === 'continuo') {
    return (
      <svg
        viewBox="0 0 16 16"
        role="img"
        aria-label="continuo"
        className="w-4 h-4 shrink-0 text-stone-900"
      >
        <rect
          x="2.5"
          y="2.5"
          width="11"
          height="11"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      role="img"
      aria-label="superpuesto punteado"
      className="w-4 h-4 shrink-0 text-[#8C6A1C]"
    >
      <rect
        x="1.8"
        y="1.8"
        width="8.6"
        height="8.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="2 1.4"
      />
      <rect
        x="5.6"
        y="5.6"
        width="8.6"
        height="8.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeDasharray="2 1.4"
      />
    </svg>
  );
}

function DualCubeArrow({ dir }: { dir: DualCubeEntry['dir'] }) {
  if (dir === '→' || dir === '←') {
    return (
      <svg
        viewBox="0 0 22 14"
        aria-hidden="true"
        className="w-5 h-3.5 shrink-0 text-stone-700"
      >
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.35" />
        {dir === '→' ? (
          <polyline
            points="15.5,3.5 20,7 15.5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points="6.5,3.5 2,7 6.5,10.5"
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

  return (
    <svg
      viewBox="0 0 18 18"
      aria-hidden="true"
      className="w-4 h-4 shrink-0 text-stone-700"
    >
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
      {dir === '↻' ? (
        <polyline
          points="12.2,7.2 14.5,10.2 16.4,7.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <polyline
          points="1.6,7.4 3.5,10.2 5.8,7.2"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function SchlegelBannerCube({
  variant,
  caption,
}: {
  variant: 'outer-solid' | 'outer-dashed';
  caption: string;
}) {
  const outerSolid = variant === 'outer-solid';
  return (
    <div className="bg-[#161918] text-[#FBF9F5] px-4 py-3 flex items-center justify-between gap-4 border-stone-800">
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 72 56" className="w-14 h-11 shrink-0" aria-hidden="true">
          {/* Outer cube (front + back depth) */}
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
            strokeWidth={outerSolid ? '1.2' : '1.2'}
            strokeDasharray={outerSolid ? undefined : '2.5 2.5'}
            opacity="0.7"
          />
          <line x1="10" y1="8" x2="22" y2="14" stroke="#A8A29E" strokeWidth="1" />
          <line x1="50" y1="8" x2="62" y2="14" stroke="#A8A29E" strokeWidth="1" />
          <line x1="10" y1="42" x2="22" y2="48" stroke="#A8A29E" strokeWidth="1" />
          <line x1="50" y1="42" x2="62" y2="48" stroke="#A8A29E" strokeWidth="1" />
          {/* Inner cube */}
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

function DualCubeEntryCell({
  entry,
  align,
  highlighted,
  dimmed,
}: {
  entry: DualCubeEntry;
  align: 'left-col' | 'right-col';
  highlighted: boolean;
  dimmed: boolean;
}) {
  const labelEl = (
    <span
      className={`font-mono text-xs sm:text-[13px] ${
        highlighted ? 'font-bold text-[#163832]' : 'font-medium text-stone-900'
      }`}
    >
      {entry.term}
    </span>
  );
  const glyphEl = <DualCubeGlyph estilo={entry.estilo} />;
  const arrowEl = <DualCubeArrow dir={entry.dir} />;

  return (
    <div
      className={`flex items-center gap-2 px-2.5 sm:px-4 py-1.5 transition-opacity ${
        align === 'left-col' ? 'justify-end' : 'justify-start'
      } ${highlighted ? 'bg-[#E5D7B8]/40 rounded' : ''} ${dimmed ? 'opacity-35' : 'opacity-100'}`}
    >
      {entry.tokenOrder === 'label-glyph-arrow' ? (
        <>
          {labelEl}
          {glyphEl}
          {arrowEl}
        </>
      ) : (
        <>
          {arrowEl}
          {glyphEl}
          {labelEl}
        </>
      )}
    </div>
  );
}

export function DualCubeMatrixView() {
  const [selectedRow, setSelectedRow] = useState<number>(1);
  const [activeTerm, setActiveTerm] = useState<TwoLinesLabel | 'todos'>('todos');
  const [imgError, setImgError] = useState(false);

  const invariants = useMemo(() => verifyDualCubeMatrixInvariants(), []);

  const currentRow = useMemo(
    () => DUAL_CUBE_MATRIX_ROWS.find((r) => r.row === selectedRow) ?? DUAL_CUBE_MATRIX_ROWS[0],
    [selectedRow]
  );
  const counterpartRow = useMemo(
    () =>
      DUAL_CUBE_MATRIX_ROWS.find((r) => r.row === currentRow.counterpartRow) ??
      DUAL_CUBE_MATRIX_ROWS[0],
    [currentRow]
  );

  const activeTermStats = activeTerm === 'todos' ? null : invariants.termStats[activeTerm];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 max-w-3xl">
          <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
            Actualización gráfica · 5 de diciembre de 2026 · 32 entradas verificadas [V]
          </p>
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            Lámina dual que acopla dos proyecciones invertidas del teseracto con una matriz de 16
            filas × 2 columnas. Cada fila es homogénea en tipo de línea (recta | recta o bucle |
            bucle) y siempre mixta en estilo (1 <StyleGlyph estilo="continuo" /> + 1{' '}
            <StyleGlyph estilo="superpuesto" />).
          </p>
        </div>
        <a
          href={DOCUMENT_META.dualCubeMatrixImageUrl}
          download={DOCUMENT_META.dualCubeMatrixDownloadName}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          Descargar lámina (1080×4154)
        </a>
      </div>

      {/* Filtro rápido por término */}
      <div className="bg-white border border-stone-200 rounded-md p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#163832]">
            Resaltar las 4 apariciones de un término en la matriz 16×2:
          </span>
          {activeTermStats ? (
            <span className="font-mono text-[11px] text-[#8C6A1C] tabular-nums">
              {activeTerm}: {activeTermStats.recta} recta · {activeTermStats.bucle} bucle ·{' '}
              {activeTermStats.continuo} continuo · {activeTermStats.superpuesto} superpuesto
            </span>
          ) : (
            <span className="font-mono text-[11px] text-stone-500 tabular-nums">
              8 términos × 4 apariciones = 32 entradas
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrar término en matriz dual">
          <button
            type="button"
            onClick={() => setActiveTerm('todos')}
            aria-pressed={activeTerm === 'todos'}
            className={`px-2.5 py-1 text-xs font-mono rounded border cursor-pointer transition-colors ${
              activeTerm === 'todos'
                ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
            }`}
          >
            Todos (32)
          </button>
          {ALL_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setActiveTerm(term)}
              aria-pressed={activeTerm === term}
              className={`px-2.5 py-1 text-xs font-mono rounded border cursor-pointer transition-colors ${
                activeTerm === term
                  ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                  : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      {/* Matriz interactiva + Lámina original del autor lado a lado */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
            <SchlegelBannerCube
              variant="outer-solid"
              caption="Bloque 1: (universo, cuerpo) continuo · (internet, IA) superpuesto"
            />

            <div className="divide-y divide-stone-200">
              {DUAL_CUBE_MATRIX_ROWS.map((row) => {
                const isSelected = row.row === currentRow.row;
                const isCounterpart = row.row === counterpartRow.row;
                const leftHit = activeTerm !== 'todos' && row.left.term === activeTerm;
                const rightHit = activeTerm !== 'todos' && row.right.term === activeTerm;
                const anyFilter = activeTerm !== 'todos';

                return (
                  <Fragment key={row.row}>
                    {(row.row === 5 || row.row === 13) && (
                      <div className="bg-[#F3EFE6] px-4 py-1.5 text-center font-mono text-[10.5px] text-[#8C6A1C] tracking-wide">
                        — separación de bloque (reflejo {row.row === 5 ? 'B1 / B2' : 'B3 / B4'}) —
                      </div>
                    )}
                    {row.row === 9 && (
                      <div className="bg-[#163832]/5 border-y-2 border-dashed border-[#163832]/50 px-4 py-2 text-center font-mono text-[11px] font-semibold text-[#163832] tracking-wide">
                        ———— espejo central (B2 ↔ B3: cruza columnas e invierte sentidos) ————
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedRow(row.row)}
                      aria-pressed={isSelected}
                      aria-label={`Fila ${row.row} (Bloque ${row.blockId}): ${row.left.term} ${row.left.dir} | ${row.right.term} ${row.right.dir}`}
                      className={`w-full grid grid-cols-12 items-center text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F3EFE6] ring-1 ring-inset ring-[#163832]'
                          : isCounterpart
                            ? 'bg-[#FBF9F5] ring-1 ring-inset ring-[#8C6A1C]/70'
                            : 'bg-white hover:bg-stone-50'
                      }`}
                    >
                      <span className="col-span-1 pl-2 sm:pl-3 font-mono text-[10px] text-stone-400 tabular-nums">
                        {String(row.row).padStart(2, '0')}
                      </span>
                      <div className="col-span-5 border-r border-stone-200 py-0.5">
                        <DualCubeEntryCell
                          entry={row.left}
                          align="left-col"
                          highlighted={leftHit}
                          dimmed={anyFilter && !leftHit}
                        />
                      </div>
                      <div className="col-span-5 py-0.5">
                        <DualCubeEntryCell
                          entry={row.right}
                          align="right-col"
                          highlighted={rightHit}
                          dimmed={anyFilter && !rightHit}
                        />
                      </div>
                      <span className="col-span-1 pr-2 text-right font-mono text-[9.5px] text-stone-400">
                        B{row.blockId}
                      </span>
                    </button>
                  </Fragment>
                );
              })}
            </div>

            <SchlegelBannerCube
              variant="outer-dashed"
              caption="Bloque 4: (universo, cuerpo) superpuesto · (internet, IA) continuo"
            />
          </div>

          {/* Inspector de fila seleccionada y su contraparte */}
          <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-serif text-base font-semibold text-[#163832]">
                Fila {currentRow.row} (Bloque {currentRow.blockId}) ↔ Contraparte: Fila{' '}
                {counterpartRow.row} (Bloque {counterpartRow.blockId})
              </h3>
              <button
                type="button"
                onClick={() => setSelectedRow(counterpartRow.row)}
                className="font-mono text-[11px] font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
              >
                Saltar a fila {counterpartRow.row}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
              <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
                <p className="font-sans font-semibold text-stone-700">
                  Fila {currentRow.row} · {currentRow.rowKind} · flechas {currentRow.arrowFacing.replace('-', ' ')}
                </p>
                <p className="text-stone-900">
                  Izq: {currentRow.left.term} ({currentRow.left.estilo}, {currentRow.left.dir})
                </p>
                <p className="text-stone-900">
                  Der: {currentRow.right.term} ({currentRow.right.estilo}, {currentRow.right.dir})
                </p>
              </div>
              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1">
                <p className="font-sans font-semibold text-[#8C6A1C]">
                  {currentRow.blockId === 1 || currentRow.blockId === 4
                    ? 'Inversión de extremos B1 ↔ B4'
                    : 'Espejo de dominios B2 ↔ B3'}
                </p>
                <p className="text-stone-900">
                  Izq: {counterpartRow.left.term} ({counterpartRow.left.estilo},{' '}
                  {counterpartRow.left.dir})
                </p>
                <p className="text-stone-900">
                  Der: {counterpartRow.right.term} ({counterpartRow.right.estilo},{' '}
                  {counterpartRow.right.dir})
                </p>
              </div>
            </div>
            <p className="text-stone-600 leading-relaxed">
              {currentRow.blockId === 1 || currentRow.blockId === 4
                ? 'Entre B1 y B4 cada término permanece en su columna y conserva su dirección (cuerpo/universo siempre → o ↻; internet/IA siempre ← o ↺), mientras se invierten el estilo (continuo ↔ superpuesto) y la orientación de lectura (hacia centro ↔ hacia fuera).'
                : 'A través del espejo central B2 ↔ B3 las columnas se cruzan (materia ↔ vacío, real ↔ virtual), cada dominio retiene su estilo fijo y todas las flechas invierten sentido (→ ↔ ←, ↻ ↔ ↺).'}
            </p>
          </div>
        </div>

        {/* Lámina original del autor */}
        <figure className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-4 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#163832]">Lámina original del autor</span>
            <span className="font-mono text-[11px] text-stone-500">5 dic. 2026</span>
          </div>
          <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[820px] overflow-y-auto flex justify-center">
            {!imgError ? (
              <img
                src={DOCUMENT_META.dualCubeMatrixImageUrl}
                alt="Lámina dual de teseractos invertidos y matriz de 16 filas por 2 columnas (5 de diciembre de 2026)"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full max-w-[340px] h-auto rounded block"
              />
            ) : (
              <div className="py-20 text-center text-xs text-stone-300">
                Lámina dual de teseractos y matriz 16×2 (5 dic. 2026).
              </div>
            )}
          </div>
          <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
            Vista íntegra sin recorte (desplazable verticalmente): proyección superior continua
            sobre punteada, tabla de 32 entradas en cuatro bloques y proyección inferior punteada
            sobre continua.
          </figcaption>
        </figure>
      </div>

      {/* Comparativa estructural vs TCD §3 */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Comparativa estructural: Matriz dual 16×2 (5 dic.) frente a Dos líneas (TCD §3)
          </h3>
          <span className="font-mono text-xs text-[#E5D7B8] tabular-nums">
            {invariants.totalEntries} entradas · {invariants.rectaRight}→ {invariants.rectaLeft}←{' '}
            {invariants.bucleCW}↻ {invariants.bucleCCW}↺
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                <th className="py-2.5 px-5">Dimensión</th>
                <th className="py-2.5 px-5">Matriz dual 16×2 (5 dic. 2026)</th>
                <th className="py-2.5 px-5">Dos líneas auditadas (TCD §3)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {DUAL_CUBE_COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect} className="hover:bg-stone-50 align-top">
                  <td className="py-2.5 px-5 font-semibold text-[#163832] whitespace-nowrap">
                    {row.aspect}
                  </td>
                  <td className="py-2.5 px-5 text-stone-800 leading-relaxed">
                    <TcdText text={row.dualCube} />
                  </td>
                  <td className="py-2.5 px-5 text-stone-600 leading-relaxed">
                    <TcdText text={row.tcdTwoLines} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
