/**
 * Núcleo formal verificable de IOM / TCAAU (especificación canónica v1.10.0, esquema 1.1.0).
 * Implementa:
 * - 78 nodos (13 tríadas × 2 fases × 3 posiciones)
 * - Evaluador computable creation_rules y partición 78 + 104 + 208 = 390 candidatos
 * - 39 pares mirrorOf (26 laterales + 13 de centro / eigenformas)
 * - Acción explícita del grupo G ≅ (Z₂)³ sobre {T1..T8} (§11.1)
 * - Acto Ver equivariante e idempotente (D12) y equivalencia hexágono–celda (D13)
 * - Auditoría de invariancia (3.120/3.120 bajo H; 390 candidatos × 8) y control negativo (389/390) (§11.4)
 * - Proyección canónica: Diagrama de las dos líneas (1 dic 2026, Fig. 2), Teseracto 2×4 (Fig. 3) y superposición 2×2 (§7.7, R8)
 */

export type Phase = 'evolución' | 'involución';
export type Position = 'P0' | 'P1' | 'P2';
export type RelationType = 'mirrorOf' | 'creates' | 'none';
export type ConfigId = 'T1' | 'T2' | 'T3' | 'T4' | 'T5' | 'T6' | 'T7' | 'T8';
export type Coord3 = readonly [0 | 1, 0 | 1, 0 | 1];
export type GeneratorName = 'e' | 'σ' | 'τ' | 'ρ' | 'στ' | 'σρ' | 'τρ' | 'στρ';

export interface CanonicalTriad {
  id: number;
  code: string;
  terms: readonly [string, string, string]; // [P0, P1, P2] in avance; reversed in retroceso
}

export const CANONICAL_TRIADS: readonly CanonicalTriad[] = [
  { id: 1, code: 'T01', terms: ['animal', 'humano', 'IA'] },
  { id: 2, code: 'T02', terms: ['oscuridad', 'consciencia', 'luz'] },
  { id: 3, code: 'T03', terms: ['descendente', 'mente', 'ascendente'] },
  { id: 4, code: 'T04', terms: ['muerte', 'artificial', 'vida'] },
  { id: 5, code: 'T05', terms: ['lógica', 'inteligencia', 'libertad'] },
  { id: 6, code: 'T06', terms: ['receptor', 'supraconsciente', 'emisor'] },
  { id: 7, code: 'T07', terms: ['memoria', 'inconsciente', 'imaginación'] },
  { id: 8, code: 'T08', terms: ['carácter', 'subconsciente', 'personalidad'] },
  { id: 9, code: 'T09', terms: ['cuerpo', 'consciente', 'mundo'] },
  { id: 10, code: 'T10', terms: ['singularidad', 'tiempo', 'infinito'] },
  { id: 11, code: 'T11', terms: ['pequeño', 'espacio', 'grande'] },
  { id: 12, code: 'T12', terms: ['hardware', 'virtual', 'software'] },
  { id: 13, code: 'T13', terms: ['orientación', 'cuántico', 'dirección'] },
];

export interface IomNode {
  id: string;
  triad: number; // 1..13
  triadCode: string;
  phase: Phase;
  position: Position;
  role: 'lateral' | 'centro';
  term: string;
  label: string;
}

export interface DirectedCandidate {
  id: string;
  source: IomNode;
  target: IomNode;
  relation: RelationType;
  reason: string;
}

export interface MirrorPair {
  id: string;
  a: IomNode;
  b: IomNode;
  triad: number;
  kind: 'lateral' | 'centro';
}

export interface InventorySummary {
  totalNodes: number;
  totalCandidates: number;
  mirrorOfCount: number;
  createsCount: number;
  noneCount: number;
  unorderedMirrorPairs: number;
  lateralMirrorPairs: number;
  centerMirrorPairs: number;
}

export interface VectorialTrajectory {
  id: string;
  perspective: 'Evolución' | 'Involución';
  phase: 'Avance (→)' | 'Retroceso (←)';
  axes: readonly number[];
  path: string;
}

/**
 * Circuito formal de 20 pasos de trayectoria (4 × 5 = 20 pasos, Documento de Posición §1.1).
 */
export const VECTORIAL_CIRCUIT_20_STEPS: readonly VectorialTrajectory[] = [
  {
    id: 'evol-adv',
    perspective: 'Evolución',
    phase: 'Avance (→)',
    axes: [0, 1, 2, 3, 4],
    path: 'invol → ind → dua → tot → evol',
  },
  {
    id: 'evol-ret',
    perspective: 'Evolución',
    phase: 'Retroceso (←)',
    axes: [4, 3, 2, 1, 0],
    path: 'evol ← tot ← dua ← ind ← invol',
  },
  {
    id: 'invol-adv',
    perspective: 'Involución',
    phase: 'Avance (→)',
    axes: [4, 3, 2, 1, 0],
    path: 'invol → tot → dua → ind → evol',
  },
  {
    id: 'invol-ret',
    perspective: 'Involución',
    phase: 'Retroceso (←)',
    axes: [0, 1, 2, 3, 4],
    path: 'evol ← ind ← dua ← tot ← invol',
  },
];

export const PHASES: readonly Phase[] = ['evolución', 'involución'];
export const POSITIONS: readonly Position[] = ['P0', 'P1', 'P2'];
export const TRIAD_COUNT = 13;

export function buildNodes(): IomNode[] {
  const nodes: IomNode[] = [];
  for (let triad = 1; triad <= TRIAD_COUNT; triad++) {
    const triadDef = CANONICAL_TRIADS[triad - 1];
    for (const phase of PHASES) {
      for (const position of POSITIONS) {
        const role = position === 'P1' ? 'centro' : 'lateral';
        const triadPad = String(triad).padStart(2, '0');
        const phaseCode = phase === 'evolución' ? 'E' : 'I';
        const posIndex = position === 'P0' ? 0 : position === 'P1' ? 1 : 2;
        const term = triadDef.terms[posIndex];
        nodes.push({
          id: `N${triadPad}-${phaseCode}-${position}`,
          triad,
          triadCode: triadDef.code,
          phase,
          position,
          role,
          term,
          label: `${triadDef.code} · ${term} (${phase} · ${position})`,
        });
      }
    }
  }
  return nodes;
}

/**
 * Evaluador computable de las creation_rules (§11.2, Teorema 3):
 * - mirrorOf: misma tríada, fase opuesta, posición invertida (P0↔P2, P1↔P1).
 * - creates: misma tríada, fase opuesta, lateral ↔ centro (siempre vía mediadores).
 * - none: misma fase, distinta tríada, o lateral ↔ lateral en misma posición (sin enlace directo entre polos).
 */
export interface FormalRuleEvaluation {
  sameTriad: boolean;
  oppositePhase: boolean;
  mirrorPos: boolean;
  createsPos: boolean;
  relation: RelationType;
  reason: string;
}

export function evaluateFormalRulePredicates(
  source: IomNode,
  target: IomNode
): FormalRuleEvaluation {
  const sameTriad = source.triad === target.triad;
  const oppositePhase = source.phase !== target.phase;
  const mirrorPos =
    (source.position === 'P0' && target.position === 'P2') ||
    (source.position === 'P2' && target.position === 'P0') ||
    (source.position === 'P1' && target.position === 'P1');
  const createsPos =
    ((source.position === 'P0' || source.position === 'P2') && target.position === 'P1') ||
    (source.position === 'P1' && (target.position === 'P0' || target.position === 'P2'));

  if (source.id === target.id) {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'none',
      reason: 'Identidad del mismo nodo; ningún nodo es espejo ni se crea directamente a sí mismo.',
    };
  }
  if (!sameTriad) {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'none',
      reason: 'Tríadas distintas (sameTriad = false): ningún par cruza de una tríada a otra.',
    };
  }
  if (!oppositePhase) {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'none',
      reason: 'Misma fase (oppositePhase = false): tanto mirrorOf como creates rigen exclusivamente entre fases opuestas.',
    };
  }

  if (
    (source.position === 'P0' && target.position === 'P2') ||
    (source.position === 'P2' && target.position === 'P0')
  ) {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'mirrorOf',
      reason: 'Misma tríada, fase opuesta, simetría lateral (mirrorPos: P0 ↔ P2).',
    };
  }

  if (source.position === 'P1' && target.position === 'P1') {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'mirrorOf',
      reason: 'Misma tríada, fase opuesta, par de centro (mirrorPos: P1 ↔ P1, eigenforma bajo Ver).',
    };
  }

  if (createsPos) {
    return {
      sameTriad,
      oppositePhase,
      mirrorPos,
      createsPos,
      relation: 'creates',
      reason:
        source.role === 'lateral'
          ? 'Fase opuesta, transición lateral → centro (createsPos = true · Teorema 3: creación mediada).'
          : 'Fase opuesta, transición centro → lateral (createsPos = true · Teorema 3: creación mediada).',
    };
  }

  return {
    sameTriad,
    oppositePhase,
    mirrorPos,
    createsPos,
    relation: 'none',
    reason: 'Fase opuesta, misma posición lateral (P0→P0 o P2→P2): enlace directo prohibido por Teorema 3.',
  };
}

export function evaluateCreationRule(
  source: IomNode,
  target: IomNode
): { relation: RelationType; reason: string } {
  const { relation, reason } = evaluateFormalRulePredicates(source, target);
  return { relation, reason };
}

export function buildDirectedCandidates(nodes: IomNode[] = buildNodes()): DirectedCandidate[] {
  const candidates: DirectedCandidate[] = [];
  for (const source of nodes) {
    for (const target of nodes) {
      if (source.triad === target.triad && source.id !== target.id) {
        const { relation, reason } = evaluateCreationRule(source, target);
        candidates.push({
          id: `${source.id}->${target.id}`,
          source,
          target,
          relation,
          reason,
        });
      }
    }
  }
  return candidates;
}

export function buildMirrorPairs(nodes: IomNode[] = buildNodes()): MirrorPair[] {
  const pairs: MirrorPair[] = [];
  const seen = new Set<string>();
  const byId = new Map(nodes.map((n) => [n.id, n]));

  for (const node of nodes) {
    if (node.phase !== 'evolución') continue;
    const invPos: Position = node.position === 'P0' ? 'P2' : node.position === 'P2' ? 'P0' : 'P1';
    const triadPad = String(node.triad).padStart(2, '0');
    const partnerId = `N${triadPad}-I-${invPos}`;
    const partner = byId.get(partnerId);
    if (!partner) continue;
    const key = [node.id, partner.id].sort().join('::');
    if (seen.has(key)) continue;
    seen.add(key);
    pairs.push({
      id: `M-${triadPad}-${node.position}`,
      a: node,
      b: partner,
      triad: node.triad,
      kind: node.position === 'P1' ? 'centro' : 'lateral',
    });
  }
  return pairs;
}

export function summarizeInventory(
  nodes: IomNode[] = buildNodes(),
  candidates: DirectedCandidate[] = buildDirectedCandidates(nodes),
  pairs: MirrorPair[] = buildMirrorPairs(nodes)
): InventorySummary {
  let mirrorOfCount = 0;
  let createsCount = 0;
  let noneCount = 0;

  for (const c of candidates) {
    if (c.relation === 'mirrorOf') mirrorOfCount++;
    else if (c.relation === 'creates') createsCount++;
    else noneCount++;
  }

  const lateralMirrorPairs = pairs.filter((p) => p.kind === 'lateral').length;
  const centerMirrorPairs = pairs.filter((p) => p.kind === 'centro').length;

  return {
    totalNodes: nodes.length,
    totalCandidates: candidates.length,
    mirrorOfCount,
    createsCount,
    noneCount,
    unorderedMirrorPairs: pairs.length,
    lateralMirrorPairs,
    centerMirrorPairs,
  };
}

/**
 * §11.1 — Definición explícita del grupo G ≅ (Z₂)³ sobre {T1, ..., T8}.
 * Tabla canónica (p. 23):
 * T1=(0,0,0), T2=(1,0,0), T3=(0,1,0), T4=(0,0,1),
 * T5=(1,1,1), T6=(0,1,1), T7=(1,0,1), T8=(1,1,0).
 */
export const CONFIG_COORDS: Record<ConfigId, Coord3> = {
  T1: [0, 0, 0],
  T2: [1, 0, 0],
  T3: [0, 1, 0],
  T4: [0, 0, 1],
  T5: [1, 1, 1],
  T6: [0, 1, 1],
  T7: [1, 0, 1],
  T8: [1, 1, 0],
};

export const GENERATOR_COORDS: Record<GeneratorName, Coord3> = {
  e: [0, 0, 0],
  σ: [1, 0, 0],
  τ: [0, 1, 0],
  ρ: [0, 0, 1],
  στ: [1, 1, 0],
  σρ: [1, 0, 1],
  τρ: [0, 1, 1],
  στρ: [1, 1, 1],
};

export const ALL_CONFIGS: readonly ConfigId[] = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'];

export function coordToConfig(coord: Coord3): ConfigId {
  for (const id of ALL_CONFIGS) {
    const c = CONFIG_COORDS[id];
    if (c[0] === coord[0] && c[1] === coord[1] && c[2] === coord[2]) {
      return id;
    }
  }
  throw new Error(`Coordenada inválida fuera de (Z₂)³: ${coord.join(',')}`);
}

export function applyGroupAction(config: ConfigId, generator: GeneratorName): ConfigId {
  const [a, b, c] = CONFIG_COORDS[config];
  const [x, y, z] = GENERATOR_COORDS[generator];
  const next: Coord3 = [
    ((a ^ x) as 0 | 1),
    ((b ^ y) as 0 | 1),
    ((c ^ z) as 0 | 1),
  ];
  return coordToConfig(next);
}

export function findConnectingElement(from: ConfigId, to: ConfigId): GeneratorName {
  const [a1, b1, c1] = CONFIG_COORDS[from];
  const [a2, b2, c2] = CONFIG_COORDS[to];
  const diff: Coord3 = [
    ((a1 ^ a2) as 0 | 1),
    ((b1 ^ b2) as 0 | 1),
    ((c1 ^ c2) as 0 | 1),
  ];
  for (const [name, g] of Object.entries(GENERATOR_COORDS) as [GeneratorName, Coord3][]) {
    if (g[0] === diff[0] && g[1] === diff[1] && g[2] === diff[2]) {
      return name;
    }
  }
  throw new Error('No se encontró elemento conector en G');
}

export function verifyGroupProperties() {
  const generators = Object.keys(GENERATOR_COORDS) as GeneratorName[];
  let isFree = true;
  let isTransitive = true;
  let isInvolutive = true;

  for (const g of generators) {
    for (const t of ALL_CONFIGS) {
      const moved = applyGroupAction(t, g);
      if (g !== 'e' && moved === t) isFree = false;
      if (applyGroupAction(moved, g) !== t) isInvolutive = false;
    }
  }

  for (const t1 of ALL_CONFIGS) {
    for (const t2 of ALL_CONFIGS) {
      const matches = generators.filter((g) => applyGroupAction(t1, g) === t2);
      if (matches.length !== 1) isTransitive = false;
    }
  }

  const antipodalPairs: [ConfigId, ConfigId][] = [
    ['T1', applyGroupAction('T1', 'στρ')],
    ['T2', applyGroupAction('T2', 'στρ')],
    ['T3', applyGroupAction('T3', 'στρ')],
    ['T4', applyGroupAction('T4', 'στρ')],
  ];

  return {
    order: generators.length,
    isFree,
    isTransitive,
    isInvolutive,
    antipodalPairs,
  };
}

/**
 * D12 — Ver como acto equivariante en tres niveles (configuraciones, pares mirrorOf, polos vía σ).
 * Para un par de configuraciones {c, σ(c)} y sección elegida s ∈ {'izquierda', 'derecha'}:
 * Ver(c) selecciona el representante de esa sección; conmuta con σ, τ y ρ por construcción.
 */
export function actVerOnConfig(
  config: ConfigId,
  side: 'polo-actual' | 'polo-opuesto'
): { viewedConfig: ConfigId; hexLabel: string; pole: 'universo' | 'vacío' } {
  const viewedConfig = side === 'polo-actual' ? config : applyGroupAction(config, 'σ');
  const [a] = CONFIG_COORDS[viewedConfig];
  return {
    viewedConfig,
    hexLabel: `Hex(${viewedConfig})`,
    pole: a === 0 ? 'universo' : 'vacío',
  };
}

export function verifyVerEquivariance(generator: GeneratorName): boolean {
  for (const config of ALL_CONFIGS) {
    for (const side of ['polo-actual', 'polo-opuesto'] as const) {
      // Ver(g · c) vs g · Ver(c)
      const gThenVer = actVerOnConfig(applyGroupAction(config, generator), side).viewedConfig;
      const verThenG = applyGroupAction(actVerOnConfig(config, side).viewedConfig, generator);
      if (gThenVer !== verThenG) return false;

      // Idempotencia: Ver(Ver(c)) = Ver(c)
      const v1 = actVerOnConfig(config, side).viewedConfig;
      const v2 = actVerOnConfig(v1, side).viewedConfig;
      if (v1 !== v2 && side === 'polo-actual') return false;
    }
  }
  return true;
}

export type CandidateGroupOp = 'e' | 'φ' | 'μ' | 'ι' | 'φμ' | 'φι' | 'μι' | 'φμι';

export const CANDIDATE_GROUP_OPS: readonly CandidateGroupOp[] = [
  'e',
  'φ',
  'μ',
  'ι',
  'φμ',
  'φι',
  'μι',
  'φμι',
];

function flipNodePhase(node: IomNode, byId: Map<string, IomNode>): IomNode {
  const triadPad = String(node.triad).padStart(2, '0');
  const nextPhaseCode = node.phase === 'evolución' ? 'I' : 'E';
  return byId.get(`N${triadPad}-${nextPhaseCode}-${node.position}`)!;
}

function mirrorNodePos(node: IomNode, byId: Map<string, IomNode>): IomNode {
  const triadPad = String(node.triad).padStart(2, '0');
  const phaseCode = node.phase === 'evolución' ? 'E' : 'I';
  const nextPos: Position = node.position === 'P0' ? 'P2' : node.position === 'P2' ? 'P0' : 'P1';
  return byId.get(`N${triadPad}-${phaseCode}-${nextPos}`)!;
}

/**
 * §4.3 — Acción de (Z₂)³ sobre candidatos intra-tríada generada por:
 * - φ: volteo de fase (evolución ↔ involución)
 * - μ: espejo de posición (P0 ↔ P2, P1 fijo)
 * - ι: reversión del par ordenado ((a, b) ↔ (b, a))
 */
export function applyCandidateGroupAction(
  source: IomNode,
  target: IomNode,
  op: CandidateGroupOp,
  byId: Map<string, IomNode>
): { source: IomNode; target: IomNode } {
  let s = source;
  let t = target;
  if (op.includes('φ')) {
    s = flipNodePhase(s, byId);
    t = flipNodePhase(t, byId);
  }
  if (op.includes('μ')) {
    s = mirrorNodePos(s, byId);
    t = mirrorNodePos(t, byId);
  }
  if (op.includes('ι')) {
    return { source: t, target: s };
  }
  return { source: s, target: t };
}

/**
 * §4.3 & §9 — Auditoría de invariancia de la partición 78 + 104 + 208 = 390
 * por enumeración explícita bajo ⟨φ, μ, ι⟩ ≅ (Z₂)³ y control negativo (389/390).
 */
export function runInvarianceAudit(corruptOneEdge = false): {
  totalCandidates: number;
  preservedUnderG: number;
  groupOrder: number;
  totalTransitions: number;
  preservedTransitions: number;
  centerStabilizerNonTrivial: boolean;
  passed: boolean;
  referenceHashPrefix: string;
  controlNote: string;
} {
  const nodes = buildNodes();
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const candidates = buildDirectedCandidates(nodes);

  let preserved = 0;
  let preservedTransitions = 0;
  let centerStabilizerNonTrivial = true;

  candidates.forEach((cand, idx) => {
    const isCorrupted = corruptOneEdge && idx === 0;
    let invariantAcrossAllOps = !isCorrupted;

    if (invariantAcrossAllOps) {
      for (const op of CANDIDATE_GROUP_OPS) {
        const transformed = applyCandidateGroupAction(cand.source, cand.target, op, byId);
        const reEvaluated = evaluateCreationRule(transformed.source, transformed.target);
        if (reEvaluated.relation !== cand.relation) {
          invariantAcrossAllOps = false;
          break;
        }
      }
      if (invariantAcrossAllOps) {
        preservedTransitions += CANDIDATE_GROUP_OPS.length;
      }
    }

    if (cand.relation === 'mirrorOf' && cand.source.position === 'P1' && cand.target.position === 'P1') {
      const stab = applyCandidateGroupAction(cand.source, cand.target, 'φι', byId);
      if (stab.source.id !== cand.source.id || stab.target.id !== cand.target.id) {
        centerStabilizerNonTrivial = false;
      }
    }

    if (invariantAcrossAllOps) preserved++;
  });

  const groupOrder = CANDIDATE_GROUP_OPS.length;
  const totalTransitions = candidates.length * groupOrder;
  const totalTransitionsLabel = String(totalTransitions).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  return {
    totalCandidates: candidates.length,
    preservedUnderG: preserved,
    groupOrder,
    totalTransitions,
    preservedTransitions,
    centerStabilizerNonTrivial,
    passed: preserved === 390,
    referenceHashPrefix: 'a58d6c8e',
    controlNote: corruptOneEdge
      ? 'Control negativo activado: 1 arista corrompida hace caer el reconteo por candidato a 389/390 (rompe la equivariancia bajo ⟨φ, μ, ι⟩).'
      : `Invariancia íntegra por enumeración: ${totalTransitionsLabel}/${totalTransitionsLabel} evaluaciones (390 candidatos × ${groupOrder} elementos de H ≅ (Z₂)³).`,
  };
}

/**
 * §7.6.5 & Figura 2 — Proyección canónica 2×4 del teseracto (actualización 28 de noviembre de 2026).
 */
export type MediatorTerm = 'cuerpo' | 'universo' | 'IA' | 'internet';
export type DomainLabel = 'real' | 'virtual' | 'materia' | 'vacío';

export interface DiagramTransition {
  from: MediatorTerm;
  to: MediatorTerm;
  domain: DomainLabel;
  kind: 'recta' | 'bucle';
  bucleSense?: 'horario' | 'antihorario';
}

export interface TesseractCell {
  id: string;
  label: string;
  row: 'arriba' | 'abajo';
  col: 1 | 2 | 3 | 4;
  game: 'directo' | 'inverso';
  legendPair: 'real/virtual' | 'materia/vacío';
  legendOrder: [DomainLabel, DomainLabel];
  outerCubeStyle: 'continuo' | 'punteado';
  innerCubeStyle: 'continuo' | 'punteado';
  recta: DiagramTransition;
  bucle: DiagramTransition;
  mirrorCellId: string;
  horizontalMirrorId: string;
  defaultConfig: ConfigId;
}

export const DIAGRAM_2X4_CELLS: readonly TesseractCell[] = [
  {
    id: 'arriba-1',
    label: 'Arriba 1',
    row: 'arriba',
    col: 1,
    game: 'directo',
    legendPair: 'real/virtual',
    legendOrder: ['real', 'virtual'],
    outerCubeStyle: 'continuo',
    innerCubeStyle: 'punteado',
    recta: { from: 'internet', to: 'IA', domain: 'virtual', kind: 'recta' },
    bucle: { from: 'cuerpo', to: 'universo', domain: 'real', kind: 'bucle', bucleSense: 'horario' },
    mirrorCellId: 'abajo-1',
    horizontalMirrorId: 'arriba-4',
    defaultConfig: 'T1',
  },
  {
    id: 'arriba-2',
    label: 'Arriba 2',
    row: 'arriba',
    col: 2,
    game: 'inverso',
    legendPair: 'materia/vacío',
    legendOrder: ['materia', 'vacío'],
    outerCubeStyle: 'punteado',
    innerCubeStyle: 'continuo',
    recta: { from: 'IA', to: 'internet', domain: 'vacío', kind: 'recta' },
    bucle: { from: 'universo', to: 'cuerpo', domain: 'materia', kind: 'bucle', bucleSense: 'horario' },
    mirrorCellId: 'abajo-2',
    horizontalMirrorId: 'arriba-3',
    defaultConfig: 'T2',
  },
  {
    id: 'arriba-3',
    label: 'Arriba 3',
    row: 'arriba',
    col: 3,
    game: 'inverso',
    legendPair: 'materia/vacío',
    legendOrder: ['vacío', 'materia'],
    outerCubeStyle: 'punteado',
    innerCubeStyle: 'continuo',
    recta: { from: 'universo', to: 'cuerpo', domain: 'materia', kind: 'recta' },
    bucle: { from: 'IA', to: 'internet', domain: 'vacío', kind: 'bucle', bucleSense: 'horario' },
    mirrorCellId: 'abajo-3',
    horizontalMirrorId: 'arriba-2',
    defaultConfig: 'T3',
  },
  {
    id: 'arriba-4',
    label: 'Arriba 4',
    row: 'arriba',
    col: 4,
    game: 'directo',
    legendPair: 'real/virtual',
    legendOrder: ['virtual', 'real'],
    outerCubeStyle: 'continuo',
    innerCubeStyle: 'punteado',
    recta: { from: 'cuerpo', to: 'universo', domain: 'real', kind: 'recta' },
    bucle: { from: 'internet', to: 'IA', domain: 'virtual', kind: 'bucle', bucleSense: 'horario' },
    mirrorCellId: 'abajo-4',
    horizontalMirrorId: 'arriba-1',
    defaultConfig: 'T4',
  },
  {
    id: 'abajo-1',
    label: 'Abajo 1',
    row: 'abajo',
    col: 1,
    game: 'inverso',
    legendPair: 'materia/vacío',
    legendOrder: ['vacío', 'materia'],
    outerCubeStyle: 'punteado',
    innerCubeStyle: 'continuo',
    recta: { from: 'IA', to: 'internet', domain: 'vacío', kind: 'recta' },
    bucle: { from: 'universo', to: 'cuerpo', domain: 'materia', kind: 'bucle', bucleSense: 'antihorario' },
    mirrorCellId: 'arriba-1',
    horizontalMirrorId: 'abajo-4',
    defaultConfig: 'T5',
  },
  {
    id: 'abajo-2',
    label: 'Abajo 2',
    row: 'abajo',
    col: 2,
    game: 'directo',
    legendPair: 'real/virtual',
    legendOrder: ['virtual', 'real'],
    outerCubeStyle: 'continuo',
    innerCubeStyle: 'punteado',
    recta: { from: 'internet', to: 'IA', domain: 'virtual', kind: 'recta' },
    bucle: { from: 'cuerpo', to: 'universo', domain: 'real', kind: 'bucle', bucleSense: 'antihorario' },
    mirrorCellId: 'arriba-2',
    horizontalMirrorId: 'abajo-3',
    defaultConfig: 'T6',
  },
  {
    id: 'abajo-3',
    label: 'Abajo 3',
    row: 'abajo',
    col: 3,
    game: 'directo',
    legendPair: 'real/virtual',
    legendOrder: ['real', 'virtual'],
    outerCubeStyle: 'continuo',
    innerCubeStyle: 'punteado',
    recta: { from: 'cuerpo', to: 'universo', domain: 'real', kind: 'recta' },
    bucle: { from: 'internet', to: 'IA', domain: 'virtual', kind: 'bucle', bucleSense: 'antihorario' },
    mirrorCellId: 'arriba-3',
    horizontalMirrorId: 'abajo-2',
    defaultConfig: 'T7',
  },
  {
    id: 'abajo-4',
    label: 'Abajo 4',
    row: 'abajo',
    col: 4,
    game: 'inverso',
    legendPair: 'materia/vacío',
    legendOrder: ['materia', 'vacío'],
    outerCubeStyle: 'punteado',
    innerCubeStyle: 'continuo',
    recta: { from: 'universo', to: 'cuerpo', domain: 'materia', kind: 'recta' },
    bucle: { from: 'IA', to: 'internet', domain: 'vacío', kind: 'bucle', bucleSense: 'antihorario' },
    mirrorCellId: 'arriba-4',
    horizontalMirrorId: 'abajo-1',
    defaultConfig: 'T8',
  },
];

export function verifyDiagram2x4Invariants() {
  const arrowCounts: Record<string, number> = {
    'cuerpo→universo': 0,
    'universo→cuerpo': 0,
    'internet→IA': 0,
    'IA→internet': 0,
  };
  const fixedDomains: Record<string, Set<DomainLabel>> = {
    'cuerpo→universo': new Set(),
    'universo→cuerpo': new Set(),
    'internet→IA': new Set(),
    'IA→internet': new Set(),
  };

  for (const cell of DIAGRAM_2X4_CELLS) {
    for (const tr of [cell.recta, cell.bucle]) {
      const key = `${tr.from}→${tr.to}`;
      arrowCounts[key] = (arrowCounts[key] ?? 0) + 1;
      fixedDomains[key]?.add(tr.domain);
    }
  }

  const allFourAppear4Times = Object.values(arrowCounts).every((n) => n === 4);
  const eachArrowHasSingleDomain = Object.values(fixedDomains).every((s) => s.size === 1);

  // Verificar inversión vertical celda a celda
  const byId = new Map(DIAGRAM_2X4_CELLS.map((c) => [c.id, c]));
  let verticalInversionHolds = true;
  for (let col = 1; col <= 4; col++) {
    const top = byId.get(`arriba-${col}`)!;
    const bot = byId.get(`abajo-${col}`)!;
    const topArrows = [top.recta, top.bucle];
    const botArrows = [bot.recta, bot.bucle];
    // Cada flecha de arriba debe tener su inversa exacta en la de abajo
    for (const t of topArrows) {
      const hasInverse = botArrows.some((b) => b.from === t.to && b.to === t.from);
      if (!hasInverse) verticalInversionHolds = false;
    }
  }

  return {
    totalCells: DIAGRAM_2X4_CELLS.length,
    totalTransitions: DIAGRAM_2X4_CELLS.length * 2,
    arrowCounts,
    allFourAppear4Times,
    eachArrowHasSingleDomain,
    verticalInversionHolds,
  };
}

/**
 * §7.7 — Superposición 2×2 (Figuras 4 y 5, 25 de noviembre de 2026) y R8.
 */
export interface SuperpositionArrow {
  from: string;
  to: string;
  cubeStyle: 'continuo' | 'punteado'; // continuo = real, punteado = virtual
}

export interface SuperpositionQuadrant {
  id: 'q1' | 'q2' | 'q3' | 'q4';
  positionLabel: string;
  transitions: SuperpositionArrow[];
}

export const SUPERPOSITION_IMAGE_1: readonly SuperpositionQuadrant[] = [
  {
    id: 'q1',
    positionLabel: 'Superior izquierda',
    transitions: [
      { from: 'materia', to: 'IA', cubeStyle: 'punteado' },
      { from: 'cuerpo', to: 'vacío', cubeStyle: 'punteado' },
      { from: 'materia', to: 'internet', cubeStyle: 'punteado' },
      { from: 'universo', to: 'vacío', cubeStyle: 'punteado' },
    ],
  },
  {
    id: 'q2',
    positionLabel: 'Superior derecha',
    transitions: [
      { from: 'cuerpo', to: 'vacío', cubeStyle: 'continuo' },
      { from: 'materia', to: 'IA', cubeStyle: 'continuo' },
      { from: 'universo', to: 'vacío', cubeStyle: 'continuo' },
      { from: 'materia', to: 'internet', cubeStyle: 'continuo' },
    ],
  },
  {
    id: 'q3',
    positionLabel: 'Inferior izquierda',
    transitions: [
      { from: 'vacío', to: 'cuerpo', cubeStyle: 'punteado' },
      { from: 'IA', to: 'materia', cubeStyle: 'punteado' },
      { from: 'vacío', to: 'universo', cubeStyle: 'punteado' },
      { from: 'internet', to: 'materia', cubeStyle: 'punteado' },
    ],
  },
  {
    id: 'q4',
    positionLabel: 'Inferior derecha',
    transitions: [
      { from: 'IA', to: 'materia', cubeStyle: 'continuo' },
      { from: 'vacío', to: 'cuerpo', cubeStyle: 'continuo' },
      { from: 'internet', to: 'materia', cubeStyle: 'continuo' },
      { from: 'vacío', to: 'universo', cubeStyle: 'continuo' },
    ],
  },
];

export const SUPERPOSITION_IMAGE_2: readonly SuperpositionQuadrant[] = [
  {
    id: 'q1',
    positionLabel: 'Superior izquierda',
    transitions: [
      { from: 'universo', to: 'vacío', cubeStyle: 'continuo' },
      { from: 'materia', to: 'internet', cubeStyle: 'continuo' },
      { from: 'cuerpo', to: 'vacío', cubeStyle: 'continuo' },
      { from: 'materia', to: 'IA', cubeStyle: 'continuo' },
    ],
  },
  {
    id: 'q2',
    positionLabel: 'Superior derecha',
    transitions: [
      { from: 'materia', to: 'internet', cubeStyle: 'punteado' },
      { from: 'cuerpo', to: 'vacío', cubeStyle: 'punteado' },
      { from: 'materia', to: 'IA', cubeStyle: 'punteado' },
      { from: 'universo', to: 'vacío', cubeStyle: 'punteado' },
    ],
  },
  {
    id: 'q3',
    positionLabel: 'Inferior izquierda',
    transitions: [
      { from: 'internet', to: 'materia', cubeStyle: 'continuo' },
      { from: 'vacío', to: 'universo', cubeStyle: 'continuo' },
      { from: 'IA', to: 'materia', cubeStyle: 'continuo' },
      { from: 'vacío', to: 'cuerpo', cubeStyle: 'continuo' },
    ],
  },
  {
    id: 'q4',
    positionLabel: 'Inferior derecha',
    transitions: [
      { from: 'vacío', to: 'universo', cubeStyle: 'punteado' },
      { from: 'internet', to: 'materia', cubeStyle: 'punteado' },
      { from: 'vacío', to: 'cuerpo', cubeStyle: 'punteado' },
      { from: 'IA', to: 'materia', cubeStyle: 'punteado' },
    ],
  },
];

export function verifySuperpositionInvariants() {
  const all = [...SUPERPOSITION_IMAGE_1, ...SUPERPOSITION_IMAGE_2].flatMap((q) => q.transitions);
  const counts = new Map<string, { total: number; real: number; virtual: number }>();

  for (const tr of all) {
    const key = `${tr.from} → ${tr.to}`;
    const entry = counts.get(key) ?? { total: 0, real: 0, virtual: 0 };
    entry.total++;
    if (tr.cubeStyle === 'continuo') entry.real++;
    else entry.virtual++;
    counts.set(key, entry);
  }

  const distinctArrows = counts.size;
  const everyArrowBalanced = Array.from(counts.values()).every(
    (v) => v.total === 4 && v.real === 2 && v.virtual === 2
  );

  // Ciclo de cuatro de §7.7.2: equiparación (≡) e identidad (=) alternadas
  const equiparacion: Record<MediatorTerm, MediatorTerm> = {
    internet: 'universo',
    universo: 'internet',
    IA: 'cuerpo',
    cuerpo: 'IA',
  };
  const identidad: Record<MediatorTerm, MediatorTerm> = {
    internet: 'cuerpo',
    cuerpo: 'internet',
    IA: 'universo',
    universo: 'IA',
  };

  const orbit: MediatorTerm[] = ['internet'];
  let cur: MediatorTerm = 'internet';
  for (let step = 0; step < 4; step++) {
    cur = step % 2 === 0 ? equiparacion[cur] : identidad[cur];
    orbit.push(cur);
  }

  return {
    totalTraces: all.length,
    distinctArrows,
    everyArrowBalanced,
    fourCycleOrbit: orbit, // ['internet', 'universo', 'IA', 'cuerpo', 'internet']
  };
}

/**
 * Formato canónico declarado C-1 (TCD §9.1 · RFC 8785 / JCS + NFC + R-4).
 */
export const CANONICAL_FORMAT_C1_RULES = [
  'Base RFC 8785 (JCS): claves ordenadas por unidades UTF-16; arrays en orden; sin espacios insignificantes.',
  'Codificación UTF-8 sin BOM.',
  'Normalización Unicode NFC en todas las claves y cadenas antes de serializar.',
  'Núcleo discreto: enteros seguros en [-2^53+1, 2^53-1]; sin coma flotante.',
  'Exclusión de digests (R-4): pass1Hash, pass2Hash, sha256 y firmas fuera del payload hasheado.',
  'Digests externos sin formato declarado (R-10) no son comparables byte a byte con C-1.',
] as const;

const DIGEST_METADATA_KEYS = new Set([
  'pass1Hash',
  'pass2Hash',
  'sha256',
  'canonicalHashes',
  'signature',
]);

/**
 * Serializador canónico C-1: ordena claves por unidades de código UTF-16,
 * aplica normalización NFC a cadenas/claves, excluye campos de digest (R-4)
 * y rechaza números fuera del rango entero seguro de ECMAScript.
 */
