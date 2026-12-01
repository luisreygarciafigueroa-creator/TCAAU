import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CONFIGS,
  applyGroupAction,
  buildDirectedCandidates,
  buildMirrorPairs,
  buildNodes,
  buildReproducibleInventoryPayload,
  computeCanonicalManifestDigest,
  DIAGRAM_2X4_CELLS,
  evaluateCreationRule,
  findConnectingElement,
  MIXED_TESSERACT_CELLS,
  runInvarianceAudit,
  summarizeInventory,
  TWO_LINES_CELLS,
  verifyDiagram2x4Invariants,
  verifyGroupProperties,
  verifySuperpositionInvariants,
  verifyTwoLinesInvariants,
  verifyVerEquivariance,
  type GeneratorName,
} from './iomCore';

test('Inventario combinatorio canónico: 78 nodos y 390 candidatos (78 + 104 + 208)', () => {
  const nodes = buildNodes();
  const candidates = buildDirectedCandidates(nodes);
  const pairs = buildMirrorPairs(nodes);
  const summary = summarizeInventory(nodes, candidates, pairs);

  assert.equal(summary.totalNodes, 78);
  assert.equal(summary.totalCandidates, 390);
  assert.equal(summary.mirrorOfCount, 78);
  assert.equal(summary.createsCount, 104);
  assert.equal(summary.noneCount, 208);
  assert.equal(summary.unorderedMirrorPairs, 39);
  assert.equal(summary.lateralMirrorPairs, 26);
  assert.equal(summary.centerMirrorPairs, 13);
});

test('Teorema 3: creates nunca enlaza polos laterales directamente ni cruza tríadas', () => {
  const nodes = buildNodes();
  const t1e0 = nodes.find((n) => n.id === 'N01-E-P0')!;
  const t1i0 = nodes.find((n) => n.id === 'N01-I-P0')!;
  const t1i1 = nodes.find((n) => n.id === 'N01-I-P1')!;
  const t1i2 = nodes.find((n) => n.id === 'N01-I-P2')!;
  const t2i1 = nodes.find((n) => n.id === 'N02-I-P1')!;

  assert.equal(evaluateCreationRule(t1e0, t1i2).relation, 'mirrorOf');
  assert.equal(evaluateCreationRule(t1e0, t1i1).relation, 'creates');
  assert.equal(evaluateCreationRule(t1e0, t1i0).relation, 'none');
  assert.equal(evaluateCreationRule(t1e0, t2i1).relation, 'none');
});

test('§11.1 — Grupo G ≅ (Z₂)³ actúa libre, transitiva e involutivamente sobre T1..T8', () => {
  const props = verifyGroupProperties();
  assert.equal(props.order, 8);
  assert.equal(props.isFree, true);
  assert.equal(props.isTransitive, true);
  assert.equal(props.isInvolutive, true);
  assert.deepEqual(props.antipodalPairs, [
    ['T1', 'T5'],
    ['T2', 'T6'],
    ['T3', 'T7'],
    ['T4', 'T8'],
  ]);

  for (const a of ALL_CONFIGS) {
    for (const b of ALL_CONFIGS) {
      const g = findConnectingElement(a, b);
      assert.equal(applyGroupAction(a, g), b);
    }
  }
});

test('D12 — Ver es equivariante con todas las operaciones de G (σ, τ, ρ y compuestos)', () => {
  const gens: GeneratorName[] = ['e', 'σ', 'τ', 'ρ', 'στ', 'σρ', 'τρ', 'στρ'];
  for (const g of gens) {
    assert.equal(verifyVerEquivariance(g), true);
  }
});

test('§11.4 — Invariancia conserva 390/390 y el control negativo cae a 389/390', () => {
  const passAudit = runInvarianceAudit(false);
  assert.equal(passAudit.preservedUnderG, 390);
  assert.equal(passAudit.passed, true);

  const failAudit = runInvarianceAudit(true);
  assert.equal(failAudit.preservedUnderG, 389);
  assert.equal(failAudit.passed, false);
});

test('§7.6 & Fig. 2 (1 dic 2026) — Diagrama de las dos líneas: 16 celdas, 32 líneas, reflejo y espejo', () => {
  assert.equal(TWO_LINES_CELLS.length, 16);
  assert.equal(MIXED_TESSERACT_CELLS.length, 8);
  const twoLines = verifyTwoLinesInvariants();
  assert.equal(twoLines.totalLines, 32);
  assert.equal(twoLines.continuas, 8);
  assert.equal(twoLines.punteadas, 8);
  assert.equal(twoLines.allLabels4Times2And2, true);
  assert.equal(twoLines.reflejoValid, true);
  assert.equal(twoLines.espejoValid, true);
  assert.equal(twoLines.compuestaValid, true);
});

test('§7.6.5 & Fig. 3 — Diagrama 2×4 (28 nov 2026): 8 celdas, 16 transiciones, 4 apariciones fijas e inversión vertical', () => {
  assert.equal(DIAGRAM_2X4_CELLS.length, 8);
  const inv = verifyDiagram2x4Invariants();
  assert.equal(inv.totalTransitions, 16);
  assert.equal(inv.allFourAppear4Times, true);
  assert.equal(inv.eachArrowHasSingleDomain, true);
  assert.equal(inv.verticalInversionHolds, true);
});

test('§7.7 & R8 — Superposición 2×2: 32 trazos, 8 flechas equilibradas y ciclo de cuatro', () => {
  const sup = verifySuperpositionInvariants();
  assert.equal(sup.totalTraces, 32);
  assert.equal(sup.distinctArrows, 8);
  assert.equal(sup.everyArrowBalanced, true);
  assert.deepEqual(sup.fourCycleOrbit, ['internet', 'universo', 'IA', 'cuerpo', 'internet']);
});

test('§11.3 — Huella SHA-256 determinista del inventario canónico', async () => {
  const h1 = await computeCanonicalManifestDigest();
  const h2 = await computeCanonicalManifestDigest();
  assert.equal(h1.length, 64);
  assert.equal(h1, h2);
});

test('I6 & P3 — Exportación reproducible del núcleo conserva conteos y huella', async () => {
  const payload = await buildReproducibleInventoryPayload();
  assert.equal(payload.summary.totalNodes, 78);
  assert.equal(payload.summary.totalCandidates, 390);
  assert.equal(payload.mirrorPairs.length, 39);
  assert.equal(payload.candidates.length, 390);
  assert.equal(payload.sha256, await computeCanonicalManifestDigest());
});
