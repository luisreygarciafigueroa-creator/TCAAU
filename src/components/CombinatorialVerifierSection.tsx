import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Download, ShieldAlert } from 'lucide-react';
import {
  buildDirectedCandidates,
  buildMirrorPairs,
  buildNodes,
  buildReproducibleInventoryPayload,
  CANONICAL_FORMAT_C1_RULES,
  CANONICAL_HASHES,
  CANONICAL_TRIADS,
  computeCanonicalManifestDigest,
  computeTwoPassFixedPointDigest,
  evaluateFormalRulePredicates,
  runInvarianceAudit,
  runVerificationProtocolSuite,
  summarizeInventory,
  type VerificationProtocolCheck,
} from '../core/iomCore';
import { ONTOLOGICAL_VERIFICATION_VERDICT } from '../data/tcaauContent';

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
  const [twoPassOk, setTwoPassOk] = useState<boolean>(false);
  const [protocolChecks, setProtocolChecks] = useState<VerificationProtocolCheck[]>([]);
  const [protocolAcceptance, setProtocolAcceptance] = useState<boolean>(false);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      computeCanonicalManifestDigest(),
      computeTwoPassFixedPointDigest(),
      runVerificationProtocolSuite(),
    ]).then(([digest, fp, suite]) => {
      if (mounted) {
        setManifestDigest(digest);
        setTwoPassOk(fp.idempotent);
        setProtocolChecks(suite.checks);
        setProtocolAcceptance(suite.acceptancePassed);
      }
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
    () => evaluateFormalRulePredicates(sourceNode, targetNode),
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
              <p className="text-sm font-medium text-stone-900">candidatos intra-tríada</p>
              <p className="text-xs text-stone-500 mt-0.5 tabular-nums">
                13 × (6 × 5) · excluye inter-tríada (R-3)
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
                Evaluador computable creation_rules / FormalRules (§4.2 · Lean 4)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Evalúa los 4 predicados booleanos (sameTriad, oppositePhase, mirrorPos, createsPos)
                sobre cualquier par ordenado de los 78 nodos según el Teorema 3.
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

            <div className="bg-[#F3EFE6] border border-stone-200 rounded p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-stone-700 font-medium">
                  {sourceNode.term} → {targetNode.term}
                </span>
                <span className="font-mono text-sm font-semibold text-[#163832]">
                  {evaluation.relation}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-[11px]">
                {[
                  { name: 'sameTriad', val: evaluation.sameTriad },
                  { name: 'oppositePhase', val: evaluation.oppositePhase },
                  { name: 'mirrorPos', val: evaluation.mirrorPos },
                  { name: 'createsPos', val: evaluation.createsPos },
                ].map((pred) => (
                  <div
                    key={pred.name}
                    className={`px-2 py-1 rounded border flex items-center justify-between gap-1 ${
                      pred.val
                        ? 'bg-white border-[#163832]/30 text-[#163832]'
                        : 'bg-stone-100/80 border-stone-200 text-stone-500'
                    }`}
                  >
                    <span>{pred.name}</span>
                    <span className="font-semibold">{pred.val ? 'true' : 'false'}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs leading-relaxed text-stone-700">{evaluation.reason}</p>
            </div>
          </div>

          {/* Criterio de clausura: SHA-256, Invariancia y protocolo κ */}
          <div className="lg:col-span-5 bg-white border border-stone-200 rounded-md p-6 space-y-5">
            <div>
              <h3 className="font-serif text-xl font-semibold text-[#163832]">
                Criterio de clausura (§5 y §11.3–§11.4)
              </h3>
              <p className="text-xs text-stone-500 mt-1">
                Verificación por doble pasada SHA-256, invariancia bajo G y acuerdo κ de Fleiss.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-stone-900">
                    (i) Trazabilidad SHA-256 (MANIFEST.sha256)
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
                <div className="space-y-1 font-mono text-[10.5px]">
                  <p className="text-stone-600">
                    Digest reportado [R] (78c241d0…):{' '}
                    <span className="text-[#163832] break-all">
                      {CANONICAL_HASHES.manifestSha256}
                    </span>
                  </p>
                  <p className="text-stone-600">
                    Digest actual repo (R-10 · 8 vers.):{' '}
                    <span className="text-[#8C6A1C] font-semibold">
                      {CANONICAL_HASHES.repoHistoricalCurrentPrefix}
                    </span>
                  </p>
                  <p className="text-stone-600">
                    Segundo digest [R] (corpus §11.4 vs. Espec. §5.1):{' '}
                    <span className="text-[#163832] break-all">{CANONICAL_HASHES.pass1Hash}</span>
                  </p>
                  <p className="text-stone-500">
                    Huella local C-1 en navegador ({twoPassOk ? 'idempotente [V] local' : 'verificando'} · dictamen histórico [R]):{' '}
                    <span className="text-stone-800 break-all">{manifestDigest}</span>
                  </p>
                  <p className="font-sans text-[11px] text-stone-600 pt-1 leading-relaxed">
                    Perfil {CANONICAL_HASHES.canonicalProfile}. R-10:{' '}
                    {CANONICAL_HASHES.anchorStatus}; mientras el objeto hasheado no se publique bajo
                    C-1, los digests [R] no son comparables entre sí ni con el repositorio.
                  </p>
                </div>
              </div>

              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-stone-900">
                    (ii) Invariancia bajo ⟨φ, μ, ι⟩ ≅ (Z₂)³ [V]
                  </p>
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
                    {invarianceAudit.passed
                      ? `${String(invarianceAudit.preservedTransitions).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}/${String(invarianceAudit.totalTransitions).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} en H`
                      : `${invarianceAudit.preservedUnderG}/${invarianceAudit.totalCandidates} cand.`}
                  </span>
                </div>
                <p className="text-stone-600 leading-relaxed">
                  {invarianceAudit.controlNote}{' '}
                  {invarianceAudit.centerStabilizerNonTrivial &&
                    'Cómputo local en navegador verifica {e, φι} sobre pares de centro (nota 15 dic.: no computado por suites Python y «estabilizador» ausente en texto canónico).'}
                </p>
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
                    ? 'Restaurar inventario íntegro (3.120/3.120 · 390/390)'
                    : 'Probar control negativo: corromper 1 arista (389/390)'}
                </button>
              </div>

              <div className="bg-[#FBF9F5] border border-stone-200 rounded p-3.5 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-stone-900">(iii) Protocolo κ de Fleiss [R]</p>
                  <span className="font-mono font-semibold text-[#163832] tabular-nums">
                    κ = 0,6871
                  </span>
                </div>
                <p className="text-stone-600">
                  Acuerdo sustancial (Landis–Koch) entre 3 anotadores sobre 14 ítems; reproducibilidad
                  de clasificación en la muestra, no univocidad absoluta (R-5).
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Formato canónico declarado C-1 (§9.1) y Protocolo de verificación T0–T4 (Apéndice B) */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-medium">
                Formato canónico C-1 (§9.1) y Protocolo de verificación T0–T4 (Apéndice B)
              </h3>
              <p className="text-xs text-stone-300 mt-0.5">
                Precondiciones normativas (C-1, R-4, R-3, acción separada de grupo) y regla de
                aceptación por reconteo interno.
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold bg-[#FBF9F5] text-[#163832] px-3 py-1 rounded">
              {protocolChecks.length === 5 && protocolAcceptance
                ? 'T0–T4 EJECUTADOS · ACEPTACIÓN [V/R]'
                : 'VERIFICANDO T0–T4…'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
            <div className="lg:col-span-5 p-6 space-y-3 bg-[#FBF9F5]">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-base font-semibold text-[#163832]">
                  Formato canónico declarado (C-1)
                </h4>
                <span className="font-mono text-[11px] text-[#8C6A1C]">RFC 8785 + NFC</span>
              </div>
              <ol className="space-y-2 text-xs text-stone-700 list-decimal pl-4">
                {CANONICAL_FORMAT_C1_RULES.map((rule, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {rule}
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-7 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-serif text-base font-semibold text-[#163832]">
                  Protocolo T0–T4 sobre el núcleo ejecutable
                </h4>
                <span className="text-[11px] text-stone-500">
                  Regla: pasa si y solo si pasan T0–T3 (y T4 para el registro gráfico)
                </span>
              </div>

              <div className="divide-y divide-stone-200 border border-stone-200 rounded">
                {protocolChecks.map((check) => (
                  <div
                    key={check.code}
                    className="px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs bg-white"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-[#163832]">
                          {check.code}
                        </span>
                        <span className="font-semibold text-stone-900">{check.title}</span>
                        <span className="font-mono text-[10.5px] text-[#8C6A1C] bg-[#F3EFE6] px-1.5 py-0.5 rounded">
                          {check.statusTag}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600 leading-relaxed">{check.summary}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold shrink-0 ${
                        check.passed ? 'text-[#163832]' : 'text-[#9A3412]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {check.passed ? 'OK' : 'FALLO'}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] leading-relaxed text-stone-600 bg-[#F3EFE6] border border-stone-200 rounded p-3">
                <strong className="font-semibold text-[#163832]">Alcance del protocolo (líneas canceladas y §5.2):</strong>{' '}
                la conjetura categórica T12 (P1), la formalización axiomática de R8 (P6), P2–P5, P7,
                la correspondencia 16 ↔ 8 y el anclaje externo de huellas históricas (R-10) fueron
                canceladas el 8 dic. 2026 [C] sin demostración ni continuidad; permanecen abiertas en el
                texto canónico (§5.2) la ausencia de humano entre los centros de mediación, las
                lecturas del 4 dic. y el mapeo de 16 configuraciones a las celdas, §5.2 y 8
                configuraciones. Fallar T0–T4 localiza desde dentro dónde el inventario dejó de ser el
                afirmado (D11).
              </p>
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
                    {pair.a.id} ({pair.a.term}) ↔ {pair.b.id} ({pair.b.term})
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

        {/* Catálogo exhaustivo de las 13 tríadas canónicas (Espec. Técnica §4.3) */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-serif text-base font-medium">
              Catálogo exhaustivo de las 13 tríadas canónicas (Especificación Técnica §4.3)
            </h3>
            <span className="font-mono text-xs text-stone-300 tabular-nums">
              13 tríadas × 2 fases × 3 posiciones = 78 nodos
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F3EFE6] font-semibold text-stone-700">
                  <th className="py-2.5 px-4">ID</th>
                  <th className="py-2.5 px-4">Fase de Avance (→) P₀ · P₁ · P₂</th>
                  <th className="py-2.5 px-4">Fase de Retroceso (←) P₂ · P₁ · P₀</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 font-mono">
                {CANONICAL_TRIADS.map((t) => (
                  <tr key={t.code} className="hover:bg-stone-50">
                    <td className="py-2 px-4 font-semibold text-[#163832]">{t.code}</td>
                    <td className="py-2 px-4 text-stone-900">
                      {t.terms[0]} → <strong className="text-[#163832]">{t.terms[1]}</strong> →{' '}
                      {t.terms[2]}
                    </td>
                    <td className="py-2 px-4 text-stone-700">
                      {t.terms[2]} ← <strong className="text-[#8C6A1C]">{t.terms[1]}</strong> ←{' '}
                      {t.terms[0]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="px-6 py-3 bg-[#FBF9F5] border-t border-stone-200 text-[11px] text-stone-600 leading-relaxed">
            <strong className="font-semibold text-stone-800">Identidad no ordinal (Dictamen §1.1):</strong>{' '}
            la identidad de cada tríada reside exclusivamente en el conjunto intrínseco de sus tres etiquetas
            constitutivas y no en su ordinal de presentación (T01–T13), previniendo la dependencia de
            contenedores ordinales exógenos.
          </p>
        </div>

        {/* Dictamen Final de Validación Ontológica (Dictamen §6) */}
        <div className="bg-white border border-stone-200 rounded-md overflow-hidden">
          <div className="bg-[#163832] text-[#FBF9F5] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-medium">
                {ONTOLOGICAL_VERIFICATION_VERDICT.title}
              </h3>
              <p className="text-xs text-stone-300 mt-0.5">
                {ONTOLOGICAL_VERIFICATION_VERDICT.subtitle}
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-wide bg-[#FBF9F5] text-[#163832] px-3 py-1.5 rounded">
              {ONTOLOGICAL_VERIFICATION_VERDICT.verdict}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-stone-200">
            {ONTOLOGICAL_VERIFICATION_VERDICT.clauses.map((clause) => (
              <div key={clause.code} className="p-5 space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-serif font-semibold text-stone-900">
                    {clause.code}. {clause.title}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold text-[#163832] bg-[#F3EFE6] border border-stone-200 px-2 py-0.5 rounded whitespace-nowrap">
                    {clause.badge}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-stone-700">{clause.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