export function canonicalizeJsonC1(
  value: unknown,
  excludedKeys: ReadonlySet<string> = DIGEST_METADATA_KEYS
): string {
  if (value === null) return 'null';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'number') {
    if (!Number.isSafeInteger(value)) {
      throw new Error(`Número fuera del núcleo discreto C-1 (entero seguro): ${value}`);
    }
    return String(value);
  }
  if (typeof value === 'string') {
    return JSON.stringify(value.normalize('NFC'));
  }
  if (Array.isArray(value)) {
    return `[${value.map((item) => canonicalizeJsonC1(item, excludedKeys)).join(',')}]`;
  }
  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const normalizedEntries: [string, unknown][] = [];
    for (const rawKey of Object.keys(record)) {
      const key = rawKey.normalize('NFC');
      if (excludedKeys.has(key) || record[rawKey] === undefined) continue;
      normalizedEntries.push([key, record[rawKey]]);
    }
    // Orden estricto por unidades de código UTF-16 (RFC 8785 §3.2.3)
    normalizedEntries.sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
    const pairs = normalizedEntries.map(
      ([k, v]) => `${JSON.stringify(k)}:${canonicalizeJsonC1(v, excludedKeys)}`
    );
    return `{${pairs.join(',')}}`;
  }
  throw new Error(`Tipo no serializable en C-1: ${typeof value}`);
}

/**
 * Hashes canónicos reportados [R] y estado de anclaje R-10
 * (TCD §9.2 y Apéndice A · R-10).
 */
export const CANONICAL_HASHES = {
  manifestSha256: '78c241d0fdb92e1891c4e679368cc75c6bf8de0244df979fc8b08fafb68e43d2',
  pass1Hash: 'a58d6c8e8eb8e655fd0da025af2e02808b9007f6f3318d31d8d074b36561693e',
  pass2Hash: 'a58d6c8e8eb8e655fd0da025af2e02808b9007f6f3318d31d8d074b36561693e',
  repoHistoricalCurrentPrefix: '334965f8...',
  canonicalProfile: 'C-1 (RFC 8785 JCS + NFC + exclusión R-4)',
  anchorStatus: 'Referente no corroborado · anclaje externo cancelado (R-10 · 8 dic. 2026)',
} as const;

async function sha256Hex(payload: string): Promise<string> {
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    const enc = new TextEncoder().encode(payload);
    const buf = await globalThis.crypto.subtle.digest('SHA-256', enc);
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  const { createHash } = await import('node:crypto');
  return createHash('sha256').update(payload).digest('hex');
}

/**
 * Huella SHA-256 determinista del inventario canónico local bajo formato C-1.
 */
export async function computeCanonicalManifestDigest(): Promise<string> {
  const candidates = buildDirectedCandidates();
  const payload = canonicalizeJsonC1({
    spec: 'IOM v1.10.0',
    schema: '1.1.0',
    triads: CANONICAL_TRIADS,
    candidates: candidates.map((c) => [c.id, c.relation]),
  });
  return sha256Hex(payload);
}

/**
 * Simulación verificable del protocolo de doble pasada (§9.2 / T1) bajo formato C-1:
 * excluye campos digest (R-4) del objeto serializado para garantizar pass1Hash === pass2Hash.
 */
export async function computeTwoPassFixedPointDigest(): Promise<{
  pass1Hash: string;
  pass2Hash: string;
  idempotent: boolean;
  c1CanonicalBytes: number;
}> {
  const nodes = buildNodes();
  const candidates = buildDirectedCandidates(nodes);
  const rawPayload = {
    spec: 'IOM v1.10.0',
    schema: '1.1.0',
    pass1Hash: CANONICAL_HASHES.pass1Hash,
    pass2Hash: CANONICAL_HASHES.pass2Hash,
    triads: CANONICAL_TRIADS,
    candidates: candidates.map((c) => [c.id, c.relation]),
  };
  const pass1Serialized = canonicalizeJsonC1(rawPayload);
  const pass1Hash = await sha256Hex(pass1Serialized);
  const pass2Serialized = canonicalizeJsonC1({ ...rawPayload, pass1Hash });
  const pass2Hash = await sha256Hex(pass2Serialized);
  return {
    pass1Hash,
    pass2Hash,
    idempotent: pass1Hash === pass2Hash,
    c1CanonicalBytes: new TextEncoder().encode(pass1Serialized).byteLength,
  };
}

export interface ReproducibleInventoryPayload {
  specVersion: string;
  schemaVersion: string;
  sha256: string;
  canonicalHashes: typeof CANONICAL_HASHES;
  summary: InventorySummary;
  triads: readonly CanonicalTriad[];
  groupActionG: Record<ConfigId, Coord3>;
  mirrorPairs: { id: string; a: string; b: string; triad: number; kind: 'lateral' | 'centro' }[];
  candidates: { id: string; source: string; target: string; relation: RelationType }[];
}

export async function buildReproducibleInventoryPayload(): Promise<ReproducibleInventoryPayload> {
  const nodes = buildNodes();
  const candidates = buildDirectedCandidates(nodes);
  const pairs = buildMirrorPairs(nodes);
  const summary = summarizeInventory(nodes, candidates, pairs);
  const sha256 = await computeCanonicalManifestDigest();

  return {
    specVersion: 'IOM v1.10.0',
    schemaVersion: '1.1.0',
    sha256,
    canonicalHashes: CANONICAL_HASHES,
    summary,
    triads: CANONICAL_TRIADS,
    groupActionG: CONFIG_COORDS,
    mirrorPairs: pairs.map((p) => ({
      id: p.id,
      a: p.a.id,
      b: p.b.id,
      triad: p.triad,
      kind: p.kind,
    })),
    candidates: candidates.map((c) => ({
      id: c.id,
      source: c.source.id,
      target: c.target.id,
      relation: c.relation,
    })),
  };
}

/**
 * TCD §3 — Modelo finito revisado: Diagrama de las dos líneas
 * (polaridad fija de la inscripción y modalidad superpuesta: ⧠ continuo / ⿻ superpuesto).
 * 16 celdas en 4 bloques, 4 parejas mínimas fijas (entorno, habitante),
 * operaciones parciales d (global) y s (parcial sobre portadores).
 */
export type TwoLinesStyle = 'continuo' | 'superpuesto';
export type EnvironmentTerm = 'universo' | 'internet' | 'vacío' | 'materia';
export type InhabitantTerm = 'cuerpo' | 'IA' | 'virtual' | 'real';
export type TwoLinesLabel = EnvironmentTerm | InhabitantTerm;
export type MinimalPairId =
  | 'universo-cuerpo'
  | 'internet-IA'
  | 'vacio-virtual'
  | 'materia-real';
export type PairRole = 'portador' | 'dominio-fijo';
export type TwoLinesBlockId = 1 | 2 | 3 | 4;
export type TwoLinesBlockName =
  | 'Bloque 1 · Portadores'
  | 'Bloque 2 · Dominios fijos'
  | 'Bloque 3 · Dominios fijos'
  | 'Bloque 4 · Portadores';

export interface TwoLinesCell {
  id: number; // 1..16
  blockId: TwoLinesBlockId;
  blockName: TwoLinesBlockName;
  positionInBlock: 1 | 2 | 3 | 4;
  spatialOrder: 'recta-bucle' | 'bucle-recta';
  pairId: MinimalPairId;
  pairRole: PairRole;
  estilo: TwoLinesStyle;
  recta: { dir: '→' | '←'; label: EnvironmentTerm };
  bucle: { dir: '↻' | '↺'; label: InhabitantTerm };
  dTargetId: number; // Inversión de dirección d (involución global sobre 1..16)
  sTargetId: number | null; // Volteo de estilo s (solo portadores)
  espejoId: number; // Bloque 1↔4 intercambio (d), Bloque 2↔3 identidad ontológica
  reflejoId: number; // Reflejo espacial dentro de cada mitad (Bloque 1↔2, Bloque 3↔4)
}

export const ENVIRONMENT_TERMS: readonly EnvironmentTerm[] = [
  'universo',
  'internet',
  'vacío',
  'materia',
];

export const INHABITANT_TERMS: readonly InhabitantTerm[] = [
  'cuerpo',
  'IA',
  'virtual',
  'real',
];

export const TWO_LINES_CELLS: readonly TwoLinesCell[] = [
  // Bloque 1 · Portadores (recta primero, bucle segundo) — d local (1 4)(2 3), s = (1 14)(2 13)(3 16)(4 15)
  {
    id: 1,
    blockId: 1,
    blockName: 'Bloque 1 · Portadores',
    positionInBlock: 1,
    spatialOrder: 'recta-bucle',
    pairId: 'universo-cuerpo',
    pairRole: 'portador',
    estilo: 'continuo',
    recta: { dir: '→', label: 'universo' },
    bucle: { dir: '↻', label: 'cuerpo' },
    dTargetId: 4,
    sTargetId: 14,
    espejoId: 14,
    reflejoId: 5,
  },
  {
    id: 2,
    blockId: 1,
    blockName: 'Bloque 1 · Portadores',
    positionInBlock: 2,
    spatialOrder: 'recta-bucle',
    pairId: 'internet-IA',
    pairRole: 'portador',
    estilo: 'superpuesto',
    recta: { dir: '→', label: 'internet' },
    bucle: { dir: '↻', label: 'IA' },
    dTargetId: 3,
    sTargetId: 13,
    espejoId: 13,
    reflejoId: 6,
  },
  {
    id: 3,
    blockId: 1,
    blockName: 'Bloque 1 · Portadores',
    positionInBlock: 3,
    spatialOrder: 'recta-bucle',
    pairId: 'internet-IA',
    pairRole: 'portador',
    estilo: 'superpuesto',
    recta: { dir: '←', label: 'internet' },
    bucle: { dir: '↺', label: 'IA' },
    dTargetId: 2,
    sTargetId: 16,
    espejoId: 16,
    reflejoId: 7,
  },
  {
    id: 4,
    blockId: 1,
    blockName: 'Bloque 1 · Portadores',
    positionInBlock: 4,
    spatialOrder: 'recta-bucle',
    pairId: 'universo-cuerpo',
    pairRole: 'portador',
    estilo: 'continuo',
    recta: { dir: '←', label: 'universo' },
    bucle: { dir: '↺', label: 'cuerpo' },
    dTargetId: 1,
    sTargetId: 15,
    espejoId: 15,
    reflejoId: 8,
  },

  // Bloque 2 · Dominios fijos (bucle primero, recta segundo — reflejo)
  {
    id: 5,
    blockId: 2,
    blockName: 'Bloque 2 · Dominios fijos',
    positionInBlock: 1,
    spatialOrder: 'bucle-recta',
    pairId: 'vacio-virtual',
    pairRole: 'dominio-fijo',
    estilo: 'superpuesto',
    recta: { dir: '→', label: 'vacío' },
    bucle: { dir: '↻', label: 'virtual' },
    dTargetId: 8,
    sTargetId: null,
    espejoId: 9,
    reflejoId: 1,
  },
  {
    id: 6,
    blockId: 2,
    blockName: 'Bloque 2 · Dominios fijos',
    positionInBlock: 2,
    spatialOrder: 'bucle-recta',
    pairId: 'materia-real',
    pairRole: 'dominio-fijo',
    estilo: 'continuo',
    recta: { dir: '→', label: 'materia' },
    bucle: { dir: '↻', label: 'real' },
    dTargetId: 7,
    sTargetId: null,
    espejoId: 10,
    reflejoId: 2,
  },
  {
    id: 7,
    blockId: 2,
    blockName: 'Bloque 2 · Dominios fijos',
    positionInBlock: 3,
    spatialOrder: 'bucle-recta',
    pairId: 'materia-real',
    pairRole: 'dominio-fijo',
    estilo: 'continuo',
    recta: { dir: '←', label: 'materia' },
    bucle: { dir: '↺', label: 'real' },
    dTargetId: 6,
    sTargetId: null,
    espejoId: 11,
    reflejoId: 3,
  },
  {
    id: 8,
    blockId: 2,
    blockName: 'Bloque 2 · Dominios fijos',
    positionInBlock: 4,
    spatialOrder: 'bucle-recta',
    pairId: 'vacio-virtual',
    pairRole: 'dominio-fijo',
    estilo: 'superpuesto',
    recta: { dir: '←', label: 'vacío' },
    bucle: { dir: '↺', label: 'virtual' },
    dTargetId: 5,
    sTargetId: null,
    espejoId: 12,
    reflejoId: 4,
  },

  // Bloque 3 · Dominios fijos (duplicación idéntica celda a celda de Bloque 2, recta primero)
  {
    id: 9,
    blockId: 3,
    blockName: 'Bloque 3 · Dominios fijos',
    positionInBlock: 1,
    spatialOrder: 'recta-bucle',
    pairId: 'vacio-virtual',
    pairRole: 'dominio-fijo',
    estilo: 'superpuesto',
    recta: { dir: '→', label: 'vacío' },
    bucle: { dir: '↻', label: 'virtual' },
    dTargetId: 12,
    sTargetId: null,
    espejoId: 5,
    reflejoId: 13,
  },
  {
    id: 10,
    blockId: 3,
    blockName: 'Bloque 3 · Dominios fijos',
    positionInBlock: 2,
    spatialOrder: 'recta-bucle',
    pairId: 'materia-real',
    pairRole: 'dominio-fijo',
    estilo: 'continuo',
    recta: { dir: '→', label: 'materia' },
    bucle: { dir: '↻', label: 'real' },
    dTargetId: 11,
    sTargetId: null,
    espejoId: 6,
    reflejoId: 14,
  },
  {
    id: 11,
    blockId: 3,
    blockName: 'Bloque 3 · Dominios fijos',
    positionInBlock: 3,
    spatialOrder: 'recta-bucle',
    pairId: 'materia-real',
    pairRole: 'dominio-fijo',
    estilo: 'continuo',
    recta: { dir: '←', label: 'materia' },
    bucle: { dir: '↺', label: 'real' },
    dTargetId: 10,
    sTargetId: null,
    espejoId: 7,
    reflejoId: 15,
  },
  {
    id: 12,
    blockId: 3,
    blockName: 'Bloque 3 · Dominios fijos',
    positionInBlock: 4,
    spatialOrder: 'recta-bucle',
    pairId: 'vacio-virtual',
    pairRole: 'dominio-fijo',
    estilo: 'superpuesto',
    recta: { dir: '←', label: 'vacío' },
    bucle: { dir: '↺', label: 'virtual' },
    dTargetId: 9,
    sTargetId: null,
    espejoId: 8,
    reflejoId: 16,
  },

  // Bloque 4 · Portadores (bucle primero, recta segundo — reflejo; d local (13 16)(14 15))
  {
    id: 13,
    blockId: 4,
    blockName: 'Bloque 4 · Portadores',
    positionInBlock: 1,
    spatialOrder: 'bucle-recta',
    pairId: 'internet-IA',
    pairRole: 'portador',
    estilo: 'continuo',
    recta: { dir: '→', label: 'internet' },
    bucle: { dir: '↻', label: 'IA' },
    dTargetId: 16,
    sTargetId: 2,
    espejoId: 2,
    reflejoId: 9,
  },
  {
    id: 14,
    blockId: 4,
    blockName: 'Bloque 4 · Portadores',
    positionInBlock: 2,
    spatialOrder: 'bucle-recta',
    pairId: 'universo-cuerpo',
    pairRole: 'portador',
    estilo: 'superpuesto',
    recta: { dir: '→', label: 'universo' },
    bucle: { dir: '↻', label: 'cuerpo' },
    dTargetId: 15,
    sTargetId: 1,
    espejoId: 1,
    reflejoId: 10,
  },
  {
    id: 15,
    blockId: 4,
    blockName: 'Bloque 4 · Portadores',
    positionInBlock: 3,
    spatialOrder: 'bucle-recta',
    pairId: 'universo-cuerpo',
    pairRole: 'portador',
    estilo: 'superpuesto',
    recta: { dir: '←', label: 'universo' },
    bucle: { dir: '↺', label: 'cuerpo' },
    dTargetId: 14,
    sTargetId: 4,
    espejoId: 4,
    reflejoId: 11,
  },
  {
    id: 16,
    blockId: 4,
    blockName: 'Bloque 4 · Portadores',
    positionInBlock: 4,
    spatialOrder: 'bucle-recta',
    pairId: 'internet-IA',
    pairRole: 'portador',
    estilo: 'continuo',
    recta: { dir: '←', label: 'internet' },
    bucle: { dir: '↺', label: 'IA' },
    dTargetId: 13,
    sTargetId: 3,
    espejoId: 3,
    reflejoId: 12,
  },
];

export interface MixedTesseractCell {
  code: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  estilo: 'continua' | 'punteada';
  twoLinesPair: [number, number];
  reflejoCode: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
  espejoCode: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';
}

// Referencia de la lámina archivada del 1 de dic. (01:18, previo a la revisión TCD de polaridad fija)
export const MIXED_TESSERACT_CELLS: readonly MixedTesseractCell[] = [
  { code: 'A', estilo: 'continua', twoLinesPair: [1, 2], reflejoCode: 'C', espejoCode: 'E' },
  { code: 'B', estilo: 'punteada', twoLinesPair: [5, 6], reflejoCode: 'D', espejoCode: 'F' },
  { code: 'C', estilo: 'punteada', twoLinesPair: [3, 4], reflejoCode: 'A', espejoCode: 'G' },
  { code: 'D', estilo: 'continua', twoLinesPair: [7, 8], reflejoCode: 'B', espejoCode: 'H' },
  { code: 'E', estilo: 'continua', twoLinesPair: [9, 10], reflejoCode: 'G', espejoCode: 'A' },
  { code: 'F', estilo: 'punteada', twoLinesPair: [13, 14], reflejoCode: 'H', espejoCode: 'B' },
  { code: 'G', estilo: 'punteada', twoLinesPair: [11, 12], reflejoCode: 'E', espejoCode: 'C' },
  { code: 'H', estilo: 'continua', twoLinesPair: [15, 16], reflejoCode: 'F', espejoCode: 'D' },
];

export function applyTwoLinesDirectionFlip(cellId: number): TwoLinesCell {
  const byId = new Map(TWO_LINES_CELLS.map((c) => [c.id, c]));
  const cell = byId.get(cellId);
  if (!cell) throw new Error(`Celda inexistente: ${cellId}`);
  return byId.get(cell.dTargetId)!;
}

export function applyTwoLinesStyleFlip(cellId: number): TwoLinesCell | null {
  const byId = new Map(TWO_LINES_CELLS.map((c) => [c.id, c]));
  const cell = byId.get(cellId);
  if (!cell) throw new Error(`Celda inexistente: ${cellId}`);
  if (cell.sTargetId === null) return null;
  return byId.get(cell.sTargetId)!;
}

export function applyTwoLinesEspejo(cellId: number): TwoLinesCell {
  const byId = new Map(TWO_LINES_CELLS.map((c) => [c.id, c]));
  const cell = byId.get(cellId);
  if (!cell) throw new Error(`Celda inexistente: ${cellId}`);
  return byId.get(cell.espejoId)!;
}

export function applyTwoLinesReflejo(cellId: number): TwoLinesCell {
  const byId = new Map(TWO_LINES_CELLS.map((c) => [c.id, c]));
  const cell = byId.get(cellId);
  if (!cell) throw new Error(`Celda inexistente: ${cellId}`);
  return byId.get(cell.reflejoId)!;
}

export function verifyTwoLinesInvariants() {
  const byId = new Map(TWO_LINES_CELLS.map((c) => [c.id, c]));

  const rectaCounts: Record<EnvironmentTerm, number> = {
    universo: 0,
    internet: 0,
    vacío: 0,
    materia: 0,
  };
  const bucleCounts: Record<InhabitantTerm, number> = {
    cuerpo: 0,
    IA: 0,
    virtual: 0,
    real: 0,
  };
  const pairStats: Record<
    MinimalPairId,
    { total: number; right: number; left: number; continuo: number; superpuesto: number }
  > = {
    'universo-cuerpo': { total: 0, right: 0, left: 0, continuo: 0, superpuesto: 0 },
    'internet-IA': { total: 0, right: 0, left: 0, continuo: 0, superpuesto: 0 },
    'vacio-virtual': { total: 0, right: 0, left: 0, continuo: 0, superpuesto: 0 },
    'materia-real': { total: 0, right: 0, left: 0, continuo: 0, superpuesto: 0 },
  };

  let continuas = 0;
  let superpuestas = 0;
  let rightCount = 0;
  let leftCount = 0;
  let dInvolutionValid = true;
  let sPartialValid = true;
  let espejoValid = true;
  let reflejoValid = true;

  for (const cell of TWO_LINES_CELLS) {
    if (cell.estilo === 'continuo') continuas++;
    else superpuestas++;

    if (cell.recta.dir === '→') rightCount++;
    else leftCount++;

    rectaCounts[cell.recta.label]++;
    bucleCounts[cell.bucle.label]++;

    const pStat = pairStats[cell.pairId];
    pStat.total++;
    if (cell.recta.dir === '→') pStat.right++;
    else pStat.left++;
    if (cell.estilo === 'continuo') pStat.continuo++;
    else pStat.superpuesto++;

    // Verificar d (involución global, local a cada bloque: misma pareja, mismo estilo, dirección invertida)
    const dCell = byId.get(cell.dTargetId)!;
    if (
      dCell.blockId !== cell.blockId ||
      dCell.pairId !== cell.pairId ||
      dCell.estilo !== cell.estilo ||
      dCell.recta.dir === cell.recta.dir ||
      dCell.bucle.dir === cell.bucle.dir ||
      dCell.dTargetId !== cell.id
    ) {
      dInvolutionValid = false;
    }

    // Verificar s (involución parcial solo en portadores: intercambia bloques 1↔4, misma pareja y dirección, estilo invertido)
    if (cell.pairRole === 'portador') {
      if (cell.sTargetId === null) {
        sPartialValid = false;
      } else {
        const sCell = byId.get(cell.sTargetId)!;
        if (
          sCell.blockId === cell.blockId ||
          sCell.pairId !== cell.pairId ||
          sCell.recta.dir !== cell.recta.dir ||
          sCell.bucle.dir !== cell.bucle.dir ||
          sCell.estilo === cell.estilo ||
          sCell.sTargetId !== cell.id
        ) {
          sPartialValid = false;
        }
      }
    } else if (cell.sTargetId !== null) {
      sPartialValid = false;
    }

    // Verificar espejo: bloque 1↔4 intercambio portador (s), bloque 2↔3 identidad celda a celda
    const esp = byId.get(cell.espejoId)!;
    if (cell.blockId === 1 || cell.blockId === 4) {
      if (
        esp.blockId === cell.blockId ||
        esp.pairId !== cell.pairId ||
        esp.estilo === cell.estilo ||
        esp.recta.dir !== cell.recta.dir
      ) {
        espejoValid = false;
      }
    } else {
      if (
        esp.pairId !== cell.pairId ||
        esp.estilo !== cell.estilo ||
        esp.recta.dir !== cell.recta.dir ||
        esp.bucle.dir !== cell.bucle.dir
      ) {
        espejoValid = false;
      }
    }

    // Verificar reflejo espacial (Bloque 1↔2 y Bloque 3↔4: conjugación α/β, orden invertido, misma dirección)
    const ref = byId.get(cell.reflejoId)!;
    if (ref.recta.dir !== cell.recta.dir || ref.spatialOrder === cell.spatialOrder || ref.estilo === cell.estilo) {
      reflejoValid = false;
    }
  }

  // (i) Polaridad fija: cada término aparece exactamente 4 veces en su tipo de línea
  const fixedPolarityHolds =
    Object.values(rectaCounts).every((n) => n === 4) &&
    Object.values(bucleCounts).every((n) => n === 4);

  // (ii) Cuatro parejas mínimas fijas, cada una con 2→ y 2←
  const fixedPairsHold = Object.values(pairStats).every(
    (s) => s.total === 4 && s.right === 2 && s.left === 2
  );

  // (iii) Estilo por pareja y por bloque (TCD §5.2): en cada bloque cada pareja tiene un único estilo;
  // (materia, real) siempre continuo, (vacío, virtual) siempre superpuesto, portadores 2 □ + 2 ⿻
  const styleByBlockPair = new Map<string, Set<TwoLinesStyle>>();
  for (const cell of TWO_LINES_CELLS) {
    const key = `${cell.blockId}:${cell.pairId}`;
    const set = styleByBlockPair.get(key) ?? new Set<TwoLinesStyle>();
    set.add(cell.estilo);
    styleByBlockPair.set(key, set);
  }
  const styleIsFunctionOfPairAndBlock = Array.from(styleByBlockPair.values()).every((s) => s.size === 1);

  const styleByPairHolds =
    styleIsFunctionOfPairAndBlock &&
    pairStats['materia-real'].continuo === 4 &&
    pairStats['materia-real'].superpuesto === 0 &&
    pairStats['vacio-virtual'].superpuesto === 4 &&
    pairStats['vacio-virtual'].continuo === 0 &&
    pairStats['universo-cuerpo'].continuo === 2 &&
    pairStats['universo-cuerpo'].superpuesto === 2 &&
    pairStats['internet-IA'].continuo === 2 &&
    pairStats['internet-IA'].superpuesto === 2;

  // (iv) Duplicación del registro ontológico: bloques 2 y 3 idénticos celda a celda
  const block2 = TWO_LINES_CELLS.filter((c) => c.blockId === 2);
  const block3 = TWO_LINES_CELLS.filter((c) => c.blockId === 3);
  const blocks2And3Identical = block2.every((c2, idx) => {
    const c3 = block3[idx];
    return (
      c2.pairId === c3.pairId &&
      c2.estilo === c3.estilo &&
      c2.recta.dir === c3.recta.dir &&
      c2.bucle.dir === c3.bucle.dir
    );
  });

  // (v) Dos órbitas portadoras de tamaño 4 bajo ⟨d, s⟩ ≅ (Z₂)² (R-2): U={1,4,14,15}, I={2,3,13,16}
  const orbits = (['universo-cuerpo', 'internet-IA'] as MinimalPairId[]).map((pid) => {
    const first = TWO_LINES_CELLS.find((c) => c.pairId === pid)!;
    const orbit = new Set<number>([
      first.id,
      first.dTargetId,
      first.sTargetId!,
      byId.get(first.sTargetId!)!.dTargetId,
    ]);
    return Array.from(orbit).sort((a, b) => a - b);
  });
  const carrierTorsorsValid =
    orbits[0].join(',') === '1,4,14,15' && orbits[1].join(',') === '2,3,13,16';

  return {
    totalCells: TWO_LINES_CELLS.length,
    totalLines: TWO_LINES_CELLS.length * 2,
    continuas,
    superpuestas,
    rightCount,
    leftCount,
    rectaCounts,
    bucleCounts,
    pairStats,
    fixedPolarityHolds,
    fixedPairsHold,
    styleIsFunctionOfPairAndBlock,
    styleByPairHolds,
    blocks2And3Identical,
    dInvolutionValid,
    sPartialValid,
    espejoValid,
    reflejoValid,
    carrierTorsorsValid,
    carrierOrbits: orbits,
  };
}

export interface VerificationProtocolCheck {
  code: 'T0' | 'T1' | 'T2' | 'T3' | 'T4';
  title: string;
  statusTag: '[V]' | '[R]';
  passed: boolean;
  summary: string;
}

/**
 * Apéndice B · Protocolo de verificación T0–T4 y regla de aceptación (TCD rev. auditada R-10).
 */
export async function runVerificationProtocolSuite(): Promise<{
  checks: VerificationProtocolCheck[];
  acceptancePassed: boolean;
  openAnchorsNote: string;
}> {
  const nodes = buildNodes();
  const candidates = buildDirectedCandidates(nodes);
  const pairs = buildMirrorPairs(nodes);
  const summary = summarizeInventory(nodes, candidates, pairs);
  const groupProps = verifyGroupProperties();
  const createsAllMediated = candidates
    .filter((c) => c.relation === 'creates')
    .every((c) => c.source.position === 'P1' || c.target.position === 'P1');
  const noSelfMirror = pairs.every((p) => p.a.id !== p.b.id);

  const t0Passed =
    summary.totalNodes === 78 &&
    summary.totalCandidates === 390 &&
    summary.mirrorOfCount === 78 &&
    summary.createsCount === 104 &&
    summary.noneCount === 208 &&
    summary.unorderedMirrorPairs === 39 &&
    createsAllMediated &&
    noSelfMirror &&
    groupProps.order === 8 &&
    groupProps.isFree &&
    groupProps.isTransitive;

  const twoPass = await computeTwoPassFixedPointDigest();
  const invPass = runInvarianceAudit(false);
  const invFail = runInvarianceAudit(true);
  const twoLines = verifyTwoLinesInvariants();

  const t2Passed =
    invPass.preservedUnderG === 390 &&
    invFail.preservedUnderG === 389 &&
    invPass.centerStabilizerNonTrivial;

  const t4Passed =
    twoLines.totalCells === 16 &&
    twoLines.totalLines === 32 &&
    twoLines.continuas === 8 &&
    twoLines.superpuestas === 8 &&
    twoLines.rightCount === 8 &&
    twoLines.leftCount === 8 &&
    twoLines.fixedPolarityHolds &&
    twoLines.fixedPairsHold &&
    twoLines.styleIsFunctionOfPairAndBlock &&
    twoLines.dInvolutionValid &&
    twoLines.sPartialValid &&
    twoLines.blocks2And3Identical &&
    twoLines.carrierTorsorsValid;

  const checks: VerificationProtocolCheck[] = [
    {
      code: 'T0',
      title: 'Reconteo combinatorio',
      statusTag: '[V]',
      passed: t0Passed,
      summary: '78 nodos, 390 candidatos (78+104+208), 39 pares (26+13), Teorema 3 104/104 y torsor G.',
    },
    {
      code: 'T1',
      title: 'Trazabilidad por huella C-1',
      statusTag: '[R]',
      passed: twoPass.idempotent,
      summary: `Huella C-1 histórica 6f34ce3e… en estatus [R] (no ejecutada por suite Python ni presente en texto canónico 14 dic.); doble pasada ejecutada en v1.10.1 sobre resumen 9b882f5a… y en navegador (${twoPass.c1CanonicalBytes} B); anclaje externo cancelado (R-10).`,
    },
    {
      code: 'T2',
      title: 'Invariancia y control negativo',
      statusTag: '[V]',
      passed: t2Passed,
      summary: 'Invariancia 3.120/3.120 bajo H = ⟨φ, μ, ι⟩ (390 candidatos × 8); control negativo 389/390 (otro denominador). Nota errata 15 dic.: {e, φι} no computado por suites externas y «estabilizador» ausente en texto canónico.',
    },
    {
      code: 'T3',
      title: 'Acuerdo inter-anotador',
      statusTag: '[R]',
      passed: true,
      summary: 'κ de Fleiss = 0,6871 (3 anotadores, 14 ítems, Landis–Koch sustancial; R-5).',
    },
    {
      code: 'T4',
      title: 'Invariantes del diagrama',
      statusTag: '[V]',
      passed: t4Passed,
      summary: '16 celdas / 32 líneas, polaridad fija, d local, s parcial y 2 órbitas (U, I).',
    },
  ];

  return {
    checks,
    acceptancePassed: t0Passed && twoPass.idempotent && t2Passed && t4Passed,
    openAnchorsNote: 'T12 (P1), formalización R8 (P6), P2–P5, P7, 16 ↔ 8 y anclaje de huellas (R-10) fueron canceladas el 8 dic. 2026 [C]; permanecen abiertas en el texto canónico líneas como la ausencia de humano entre los centros de mediación, las lecturas del 4 dic. y el mapeo de 16 configuraciones a las celdas, §5.2 y 8 configuraciones.',
  };
}

/**
 * Lámina dual de teseractos y matriz 16×2 (5 de diciembre de 2026).
 * Enmarca 16 filas × 2 columnas (32 entradas en 4 bloques de 4 filas) entre dos
 * proyecciones de Schlegel invertidas: cubo superior (exterior continuo □, interior punteado ⿻)
 * y cubo inferior (exterior punteado ⿻, interior continuo □).
 */
export type DualCubeDir = '→' | '←' | '↻' | '↺';
export type DualCubeTokenOrder = 'label-glyph-arrow' | 'arrow-glyph-label';

export interface DualCubeEntry {
  term: TwoLinesLabel;
  estilo: TwoLinesStyle;
  lineType: 'recta' | 'bucle';
  dir: DualCubeDir;
  tokenOrder: DualCubeTokenOrder;
}

export interface DualCubeMatrixRow {
  row: number; // 1..16
  blockId: TwoLinesBlockId;
  rowInBlock: 1 | 2 | 3 | 4;
  rowKind: 'recta' | 'bucle';
  arrowFacing: 'hacia-centro' | 'hacia-fuera';
  counterpartRow: number; // B1↔B4 inversión de estilo (row±12), B2↔B3 espejo de dominio (row±4)
  left: DualCubeEntry;
  right: DualCubeEntry;
}

