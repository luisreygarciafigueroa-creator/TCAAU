import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, ShieldAlert } from 'lucide-react';
import {
  buildDirectedCandidates,
  buildMirrorPairs,
  buildNodes,
  buildReproducibleInventoryPayload,
  computeCanonicalManifestDigest,
  evaluateCreationRule,
  runInvarianceAudit,
  summarizeInventory,
} from '../core/iomCore';

interface CombinatorialVerifierSectionProps {
  verificationTrigger?: number;
}

export function CombinatorialVerifierSection({
  verificationTrigger = 0,
}: CombinatorialVerifierSectionProps) {
  const nodes = useMemo(() => buildNodes(), []);
  const candidates = useMemo(() => buildDirectedCandidates(nodes), [nodes]);
  const mirrorPairs = useMemo(() => buildMirrorPairs(nodes), [nodes]);
  const summary = useMemo(
    () => summarizeInventory(nodes, candidates, mirrorPairs),
    [nodes, candidates, mirrorPairs]
  );

  const [sourceId, setSourceId] = useState<string>('N01-E-P0');
  const [targetId, setTargetId] = useState<string>('N01-I-P1');
  const [corruptEdge, setCorruptEdge] = useState<boolean>(false);
  const [pairFilter, setPairFilter] = useState<'todos' | 'lateral' | 'centro'>('todos');
  const [manifestDigest, setManifestDigest] = useState<string>('calculando...');

  useEffect(() => {
    let mounted = true;
    computeCanonicalManifestDigest().then((digest) => {
      if (mounted) setManifestDigest(digest);
    });
    return () => {
      mounted = false;
    };
  }, [verificationTrigger]);

  const sourceNode = useMemo(
    () => nodes.find((n) => n.id === sourceId) ?? nodes[0],
    [nodes, sourceId]
  );
  const targetNode = useMemo(
    () => nodes.find((n) => n.id === targetId) ?? nodes[1],
    [nodes, targetId]
  );

  const evaluation = useMemo(
    () => evaluateCreationRule(sourceNode, targetNode),
    [sourceNode, targetNode]
  );

  const invarianceAudit = useMemo(() => runInvarianceAudit(corruptEdge), [corruptEdge]);

  const visiblePairs = useMemo(() => {
    if (pairFilter === 'todos') return mirrorPairs;
    return mirrorPairs.filter((p) => p.kind === pairFilter);
  }, [mirrorPairs, pairFilter]);

  return (
    <section id="nucleo" className="border-b border-stone-200 bg-[#FBF9F5]">
      <div className="max-w-[1200px] mx-auto px-6 py-16 space-y-12">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#8C6A1C]">
            Sección 3 · §11.2 a §11.4 · Núcleo combinatorio y criterio de clausura
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#163832]">
            05. Núcleo contable verificable, creation_rules e invariancia
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-stone-700">
            Un inventario que no puede regenerarse y comprobarse desde dentro no está cerrado, está
            solo afirmado. Este evaluador ejecuta directamente las reglas formales de IOM v1.10.0.
          </p>
        </div>

        {/* 4 cifras verificadas del inventario */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between">
            <p className="font-serif text-3xl leading-9 font-semibold text-[#163832] tabular-nums">
              {summary.totalNodes}
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-stone-900">nodos en inventario</p>
              <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
                13 tríadas × 2 fases × 3 posiciones
              </p>
            </div>
          </div>
          <div className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between">
            <p className="font-serif text-3xl leading-9 font-semibold text-[#163832] tabular-nums">
              {summary.totalCandidates}
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-stone-900">candidatos dirigidos</p>
              <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
                13 tríadas × 30 pares por tríada
              </p>
            </div>
          </div>
          <div className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between">
            <p className="font-mono text-2xl leading-9 font-semibold text-[#163832] tabular-nums">
              {summary.mirrorOfCount} + {summary.createsCount} + {summary.noneCount}
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-stone-900">
                mirrorOf + creates + none = 390
              </p>
              <p className="text-xs text-stone-500 mt-0.5">Partición exacta de creation_rules</p>
            </div>
          </div>
          <div className="bg-white border border-stone-200 rounded-md p-5 flex flex-col justify-between">
            <p className="font-serif text-3xl leading-9 font-semibold text-[#163832] tabular-nums">
              {summary.unorderedMirrorPairs}
            </p>
            <div className="mt-2">
              <p className="text-sm font-medium text-stone-900">pares mirrorOf no ordenados</p>
              <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
                {summary.lateralMirrorPairs} laterales y {summary.centerMirrorPairs} de centro
              </p>
            </div>
          </div>
        </div>

        {/* Evaluador creation_rules + Criterio de clausura */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163832]">
                Evaluador computable creation_rules (§11.2)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Decide cualquier par ordenado de los 78 nodos según el Teorema 3 y devuelve
                mirrorOf, creates o none.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="source-node-select"
                  className="block text-xs font-medium text-stone-700 mb-1.5"
                >
                  Nodo origen
                </label>
                <select
                  id="source-node-select"
                  value={sourceId}
                  onChange={(e) => setSourceId(e.target.value)}
                  className="w-full bg-[#FBF9F5] border border-stone-300 rounded px-3 py-2 text-xs font-mono text-stone-900"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.id} ({n.label})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="target-node-select"
                  className="block text-xs font-medium text-stone-700 mb-1.5"
                >
                  Nodo destino
                </label>
                <select
                  id="target-node-select"
                  value={targetId}
                  onChange={(e) => setTargetId(e.target.value)}
                  className="w-full bg-[#FBF9F5] border border-stone-300 rounded px-3 py-2 text-xs font-mono text-stone-900"
                >
                  {nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.id} ({n.label})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setSourceId('N01-E-P0');
                  setTargetId('N01-I-P1');
                }}
                className="px-2.5 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 rounded text-stone-800 cursor-pointer"
              >
                Lateral → Centro (creates)
              </button>
              <button
                type="button"
                onClick={() => {
                  setSourceId('N01-E-P0');
                  setTargetId('N01-I-P2');
                }}
                className="px-2.5 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 rounded text-stone-800 cursor-pointer"
              >
                Espejo lateral (mirrorOf)
              </button>
              <button
                type="button"
                onClick={() => {
                  setSourceId('N01-E-P1');
                  setTargetId('N01-I-P1');
                }}
                className="px-2.5 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 rounded text-stone-800 cursor-pointer"
              >
                Espejo centro / Eigenforma
              </button>
              <button
                type="button"
                onClick={() => {
                  setSourceId('N01-E-P0');
                  setTargetId('N01-I-P0');
                }}
                className="px-2.5 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 rounded text-stone-800 cursor-pointer"
              >
                Directo entre polos (prohibido)
              </button>
            </div>

            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-stone-600">Resultado evaluado:</span>
                <span className="font-mono text-sm font-semibold text-[#163832]">
                  {evaluation.relation}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-stone-700">{evaluation.reason}</p>
            </div>
          </div>

          {/* Criterio de clausura: SHA-256, Invariancia y protocolo κ */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163832]">
                Criterio de clausura (§11.3–§11.4)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Verificación interna por manifiesto SHA-256, invariancia bajo G y acuerdo κ.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-stone-900">
                    (i) Trazabilidad verificable (MANIFEST.sha256)
                  </p>
                  <button
                    type="button"
                    onClick={async () => {
                      const payload = await buildReproducibleInventoryPayload();
                      const blob = new Blob([JSON.stringify(payload, null, 2)], {
                        type: 'application/json',
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'tcaau_core_enumeracion_v1.10.0.json';
                      document.body.appendChild(a);
                      a.click();
                      a.remove();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#163832] underline underline-offset-4 hover:text-[#1E4A42] cursor-pointer whitespace-nowrap"
                  >
                    <Download className="w-3 h-3 shrink-0" />
                    Exportar JSON (I6 · P3)
                  </button>
                </div>
                <p className="font-mono text-[11px] text-[#163832] break-all">
                  {manifestDigest}
                </p>
              </div>

              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-stone-900">(ii) Invariancia bajo G (T6, T10)</p>
                  <span
                    className={`inline-flex items-center gap-1 font-mono font-semibold tabular-nums ${
                      invarianceAudit.passed ? 'text-[#163832]' : 'text-[#9A3412]'
                    }`}
                  >
                    {invarianceAudit.passed ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <ShieldAlert className="w-3.5 h-3.5" />
                    )}
                    {invarianceAudit.preservedUnderG}/{invarianceAudit.totalCandidates}
                  </span>
                </div>
                <p className="text-stone-600 leading-relaxed">{invarianceAudit.controlNote}</p>
                <button
                  type="button"
                  onClick={() => setCorruptEdge((prev) => !prev)}
                  className={`w-full py-2 px-3 rounded border text-xs font-medium transition-colors cursor-pointer ${
                    corruptEdge
                      ? 'bg-[#163832] text-[#FBF9F5] border-[#163832]'
                      : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
                  }`}
                >
                  {corruptEdge
                    ? 'Restaurar inventario íntegro (390/390)'
                    : 'Probar control negativo: corromper 1 arista (389/390)'}
                </button>
              </div>

              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-stone-900">(iii) Protocolo κ de Fleiss</p>
                  <span className="font-mono font-semibold text-[#163832] tabular-nums">
                    κ = 0,6871
                  </span>
                </div>
                <p className="text-stone-600">
                  Acuerdo sustancial entre 3 anotadores independientes (A1, A2, A3) sobre 14 ítems
                  del núcleo.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Explorador de los 39 pares mirrorOf */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="px-6 py-4 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#163832]">
                Enumeración de los 39 pares mirrorOf (26 laterales y 13 de centro / eigenformas)
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                En los 13 pares de centro, verse no cambia de etiqueta: cambia de fase (I3).
              </p>
            </div>
            <div className="inline-flex flex-wrap max-w-full items-center gap-1 p-1 bg-stone-100 rounded border border-stone-200">
              {[
                { id: 'todos', label: 'Todos (39)' },
                { id: 'lateral', label: 'Laterales (26)' },
                { id: 'centro', label: 'De centro (13)' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setPairFilter(t.id as 'todos' | 'lateral' | 'centro')}
                  className={`px-3 py-1 text-xs font-medium rounded cursor-pointer ${
                    pairFilter === t.id
                      ? 'bg-white text-[#163832] shadow-sm'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-stone-200 max-h-80 overflow-y-auto">
            {visiblePairs.map((pair) => (
              <div key={pair.id} className="bg-white px-5 py-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-xs font-semibold text-stone-900">
                    {pair.a.id} ↔ {pair.b.id}
                  </p>
                  <p className="text-[11px] text-stone-500">
                    Tríada {String(pair.triad).padStart(2, '0')} · {pair.a.position} ↔{' '}
                    {pair.b.position}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-[#8C6A1C]">
                  {pair.kind === 'centro' ? 'centro (eigenforma)' : 'lateral'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
