import { Fragment, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import {
  BW_TABLE_DIAGONAL_CELLS,
  COLOR_TABLE_DIAGONAL_CELLS,
  DUAL_CUBE_COLOR_MATRIX_ROWS,
  DUAL_CUBE_MATRIX_ROWS,
  verifyColorTableAndCompareWithBW,
  verifyDualCubeMatrixInvariants,
  type DualCubeColorEntry,
  type DualCubeEntry,
  type TableRelationColor,
  type TwoLinesLabel,
} from '../core/iomCore';
import { DOCUMENT_META, DUAL_CUBE_COMPARISON_ROWS } from '../data/tcaauContent';
import { StyleGlyph, TcdText } from './StyleGlyph';

type MatrixVariant = 'color' | 'bn' | 'diagonales';
type ColorLinkMode = 'espejo' | 'traslacion';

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

const COLOR_TEXT_CLASS: Record<TableRelationColor, string> = {
  azul: 'text-[#1D4ED8]',
  amarillo: 'text-[#A16207]',
  verde: 'text-[#15803D]',
  rojo: 'text-[#B91C1C]',
};

const COLOR_DOT_CLASS: Record<TableRelationColor, string> = {
  azul: 'bg-[#1D4ED8]',
  amarillo: 'bg-[#CA8A04]',
  verde: 'bg-[#15803D]',
  rojo: 'bg-[#B91C1C]',
};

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

function DualCubeArrow({
  dir,
  colorClass = 'text-stone-700',
}: {
  dir: DualCubeEntry['dir'];
  colorClass?: string;
}) {
  if (dir === '→' || dir === '←') {
    return (
      <svg
        viewBox="0 0 22 14"
        aria-hidden="true"
        className={`w-5 h-3.5 shrink-0 ${colorClass}`}
      >
        <line x1="2" y1="7" x2="20" y2="7" stroke="currentColor" strokeWidth="1.45" />
        {dir === '→' ? (
          <polyline
            points="15.5,3.5 20,7 15.5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <polyline
            points="6.5,3.5 2,7 6.5,10.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.45"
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
      className={`w-4 h-4 shrink-0 ${colorClass}`}
    >
      <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
      {dir === '↻' ? (
        <polyline
          points="12.2,7.2 14.5,10.2 16.4,7.4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <polyline
          points="1.6,7.4 3.5,10.2 5.8,7.2"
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

function DualCubeEntryCell({
  entry,
  colorEntry,
  align,
  highlighted,
  dimmed,
}: {
  entry: DualCubeEntry;
  colorEntry?: DualCubeColorEntry;
  align: 'left-col' | 'right-col';
  highlighted: boolean;
  dimmed: boolean;
}) {
  const textTone = colorEntry
    ? COLOR_TEXT_CLASS[colorEntry.termColor]
    : highlighted
      ? 'text-[#163832]'
      : 'text-stone-900';
  const arrowTone = colorEntry ? COLOR_TEXT_CLASS[colorEntry.arrowColor] : 'text-stone-700';

  const labelEl = (
    <span
      className={`font-mono text-xs sm:text-[13px] ${
        colorEntry || highlighted ? 'font-bold' : 'font-medium'
      } ${textTone}`}
    >
      {entry.term}
    </span>
  );
  const glyphEl = <DualCubeGlyph estilo={entry.estilo} />;
  const arrowEl = <DualCubeArrow dir={entry.dir} colorClass={arrowTone} />;

  return (
    <div
      className={`flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3.5 py-1.5 transition-opacity ${
        align === 'left-col' ? 'justify-end' : 'justify-start'
      } ${highlighted ? 'bg-[#E5D7B8]/45 rounded' : ''} ${dimmed ? 'opacity-30' : 'opacity-100'}`}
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
  const [variant, setVariant] = useState<MatrixVariant>('bn');
  const [diagSource, setDiagSource] = useState<'bn' | 'color'>('bn');
  const [colorLinkMode, setColorLinkMode] = useState<ColorLinkMode>('espejo');
  const [selectedRow, setSelectedRow] = useState<number>(1);
  const [activeTerm, setActiveTerm] = useState<TwoLinesLabel | 'todos'>('todos');
  const [colorImgError, setColorImgError] = useState(false);
  const [bwImgError, setBwImgError] = useState(false);

  const invariants = useMemo(() => verifyDualCubeMatrixInvariants(), []);
  const colorAudit = useMemo(() => verifyColorTableAndCompareWithBW(), []);
  const diffSet = useMemo(() => new Set(colorAudit.differingRowIndices), [colorAudit]);

  const currentColorRow = useMemo(
    () =>
      DUAL_CUBE_COLOR_MATRIX_ROWS.find((r) => r.row === selectedRow) ??
      DUAL_CUBE_COLOR_MATRIX_ROWS[0],
    [selectedRow]
  );
  const counterpartColorRow = useMemo(() => {
    const target =
      colorLinkMode === 'espejo' ? currentColorRow.mirrorRow : currentColorRow.translationRow;
    return (
      DUAL_CUBE_COLOR_MATRIX_ROWS.find((r) => r.row === target) ?? DUAL_CUBE_COLOR_MATRIX_ROWS[0]
    );
  }, [currentColorRow, colorLinkMode]);

  const currentBwRow = useMemo(
    () => DUAL_CUBE_MATRIX_ROWS.find((r) => r.row === selectedRow) ?? DUAL_CUBE_MATRIX_ROWS[0],
    [selectedRow]
  );
  const counterpartBwRow = useMemo(
    () =>
      DUAL_CUBE_MATRIX_ROWS.find((r) => r.row === currentBwRow.counterpartRow) ??
      DUAL_CUBE_MATRIX_ROWS[0],
    [currentBwRow]
  );

  const activeTermStats = activeTerm === 'todos' ? null : invariants.termStats[activeTerm];

  return (
    <div className="space-y-6">
      {/* Cabecera de versión y selector de variante */}
      <div className="bg-white border border-stone-200 rounded-md px-5 py-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1 max-w-3xl">
            <p className="font-mono text-[11px] font-semibold text-[#8C6A1C]">
              Figura 2 vigente · PDF actualizado (p. 13) · 32 entradas verificadas [V] · Fe de
              erratas E-1 / E-2
            </p>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              La nueva versión del PDF actualiza la Figura 2 (p. 13) a la lámina{' '}
              <strong className="font-semibold text-[#163832]">B&amp;N vigente</strong> (orden
              recta-bucle-bucle-recta en los 4 bloques y 1 <StyleGlyph estilo="continuo" /> + 1{' '}
              <StyleGlyph estilo="superpuesto" /> por fila). Se conserva la versión anterior en
              color como referencia archivada; ambas{' '}
              <strong className="font-semibold text-[#163832]">
                difieren en {colorAudit.differingRowIndices.length} de las 16 filas
              </strong>{' '}
              (B2: 5–8 y B4: 13–16; ver{' '}
              <a
                href="#fe-de-erratas"
                className="text-[#163832] underline underline-offset-2 hover:text-[#1E4A42]"
              >
                errata E-1
              </a>
              , pues la tabla de p. 14 del PDF aún conserva el orden anterior).
            </p>
          </div>
          <a
            href={
              variant === 'color'
                ? DOCUMENT_META.dualCubeColorImageUrl
                : DOCUMENT_META.dualCubeMatrixImageUrl
            }
            download={
              variant === 'color'
                ? DOCUMENT_META.dualCubeColorDownloadName
                : DOCUMENT_META.dualCubeMatrixDownloadName
            }
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5 shrink-0" />
            {variant === 'color'
              ? 'Descargar color anterior (840×3152)'
              : 'Descargar Fig. 2 vigente (1080×4154)'}
          </a>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-stone-100"
          role="group"
          aria-label="Seleccionar variante de la Figura 2"
        >
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'bn', label: 'Fig. 2 vigente · B&N (PDF p. 13)' },
                { id: 'diagonales', label: '16 celdas diagonales (corregida)' },
                { id: 'color', label: 'Color anterior (archivada)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setVariant(tab.id)}
                aria-pressed={variant === tab.id}
                className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer transition-colors ${
                  variant === tab.id
                    ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                    : 'bg-[#FBF9F5] text-stone-700 border-stone-300 hover:bg-stone-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {variant === 'color' && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="text-stone-500 font-medium">Mapa (E-2):</span>
              <button
                type="button"
                onClick={() => setColorLinkMode('espejo')}
                aria-pressed={colorLinkMode === 'espejo'}
                className={`px-2 py-1 font-mono rounded border cursor-pointer ${
                  colorLinkMode === 'espejo'
                    ? 'bg-[#8C6A1C] text-white border-[#8C6A1C]'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                Espejo f↔17−f
              </button>
              <button
                type="button"
                onClick={() => setColorLinkMode('traslacion')}
                aria-pressed={colorLinkMode === 'traslacion'}
                className={`px-2 py-1 font-mono rounded border cursor-pointer ${
                  colorLinkMode === 'traslacion'
                    ? 'bg-[#8C6A1C] text-white border-[#8C6A1C]'
                    : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-50'
                }`}
              >
                Traslación f↔f+8
              </button>
            </div>
          )}
        </div>

        {/* Leyenda de colores solo cuando se muestra la lámina en color */}
        {(variant === 'color' || (variant === 'diagonales' && diagSource === 'color')) && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px] bg-[#FBF9F5] border border-stone-200 rounded px-3.5 py-2">
            <span className="font-semibold text-[#163832]">Forma 1 (fijos):</span>
            {(
              [
                ['azul', 'vacío'],
                ['amarillo', 'virtual'],
                ['verde', 'materia'],
                ['rojo', 'real'],
              ] as const
            ).map(([color, term]) => (
              <span key={color} className="inline-flex items-center gap-1.5 font-mono text-stone-800">
                <span className={`w-2.5 h-2.5 rounded-full ${COLOR_DOT_CLASS[color]}`} />
                {term} ({color})
              </span>
            ))}
            <span className="text-stone-500 sm:ml-auto">
              Forma 2: cada portador recorre los 4 colores · flecha en color contrario
            </span>
          </div>
        )}
      </div>

      {/* Filtro rápido por término */}
      <div className="bg-white border border-stone-200 rounded-md p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#163832]">
            Resaltar las 4 apariciones de un término:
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
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filtrar término en matriz dual"
        >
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

      {/* Vista 1 & 2: Matriz interactiva 16×2 (Color o B&N) + Lámina original lado a lado */}
      {variant !== 'diagonales' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
              <SchlegelBannerCube
                variant="outer-solid"
                caption="Bloque 1: (cuerpo, universo) continuo · (internet, IA) superpuesto"
              />

              <div className="divide-y divide-stone-200">
                {(variant === 'color'
                  ? DUAL_CUBE_COLOR_MATRIX_ROWS
                  : DUAL_CUBE_MATRIX_ROWS
                ).map((row) => {
                  const isColor = variant === 'color';
                  const cRow = isColor ? (row as (typeof DUAL_CUBE_COLOR_MATRIX_ROWS)[number]) : null;
                  const isSelected = row.row === selectedRow;
                  const isCounterpart = isColor
                    ? row.row === counterpartColorRow.row
                    : row.row === counterpartBwRow.row;
                  const leftHit = activeTerm !== 'todos' && row.left.term === activeTerm;
                  const rightHit = activeTerm !== 'todos' && row.right.term === activeTerm;
                  const anyFilter = activeTerm !== 'todos';
                  const differsBetweenPlates = diffSet.has(row.row);

                  return (
                    <Fragment key={row.row}>
                      {(row.row === 5 || row.row === 13) && (
                        <div className="bg-[#F3EFE6] px-4 py-1.5 text-center font-mono text-[10.5px] text-[#8C6A1C] tracking-wide">
                          — separación de bloque (reflejo {row.row === 5 ? 'B1 / B2' : 'B3 / B4'}) ·{' '}
                          {row.row === 5
                            ? isColor
                              ? 'B2 color: bucle, recta, recta, bucle (≠ B&N)'
                              : 'B2 B&N: recta, bucle, bucle, recta (≠ color)'
                            : isColor
                              ? 'B4 color: IA, universo, internet, cuerpo (≠ B&N)'
                              : 'B4 B&N: cuerpo, internet, universo, IA (≠ color)'}{' '}
                          —
                        </div>
                      )}
                      {row.row === 9 && (
                        <div className="bg-[#163832]/5 border-y-2 border-dashed border-[#163832]/50 px-4 py-2 text-center font-mono text-[11px] font-semibold text-[#163832] tracking-wide">
                          {isColor && colorLinkMode === 'espejo'
                            ? '———— espejo vertical c↔17−c (conserva sentidos · voltea estilo y colores) ————'
                            : isColor
                              ? '———— traslación f↔f+8 (patrón de colores idéntico fila por fila) ————'
                              : '———— espejo central B&N (B2 ↔ B3: cruza columnas e invierte sentidos) ————'}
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
                            colorEntry={cRow ? cRow.left : undefined}
                            align="left-col"
                            highlighted={leftHit}
                            dimmed={anyFilter && !leftHit}
                          />
                        </div>
                        <div className="col-span-5 py-0.5">
                          <DualCubeEntryCell
                            entry={row.right}
                            colorEntry={cRow ? cRow.right : undefined}
                            align="right-col"
                            highlighted={rightHit}
                            dimmed={anyFilter && !rightHit}
                          />
                        </div>
                        <span
                          className={`col-span-1 pr-2 text-right font-mono text-[9.5px] ${
                            differsBetweenPlates ? 'text-[#8C6A1C] font-semibold' : 'text-stone-400'
                          }`}
                          title={
                            differsBetweenPlates
                              ? 'Esta fila difiere entre la lámina en color (Fig. 2) y la lámina B&N (errata E-1)'
                              : 'Idéntica en color y B&N'
                          }
                        >
                          B{row.blockId}
                          {differsBetweenPlates ? '*' : ''}
                        </span>
                      </button>
                    </Fragment>
                  );
                })}
              </div>

              <SchlegelBannerCube
                variant="outer-dashed"
                caption={
                  variant === 'color'
                    ? 'Bloque 4 (Fig. 2 color): IA, universo, internet, cuerpo (estilo invertido)'
                    : 'Bloque 4 (B&N): cuerpo, internet, universo, IA (estilo invertido)'
                }
              />
            </div>

            {/* Inspector de fila seleccionada y su contraparte */}
            {variant === 'color' ? (
              <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-[#163832]">
                    Fila {currentColorRow.row} (Bloque {currentColorRow.blockId}) ↔ Contraparte:
                    Fila {counterpartColorRow.row} (Bloque {counterpartColorRow.blockId})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedRow(counterpartColorRow.row)}
                    className="font-mono text-[11px] font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
                  >
                    Saltar a fila {counterpartColorRow.row}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
                    <p className="font-sans font-semibold text-stone-700">
                      Fila {currentColorRow.row} · {currentColorRow.rowKind} · Celdas C
                      {currentColorRow.left.diagonalCellId} / C
                      {currentColorRow.right.diagonalCellId}
                    </p>
                    <p className={COLOR_TEXT_CLASS[currentColorRow.left.termColor]}>
                      Izq: {currentColorRow.left.term} ({currentColorRow.left.termColor},{' '}
                      {currentColorRow.left.estilo}, {currentColorRow.left.dir}{' '}
                      {currentColorRow.left.arrowColor})
                    </p>
                    <p className={COLOR_TEXT_CLASS[currentColorRow.right.termColor]}>
                      Der: {currentColorRow.right.term} ({currentColorRow.right.termColor},{' '}
                      {currentColorRow.right.estilo}, {currentColorRow.right.dir}{' '}
                      {currentColorRow.right.arrowColor})
                    </p>
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1">
                    <p className="font-sans font-semibold text-[#8C6A1C]">
                      {colorLinkMode === 'espejo'
                        ? 'Reflexión vertical f ↔ 17−f (espejo p. 14)'
                        : 'Traslación f ↔ f+8 (patrón color p. 17)'}
                    </p>
                    <p className={COLOR_TEXT_CLASS[counterpartColorRow.left.termColor]}>
                      Izq: {counterpartColorRow.left.term} ({counterpartColorRow.left.termColor},{' '}
                      {counterpartColorRow.left.estilo}, {counterpartColorRow.left.dir}{' '}
                      {counterpartColorRow.left.arrowColor})
                    </p>
                    <p className={COLOR_TEXT_CLASS[counterpartColorRow.right.termColor]}>
                      Der: {counterpartColorRow.right.term} ({counterpartColorRow.right.termColor},{' '}
                      {counterpartColorRow.right.estilo}, {counterpartColorRow.right.dir}{' '}
                      {counterpartColorRow.right.arrowColor})
                    </p>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  {colorLinkMode === 'espejo'
                    ? 'Bajo reflexión vertical (c ↔ 17−c) se conservan todas las direcciones y se voltean TANTO el estilo (continuo ↔ superpuesto) en ambas formas como el par de colores ({azul, amarillo} ↔ {verde, rojo}). Las filas marcadas con * difieren de la lámina B&N (errata E-1).'
                    : 'Bajo traslación (f ↔ f+8) el patrón visual de colores coincide exactamente token por token entre la mitad superior (filas 1–8) y la inferior (filas 9–16), como afirma la p. 17 del PDF.'}
                </p>
              </div>
            ) : (
              <div className="bg-white border border-stone-200 rounded-md p-5 space-y-3 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-base font-semibold text-[#163832]">
                    Fila {currentBwRow.row} (Bloque {currentBwRow.blockId}) ↔ Contraparte: Fila{' '}
                    {counterpartBwRow.row} (Bloque {counterpartBwRow.blockId})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setSelectedRow(counterpartBwRow.row)}
                    className="font-mono text-[11px] font-semibold text-[#163832] underline underline-offset-4 cursor-pointer"
                  >
                    Saltar a fila {counterpartBwRow.row}
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
                  <div className="bg-[#F3EFE6] border border-stone-200 rounded p-3 space-y-1">
                    <p className="font-sans font-semibold text-stone-700">
                      Fila {currentBwRow.row} · {currentBwRow.rowKind} · flechas{' '}
                      {currentBwRow.arrowFacing.replace('-', ' ')}
                    </p>
                    <p className="text-stone-900">
                      Izq: {currentBwRow.left.term} ({currentBwRow.left.estilo},{' '}
                      {currentBwRow.left.dir})
                    </p>
                    <p className="text-stone-900">
                      Der: {currentBwRow.right.term} ({currentBwRow.right.estilo},{' '}
                      {currentBwRow.right.dir})
                    </p>
                  </div>
                  <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3 space-y-1">
                    <p className="font-sans font-semibold text-[#8C6A1C]">
                      {currentBwRow.blockId === 1 || currentBwRow.blockId === 4
                        ? 'Inversión de extremos B1 ↔ B4 (f ↔ f+12)'
                        : 'Espejo de dominios B2 ↔ B3'}
                    </p>
                    <p className="text-stone-900">
                      Izq: {counterpartBwRow.left.term} ({counterpartBwRow.left.estilo},{' '}
                      {counterpartBwRow.left.dir})
                    </p>
                    <p className="text-stone-900">
                      Der: {counterpartBwRow.right.term} ({counterpartBwRow.right.estilo},{' '}
                      {counterpartBwRow.right.dir})
                    </p>
                  </div>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  {currentBwRow.blockId === 1 || currentBwRow.blockId === 4
                    ? 'En la lámina B&N, entre B1 y B4 cada término permanece en su columna y conserva su dirección mientras se invierten estilo y orden de lectura (a diferencia de la Figura 2 en color, donde B4 invierte el orden de las 4 celdas; errata E-1).'
                    : 'A través del espejo central B2 ↔ B3 las columnas se cruzan (materia ↔ vacío, real ↔ virtual), cada dominio retiene su estilo fijo y todas las flechas invierten sentido.'}
                </p>
              </div>
            )}
          </div>

          {/* Lámina original del autor (color o B&N según pestaña) */}
          <figure className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#163832]">
                {variant === 'color'
                  ? 'Figura 2 anterior en color (archivada)'
                  : 'Figura 2 vigente · B&N (PDF p. 13)'}
              </span>
              <span className="font-mono text-[11px] text-stone-500">
                {variant === 'color' ? '5 dic. 2026 (previa)' : 'dic. 2026 (vigente)'}
              </span>
            </div>
            <div className="bg-[#161918] border border-stone-200 rounded p-2 max-h-[820px] overflow-y-auto flex justify-center">
              {variant === 'color' ? (
                !colorImgError ? (
                  <img
                    src={DOCUMENT_META.dualCubeColorImageUrl}
                    alt="Figura 2 del PDF: diagrama en tabla en color del 5 de diciembre de 2026"
                    referrerPolicy="no-referrer"
                    onError={() => setColorImgError(true)}
                    className="w-full max-w-[340px] h-auto rounded block"
                  />
                ) : (
                  <div className="py-20 text-center text-xs text-stone-300">
                    Figura 2 en color (5 dic. 2026 · PDF p. 13).
                  </div>
                )
              ) : !bwImgError ? (
                <img
                  src={DOCUMENT_META.dualCubeMatrixImageUrl}
                  alt="Lámina B&N dual de teseractos invertidos y matriz de 16 filas por 2 columnas (5 de diciembre de 2026)"
                  referrerPolicy="no-referrer"
                  onError={() => setBwImgError(true)}
                  className="w-full max-w-[340px] h-auto rounded block"
                />
              ) : (
                <div className="py-20 text-center text-xs text-stone-300">
                  Lámina dual B&amp;N (5 dic. 2026).
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-600 leading-relaxed">
              {variant === 'color'
                ? 'Extraída de la p. 13 del PDF «Edición de la tabla» (840×3152 px, desplazable): 16 filas con código relacional de 4 colores entre los dos teseractos.'
                : 'Lámina original blanco sobre negro (1080×4154 px, desplazable): mismo multiconjunto de 16 celdas diagonales, distinto orden de filas en B2 y B4 (*).'}
            </figcaption>
          </figure>
        </div>
      ) : (
        /* Vista 3: Tabla auditada de las 16 celdas diagonales 2×2 (corregida B&N vs anterior p. 14) */
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-base font-medium">
                {diagSource === 'bn'
                  ? 'Transcripción corregida de las 16 celdas diagonales · Fig. 2 vigente (PDF p. 13)'
                  : 'Transcripción de PDF p. 14 · Fig. 2 anterior en color (archivada)'}
              </h3>
              <p className="text-[11px] text-stone-300 mt-0.5">
                {diagSource === 'bn'
                  ? 'Corrige B2 y B4 respecto a la tabla sin actualizar de la p. 14 del PDF (errata E-1).'
                  : 'Orden heredado de la lámina anterior en color (B4 invertido: IA, universo, internet, cuerpo).'}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setDiagSource('bn')}
                aria-pressed={diagSource === 'bn'}
                className={`px-2.5 py-1 font-mono rounded border cursor-pointer ${
                  diagSource === 'bn'
                    ? 'bg-[#E5D7B8] text-[#163832] border-[#E5D7B8] font-semibold'
                    : 'bg-transparent text-stone-200 border-stone-500 hover:bg-white/10'
                }`}
              >
                Vigente (B&amp;N)
              </button>
              <button
                type="button"
                onClick={() => setDiagSource('color')}
                aria-pressed={diagSource === 'color'}
                className={`px-2.5 py-1 font-mono rounded border cursor-pointer ${
                  diagSource === 'color'
                    ? 'bg-[#E5D7B8] text-[#163832] border-[#E5D7B8] font-semibold'
                    : 'bg-transparent text-stone-200 border-stone-500 hover:bg-white/10'
                }`}
              >
                Anterior (p. 14)
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            {diagSource === 'bn' ? (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                    <th className="py-2.5 px-4">Celda</th>
                    <th className="py-2.5 px-4">Bloque / Forma</th>
                    <th className="py-2.5 px-4">Línea recta (flecha · término)</th>
                    <th className="py-2.5 px-4">Línea en bucle (flecha · término)</th>
                    <th className="py-2.5 px-4">Estilo</th>
                    <th className="py-2.5 px-4">Contraparte (B1↔B4 / B2↔B3)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 font-mono">
                  {BW_TABLE_DIAGONAL_CELLS.map((cell) => {
                    const hit =
                      activeTerm !== 'todos' &&
                      (cell.recta.term === activeTerm || cell.bucle.term === activeTerm);
                    const dimmed = activeTerm !== 'todos' && !hit;
                    const changedVsP14 = cell.blockId === 2 || cell.blockId === 4;
                    return (
                      <tr
                        key={cell.id}
                        className={`${hit ? 'bg-[#E5D7B8]/35' : 'hover:bg-stone-50'} ${
                          dimmed ? 'opacity-35' : 'opacity-100'
                        }`}
                      >
                        <td className="py-2 px-4 font-semibold text-[#163832] tabular-nums">
                          C{cell.id}
                          {changedVsP14 ? (
                            <span className="text-[#8C6A1C] ml-0.5" title="Difiere de p. 14 (E-1)">
                              *
                            </span>
                          ) : null}
                        </td>
                        <td className="py-2 px-4 font-sans text-stone-600">
                          B{cell.blockId} · {cell.form === 'forma-1' ? 'Forma 1' : 'Forma 2'}
                        </td>
                        <td className="py-2 px-4 text-stone-900">
                          {cell.recta.dir} <span className="font-semibold">{cell.recta.term}</span>
                        </td>
                        <td className="py-2 px-4 text-stone-900">
                          {cell.bucle.dir} <span className="font-semibold">{cell.bucle.term}</span>
                        </td>
                        <td className="py-2 px-4 font-sans text-stone-800">
                          <span className="inline-flex items-center gap-1.5">
                            <StyleGlyph estilo={cell.estilo} />
                            {cell.estilo === 'continuo' ? 'continua' : 'punteada'}
                          </span>
                        </td>
                        <td className="py-2 px-4 text-[#8C6A1C] tabular-nums">
                          ↔ C{cell.counterpartCellId}{' '}
                          <span className="font-sans text-[10.5px] text-stone-500">
                            {cell.form === 'forma-2' ? '(estilo flip)' : '(sentido inv.)'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                    <th className="py-2.5 px-4">Celda</th>
                    <th className="py-2.5 px-4">Bloque / Forma</th>
                    <th className="py-2.5 px-4">Línea recta (flecha · término)</th>
                    <th className="py-2.5 px-4">Línea en bucle (flecha · término)</th>
                    <th className="py-2.5 px-4">Estilo</th>
                    <th className="py-2.5 px-4">Colores (recta / bucle)</th>
                    <th className="py-2.5 px-4">Espejo (17−c)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 font-mono">
                  {COLOR_TABLE_DIAGONAL_CELLS.map((cell) => {
                    const hit =
                      activeTerm !== 'todos' &&
                      (cell.recta.term === activeTerm || cell.bucle.term === activeTerm);
                    const dimmed = activeTerm !== 'todos' && !hit;
                    return (
                      <tr
                        key={cell.id}
                        className={`${hit ? 'bg-[#E5D7B8]/35' : 'hover:bg-stone-50'} ${
                          dimmed ? 'opacity-35' : 'opacity-100'
                        }`}
                      >
                        <td className="py-2 px-4 font-semibold text-[#163832] tabular-nums">
                          C{cell.id}
                        </td>
                        <td className="py-2 px-4 font-sans text-stone-600">
                          B{cell.blockId} · {cell.form === 'forma-1' ? 'Forma 1' : 'Forma 2'}
                        </td>
                        <td className="py-2 px-4">
                          <span className={COLOR_TEXT_CLASS[cell.recta.arrowColor]}>
                            {cell.recta.dir}
                          </span>{' '}
                          <span
                            className={`font-semibold ${COLOR_TEXT_CLASS[cell.recta.termColor]}`}
                          >
                            {cell.recta.term}
                          </span>
                        </td>
                        <td className="py-2 px-4">
                          <span className={COLOR_TEXT_CLASS[cell.bucle.arrowColor]}>
                            {cell.bucle.dir}
                          </span>{' '}
                          <span
                            className={`font-semibold ${COLOR_TEXT_CLASS[cell.bucle.termColor]}`}
                          >
                            {cell.bucle.term}
                          </span>
                        </td>
                        <td className="py-2 px-4 font-sans text-stone-800">
                          <span className="inline-flex items-center gap-1.5">
                            <StyleGlyph estilo={cell.estilo} />
                            {cell.estilo === 'continuo' ? 'continua' : 'punteada'}
                          </span>
                        </td>
                        <td className="py-2 px-4 text-stone-700">{cell.colorPair}</td>
                        <td className="py-2 px-4 text-[#8C6A1C] tabular-nums">
                          ↔ C{cell.mirrorCellId}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
          <p className="px-6 py-3 bg-[#FBF9F5] border-t border-stone-200 text-[11px] text-stone-600">
            {diagSource === 'bn'
              ? 'Celdas marcadas con * (B2 y B4) corrigen el orden de la tabla impresa en la p. 14 del PDF para reflejar fielmente la Figura 2 vigente en la p. 13 (errata E-1).'
              : 'Nota verificada (E-2): en la versión anterior en color, C(c) ↔ C(17−c) conserva sentidos, invierte el estilo en ambas formas y alterna el par de colores (azul/amarillo ↔ verde/rojo).'}
          </p>
        </div>
      )}

      {/* Comparativa estructural vs TCD §3 */}
      <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
        <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-base font-medium">
            Comparativa estructural: Tabla 16×2 (5 dic., color y B&amp;N) frente a Dos líneas (TCD
            §3)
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