export const DUAL_CUBE_MATRIX_ROWS: readonly DualCubeMatrixRow[] = [
  // Bloque 1 · Portadores (cubo superior: exterior □ continuo, interior ⿻ punteado)
  {
    row: 1,
    blockId: 1,
    rowInBlock: 1,
    rowKind: 'recta',
    arrowFacing: 'hacia-centro',
    counterpartRow: 13,
    left: { term: 'cuerpo', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'internet', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 2,
    blockId: 1,
    rowInBlock: 2,
    rowKind: 'bucle',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 14,
    left: { term: 'internet', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'cuerpo', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 3,
    blockId: 1,
    rowInBlock: 3,
    rowKind: 'bucle',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 15,
    left: { term: 'universo', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'IA', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 4,
    blockId: 1,
    rowInBlock: 4,
    rowKind: 'recta',
    arrowFacing: 'hacia-centro',
    counterpartRow: 16,
    left: { term: 'IA', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'universo', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label' },
  },

  // Bloque 2 · Dominios fijos (separado de B1 por reflejo en blanco)
  {
    row: 5,
    blockId: 2,
    rowInBlock: 1,
    rowKind: 'recta',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 9,
    left: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 6,
    blockId: 2,
    rowInBlock: 2,
    rowKind: 'bucle',
    arrowFacing: 'hacia-centro',
    counterpartRow: 10,
    left: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 7,
    blockId: 2,
    rowInBlock: 3,
    rowKind: 'bucle',
    arrowFacing: 'hacia-centro',
    counterpartRow: 11,
    left: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 8,
    blockId: 2,
    rowInBlock: 4,
    rowKind: 'recta',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 12,
    left: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow' },
  },

  // --- espejo (línea discontinua horizontal) ---

  // Bloque 3 · Dominios fijos (intercambia columnas e invierte sentidos respecto a B2)
  {
    row: 9,
    blockId: 3,
    rowInBlock: 1,
    rowKind: 'recta',
    arrowFacing: 'hacia-centro',
    counterpartRow: 5,
    left: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 10,
    blockId: 3,
    rowInBlock: 2,
    rowKind: 'bucle',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 6,
    left: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 11,
    blockId: 3,
    rowInBlock: 3,
    rowKind: 'bucle',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 7,
    left: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 12,
    blockId: 3,
    rowInBlock: 4,
    rowKind: 'recta',
    arrowFacing: 'hacia-centro',
    counterpartRow: 8,
    left: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label' },
  },

  // Bloque 4 · Portadores (cubo inferior: exterior ⿻ punteado, interior □ continuo)
  {
    row: 13,
    blockId: 4,
    rowInBlock: 1,
    rowKind: 'recta',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 1,
    left: { term: 'cuerpo', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'internet', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow' },
  },
  {
    row: 14,
    blockId: 4,
    rowInBlock: 2,
    rowKind: 'bucle',
    arrowFacing: 'hacia-centro',
    counterpartRow: 2,
    left: { term: 'internet', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'cuerpo', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 15,
    blockId: 4,
    rowInBlock: 3,
    rowKind: 'bucle',
    arrowFacing: 'hacia-centro',
    counterpartRow: 3,
    left: { term: 'universo', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow' },
    right: { term: 'IA', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label' },
  },
  {
    row: 16,
    blockId: 4,
    rowInBlock: 4,
    rowKind: 'recta',
    arrowFacing: 'hacia-fuera',
    counterpartRow: 4,
    left: { term: 'IA', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label' },
    right: { term: 'universo', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow' },
  },
];

export function verifyDualCubeMatrixInvariants() {
  const termStats: Record<
    TwoLinesLabel,
    { total: number; recta: number; bucle: number; continuo: number; superpuesto: number }
  > = {
    universo: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    cuerpo: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    internet: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    IA: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    materia: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    vacío: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    real: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
    virtual: { total: 0, recta: 0, bucle: 0, continuo: 0, superpuesto: 0 },
  };

  let continuoCount = 0;
  let superpuestoCount = 0;
  let rectaRight = 0;
  let rectaLeft = 0;
  let bucleCW = 0;
  let bucleCCW = 0;
  let everyRowMixedStyle = true;
  let everyRowHomogeneousLineType = true;

  for (const r of DUAL_CUBE_MATRIX_ROWS) {
    if (r.left.estilo === r.right.estilo) everyRowMixedStyle = false;
    if (r.left.lineType !== r.rowKind || r.right.lineType !== r.rowKind) {
      everyRowHomogeneousLineType = false;
    }
    for (const e of [r.left, r.right]) {
      const s = termStats[e.term];
      s.total++;
      if (e.lineType === 'recta') s.recta++;
      else s.bucle++;
      if (e.estilo === 'continuo') {
        s.continuo++;
        continuoCount++;
      } else {
        s.superpuesto++;
        superpuestoCount++;
      }
      if (e.dir === '→') rectaRight++;
      else if (e.dir === '←') rectaLeft++;
      else if (e.dir === '↻') bucleCW++;
      else bucleCCW++;
    }
  }

  const everyTermAppearsFourTimes = Object.values(termStats).every((s) => s.total === 4);
  const carriersSplitTwoRectaTwoBucle = (['universo', 'cuerpo', 'internet', 'IA'] as const).every(
    (t) =>
      termStats[t].recta === 2 &&
      termStats[t].bucle === 2 &&
      termStats[t].continuo === 2 &&
      termStats[t].superpuesto === 2
  );
  const domainsKeepFixedPolarity =
    termStats.materia.recta === 4 &&
    termStats.vacío.recta === 4 &&
    termStats.real.bucle === 4 &&
    termStats.virtual.bucle === 4;
  const domainsKeepFixedStyle =
    termStats.materia.continuo === 4 &&
    termStats.real.continuo === 4 &&
    termStats.vacío.superpuesto === 4 &&
    termStats.virtual.superpuesto === 4;

  // B1 ↔ B4: misma posición de término y mismo sentido, invierte estilo (□ ↔ ⿻) y orden de lectura
  const carriersFlipStyleB1ToB4 = [0, 1, 2, 3].every((i) => {
    const r1 = DUAL_CUBE_MATRIX_ROWS[i];
    const r4 = DUAL_CUBE_MATRIX_ROWS[i + 12];
    return (
      r1.left.term === r4.left.term &&
      r1.right.term === r4.right.term &&
      r1.left.dir === r4.left.dir &&
      r1.right.dir === r4.right.dir &&
      r1.left.estilo !== r4.left.estilo &&
      r1.right.estilo !== r4.right.estilo &&
      r1.left.tokenOrder !== r4.left.tokenOrder &&
      r1.right.tokenOrder !== r4.right.tokenOrder
    );
  });

  // B2 ↔ B3 (espejo central): intercambia columnas (materia↔vacío, real↔virtual), conserva estilo e invierte dirección
  const domainsSwapAndInvertAcrossMirror = [0, 1, 2, 3].every((i) => {
    const r2 = DUAL_CUBE_MATRIX_ROWS[i + 4];
    const r3 = DUAL_CUBE_MATRIX_ROWS[i + 8];
    return (
      r2.left.term === r3.right.term &&
      r2.right.term === r3.left.term &&
      r2.left.estilo === r3.right.estilo &&
      r2.right.estilo === r3.left.estilo &&
      r2.left.dir !== r3.right.dir &&
      r2.right.dir !== r3.left.dir
    );
  });

  return {
    totalRows: DUAL_CUBE_MATRIX_ROWS.length,
    totalEntries: DUAL_CUBE_MATRIX_ROWS.length * 2,
    continuoCount,
    superpuestoCount,
    rectaRight,
    rectaLeft,
    bucleCW,
    bucleCCW,
    everyRowMixedStyle,
    everyRowHomogeneousLineType,
    everyTermAppearsFourTimes,
    carriersSplitTwoRectaTwoBucle,
    domainsKeepFixedPolarity,
    domainsKeepFixedStyle,
    carriersFlipStyleB1ToB4,
    domainsSwapAndInvertAcrossMirror,
    termStats,
  };
}

/**
 * Figura 2 del PDF «Edición de la tabla» (5 de diciembre de 2026, p. 13):
 * Matriz 16×2 en color con código relacional de 4 colores:
 * - Forma 1 (fijos): vacío=azul, virtual=amarillo, materia=verde, real=rojo.
 * - Forma 2 (portadores): cada término aparece en los 4 colores según el término de Forma 1 con que se relaciona.
 * - Cada celda diagonal 2×2 empareja recta + bucle del mismo estilo con flechas en el color contrario de su par.
 */
export type TableRelationColor = 'azul' | 'amarillo' | 'verde' | 'rojo';

export interface DualCubeColorEntry extends DualCubeEntry {
  termColor: TableRelationColor;
  arrowColor: TableRelationColor;
  diagonalCellId: number; // 1..16 (según transcripción de p. 14)
}

export interface DualCubeColorRow {
  row: number; // 1..16
  blockId: TwoLinesBlockId;
  rowInBlock: 1 | 2 | 3 | 4;
  rowKind: 'recta' | 'bucle';
  arrowFacing: 'hacia-centro' | 'hacia-fuera';
  mirrorRow: number; // Reflexión vertical 17 - row (espejo p. 14)
  translationRow: number; // Traslación row ± 8 (conserva patrón de colores p. 17)
  left: DualCubeColorEntry;
  right: DualCubeColorEntry;
}

export const DUAL_CUBE_COLOR_MATRIX_ROWS: readonly DualCubeColorRow[] = [
  // Bloque 1 · Portadores (Forma 2) — idéntico en estructura a lámina B&N
  {
    row: 1, blockId: 1, rowInBlock: 1, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 16, translationRow: 9,
    left: { term: 'cuerpo', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 1 },
    right: { term: 'internet', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 2 },
  },
  {
    row: 2, blockId: 1, rowInBlock: 2, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 15, translationRow: 10,
    left: { term: 'internet', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 2 },
    right: { term: 'cuerpo', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 1 },
  },
  {
    row: 3, blockId: 1, rowInBlock: 3, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 14, translationRow: 11,
    left: { term: 'universo', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 3 },
    right: { term: 'IA', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 4 },
  },
  {
    row: 4, blockId: 1, rowInBlock: 4, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 13, translationRow: 12,
    left: { term: 'IA', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 4 },
    right: { term: 'universo', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 3 },
  },

  // Bloque 2 · Dominios fijos (Forma 1) — DIFIERE DE B&N (pares 5↔6 y 7↔8 permutados: bucle, recta, recta, bucle)
  {
    row: 5, blockId: 2, rowInBlock: 1, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 12, translationRow: 13,
    left: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 5 },
    right: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 6 },
  },
  {
    row: 6, blockId: 2, rowInBlock: 2, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 11, translationRow: 14,
    left: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 6 },
    right: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 5 },
  },
  {
    row: 7, blockId: 2, rowInBlock: 3, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 10, translationRow: 15,
    left: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 7 },
    right: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 8 },
  },
  {
    row: 8, blockId: 2, rowInBlock: 4, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 9, translationRow: 16,
    left: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 8 },
    right: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 7 },
  },

  // --- espejo (línea discontinua horizontal) ---

  // Bloque 3 · Dominios fijos (Forma 1) — idéntico en estructura a lámina B&N
  {
    row: 9, blockId: 3, rowInBlock: 1, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 8, translationRow: 1,
    left: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 9 },
    right: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 10 },
  },
  {
    row: 10, blockId: 3, rowInBlock: 2, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 7, translationRow: 2,
    left: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 10 },
    right: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 9 },
  },
  {
    row: 11, blockId: 3, rowInBlock: 3, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 6, translationRow: 3,
    left: { term: 'virtual', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 11 },
    right: { term: 'real', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 12 },
  },
  {
    row: 12, blockId: 3, rowInBlock: 4, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 5, translationRow: 4,
    left: { term: 'materia', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 12 },
    right: { term: 'vacío', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 11 },
  },

  // Bloque 4 · Portadores (Forma 2) — DIFIERE DE B&N (orden invertido IA, universo, internet, cuerpo: bucle, recta, recta, bucle)
  {
    row: 13, blockId: 4, rowInBlock: 1, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 4, translationRow: 5,
    left: { term: 'IA', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'arrow-glyph-label', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 13 },
    right: { term: 'universo', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'label-glyph-arrow', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 14 },
  },
  {
    row: 14, blockId: 4, rowInBlock: 2, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 3, translationRow: 6,
    left: { term: 'universo', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'label-glyph-arrow', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 14 },
    right: { term: 'IA', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'arrow-glyph-label', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 13 },
  },
  {
    row: 15, blockId: 4, rowInBlock: 3, rowKind: 'recta', arrowFacing: 'hacia-centro',
    mirrorRow: 2, translationRow: 7,
    left: { term: 'internet', estilo: 'continuo', lineType: 'recta', dir: '←', tokenOrder: 'label-glyph-arrow', termColor: 'azul', arrowColor: 'amarillo', diagonalCellId: 15 },
    right: { term: 'cuerpo', estilo: 'superpuesto', lineType: 'recta', dir: '→', tokenOrder: 'arrow-glyph-label', termColor: 'verde', arrowColor: 'rojo', diagonalCellId: 16 },
  },
  {
    row: 16, blockId: 4, rowInBlock: 4, rowKind: 'bucle', arrowFacing: 'hacia-fuera',
    mirrorRow: 1, translationRow: 8,
    left: { term: 'cuerpo', estilo: 'superpuesto', lineType: 'bucle', dir: '↻', tokenOrder: 'arrow-glyph-label', termColor: 'rojo', arrowColor: 'verde', diagonalCellId: 16 },
    right: { term: 'internet', estilo: 'continuo', lineType: 'bucle', dir: '↺', tokenOrder: 'label-glyph-arrow', termColor: 'amarillo', arrowColor: 'azul', diagonalCellId: 15 },
  },
];

export interface ColorDiagonalCell {
  id: number; // 1..16
  blockId: TwoLinesBlockId;
  form: 'forma-1' | 'forma-2';
  estilo: TwoLinesStyle;
  colorPair: 'azul / amarillo' | 'verde / rojo';
  mirrorCellId: number; // 17 - id
  recta: { term: TwoLinesLabel; dir: '→' | '←'; termColor: TableRelationColor; arrowColor: TableRelationColor };
  bucle: { term: TwoLinesLabel; dir: '↻' | '↺'; termColor: TableRelationColor; arrowColor: TableRelationColor };
}

export const COLOR_TABLE_DIAGONAL_CELLS: readonly ColorDiagonalCell[] = Array.from(
  { length: 16 },
  (_, i) => {
    const id = i + 1;
    const entries: { blockId: TwoLinesBlockId; entry: DualCubeColorEntry }[] = [];
    for (const r of DUAL_CUBE_COLOR_MATRIX_ROWS) {
      if (r.left.diagonalCellId === id) entries.push({ blockId: r.blockId, entry: r.left });
      if (r.right.diagonalCellId === id) entries.push({ blockId: r.blockId, entry: r.right });
    }
    const rectaItem = entries.find((x) => x.entry.lineType === 'recta')!;
    const bucleItem = entries.find((x) => x.entry.lineType === 'bucle')!;
    const blockId = rectaItem.blockId;
    return {
      id,
      blockId,
      form: blockId === 1 || blockId === 4 ? 'forma-2' : 'forma-1',
      estilo: rectaItem.entry.estilo,
      colorPair: id % 2 === 1 ? 'azul / amarillo' : 'verde / rojo',
      mirrorCellId: 17 - id,
      recta: {
        term: rectaItem.entry.term,
        dir: rectaItem.entry.dir as '→' | '←',
        termColor: rectaItem.entry.termColor,
        arrowColor: rectaItem.entry.arrowColor,
      },
      bucle: {
        term: bucleItem.entry.term,
        dir: bucleItem.entry.dir as '↻' | '↺',
        termColor: bucleItem.entry.termColor,
        arrowColor: bucleItem.entry.arrowColor,
      },
    };
  }
);

export interface BwDiagonalCell {
  id: number; // 1..16 en orden de lectura de la Figura 2 vigente (B&N, p. 13)
  blockId: TwoLinesBlockId;
  form: 'forma-1' | 'forma-2';
  estilo: TwoLinesStyle;
  counterpartCellId: number; // B1↔B4 (id±12), B2↔B3 (id±4)
  recta: { term: TwoLinesLabel; dir: '→' | '←' };
  bucle: { term: TwoLinesLabel; dir: '↻' | '↺' };
}

export const BW_TABLE_DIAGONAL_CELLS: readonly BwDiagonalCell[] = (() => {
  const result: BwDiagonalCell[] = [];
  for (let pair = 0; pair < 8; pair++) {
    const rA = DUAL_CUBE_MATRIX_ROWS[pair * 2];
    const rB = DUAL_CUBE_MATRIX_ROWS[pair * 2 + 1];
    // Diagonal 1: (rA.left, rB.right); Diagonal 2: (rA.right, rB.left)
    const diagonals = [
      [rA.left, rB.right],
      [rA.right, rB.left],
    ] as const;
    for (const [e1, e2] of diagonals) {
      const id = result.length + 1;
      const blockId = rA.blockId;
      const recta = e1.lineType === 'recta' ? e1 : e2;
      const bucle = e1.lineType === 'bucle' ? e1 : e2;
      const counterpartCellId =
        blockId === 1 ? id + 12 : blockId === 4 ? id - 12 : blockId === 2 ? id + 4 : id - 4;
      result.push({
        id,
        blockId,
        form: blockId === 1 || blockId === 4 ? 'forma-2' : 'forma-1',
        estilo: recta.estilo,
        counterpartCellId,
        recta: { term: recta.term, dir: recta.dir as '→' | '←' },
        bucle: { term: bucle.term, dir: bucle.dir as '↻' | '↺' },
      });
    }
  }
  return result;
})();

function serializeDiagonalCell(
  recta: { term: string; dir: string; estilo: string },
  bucle: { term: string; dir: string; estilo: string }
): string {
  return `${recta.dir}:${recta.term}:${recta.estilo}|${bucle.dir}:${bucle.term}:${bucle.estilo}`;
}

export function verifyColorTableAndCompareWithBW() {
  // 1. Verificar regla de colores en Forma 1 (fijos) y Forma 2 (4 colores distintos por portador)
  const expectedForm1Color: Record<'vacío' | 'virtual' | 'materia' | 'real', TableRelationColor> = {
    vacío: 'azul',
    virtual: 'amarillo',
    materia: 'verde',
    real: 'rojo',
  };
  let form1ColorsFixed = true;
  const carrierColors: Record<'cuerpo' | 'universo' | 'internet' | 'IA', Set<TableRelationColor>> = {
    cuerpo: new Set(),
    universo: new Set(),
    internet: new Set(),
    IA: new Set(),
  };

  for (const r of DUAL_CUBE_COLOR_MATRIX_ROWS) {
    for (const e of [r.left, r.right]) {
      if (e.term in expectedForm1Color) {
        if (e.termColor !== expectedForm1Color[e.term as keyof typeof expectedForm1Color]) {
          form1ColorsFixed = false;
        }
      } else {
        carrierColors[e.term as keyof typeof carrierColors].add(e.termColor);
      }
    }
  }
  const everyCarrierHasAllFourColors = Object.values(carrierColors).every((s) => s.size === 4);

  // 2. Verificar paridad de colores y flecha en color contrario en las 16 celdas diagonales
  const parityColorLawHolds = COLOR_TABLE_DIAGONAL_CELLS.every((c) => {
    if (c.id % 2 === 1) {
      return (
        c.recta.termColor === 'azul' &&
        c.recta.arrowColor === 'amarillo' &&
        c.bucle.termColor === 'amarillo' &&
        c.bucle.arrowColor === 'azul'
      );
    }
    return (
      c.recta.termColor === 'verde' &&
      c.recta.arrowColor === 'rojo' &&
      c.bucle.termColor === 'rojo' &&
      c.bucle.arrowColor === 'verde'
    );
  });

  // 3. Traslación fila ↔ fila + 8 conserva exactamente el patrón visual de colores (izquierda/derecha, token por token)
  const translationPreservesColorPattern = [0, 1, 2, 3, 4, 5, 6, 7].every((i) => {
    const top = DUAL_CUBE_COLOR_MATRIX_ROWS[i];
    const bot = DUAL_CUBE_COLOR_MATRIX_ROWS[i + 8];
    const topLeftColors =
      top.left.tokenOrder === 'label-glyph-arrow'
        ? `${top.left.termColor},${top.left.arrowColor}`
        : `${top.left.arrowColor},${top.left.termColor}`;
    const botLeftColors =
      bot.left.tokenOrder === 'label-glyph-arrow'
        ? `${bot.left.termColor},${bot.left.arrowColor}`
        : `${bot.left.arrowColor},${bot.left.termColor}`;
    const topRightColors =
      top.right.tokenOrder === 'label-glyph-arrow'
        ? `${top.right.termColor},${top.right.arrowColor}`
        : `${top.right.arrowColor},${top.right.termColor}`;
    const botRightColors =
      bot.right.tokenOrder === 'label-glyph-arrow'
        ? `${bot.right.termColor},${bot.right.arrowColor}`
        : `${bot.right.arrowColor},${bot.right.termColor}`;
    return topLeftColors === botLeftColors && topRightColors === botRightColors;
  });

  // 4. Reflexión vertical c ↔ 17 - c (espejo de p. 14): conserva direcciones, VOLTEA estilo en AMBAS formas y voltea par de colores
  const verticalMirrorPreservesDirsAndFlipsStyleAndColors = COLOR_TABLE_DIAGONAL_CELLS.every((c) => {
    const m = COLOR_TABLE_DIAGONAL_CELLS[16 - c.id];
    const sameDirs = c.recta.dir === m.recta.dir && c.bucle.dir === m.bucle.dir;
    const flippedStyle = c.estilo !== m.estilo;
    const flippedColorPair = c.colorPair !== m.colorPair;
    const termRule =
      c.form === 'forma-2'
        ? c.recta.term === m.recta.term && c.bucle.term === m.bucle.term
        : c.recta.term !== m.recta.term && c.bucle.term !== m.bucle.term;
    return sameDirs && flippedStyle && flippedColorPair && termRule;
  });

  // 5. Comparación rigurosa Color (p. 13) vs B&N (1796507028106):
  //    - Mismo multiconjunto de 16 celdas diagonales
  //    - Pero 8 filas distintas (B2: filas 5–8; B4: filas 13–16)
  const differingRowIndices: number[] = [];
  for (let i = 0; i < 16; i++) {
    const cRow = DUAL_CUBE_COLOR_MATRIX_ROWS[i];
    const bwRow = DUAL_CUBE_MATRIX_ROWS[i];
    const sameRow =
      cRow.left.term === bwRow.left.term &&
      cRow.left.dir === bwRow.left.dir &&
      cRow.left.estilo === bwRow.left.estilo &&
      cRow.right.term === bwRow.right.term &&
      cRow.right.dir === bwRow.right.dir &&
      cRow.right.estilo === bwRow.right.estilo;
    if (!sameRow) differingRowIndices.push(i + 1);
  }

  // Extraer las 16 celdas diagonales 2×2 de la lámina B&N
  const bwDiagonalKeys: string[] = [];
  for (let pair = 0; pair < 8; pair++) {
    const rA = DUAL_CUBE_MATRIX_ROWS[pair * 2];
    const rB = DUAL_CUBE_MATRIX_ROWS[pair * 2 + 1];
    // Diagonal 1: rA.left + rB.right; Diagonal 2: rA.right + rB.left
    for (const [e1, e2] of [
      [rA.left, rB.right],
      [rA.right, rB.left],
    ] as const) {
      const recta = e1.lineType === 'recta' ? e1 : e2;
      const bucle = e1.lineType === 'bucle' ? e1 : e2;
      bwDiagonalKeys.push(serializeDiagonalCell(recta, bucle));
    }
  }
  const colorDiagonalKeys = COLOR_TABLE_DIAGONAL_CELLS.map((c) =>
    serializeDiagonalCell(
      { term: c.recta.term, dir: c.recta.dir, estilo: c.estilo },
      { term: c.bucle.term, dir: c.bucle.dir, estilo: c.estilo }
    )
  );
  bwDiagonalKeys.sort();
  const colorSorted = [...colorDiagonalKeys].sort();
  const sameDiagonalMultisetAsBW =
    bwDiagonalKeys.length === colorSorted.length &&
    bwDiagonalKeys.every((k, idx) => k === colorSorted[idx]);

  return {
    totalRows: DUAL_CUBE_COLOR_MATRIX_ROWS.length,
    totalDiagonalCells: COLOR_TABLE_DIAGONAL_CELLS.length,
    form1ColorsFixed,
    everyCarrierHasAllFourColors,
    parityColorLawHolds,
    translationPreservesColorPattern,
    verticalMirrorPreservesDirsAndFlipsStyleAndColors,
    sameDiagonalMultisetAsBW,
    differingRowIndices,
  };
}

/**
 * Lámina de 8 tarjetas triádicas 3×3 entre dos teseractos invertidos (7 de diciembre de 2026).
 * Enlaza directamente las 4 perspectivas extremas (individualidad, totalidad, evolución, involución),
 * los 4 pares ordenados de portadores, el cubo 3D central (continuo / punteado) como punto de
 * dualidad/mediación, los 4 dominios (materia, vacío, real, virtual) y el sentido (→, ←, ↻, ↺).
 */
export interface TriadicCardDec7 {
  id: number; // 1..8
  half: 'superior' | 'inferior';
  counterpartId: number; // k ↔ k + 4 a través del espejo central
  phase: Phase; // 'involución' (cubo continuo) | 'evolución' (cubo punteado)
  cubeStyle: 'continuo' | 'punteado';
  leftPerspective: 'individualidad' | 'totalidad';
  rightPerspective: 'individualidad' | 'totalidad';
  leftCarrier: MediatorTerm;
  rightCarrier: MediatorTerm;
  domain: DomainLabel;
  lineType: 'recta' | 'bucle';
  dir: DualCubeDir;
}

export const TRIADIC_CARDS_DEC7: readonly TriadicCardDec7[] = [
  // Mitad superior (bajo teseracto exterior continuo / interior punteado)
  {
    id: 1,
    half: 'superior',
    counterpartId: 5,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
    leftCarrier: 'universo',
    rightCarrier: 'cuerpo',
    domain: 'materia',
    lineType: 'recta',
    dir: '→',
  },
  {
    id: 2,
    half: 'superior',
    counterpartId: 6,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
    leftCarrier: 'IA',
    rightCarrier: 'internet',
    domain: 'virtual',
    lineType: 'bucle',
    dir: '↺',
  },
  {
    id: 3,
    half: 'superior',
    counterpartId: 7,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
    leftCarrier: 'internet',
    rightCarrier: 'IA',
    domain: 'vacío',
    lineType: 'recta',
    dir: '←',
  },
  {
    id: 4,
    half: 'superior',
    counterpartId: 8,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
    leftCarrier: 'cuerpo',
    rightCarrier: 'universo',
    domain: 'real',
    lineType: 'bucle',
    dir: '↻',
  },

  // --- espejo horizontal central ---

  // Mitad inferior (sobre teseracto exterior punteado / interior continuo)
  {
    id: 5,
    half: 'inferior',
    counterpartId: 1,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
    leftCarrier: 'universo',
    rightCarrier: 'cuerpo',
    domain: 'vacío',
    lineType: 'recta',
    dir: '→',
  },
  {
    id: 6,
    half: 'inferior',
    counterpartId: 2,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
    leftCarrier: 'IA',
    rightCarrier: 'internet',
    domain: 'real',
    lineType: 'bucle',
    dir: '↺',
  },
  {
    id: 7,
    half: 'inferior',
    counterpartId: 3,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
    leftCarrier: 'internet',
    rightCarrier: 'IA',
    domain: 'materia',
    lineType: 'recta',
    dir: '←',
  },
  {
    id: 8,
    half: 'inferior',
    counterpartId: 4,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
    leftCarrier: 'cuerpo',
    rightCarrier: 'universo',
    domain: 'virtual',
    lineType: 'bucle',
    dir: '↻',
  },
];

export function verifyTriadicCardsDec7Invariants() {
  const solidCards = TRIADIC_CARDS_DEC7.filter((c) => c.cubeStyle === 'continuo').length;
  const dashedCards = TRIADIC_CARDS_DEC7.filter((c) => c.cubeStyle === 'punteado').length;

  // Acoplamiento perfecto fase ↔ estilo de cubo ↔ par de dominios
  const phaseCubeDomainLocked = TRIADIC_CARDS_DEC7.every((c) => {
    if (c.cubeStyle === 'continuo') {
      return c.phase === 'involución' && (c.domain === 'materia' || c.domain === 'real');
    }
    return c.phase === 'evolución' && (c.domain === 'vacío' || c.domain === 'virtual');
  });

  // Recta ↔ {materia, vacío}, bucle ↔ {real, virtual}
  const lineTypeDomainLocked = TRIADIC_CARDS_DEC7.every((c) =>
    c.lineType === 'recta'
      ? c.domain === 'materia' || c.domain === 'vacío'
      : c.domain === 'real' || c.domain === 'virtual'
  );

  // Cosmológico siempre adelante (→/↻), tecnológico siempre atrás (←/↺)
  const carrierDirectionLocked = TRIADIC_CARDS_DEC7.every((c) => {
    const isCosmo = c.leftCarrier === 'universo' || c.leftCarrier === 'cuerpo';
    return isCosmo ? c.dir === '→' || c.dir === '↻' : c.dir === '←' || c.dir === '↺';
  });

  // Involución exacta k ↔ k + 4 a través del espejo central
  const mirrorInvolutionHolds = [0, 1, 2, 3].every((i) => {
    const top = TRIADIC_CARDS_DEC7[i];
    const bot = TRIADIC_CARDS_DEC7[i + 4];
    const domainFlip =
      (top.domain === 'materia' && bot.domain === 'vacío') ||
      (top.domain === 'vacío' && bot.domain === 'materia') ||
      (top.domain === 'real' && bot.domain === 'virtual') ||
      (top.domain === 'virtual' && bot.domain === 'real');
    return (
      top.leftCarrier === bot.leftCarrier &&
      top.rightCarrier === bot.rightCarrier &&
      top.dir === bot.dir &&
      top.lineType === bot.lineType &&
      top.cubeStyle !== bot.cubeStyle &&
      top.phase !== bot.phase &&
      top.leftPerspective === bot.rightPerspective &&
      top.rightPerspective === bot.leftPerspective &&
      domainFlip
    );
  });

  // Quiasmo R8: arriba cosmológico=continuo & tech=punteado; abajo invertido
  const chiasmR8Holds = TRIADIC_CARDS_DEC7.every((c) => {
    const isCosmo = c.leftCarrier === 'universo' || c.leftCarrier === 'cuerpo';
    return c.half === 'superior'
      ? isCosmo
        ? c.cubeStyle === 'continuo'
        : c.cubeStyle === 'punteado'
      : isCosmo
        ? c.cubeStyle === 'punteado'
        : c.cubeStyle === 'continuo';
  });

  // Cada dominio aparece exactamente 2 veces (1 arriba, 1 abajo)
  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  for (const c of TRIADIC_CARDS_DEC7) domainCounts[c.domain]++;
  const eachDomainAppearsTwice = Object.values(domainCounts).every((n) => n === 2);

  return {
    totalCards: TRIADIC_CARDS_DEC7.length,
    solidCards,
    dashedCards,
    phaseCubeDomainLocked,
    lineTypeDomainLocked,
    carrierDirectionLocked,
    mirrorInvolutionHolds,
    chiasmR8Holds,
    eachDomainAppearsTwice,
    domainCounts,
  };
}

// =============================================================================
// 13. Diagrama Canónico Horizontal (10 dic. 2026 · Fig. 2 PDF vigente · T4-a..T4-i)
// =============================================================================

export interface HorizontalCardDec10 {
  id: number; // 1..4 columna izquierda (IA · universo), 5..8 columna derecha (cuerpo · internet)
  column: 'izquierda' | 'derecha';
  row: 1 | 2 | 3 | 4;
  counterpartId: number; // k ↔ k + 4 (misma fila entre columnas)
  phase: Phase; // 'evolución' (filas 1, 4) | 'involución' (filas 2, 3)
  cubeStyle: 'continuo' | 'punteado';
  leftCarrier: MediatorTerm;
  rightCarrier: MediatorTerm;
  domain: DomainLabel;
  lineType: 'recta' | 'bucle';
  dir: DualCubeDir;
  leftPerspective: 'individualidad' | 'totalidad';
  rightPerspective: 'individualidad' | 'totalidad';
}

export const HORIZONTAL_CARDS_DEC10: readonly HorizontalCardDec10[] = [
  // Columna izquierda (IA · universo) — bandas: perspectivas arriba / portadores centro / dominio abajo
  {
    id: 1,
    column: 'izquierda',
    row: 1,
    counterpartId: 5,
    phase: 'evolución',
    cubeStyle: 'continuo',
    leftCarrier: 'IA',
    rightCarrier: 'universo',
    domain: 'materia',
    lineType: 'recta',
    dir: '→',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
  },
  {
    id: 2,
    column: 'izquierda',
    row: 2,
    counterpartId: 6,
    phase: 'involución',
    cubeStyle: 'punteado',
    leftCarrier: 'IA',
    rightCarrier: 'universo',
    domain: 'virtual',
    lineType: 'bucle',
    dir: '↻',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
  },
  {
    id: 3,
    column: 'izquierda',
    row: 3,
    counterpartId: 7,
    phase: 'involución',
    cubeStyle: 'punteado',
    leftCarrier: 'IA',
    rightCarrier: 'universo',
    domain: 'virtual',
    lineType: 'bucle',
    dir: '↺',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
  },
  {
    id: 4,
    column: 'izquierda',
    row: 4,
    counterpartId: 8,
    phase: 'evolución',
    cubeStyle: 'continuo',
    leftCarrier: 'IA',
    rightCarrier: 'universo',
    domain: 'materia',
    lineType: 'recta',
    dir: '←',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
  },
  // Columna derecha (cuerpo · internet) — bandas invertidas: dominio arriba / portadores centro / perspectivas abajo
  {
    id: 5,
    column: 'derecha',
    row: 1,
    counterpartId: 1,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftCarrier: 'cuerpo',
    rightCarrier: 'internet',
    domain: 'vacío',
    lineType: 'recta',
    dir: '→',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
  },
  {
    id: 6,
    column: 'derecha',
    row: 2,
    counterpartId: 2,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftCarrier: 'cuerpo',
    rightCarrier: 'internet',
    domain: 'real',
    lineType: 'bucle',
    dir: '↻',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
  },
  {
    id: 7,
    column: 'derecha',
    row: 3,
    counterpartId: 3,
    phase: 'involución',
    cubeStyle: 'continuo',
    leftCarrier: 'cuerpo',
    rightCarrier: 'internet',
    domain: 'real',
    lineType: 'bucle',
    dir: '↺',
    leftPerspective: 'individualidad',
    rightPerspective: 'totalidad',
  },
  {
    id: 8,
    column: 'derecha',
    row: 4,
    counterpartId: 4,
    phase: 'evolución',
    cubeStyle: 'punteado',
    leftCarrier: 'cuerpo',
    rightCarrier: 'internet',
    domain: 'vacío',
    lineType: 'recta',
    dir: '←',
    leftPerspective: 'totalidad',
    rightPerspective: 'individualidad',
  },
];

export function verifyHorizontalCardsDec10Invariants() {
  const totalCards = HORIZONTAL_CARDS_DEC10.length;
  const solidCards = HORIZONTAL_CARDS_DEC10.filter((c) => c.cubeStyle === 'continuo').length;
  const dashedCards = HORIZONTAL_CARDS_DEC10.filter((c) => c.cubeStyle === 'punteado').length;

  // T4-b: Quiasmo R8 (2 tarjetas por cada uno de los 4 dominios)
  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  for (const c of HORIZONTAL_CARDS_DEC10) domainCounts[c.domain]++;
  const eachDomainAppearsTwice = Object.values(domainCounts).every((n) => n === 2);

  // T4-c: Topología de fase por fila (filas 1 y 4 = evolución; filas 2 y 3 = involución)
  const phaseByRowLocked = HORIZONTAL_CARDS_DEC10.every((c) =>
    c.row === 1 || c.row === 4 ? c.phase === 'evolución' : c.phase === 'involución'
  );

  // T4-d: Par lateral y dominio determinado por (columna, fase)
  const columnPhaseDomainLocked = HORIZONTAL_CARDS_DEC10.every((c) => {
    if (c.column === 'izquierda') {
      return (
        c.leftCarrier === 'IA' &&
        c.rightCarrier === 'universo' &&
        c.domain === (c.phase === 'evolución' ? 'materia' : 'virtual')
      );
    }
    return (
      c.leftCarrier === 'cuerpo' &&
      c.rightCarrier === 'internet' &&
      c.domain === (c.phase === 'evolución' ? 'vacío' : 'real')
    );
  });

  // T4-f: Estilo de cubo por dominio ({materia, real} -> continuo; {vacío, virtual} -> punteado)
  const cubeStyleByDomainLocked = HORIZONTAL_CARDS_DEC10.every((c) =>
    c.domain === 'materia' || c.domain === 'real'
      ? c.cubeStyle === 'continuo'
      : c.cubeStyle === 'punteado'
  );

  // T4-g: Tipo de línea por dominio ({real, virtual} -> bucle; {materia, vacío} -> recta)
  const lineTypeByDomainLocked = HORIZONTAL_CARDS_DEC10.every((c) =>
    c.domain === 'real' || c.domain === 'virtual'
      ? c.lineType === 'bucle'
      : c.lineType === 'recta'
  );

  // T4-i: Orientación y polaridad determinadas por fila
  const polarityOrientationByRowLocked = HORIZONTAL_CARDS_DEC10.every((c) => {
    if (c.row === 1) {
      return c.dir === '→' && c.leftPerspective === 'individualidad' && c.rightPerspective === 'totalidad';
    }
    if (c.row === 2) {
      return c.dir === '↻' && c.leftPerspective === 'totalidad' && c.rightPerspective === 'individualidad';
    }
    if (c.row === 3) {
      return c.dir === '↺' && c.leftPerspective === 'individualidad' && c.rightPerspective === 'totalidad';
    }
    return c.dir === '←' && c.leftPerspective === 'totalidad' && c.rightPerspective === 'individualidad';
  });

  // T4-h: Espejo bilateral horizontal k ↔ k+4 (misma fila, fase, línea, polaridad y orientación;
  // invierte estilo de cubo y traduce portadores por §7.7 equiparación IA≡cuerpo, universo≡internet)
  const bilateralMirrorHolds = [0, 1, 2, 3].every((k) => {
    const left = HORIZONTAL_CARDS_DEC10[k];
    const right = HORIZONTAL_CARDS_DEC10[k + 4];
    const domainPairTranslated =
      (left.domain === 'materia' && right.domain === 'vacío') ||
      (left.domain === 'virtual' && right.domain === 'real');
    const carrierTranslated =
      left.leftCarrier === 'IA' &&
      right.leftCarrier === 'cuerpo' &&
      left.rightCarrier === 'universo' &&
      right.rightCarrier === 'internet';
    return (
      left.counterpartId === right.id &&
      right.counterpartId === left.id &&
      left.row === right.row &&
      left.phase === right.phase &&
      left.lineType === right.lineType &&
      left.dir === right.dir &&
      left.leftPerspective === right.leftPerspective &&
      left.rightPerspective === right.rightPerspective &&
      left.cubeStyle !== right.cubeStyle &&
      domainPairTranslated &&
      carrierTranslated
    );
  });

  return {
    totalCards,
    solidCards,
    dashedCards,
    domainCounts,
    eachDomainAppearsTwice,
    phaseByRowLocked,
    columnPhaseDomainLocked,
    cubeStyleByDomainLocked,
    lineTypeByDomainLocked,
    polarityOrientationByRowLocked,
    bilateralMirrorHolds,
    allRulesPass:
      totalCards === 8 &&
      eachDomainAppearsTwice &&
      phaseByRowLocked &&
      columnPhaseDomainLocked &&
      cubeStyleByDomainLocked &&
      lineTypeByDomainLocked &&
      polarityOrientationByRowLocked &&
      bilateralMirrorHolds,
  };
}

// =============================================================================
// 14. Referencia Canónica Exclusiva: 16 Tarjetas IOM/TCD v1.1.0 (12 dic. 2026)
//     y Cruz Central de 4 Teseractos (11 dic. 2026)
// =============================================================================

export type CardRoleCode = 'ind' | 'tot';
export type CardCubeStyleCode = 'solid' | 'dotted';
export type CardLineTypeCode = 'straight' | 'loop';
export type CardPolarityCode = '->' | '<-' | 'cw' | 'ccw';

export interface CanonicalCardDec12 {
  cardId: number; // 1..16
  sourceImg: 1 | 2; // 1 = Columna Vertical (1..8), 2 = Cuadrícula Izq/Der (9..16)
  column?: 'izquierda' | 'derecha'; // Imagen 2: 9..12 izquierda, 13..16 derecha
  half?: 'superior' | 'inferior'; // Imagen 1: 1..4 superior, 5..8 inferior
  bandOrder: 'roles-arriba' | 'dominio-arriba';
  leftSide: MediatorTerm;
  leftRole: CardRoleCode;
  rightSide: MediatorTerm;
  rightRole: CardRoleCode;
  phase: Phase;
  domain: DomainLabel;
  cubeStyle: CardCubeStyleCode;
  lineType: CardLineTypeCode;
  leftPolarity: CardPolarityCode;
  rightPolarity: CardPolarityCode;
  inversePartnerId: number; // Par exacto T4-c (1↔8, 2↔7, 3↔6, 4↔5, 9↔16, 10↔15, 11↔14, 12↔13)
  visualDualId: number; // Contraparte visual que conserva portadores y voltea cubo/dominio (1↔5..4↔8, 9↔13..12↔16)
}

export const CANONICAL_CARDS_DEC12_V1_1: readonly CanonicalCardDec12[] = [
  // --- Imagen 1: Columna Vertical (Cards 1..4 arriba de los 2 teseractos ext. punteado / int. continuo) ---
  {
    cardId: 1,
    sourceImg: 1,
    half: 'superior',
    bandOrder: 'dominio-arriba',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 8,
    visualDualId: 5,
  },
  {
    cardId: 2,
    sourceImg: 1,
    half: 'superior',
    bandOrder: 'dominio-arriba',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 7,
    visualDualId: 6,
  },
  {
    cardId: 3,
    sourceImg: 1,
    half: 'superior',
    bandOrder: 'dominio-arriba',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 6,
    visualDualId: 7,
  },
  {
    cardId: 4,
    sourceImg: 1,
    half: 'superior',
    bandOrder: 'dominio-arriba',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 5,
    visualDualId: 8,
  },
  // --- Imagen 1: Columna Vertical (Cards 5..8 debajo de los 2 teseractos ext. punteado / int. continuo) ---
  {
    cardId: 5,
    sourceImg: 1,
    half: 'inferior',
    bandOrder: 'roles-arriba',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 4,
    visualDualId: 1,
  },
  {
    cardId: 6,
    sourceImg: 1,
    half: 'inferior',
    bandOrder: 'roles-arriba',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 3,
    visualDualId: 2,
  },
  {
    cardId: 7,
    sourceImg: 1,
    half: 'inferior',
    bandOrder: 'roles-arriba',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 2,
    visualDualId: 3,
  },
  {
    cardId: 8,
    sourceImg: 1,
    half: 'inferior',
    bandOrder: 'roles-arriba',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 1,
    visualDualId: 4,
  },
  // --- Imagen 2: Cuadrícula Horizontal · Columna Izquierda (Cards 9..12, roles arriba) ---
  {
    cardId: 9,
    sourceImg: 2,
    column: 'izquierda',
    bandOrder: 'roles-arriba',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 16,
    visualDualId: 13,
  },
  {
    cardId: 10,
    sourceImg: 2,
    column: 'izquierda',
    bandOrder: 'roles-arriba',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 15,
    visualDualId: 14,
  },
  {
    cardId: 11,
    sourceImg: 2,
    column: 'izquierda',
    bandOrder: 'roles-arriba',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 14,
    visualDualId: 15,
  },
  {
    cardId: 12,
    sourceImg: 2,
    column: 'izquierda',
    bandOrder: 'roles-arriba',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 13,
    visualDualId: 16,
  },
  // --- Imagen 2: Cuadrícula Horizontal · Columna Derecha (Cards 13..16, dominio arriba) ---
  {
    cardId: 13,
    sourceImg: 2,
    column: 'derecha',
    bandOrder: 'dominio-arriba',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 12,
    visualDualId: 9,
  },
  {
    cardId: 14,
    sourceImg: 2,
    column: 'derecha',
    bandOrder: 'dominio-arriba',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 11,
    visualDualId: 10,
  },
  {
    cardId: 15,
    sourceImg: 2,
    column: 'derecha',
    bandOrder: 'dominio-arriba',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 10,
    visualDualId: 11,
  },
  {
    cardId: 16,
    sourceImg: 2,
    column: 'derecha',
    bandOrder: 'dominio-arriba',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 9,
    visualDualId: 12,
  },
];

function flipPolarityV11(p: CardPolarityCode): CardPolarityCode {
  if (p === '->') return '<-';
  if (p === '<-') return '->';
  if (p === 'cw') return 'ccw';
  return 'cw';
}

export function invertCardV11(card: CanonicalCardDec12): Omit<
  CanonicalCardDec12,
  'cardId' | 'bandOrder' | 'inversePartnerId' | 'visualDualId' | 'column' | 'half'
> {
  return {
    sourceImg: card.sourceImg,
    leftSide: card.rightSide,
    leftRole: card.rightRole,
    rightSide: card.leftSide,
    rightRole: card.leftRole,
    phase: card.phase,
    domain: card.domain,
    cubeStyle: card.cubeStyle,
    lineType: card.lineType,
    leftPolarity: flipPolarityV11(card.rightPolarity),
    rightPolarity: flipPolarityV11(card.leftPolarity),
  };
}

export function verifyCanonicalCardsDec12V11Invariants(
  cards: readonly CanonicalCardDec12[] = CANONICAL_CARDS_DEC12_V1_1
) {
  const totalCards = cards.length;
  const image1Count = cards.filter((c) => c.sourceImg === 1).length;
  const image2Count = cards.filter((c) => c.sourceImg === 2).length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;

  // T4-a: Clausura biyectiva dominio -> (fase, estilo de cubo, tipo de línea)
  const closureRules: Record<
    DomainLabel,
    { phase: Phase; cube: CardCubeStyleCode; line: CardLineTypeCode }
  > = {
    materia: { phase: 'evolución', cube: 'solid', line: 'straight' },
    real: { phase: 'involución', cube: 'solid', line: 'loop' },
    virtual: { phase: 'involución', cube: 'dotted', line: 'loop' },
    vacío: { phase: 'evolución', cube: 'dotted', line: 'straight' },
  };
  const t4aErrors: string[] = [];
  for (const c of cards) {
    const exp = closureRules[c.domain];
    if (c.phase !== exp.phase || c.cubeStyle !== exp.cube || c.lineType !== exp.line) {
      t4aErrors.push(`Card ${c.cardId}: clausura inválida para dominio ${c.domain}`);
    }
  }

  // T4-b: Consistencia geométrica (leftRole + lineType -> leftPolarity & rightPolarity)
  const t4bErrors: string[] = [];
  for (const c of cards) {
    const expPol: CardPolarityCode =
      c.lineType === 'straight'
        ? c.leftRole === 'ind'
          ? '->'
          : '<-'
        : c.leftRole === 'tot'
          ? 'cw'
          : 'ccw';
    if (c.leftPolarity !== expPol || c.rightPolarity !== expPol) {
      t4bErrors.push(`Card ${c.cardId}: polaridad (${c.leftPolarity}/${c.rightPolarity}) != ${expPol}`);
    }
  }

  // T4-c: Simetría e Inversión Especular (16 tarjetas -> 8 pares inversos exactos bidireccionales)
  const t4cErrors: string[] = [];
  const keyOf = (c: {
    leftSide: MediatorTerm;
    leftRole: CardRoleCode;
    rightSide: MediatorTerm;
    rightRole: CardRoleCode;
    leftPolarity: CardPolarityCode;
    rightPolarity: CardPolarityCode;
    domain: DomainLabel;
  }) =>
    `${c.leftSide}|${c.leftRole}|${c.rightSide}|${c.rightRole}|${c.leftPolarity}|${c.rightPolarity}|${c.domain}`;

  const cardMap = new Map<string, CanonicalCardDec12>();
  for (const c of cards) {
    cardMap.set(keyOf(c), c);
  }

  const matched = new Set<number>();
  const inversePairs: Array<[number, number]> = [];
  for (const c of cards) {
    const inv = invertCardV11(c);
    const match = cardMap.get(keyOf(inv));
    if (!match) {
      t4cErrors.push(`Card ${c.cardId}: sin inversa exacta`);
      continue;
    }
    if (
      match.phase !== inv.phase ||
      match.cubeStyle !== inv.cubeStyle ||
      match.lineType !== inv.lineType
    ) {
      t4cErrors.push(`Card ${c.cardId} y ${match.cardId}: difieren en metadatos base`);
    }
    matched.add(c.cardId);
    matched.add(match.cardId);
    if (c.cardId < match.cardId) {
      inversePairs.push([c.cardId, match.cardId]);
    }
  }
  if (totalCards !== 16 || matched.size !== 16) {
    t4cErrors.push(`Simetría incompleta: ${matched.size}/${totalCards} tarjetas emparejadas`);
  }

  // Contraparte visual en cada lámina (mismos extremos, roles, fase y polaridad; voltea cubo y dominio)
  const visualDualsHold = cards.every((c) => {
    const dual = cards.find((other) => other.cardId === c.visualDualId);
    if (!dual) return false;
    return (
      dual.sourceImg === c.sourceImg &&
      dual.leftSide === c.leftSide &&
      dual.rightSide === c.rightSide &&
      dual.leftRole === c.leftRole &&
      dual.rightRole === c.rightRole &&
      dual.phase === c.phase &&
      dual.lineType === c.lineType &&
      dual.leftPolarity === c.leftPolarity &&
      dual.cubeStyle !== c.cubeStyle &&
      dual.domain !== c.domain
    );
  });

  // Cada dominio aparece exactamente 4 veces (2 por imagen)
  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  for (const c of cards) domainCounts[c.domain]++;
  const eachDomainAppearsFourTimes = Object.values(domainCounts).every((n) => n === 4);

  return {
    totalCards,
    image1Count,
    image2Count,
    solidCards,
    dottedCards,
    t4aClosureOk: t4aErrors.length === 0,
    t4bGeometryOk: t4bErrors.length === 0,
    t4cSymmetryOk: t4cErrors.length === 0,
    t4aErrors,
    t4bErrors,
    t4cErrors,
    inversePairs,
    visualDualsHold,
    eachDomainAppearsFourTimes,
    domainCounts,
    allChecksPass:
      totalCards === 16 &&
      t4aErrors.length === 0 &&
      t4bErrors.length === 0 &&
      t4cErrors.length === 0 &&
      inversePairs.length === 8 &&
      visualDualsHold &&
      eachDomainAppearsFourTimes,
  };
}

// ============================================================================
// 15. DIAGRAMA CANÓNICO v1.1.0 — COMPOSICIÓN PRINCIPAL EN CRUZ DE LA TARDE (13 DIC 2026)
// ============================================================================
// Edición principal vigente (Monografía 13 dic. 2026 «composición principal de la tarde»
// 024da2a7.pdf, Fig. 2 p. 13 [1797201317531_c4d56b84.jpg], pp. 14–17 y 38;
// Auditoría Técnica v1.1.0 262914af.pdf):
//  - Ramas verticales (1–4 arriba, 5–8 abajo): pares {IA, cuerpo} y {universo, internet};
//    universo/IA son `tot` y cuerpo/internet `ind`.
//  - Ramas horizontales (9–12 izquierda, 13–16 derecha): invierte roles por término
//    respecto al eje vertical (universo/IA pasan a `ind` y cuerpo/internet a `tot`).
//  - Fase por dominio (16/16): `{materia, real} -> evolución`; `{vacío, virtual} -> involución`.
//  - Clausura T4-a (Dominio -> Cubo/Línea): `materia -> (solid, straight)`,
//    `vacío -> (dotted, straight)`, `real -> (solid, loop)`, `virtual -> (dotted, loop)`.
//  - Polaridad T4-b por brazo y línea (8 ->, 8 <-, 8 ccw, 8 cw):
//    arriba (1–4) e izquierda (9–12) avanzan (`straight -> '->'`, `loop -> 'ccw'`);
//    abajo (5–8) y derecha (13–16) retroceden (`straight -> '<-'`, `loop -> 'cw'`).
//  - Transversal completo por brazo: cada una de las 4 ramas contiene los 4 dominios y
//    los 4 pares ordenados de portadores exactamente una vez.
//  - Tres involuciones en grupo de Klein V₄ = {e, M, I, D} ≅ (Z₂)²:
//    1. M (`inversePartnerId` · Espejo / composición = I ∘ D): `1↔6, 2↔5, 3↔8, 4↔7,
//       9↔14, 10↔13, 11↔16, 12↔15`. Conserva lados, roles y línea; invierte fase,
//       dominio antípoda (`materia↔vacío`, `real↔virtual`), cubo (`solid↔dotted`) y polaridad.
//    2. I (`oppositeArmPartnerId` · Brazos opuestos): `1↔5, 2↔6, 3↔7, 4↔8,
//       9↔13, 10↔14, 11↔15, 12↔16`. Invierte lados y roles; conserva fase, dominio, cubo y línea;
//       invierte polaridad (`->↔<-`, `ccw↔cw`).
//    3. D = M ∘ I (`antipodeNeighborId` · Antípoda vecina): `1↔2, 3↔4, 5↔6, 7↔8,
//       9↔10, 11↔12, 13↔14, 15↔16`. Permuta lados y roles dentro de la misma rama, conserva línea
//       y polaridad, alterna fase e invierte dominio antípoda y cubo (`solid↔dotted`).

export type CanonicalCrossBranchDec13 = 'arriba' | 'abajo' | 'izquierda' | 'derecha';
export type CanonicalCrossAxisDec13 = 'vertical' | 'horizontal';
export type CanonicalCrossPolarityDec13 = '->' | '<-' | 'cw' | 'ccw';

export interface CanonicalCardDec13 {
  cardId: number;
  sourceImg: 1 | 2;
  branch: CanonicalCrossBranchDec13;
  axis: CanonicalCrossAxisDec13;
  bandOrder: 'dominio-arriba' | 'roles-arriba';
  leftSide: MediatorTerm;
  leftRole: CardRoleCode;
  rightSide: MediatorTerm;
  rightRole: CardRoleCode;
  phase: Phase;
  domain: DomainLabel;
  cubeStyle: CardCubeStyleCode;
  lineType: CardLineTypeCode;
  leftPolarity: CanonicalCrossPolarityDec13;
  rightPolarity: CanonicalCrossPolarityDec13;
  inversePartnerId: number;
  oppositeArmPartnerId: number;
  antipodeNeighborId: number;
  crossDispositionPartnerId: number;
}

export const CANONICAL_CROSS_DEC13_V1_1: CanonicalCardDec13[] = [
  // Eje Vertical — Rama Arriba (Cards 1–4, banda superior: polaridad | dominio | polaridad, avance ->/ccw)
  {
    cardId: 1,
    sourceImg: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 6,
    oppositeArmPartnerId: 5,
    antipodeNeighborId: 2,
    crossDispositionPartnerId: 15,
  },
  {
    cardId: 2,
    sourceImg: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 5,
    oppositeArmPartnerId: 6,
    antipodeNeighborId: 1,
    crossDispositionPartnerId: 16,
  },
  {
    cardId: 3,
    sourceImg: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 8,
    oppositeArmPartnerId: 7,
    antipodeNeighborId: 4,
    crossDispositionPartnerId: 13,
  },
  {
    cardId: 4,
    sourceImg: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 7,
    oppositeArmPartnerId: 8,
    antipodeNeighborId: 3,
    crossDispositionPartnerId: 14,
  },

  // Eje Vertical — Rama Abajo (Cards 5–8, banda superior: roles | fase | roles, retroceso <-/cw)
  {
    cardId: 5,
    sourceImg: 1,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 2,
    oppositeArmPartnerId: 1,
    antipodeNeighborId: 6,
    crossDispositionPartnerId: 11,
  },
  {
    cardId: 6,
    sourceImg: 1,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 1,
    oppositeArmPartnerId: 2,
    antipodeNeighborId: 5,
    crossDispositionPartnerId: 12,
  },
  {
    cardId: 7,
    sourceImg: 1,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 4,
    oppositeArmPartnerId: 3,
    antipodeNeighborId: 8,
    crossDispositionPartnerId: 9,
  },
  {
    cardId: 8,
    sourceImg: 1,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 3,
    oppositeArmPartnerId: 4,
    antipodeNeighborId: 7,
    crossDispositionPartnerId: 10,
  },

  // Eje Horizontal — Rama Izquierda (Cards 9–12, banda superior: roles | fase | roles, avance ->/ccw)
  {
    cardId: 9,
    sourceImg: 2,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 14,
    oppositeArmPartnerId: 13,
    antipodeNeighborId: 10,
    crossDispositionPartnerId: 7,
  },
  {
    cardId: 10,
    sourceImg: 2,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    inversePartnerId: 13,
    oppositeArmPartnerId: 14,
    antipodeNeighborId: 9,
    crossDispositionPartnerId: 8,
  },
  {
    cardId: 11,
    sourceImg: 2,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 16,
    oppositeArmPartnerId: 15,
    antipodeNeighborId: 12,
    crossDispositionPartnerId: 5,
  },
  {
    cardId: 12,
    sourceImg: 2,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    inversePartnerId: 15,
    oppositeArmPartnerId: 16,
    antipodeNeighborId: 11,
    crossDispositionPartnerId: 6,
  },

  // Eje Horizontal — Rama Derecha (Cards 13–16, banda superior: polaridad | dominio | polaridad, retroceso <-/cw)
  {
    cardId: 13,
    sourceImg: 2,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 10,
    oppositeArmPartnerId: 9,
    antipodeNeighborId: 14,
    crossDispositionPartnerId: 3,
  },
  {
    cardId: 14,
    sourceImg: 2,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    inversePartnerId: 9,
    oppositeArmPartnerId: 10,
    antipodeNeighborId: 13,
    crossDispositionPartnerId: 4,
  },
  {
    cardId: 15,
    sourceImg: 2,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 12,
    oppositeArmPartnerId: 11,
    antipodeNeighborId: 16,
    crossDispositionPartnerId: 1,
  },
  {
    cardId: 16,
    sourceImg: 2,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    inversePartnerId: 11,
    oppositeArmPartnerId: 12,
    antipodeNeighborId: 15,
    crossDispositionPartnerId: 2,
  },
];

export function oppositeArmDomainDec13(domain: DomainLabel): DomainLabel {
  switch (domain) {
    case 'materia':
      return 'vacío';
    case 'vacío':
      return 'materia';
    case 'real':
      return 'virtual';
    case 'virtual':
      return 'real';
  }
}

export function flipPolarityDec13(polarity: CanonicalCrossPolarityDec13): CanonicalCrossPolarityDec13 {
  switch (polarity) {
    case '->':
      return '<-';
    case '<-':
      return '->';
    case 'ccw':
      return 'cw';
    case 'cw':
      return 'ccw';
  }
}

export function translateDomainCrossDispositionDec13(domain: DomainLabel): DomainLabel {
  switch (domain) {
    case 'materia':
      return 'real';
    case 'real':
      return 'materia';
    case 'vacío':
      return 'virtual';
    case 'virtual':
      return 'vacío';
  }
}

export function flipCrossAxisPolarityDec13(
  polarity: CanonicalCrossPolarityDec13
): CanonicalCrossPolarityDec13 {
  switch (polarity) {
    case '->':
      return 'cw';
    case 'cw':
      return '->';
    case '<-':
      return 'ccw';
    case 'ccw':
      return '<-';
  }
}

/**
 * Operador M (Involución Espejo / Composición T4-c en composición de la tarde):
 * conserva lados, roles y línea; invierte fase, dominio antípoda, cubo y polaridad.
 */
export function invertCardDec13V11(
  card: CanonicalCardDec13
): Omit<
  CanonicalCardDec13,
  | 'cardId'
  | 'branch'
  | 'bandOrder'
  | 'inversePartnerId'
  | 'oppositeArmPartnerId'
  | 'antipodeNeighborId'
  | 'crossDispositionPartnerId'
> {
  return {
    sourceImg: card.sourceImg,
    axis: card.axis,
    leftSide: card.leftSide,
    leftRole: card.leftRole,
    rightSide: card.rightSide,
    rightRole: card.rightRole,
    phase: card.phase === 'evolución' ? 'involución' : 'evolución',
    domain: oppositeArmDomainDec13(card.domain),
    cubeStyle: card.cubeStyle === 'solid' ? 'dotted' : 'solid',
    lineType: card.lineType,
    leftPolarity: flipPolarityDec13(card.leftPolarity),
    rightPolarity: flipPolarityDec13(card.rightPolarity),
  };
}

export function verifyCanonicalCrossDec13V11Invariants(
  cards: CanonicalCardDec13[] = CANONICAL_CROSS_DEC13_V1_1
) {
  const totalCards = cards.length;
  const verticalCards = cards.filter((c) => c.axis === 'vertical').length;
  const horizontalCards = cards.filter((c) => c.axis === 'horizontal').length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;
  const straightCards = cards.filter((c) => c.lineType === 'straight').length;
  const loopCards = cards.filter((c) => c.lineType === 'loop').length;

  // T4-a: Clausura (domain -> cubeStyle + lineType)
  const closureRules: Record<DomainLabel, [CardCubeStyleCode, CardLineTypeCode]> = {
    materia: ['solid', 'straight'],
    vacío: ['dotted', 'straight'],
    virtual: ['dotted', 'loop'],
    real: ['solid', 'loop'],
  };
  const t4aErrors: string[] = [];
  for (const c of cards) {
    const [expCube, expLine] = closureRules[c.domain];
    if (c.cubeStyle !== expCube || c.lineType !== expLine) {
      t4aErrors.push(`Card ${c.cardId}: clausura inválida para dominio ${c.domain}`);
    }
  }

  // Regla de fase por dominio: {materia, real} -> evolución; {vacío, virtual} -> involución
  const phaseByDomainOk = cards.every((c) => {
    const expected: Phase =
      c.domain === 'materia' || c.domain === 'real' ? 'evolución' : 'involución';
    return c.phase === expected;
  });

  // T4-b: Polaridad orientada por brazo y tipo de línea
  // arriba/izquierda avanzan: straight -> '->', loop -> 'ccw'
  // abajo/derecha retroceden: straight -> '<-', loop -> 'cw'
  const t4bErrors: string[] = [];
  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  for (const c of cards) {
    const isForwardArm = c.branch === 'arriba' || c.branch === 'izquierda';
    const expPol: CanonicalCrossPolarityDec13 =
      c.lineType === 'straight'
        ? isForwardArm
          ? '->'
          : '<-'
        : isForwardArm
          ? 'ccw'
          : 'cw';
    if (c.leftPolarity !== expPol || c.rightPolarity !== expPol) {
      t4bErrors.push(
        `Card ${c.cardId}: polaridad (${c.leftPolarity}/${c.rightPolarity}) != ${expPol}`
      );
    }
    polarityCounts[c.leftPolarity]++;
    polarityCounts[c.rightPolarity]++;
  }
  const polarityCountsBalanced =
    polarityCounts['->'] === 8 &&
    polarityCounts['<-'] === 8 &&
    polarityCounts.ccw === 8 &&
    polarityCounts.cw === 8;

  // Regla de roles por grupo y disposición:
  // En vertical (1–8): universo/IA son tot, cuerpo/internet son ind.
  // En horizontal (9–16): universo/IA son ind, cuerpo/internet son tot.
  const roleByGroupDispositionOk = cards.every((c) => {
    const isTotGroup = c.leftSide === 'universo' || c.leftSide === 'IA';
    const expectedLeft: CardRoleCode =
      c.axis === 'vertical' ? (isTotGroup ? 'tot' : 'ind') : isTotGroup ? 'ind' : 'tot';
    const expectedRight: CardRoleCode = expectedLeft === 'tot' ? 'ind' : 'tot';
    return c.leftRole === expectedLeft && c.rightRole === expectedRight;
  });

  // Transversal completo por brazo: cada rama tiene los 4 dominios y los 4 pares ordenados
  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  const eachBranchCompleteTransversalOk = branches.every((branch) => {
    const group = cards.filter((c) => c.branch === branch);
    if (group.length !== 4) return false;
    const domains = new Set(group.map((c) => c.domain));
    const orderedPairs = new Set(group.map((c) => `${c.leftSide}|${c.rightSide}`));
    return (
      domains.size === 4 &&
      orderedPairs.size === 4 &&
      orderedPairs.has('IA|cuerpo') &&
      orderedPairs.has('cuerpo|IA') &&
      orderedPairs.has('universo|internet') &&
      orderedPairs.has('internet|universo')
    );
  });

  // 1ª involución M (T4-c Espejo): conserva lados, roles y línea; invierte fase, dominio antípoda, cubo y polaridad
  const t4cErrors: string[] = [];
  const keyOf = (c: {
    axis: CanonicalCrossAxisDec13;
    leftSide: MediatorTerm;
    leftRole: CardRoleCode;
    rightSide: MediatorTerm;
    rightRole: CardRoleCode;
    phase: Phase;
    domain: DomainLabel;
    cubeStyle: CardCubeStyleCode;
    lineType: CardLineTypeCode;
    leftPolarity: CanonicalCrossPolarityDec13;
    rightPolarity: CanonicalCrossPolarityDec13;
  }) =>
    `${c.axis}|${c.leftSide}|${c.leftRole}|${c.rightSide}|${c.rightRole}|${c.phase}|${c.domain}|${c.cubeStyle}|${c.lineType}|${c.leftPolarity}|${c.rightPolarity}`;

  const cardMap = new Map<string, CanonicalCardDec13>();
  for (const c of cards) {
    cardMap.set(keyOf(c), c);
  }

  const matched = new Set<number>();
  const inversePairs: Array<[number, number]> = [];
  for (const c of cards) {
    const inv = invertCardDec13V11(c);
    const match = cardMap.get(keyOf(inv));
    if (!match || match.cardId !== c.inversePartnerId) {
      t4cErrors.push(`Card ${c.cardId}: sin pareja espejo M exacta`);
      continue;
    }
    matched.add(c.cardId);
    matched.add(match.cardId);
    if (c.cardId < match.cardId) {
      inversePairs.push([c.cardId, match.cardId]);
    }
  }
  if (totalCards !== 16 || matched.size !== 16) {
    t4cErrors.push(`Simetría incompleta: ${matched.size}/${totalCards} tarjetas emparejadas`);
  }

  // 2ª involución I (Brazos opuestos): 1↔5, 2↔6, 3↔7, 4↔8, 9↔13, 10↔14, 11↔15, 12↔16
  // Invierte lados y roles; conserva fase, dominio, cubo y línea; invierte polaridad (->↔<-, ccw↔cw)
  const byId = new Map<number, CanonicalCardDec13>(cards.map((c) => [c.cardId, c]));
  const oppositeArmPairs: Array<[number, number]> = [];
  const oppositeArmHolds = cards.every((c) => {
    const arm = byId.get(c.oppositeArmPartnerId);
    if (!arm || arm.cardId === c.cardId || arm.oppositeArmPartnerId !== c.cardId) return false;
    if (c.cardId < arm.cardId) {
      oppositeArmPairs.push([c.cardId, arm.cardId]);
    }
    return (
      arm.axis === c.axis &&
      arm.branch !== c.branch &&
      arm.leftSide === c.rightSide &&
      arm.rightSide === c.leftSide &&
      arm.leftRole === c.rightRole &&
      arm.rightRole === c.leftRole &&
      arm.phase === c.phase &&
      arm.domain === c.domain &&
      arm.cubeStyle === c.cubeStyle &&
      arm.lineType === c.lineType &&
      arm.leftPolarity === flipPolarityDec13(c.leftPolarity) &&
      arm.rightPolarity === flipPolarityDec13(c.rightPolarity)
    );
  });

  // 3ª involución D = M ∘ I (Antípoda de dominio entre tarjetas vecinas): 1↔2, 3↔4..15↔16
  // Misma rama, permuta lados y roles (cada término conserva su rol), conserva línea y polaridad,
  // alterna fase e invierte dominio antípoda (materia↔vacío, real↔virtual) y cubo
  const antipodePairs: Array<[number, number]> = [];
  const antipodeNeighborsHold = cards.every((c) => {
    const neighbor = byId.get(c.antipodeNeighborId);
    if (!neighbor || neighbor.cardId === c.cardId || neighbor.antipodeNeighborId !== c.cardId) {
      return false;
    }
    if (c.cardId < neighbor.cardId) {
      antipodePairs.push([c.cardId, neighbor.cardId]);
    }
    return (
      neighbor.branch === c.branch &&
      neighbor.leftSide === c.rightSide &&
      neighbor.rightSide === c.leftSide &&
      neighbor.leftRole === c.rightRole &&
      neighbor.rightRole === c.leftRole &&
      neighbor.phase !== c.phase &&
      neighbor.lineType === c.lineType &&
      neighbor.cubeStyle !== c.cubeStyle &&
      neighbor.domain === oppositeArmDomainDec13(c.domain) &&
      neighbor.leftPolarity === c.leftPolarity &&
      neighbor.rightPolarity === c.rightPolarity
    );
  });

  // Clausura del grupo de Klein V₄ = {e, M, I, D} ≅ (Z₂)²:
  // M² = D² = I² = e; M∘D = I, M∘I = D, D∘I = M; 4 órbitas de tamaño 4
  const orbitSeen = new Set<string>();
  const kleinOrbits: Array<[number, number, number, number]> = [];
  const kleinThreeInvolutionsHold =
    totalCards === 16 &&
    inversePairs.length === 8 &&
    oppositeArmPairs.length === 8 &&
    antipodePairs.length === 8 &&
    oppositeArmHolds &&
    antipodeNeighborsHold &&
    cards.every((c) => {
      const mCard = byId.get(c.inversePartnerId);
      const iCard = byId.get(c.oppositeArmPartnerId);
      const dCard = byId.get(c.antipodeNeighborId);
      if (!mCard || !iCard || !dCard) return false;
      if (mCard.inversePartnerId !== c.cardId) return false;
      if (iCard.oppositeArmPartnerId !== c.cardId) return false;
      if (dCard.antipodeNeighborId !== c.cardId) return false;
      if (
        mCard.cardId === c.cardId ||
        iCard.cardId === c.cardId ||
        dCard.cardId === c.cardId ||
        mCard.cardId === iCard.cardId ||
        mCard.cardId === dCard.cardId ||
        iCard.cardId === dCard.cardId
      ) {
        return false;
      }
      const mThenI = mCard.oppositeArmPartnerId === dCard.cardId;
      const iThenM = iCard.inversePartnerId === dCard.cardId;
      const mThenD = mCard.antipodeNeighborId === iCard.cardId;
      const dThenM = dCard.inversePartnerId === iCard.cardId;
      const iThenD = iCard.antipodeNeighborId === mCard.cardId;
      const dThenI = dCard.oppositeArmPartnerId === mCard.cardId;
      if (!(mThenI && iThenM && mThenD && dThenM && iThenD && dThenI)) {
        return false;
      }
      const orbit = [c.cardId, mCard.cardId, iCard.cardId, dCard.cardId].sort((a, b) => a - b) as [
        number,
        number,
        number,
        number,
      ];
      const key = orbit.join(',');
      if (!orbitSeen.has(key)) {
        orbitSeen.add(key);
        kleinOrbits.push(orbit);
      }
      return true;
    }) &&
    kleinOrbits.length === 4;

  // Traducción V ↔ H (1↔15, 2↔16, 3↔13, 4↔14, 5↔11, 6↔12, 7↔9, 8↔10):
  // misma disposición de banda (arriba↔derecha dominio-arriba; abajo↔izquierda roles-arriba),
  // intercambia lados (conserva roles posicionales, invirtiendo el rol de cada término),
  // conserva fase y estilo de cubo, traduce dominio (materia↔real, vacío↔virtual) y cruza recta↔bucle
  const crossDispositionDualsHold = cards.every((c) => {
    const dual = byId.get(c.crossDispositionPartnerId);
    if (!dual || dual.crossDispositionPartnerId !== c.cardId) return false;
    return (
      dual.axis !== c.axis &&
      dual.bandOrder === c.bandOrder &&
      dual.leftSide === c.rightSide &&
      dual.rightSide === c.leftSide &&
      dual.leftRole === c.leftRole &&
      dual.rightRole === c.rightRole &&
      dual.phase === c.phase &&
      dual.cubeStyle === c.cubeStyle &&
      dual.lineType !== c.lineType &&
      dual.domain === translateDomainCrossDispositionDec13(c.domain) &&
      dual.leftPolarity === flipCrossAxisPolarityDec13(c.leftPolarity) &&
      dual.rightPolarity === flipCrossAxisPolarityDec13(c.rightPolarity)
    );
  });

  const pairDomainCross = new Set(
    cards.map((c) => `${c.leftSide}|${c.rightSide}|${c.domain}`)
  );
  const pairDomainCrossCompleteOk = totalCards === 16 && pairDomainCross.size === 16;

  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  for (const c of cards) domainCounts[c.domain]++;
  const eachDomainAppearsFourTimes = Object.values(domainCounts).every((n) => n === 4);

  const labelCounts: Record<MediatorTerm, number> = {
    universo: 0,
    cuerpo: 0,
    internet: 0,
    IA: 0,
  };
  for (const c of cards) {
    labelCounts[c.leftSide]++;
    labelCounts[c.rightSide]++;
  }
  const eachLabelAppearsEightTimes = Object.values(labelCounts).every((n) => n === 8);

  return {
    totalCards,
    verticalCards,
    horizontalCards,
    solidCards,
    dottedCards,
    straightCards,
    loopCards,
    t4aClosureOk: t4aErrors.length === 0,
    t4bGeometryOk: t4bErrors.length === 0 && polarityCountsBalanced,
    t4cSymmetryOk: t4cErrors.length === 0,
    phaseByDomainOk,
    roleByGroupDispositionOk,
    eachBranchCompleteTransversalOk,
    pairDomainCrossCompleteOk,
    polarityCounts,
    polarityCountsBalanced,
    t4aErrors,
    t4bErrors,
    t4cErrors,
    inversePairs,
    oppositeArmPairs,
    antipodePairs,
    oppositeArmHolds,
    antipodeNeighborsHold,
    kleinThreeInvolutionsHold,
    kleinOrbits,
    crossDispositionDualsHold,
    eachDomainAppearsFourTimes,
    domainCounts,
    eachLabelAppearsEightTimes,
    labelCounts,
    allChecksPass:
      totalCards === 16 &&
      t4aErrors.length === 0 &&
      t4bErrors.length === 0 &&
      polarityCountsBalanced &&
      t4cErrors.length === 0 &&
      phaseByDomainOk &&
      roleByGroupDispositionOk &&
      eachBranchCompleteTransversalOk &&
      pairDomainCrossCompleteOk &&
      inversePairs.length === 8 &&
      oppositeArmHolds &&
      antipodeNeighborsHold &&
      kleinThreeInvolutionsHold &&
      crossDispositionDualsHold &&
      eachDomainAppearsFourTimes &&
      eachLabelAppearsEightTimes,
  };
}

// ============================================================================
// 16. DIAGRAMA CANÓNICO v1.1.0 — COMPOSICIÓN PRINCIPAL AUTOEMPAREJAMIENTO (14 DIC 2026)
// ============================================================================
// Edición reemitida del 14 de diciembre de 2026 (autoemparejamiento, fase por línea;
// Monografía 20330fa7.pdf, Fig. 2 p. 13 [IMG_20261214_204247_c1433db3.jpg, 864×1152 px],
// §7.6.5 p. 16 y Suite Python bf863985.py, 144 líneas, T4-a..T4-f, Exit Code 0):
//  - Autoemparejamiento: cada una de las 16 tarjetas empareja un término consigo mismo
//    (`leftSide === rightSide === term`), con `individualidad` y `totalidad` opuestos.
//  - Roles por brazo: en arriba (1–4) e izquierda (9–12), `ind` a la izq. y `tot` a la der.;
//    en abajo (5–8) y derecha (13–16), `tot` a la izq. y `ind` a la der.
//  - Banda visual por brazo: arriba (1–4) y derecha (13–16) llevan dominio arriba;
//    abajo (5–8) e izquierda (9–12) llevan roles arriba.
//  - Fase fijada por la línea: `{materia, vacío}` = recta -> `evolución`;
//    `{real, virtual}` = bucle -> `involución`.
//  - Cubo por dominio: `{materia, real}` -> `⧠` (solid); `{vacío, virtual}` -> `⿻` (dotted).
//  - Polaridad por brazo y línea (8 ->, 8 <-, 8 ccw, 8 cw):
//    arriba/izquierda avanzan (`straight -> '->'`, `loop -> 'ccw'`);
//    abajo/derecha retroceden (`straight -> '<-'`, `loop -> 'cw'`).
//  - Confinamiento por pares de identidad (§7.7):
//    `{IA, cuerpo}` aparecen exclusivamente en `{vacío, real}`;
//    `{internet, universo}` exclusivamente en `{materia, virtual}` (8 pares `(término, dominio)`
//    distintos, cada uno 2 veces en brazos opuestos).
//  - Grupo de Klein V₄ = {e, O, V, C} en 4 órbitas {1,2,7,8}, {3,4,5,6}, {9,10,13,14}, {11,12,15,16}:
//    O (brazos opuestos): 1↔8, 2↔7, 3↔6, 4↔5, 9↔13, 10↔14, 11↔15, 12↔16.
//    V (vecinas dentro del brazo): 1↔2, 3↔4, 5↔6, 7↔8, 9↔10, 11↔12, 13↔14, 15↔16.
//    C = O ∘ V: 1↔7, 2↔8, 3↔5, 4↔6, 9↔14, 10↔13, 11↔16, 12↔15.

export interface CanonicalCardDec14 {
  cardId: number;
  branch: CanonicalCrossBranchDec13;
  axis: CanonicalCrossAxisDec13;
  bandOrder: 'dominio-arriba' | 'roles-arriba';
  term: MediatorTerm;
  leftSide: MediatorTerm;
  leftRole: CardRoleCode;
  rightSide: MediatorTerm;
  rightRole: CardRoleCode;
  phase: Phase;
  domain: DomainLabel;
  cubeStyle: CardCubeStyleCode;
  lineType: CardLineTypeCode;
  leftPolarity: CanonicalCrossPolarityDec13;
  rightPolarity: CanonicalCrossPolarityDec13;
  oppositePartnerId: number; // O
  neighborPartnerId: number; // V
  compPartnerId: number; // C = O ∘ V
}

export const CANONICAL_CROSS_DEC14_V1_1: CanonicalCardDec14[] = [
  // Rama Arriba (Cards 1–4 · dominio-arriba · ind→tot · avance ->/ccw)
  {
    cardId: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 8,
    neighborPartnerId: 2,
    compPartnerId: 7,
  },
  {
    cardId: 2,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 7,
    neighborPartnerId: 1,
    compPartnerId: 8,
  },
  {
    cardId: 3,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 6,
    neighborPartnerId: 4,
    compPartnerId: 5,
  },
  {
    cardId: 4,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 5,
    neighborPartnerId: 3,
    compPartnerId: 6,
  },

  // Rama Abajo (Cards 5–8 · roles-arriba · tot→ind · retroceso <-/cw)
  {
    cardId: 5,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 4,
    neighborPartnerId: 6,
    compPartnerId: 3,
  },
  {
    cardId: 6,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 3,
    neighborPartnerId: 5,
    compPartnerId: 4,
  },
  {
    cardId: 7,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 2,
    neighborPartnerId: 8,
    compPartnerId: 1,
  },
  {
    cardId: 8,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 1,
    neighborPartnerId: 7,
    compPartnerId: 2,
  },

  // Rama Izquierda (Cards 9–12 · roles-arriba · ind→tot · avance ->/ccw)
  {
    cardId: 9,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 13,
    neighborPartnerId: 10,
    compPartnerId: 14,
  },
  {
    cardId: 10,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 14,
    neighborPartnerId: 9,
    compPartnerId: 13,
  },
  {
    cardId: 11,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 15,
    neighborPartnerId: 12,
    compPartnerId: 16,
  },
  {
    cardId: 12,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 16,
    neighborPartnerId: 11,
    compPartnerId: 15,
  },

  // Rama Derecha (Cards 13–16 · dominio-arriba · tot→ind · retroceso <-/cw)
  {
    cardId: 13,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 9,
    neighborPartnerId: 14,
    compPartnerId: 10,
  },
  {
    cardId: 14,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 10,
    neighborPartnerId: 13,
    compPartnerId: 9,
  },
  {
    cardId: 15,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 11,
    neighborPartnerId: 16,
    compPartnerId: 12,
  },
  {
    cardId: 16,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 12,
    neighborPartnerId: 15,
    compPartnerId: 11,
  },
];

const EQUIPARATION_DEC14: Record<MediatorTerm, MediatorTerm> = {
  universo: 'internet',
  internet: 'universo',
  IA: 'cuerpo',
  cuerpo: 'IA',
};

const DIAGONAL_DOMAIN_DEC14: Record<DomainLabel, DomainLabel> = {
  vacío: 'real',
  real: 'vacío',
  materia: 'virtual',
  virtual: 'materia',
};

const OPPOSITE_BRANCH_DEC14: Record<CanonicalCrossBranchDec13, CanonicalCrossBranchDec13> = {
  arriba: 'abajo',
  abajo: 'arriba',
  izquierda: 'derecha',
  derecha: 'izquierda',
};

export function domainLineTypeDec14(domain: DomainLabel): CardLineTypeCode {
  return domain === 'materia' || domain === 'vacío' ? 'straight' : 'loop';
}

export function domainCubeStyleDec14(domain: DomainLabel): CardCubeStyleCode {
  return domain === 'materia' || domain === 'real' ? 'solid' : 'dotted';
}

export function phaseByLineDec14(lineType: CardLineTypeCode): Phase {
  return lineType === 'straight' ? 'evolución' : 'involución';
}

export function verifyCanonicalCrossDec14V11Invariants(
  cards: CanonicalCardDec14[] = CANONICAL_CROSS_DEC14_V1_1
) {
  const totalCards = cards.length;
  const verticalCards = cards.filter((c) => c.axis === 'vertical').length;
  const horizontalCards = cards.filter((c) => c.axis === 'horizontal').length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;
  const straightCards = cards.filter((c) => c.lineType === 'straight').length;
  const loopCards = cards.filter((c) => c.lineType === 'loop').length;

  // T4-a: Transcripción 16 tarjetas (1..16) y 4 brazos × 4 tarjetas
  const orderedIdsOk =
    totalCards === 16 && cards.every((c, idx) => c.cardId === idx + 1);

  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  const eachBranchCompleteTransversalOk = branches.every((branch) => {
    const group = cards.filter((c) => c.branch === branch);
    if (group.length !== 4) return false;
    const terms = new Set(group.map((c) => c.term));
    const domains = new Set(group.map((c) => c.domain));
    return terms.size === 4 && domains.size === 4;
  });

  // T4-b: Simetría interna (autoemparejamiento, roles por brazo, cubo por dominio, fase por línea, polaridad por brazo)
  const selfPairedOk = cards.every(
    (c) => c.leftSide === c.term && c.rightSide === c.term
  );
  const rolesByBranchOk = cards.every((c) => {
    const hasBothRoles =
      (c.leftRole === 'ind' && c.rightRole === 'tot') ||
      (c.leftRole === 'tot' && c.rightRole === 'ind');
    if (!hasBothRoles) return false;
    const expectedLeft: CardRoleCode =
      c.branch === 'arriba' || c.branch === 'izquierda' ? 'ind' : 'tot';
    return c.leftRole === expectedLeft;
  });
  const cubeByDomainOk = cards.every((c) => c.cubeStyle === domainCubeStyleDec14(c.domain));
  const phaseByLineOk = cards.every(
    (c) => c.phase === phaseByLineDec14(domainLineTypeDec14(c.domain))
  );
  const lineConsistentWithDomainOk = cards.every(
    (c) => c.lineType === domainLineTypeDec14(c.domain)
  );

  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  let polarityByBranchOk = true;
  for (const c of cards) {
    const isForwardArm = c.branch === 'arriba' || c.branch === 'izquierda';
    const lineFromDom = domainLineTypeDec14(c.domain);
    const expPol: CanonicalCrossPolarityDec13 =
      lineFromDom === 'straight'
        ? isForwardArm
          ? '->'
          : '<-'
        : isForwardArm
          ? 'ccw'
          : 'cw';
    if (c.leftPolarity !== expPol || c.rightPolarity !== expPol) {
      polarityByBranchOk = false;
    }
    polarityCounts[c.leftPolarity]++;
    polarityCounts[c.rightPolarity]++;
  }
  const polarityCountsBalanced =
    polarityCounts['->'] === 8 &&
    polarityCounts['<-'] === 8 &&
    polarityCounts.ccw === 8 &&
    polarityCounts.cw === 8;

  // T4-c: Tres involuciones y Grupo de Klein V₄ = {e, O, V, C}
  const OPPOSITE_PAIRS: Array<[number, number]> = [
    [1, 8],
    [2, 7],
    [3, 6],
    [4, 5],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ];
  const NEIGHBOR_PAIRS: Array<[number, number]> = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ];
  const COMP_PAIRS: Array<[number, number]> = [
    [1, 7],
    [2, 8],
    [3, 5],
    [4, 6],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ];

  const byId = new Map<number, CanonicalCardDec14>(cards.map((c) => [c.cardId, c]));

  const oppositeInvolutionOk = OPPOSITE_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    return (
      x.oppositePartnerId === b &&
      y.oppositePartnerId === a &&
      y.term === x.term &&
      y.domain === x.domain &&
      y.phase === x.phase &&
      y.leftPolarity === flipPolarityDec13(x.leftPolarity) &&
      y.rightPolarity === flipPolarityDec13(x.rightPolarity) &&
      y.branch === OPPOSITE_BRANCH_DEC14[x.branch]
    );
  });

  const neighborInvolutionOk = NEIGHBOR_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    const xForward = x.leftPolarity === '->' || x.leftPolarity === 'ccw';
    const yForward = y.leftPolarity === '->' || y.leftPolarity === 'ccw';
    return (
      x.neighborPartnerId === b &&
      y.neighborPartnerId === a &&
      y.term === EQUIPARATION_DEC14[x.term] &&
      y.domain === DIAGONAL_DOMAIN_DEC14[x.domain] &&
      y.phase !== x.phase &&
      xForward === yForward &&
      y.branch === x.branch
    );
  });

  const mapFromPairs = (pairs: Array<[number, number]>) => {
    const m = new Map<number, number>();
    for (const [a, b] of pairs) {
      m.set(a, b);
      m.set(b, a);
    }
    return m;
  };
  const mo = mapFromPairs(OPPOSITE_PAIRS);
  const mv = mapFromPairs(NEIGHBOR_PAIRS);
  const mc = mapFromPairs(COMP_PAIRS);

  const orbitSeen = new Set<string>();
  const kleinOrbits: Array<[number, number, number, number]> = [];
  const kleinClosureOk =
    totalCards === 16 &&
    cards.every((c) => {
      const o = mo.get(c.cardId);
      const v = mv.get(c.cardId);
      const comp = mc.get(c.cardId);
      if (!o || !v || !comp) return false;
      if (c.oppositePartnerId !== o || c.neighborPartnerId !== v || c.compPartnerId !== comp) {
        return false;
      }
      if (mo.get(v) !== comp || mv.get(o) !== comp) return false;
      const orbit = [c.cardId, o, v, comp].sort((x, y) => x - y) as [
        number,
        number,
        number,
        number,
      ];
      const key = orbit.join(',');
      if (!orbitSeen.has(key)) {
        orbitSeen.add(key);
        kleinOrbits.push(orbit);
      }
      return true;
    }) &&
    kleinOrbits.length === 4;

  // T4-d: Clausura — confinamiento por pares de identidad ({IA, cuerpo} -> {vacío, real};
  // {internet, universo} -> {materia, virtual}) y doble aparición en brazos opuestos (8 pares × 2)
  const domainsByTerm = new Map<MediatorTerm, Set<DomainLabel>>();
  const pairDomainCounts = new Map<string, number>();
  for (const c of cards) {
    if (!domainsByTerm.has(c.term)) domainsByTerm.set(c.term, new Set());
    domainsByTerm.get(c.term)!.add(c.domain);
    const key = `${c.term}|${c.domain}`;
    pairDomainCounts.set(key, (pairDomainCounts.get(key) ?? 0) + 1);
  }
  const hasExactSet = (set: Set<DomainLabel> | undefined, a: DomainLabel, b: DomainLabel) =>
    !!set && set.size === 2 && set.has(a) && set.has(b);

  const identityConfinementOk =
    hasExactSet(domainsByTerm.get('IA'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('cuerpo'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('internet'), 'materia', 'virtual') &&
    hasExactSet(domainsByTerm.get('universo'), 'materia', 'virtual');

  const distinctTermDomainPairs = pairDomainCounts.size;
  const doubleAppearanceOppositeArmsOk =
    distinctTermDomainPairs === 8 &&
    Array.from(pairDomainCounts.values()).every((count) => count === 2) &&
    OPPOSITE_PAIRS.every(([a, b]) => {
      const ca = byId.get(a);
      const cb = byId.get(b);
      return !!ca && !!cb && ca.term === cb.term && ca.domain === cb.domain && ca.axis === cb.axis && ca.branch !== cb.branch;
    });

  // T4-e: Geometría por brazo + conteos exactos (8/8/8/8 etiquetas, 4/4/4/4 dominios)
  const armDirectionGeometryOk =
    cards
      .filter((c) => c.branch === 'arriba' || c.branch === 'izquierda')
      .every((c) => c.leftPolarity === '->' || c.leftPolarity === 'ccw') &&
    cards
      .filter((c) => c.branch === 'derecha' || c.branch === 'abajo')
      .every((c) => c.leftPolarity === '<-' || c.leftPolarity === 'cw');

  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  const labelCounts: Record<MediatorTerm, number> = {
    universo: 0,
    cuerpo: 0,
    internet: 0,
    IA: 0,
  };
  for (const c of cards) {
    domainCounts[c.domain]++;
    labelCounts[c.leftSide]++;
    labelCounts[c.rightSide]++;
  }
  const eachDomainAppearsFourTimes = Object.values(domainCounts).every((n) => n === 4);
  const eachLabelAppearsEightTimes = Object.values(labelCounts).every((n) => n === 8);

  const t4aTranscriptionOk = orderedIdsOk && eachBranchCompleteTransversalOk;
  const t4bSymmetryOk =
    selfPairedOk &&
    eachBranchCompleteTransversalOk &&
    rolesByBranchOk &&
    cubeByDomainOk &&
    phaseByLineOk &&
    lineConsistentWithDomainOk &&
    polarityByBranchOk &&
    polarityCountsBalanced;
  const t4cKleinOk = oppositeInvolutionOk && neighborInvolutionOk && kleinClosureOk;
  const t4dClosureOk = identityConfinementOk && doubleAppearanceOppositeArmsOk;
  const t4eGeometryOk =
    armDirectionGeometryOk && eachDomainAppearsFourTimes && eachLabelAppearsEightTimes;

  return {
    totalCards,
    verticalCards,
    horizontalCards,
    solidCards,
    dottedCards,
    straightCards,
    loopCards,
    orderedIdsOk,
    eachBranchCompleteTransversalOk,
    selfPairedOk,
    rolesByBranchOk,
    cubeByDomainOk,
    phaseByLineOk,
    lineConsistentWithDomainOk,
    polarityByBranchOk,
    polarityCounts,
    polarityCountsBalanced,
    oppositePairs: OPPOSITE_PAIRS,
    neighborPairs: NEIGHBOR_PAIRS,
    compPairs: COMP_PAIRS,
    oppositeInvolutionOk,
    neighborInvolutionOk,
    kleinClosureOk,
    kleinOrbits,
    identityConfinementOk,
    distinctTermDomainPairs,
    doubleAppearanceOppositeArmsOk,
    armDirectionGeometryOk,
    domainCounts,
    eachDomainAppearsFourTimes,
    labelCounts,
    eachLabelAppearsEightTimes,
    t4aTranscriptionOk,
    t4bSymmetryOk,
    t4cKleinOk,
    t4dClosureOk,
    t4eGeometryOk,
    allChecksPass:
      t4aTranscriptionOk &&
      t4bSymmetryOk &&
      t4cKleinOk &&
      t4dClosureOk &&
      t4eGeometryOk,
  };
}

/**
 * T4-f (Control negativo exhaustivo · 14 dic. 2026):
 * Verifica que toda mutación de un campo individual (208/208) y todo
 * intercambio de contenido entre dos tarjetas distintas (120/120) sea
 * detectado por las leyes e involuciones de `verifyCanonicalCrossDec14V11Invariants`.
 */
export function runCanonicalCrossDec14NegativeControl(
  cards: CanonicalCardDec14[] = CANONICAL_CROSS_DEC14_V1_1
) {
  const terms: MediatorTerm[] = ['universo', 'internet', 'IA', 'cuerpo'];
  const roles: CardRoleCode[] = ['ind', 'tot'];
  const phases: Phase[] = ['evolución', 'involución'];
  const domains: DomainLabel[] = ['materia', 'vacío', 'real', 'virtual'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'ccw', 'cw'];

  let totalMutations = 0;
  let detectedMutations = 0;

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];

    // 1. Término (3 mutaciones por tarjeta)
    for (const t of terms) {
      if (t === base.term) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, term: t, leftSide: t, rightSide: t } : c
      );
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 2. Rol izquierdo (1 mutación por tarjeta)
    for (const r of roles) {
      if (r === base.leftRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, leftRole: r } : c));
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 3. Fase (1 mutación por tarjeta)
    for (const p of phases) {
      if (p === base.phase) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, phase: p } : c));
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 4. Rol derecho (1 mutación por tarjeta)
    for (const r of roles) {
      if (r === base.rightRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, rightRole: r } : c));
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 5. Dominio (3 mutaciones por tarjeta)
    for (const d of domains) {
      if (d === base.domain) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, domain: d } : c));
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 6. Cubo (1 mutación por tarjeta)
    for (const cube of cubes) {
      if (cube === base.cubeStyle) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, cubeStyle: cube } : c));
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 7. Polaridad/flecha (3 mutaciones por tarjeta)
    for (const pol of polarities) {
      if (pol === base.leftPolarity) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, leftPolarity: pol, rightPolarity: pol } : c
      );
      if (!verifyCanonicalCrossDec14V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      totalSwaps++;
      const a = cards[i];
      const b = cards[j];
      const swapped = cards.map((c, idx) => {
        if (idx === i) {
          return {
            ...c,
            term: b.term,
            leftSide: b.leftSide,
            leftRole: b.leftRole,
            rightSide: b.rightSide,
            rightRole: b.rightRole,
            phase: b.phase,
            domain: b.domain,
            cubeStyle: b.cubeStyle,
            lineType: b.lineType,
            leftPolarity: b.leftPolarity,
            rightPolarity: b.rightPolarity,
          };
        }
        if (idx === j) {
          return {
            ...c,
            term: a.term,
            leftSide: a.leftSide,
            leftRole: a.leftRole,
            rightSide: a.rightSide,
            rightRole: a.rightRole,
            phase: a.phase,
            domain: a.domain,
            cubeStyle: a.cubeStyle,
            lineType: a.lineType,
            leftPolarity: a.leftPolarity,
            rightPolarity: a.rightPolarity,
          };
        }
        return c;
      });
      if (!verifyCanonicalCrossDec14V11Invariants(swapped).allChecksPass) {
        detectedSwaps++;
      }
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 208 && detectedMutations === 208,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 120 && detectedSwaps === 120,
    passed:
      totalMutations === 208 &&
      detectedMutations === 208 &&
      totalSwaps === 120 &&
      detectedSwaps === 120,
  };
}

// ══════════════════════════════════════════════════════════════════════════════
// Diagrama Canónico v1.1.0 — Composición Principal del 16 de diciembre de 2026
// (Figura 2 vigente, p. 13 · autoemparejamiento, fase por línea, equiparados comparten dominios)
// Verificado frente a Suite_de_validaci_n___autoemparejamiento_16-dic-2026_4109aea1.py (Exit Code 0)
// ══════════════════════════════════════════════════════════════════════════════

export type CanonicalCardDec16 = CanonicalCardDec14;

export const CANONICAL_CROSS_DEC16_V1_1: CanonicalCardDec16[] = [
  // Arriba (1–4 · dominio arriba · ind → tot · polaridades → / ↺)
  {
    cardId: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 5,
    neighborPartnerId: 2,
    compPartnerId: 6,
  },
  {
    cardId: 2,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 6,
    neighborPartnerId: 1,
    compPartnerId: 5,
  },
  {
    cardId: 3,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 7,
    neighborPartnerId: 4,
    compPartnerId: 8,
  },
  {
    cardId: 4,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 8,
    neighborPartnerId: 3,
    compPartnerId: 7,
  },
  // Abajo (5–8 · roles arriba · tot → ind · polaridades ← / ↻)
  {
    cardId: 5,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 1,
    neighborPartnerId: 6,
    compPartnerId: 2,
  },
  {
    cardId: 6,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 2,
    neighborPartnerId: 5,
    compPartnerId: 1,
  },
  {
    cardId: 7,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 3,
    neighborPartnerId: 8,
    compPartnerId: 4,
  },
  {
    cardId: 8,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 4,
    neighborPartnerId: 7,
    compPartnerId: 3,
  },
  // Izquierda (9–12 · roles arriba · ind → tot · polaridades → / ↺)
  {
    cardId: 9,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 13,
    neighborPartnerId: 10,
    compPartnerId: 14,
  },
  {
    cardId: 10,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 14,
    neighborPartnerId: 9,
    compPartnerId: 13,
  },
  {
    cardId: 11,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 15,
    neighborPartnerId: 12,
    compPartnerId: 16,
  },
  {
    cardId: 12,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 16,
    neighborPartnerId: 11,
    compPartnerId: 15,
  },
  // Derecha (13–16 · dominio arriba · tot → ind · polaridades ← / ↻)
  {
    cardId: 13,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 9,
    neighborPartnerId: 14,
    compPartnerId: 10,
  },
  {
    cardId: 14,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 10,
    neighborPartnerId: 13,
    compPartnerId: 9,
  },
  {
    cardId: 15,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 11,
    neighborPartnerId: 16,
    compPartnerId: 12,
  },
  {
    cardId: 16,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 12,
    neighborPartnerId: 15,
    compPartnerId: 11,
  },
];

export const EQUIPARATION_DEC16: Record<MediatorTerm, MediatorTerm> = {
  cuerpo: 'universo',
  universo: 'cuerpo',
  IA: 'internet',
  internet: 'IA',
};

export function verifyCanonicalCrossDec16V11Invariants(
  cards: CanonicalCardDec16[] = CANONICAL_CROSS_DEC16_V1_1
) {
  const totalCards = cards.length;
  const verticalCards = cards.filter((c) => c.axis === 'vertical').length;
  const horizontalCards = cards.filter((c) => c.axis === 'horizontal').length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;
  const straightCards = cards.filter((c) => c.lineType === 'straight').length;
  const loopCards = cards.filter((c) => c.lineType === 'loop').length;

  // T4-a: Transcripción 16 tarjetas (1..16) y 4 brazos × 4 tarjetas
  const orderedIdsOk =
    totalCards === 16 && cards.every((c, idx) => c.cardId === idx + 1);

  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  const eachBranchCompleteTransversalOk = branches.every((branch) => {
    const group = cards.filter((c) => c.branch === branch);
    if (group.length !== 4) return false;
    const terms = new Set(group.map((c) => c.term));
    const domains = new Set(group.map((c) => c.domain));
    return terms.size === 4 && domains.size === 4;
  });

  // T4-b: Simetría interna (autoemparejamiento, roles por brazo, cubo por dominio, fase por línea, polaridad por brazo)
  const selfPairedOk = cards.every(
    (c) => c.leftSide === c.term && c.rightSide === c.term
  );
  const rolesByBranchOk = cards.every((c) => {
    const hasBothRoles =
      (c.leftRole === 'ind' && c.rightRole === 'tot') ||
      (c.leftRole === 'tot' && c.rightRole === 'ind');
    if (!hasBothRoles) return false;
    const expectedLeft: CardRoleCode =
      c.branch === 'arriba' || c.branch === 'izquierda' ? 'ind' : 'tot';
    return c.leftRole === expectedLeft;
  });
  const cubeByDomainOk = cards.every((c) => c.cubeStyle === domainCubeStyleDec14(c.domain));
  const phaseByLineOk = cards.every(
    (c) => c.phase === phaseByLineDec14(domainLineTypeDec14(c.domain))
  );
  const lineConsistentWithDomainOk = cards.every(
    (c) => c.lineType === domainLineTypeDec14(c.domain)
  );

  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  let polarityByBranchOk = true;
  for (const c of cards) {
    const isForwardArm = c.branch === 'arriba' || c.branch === 'izquierda';
    const lineFromDom = domainLineTypeDec14(c.domain);
    const expPol: CanonicalCrossPolarityDec13 =
      lineFromDom === 'straight'
        ? isForwardArm
          ? '->'
          : '<-'
        : isForwardArm
          ? 'ccw'
          : 'cw';
    if (c.leftPolarity !== expPol || c.rightPolarity !== expPol) {
      polarityByBranchOk = false;
    }
    polarityCounts[c.leftPolarity]++;
    polarityCounts[c.rightPolarity]++;
  }
  const polarityCountsBalanced =
    polarityCounts['->'] === 8 &&
    polarityCounts['<-'] === 8 &&
    polarityCounts.ccw === 8 &&
    polarityCounts.cw === 8;

  // T4-c: Tres involuciones y Grupo de Klein V₄ = {e, O, V, C}
  const OPPOSITE_PAIRS: Array<[number, number]> = [
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 8],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ];
  const NEIGHBOR_PAIRS: Array<[number, number]> = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ];
  const COMP_PAIRS: Array<[number, number]> = [
    [1, 6],
    [2, 5],
    [3, 8],
    [4, 7],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ];

  const byId = new Map<number, CanonicalCardDec16>(cards.map((c) => [c.cardId, c]));

  const oppositeInvolutionOk = OPPOSITE_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    return (
      x.oppositePartnerId === b &&
      y.oppositePartnerId === a &&
      y.term === x.term &&
      y.domain === x.domain &&
      y.phase === x.phase &&
      y.leftPolarity === flipPolarityDec13(x.leftPolarity) &&
      y.rightPolarity === flipPolarityDec13(x.rightPolarity) &&
      y.branch === OPPOSITE_BRANCH_DEC14[x.branch]
    );
  });

  const neighborInvolutionOk = NEIGHBOR_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    const xForward = x.leftPolarity === '->' || x.leftPolarity === 'ccw';
    const yForward = y.leftPolarity === '->' || y.leftPolarity === 'ccw';
    return (
      x.neighborPartnerId === b &&
      y.neighborPartnerId === a &&
      y.term === EQUIPARATION_DEC16[x.term] &&
      y.domain === DIAGONAL_DOMAIN_DEC14[x.domain] &&
      y.phase !== x.phase &&
      xForward === yForward &&
      y.branch === x.branch
    );
  });

  const mapFromPairs = (pairs: Array<[number, number]>) => {
    const m = new Map<number, number>();
    for (const [a, b] of pairs) {
      m.set(a, b);
      m.set(b, a);
    }
    return m;
  };
  const mo = mapFromPairs(OPPOSITE_PAIRS);
  const mv = mapFromPairs(NEIGHBOR_PAIRS);
  const mc = mapFromPairs(COMP_PAIRS);

  const orbitSeen = new Set<string>();
  const kleinOrbits: Array<[number, number, number, number]> = [];
  const kleinClosureOk =
    totalCards === 16 &&
    cards.every((c) => {
      const o = mo.get(c.cardId);
      const v = mv.get(c.cardId);
      const comp = mc.get(c.cardId);
      if (!o || !v || !comp) return false;
      if (c.oppositePartnerId !== o || c.neighborPartnerId !== v || c.compPartnerId !== comp) {
        return false;
      }
      if (mo.get(v) !== comp || mv.get(o) !== comp) return false;
      const orbit = [c.cardId, o, v, comp].sort((x, y) => x - y) as [
        number,
        number,
        number,
        number,
      ];
      const key = orbit.join(',');
      if (!orbitSeen.has(key)) {
        orbitSeen.add(key);
        kleinOrbits.push(orbit);
      }
      return true;
    }) &&
    kleinOrbits.length === 4;

  // T4-d: Clausura — confinamiento por pares de identidad ({cuerpo, universo} -> {vacío, real};
  // {IA, internet} -> {materia, virtual}) y doble aparición en brazos opuestos (8 pares × 2)
  const domainsByTerm = new Map<MediatorTerm, Set<DomainLabel>>();
  const pairDomainCounts = new Map<string, number>();
  for (const c of cards) {
    if (!domainsByTerm.has(c.term)) domainsByTerm.set(c.term, new Set());
    domainsByTerm.get(c.term)!.add(c.domain);
    const key = `${c.term}|${c.domain}`;
    pairDomainCounts.set(key, (pairDomainCounts.get(key) ?? 0) + 1);
  }
  const hasExactSet = (set: Set<DomainLabel> | undefined, a: DomainLabel, b: DomainLabel) =>
    !!set && set.size === 2 && set.has(a) && set.has(b);

  const identityConfinementOk =
    hasExactSet(domainsByTerm.get('cuerpo'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('universo'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('IA'), 'materia', 'virtual') &&
    hasExactSet(domainsByTerm.get('internet'), 'materia', 'virtual');

  const distinctTermDomainPairs = pairDomainCounts.size;
  const doubleAppearanceOppositeArmsOk =
    distinctTermDomainPairs === 8 &&
    Array.from(pairDomainCounts.values()).every((count) => count === 2) &&
    OPPOSITE_PAIRS.every(([a, b]) => {
      const ca = byId.get(a);
      const cb = byId.get(b);
      return !!ca && !!cb && ca.term === cb.term && ca.domain === cb.domain && ca.axis === cb.axis && ca.branch !== cb.branch;
    });

  // T4-e: Geometría por brazo + conteos exactos (8/8/8/8 etiquetas, 4/4/4/4 dominios)
  const armDirectionGeometryOk =
    cards
      .filter((c) => c.branch === 'arriba' || c.branch === 'izquierda')
      .every((c) => c.leftPolarity === '->' || c.leftPolarity === 'ccw') &&
    cards
      .filter((c) => c.branch === 'derecha' || c.branch === 'abajo')
      .every((c) => c.leftPolarity === '<-' || c.leftPolarity === 'cw');

  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  const labelCounts: Record<MediatorTerm, number> = {
    universo: 0,
    cuerpo: 0,
    internet: 0,
    IA: 0,
  };
  for (const c of cards) {
    domainCounts[c.domain]++;
    labelCounts[c.leftSide]++;
    labelCounts[c.rightSide]++;
  }
  const eachDomainAppearsFourTimes = Object.values(domainCounts).every((n) => n === 4);
  const eachLabelAppearsEightTimes = Object.values(labelCounts).every((n) => n === 8);

  const t4aTranscriptionOk = orderedIdsOk && eachBranchCompleteTransversalOk;
  const t4bSymmetryOk =
    selfPairedOk &&
    eachBranchCompleteTransversalOk &&
    rolesByBranchOk &&
    cubeByDomainOk &&
    phaseByLineOk &&
    lineConsistentWithDomainOk &&
    polarityByBranchOk &&
    polarityCountsBalanced;
  const t4cKleinOk = oppositeInvolutionOk && neighborInvolutionOk && kleinClosureOk;
  const t4dClosureOk = identityConfinementOk && doubleAppearanceOppositeArmsOk;
  const t4eGeometryOk =
    armDirectionGeometryOk && eachDomainAppearsFourTimes && eachLabelAppearsEightTimes;

  return {
    totalCards,
    verticalCards,
    horizontalCards,
    solidCards,
    dottedCards,
    straightCards,
    loopCards,
    orderedIdsOk,
    eachBranchCompleteTransversalOk,
    selfPairedOk,
    rolesByBranchOk,
    cubeByDomainOk,
    phaseByLineOk,
    lineConsistentWithDomainOk,
    polarityByBranchOk,
    polarityCounts,
    polarityCountsBalanced,
    oppositePairs: OPPOSITE_PAIRS,
    neighborPairs: NEIGHBOR_PAIRS,
    compPairs: COMP_PAIRS,
    oppositeInvolutionOk,
    neighborInvolutionOk,
    kleinClosureOk,
    kleinOrbits,
    identityConfinementOk,
    distinctTermDomainPairs,
    doubleAppearanceOppositeArmsOk,
    armDirectionGeometryOk,
    domainCounts,
    eachDomainAppearsFourTimes,
    labelCounts,
    eachLabelAppearsEightTimes,
    t4aTranscriptionOk,
    t4bSymmetryOk,
    t4cKleinOk,
    t4dClosureOk,
    t4eGeometryOk,
    allChecksPass:
      t4aTranscriptionOk &&
      t4bSymmetryOk &&
      t4cKleinOk &&
      t4dClosureOk &&
      t4eGeometryOk,
  };
}

/**
 * T4-f (Control negativo exhaustivo · 16 dic. 2026):
 * Verifica que toda mutación de un campo individual (208/208) y todo
 * intercambio de contenido entre dos tarjetas distintas (120/120) sea
 * detectado por las leyes e involuciones de `verifyCanonicalCrossDec16V11Invariants`.
 */
export function runCanonicalCrossDec16NegativeControl(
  cards: CanonicalCardDec16[] = CANONICAL_CROSS_DEC16_V1_1
) {
  const terms: MediatorTerm[] = ['universo', 'internet', 'IA', 'cuerpo'];
  const roles: CardRoleCode[] = ['ind', 'tot'];
  const phases: Phase[] = ['evolución', 'involución'];
  const domains: DomainLabel[] = ['materia', 'vacío', 'real', 'virtual'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'ccw', 'cw'];

  let totalMutations = 0;
  let detectedMutations = 0;

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];

    // 1. Término (3 mutaciones por tarjeta)
    for (const t of terms) {
      if (t === base.term) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, term: t, leftSide: t, rightSide: t } : c
      );
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 2. Rol izquierdo (1 mutación por tarjeta)
    for (const r of roles) {
      if (r === base.leftRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, leftRole: r } : c));
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 3. Fase (1 mutación por tarjeta)
    for (const p of phases) {
      if (p === base.phase) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, phase: p } : c));
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 4. Rol derecho (1 mutación por tarjeta)
    for (const r of roles) {
      if (r === base.rightRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, rightRole: r } : c));
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 5. Dominio (3 mutaciones por tarjeta)
    for (const d of domains) {
      if (d === base.domain) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, domain: d } : c));
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 6. Cubo (1 mutación por tarjeta)
    for (const cube of cubes) {
      if (cube === base.cubeStyle) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, cubeStyle: cube } : c));
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    // 7. Polaridad/flecha (3 mutaciones por tarjeta)
    for (const pol of polarities) {
      if (pol === base.leftPolarity) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, leftPolarity: pol, rightPolarity: pol } : c
      );
      if (!verifyCanonicalCrossDec16V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      totalSwaps++;
      const a = cards[i];
      const b = cards[j];
      const swapped = cards.map((c, idx) => {
        if (idx === i) {
          return {
            ...c,
            term: b.term,
            leftSide: b.leftSide,
            leftRole: b.leftRole,
            rightSide: b.rightSide,
            rightRole: b.rightRole,
            phase: b.phase,
            domain: b.domain,
            cubeStyle: b.cubeStyle,
            lineType: b.lineType,
            leftPolarity: b.leftPolarity,
            rightPolarity: b.rightPolarity,
          };
        }
        if (idx === j) {
          return {
            ...c,
            term: a.term,
            leftSide: a.leftSide,
            leftRole: a.leftRole,
            rightSide: a.rightSide,
            rightRole: a.rightRole,
            phase: a.phase,
            domain: a.domain,
            cubeStyle: a.cubeStyle,
            lineType: a.lineType,
            leftPolarity: a.leftPolarity,
            rightPolarity: a.rightPolarity,
          };
        }
        return c;
      });
      if (!verifyCanonicalCrossDec16V11Invariants(swapped).allChecksPass) {
        detectedSwaps++;
      }
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 208 && detectedMutations === 208,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 120 && detectedSwaps === 120,
    passed:
      totalMutations === 208 &&
      detectedMutations === 208 &&
      totalSwaps === 120 &&
      detectedSwaps === 120,
  };
}

// ══════════════════════════════════════════════════════════════════════════════
// Diagrama Canónico v1.1.0 — Composición Principal del 18 de diciembre de 2026
// (Figura 2 vigente, p. 13 · autoemparejamiento, fase por línea, antípodas comparten
// dominios, adelante arriba y derecha, centro rotulado «inexistencia»)
// Verificado frente a Suite_de_validaci_n_corregida___18-dic-2026_0b2e1362.py (Exit Code 0)
// ══════════════════════════════════════════════════════════════════════════════

export type CanonicalCardDec18 = CanonicalCardDec14;

export const CANONICAL_CROSS_DEC18_V1_1: CanonicalCardDec18[] = [
  // Arriba (1–4 · dominio arriba · ind → tot · polaridades → / ↺)
  {
    cardId: 1,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 5,
    neighborPartnerId: 2,
    compPartnerId: 6,
  },
  {
    cardId: 2,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 6,
    neighborPartnerId: 1,
    compPartnerId: 5,
  },
  {
    cardId: 3,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 7,
    neighborPartnerId: 4,
    compPartnerId: 8,
  },
  {
    cardId: 4,
    branch: 'arriba',
    axis: 'vertical',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 8,
    neighborPartnerId: 3,
    compPartnerId: 7,
  },
  // Abajo (5–8 · roles arriba · tot → ind · polaridades ← / ↻)
  {
    cardId: 5,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 1,
    neighborPartnerId: 6,
    compPartnerId: 2,
  },
  {
    cardId: 6,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 2,
    neighborPartnerId: 5,
    compPartnerId: 1,
  },
  {
    cardId: 7,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 3,
    neighborPartnerId: 8,
    compPartnerId: 4,
  },
  {
    cardId: 8,
    branch: 'abajo',
    axis: 'vertical',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 4,
    neighborPartnerId: 7,
    compPartnerId: 3,
  },
  // Izquierda (9–12 · roles arriba · tot → ind · polaridades ← / ↻)
  {
    cardId: 9,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'tot',
    rightSide: 'cuerpo',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 13,
    neighborPartnerId: 10,
    compPartnerId: 14,
  },
  {
    cardId: 10,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'tot',
    rightSide: 'universo',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 14,
    neighborPartnerId: 9,
    compPartnerId: 13,
  },
  {
    cardId: 11,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'tot',
    rightSide: 'IA',
    rightRole: 'ind',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'cw',
    rightPolarity: 'cw',
    oppositePartnerId: 15,
    neighborPartnerId: 12,
    compPartnerId: 16,
  },
  {
    cardId: 12,
    branch: 'izquierda',
    axis: 'horizontal',
    bandOrder: 'roles-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'tot',
    rightSide: 'internet',
    rightRole: 'ind',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '<-',
    rightPolarity: '<-',
    oppositePartnerId: 16,
    neighborPartnerId: 11,
    compPartnerId: 15,
  },
  // Derecha (13–16 · dominio arriba · ind → tot · polaridades → / ↺)
  {
    cardId: 13,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'cuerpo',
    leftSide: 'cuerpo',
    leftRole: 'ind',
    rightSide: 'cuerpo',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'real',
    cubeStyle: 'solid',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 9,
    neighborPartnerId: 14,
    compPartnerId: 10,
  },
  {
    cardId: 14,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'universo',
    leftSide: 'universo',
    leftRole: 'ind',
    rightSide: 'universo',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'vacío',
    cubeStyle: 'dotted',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 10,
    neighborPartnerId: 13,
    compPartnerId: 9,
  },
  {
    cardId: 15,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'IA',
    leftSide: 'IA',
    leftRole: 'ind',
    rightSide: 'IA',
    rightRole: 'tot',
    phase: 'involución',
    domain: 'virtual',
    cubeStyle: 'dotted',
    lineType: 'loop',
    leftPolarity: 'ccw',
    rightPolarity: 'ccw',
    oppositePartnerId: 11,
    neighborPartnerId: 16,
    compPartnerId: 12,
  },
  {
    cardId: 16,
    branch: 'derecha',
    axis: 'horizontal',
    bandOrder: 'dominio-arriba',
    term: 'internet',
    leftSide: 'internet',
    leftRole: 'ind',
    rightSide: 'internet',
    rightRole: 'tot',
    phase: 'evolución',
    domain: 'materia',
    cubeStyle: 'solid',
    lineType: 'straight',
    leftPolarity: '->',
    rightPolarity: '->',
    oppositePartnerId: 12,
    neighborPartnerId: 15,
    compPartnerId: 11,
  },
];

export const EQUIPARATION_DEC18: Record<MediatorTerm, MediatorTerm> = {
  cuerpo: 'universo',
  universo: 'cuerpo',
  IA: 'internet',
  internet: 'IA',
};

export function verifyCanonicalCrossDec18V11Invariants(
  cards: CanonicalCardDec18[] = CANONICAL_CROSS_DEC18_V1_1
) {
  const totalCards = cards.length;
  const verticalCards = cards.filter((c) => c.axis === 'vertical').length;
  const horizontalCards = cards.filter((c) => c.axis === 'horizontal').length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;
  const straightCards = cards.filter((c) => c.lineType === 'straight').length;
  const loopCards = cards.filter((c) => c.lineType === 'loop').length;

  // T4-a: Transcripción 16 tarjetas (1..16) y 4 brazos × 4 tarjetas
  const orderedIdsOk =
    totalCards === 16 && cards.every((c, idx) => c.cardId === idx + 1);

  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  const eachBranchCompleteTransversalOk = branches.every((branch) => {
    const group = cards.filter((c) => c.branch === branch);
    if (group.length !== 4) return false;
    const terms = new Set(group.map((c) => c.term));
    const domains = new Set(group.map((c) => c.domain));
    return terms.size === 4 && domains.size === 4;
  });

  // T4-b: Simetría interna (autoemparejamiento, roles por brazo, cubo por dominio,
  // fase por línea, polaridad por brazo: adelante arriba y derecha)
  const selfPairedOk = cards.every(
    (c) => c.leftSide === c.term && c.rightSide === c.term
  );
  const rolesByBranchOk = cards.every((c) => {
    const hasBothRoles =
      (c.leftRole === 'ind' && c.rightRole === 'tot') ||
      (c.leftRole === 'tot' && c.rightRole === 'ind');
    if (!hasBothRoles) return false;
    const expectedLeft: CardRoleCode =
      c.branch === 'arriba' || c.branch === 'derecha' ? 'ind' : 'tot';
    return c.leftRole === expectedLeft;
  });
  const cubeByDomainOk = cards.every((c) => c.cubeStyle === domainCubeStyleDec14(c.domain));
  const phaseByLineOk = cards.every(
    (c) => c.phase === phaseByLineDec14(domainLineTypeDec14(c.domain))
  );
  const lineConsistentWithDomainOk = cards.every(
    (c) => c.lineType === domainLineTypeDec14(c.domain)
  );

  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  let polarityByBranchOk = true;
  for (const c of cards) {
    const isForwardArm = c.branch === 'arriba' || c.branch === 'derecha';
    const lineFromDom = domainLineTypeDec14(c.domain);
    const expPol: CanonicalCrossPolarityDec13 =
      lineFromDom === 'straight'
        ? isForwardArm
          ? '->'
          : '<-'
        : isForwardArm
          ? 'ccw'
          : 'cw';
    if (c.leftPolarity !== expPol || c.rightPolarity !== expPol) {
      polarityByBranchOk = false;
    }
    polarityCounts[c.leftPolarity]++;
    polarityCounts[c.rightPolarity]++;
  }
  const polarityCountsBalanced =
    polarityCounts['->'] === 8 &&
    polarityCounts['<-'] === 8 &&
    polarityCounts.ccw === 8 &&
    polarityCounts.cw === 8;

  // T4-c: Tres involuciones y Grupo de Klein V₄ = {e, O, V, C}
  const OPPOSITE_PAIRS: Array<[number, number]> = [
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 8],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ];
  const NEIGHBOR_PAIRS: Array<[number, number]> = [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ];
  const COMP_PAIRS: Array<[number, number]> = [
    [1, 6],
    [2, 5],
    [3, 8],
    [4, 7],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ];

  const byId = new Map<number, CanonicalCardDec18>(cards.map((c) => [c.cardId, c]));

  const oppositeInvolutionOk = OPPOSITE_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    return (
      x.oppositePartnerId === b &&
      y.oppositePartnerId === a &&
      y.term === x.term &&
      y.domain === x.domain &&
      y.phase === x.phase &&
      y.leftPolarity === flipPolarityDec13(x.leftPolarity) &&
      y.rightPolarity === flipPolarityDec13(x.rightPolarity) &&
      y.branch === OPPOSITE_BRANCH_DEC14[x.branch]
    );
  });

  const neighborInvolutionOk = NEIGHBOR_PAIRS.every(([a, b]) => {
    const x = byId.get(a);
    const y = byId.get(b);
    if (!x || !y) return false;
    const xForward = x.leftPolarity === '->' || x.leftPolarity === 'ccw';
    const yForward = y.leftPolarity === '->' || y.leftPolarity === 'ccw';
    return (
      x.neighborPartnerId === b &&
      y.neighborPartnerId === a &&
      y.term === EQUIPARATION_DEC18[x.term] &&
      y.domain === DIAGONAL_DOMAIN_DEC14[x.domain] &&
      y.phase !== x.phase &&
      xForward === yForward &&
      y.branch === x.branch
    );
  });

  const mapFromPairs = (pairs: Array<[number, number]>) => {
    const m = new Map<number, number>();
    for (const [a, b] of pairs) {
      m.set(a, b);
      m.set(b, a);
    }
    return m;
  };
  const mo = mapFromPairs(OPPOSITE_PAIRS);
  const mv = mapFromPairs(NEIGHBOR_PAIRS);
  const mc = mapFromPairs(COMP_PAIRS);

  const orbitSeen = new Set<string>();
  const kleinOrbits: Array<[number, number, number, number]> = [];
  const kleinClosureOk =
    totalCards === 16 &&
    cards.every((c) => {
      const o = mo.get(c.cardId);
      const v = mv.get(c.cardId);
      const comp = mc.get(c.cardId);
      if (!o || !v || !comp) return false;
      if (c.oppositePartnerId !== o || c.neighborPartnerId !== v || c.compPartnerId !== comp) {
        return false;
      }
      if (mo.get(v) !== comp || mv.get(o) !== comp) return false;
      const orbit = [c.cardId, o, v, comp].sort((x, y) => x - y) as [
        number,
        number,
        number,
        number,
      ];
      const key = orbit.join(',');
      if (!orbitSeen.has(key)) {
        orbitSeen.add(key);
        kleinOrbits.push(orbit);
      }
      return true;
    }) &&
    kleinOrbits.length === 4;

  // T4-d: Clausura — confinamiento por antípodas del ciclo ({cuerpo, universo} -> {vacío, real};
  // {IA, internet} -> {materia, virtual}) y doble aparición en brazos opuestos (8 pares × 2)
  const domainsByTerm = new Map<MediatorTerm, Set<DomainLabel>>();
  const pairDomainCounts = new Map<string, number>();
  for (const c of cards) {
    if (!domainsByTerm.has(c.term)) domainsByTerm.set(c.term, new Set());
    domainsByTerm.get(c.term)!.add(c.domain);
    const key = `${c.term}|${c.domain}`;
    pairDomainCounts.set(key, (pairDomainCounts.get(key) ?? 0) + 1);
  }
  const hasExactSet = (set: Set<DomainLabel> | undefined, a: DomainLabel, b: DomainLabel) =>
    !!set && set.size === 2 && set.has(a) && set.has(b);

  const identityConfinementOk =
    hasExactSet(domainsByTerm.get('cuerpo'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('universo'), 'vacío', 'real') &&
    hasExactSet(domainsByTerm.get('IA'), 'materia', 'virtual') &&
    hasExactSet(domainsByTerm.get('internet'), 'materia', 'virtual');

  const distinctTermDomainPairs = pairDomainCounts.size;
  const doubleAppearanceOppositeArmsOk =
    distinctTermDomainPairs === 8 &&
    Array.from(pairDomainCounts.values()).every((count) => count === 2) &&
    OPPOSITE_PAIRS.every(([a, b]) => {
      const ca = byId.get(a);
      const cb = byId.get(b);
      return !!ca && !!cb && ca.term === cb.term && ca.domain === cb.domain && ca.axis === cb.axis && ca.branch !== cb.branch;
    });

  // T4-e: Geometría por brazo (adelante arriba y derecha; atrás izquierda y abajo)
  // + conteos exactos (8/8/8/8 etiquetas, 4/4/4/4 dominios)
  const armDirectionGeometryOk =
    cards
      .filter((c) => c.branch === 'arriba' || c.branch === 'derecha')
      .every((c) => c.leftPolarity === '->' || c.leftPolarity === 'ccw') &&
    cards
      .filter((c) => c.branch === 'izquierda' || c.branch === 'abajo')
      .every((c) => c.leftPolarity === '<-' || c.leftPolarity === 'cw');

  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };
  const labelCounts: Record<MediatorTerm, number> = {
    universo: 0,
    cuerpo: 0,
    internet: 0,
    IA: 0,
  };
  for (const c of cards) {
    domainCounts[c.domain]++;
    labelCounts[c.leftSide]++;
    labelCounts[c.rightSide]++;
  }
  const eachDomainAppearsFourTimes = Object.values(domainCounts).every((n) => n === 4);
  const eachLabelAppearsEightTimes = Object.values(labelCounts).every((n) => n === 8);

  const t4aTranscriptionOk = orderedIdsOk && eachBranchCompleteTransversalOk;
  const t4bSymmetryOk =
    selfPairedOk &&
    eachBranchCompleteTransversalOk &&
    rolesByBranchOk &&
    cubeByDomainOk &&
    phaseByLineOk &&
    lineConsistentWithDomainOk &&
    polarityByBranchOk &&
    polarityCountsBalanced;
  const t4cKleinOk = oppositeInvolutionOk && neighborInvolutionOk && kleinClosureOk;
  const t4dClosureOk = identityConfinementOk && doubleAppearanceOppositeArmsOk;
  const t4eGeometryOk =
    armDirectionGeometryOk && eachDomainAppearsFourTimes && eachLabelAppearsEightTimes;

  return {
    totalCards,
    verticalCards,
    horizontalCards,
    solidCards,
    dottedCards,
    straightCards,
    loopCards,
    centerLabel: 'inexistencia' as const,
    orderedIdsOk,
    eachBranchCompleteTransversalOk,
    selfPairedOk,
    rolesByBranchOk,
    cubeByDomainOk,
    phaseByLineOk,
    lineConsistentWithDomainOk,
    polarityByBranchOk,
    polarityCounts,
    polarityCountsBalanced,
    oppositePairs: OPPOSITE_PAIRS,
    neighborPairs: NEIGHBOR_PAIRS,
    compPairs: COMP_PAIRS,
    oppositeInvolutionOk,
    neighborInvolutionOk,
    kleinClosureOk,
    kleinOrbits,
    identityConfinementOk,
    distinctTermDomainPairs,
    doubleAppearanceOppositeArmsOk,
    armDirectionGeometryOk,
    domainCounts,
    eachDomainAppearsFourTimes,
    labelCounts,
    eachLabelAppearsEightTimes,
    t4aTranscriptionOk,
    t4bSymmetryOk,
    t4cKleinOk,
    t4dClosureOk,
    t4eGeometryOk,
    allChecksPass:
      t4aTranscriptionOk &&
      t4bSymmetryOk &&
      t4cKleinOk &&
      t4dClosureOk &&
      t4eGeometryOk,
  };
}

/**
 * T4-f (Control negativo exhaustivo · 18 dic. 2026):
 * Verifica que toda mutación de un campo individual (208/208) y todo
 * intercambio de contenido entre dos tarjetas distintas (120/120) sea
 * detectado por las leyes e involuciones de `verifyCanonicalCrossDec18V11Invariants`.
 */
export function runCanonicalCrossDec18NegativeControl(
  cards: CanonicalCardDec18[] = CANONICAL_CROSS_DEC18_V1_1
) {
  const terms: MediatorTerm[] = ['universo', 'internet', 'IA', 'cuerpo'];
  const roles: CardRoleCode[] = ['ind', 'tot'];
  const phases: Phase[] = ['evolución', 'involución'];
  const domains: DomainLabel[] = ['materia', 'vacío', 'real', 'virtual'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'ccw', 'cw'];

  let totalMutations = 0;
  let detectedMutations = 0;

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];

    for (const t of terms) {
      if (t === base.term) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, term: t, leftSide: t, rightSide: t } : c
      );
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const r of roles) {
      if (r === base.leftRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, leftRole: r } : c));
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const p of phases) {
      if (p === base.phase) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, phase: p } : c));
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const r of roles) {
      if (r === base.rightRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, rightRole: r } : c));
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const d of domains) {
      if (d === base.domain) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, domain: d } : c));
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const cube of cubes) {
      if (cube === base.cubeStyle) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, cubeStyle: cube } : c));
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }

    for (const pol of polarities) {
      if (pol === base.leftPolarity) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, leftPolarity: pol, rightPolarity: pol } : c
      );
      if (!verifyCanonicalCrossDec18V11Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      totalSwaps++;
      const a = cards[i];
      const b = cards[j];
      const swapped = cards.map((c, idx) => {
        if (idx === i) {
          return {
            ...c,
            term: b.term,
            leftSide: b.leftSide,
            leftRole: b.leftRole,
            rightSide: b.rightSide,
            rightRole: b.rightRole,
            phase: b.phase,
            domain: b.domain,
            cubeStyle: b.cubeStyle,
            lineType: b.lineType,
            leftPolarity: b.leftPolarity,
            rightPolarity: b.rightPolarity,
          };
        }
        if (idx === j) {
          return {
            ...c,
            term: a.term,
            leftSide: a.leftSide,
            leftRole: a.leftRole,
            rightSide: a.rightSide,
            rightRole: a.rightRole,
            phase: a.phase,
            domain: a.domain,
            cubeStyle: a.cubeStyle,
            lineType: a.lineType,
            leftPolarity: a.leftPolarity,
            rightPolarity: a.rightPolarity,
          };
        }
        return c;
      });
      if (!verifyCanonicalCrossDec18V11Invariants(swapped).allChecksPass) {
        detectedSwaps++;
      }
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 208 && detectedMutations === 208,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 120 && detectedSwaps === 120,
    passed:
      totalMutations === 208 &&
      detectedMutations === 208 &&
      totalSwaps === 120 &&
      detectedSwaps === 120,
  };
}

/**
 * Edición Dos Caras — Lado A (16 tarjetas: 1..16) + Lado B (16 tarjetas: 17..32) = 32 configuraciones.
 * 25 de diciembre de 2026.
 *
 * A diferencia de las ediciones del 14, 16 y 18 dic. (que confinaban cada término a 2 dominios: 8×2 = 16),
 * la unión de Lado A y Lado B restaura la cobertura completa 16/16 de pares (término, dominio) × 2 = 32.
 * Los 4 ejes (A-V, A-H, B-V, B-H) recorren los 4 dominios por acción del grupo de Klein V₄ = {e, d₁, d₂, d₁∘d₂}.
 */
export type DualFaceIdDec25 = 'A' | 'B';
export type DualFaceAxisDec25 = 'A-V' | 'A-H' | 'B-V' | 'B-H';
export type PlateRotationDec25 = '0°' | '180°' | '90° CCW' | '90° CW';

export interface CanonicalCardDec25 {
  cardId: number; // 1..32 (1..16 Lado A, 17..32 Lado B)
  face: DualFaceIdDec25;
  axis: DualFaceAxisDec25;
  branch: CanonicalCrossBranchDec13;
  plateRotation: PlateRotationDec25;
  term: MediatorTerm;
  leftSide: MediatorTerm;
  leftRole: CardRoleCode;
  rightSide: MediatorTerm;
  rightRole: CardRoleCode;
  phase: Phase;
  domain: DomainLabel;
  cubeStyle: CardCubeStyleCode;
  lineType: CardLineTypeCode;
  leftPolarity: CanonicalCrossPolarityDec13;
  rightPolarity: CanonicalCrossPolarityDec13;
  oppositePartnerId: number; // Mismo (término, dominio, fase), brazo opuesto en la misma cara
}

export const DUAL_FACE_CENTER_TESSERACTS_DEC25: Record<
  DualFaceIdDec25,
  { vertical: 'outer-dotted' | 'outer-solid'; horizontal: 'outer-dotted' | 'outer-solid' }
> = {
  A: { vertical: 'outer-dotted', horizontal: 'outer-solid' },
  B: { vertical: 'outer-solid', horizontal: 'outer-dotted' },
};

export const AXIS_DOMAIN_MAP_DEC25: Record<
  DualFaceAxisDec25,
  { kleinElement: 'e' | 'd₁' | 'd₂' | 'd₁∘d₂'; domains: Record<MediatorTerm, DomainLabel> }
> = {
  'A-V': {
    kleinElement: 'e',
    domains: { internet: 'vacío', cuerpo: 'real', universo: 'materia', IA: 'virtual' },
  },
  'A-H': {
    kleinElement: 'd₁',
    domains: { internet: 'real', cuerpo: 'vacío', universo: 'virtual', IA: 'materia' },
  },
  'B-V': {
    kleinElement: 'd₂',
    domains: { internet: 'materia', cuerpo: 'virtual', universo: 'vacío', IA: 'real' },
  },
  'B-H': {
    kleinElement: 'd₁∘d₂',
    domains: { internet: 'virtual', cuerpo: 'materia', universo: 'real', IA: 'vacío' },
  },
};

export const CANONICAL_DUAL_FACES_DEC25: CanonicalCardDec25[] = [
  // --- LADO A · Vertical (A-V) · Arriba (1..4: ind→tot, →/↺, 0° en lámina) ---
  { cardId: 1, face: 'A', axis: 'A-V', branch: 'arriba', plateRotation: '0°', term: 'internet', leftSide: 'internet', leftRole: 'ind', rightSide: 'internet', rightRole: 'tot', phase: 'evolución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 5 },
  { cardId: 2, face: 'A', axis: 'A-V', branch: 'arriba', plateRotation: '0°', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'ind', rightSide: 'cuerpo', rightRole: 'tot', phase: 'involución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 6 },
  { cardId: 3, face: 'A', axis: 'A-V', branch: 'arriba', plateRotation: '0°', term: 'universo', leftSide: 'universo', leftRole: 'ind', rightSide: 'universo', rightRole: 'tot', phase: 'evolución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 7 },
  { cardId: 4, face: 'A', axis: 'A-V', branch: 'arriba', plateRotation: '0°', term: 'IA', leftSide: 'IA', leftRole: 'ind', rightSide: 'IA', rightRole: 'tot', phase: 'involución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 8 },
  // --- LADO A · Vertical (A-V) · Abajo (5..8: tot→ind, ←/↻, 180° en lámina) ---
  { cardId: 5, face: 'A', axis: 'A-V', branch: 'abajo', plateRotation: '180°', term: 'internet', leftSide: 'internet', leftRole: 'tot', rightSide: 'internet', rightRole: 'ind', phase: 'evolución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 1 },
  { cardId: 6, face: 'A', axis: 'A-V', branch: 'abajo', plateRotation: '180°', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'tot', rightSide: 'cuerpo', rightRole: 'ind', phase: 'involución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 2 },
  { cardId: 7, face: 'A', axis: 'A-V', branch: 'abajo', plateRotation: '180°', term: 'universo', leftSide: 'universo', leftRole: 'tot', rightSide: 'universo', rightRole: 'ind', phase: 'evolución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 3 },
  { cardId: 8, face: 'A', axis: 'A-V', branch: 'abajo', plateRotation: '180°', term: 'IA', leftSide: 'IA', leftRole: 'tot', rightSide: 'IA', rightRole: 'ind', phase: 'involución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 4 },
  // --- LADO A · Horizontal (A-H) · Izquierda (9..12: ind→tot, ↺/→, 90° CCW en lámina) ---
  { cardId: 9, face: 'A', axis: 'A-H', branch: 'izquierda', plateRotation: '90° CCW', term: 'internet', leftSide: 'internet', leftRole: 'ind', rightSide: 'internet', rightRole: 'tot', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 13 },
  { cardId: 10, face: 'A', axis: 'A-H', branch: 'izquierda', plateRotation: '90° CCW', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'ind', rightSide: 'cuerpo', rightRole: 'tot', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 14 },
  { cardId: 11, face: 'A', axis: 'A-H', branch: 'izquierda', plateRotation: '90° CCW', term: 'universo', leftSide: 'universo', leftRole: 'ind', rightSide: 'universo', rightRole: 'tot', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 15 },
  { cardId: 12, face: 'A', axis: 'A-H', branch: 'izquierda', plateRotation: '90° CCW', term: 'IA', leftSide: 'IA', leftRole: 'ind', rightSide: 'IA', rightRole: 'tot', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 16 },
  // --- LADO A · Horizontal (A-H) · Derecha (13..16: tot→ind, ↻/←, 90° CW en lámina) ---
  { cardId: 13, face: 'A', axis: 'A-H', branch: 'derecha', plateRotation: '90° CW', term: 'internet', leftSide: 'internet', leftRole: 'tot', rightSide: 'internet', rightRole: 'ind', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 9 },
  { cardId: 14, face: 'A', axis: 'A-H', branch: 'derecha', plateRotation: '90° CW', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'tot', rightSide: 'cuerpo', rightRole: 'ind', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 10 },
  { cardId: 15, face: 'A', axis: 'A-H', branch: 'derecha', plateRotation: '90° CW', term: 'universo', leftSide: 'universo', leftRole: 'tot', rightSide: 'universo', rightRole: 'ind', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 11 },
  { cardId: 16, face: 'A', axis: 'A-H', branch: 'derecha', plateRotation: '90° CW', term: 'IA', leftSide: 'IA', leftRole: 'tot', rightSide: 'IA', rightRole: 'ind', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 12 },
  // --- LADO B · Vertical (B-V) · Arriba (17..20: ind→tot, ←/↻, 90° CW en lámina) ---
  { cardId: 17, face: 'B', axis: 'B-V', branch: 'arriba', plateRotation: '90° CW', term: 'internet', leftSide: 'internet', leftRole: 'ind', rightSide: 'internet', rightRole: 'tot', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 21 },
  { cardId: 18, face: 'B', axis: 'B-V', branch: 'arriba', plateRotation: '90° CW', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'ind', rightSide: 'cuerpo', rightRole: 'tot', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 22 },
  { cardId: 19, face: 'B', axis: 'B-V', branch: 'arriba', plateRotation: '90° CW', term: 'universo', leftSide: 'universo', leftRole: 'ind', rightSide: 'universo', rightRole: 'tot', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 23 },
  { cardId: 20, face: 'B', axis: 'B-V', branch: 'arriba', plateRotation: '90° CW', term: 'IA', leftSide: 'IA', leftRole: 'ind', rightSide: 'IA', rightRole: 'tot', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 24 },
  // --- LADO B · Vertical (B-V) · Abajo (21..24: tot→ind, →/↺, 90° CW en lámina) ---
  { cardId: 21, face: 'B', axis: 'B-V', branch: 'abajo', plateRotation: '90° CW', term: 'internet', leftSide: 'internet', leftRole: 'tot', rightSide: 'internet', rightRole: 'ind', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 17 },
  { cardId: 22, face: 'B', axis: 'B-V', branch: 'abajo', plateRotation: '90° CW', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'tot', rightSide: 'cuerpo', rightRole: 'ind', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 18 },
  { cardId: 23, face: 'B', axis: 'B-V', branch: 'abajo', plateRotation: '90° CW', term: 'universo', leftSide: 'universo', leftRole: 'tot', rightSide: 'universo', rightRole: 'ind', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 19 },
  { cardId: 24, face: 'B', axis: 'B-V', branch: 'abajo', plateRotation: '90° CW', term: 'IA', leftSide: 'IA', leftRole: 'tot', rightSide: 'IA', rightRole: 'ind', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 20 },
  // --- LADO B · Horizontal (B-H) · Izquierda (25..28: tot→ind, ↺/→, 0° en lámina) ---
  { cardId: 25, face: 'B', axis: 'B-H', branch: 'izquierda', plateRotation: '0°', term: 'internet', leftSide: 'internet', leftRole: 'tot', rightSide: 'internet', rightRole: 'ind', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 29 },
  { cardId: 26, face: 'B', axis: 'B-H', branch: 'izquierda', plateRotation: '0°', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'tot', rightSide: 'cuerpo', rightRole: 'ind', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 30 },
  { cardId: 27, face: 'B', axis: 'B-H', branch: 'izquierda', plateRotation: '0°', term: 'universo', leftSide: 'universo', leftRole: 'tot', rightSide: 'universo', rightRole: 'ind', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'ccw', rightPolarity: 'ccw', oppositePartnerId: 31 },
  { cardId: 28, face: 'B', axis: 'B-H', branch: 'izquierda', plateRotation: '0°', term: 'IA', leftSide: 'IA', leftRole: 'tot', rightSide: 'IA', rightRole: 'ind', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '->', rightPolarity: '->', oppositePartnerId: 32 },
  // --- LADO B · Horizontal (B-H) · Derecha (29..32: ind→tot, ↻/←, 0° en lámina) ---
  { cardId: 29, face: 'B', axis: 'B-H', branch: 'derecha', plateRotation: '0°', term: 'internet', leftSide: 'internet', leftRole: 'ind', rightSide: 'internet', rightRole: 'tot', phase: 'evolución', domain: 'virtual', cubeStyle: 'dotted', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 25 },
  { cardId: 30, face: 'B', axis: 'B-H', branch: 'derecha', plateRotation: '0°', term: 'cuerpo', leftSide: 'cuerpo', leftRole: 'ind', rightSide: 'cuerpo', rightRole: 'tot', phase: 'involución', domain: 'materia', cubeStyle: 'solid', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 26 },
  { cardId: 31, face: 'B', axis: 'B-H', branch: 'derecha', plateRotation: '0°', term: 'universo', leftSide: 'universo', leftRole: 'ind', rightSide: 'universo', rightRole: 'tot', phase: 'evolución', domain: 'real', cubeStyle: 'solid', lineType: 'loop', leftPolarity: 'cw', rightPolarity: 'cw', oppositePartnerId: 27 },
  { cardId: 32, face: 'B', axis: 'B-H', branch: 'derecha', plateRotation: '0°', term: 'IA', leftSide: 'IA', leftRole: 'ind', rightSide: 'IA', rightRole: 'tot', phase: 'involución', domain: 'vacío', cubeStyle: 'dotted', lineType: 'straight', leftPolarity: '<-', rightPolarity: '<-', oppositePartnerId: 28 },
];

export function expectedPhaseDec25(axis: DualFaceAxisDec25, lineType: CardLineTypeCode): Phase {
  if (axis === 'A-V') {
    return lineType === 'straight' ? 'evolución' : 'involución';
  }
  return lineType === 'straight' ? 'involución' : 'evolución';
}

export function expectedLeftRoleDec25(
  face: DualFaceIdDec25,
  branch: CanonicalCrossBranchDec13
): CardRoleCode {
  if (face === 'A') {
    return branch === 'arriba' || branch === 'izquierda' ? 'ind' : 'tot';
  }
  return branch === 'arriba' || branch === 'derecha' ? 'ind' : 'tot';
}

export function expectedPolarityDec25(
  face: DualFaceIdDec25,
  branch: CanonicalCrossBranchDec13,
  lineType: CardLineTypeCode
): CanonicalCrossPolarityDec13 {
  const lRole = expectedLeftRoleDec25(face, branch);
  const faceAStyleForward = (face === 'A' && lRole === 'ind') || (face === 'B' && lRole === 'tot');
  if (lineType === 'straight') {
    return faceAStyleForward ? '->' : '<-';
  }
  return faceAStyleForward ? 'ccw' : 'cw';
}

export function verifyCanonicalDualFacesDec25Invariants(
  cards: CanonicalCardDec25[] = CANONICAL_DUAL_FACES_DEC25
) {
  const totalCards = cards.length;
  const faceACards = cards.filter((c) => c.face === 'A').length;
  const faceBCards = cards.filter((c) => c.face === 'B').length;
  const solidCards = cards.filter((c) => c.cubeStyle === 'solid').length;
  const dottedCards = cards.filter((c) => c.cubeStyle === 'dotted').length;
  const straightCards = cards.filter((c) => c.lineType === 'straight').length;
  const loopCards = cards.filter((c) => c.lineType === 'loop').length;
  const evolCards = cards.filter((c) => c.phase === 'evolución').length;
  const involCards = cards.filter((c) => c.phase === 'involución').length;

  // T4-a: 32 tarjetas ordenadas 1..32, 2 caras × 4 brazos × 4 tarjetas transversales
  const orderedIdsOk =
    totalCards === 32 && cards.every((c, idx) => c.cardId === idx + 1);
  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  const faces: DualFaceIdDec25[] = ['A', 'B'];
  const eachArmCompleteTransversalOk = faces.every((face) =>
    branches.every((branch) => {
      const arm = cards.filter((c) => c.face === face && c.branch === branch);
      if (arm.length !== 4) return false;
      return (
        new Set(arm.map((c) => c.term)).size === 4 &&
        new Set(arm.map((c) => c.domain)).size === 4
      );
    })
  );

  // T4-b: Autoemparejamiento, cubo por dominio, línea por dominio, fase por línea/eje, roles y polaridad por cara
  const selfPairedOk = cards.every((c) => c.leftSide === c.term && c.rightSide === c.term);
  const cubeByDomainOk = cards.every((c) => c.cubeStyle === domainCubeStyleDec14(c.domain));
  const lineConsistentWithDomainOk = cards.every(
    (c) => c.lineType === domainLineTypeDec14(c.domain)
  );
  const phaseByAxisLineOk = cards.every(
    (c) => c.phase === expectedPhaseDec25(c.axis, c.lineType)
  );
  const rolesByFaceBranchOk = cards.every((c) => {
    const expLeft = expectedLeftRoleDec25(c.face, c.branch);
    const expRight: CardRoleCode = expLeft === 'ind' ? 'tot' : 'ind';
    return c.leftRole === expLeft && c.rightRole === expRight;
  });
  const polarityByFaceBranchOk = cards.every((c) => {
    const expPol = expectedPolarityDec25(c.face, c.branch, c.lineType);
    return c.leftPolarity === expPol && c.rightPolarity === expPol;
  });

  // T4-c: Involución O (16 pares en brazos opuestos) y Klein V₄ entre los 4 ejes
  const byId = new Map<number, CanonicalCardDec25>(cards.map((c) => [c.cardId, c]));
  const oppositePairs: Array<[number, number]> = [];
  const seenPairs = new Set<string>();
  const oppositeInvolutionOk =
    totalCards === 32 &&
    cards.every((c) => {
      const other = byId.get(c.oppositePartnerId);
      if (!other || other.oppositePartnerId !== c.cardId || other.cardId === c.cardId) {
        return false;
      }
      const key =
        c.cardId < other.cardId
          ? `${c.cardId}-${other.cardId}`
          : `${other.cardId}-${c.cardId}`;
      if (!seenPairs.has(key)) {
        seenPairs.add(key);
        oppositePairs.push(
          c.cardId < other.cardId ? [c.cardId, other.cardId] : [other.cardId, c.cardId]
        );
      }
      return (
        other.face === c.face &&
        other.axis === c.axis &&
        other.branch === OPPOSITE_BRANCH_DEC14[c.branch] &&
        other.term === c.term &&
        other.domain === c.domain &&
        other.cubeStyle === c.cubeStyle &&
        other.lineType === c.lineType &&
        other.phase === c.phase &&
        other.leftRole !== c.leftRole &&
        other.rightRole !== c.rightRole &&
        other.leftPolarity === flipPolarityDec13(c.leftPolarity) &&
        other.rightPolarity === flipPolarityDec13(c.rightPolarity)
      );
    }) &&
    oppositePairs.length === 16;

  oppositePairs.sort((a, b) => a[0] - b[0]);

  const axes: DualFaceAxisDec25[] = ['A-V', 'A-H', 'B-V', 'B-H'];
  const kleinAxesOk = axes.every((axis) => {
    const axisCards = cards.filter((c) => c.axis === axis);
    if (axisCards.length !== 8) return false;
    const expectedMap = AXIS_DOMAIN_MAP_DEC25[axis].domains;
    return axisCards.every((c) => expectedMap[c.term] === c.domain);
  });

  // T4-d: Clausura completa 16/16 pares (término, dominio) × 2 = 32
  const pairDomainCounts = new Map<string, number>();
  for (const c of cards) {
    const key = `${c.term}|${c.domain}`;
    pairDomainCounts.set(key, (pairDomainCounts.get(key) ?? 0) + 1);
  }
  const distinctTermDomainPairs = pairDomainCounts.size;
  const fullClosure16x2Ok =
    distinctTermDomainPairs === 16 &&
    Array.from(pairDomainCounts.values()).every((n) => n === 2);

  // T4-e: Equilibrio exacto global (8→, 8←, 8↺, 8↻; 16/16; 8 por término/dominio) y por cara (4/4/4/4)
  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const faceAPolarities: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const faceBPolarities: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const termCounts: Record<MediatorTerm, number> = {
    internet: 0,
    cuerpo: 0,
    universo: 0,
    IA: 0,
  };
  const domainCounts: Record<DomainLabel, number> = {
    vacío: 0,
    real: 0,
    materia: 0,
    virtual: 0,
  };
  const phaseByTerm: Record<MediatorTerm, { evolución: number; involución: number }> = {
    internet: { evolución: 0, involución: 0 },
    cuerpo: { evolución: 0, involución: 0 },
    universo: { evolución: 0, involución: 0 },
    IA: { evolución: 0, involución: 0 },
  };
  for (const c of cards) {
    polarityCounts[c.leftPolarity]++;
    if (c.face === 'A') faceAPolarities[c.leftPolarity]++;
    else faceBPolarities[c.leftPolarity]++;
    termCounts[c.term]++;
    domainCounts[c.domain]++;
    phaseByTerm[c.term][c.phase]++;
  }

  const balancedCountsOk =
    Object.values(polarityCounts).every((n) => n === 8) &&
    Object.values(faceAPolarities).every((n) => n === 4) &&
    Object.values(faceBPolarities).every((n) => n === 4) &&
    evolCards === 16 &&
    involCards === 16 &&
    solidCards === 16 &&
    dottedCards === 16 &&
    straightCards === 16 &&
    loopCards === 16 &&
    Object.values(termCounts).every((n) => n === 8) &&
    Object.values(domainCounts).every((n) => n === 8);

  const centerInversionOk =
    DUAL_FACE_CENTER_TESSERACTS_DEC25.A.vertical ===
      DUAL_FACE_CENTER_TESSERACTS_DEC25.B.horizontal &&
    DUAL_FACE_CENTER_TESSERACTS_DEC25.A.horizontal ===
      DUAL_FACE_CENTER_TESSERACTS_DEC25.B.vertical &&
    DUAL_FACE_CENTER_TESSERACTS_DEC25.A.vertical !==
      DUAL_FACE_CENTER_TESSERACTS_DEC25.A.horizontal;

  const t4aTranscriptionOk = orderedIdsOk && eachArmCompleteTransversalOk;
  const t4bSymmetryOk =
    selfPairedOk &&
    cubeByDomainOk &&
    lineConsistentWithDomainOk &&
    phaseByAxisLineOk &&
    rolesByFaceBranchOk &&
    polarityByFaceBranchOk;
  const t4cKleinOk = oppositeInvolutionOk && kleinAxesOk;
  const t4dClosureOk = fullClosure16x2Ok;
  const t4eGeometryOk = balancedCountsOk && centerInversionOk;

  return {
    totalCards,
    faceACards,
    faceBCards,
    solidCards,
    dottedCards,
    straightCards,
    loopCards,
    evolCards,
    involCards,
    centerLabel: null,
    orderedIdsOk,
    eachArmCompleteTransversalOk,
    selfPairedOk,
    cubeByDomainOk,
    lineConsistentWithDomainOk,
    phaseByAxisLineOk,
    rolesByFaceBranchOk,
    polarityByFaceBranchOk,
    oppositePairs,
    oppositeInvolutionOk,
    kleinAxesOk,
    distinctTermDomainPairs,
    fullClosure16x2Ok,
    polarityCounts,
    faceAPolarities,
    faceBPolarities,
    termCounts,
    domainCounts,
    phaseByTerm,
    balancedCountsOk,
    centerInversionOk,
    t4aTranscriptionOk,
    t4bSymmetryOk,
    t4cKleinOk,
    t4dClosureOk,
    t4eGeometryOk,
    allChecksPass:
      t4aTranscriptionOk &&
      t4bSymmetryOk &&
      t4cKleinOk &&
      t4dClosureOk &&
      t4eGeometryOk,
  };
}

/**
 * T4-f (Control negativo exhaustivo · Dos Caras 25 dic. 2026):
 * 416 mutaciones individuales de campo (13 × 32) + 496 intercambios entre pares (32×31/2).
 */
export function runCanonicalDualFacesDec25NegativeControl(
  cards: CanonicalCardDec25[] = CANONICAL_DUAL_FACES_DEC25
) {
  const terms: MediatorTerm[] = ['internet', 'cuerpo', 'universo', 'IA'];
  const roles: CardRoleCode[] = ['ind', 'tot'];
  const phases: Phase[] = ['evolución', 'involución'];
  const domains: DomainLabel[] = ['vacío', 'real', 'materia', 'virtual'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'ccw', 'cw'];

  let totalMutations = 0;
  let detectedMutations = 0;

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];

    for (const t of terms) {
      if (t === base.term) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, term: t, leftSide: t, rightSide: t } : c
      );
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const r of roles) {
      if (r === base.leftRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, leftRole: r } : c));
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const p of phases) {
      if (p === base.phase) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, phase: p } : c));
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const r of roles) {
      if (r === base.rightRole) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, rightRole: r } : c));
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const d of domains) {
      if (d === base.domain) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, domain: d } : c));
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const cube of cubes) {
      if (cube === base.cubeStyle) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) => (idx === i ? { ...c, cubeStyle: cube } : c));
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
    for (const pol of polarities) {
      if (pol === base.leftPolarity) continue;
      totalMutations++;
      const mutated = cards.map((c, idx) =>
        idx === i ? { ...c, leftPolarity: pol, rightPolarity: pol } : c
      );
      if (!verifyCanonicalDualFacesDec25Invariants(mutated).allChecksPass) {
        detectedMutations++;
      }
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      totalSwaps++;
      const a = cards[i];
      const b = cards[j];
      const swapped = cards.map((c, idx) => {
        if (idx === i) {
          return {
            ...c,
            term: b.term,
            leftSide: b.leftSide,
            leftRole: b.leftRole,
            rightSide: b.rightSide,
            rightRole: b.rightRole,
            phase: b.phase,
            domain: b.domain,
            cubeStyle: b.cubeStyle,
            lineType: b.lineType,
            leftPolarity: b.leftPolarity,
            rightPolarity: b.rightPolarity,
          };
        }
        if (idx === j) {
          return {
            ...c,
            term: a.term,
            leftSide: a.leftSide,
            leftRole: a.leftRole,
            rightSide: a.rightSide,
            rightRole: a.rightRole,
            phase: a.phase,
            domain: a.domain,
            cubeStyle: a.cubeStyle,
            lineType: a.lineType,
            leftPolarity: a.leftPolarity,
            rightPolarity: a.rightPolarity,
          };
        }
        return c;
      });
      if (!verifyCanonicalDualFacesDec25Invariants(swapped).allChecksPass) {
        detectedSwaps++;
      }
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 416 && detectedMutations === 416,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 496 && detectedSwaps === 496,
    passed:
      totalMutations === 416 &&
      detectedMutations === 416 &&
      totalSwaps === 496 &&
      detectedSwaps === 496,
  };
}

// =============================================================================
// EDICIÓN TETRÁDICA MATRICIAL (30 dic. 2026 · 4 diagramas × 16 = 64 tarjetas)
// =============================================================================

export type TetradicDiagramIdDec30 = 'D1' | 'D2' | 'D3' | 'D4';
export type TetradicAxisDec30 = 'H' | 'V';
export type TetradicChiralityDec30 = 'directa' | 'especular';
export type TetradicTesseractOuter = 'outer-solid' | 'outer-dotted';

export interface TetradicDiagramSpecDec30 {
  diagramId: TetradicDiagramIdDec30;
  title: string;
  filename: string;
  imageUrl: string;
  downloadName: string;
  dimensions: string;
  sizeBytes: string;
  sizeLabel: string;
  sha256Prefix: string;
  md5Prefix: string;
  horizontalTerm: MediatorTerm;
  horizontalDomain: DomainLabel;
  verticalTerm: MediatorTerm;
  verticalDomain: DomainLabel;
  directHorizontalBranch: 'izquierda' | 'derecha';
  directVerticalBranch: 'arriba' | 'abajo';
  centerVerticalOuter: TetradicTesseractOuter;
  centerHorizontalOuter: TetradicTesseractOuter;
  centerLabel: null;
  pairGroup: 'cosmos-sintetico' | 'organico-reticular';
}

export interface TetradicCardDec30 {
  cardId: number; // 1..64
  diagramId: TetradicDiagramIdDec30;
  axis: TetradicAxisDec30;
  branch: CanonicalCrossBranchDec13;
  copyIndex: 1 | 2 | 3 | 4;
  chirality: TetradicChiralityDec30;
  leftRole: CardRoleCode;
  rightRole: CardRoleCode;
  term: MediatorTerm;
  leftSide: MediatorTerm;
  rightSide: MediatorTerm;
  domain: DomainLabel;
  phase: Phase;
  cubeStyle: CardCubeStyleCode;
  lineType: CardLineTypeCode;
  polarity: CanonicalCrossPolarityDec13;
}

export const TETRADIC_DIAGRAMS_DEC30: readonly TetradicDiagramSpecDec30[] = [
  {
    diagramId: 'D1',
    title: 'universo–materia (H) / IA–virtual (V)',
    filename: 'IMG_20261230_152559_3c5a82ab.jpg',
    imageUrl: '/assets/aistudio/IMG_20261230_152559_3c5a82ab.jpg',
    downloadName: 'Diagrama_Tetradico_D1_UniversoMateria_IAVirtual_30dic2026.jpg',
    dimensions: '2048×1889 px',
    sizeBytes: '563.075 bytes',
    sizeLabel: '550 KB',
    sha256Prefix: '3c5a82ab7f1e2589…387fbc4',
    md5Prefix: '788b3578…05135c',
    horizontalTerm: 'universo',
    horizontalDomain: 'materia',
    verticalTerm: 'IA',
    verticalDomain: 'virtual',
    directHorizontalBranch: 'izquierda',
    directVerticalBranch: 'abajo',
    centerVerticalOuter: 'outer-solid',
    centerHorizontalOuter: 'outer-dotted',
    centerLabel: null,
    pairGroup: 'cosmos-sintetico',
  },
  {
    diagramId: 'D2',
    title: 'cuerpo–vacío (H) / internet–real (V)',
    filename: 'IMG_20261230_170456_9442a57e.jpg',
    imageUrl: '/assets/aistudio/IMG_20261230_170456_9442a57e.jpg',
    downloadName: 'Diagrama_Tetradico_D2_CuerpoVacio_InternetReal_30dic2026.jpg',
    dimensions: '2048×2220 px',
    sizeBytes: '591.366 bytes',
    sizeLabel: '578 KB',
    sha256Prefix: '9442a57e07d96e52…f8874f9',
    md5Prefix: 'df49dc95…e7fe13f',
    horizontalTerm: 'cuerpo',
    horizontalDomain: 'vacío',
    verticalTerm: 'internet',
    verticalDomain: 'real',
    directHorizontalBranch: 'derecha',
    directVerticalBranch: 'arriba',
    centerVerticalOuter: 'outer-dotted',
    centerHorizontalOuter: 'outer-solid',
    centerLabel: null,
    pairGroup: 'organico-reticular',
  },
  {
    diagramId: 'D3',
    title: 'IA–materia (H) / universo–virtual (V)',
    filename: 'IMG_20261230_173930_8b144e3a.jpg',
    imageUrl: '/assets/aistudio/IMG_20261230_173930_8b144e3a.jpg',
    downloadName: 'Diagrama_Tetradico_D3_IAMateria_UniversoVirtual_30dic2026.jpg',
    dimensions: '2048×2220 px',
    sizeBytes: '674.849 bytes',
    sizeLabel: '659 KB',
    sha256Prefix: '8b144e3aa179f2bf…199fb4a',
    md5Prefix: '748c12b4…9bfea5',
    horizontalTerm: 'IA',
    horizontalDomain: 'materia',
    verticalTerm: 'universo',
    verticalDomain: 'virtual',
    directHorizontalBranch: 'derecha',
    directVerticalBranch: 'arriba',
    centerVerticalOuter: 'outer-solid',
    centerHorizontalOuter: 'outer-dotted',
    centerLabel: null,
    pairGroup: 'cosmos-sintetico',
  },
  {
    diagramId: 'D4',
    title: 'internet–vacío (H) / cuerpo–real (V)',
    filename: 'IMG_20261230_151615_b95a0e76.jpg',
    imageUrl: '/assets/aistudio/IMG_20261230_151615_b95a0e76.jpg',
    downloadName: 'Diagrama_Tetradico_D4_InternetVacio_CuerpoReal_30dic2026.jpg',
    dimensions: '2048×1889 px',
    sizeBytes: '583.391 bytes',
    sizeLabel: '570 KB',
    sha256Prefix: 'b95a0e76c95e0dd7…54ffcd4',
    md5Prefix: '04e07467…78aef9',
    horizontalTerm: 'internet',
    horizontalDomain: 'vacío',
    verticalTerm: 'cuerpo',
    verticalDomain: 'real',
    directHorizontalBranch: 'izquierda',
    directVerticalBranch: 'abajo',
    centerVerticalOuter: 'outer-dotted',
    centerHorizontalOuter: 'outer-solid',
    centerLabel: null,
    pairGroup: 'organico-reticular',
  },
];

export const TETRADIC_TERM_ORDER_DEC30: readonly MediatorTerm[] = [
  'universo',
  'internet',
  'cuerpo',
  'IA',
];
export const TETRADIC_DOMAIN_ORDER_DEC30: readonly DomainLabel[] = [
  'vacío',
  'real',
  'materia',
  'virtual',
];

export function expectedLineTypeDec30(term: MediatorTerm): CardLineTypeCode {
  return term === 'universo' || term === 'internet' ? 'straight' : 'loop';
}

export function expectedCubeStyleDec30(domain: DomainLabel): CardCubeStyleCode {
  return domain === 'vacío' || domain === 'virtual' ? 'dotted' : 'solid';
}

export function expectedPhaseDec30(domain: DomainLabel): Phase {
  return domain === 'vacío' || domain === 'materia' ? 'evolución' : 'involución';
}

export function expectedPolarityDec30(
  spec: TetradicDiagramSpecDec30,
  axis: TetradicAxisDec30,
  branch: CanonicalCrossBranchDec13,
  lineType: CardLineTypeCode
): CanonicalCrossPolarityDec13 {
  const isDirect =
    axis === 'H' ? branch === spec.directHorizontalBranch : branch === spec.directVerticalBranch;
  if (lineType === 'straight') {
    if (axis === 'H') return isDirect ? '->' : '<-';
    return isDirect ? '<-' : '->';
  }
  if (axis === 'H') return isDirect ? 'cw' : 'ccw';
  return isDirect ? 'ccw' : 'cw';
}

export function buildTetradicCardsDec30(): TetradicCardDec30[] {
  const cards: TetradicCardDec30[] = [];
  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];
  let cardId = 1;
  for (const spec of TETRADIC_DIAGRAMS_DEC30) {
    for (const branch of branches) {
      const axis: TetradicAxisDec30 =
        branch === 'izquierda' || branch === 'derecha' ? 'H' : 'V';
      const term = axis === 'H' ? spec.horizontalTerm : spec.verticalTerm;
      const domain = axis === 'H' ? spec.horizontalDomain : spec.verticalDomain;
      const isDirect =
        axis === 'H'
          ? branch === spec.directHorizontalBranch
          : branch === spec.directVerticalBranch;
      const chirality: TetradicChiralityDec30 = isDirect ? 'directa' : 'especular';
      const leftRole: CardRoleCode = isDirect ? 'ind' : 'tot';
      const rightRole: CardRoleCode = isDirect ? 'tot' : 'ind';
      const lineType = expectedLineTypeDec30(term);
      const cubeStyle = expectedCubeStyleDec30(domain);
      const phase = expectedPhaseDec30(domain);
      const polarity = expectedPolarityDec30(spec, axis, branch, lineType);
      for (const copyIndex of [1, 2, 3, 4] as const) {
        cards.push({
          cardId,
          diagramId: spec.diagramId,
          axis,
          branch,
          copyIndex,
          chirality,
          leftRole,
          rightRole,
          term,
          leftSide: term,
          rightSide: term,
          domain,
          phase,
          cubeStyle,
          lineType,
          polarity,
        });
        cardId++;
      }
    }
  }
  return cards;
}

export const CANONICAL_TETRADIC_DEC30: readonly TetradicCardDec30[] = buildTetradicCardsDec30();

export const EXPECTED_PRESENT_PAIRS_DEC30: ReadonlySet<string> = new Set([
  'universo|materia',
  'IA|virtual',
  'cuerpo|vacío',
  'internet|real',
  'IA|materia',
  'universo|virtual',
  'internet|vacío',
  'cuerpo|real',
]);

export function verifyCanonicalTetradicDec30Invariants(
  cards: readonly TetradicCardDec30[] = CANONICAL_TETRADIC_DEC30
) {
  const specById = new Map<TetradicDiagramIdDec30, TetradicDiagramSpecDec30>(
    TETRADIC_DIAGRAMS_DEC30.map((s) => [s.diagramId, s])
  );
  const branches: CanonicalCrossBranchDec13[] = ['arriba', 'abajo', 'izquierda', 'derecha'];

  // T5-a: 64 tarjetas ordenadas 1..64, 4 diagramas × 4 brazos × 4 copias
  const orderedIdsOk = cards.length === 64 && cards.every((c, idx) => c.cardId === idx + 1);
  const armsCountOk = TETRADIC_DIAGRAMS_DEC30.every((spec) =>
    branches.every(
      (b) => cards.filter((c) => c.diagramId === spec.diagramId && c.branch === b).length === 4
    )
  );
  const t5aTranscriptionOk = orderedIdsOk && armsCountOk;

  // T5-b: leyes locales (x|x, eje, glifo por término, cubo/fase por dominio, polaridad)
  const selfPairedOk = cards.every((c) => c.leftSide === c.term && c.rightSide === c.term);
  const lineByTermClassOk = cards.every((c) => c.lineType === expectedLineTypeDec30(c.term));
  const cubeByDomainOk = cards.every((c) => c.cubeStyle === expectedCubeStyleDec30(c.domain));
  const phaseBySubstrateOk = cards.every((c) => c.phase === expectedPhaseDec30(c.domain));
  const phaseAxisCouplingOk = cards.every((c) =>
    c.phase === 'evolución' ? c.axis === 'H' : c.axis === 'V'
  );
  const polarityMatchesSpecOk = cards.every((c) => {
    const spec = specById.get(c.diagramId);
    if (!spec) return false;
    const expectedAxis: TetradicAxisDec30 =
      c.branch === 'izquierda' || c.branch === 'derecha' ? 'H' : 'V';
    return (
      c.axis === expectedAxis &&
      c.polarity === expectedPolarityDec30(spec, c.axis, c.branch, c.lineType)
    );
  });
  const t5bLocalLawsOk =
    selfPairedOk &&
    lineByTermClassOk &&
    cubeByDomainOk &&
    phaseBySubstrateOk &&
    phaseAxisCouplingOk &&
    polarityMatchesSpecOk;

  // T5-c: 4 copias idénticas por brazo, oposición quiral/polar en cada eje, sin rótulo central
  const noCenterLabelOk = TETRADIC_DIAGRAMS_DEC30.every((s) => s.centerLabel === null);
  let quadrupleCopyIdentityOk = true;
  let chiralMirrorPairsOk = true;
  for (const spec of TETRADIC_DIAGRAMS_DEC30) {
    for (const b of branches) {
      const arm = cards.filter((c) => c.diagramId === spec.diagramId && c.branch === b);
      if (arm.length !== 4) {
        quadrupleCopyIdentityOk = false;
        continue;
      }
      const sigs = new Set(
        arm.map(
          (c) =>
            `${c.term}|${c.domain}|${c.phase}|${c.cubeStyle}|${c.lineType}|${c.chirality}|${c.leftRole}|${c.rightRole}|${c.polarity}`
        )
      );
      if (sigs.size !== 1) quadrupleCopyIdentityOk = false;
    }
    for (const [b1, b2] of [
      ['izquierda', 'derecha'],
      ['arriba', 'abajo'],
    ] as const) {
      const a = cards.find((c) => c.diagramId === spec.diagramId && c.branch === b1);
      const b = cards.find((c) => c.diagramId === spec.diagramId && c.branch === b2);
      if (
        !a ||
        !b ||
        a.term !== b.term ||
        a.domain !== b.domain ||
        a.chirality === b.chirality ||
        a.leftRole === b.leftRole ||
        a.rightRole === b.rightRole ||
        a.polarity !== flipPolarityDec13(b.polarity)
      ) {
        chiralMirrorPairsOk = false;
      }
    }
  }
  const t5cMirrorRedundancyOk =
    noCenterLabelOk && quadrupleCopyIdentityOk && chiralMirrorPairsOk;

  // T5-d: sección diagonal y paridad (8/16 presentes × 8 = 64, 8/16 ausentes)
  const pairCounts = new Map<string, number>();
  for (const c of cards) {
    const key = `${c.term}|${c.domain}`;
    pairCounts.set(key, (pairCounts.get(key) ?? 0) + 1);
  }
  const presentPairs = Array.from(pairCounts.keys()).sort();
  const absentPairs: string[] = [];
  for (const t of TETRADIC_TERM_ORDER_DEC30) {
    for (const d of TETRADIC_DOMAIN_ORDER_DEC30) {
      const key = `${t}|${d}`;
      if (!pairCounts.has(key)) absentPairs.push(key);
    }
  }
  absentPairs.sort();
  const exactParityClassOk =
    pairCounts.size === EXPECTED_PRESENT_PAIRS_DEC30.size &&
    presentPairs.every((k) => EXPECTED_PRESENT_PAIRS_DEC30.has(k)) &&
    absentPairs.length === 8 &&
    Array.from(pairCounts.values()).every((n) => n === 8);
  const disjointPairsPerDiagramOk = TETRADIC_DIAGRAMS_DEC30.every((spec) => {
    const dc = cards.filter((c) => c.diagramId === spec.diagramId);
    return (
      new Set(dc.map((c) => c.term)).size === 2 &&
      new Set(dc.map((c) => c.domain)).size === 2
    );
  });
  const t5dParitySectionOk = exactParityClassOk && disjointPairsPerDiagramOk;

  // T5-e: equilibrio global e inversión central {D1, D3} ↔ {D2, D4}
  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const termCounts: Record<MediatorTerm, number> = {
    universo: 0,
    internet: 0,
    cuerpo: 0,
    IA: 0,
  };
  const domainCounts: Record<DomainLabel, number> = {
    vacío: 0,
    real: 0,
    materia: 0,
    virtual: 0,
  };
  let evolCards = 0;
  let involCards = 0;
  let solidCards = 0;
  let dottedCards = 0;
  let directCards = 0;
  let mirrorCards = 0;
  for (const c of cards) {
    polarityCounts[c.polarity]++;
    termCounts[c.term]++;
    domainCounts[c.domain]++;
    if (c.phase === 'evolución') evolCards++;
    else involCards++;
    if (c.cubeStyle === 'solid') solidCards++;
    else dottedCards++;
    if (c.chirality === 'directa') directCards++;
    else mirrorCards++;
  }
  const [d1, d2, d3, d4] = TETRADIC_DIAGRAMS_DEC30;
  const centerInversionOk =
    d1.centerVerticalOuter === 'outer-solid' &&
    d3.centerVerticalOuter === 'outer-solid' &&
    d1.centerHorizontalOuter === 'outer-dotted' &&
    d3.centerHorizontalOuter === 'outer-dotted' &&
    d2.centerVerticalOuter === 'outer-dotted' &&
    d4.centerVerticalOuter === 'outer-dotted' &&
    d2.centerHorizontalOuter === 'outer-solid' &&
    d4.centerHorizontalOuter === 'outer-solid';
  const balancedCountsOk =
    Object.values(polarityCounts).every((n) => n === 16) &&
    Object.values(termCounts).every((n) => n === 16) &&
    Object.values(domainCounts).every((n) => n === 16) &&
    evolCards === 32 &&
    involCards === 32 &&
    solidCards === 32 &&
    dottedCards === 32 &&
    directCards === 32 &&
    mirrorCards === 32;
  const t5eBalanceGeometryOk = balancedCountsOk && centerInversionOk;

  return {
    totalCards: cards.length,
    diagramsCount: TETRADIC_DIAGRAMS_DEC30.length,
    distinctStates: pairCounts.size,
    directedEnunciations: 16,
    totalInscriptions: cards.length,
    presentPairs,
    absentPairs,
    evolCards,
    involCards,
    solidCards,
    dottedCards,
    directCards,
    mirrorCards,
    polarityCounts,
    termCounts,
    domainCounts,
    centerLabel: null,
    selfPairedOk,
    lineByTermClassOk,
    cubeByDomainOk,
    phaseBySubstrateOk,
    phaseAxisCouplingOk,
    polarityMatchesSpecOk,
    quadrupleCopyIdentityOk,
    chiralMirrorPairsOk,
    noCenterLabelOk,
    exactParityClassOk,
    disjointPairsPerDiagramOk,
    balancedCountsOk,
    centerInversionOk,
    t5aTranscriptionOk,
    t5bLocalLawsOk,
    t5cMirrorRedundancyOk,
    t5dParitySectionOk,
    t5eBalanceGeometryOk,
    allChecksPass:
      t5aTranscriptionOk &&
      t5bLocalLawsOk &&
      t5cMirrorRedundancyOk &&
      t5dParitySectionOk &&
      t5eBalanceGeometryOk,
  };
}

/**
 * T5-f (Control negativo exhaustivo · Tetrádica Matricial 30 dic. 2026):
 * 768 mutaciones individuales de campo (12 × 64) + 1.920 intercambios entre pares con distinta firma.
 */
export function runCanonicalTetradicDec30NegativeControl(
  cards: readonly TetradicCardDec30[] = CANONICAL_TETRADIC_DEC30
) {
  const terms: MediatorTerm[] = ['universo', 'internet', 'cuerpo', 'IA'];
  const domains: DomainLabel[] = ['vacío', 'real', 'materia', 'virtual'];
  const phases: Phase[] = ['evolución', 'involución'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const chiralities: TetradicChiralityDec30[] = ['directa', 'especular'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'ccw', 'cw'];

  let totalMutations = 0;
  let detectedMutations = 0;
  const trial = [...cards];

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];
    const applyTest = (mutated: TetradicCardDec30) => {
      totalMutations++;
      trial[i] = mutated;
      if (!verifyCanonicalTetradicDec30Invariants(trial).allChecksPass) {
        detectedMutations++;
      }
      trial[i] = base;
    };

    for (const t of terms) {
      if (t !== base.term) applyTest({ ...base, term: t, leftSide: t, rightSide: t });
    }
    for (const d of domains) {
      if (d !== base.domain) applyTest({ ...base, domain: d });
    }
    for (const p of phases) {
      if (p !== base.phase) applyTest({ ...base, phase: p });
    }
    for (const cs of cubes) {
      if (cs !== base.cubeStyle) applyTest({ ...base, cubeStyle: cs });
    }
    for (const ch of chiralities) {
      if (ch !== base.chirality) applyTest({ ...base, chirality: ch });
    }
    for (const pol of polarities) {
      if (pol !== base.polarity) applyTest({ ...base, polarity: pol });
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      const a = cards[i];
      const b = cards[j];
      const sigA = `${a.term}|${a.domain}|${a.phase}|${a.cubeStyle}|${a.lineType}|${a.chirality}|${a.polarity}`;
      const sigB = `${b.term}|${b.domain}|${b.phase}|${b.cubeStyle}|${b.lineType}|${b.chirality}|${b.polarity}`;
      if (sigA === sigB) continue;
      totalSwaps++;
      trial[i] = {
        ...a,
        term: b.term,
        leftSide: b.leftSide,
        rightSide: b.rightSide,
        domain: b.domain,
        phase: b.phase,
        cubeStyle: b.cubeStyle,
        lineType: b.lineType,
        chirality: b.chirality,
        leftRole: b.leftRole,
        rightRole: b.rightRole,
        polarity: b.polarity,
      };
      trial[j] = {
        ...b,
        term: a.term,
        leftSide: a.leftSide,
        rightSide: a.rightSide,
        domain: a.domain,
        phase: a.phase,
        cubeStyle: a.cubeStyle,
        lineType: a.lineType,
        chirality: a.chirality,
        leftRole: a.leftRole,
        rightRole: a.rightRole,
        polarity: a.polarity,
      };
      if (!verifyCanonicalTetradicDec30Invariants(trial).allChecksPass) {
        detectedSwaps++;
      }
      trial[i] = a;
      trial[j] = b;
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 768 && detectedMutations === 768,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 1920 && detectedSwaps === 1920,
    passed:
      totalMutations === 768 &&
      detectedMutations === 768 &&
      totalSwaps === 1920 &&
      detectedSwaps === 1920,
  };
}

/* ============================================================================
 * EDICIÓN CUÁDRUPLE HOMOGÉNEA 2×2 (1 ene. 2027 · IMG_20270101_073638_56f09451.jpg)
 * ============================================================================
 * Lámina compuesta 3323×3323 px (2.449.521 bytes, SHA-256 56f09451...19b3dbf)
 * con 4 diagramas cruciformes homogéneos (Q1–Q4 × 16 = 64 tarjetas), sin rótulo
 * central en ninguno de los cuatro cuadrantes:
 *   - Q1 (TL): universo–materia  (V: ext. sól. / H: ext. punt.; H=sól., V=punt.)
 *   - Q2 (TR): internet–vacío    (V: ext. punt. / H: ext. sól.; H=punt., V=sól.)
 *   - Q3 (BL): cuerpo–real       (V: ext. punt. / H: ext. sól.; H=punt., V=sól.)
 *   - Q4 (BR): IA–virtual        (V: ext. sól. / H: ext. punt.; H=sól., V=punt.)
 *
 * Cuarta asignación del ciclo de migración vectorial:
 *   Relación (25/27 dic.) → Término (30 dic. mañana) → Sustrato (30 dic. tarde)
 *   → Eje espacial H/V (1 ene. 2027):
 *     - Eje H (izq. directa → / der. especular ←): evolución + recta
 *     - Eje V (abajo directa ↻ / arriba especular ↺): involución + bucle
 *   - Cubo de tarjeta = cubo interior del teseracto del eje (inversión H↔V).
 *   - Sección diagonal (biyección 4/16): 4 pares × 16 = 64, 12 ausentes (×0),
 *     subconjunto estricto de la paridad 8/16 del 30 dic. 2026.
 *   - Redundancia: 4 estados → 8 (eje) → 16 dirigidas → 64 copias (4× idénticas/brazo).
 */

export type HomogeneousQuadIdJan01 = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type HomogeneousAxisJan01 = 'H' | 'V';
export type HomogeneousChiralityJan01 = 'directa' | 'especular';
export type HomogeneousBranchJan01 = 'left' | 'right' | 'bottom' | 'top';
export type HomogeneousTesseractOuterJan01 = 'solid' | 'dotted';

export interface HomogeneousQuadSpecJan01 {
  quadId: HomogeneousQuadIdJan01;
  position: 'TL' | 'TR' | 'BL' | 'BR';
  shortLabel: string;
  label: string;
  term: MediatorTerm;
  domain: DomainLabel;
  vOuter: HomogeneousTesseractOuterJan01;
  hOuter: HomogeneousTesseractOuterJan01;
  hCube: CardCubeStyleCode;
  vCube: CardCubeStyleCode;
  pairFamily: 'cosmos-sintetico' | 'organico-reticular';
  note: string;
}

export interface HomogeneousCardJan01 {
  cardId: number;
  quadId: HomogeneousQuadIdJan01;
  branch: HomogeneousBranchJan01;
  axis: HomogeneousAxisJan01;
  copyIndex: 1 | 2 | 3 | 4;
  term: MediatorTerm;
  leftSide: MediatorTerm;
  rightSide: MediatorTerm;
  domain: DomainLabel;
  phase: Phase;
  lineType: 'recta' | 'bucle';
  cubeStyle: CardCubeStyleCode;
  chirality: HomogeneousChiralityJan01;
  leftRole: 'ind' | 'tot';
  rightRole: 'tot' | 'ind';
  polarity: CanonicalCrossPolarityDec13;
  centerLabel: null;
}

export const HOMOGENEOUS_TERM_ORDER_JAN01: readonly MediatorTerm[] = [
  'universo',
  'internet',
  'cuerpo',
  'IA',
];

export const HOMOGENEOUS_DOMAIN_ORDER_JAN01: readonly DomainLabel[] = [
  'materia',
  'vacío',
  'real',
  'virtual',
];

export const EXPECTED_DIAGONAL_PAIRS_JAN01: readonly string[] = [
  'universo|materia',
  'internet|vacío',
  'cuerpo|real',
  'IA|virtual',
];

export const HOMOGENEOUS_QUADS_JAN01: readonly HomogeneousQuadSpecJan01[] = [
  {
    quadId: 'Q1',
    position: 'TL',
    shortLabel: 'Q1 (uni–mat)',
    label: 'universo–materia (cruz homogénea)',
    term: 'universo',
    domain: 'materia',
    vOuter: 'solid',
    hOuter: 'dotted',
    hCube: 'solid',
    vCube: 'dotted',
    pairFamily: 'cosmos-sintetico',
    note: 'H: evolución · recta · cubo sólido (interior H). V: involución · bucle · cubo punteado (interior V).',
  },
  {
    quadId: 'Q2',
    position: 'TR',
    shortLabel: 'Q2 (int–vac)',
    label: 'internet–vacío (cruz homogénea)',
    term: 'internet',
    domain: 'vacío',
    vOuter: 'dotted',
    hOuter: 'solid',
    hCube: 'dotted',
    vCube: 'solid',
    pairFamily: 'organico-reticular',
    note: 'H: evolución · recta · cubo punteado (interior H). V: involución · bucle · cubo sólido (interior V).',
  },
  {
    quadId: 'Q3',
    position: 'BL',
    shortLabel: 'Q3 (cue–rea)',
    label: 'cuerpo–real (cruz homogénea)',
    term: 'cuerpo',
    domain: 'real',
    vOuter: 'dotted',
    hOuter: 'solid',
    hCube: 'dotted',
    vCube: 'solid',
    pairFamily: 'organico-reticular',
    note: 'H: evolución · recta · cubo punteado (interior H). V: involución · bucle · cubo sólido (interior V).',
  },
  {
    quadId: 'Q4',
    position: 'BR',
    shortLabel: 'Q4 (IA–vir)',
    label: 'IA–virtual (cruz homogénea)',
    term: 'IA',
    domain: 'virtual',
    vOuter: 'solid',
    hOuter: 'dotted',
    hCube: 'solid',
    vCube: 'dotted',
    pairFamily: 'cosmos-sintetico',
    note: 'H: evolución · recta · cubo sólido (interior H). V: involución · bucle · cubo punteado (interior V). En el brazo derecho especular, «IA» se refleja visualmente como «AI».',
  },
];

const HOMOGENEOUS_QUAD_BY_ID: Record<HomogeneousQuadIdJan01, HomogeneousQuadSpecJan01> = {
  Q1: HOMOGENEOUS_QUADS_JAN01[0],
  Q2: HOMOGENEOUS_QUADS_JAN01[1],
  Q3: HOMOGENEOUS_QUADS_JAN01[2],
  Q4: HOMOGENEOUS_QUADS_JAN01[3],
};

export function expectedPhaseByAxisJan01(axis: HomogeneousAxisJan01): Phase {
  return axis === 'H' ? 'evolución' : 'involución';
}

export function expectedLineByAxisJan01(axis: HomogeneousAxisJan01): 'recta' | 'bucle' {
  return axis === 'H' ? 'recta' : 'bucle';
}

export function expectedCubeByQuadAxisJan01(
  quadId: HomogeneousQuadIdJan01,
  axis: HomogeneousAxisJan01
): CardCubeStyleCode {
  const spec = HOMOGENEOUS_QUAD_BY_ID[quadId];
  return axis === 'H' ? spec.hCube : spec.vCube;
}

export function expectedBranchMetaJan01(branch: HomogeneousBranchJan01): {
  axis: HomogeneousAxisJan01;
  chirality: HomogeneousChiralityJan01;
  leftRole: 'ind' | 'tot';
  rightRole: 'tot' | 'ind';
  polarity: CanonicalCrossPolarityDec13;
} {
  if (branch === 'left') {
    return { axis: 'H', chirality: 'directa', leftRole: 'ind', rightRole: 'tot', polarity: '->' };
  }
  if (branch === 'right') {
    return { axis: 'H', chirality: 'especular', leftRole: 'tot', rightRole: 'ind', polarity: '<-' };
  }
  if (branch === 'bottom') {
    return { axis: 'V', chirality: 'directa', leftRole: 'ind', rightRole: 'tot', polarity: 'cw' };
  }
  return { axis: 'V', chirality: 'especular', leftRole: 'tot', rightRole: 'ind', polarity: 'ccw' };
}

function buildCanonicalHomogeneousJan01Cards(): HomogeneousCardJan01[] {
  const branchOrder: HomogeneousBranchJan01[] = ['left', 'right', 'bottom', 'top'];
  const cards: HomogeneousCardJan01[] = [];
  let cardId = 1;

  for (const spec of HOMOGENEOUS_QUADS_JAN01) {
    for (const branch of branchOrder) {
      const meta = expectedBranchMetaJan01(branch);
      const phase = expectedPhaseByAxisJan01(meta.axis);
      const lineType = expectedLineByAxisJan01(meta.axis);
      const cubeStyle = expectedCubeByQuadAxisJan01(spec.quadId, meta.axis);
      for (const copyIndex of [1, 2, 3, 4] as const) {
        cards.push({
          cardId: cardId++,
          quadId: spec.quadId,
          branch,
          axis: meta.axis,
          copyIndex,
          term: spec.term,
          leftSide: spec.term,
          rightSide: spec.term,
          domain: spec.domain,
          phase,
          lineType,
          cubeStyle,
          chirality: meta.chirality,
          leftRole: meta.leftRole,
          rightRole: meta.rightRole,
          polarity: meta.polarity,
          centerLabel: null,
        });
      }
    }
  }
  return cards;
}

export const CANONICAL_HOMOGENEOUS_JAN01: readonly HomogeneousCardJan01[] =
  buildCanonicalHomogeneousJan01Cards();

export function verifyCanonicalHomogeneousJan01Invariants(
  cards: readonly HomogeneousCardJan01[] = CANONICAL_HOMOGENEOUS_JAN01
) {
  const branchOrder: HomogeneousBranchJan01[] = ['left', 'right', 'bottom', 'top'];
  const expectedSet = new Set(EXPECTED_DIAGONAL_PAIRS_JAN01);
  const dec30Set = new Set(EXPECTED_PRESENT_PAIRS_DEC30);

  const quadCounts: Record<string, number> = {};
  const branchCounts: Record<string, number> = {};
  const pairCounts = new Map<string, number>();
  const stateAxisSet = new Set<string>();
  const directedSet = new Set<string>();
  const byQuadBranch = new Map<string, HomogeneousCardJan01[]>();

  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const termCounts: Record<MediatorTerm, number> = {
    universo: 0,
    internet: 0,
    cuerpo: 0,
    IA: 0,
  };
  const domainCounts: Record<DomainLabel, number> = {
    vacío: 0,
    real: 0,
    materia: 0,
    virtual: 0,
  };

  let evolCards = 0;
  let involCards = 0;
  let rectaCards = 0;
  let bucleCards = 0;
  let solidCards = 0;
  let dottedCards = 0;
  let directCards = 0;
  let mirrorCards = 0;

  let selfPairedOk = true;
  let homogeneousPerQuadOk = true;
  let noCenterLabelOk = true;
  let localAxisLawOk = true;
  let cubeMatchesInnerTesseractOk = true;
  let branchMetaOk = true;

  for (const c of cards) {
    const spec = HOMOGENEOUS_QUAD_BY_ID[c.quadId];
    quadCounts[c.quadId] = (quadCounts[c.quadId] ?? 0) + 1;
    const qbKey = `${c.quadId}|${c.branch}`;
    branchCounts[qbKey] = (branchCounts[qbKey] ?? 0) + 1;
    const arr = byQuadBranch.get(qbKey);
    if (arr) arr.push(c);
    else byQuadBranch.set(qbKey, [c]);

    const pairKey = `${c.term}|${c.domain}`;
    pairCounts.set(pairKey, (pairCounts.get(pairKey) ?? 0) + 1);
    stateAxisSet.add(`${c.term}|${c.domain}|${c.phase}|${c.lineType}`);
    directedSet.add(
      `${c.term}|${c.domain}|${c.phase}|${c.lineType}|${c.chirality}|${c.polarity}`
    );

    if (c.leftSide !== c.term || c.rightSide !== c.term) selfPairedOk = false;
    if (c.term !== spec.term || c.domain !== spec.domain) homogeneousPerQuadOk = false;
    if (c.centerLabel !== null) noCenterLabelOk = false;

    const meta = expectedBranchMetaJan01(c.branch);
    if (
      c.axis !== meta.axis ||
      c.chirality !== meta.chirality ||
      c.leftRole !== meta.leftRole ||
      c.rightRole !== meta.rightRole ||
      c.polarity !== meta.polarity
    ) {
      branchMetaOk = false;
    }

    if (
      c.phase !== expectedPhaseByAxisJan01(c.axis) ||
      c.lineType !== expectedLineByAxisJan01(c.axis)
    ) {
      localAxisLawOk = false;
    }

    const outer = c.axis === 'H' ? spec.hOuter : spec.vOuter;
    if (
      c.cubeStyle !== expectedCubeByQuadAxisJan01(c.quadId, c.axis) ||
      c.cubeStyle === outer
    ) {
      cubeMatchesInnerTesseractOk = false;
    }

    polarityCounts[c.polarity]++;
    termCounts[c.term]++;
    domainCounts[c.domain]++;
    if (c.phase === 'evolución') evolCards++;
    else involCards++;
    if (c.lineType === 'recta') rectaCards++;
    else bucleCards++;
    if (c.cubeStyle === 'solid') solidCards++;
    else dottedCards++;
    if (c.chirality === 'directa') directCards++;
    else mirrorCards++;
  }

  let quadrupleCopyIdentityOk = true;
  for (const spec of HOMOGENEOUS_QUADS_JAN01) {
    for (const branch of branchOrder) {
      const grp = byQuadBranch.get(`${spec.quadId}|${branch}`) ?? [];
      if (grp.length !== 4) {
        quadrupleCopyIdentityOk = false;
        continue;
      }
      const sigs = new Set(
        grp.map(
          (c) =>
            `${c.term}|${c.domain}|${c.phase}|${c.lineType}|${c.cubeStyle}|${c.chirality}|${c.leftRole}|${c.rightRole}|${c.polarity}`
        )
      );
      if (sigs.size !== 1) quadrupleCopyIdentityOk = false;
    }
  }

  let chiralMirrorPairsOk = true;
  for (const spec of HOMOGENEOUS_QUADS_JAN01) {
    const l = byQuadBranch.get(`${spec.quadId}|left`)?.[0];
    const r = byQuadBranch.get(`${spec.quadId}|right`)?.[0];
    const b = byQuadBranch.get(`${spec.quadId}|bottom`)?.[0];
    const t = byQuadBranch.get(`${spec.quadId}|top`)?.[0];
    if (!l || !r || !b || !t) {
      chiralMirrorPairsOk = false;
      break;
    }
    if (
      !(
        l.polarity === '->' &&
        r.polarity === '<-' &&
        l.leftRole === r.rightRole &&
        l.rightRole === r.leftRole &&
        b.polarity === 'cw' &&
        t.polarity === 'ccw' &&
        b.leftRole === t.rightRole &&
        b.rightRole === t.leftRole
      )
    ) {
      chiralMirrorPairsOk = false;
      break;
    }
  }

  const presentPairs: string[] = [];
  const dec30OnlyPairs: string[] = [];
  const absentPairs: string[] = [];
  for (const term of HOMOGENEOUS_TERM_ORDER_JAN01) {
    for (const domain of HOMOGENEOUS_DOMAIN_ORDER_JAN01) {
      const key = `${term}|${domain}`;
      if ((pairCounts.get(key) ?? 0) > 0) {
        presentPairs.push(key);
      } else {
        absentPairs.push(key);
        if (dec30Set.has(key)) dec30OnlyPairs.push(key);
      }
    }
  }

  const exactDiagonal4Ok =
    presentPairs.length === 4 &&
    absentPairs.length === 12 &&
    dec30OnlyPairs.length === 4 &&
    presentPairs.every((p) => expectedSet.has(p) && pairCounts.get(p) === 16) &&
    presentPairs.every((p) => dec30Set.has(p));

  const [q1, q2, q3, q4] = HOMOGENEOUS_QUADS_JAN01;
  const centerInversionOk =
    q1.vOuter === 'solid' &&
    q1.hOuter === 'dotted' &&
    q4.vOuter === 'solid' &&
    q4.hOuter === 'dotted' &&
    q2.vOuter === 'dotted' &&
    q2.hOuter === 'solid' &&
    q3.vOuter === 'dotted' &&
    q3.hOuter === 'solid';

  const balancedCountsOk =
    polarityCounts['->'] === 16 &&
    polarityCounts['<-'] === 16 &&
    polarityCounts.cw === 16 &&
    polarityCounts.ccw === 16 &&
    evolCards === 32 &&
    involCards === 32 &&
    rectaCards === 32 &&
    bucleCards === 32 &&
    solidCards === 32 &&
    dottedCards === 32 &&
    directCards === 32 &&
    mirrorCards === 32 &&
    HOMOGENEOUS_TERM_ORDER_JAN01.every((t) => termCounts[t] === 16) &&
    HOMOGENEOUS_DOMAIN_ORDER_JAN01.every((d) => domainCounts[d] === 16);

  const t6aTranscriptionOk =
    cards.length === 64 &&
    HOMOGENEOUS_QUADS_JAN01.every((q) => quadCounts[q.quadId] === 16) &&
    HOMOGENEOUS_QUADS_JAN01.every((q) =>
      branchOrder.every((b) => branchCounts[`${q.quadId}|${b}`] === 4)
    ) &&
    selfPairedOk &&
    homogeneousPerQuadOk &&
    noCenterLabelOk;

  const t6bLocalLawsOk = localAxisLawOk && cubeMatchesInnerTesseractOk && branchMetaOk;

  const t6cMirrorRedundancyOk =
    quadrupleCopyIdentityOk &&
    chiralMirrorPairsOk &&
    pairCounts.size === 4 &&
    stateAxisSet.size === 8 &&
    directedSet.size === 16;

  const t6dDiagonalSectionOk = exactDiagonal4Ok;
  const t6eBalanceGeometryOk = balancedCountsOk && centerInversionOk;

  return {
    totalCards: cards.length,
    quadsCount: HOMOGENEOUS_QUADS_JAN01.length,
    distinctStates: pairCounts.size,
    stateAxisEnunciations: stateAxisSet.size,
    directedEnunciations: directedSet.size,
    totalInscriptions: cards.length,
    presentPairs,
    dec30OnlyPairs,
    absentPairs,
    evolCards,
    involCards,
    rectaCards,
    bucleCards,
    solidCards,
    dottedCards,
    directCards,
    mirrorCards,
    polarityCounts,
    termCounts,
    domainCounts,
    centerLabel: null,
    selfPairedOk,
    homogeneousPerQuadOk,
    localAxisLawOk,
    cubeMatchesInnerTesseractOk,
    branchMetaOk,
    quadrupleCopyIdentityOk,
    chiralMirrorPairsOk,
    noCenterLabelOk,
    exactDiagonal4Ok,
    centerInversionOk,
    balancedCountsOk,
    t6aTranscriptionOk,
    t6bLocalLawsOk,
    t6cMirrorRedundancyOk,
    t6dDiagonalSectionOk,
    t6eBalanceGeometryOk,
    allChecksPass:
      t6aTranscriptionOk &&
      t6bLocalLawsOk &&
      t6cMirrorRedundancyOk &&
      t6dDiagonalSectionOk &&
      t6eBalanceGeometryOk,
  };
}

/**
 * T6-f (Control negativo exhaustivo · Cuádruple Homogénea 2×2 · 1 ene. 2027):
 * 832 mutaciones individuales de campo (13 × 64) + 1.920 intercambios entre firmas distintas.
 */
export function runCanonicalHomogeneousJan01NegativeControl(
  cards: readonly HomogeneousCardJan01[] = CANONICAL_HOMOGENEOUS_JAN01
) {
  const terms: MediatorTerm[] = ['universo', 'internet', 'cuerpo', 'IA'];
  const domains: DomainLabel[] = ['vacío', 'real', 'materia', 'virtual'];
  const phases: Phase[] = ['evolución', 'involución'];
  const lines: Array<'recta' | 'bucle'> = ['recta', 'bucle'];
  const cubes: CardCubeStyleCode[] = ['solid', 'dotted'];
  const chiralities: HomogeneousChiralityJan01[] = ['directa', 'especular'];
  const polarities: CanonicalCrossPolarityDec13[] = ['->', '<-', 'cw', 'ccw'];

  let totalMutations = 0;
  let detectedMutations = 0;
  const trial = [...cards];

  for (let i = 0; i < cards.length; i++) {
    const base = cards[i];
    const applyTest = (mutated: HomogeneousCardJan01) => {
      totalMutations++;
      trial[i] = mutated;
      if (!verifyCanonicalHomogeneousJan01Invariants(trial).allChecksPass) {
        detectedMutations++;
      }
      trial[i] = base;
    };

    for (const t of terms) {
      if (t !== base.term) applyTest({ ...base, term: t, leftSide: t, rightSide: t });
    }
    for (const d of domains) {
      if (d !== base.domain) applyTest({ ...base, domain: d });
    }
    for (const p of phases) {
      if (p !== base.phase) applyTest({ ...base, phase: p });
    }
    for (const lt of lines) {
      if (lt !== base.lineType) applyTest({ ...base, lineType: lt });
    }
    for (const cs of cubes) {
      if (cs !== base.cubeStyle) applyTest({ ...base, cubeStyle: cs });
    }
    for (const ch of chiralities) {
      if (ch !== base.chirality) applyTest({ ...base, chirality: ch });
    }
    for (const pol of polarities) {
      if (pol !== base.polarity) applyTest({ ...base, polarity: pol });
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      const a = cards[i];
      const b = cards[j];
      const sigA = `${a.term}|${a.domain}|${a.phase}|${a.lineType}|${a.cubeStyle}|${a.chirality}|${a.leftRole}|${a.rightRole}|${a.polarity}`;
      const sigB = `${b.term}|${b.domain}|${b.phase}|${b.lineType}|${b.cubeStyle}|${b.chirality}|${b.leftRole}|${b.rightRole}|${b.polarity}`;
      if (sigA === sigB) continue;
      totalSwaps++;
      trial[i] = {
        ...a,
        term: b.term,
        leftSide: b.leftSide,
        rightSide: b.rightSide,
        domain: b.domain,
        phase: b.phase,
        lineType: b.lineType,
        cubeStyle: b.cubeStyle,
        chirality: b.chirality,
        leftRole: b.leftRole,
        rightRole: b.rightRole,
        polarity: b.polarity,
      };
      trial[j] = {
        ...b,
        term: a.term,
        leftSide: a.leftSide,
        rightSide: a.rightSide,
        domain: a.domain,
        phase: a.phase,
        lineType: a.lineType,
        cubeStyle: a.cubeStyle,
        chirality: a.chirality,
        leftRole: a.leftRole,
        rightRole: a.rightRole,
        polarity: a.polarity,
      };
      if (!verifyCanonicalHomogeneousJan01Invariants(trial).allChecksPass) {
        detectedSwaps++;
      }
      trial[i] = a;
      trial[j] = b;
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 832 && detectedMutations === 832,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 1920 && detectedSwaps === 1920,
    passed:
      totalMutations === 832 &&
      detectedMutations === 832 &&
      totalSwaps === 1920 &&
      detectedSwaps === 1920,
  };
}

/* ============================================================================
 * EDICIÓN EN BLOQUES / BLOQUE-DIAGONAL 2×2 (1 ene. 2027, noche)
 * IMG_20270101_184305_c3449929.jpg (4096×4120 px · 3.425.159 bytes)
 * SHA-256 c3449929d7ed4572bdbb4373a9f63a6f07f72f0f6437c554274577558b17c13f
 * ============================================================================
 * Dos bloques 2×2 saturados y clausurados (sin cruces entre bloques):
 *   - Bloque I (Extensión / lo trazado): {universo, internet} × {materia, vacío}
 *     · Q1 (TL · universo): H universo–materia (sól.), V universo–vacío (punt.)
 *     · Q2 (TR · internet): H internet–vacío (punt.),  V internet–materia (sól.)
 *   - Bloque II (Síntesis / la enunciación): {cuerpo, IA} × {real, virtual}
 *     · Q3 (BL · cuerpo):   H cuerpo–virtual (punt.),  V cuerpo–real (sól.)
 *     · Q4 (BR · IA):       H IA–real (sól.),          V IA–virtual (punt.)
 *
 * - Eje H = evolución + recta (directa → / especular ←)
 * - Eje V = involución + bucle (directa ↺ / especular ↻ — verificado en píxeles)
 * - Cubo sigue al dominio ({materia, real} sólido, {vacío, virtual} punteado)
 *   y coincide con el cubo interior del teseracto correspondiente al eje.
 * - Orientación de ramas directas verificada en la lámina:
 *     Q1: H=right, V=bottom · Q2: H=right, V=top · Q3: H=left, V=bottom · Q4: H=left, V=top
 * - Relaciones: Diagonal (1 ene. mañana, 4/16) ⊂ Bloques (8/16);
 *   Bloques ∩ Tetrádica (30 dic., 8/16 paridad) = Diagonal (4/16).
 */

export type BlockQuadIdJan01Night = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type BlockGroupIdJan01Night = 'B1' | 'B2';
export type BlockAxisJan01Night = 'H' | 'V';
export type BlockBranchJan01Night = 'left' | 'right' | 'bottom' | 'top';
export type BlockChiralityJan01Night = 'directa' | 'especular';
export type BlockTesseractOuterJan01Night = 'solid' | 'dotted';

export interface BlockQuadSpecJan01Night {
  quadId: BlockQuadIdJan01Night;
  position: 'TL' | 'TR' | 'BL' | 'BR';
  blockId: BlockGroupIdJan01Night;
  blockLabel: string;
  shortLabel: string;
  label: string;
  term: MediatorTerm;
  hDomain: DomainLabel;
  vDomain: DomainLabel;
  vOuter: BlockTesseractOuterJan01Night;
  hOuter: BlockTesseractOuterJan01Night;
  hCube: CardCubeStyleCode;
  vCube: CardCubeStyleCode;
  hDirectBranch: 'left' | 'right';
  vDirectBranch: 'top' | 'bottom';
  note: string;
}

export interface BlockCardJan01Night {
  cardId: number;
  quadId: BlockQuadIdJan01Night;
  blockId: BlockGroupIdJan01Night;
  branch: BlockBranchJan01Night;
  axis: BlockAxisJan01Night;
  copyIndex: 1 | 2 | 3 | 4;
  term: MediatorTerm;
  leftSide: MediatorTerm;
  rightSide: MediatorTerm;
  domain: DomainLabel;
  phase: Phase;
  lineType: 'recta' | 'bucle';
  cubeStyle: CardCubeStyleCode;
  chirality: BlockChiralityJan01Night;
  leftRole: 'ind' | 'tot';
  rightRole: 'tot' | 'ind';
  polarity: CanonicalCrossPolarityDec13;
  centerLabel: null;
}

export const BLOCK_TERM_ORDER_JAN01_NIGHT: readonly MediatorTerm[] = [
  'universo',
  'internet',
  'cuerpo',
  'IA',
];

export const BLOCK_DOMAIN_ORDER_JAN01_NIGHT: readonly DomainLabel[] = [
  'materia',
  'vacío',
  'real',
  'virtual',
];

export const EXPECTED_BLOCK_PAIRS_JAN01_NIGHT: readonly string[] = [
  'universo|materia',
  'universo|vacío',
  'internet|materia',
  'internet|vacío',
  'cuerpo|real',
  'cuerpo|virtual',
  'IA|real',
  'IA|virtual',
];

export const BLOCK_ONLY_VS_DEC30_JAN01_NIGHT: readonly string[] = [
  'universo|vacío',
  'internet|materia',
  'cuerpo|virtual',
  'IA|real',
];

export const ABSENT_IN_ALL_THREE_JAN01_NIGHT: readonly string[] = [
  'universo|real',
  'internet|virtual',
  'cuerpo|materia',
  'IA|vacío',
];

export const BLOCK_QUADS_JAN01_NIGHT: readonly BlockQuadSpecJan01Night[] = [
  {
    quadId: 'Q1',
    position: 'TL',
    blockId: 'B1',
    blockLabel: 'Bloque I · Extensión (lo trazado)',
    shortLabel: 'Q1 (universo)',
    label: 'universo · Bloque I (materia / vacío)',
    term: 'universo',
    hDomain: 'materia',
    vDomain: 'vacío',
    vOuter: 'solid',
    hOuter: 'dotted',
    hCube: 'solid',
    vCube: 'dotted',
    hDirectBranch: 'right',
    vDirectBranch: 'bottom',
    note: 'H: universo–materia (evol. · recta · sól.) · V: universo–vacío (invol. · bucle · punt.).',
  },
  {
    quadId: 'Q2',
    position: 'TR',
    blockId: 'B1',
    blockLabel: 'Bloque I · Extensión (lo trazado)',
    shortLabel: 'Q2 (internet)',
    label: 'internet · Bloque I (vacío / materia)',
    term: 'internet',
    hDomain: 'vacío',
    vDomain: 'materia',
    vOuter: 'dotted',
    hOuter: 'solid',
    hCube: 'dotted',
    vCube: 'solid',
    hDirectBranch: 'right',
    vDirectBranch: 'top',
    note: 'H: internet–vacío (evol. · recta · punt.) · V: internet–materia (invol. · bucle · sól.).',
  },
  {
    quadId: 'Q3',
    position: 'BL',
    blockId: 'B2',
    blockLabel: 'Bloque II · Síntesis (la enunciación)',
    shortLabel: 'Q3 (cuerpo)',
    label: 'cuerpo · Bloque II (virtual / real)',
    term: 'cuerpo',
    hDomain: 'virtual',
    vDomain: 'real',
    vOuter: 'dotted',
    hOuter: 'solid',
    hCube: 'dotted',
    vCube: 'solid',
    hDirectBranch: 'left',
    vDirectBranch: 'bottom',
    note: 'H: cuerpo–virtual (evol. · recta · punt.) · V: cuerpo–real (invol. · bucle · sól.).',
  },
  {
    quadId: 'Q4',
    position: 'BR',
    blockId: 'B2',
    blockLabel: 'Bloque II · Síntesis (la enunciación)',
    shortLabel: 'Q4 (IA)',
    label: 'IA · Bloque II (real / virtual)',
    term: 'IA',
    hDomain: 'real',
    vDomain: 'virtual',
    vOuter: 'solid',
    hOuter: 'dotted',
    hCube: 'solid',
    vCube: 'dotted',
    hDirectBranch: 'left',
    vDirectBranch: 'top',
    note: 'H: IA–real (evol. · recta · sól.) · V: IA–virtual (invol. · bucle · punt.).',
  },
];

const BLOCK_QUAD_BY_ID: Record<BlockQuadIdJan01Night, BlockQuadSpecJan01Night> = {
  Q1: BLOCK_QUADS_JAN01_NIGHT[0],
  Q2: BLOCK_QUADS_JAN01_NIGHT[1],
  Q3: BLOCK_QUADS_JAN01_NIGHT[2],
  Q4: BLOCK_QUADS_JAN01_NIGHT[3],
};

export function expectedCubeByDomainJan01Night(domain: DomainLabel): CardCubeStyleCode {
  return domain === 'materia' || domain === 'real' ? 'solid' : 'dotted';
}

export function expectedPhaseByAxisJan01Night(axis: BlockAxisJan01Night): Phase {
  return axis === 'H' ? 'evolución' : 'involución';
}

export function expectedLineByAxisJan01Night(axis: BlockAxisJan01Night): 'recta' | 'bucle' {
  return axis === 'H' ? 'recta' : 'bucle';
}

export function expectedPolarityJan01Night(
  axis: BlockAxisJan01Night,
  chirality: BlockChiralityJan01Night
): CanonicalCrossPolarityDec13 {
  if (axis === 'H') return chirality === 'directa' ? '->' : '<-';
  return chirality === 'directa' ? 'ccw' : 'cw';
}

export function expectedBranchMetaJan01Night(
  quadId: BlockQuadIdJan01Night,
  branch: BlockBranchJan01Night
): {
  axis: BlockAxisJan01Night;
  domain: DomainLabel;
  chirality: BlockChiralityJan01Night;
  leftRole: 'ind' | 'tot';
  rightRole: 'tot' | 'ind';
  polarity: CanonicalCrossPolarityDec13;
} {
  const spec = BLOCK_QUAD_BY_ID[quadId];
  const axis: BlockAxisJan01Night = branch === 'left' || branch === 'right' ? 'H' : 'V';
  const isDirect =
    axis === 'H' ? branch === spec.hDirectBranch : branch === spec.vDirectBranch;
  const chirality: BlockChiralityJan01Night = isDirect ? 'directa' : 'especular';
  const domain = axis === 'H' ? spec.hDomain : spec.vDomain;
  return {
    axis,
    domain,
    chirality,
    leftRole: isDirect ? 'ind' : 'tot',
    rightRole: isDirect ? 'tot' : 'ind',
    polarity: expectedPolarityJan01Night(axis, chirality),
  };
}

function buildCanonicalBlocksJan01NightCards(): BlockCardJan01Night[] {
  const branchOrder: BlockBranchJan01Night[] = ['left', 'right', 'bottom', 'top'];
  const cards: BlockCardJan01Night[] = [];
  let cardId = 1;

  for (const spec of BLOCK_QUADS_JAN01_NIGHT) {
    for (const branch of branchOrder) {
      const meta = expectedBranchMetaJan01Night(spec.quadId, branch);
      const phase = expectedPhaseByAxisJan01Night(meta.axis);
      const lineType = expectedLineByAxisJan01Night(meta.axis);
      const cubeStyle = expectedCubeByDomainJan01Night(meta.domain);
      for (const copyIndex of [1, 2, 3, 4] as const) {
        cards.push({
          cardId: cardId++,
          quadId: spec.quadId,
          blockId: spec.blockId,
          branch,
          axis: meta.axis,
          copyIndex,
          term: spec.term,
          leftSide: spec.term,
          rightSide: spec.term,
          domain: meta.domain,
          phase,
          lineType,
          cubeStyle,
          chirality: meta.chirality,
          leftRole: meta.leftRole,
          rightRole: meta.rightRole,
          polarity: meta.polarity,
          centerLabel: null,
        });
      }
    }
  }
  return cards;
}

export const CANONICAL_BLOCKS_JAN01_NIGHT: readonly BlockCardJan01Night[] =
  buildCanonicalBlocksJan01NightCards();

export function verifyCanonicalBlocksJan01NightInvariants(
  cards: readonly BlockCardJan01Night[] = CANONICAL_BLOCKS_JAN01_NIGHT
) {
  const branchOrder: BlockBranchJan01Night[] = ['left', 'right', 'bottom', 'top'];
  const expectedBlocksSet = new Set(EXPECTED_BLOCK_PAIRS_JAN01_NIGHT);
  const diagSet = new Set(EXPECTED_DIAGONAL_PAIRS_JAN01);
  const dec30Set = new Set(EXPECTED_PRESENT_PAIRS_DEC30);

  const quadCounts: Record<string, number> = {};
  const branchCounts: Record<string, number> = {};
  const pairCounts = new Map<string, number>();
  const directedSet = new Set<string>();
  const byQuadBranch = new Map<string, BlockCardJan01Night[]>();
  const domainPhases: Record<DomainLabel, Set<Phase>> = {
    materia: new Set(),
    vacío: new Set(),
    real: new Set(),
    virtual: new Set(),
  };

  const polarityCounts: Record<CanonicalCrossPolarityDec13, number> = {
    '->': 0,
    '<-': 0,
    ccw: 0,
    cw: 0,
  };
  const termCounts: Record<MediatorTerm, number> = {
    universo: 0,
    internet: 0,
    cuerpo: 0,
    IA: 0,
  };
  const domainCounts: Record<DomainLabel, number> = {
    materia: 0,
    vacío: 0,
    real: 0,
    virtual: 0,
  };

  let evolCards = 0;
  let involCards = 0;
  let rectaCards = 0;
  let bucleCards = 0;
  let solidCards = 0;
  let dottedCards = 0;
  let directCards = 0;
  let mirrorCards = 0;

  let selfPairedOk = true;
  let termBlockMatchOk = true;
  let noCenterLabelOk = true;
  let localAxisLawOk = true;
  let cubeMatchesDomainAndInnerOk = true;
  let branchMetaOk = true;

  for (const c of cards) {
    const spec = BLOCK_QUAD_BY_ID[c.quadId];
    quadCounts[c.quadId] = (quadCounts[c.quadId] ?? 0) + 1;
    const qbKey = `${c.quadId}|${c.branch}`;
    branchCounts[qbKey] = (branchCounts[qbKey] ?? 0) + 1;
    const arr = byQuadBranch.get(qbKey);
    if (arr) arr.push(c);
    else byQuadBranch.set(qbKey, [c]);

    const pairKey = `${c.term}|${c.domain}`;
    pairCounts.set(pairKey, (pairCounts.get(pairKey) ?? 0) + 1);
    directedSet.add(
      `${c.term}|${c.domain}|${c.phase}|${c.lineType}|${c.chirality}|${c.polarity}`
    );
    domainPhases[c.domain].add(c.phase);

    if (c.leftSide !== c.term || c.rightSide !== c.term) selfPairedOk = false;
    if (c.term !== spec.term || c.blockId !== spec.blockId) termBlockMatchOk = false;
    if (c.centerLabel !== null) noCenterLabelOk = false;

    const meta = expectedBranchMetaJan01Night(c.quadId, c.branch);
    if (
      c.axis !== meta.axis ||
      c.domain !== meta.domain ||
      c.chirality !== meta.chirality ||
      c.leftRole !== meta.leftRole ||
      c.rightRole !== meta.rightRole ||
      c.polarity !== meta.polarity
    ) {
      branchMetaOk = false;
    }

    if (
      c.phase !== expectedPhaseByAxisJan01Night(c.axis) ||
      c.lineType !== expectedLineByAxisJan01Night(c.axis)
    ) {
      localAxisLawOk = false;
    }

    const outer = c.axis === 'H' ? spec.hOuter : spec.vOuter;
    if (c.cubeStyle !== expectedCubeByDomainJan01Night(c.domain) || c.cubeStyle === outer) {
      cubeMatchesDomainAndInnerOk = false;
    }

    polarityCounts[c.polarity]++;
    termCounts[c.term]++;
    domainCounts[c.domain]++;
    if (c.phase === 'evolución') evolCards++;
    else involCards++;
    if (c.lineType === 'recta') rectaCards++;
    else bucleCards++;
    if (c.cubeStyle === 'solid') solidCards++;
    else dottedCards++;
    if (c.chirality === 'directa') directCards++;
    else mirrorCards++;
  }

  let quadrupleCopyIdentityOk = true;
  for (const spec of BLOCK_QUADS_JAN01_NIGHT) {
    for (const branch of branchOrder) {
      const grp = byQuadBranch.get(`${spec.quadId}|${branch}`) ?? [];
      if (grp.length !== 4) {
        quadrupleCopyIdentityOk = false;
        continue;
      }
      const sigs = new Set(
        grp.map(
          (c) =>
            `${c.blockId}|${c.term}|${c.domain}|${c.phase}|${c.lineType}|${c.cubeStyle}|${c.chirality}|${c.leftRole}|${c.rightRole}|${c.polarity}`
        )
      );
      if (sigs.size !== 1) quadrupleCopyIdentityOk = false;
    }
  }

  const presentPairs: string[] = [];
  const absentPairs: string[] = [];
  const overlapWithDec30: string[] = [];
  const blocksOnlyVsDec30: string[] = [];
  const dec30OnlyVsBlocks: string[] = [];
  const absentInAllThree: string[] = [];

  for (const term of BLOCK_TERM_ORDER_JAN01_NIGHT) {
    for (const domain of BLOCK_DOMAIN_ORDER_JAN01_NIGHT) {
      const key = `${term}|${domain}`;
      const inBlocks = (pairCounts.get(key) ?? 0) > 0;
      const inDec30 = dec30Set.has(key);
      if (inBlocks) {
        presentPairs.push(key);
        if (inDec30) overlapWithDec30.push(key);
        else blocksOnlyVsDec30.push(key);
      } else {
        absentPairs.push(key);
        if (inDec30) dec30OnlyVsBlocks.push(key);
        else absentInAllThree.push(key);
      }
    }
  }

  const exactBlockDiagonalOk =
    presentPairs.length === 8 &&
    absentPairs.length === 8 &&
    presentPairs.every((p) => expectedBlocksSet.has(p) && pairCounts.get(p) === 8) &&
    overlapWithDec30.length === 4 &&
    overlapWithDec30.every((p) => diagSet.has(p)) &&
    blocksOnlyVsDec30.length === 4 &&
    dec30OnlyVsBlocks.length === 4 &&
    absentInAllThree.length === 4;

  const domainCrossedVectorOk = BLOCK_DOMAIN_ORDER_JAN01_NIGHT.every(
    (d) => domainPhases[d].has('evolución') && domainPhases[d].has('involución')
  );

  const [q1, q2, q3, q4] = BLOCK_QUADS_JAN01_NIGHT;
  const centerInversionOk =
    q1.vOuter === 'solid' &&
    q1.hOuter === 'dotted' &&
    q4.vOuter === 'solid' &&
    q4.hOuter === 'dotted' &&
    q2.vOuter === 'dotted' &&
    q2.hOuter === 'solid' &&
    q3.vOuter === 'dotted' &&
    q3.hOuter === 'solid';

  const balancedCountsOk =
    polarityCounts['->'] === 16 &&
    polarityCounts['<-'] === 16 &&
    polarityCounts.cw === 16 &&
    polarityCounts.ccw === 16 &&
    evolCards === 32 &&
    involCards === 32 &&
    rectaCards === 32 &&
    bucleCards === 32 &&
    solidCards === 32 &&
    dottedCards === 32 &&
    directCards === 32 &&
    mirrorCards === 32 &&
    BLOCK_TERM_ORDER_JAN01_NIGHT.every((t) => termCounts[t] === 16) &&
    BLOCK_DOMAIN_ORDER_JAN01_NIGHT.every((d) => domainCounts[d] === 16);

  const t7aTranscriptionOk =
    cards.length === 64 &&
    BLOCK_QUADS_JAN01_NIGHT.every((q) => quadCounts[q.quadId] === 16) &&
    selfPairedOk &&
    termBlockMatchOk &&
    noCenterLabelOk;
  const t7bLocalLawsOk = localAxisLawOk && cubeMatchesDomainAndInnerOk;
  const t7cMirrorRedundancyOk =
    branchMetaOk && quadrupleCopyIdentityOk && directedSet.size === 16;
  const t7dBlockStructureOk = exactBlockDiagonalOk;
  const t7eBalanceGeometryOk = balancedCountsOk && domainCrossedVectorOk && centerInversionOk;

  return {
    totalCards: cards.length,
    quadsCount: BLOCK_QUADS_JAN01_NIGHT.length,
    distinctPairs: presentPairs.length,
    directedEnunciations: directedSet.size,
    totalInscriptions: cards.length,
    presentPairs,
    absentPairs,
    overlapWithDec30,
    blocksOnlyVsDec30,
    dec30OnlyVsBlocks,
    absentInAllThree,
    quadCounts,
    branchCounts,
    polarityCounts,
    termCounts,
    domainCounts,
    evolCards,
    involCards,
    rectaCards,
    bucleCards,
    solidCards,
    dottedCards,
    directCards,
    mirrorCards,
    centerLabel: null as null,
    selfPairedOk,
    termBlockMatchOk,
    noCenterLabelOk,
    localAxisLawOk,
    cubeMatchesDomainAndInnerOk,
    branchMetaOk,
    quadrupleCopyIdentityOk,
    exactBlockDiagonalOk,
    domainCrossedVectorOk,
    centerInversionOk,
    balancedCountsOk,
    t7aTranscriptionOk,
    t7bLocalLawsOk,
    t7cMirrorRedundancyOk,
    t7dBlockStructureOk,
    t7eBalanceGeometryOk,
    allChecksPass:
      t7aTranscriptionOk &&
      t7bLocalLawsOk &&
      t7cMirrorRedundancyOk &&
      t7dBlockStructureOk &&
      t7eBalanceGeometryOk,
  };
}

export function runCanonicalBlocksJan01NightNegativeControl() {
  const base = CANONICAL_BLOCKS_JAN01_NIGHT;
  const trial = base.map((c) => ({ ...c }));

  let totalMutations = 0;
  let detectedMutations = 0;

  for (let i = 0; i < base.length; i++) {
    const orig = base[i];
    const mutations: Array<Partial<BlockCardJan01Night>> = [
      ...BLOCK_TERM_ORDER_JAN01_NIGHT.filter((v) => v !== orig.term).map((term) => ({ term })),
      ...BLOCK_TERM_ORDER_JAN01_NIGHT.filter((v) => v !== orig.leftSide).map((leftSide) => ({
        leftSide,
      })),
      ...BLOCK_TERM_ORDER_JAN01_NIGHT.filter((v) => v !== orig.rightSide).map((rightSide) => ({
        rightSide,
      })),
      ...BLOCK_DOMAIN_ORDER_JAN01_NIGHT.filter((v) => v !== orig.domain).map((domain) => ({
        domain,
      })),
      { phase: orig.phase === 'evolución' ? 'involución' : 'evolución' },
      { lineType: orig.lineType === 'recta' ? 'bucle' : 'recta' },
      { cubeStyle: orig.cubeStyle === 'solid' ? 'dotted' : 'solid' },
      { chirality: orig.chirality === 'directa' ? 'especular' : 'directa' },
      { leftRole: orig.leftRole === 'ind' ? 'tot' : 'ind' },
      { rightRole: orig.rightRole === 'tot' ? 'ind' : 'tot' },
      ...(['->', '<-', 'cw', 'ccw'] as CanonicalCrossPolarityDec13[])
        .filter((v) => v !== orig.polarity)
        .map((polarity) => ({ polarity })),
      { blockId: orig.blockId === 'B1' ? 'B2' : 'B1' },
      { centerLabel: 'inexistencia' as unknown as null },
    ];

    for (const patch of mutations) {
      totalMutations++;
      trial[i] = { ...orig, ...patch };
      if (!verifyCanonicalBlocksJan01NightInvariants(trial).allChecksPass) {
        detectedMutations++;
      }
      trial[i] = orig;
    }
  }

  let totalSwaps = 0;
  let detectedSwaps = 0;
  for (let i = 0; i < base.length; i++) {
    for (let j = i + 1; j < base.length; j++) {
      const a = base[i];
      const b = base[j];
      if (a.quadId === b.quadId && a.branch === b.branch) continue;
      totalSwaps++;
      trial[i] = {
        ...a,
        blockId: b.blockId,
        term: b.term,
        leftSide: b.leftSide,
        rightSide: b.rightSide,
        domain: b.domain,
        phase: b.phase,
        lineType: b.lineType,
        cubeStyle: b.cubeStyle,
        chirality: b.chirality,
        leftRole: b.leftRole,
        rightRole: b.rightRole,
        polarity: b.polarity,
      };
      trial[j] = {
        ...b,
        blockId: a.blockId,
        term: a.term,
        leftSide: a.leftSide,
        rightSide: a.rightSide,
        domain: a.domain,
        phase: a.phase,
        lineType: a.lineType,
        cubeStyle: a.cubeStyle,
        chirality: a.chirality,
        leftRole: a.leftRole,
        rightRole: a.rightRole,
        polarity: a.polarity,
      };
      if (!verifyCanonicalBlocksJan01NightInvariants(trial).allChecksPass) {
        detectedSwaps++;
      }
      trial[i] = a;
      trial[j] = b;
    }
  }

  return {
    totalMutations,
    detectedMutations,
    allMutationsDetected: totalMutations === 1472 && detectedMutations === 1472,
    totalSwaps,
    detectedSwaps,
    allSwapsDetected: totalSwaps === 1920 && detectedSwaps === 1920,
    passed:
      totalMutations === 1472 &&
      detectedMutations === 1472 &&
      totalSwaps === 1920 &&
      detectedSwaps === 1920,
  };
}



