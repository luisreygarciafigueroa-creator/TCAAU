import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_CONFIGS,
  applyGroupAction,
  applyTwoLinesDirectionFlip,
  applyTwoLinesEspejo,
  applyTwoLinesReflejo,
  applyTwoLinesStyleFlip,
  buildDirectedCandidates,
  buildMirrorPairs,
  buildNodes,
  buildReproducibleInventoryPayload,
  BW_TABLE_DIAGONAL_CELLS,
  BLOCK_QUADS_JAN01_NIGHT,
  CANONICAL_BLOCKS_JAN01_NIGHT,
  CANONICAL_CARDS_DEC12_V1_1,
  CANONICAL_CROSS_DEC13_V1_1,
  CANONICAL_CROSS_DEC14_V1_1,
  CANONICAL_CROSS_DEC16_V1_1,
  CANONICAL_CROSS_DEC18_V1_1,
  CANONICAL_DUAL_FACES_DEC25,
  CANONICAL_HOMOGENEOUS_JAN01,
  CANONICAL_TETRADIC_DEC30,
  CANONICAL_FORMAT_C1_RULES,
  CANONICAL_HASHES,
  CANONICAL_TRIADS,
  COLOR_TABLE_DIAGONAL_CELLS,
  canonicalizeJsonC1,
  computeCanonicalManifestDigest,
  computeTwoPassFixedPointDigest,
  DIAGRAM_2X4_CELLS,
  DUAL_CUBE_COLOR_MATRIX_ROWS,
  DUAL_CUBE_MATRIX_ROWS,
  evaluateCreationRule,
  evaluateFormalRulePredicates,
  findConnectingElement,
  HORIZONTAL_CARDS_DEC10,
  HOMOGENEOUS_QUADS_JAN01,
  MIXED_TESSERACT_CELLS,
  runCanonicalBlocksJan01NightNegativeControl,
  runCanonicalCrossDec14NegativeControl,
  runCanonicalCrossDec16NegativeControl,
  runCanonicalCrossDec18NegativeControl,
  runCanonicalDualFacesDec25NegativeControl,
  runCanonicalHomogeneousJan01NegativeControl,
  runCanonicalTetradicDec30NegativeControl,
  runInvarianceAudit,
  runVerificationProtocolSuite,
  summarizeInventory,
  TETRADIC_DIAGRAMS_DEC30,
  TRIADIC_CARDS_DEC7,
  TWO_LINES_CELLS,
  VECTORIAL_CIRCUIT_20_STEPS,
  verifyCanonicalBlocksJan01NightInvariants,
  verifyCanonicalCardsDec12V11Invariants,
  verifyCanonicalCrossDec13V11Invariants,
  verifyCanonicalCrossDec14V11Invariants,
  verifyCanonicalCrossDec16V11Invariants,
  verifyCanonicalCrossDec18V11Invariants,
  verifyCanonicalDualFacesDec25Invariants,
  verifyCanonicalHomogeneousJan01Invariants,
  verifyCanonicalTetradicDec30Invariants,
  verifyColorTableAndCompareWithBW,
  verifyDiagram2x4Invariants,
  verifyDualCubeMatrixInvariants,
  verifyGroupProperties,
  verifyHorizontalCardsDec10Invariants,
  verifySuperpositionInvariants,
  verifyTriadicCardsDec7Invariants,
  verifyTwoLinesInvariants,
  verifyVerEquivariance,
  type GeneratorName,
} from './iomCore';

test('Inventario combinatorio canónico: 78 nodos, 13 tríadas (§4.3) y 390 candidatos (78 + 104 + 208)', () => {
  assert.equal(CANONICAL_TRIADS.length, 13);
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

  assert.equal(nodes.find((n) => n.id === 'N01-E-P0')?.term, 'animal');
  assert.equal(nodes.find((n) => n.id === 'N01-E-P1')?.term, 'humano');
  assert.equal(nodes.find((n) => n.id === 'N01-E-P2')?.term, 'IA');
  assert.equal(nodes.find((n) => n.id === 'N13-E-P1')?.term, 'cuántico');
});

test('Teorema 3 & FormalRules (§4.2): predicados booleanos y creates mediado', () => {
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

  const createsEval = evaluateFormalRulePredicates(t1e0, t1i1);
  assert.equal(createsEval.sameTriad, true);
  assert.equal(createsEval.oppositePhase, true);
  assert.equal(createsEval.mirrorPos, false);
  assert.equal(createsEval.createsPos, true);

  const mirrorEval = evaluateFormalRulePredicates(t1e0, t1i2);
  assert.equal(mirrorEval.mirrorPos, true);
  assert.equal(mirrorEval.createsPos, false);
});

test('§1.1 (Doc. Posición) — Circuito formal de 20 pasos de trayectoria (4 × 5)', () => {
  assert.equal(VECTORIAL_CIRCUIT_20_STEPS.length, 4);
  const totalSteps = VECTORIAL_CIRCUIT_20_STEPS.reduce((acc, t) => acc + t.axes.length, 0);
  assert.equal(totalSteps, 20);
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

test('§4.3 & §9 — Invariancia bajo ⟨φ, μ, ι⟩ ≅ (Z₂)³ conserva 3.120/3.120 (390 × 8) y control negativo 389/390', () => {
  const passAudit = runInvarianceAudit(false);
  assert.equal(passAudit.preservedUnderG, 390);
  assert.equal(passAudit.groupOrder, 8);
  assert.equal(passAudit.totalTransitions, 3120);
  assert.equal(passAudit.preservedTransitions, 3120);
  assert.equal(passAudit.centerStabilizerNonTrivial, true);
  assert.equal(passAudit.passed, true);

  const failAudit = runInvarianceAudit(true);
  assert.equal(failAudit.preservedUnderG, 389);
  assert.equal(failAudit.passed, false);
});

test('TCD §5 — Diagrama de las dos líneas (versión vigente): polaridad fija, estilo por (pareja, bloque), d local y dos órbitas portadoras', () => {
  assert.equal(TWO_LINES_CELLS.length, 16);
  assert.equal(MIXED_TESSERACT_CELLS.length, 8);
  const twoLines = verifyTwoLinesInvariants();
  assert.equal(twoLines.totalCells, 16);
  assert.equal(twoLines.totalLines, 32);
  assert.equal(twoLines.continuas, 8);
  assert.equal(twoLines.superpuestas, 8);
  assert.equal(twoLines.rightCount, 8);
  assert.equal(twoLines.leftCount, 8);
  assert.equal(twoLines.fixedPolarityHolds, true);
  assert.equal(twoLines.fixedPairsHold, true);
  assert.equal(twoLines.styleIsFunctionOfPairAndBlock, true);
  assert.equal(twoLines.styleByPairHolds, true);
  assert.equal(twoLines.blocks2And3Identical, true);
  assert.equal(twoLines.dInvolutionValid, true);
  assert.equal(twoLines.sPartialValid, true);
  assert.equal(twoLines.espejoValid, true);
  assert.equal(twoLines.reflejoValid, true);
  assert.equal(twoLines.carrierTorsorsValid, true);
  assert.deepEqual(twoLines.carrierOrbits, [
    [1, 4, 14, 15],
    [2, 3, 13, 16],
  ]);

  // Comprobar acción parcial s = (1 14)(4 15)(2 13)(3 16): definida en portadores, nula en dominios (5, 6)
  assert.equal(applyTwoLinesStyleFlip(1)?.id, 14);
  assert.equal(applyTwoLinesStyleFlip(2)?.id, 13);
  assert.equal(applyTwoLinesStyleFlip(3)?.id, 16);
  assert.equal(applyTwoLinesStyleFlip(4)?.id, 15);
  assert.equal(applyTwoLinesStyleFlip(5), null);
  assert.equal(applyTwoLinesStyleFlip(6), null);

  // Comprobar d local por bloque (1 4)(2 3)(5 8)... y espejo (B1↔B4 intercambio, B2↔B3 identidad)
  assert.equal(applyTwoLinesDirectionFlip(1).id, 4);
  assert.equal(applyTwoLinesDirectionFlip(2).id, 3);
  assert.equal(applyTwoLinesDirectionFlip(13).id, 16);
  assert.equal(applyTwoLinesEspejo(1).id, 14);
  assert.equal(applyTwoLinesEspejo(5).id, 9);
  assert.equal(applyTwoLinesReflejo(1).id, 5);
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

test('§5.1 & §11.3 — Huella SHA-256 determinista y punto fijo de doble pasada', async () => {
  const h1 = await computeCanonicalManifestDigest();
  const h2 = await computeCanonicalManifestDigest();
  assert.equal(h1.length, 64);
  assert.equal(h1, h2);

  const fp = await computeTwoPassFixedPointDigest();
  assert.equal(fp.idempotent, true);
  assert.equal(fp.pass1Hash, fp.pass2Hash);
  assert.equal(CANONICAL_HASHES.manifestSha256.length, 64);
  assert.equal(CANONICAL_HASHES.pass1Hash, CANONICAL_HASHES.pass2Hash);
});

test('I6 & P3 — Exportación reproducible del núcleo conserva conteos, tríadas y huella', async () => {
  const payload = await buildReproducibleInventoryPayload();
  assert.equal(payload.summary.totalNodes, 78);
  assert.equal(payload.summary.totalCandidates, 390);
  assert.equal(payload.triads.length, 13);
  assert.equal(payload.mirrorPairs.length, 39);
  assert.equal(payload.candidates.length, 390);
  assert.equal(payload.sha256, await computeCanonicalManifestDigest());
});

test('§9.1 (C-1) & Apéndice B — Serialización canónica JCS+NFC, exclusión R-4 y suite de protocolo T0–T4', async () => {
  assert.equal(CANONICAL_FORMAT_C1_RULES.length, 6);
  const nfdKey = 'vac\u0069\u0301o'; // vacio + combining acute on i
  const serialized = canonicalizeJsonC1({
    z: 1,
    pass1Hash: 'must-be-excluded',
    pass2Hash: 'must-be-excluded',
    sha256: 'must-be-excluded',
    [nfdKey]: 'teor\u0069\u0301a',
    a: [1, 2, 3],
  });
  assert.equal(serialized, '{"a":[1,2,3],"vacío":"teoría","z":1}');
  assert.throws(() => canonicalizeJsonC1({ bad: 1.5 }));
  assert.equal(CANONICAL_HASHES.repoHistoricalCurrentPrefix, '334965f8...');

  const suite = await runVerificationProtocolSuite();
  assert.equal(suite.acceptancePassed, true);
  assert.equal(suite.checks.length, 5);
  assert.equal(suite.checks.every((c) => c.passed), true);
});

test('5 dic 2026 — Lámina dual de teseractos y matriz 16×2: 32 entradas, 2 recta + 2 bucle en portadores y espejo B2↔B3', () => {
  assert.equal(DUAL_CUBE_MATRIX_ROWS.length, 16);
  const inv = verifyDualCubeMatrixInvariants();
  assert.equal(inv.totalEntries, 32);
  assert.equal(inv.continuoCount, 16);
  assert.equal(inv.superpuestoCount, 16);
  assert.equal(inv.rectaRight, 8);
  assert.equal(inv.rectaLeft, 8);
  assert.equal(inv.bucleCW, 8);
  assert.equal(inv.bucleCCW, 8);
  assert.equal(inv.everyRowMixedStyle, true);
  assert.equal(inv.everyRowHomogeneousLineType, true);
  assert.equal(inv.everyTermAppearsFourTimes, true);
  assert.equal(inv.carriersSplitTwoRectaTwoBucle, true);
  assert.equal(inv.domainsKeepFixedPolarity, true);
  assert.equal(inv.domainsKeepFixedStyle, true);
  assert.equal(inv.carriersFlipStyleB1ToB4, true);
  assert.equal(inv.domainsSwapAndInvertAcrossMirror, true);
});

test('5 dic 2026 (PDF Fig. 2 color) — Ley de 4 colores, reflexión c↔17−c vs traslación f↔f+8 y discrepancia exacta de 8 filas vs B&N (E-1, E-2)', () => {
  assert.equal(DUAL_CUBE_COLOR_MATRIX_ROWS.length, 16);
  assert.equal(COLOR_TABLE_DIAGONAL_CELLS.length, 16);
  const audit = verifyColorTableAndCompareWithBW();
  assert.equal(audit.form1ColorsFixed, true);
  assert.equal(audit.everyCarrierHasAllFourColors, true);
  assert.equal(audit.parityColorLawHolds, true);
  assert.equal(audit.translationPreservesColorPattern, true);
  assert.equal(audit.verticalMirrorPreservesDirsAndFlipsStyleAndColors, true);
  assert.equal(audit.sameDiagonalMultisetAsBW, true);
  assert.deepEqual(audit.differingRowIndices, [5, 6, 7, 8, 13, 14, 15, 16]);
  // Orden de lectura de las 16 celdas diagonales en la Figura 2 vigente (B&N, p. 13)
  assert.equal(BW_TABLE_DIAGONAL_CELLS.length, 16);
  assert.deepEqual(
    BW_TABLE_DIAGONAL_CELLS.slice(4, 8).map((c) => c.recta.term),
    ['materia', 'vacío', 'materia', 'vacío']
  );
  assert.deepEqual(
    BW_TABLE_DIAGONAL_CELLS.slice(12, 16).map((c) => c.recta.term),
    ['cuerpo', 'internet', 'universo', 'IA']
  );
});

test('7 dic 2026 — 8 tarjetas triádicas 3×3: acoplamiento fase↔cubo↔dominio, involución k↔k+4 y quiasmo R8', () => {
  assert.equal(TRIADIC_CARDS_DEC7.length, 8);
  const inv = verifyTriadicCardsDec7Invariants();
  assert.equal(inv.solidCards, 4);
  assert.equal(inv.dashedCards, 4);
  assert.equal(inv.phaseCubeDomainLocked, true);
  assert.equal(inv.lineTypeDomainLocked, true);
  assert.equal(inv.carrierDirectionLocked, true);
  assert.equal(inv.mirrorInvolutionHolds, true);
  assert.equal(inv.chiasmR8Holds, true);
  assert.equal(inv.eachDomainAppearsTwice, true);
});

test('10 dic 2026 — Diagrama Canónico Horizontal (Fig. 2 · T4-a..T4-i): simetría bilateral, equiparación §7.7 y quiasmo R8', () => {
  assert.equal(HORIZONTAL_CARDS_DEC10.length, 8);
  const inv = verifyHorizontalCardsDec10Invariants();
  assert.equal(inv.totalCards, 8);
  assert.equal(inv.solidCards, 4);
  assert.equal(inv.dashedCards, 4);
  assert.equal(inv.eachDomainAppearsTwice, true);
  assert.equal(inv.phaseByRowLocked, true);
  assert.equal(inv.columnPhaseDomainLocked, true);
  assert.equal(inv.cubeStyleByDomainLocked, true);
  assert.equal(inv.lineTypeByDomainLocked, true);
  assert.equal(inv.polarityOrientationByRowLocked, true);
  assert.equal(inv.bilateralMirrorHolds, true);
  assert.equal(inv.allRulesPass, true);
});

test('12 dic 2026 — 16 Tarjetas Canónicas IOM/TCD v1.1.0 (T4-a..T4-c): clausura, geometría y 8 pares inversos exactos', () => {
  assert.equal(CANONICAL_CARDS_DEC12_V1_1.length, 16);
  const inv = verifyCanonicalCardsDec12V11Invariants();
  assert.equal(inv.totalCards, 16);
  assert.equal(inv.image1Count, 8);
  assert.equal(inv.image2Count, 8);
  assert.equal(inv.solidCards, 8);
  assert.equal(inv.dottedCards, 8);
  assert.equal(inv.t4aClosureOk, true);
  assert.equal(inv.t4bGeometryOk, true);
  assert.equal(inv.t4cSymmetryOk, true);
  assert.deepEqual(inv.inversePairs, [
    [1, 8],
    [2, 7],
    [3, 6],
    [4, 5],
    [9, 16],
    [10, 15],
    [11, 14],
    [12, 13],
  ]);
  assert.equal(inv.visualDualsHold, true);
  assert.equal(inv.eachDomainAppearsFourTimes, true);
  assert.equal(inv.allChecksPass, true);

  // Control negativo: mutar una tarjeta rompe T4-a / T4-c
  const mutated = CANONICAL_CARDS_DEC12_V1_1.map((c) =>
    c.cardId === 1 ? { ...c, phase: 'evolución' as const } : c
  );
  const neg = verifyCanonicalCardsDec12V11Invariants(mutated);
  assert.equal(neg.t4aClosureOk, false);
  assert.equal(neg.t4cSymmetryOk, false);
  assert.equal(neg.allChecksPass, false);
});

test('13 dic 2026 (tarde) — Diagrama Canónico v1.1.0 Composición Principal en Cruz (T4-a..T4-c + Klein V4 = {e, M, I, D}): fases por dominio, polaridades por brazo, transversal completo y V ↔ H', () => {
  assert.equal(CANONICAL_CROSS_DEC13_V1_1.length, 16);
  const inv = verifyCanonicalCrossDec13V11Invariants();
  assert.equal(inv.totalCards, 16);
  assert.equal(inv.verticalCards, 8);
  assert.equal(inv.horizontalCards, 8);
  assert.equal(inv.solidCards, 8);
  assert.equal(inv.dottedCards, 8);
  assert.equal(inv.straightCards, 8);
  assert.equal(inv.loopCards, 8);
  assert.equal(inv.t4aClosureOk, true);
  assert.equal(inv.t4bGeometryOk, true);
  assert.equal(inv.t4cSymmetryOk, true);
  assert.equal(inv.phaseByDomainOk, true);
  assert.equal(inv.roleByGroupDispositionOk, true);
  assert.equal(inv.eachBranchCompleteTransversalOk, true);
  assert.deepEqual(inv.polarityCounts, {
    '->': 8,
    '<-': 8,
    ccw: 8,
    cw: 8,
  });
  assert.equal(inv.polarityCountsBalanced, true);
  assert.deepEqual(inv.inversePairs, [
    [1, 6],
    [2, 5],
    [3, 8],
    [4, 7],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ]);
  assert.deepEqual(inv.oppositeArmPairs, [
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 8],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ]);
  assert.deepEqual(inv.antipodePairs, [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ]);
  assert.equal(inv.oppositeArmHolds, true);
  assert.equal(inv.antipodeNeighborsHold, true);
  assert.equal(inv.kleinThreeInvolutionsHold, true);
  assert.deepEqual(inv.kleinOrbits, [
    [1, 2, 5, 6],
    [3, 4, 7, 8],
    [9, 10, 13, 14],
    [11, 12, 15, 16],
  ]);
  assert.equal(inv.crossDispositionDualsHold, true);
  assert.equal(inv.pairDomainCrossCompleteOk, true);
  assert.equal(inv.eachDomainAppearsFourTimes, true);
  assert.equal(inv.eachLabelAppearsEightTimes, true);
  assert.deepEqual(inv.labelCounts, {
    universo: 8,
    cuerpo: 8,
    internet: 8,
    IA: 8,
  });
  assert.equal(inv.allChecksPass, true);

  // Control negativo 1: mutar la fase de la Card 1 rompe la regla de fase por dominio y M (T4-c)
  const mutated = CANONICAL_CROSS_DEC13_V1_1.map((c) =>
    c.cardId === 1 ? { ...c, phase: 'evolución' as const } : c
  );
  const neg = verifyCanonicalCrossDec13V11Invariants(mutated);
  assert.equal(neg.phaseByDomainOk, false);
  assert.equal(neg.t4cSymmetryOk, false);
  assert.equal(neg.allChecksPass, false);

  // Control negativo 2: invertir la polaridad de la Card 3 rompe T4-b y el balance 8/8/8/8
  const mutatedPol = CANONICAL_CROSS_DEC13_V1_1.map((c) =>
    c.cardId === 3 ? { ...c, leftPolarity: 'cw' as const, rightPolarity: 'cw' as const } : c
  );
  const negPol = verifyCanonicalCrossDec13V11Invariants(mutatedPol);
  assert.equal(negPol.t4bGeometryOk, false);
  assert.equal(negPol.polarityCountsBalanced, false);
  assert.equal(negPol.allChecksPass, false);

  // Control negativo 3: romper el emparejamiento de brazos opuestos rompe la clausura de Klein
  const mutatedArm = CANONICAL_CROSS_DEC13_V1_1.map((c) =>
    c.cardId === 1 ? { ...c, oppositeArmPartnerId: 7 } : c
  );
  const negArm = verifyCanonicalCrossDec13V11Invariants(mutatedArm);
  assert.equal(negArm.oppositeArmHolds, false);
  assert.equal(negArm.kleinThreeInvolutionsHold, false);
  assert.equal(negArm.allChecksPass, false);
});

test('14 dic 2026 (autoemparejamiento · fase por línea) — Diagrama Canónico v1.1.0 (T4-a..T4-f): Klein V4 = {e, O, V, C}, confinamiento por identidad y control negativo exhaustivo (208+120)', () => {
  assert.equal(CANONICAL_CROSS_DEC14_V1_1.length, 16);
  const inv = verifyCanonicalCrossDec14V11Invariants();
  assert.equal(inv.totalCards, 16);
  assert.equal(inv.verticalCards, 8);
  assert.equal(inv.horizontalCards, 8);
  assert.equal(inv.solidCards, 8);
  assert.equal(inv.dottedCards, 8);
  assert.equal(inv.straightCards, 8);
  assert.equal(inv.loopCards, 8);
  assert.equal(inv.t4aTranscriptionOk, true);
  assert.equal(inv.t4bSymmetryOk, true);
  assert.equal(inv.t4cKleinOk, true);
  assert.equal(inv.t4dClosureOk, true);
  assert.equal(inv.t4eGeometryOk, true);
  assert.equal(inv.selfPairedOk, true);
  assert.equal(inv.eachBranchCompleteTransversalOk, true);
  assert.equal(inv.rolesByBranchOk, true);
  assert.equal(inv.cubeByDomainOk, true);
  assert.equal(inv.phaseByLineOk, true);
  assert.equal(inv.polarityByBranchOk, true);
  assert.deepEqual(inv.polarityCounts, {
    '->': 8,
    '<-': 8,
    ccw: 8,
    cw: 8,
  });
  assert.equal(inv.polarityCountsBalanced, true);
  assert.deepEqual(inv.oppositePairs, [
    [1, 8],
    [2, 7],
    [3, 6],
    [4, 5],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ]);
  assert.deepEqual(inv.neighborPairs, [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ]);
  assert.deepEqual(inv.compPairs, [
    [1, 7],
    [2, 8],
    [3, 5],
    [4, 6],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ]);
  assert.deepEqual(inv.kleinOrbits, [
    [1, 2, 7, 8],
    [3, 4, 5, 6],
    [9, 10, 13, 14],
    [11, 12, 15, 16],
  ]);
  assert.equal(inv.identityConfinementOk, true);
  assert.equal(inv.distinctTermDomainPairs, 8);
  assert.equal(inv.doubleAppearanceOppositeArmsOk, true);
  assert.equal(inv.eachDomainAppearsFourTimes, true);
  assert.equal(inv.eachLabelAppearsEightTimes, true);
  assert.deepEqual(inv.labelCounts, {
    universo: 8,
    cuerpo: 8,
    internet: 8,
    IA: 8,
  });
  assert.equal(inv.allChecksPass, true);

  // T4-f control negativo exhaustivo (208 mutaciones de un campo + 120 intercambios de tarjetas)
  const negControl = runCanonicalCrossDec14NegativeControl();
  assert.equal(negControl.totalMutations, 208);
  assert.equal(negControl.detectedMutations, 208);
  assert.equal(negControl.allMutationsDetected, true);
  assert.equal(negControl.totalSwaps, 120);
  assert.equal(negControl.detectedSwaps, 120);
  assert.equal(negControl.allSwapsDetected, true);
  assert.equal(negControl.passed, true);
});

test('20. Composición Principal 16 dic. 2026 (autoemparejamiento, confinamento {cuerpo, universo} y Klein V4 T4-a..T4-f)', () => {
  assert.equal(CANONICAL_CROSS_DEC16_V1_1.length, 16);
  const inv = verifyCanonicalCrossDec16V11Invariants();

  assert.equal(inv.totalCards, 16);
  assert.equal(inv.verticalCards, 8);
  assert.equal(inv.horizontalCards, 8);
  assert.equal(inv.solidCards, 8);
  assert.equal(inv.dottedCards, 8);
  assert.equal(inv.straightCards, 8);
  assert.equal(inv.loopCards, 8);
  assert.equal(inv.t4aTranscriptionOk, true);
  assert.equal(inv.t4bSymmetryOk, true);
  assert.equal(inv.t4cKleinOk, true);
  assert.equal(inv.t4dClosureOk, true);
  assert.equal(inv.t4eGeometryOk, true);
  assert.equal(inv.selfPairedOk, true);
  assert.equal(inv.eachBranchCompleteTransversalOk, true);
  assert.equal(inv.rolesByBranchOk, true);
  assert.equal(inv.cubeByDomainOk, true);
  assert.equal(inv.phaseByLineOk, true);
  assert.equal(inv.polarityByBranchOk, true);
  assert.deepEqual(inv.polarityCounts, {
    '->': 8,
    '<-': 8,
    ccw: 8,
    cw: 8,
  });
  assert.equal(inv.polarityCountsBalanced, true);
  assert.deepEqual(inv.oppositePairs, [
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 8],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ]);
  assert.deepEqual(inv.neighborPairs, [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ]);
  assert.deepEqual(inv.compPairs, [
    [1, 6],
    [2, 5],
    [3, 8],
    [4, 7],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ]);
  assert.deepEqual(inv.kleinOrbits, [
    [1, 2, 5, 6],
    [3, 4, 7, 8],
    [9, 10, 13, 14],
    [11, 12, 15, 16],
  ]);
  assert.equal(inv.identityConfinementOk, true);
  assert.equal(inv.distinctTermDomainPairs, 8);
  assert.equal(inv.doubleAppearanceOppositeArmsOk, true);
  assert.equal(inv.eachDomainAppearsFourTimes, true);
  assert.equal(inv.eachLabelAppearsEightTimes, true);
  assert.deepEqual(inv.labelCounts, {
    universo: 8,
    cuerpo: 8,
    internet: 8,
    IA: 8,
  });
  assert.equal(inv.allChecksPass, true);

  // T4-f control negativo exhaustivo (208 mutaciones de un campo + 120 intercambios de tarjetas)
  const negControl = runCanonicalCrossDec16NegativeControl();
  assert.equal(negControl.totalMutations, 208);
  assert.equal(negControl.detectedMutations, 208);
  assert.equal(negControl.allMutationsDetected, true);
  assert.equal(negControl.totalSwaps, 120);
  assert.equal(negControl.detectedSwaps, 120);
  assert.equal(negControl.allSwapsDetected, true);
  assert.equal(negControl.passed, true);
});

test('21. Composición Principal 18 dic. 2026 (autoemparejamiento, adelante arriba/derecha, centro «inexistencia» y Klein V4 T4-a..T4-f)', () => {
  assert.equal(CANONICAL_CROSS_DEC18_V1_1.length, 16);
  const inv = verifyCanonicalCrossDec18V11Invariants();

  assert.equal(inv.totalCards, 16);
  assert.equal(inv.verticalCards, 8);
  assert.equal(inv.horizontalCards, 8);
  assert.equal(inv.solidCards, 8);
  assert.equal(inv.dottedCards, 8);
  assert.equal(inv.straightCards, 8);
  assert.equal(inv.loopCards, 8);
  assert.equal(inv.centerLabel, 'inexistencia');
  assert.equal(inv.t4aTranscriptionOk, true);
  assert.equal(inv.t4bSymmetryOk, true);
  assert.equal(inv.t4cKleinOk, true);
  assert.equal(inv.t4dClosureOk, true);
  assert.equal(inv.t4eGeometryOk, true);
  assert.equal(inv.selfPairedOk, true);
  assert.equal(inv.eachBranchCompleteTransversalOk, true);
  assert.equal(inv.rolesByBranchOk, true);
  assert.equal(inv.cubeByDomainOk, true);
  assert.equal(inv.phaseByLineOk, true);
  assert.equal(inv.polarityByBranchOk, true);
  assert.deepEqual(inv.polarityCounts, {
    '->': 8,
    '<-': 8,
    ccw: 8,
    cw: 8,
  });
  assert.equal(inv.polarityCountsBalanced, true);
  assert.deepEqual(inv.oppositePairs, [
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 8],
    [9, 13],
    [10, 14],
    [11, 15],
    [12, 16],
  ]);
  assert.deepEqual(inv.neighborPairs, [
    [1, 2],
    [3, 4],
    [5, 6],
    [7, 8],
    [9, 10],
    [11, 12],
    [13, 14],
    [15, 16],
  ]);
  assert.deepEqual(inv.compPairs, [
    [1, 6],
    [2, 5],
    [3, 8],
    [4, 7],
    [9, 14],
    [10, 13],
    [11, 16],
    [12, 15],
  ]);
  assert.deepEqual(inv.kleinOrbits, [
    [1, 2, 5, 6],
    [3, 4, 7, 8],
    [9, 10, 13, 14],
    [11, 12, 15, 16],
  ]);
  assert.equal(inv.identityConfinementOk, true);
  assert.equal(inv.distinctTermDomainPairs, 8);
  assert.equal(inv.doubleAppearanceOppositeArmsOk, true);
  assert.equal(inv.armDirectionGeometryOk, true);
  assert.equal(inv.eachDomainAppearsFourTimes, true);
  assert.equal(inv.eachLabelAppearsEightTimes, true);
  assert.deepEqual(inv.labelCounts, {
    universo: 8,
    cuerpo: 8,
    internet: 8,
    IA: 8,
  });
  // Confirmar inversión de orientación horizontal frente al 16 dic. (derecha avanza, izquierda retrocede)
  assert.ok(
    CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'derecha').every(
      (c) => c.leftRole === 'ind' && (c.leftPolarity === '->' || c.leftPolarity === 'ccw')
    )
  );
  assert.ok(
    CANONICAL_CROSS_DEC18_V1_1.filter((c) => c.branch === 'izquierda').every(
      (c) => c.leftRole === 'tot' && (c.leftPolarity === '<-' || c.leftPolarity === 'cw')
    )
  );
  assert.equal(inv.allChecksPass, true);

  // T4-f control negativo exhaustivo (208 mutaciones de un campo + 120 intercambios de tarjetas)
  const negControl = runCanonicalCrossDec18NegativeControl();
  assert.equal(negControl.totalMutations, 208);
  assert.equal(negControl.detectedMutations, 208);
  assert.equal(negControl.allMutationsDetected, true);
  assert.equal(negControl.totalSwaps, 120);
  assert.equal(negControl.detectedSwaps, 120);
  assert.equal(negControl.allSwapsDetected, true);
  assert.equal(negControl.passed, true);
});

test('22. Edición Dos Caras 25 dic. 2026 (Lado A + Lado B = 32 configuraciones, 16/16 (término, dominio) × 2, Klein V₄ y control negativo 416+496)', () => {
  assert.equal(CANONICAL_DUAL_FACES_DEC25.length, 32);
  const inv = verifyCanonicalDualFacesDec25Invariants();

  assert.equal(inv.totalCards, 32);
  assert.equal(inv.faceACards, 16);
  assert.equal(inv.faceBCards, 16);
  assert.equal(inv.solidCards, 16);
  assert.equal(inv.dottedCards, 16);
  assert.equal(inv.straightCards, 16);
  assert.equal(inv.loopCards, 16);
  assert.equal(inv.evolCards, 16);
  assert.equal(inv.involCards, 16);
  assert.equal(inv.centerLabel, null);
  assert.equal(inv.t4aTranscriptionOk, true);
  assert.equal(inv.t4bSymmetryOk, true);
  assert.equal(inv.t4cKleinOk, true);
  assert.equal(inv.t4dClosureOk, true);
  assert.equal(inv.t4eGeometryOk, true);
  assert.equal(inv.distinctTermDomainPairs, 16);
  assert.equal(inv.fullClosure16x2Ok, true);
  assert.equal(inv.oppositePairs.length, 16);
  assert.equal(inv.centerInversionOk, true);
  assert.deepEqual(inv.polarityCounts, { '->': 8, '<-': 8, ccw: 8, cw: 8 });
  assert.deepEqual(inv.faceAPolarities, { '->': 4, '<-': 4, ccw: 4, cw: 4 });
  assert.deepEqual(inv.faceBPolarities, { '->': 4, '<-': 4, ccw: 4, cw: 4 });
  assert.deepEqual(inv.termCounts, { internet: 8, cuerpo: 8, universo: 8, IA: 8 });
  assert.deepEqual(inv.domainCounts, { vacío: 8, real: 8, materia: 8, virtual: 8 });
  assert.deepEqual(inv.phaseByTerm, {
    internet: { evolución: 6, involución: 2 },
    cuerpo: { evolución: 2, involución: 6 },
    universo: { evolución: 6, involución: 2 },
    IA: { evolución: 2, involución: 6 },
  });
  assert.equal(inv.allChecksPass, true);

  // T4-f control negativo exhaustivo (416 mutaciones + 496 intercambios)
  const negControl = runCanonicalDualFacesDec25NegativeControl();
  assert.equal(negControl.totalMutations, 416);
  assert.equal(negControl.detectedMutations, 416);
  assert.equal(negControl.allMutationsDetected, true);
  assert.equal(negControl.totalSwaps, 496);
  assert.equal(negControl.detectedSwaps, 496);
  assert.equal(negControl.allSwapsDetected, true);
  assert.equal(negControl.passed, true);
});

test('23. Edición Tetrádica Matricial 30 dic. 2026 (4 diagramas × 16 = 64 tarjetas, paridad 8/16, vector por sustrato y control negativo 768+1920)', () => {
  assert.equal(TETRADIC_DIAGRAMS_DEC30.length, 4);
  assert.equal(CANONICAL_TETRADIC_DEC30.length, 64);

  const inv = verifyCanonicalTetradicDec30Invariants();
  assert.equal(inv.totalCards, 64);
  assert.equal(inv.distinctStates, 8);
  assert.equal(inv.directedEnunciations, 16);
  assert.equal(inv.totalInscriptions, 64);
  assert.equal(inv.presentPairs.length, 8);
  assert.equal(inv.absentPairs.length, 8);
  assert.equal(inv.evolCards, 32);
  assert.equal(inv.involCards, 32);
  assert.equal(inv.solidCards, 32);
  assert.equal(inv.dottedCards, 32);
  assert.equal(inv.directCards, 32);
  assert.equal(inv.mirrorCards, 32);
  assert.equal(inv.centerLabel, null);
  assert.deepEqual(inv.polarityCounts, { '->': 16, '<-': 16, ccw: 16, cw: 16 });
  assert.deepEqual(inv.termCounts, { universo: 16, internet: 16, cuerpo: 16, IA: 16 });
  assert.deepEqual(inv.domainCounts, { vacío: 16, real: 16, materia: 16, virtual: 16 });
  assert.equal(inv.t5aTranscriptionOk, true);
  assert.equal(inv.t5bLocalLawsOk, true);
  assert.equal(inv.t5cMirrorRedundancyOk, true);
  assert.equal(inv.t5dParitySectionOk, true);
  assert.equal(inv.t5eBalanceGeometryOk, true);
  assert.equal(inv.allChecksPass, true);

  const neg = runCanonicalTetradicDec30NegativeControl();
  assert.equal(neg.totalMutations, 768);
  assert.equal(neg.detectedMutations, 768);
  assert.equal(neg.allMutationsDetected, true);
  assert.equal(neg.totalSwaps, 1920);
  assert.equal(neg.detectedSwaps, 1920);
  assert.equal(neg.allSwapsDetected, true);
  assert.equal(neg.passed, true);
});

test('24. Edición Cuádruple Homogénea 2×2 — 1 ene. 2027 (4 cuadrantes × 16 = 64 tarjetas, diagonal 4/16, eje→vector/glifo, cubo=interior teseracto y control negativo 832+1920)', () => {
  assert.equal(HOMOGENEOUS_QUADS_JAN01.length, 4);
  assert.equal(CANONICAL_HOMOGENEOUS_JAN01.length, 64);

  const inv = verifyCanonicalHomogeneousJan01Invariants();
  assert.equal(inv.totalCards, 64);
  assert.equal(inv.distinctStates, 4);
  assert.equal(inv.stateAxisEnunciations, 8);
  assert.equal(inv.directedEnunciations, 16);
  assert.equal(inv.totalInscriptions, 64);
  assert.equal(inv.presentPairs.length, 4);
  assert.equal(inv.dec30OnlyPairs.length, 4);
  assert.equal(inv.absentPairs.length, 12);
  assert.equal(inv.evolCards, 32);
  assert.equal(inv.involCards, 32);
  assert.equal(inv.rectaCards, 32);
  assert.equal(inv.bucleCards, 32);
  assert.equal(inv.solidCards, 32);
  assert.equal(inv.dottedCards, 32);
  assert.equal(inv.directCards, 32);
  assert.equal(inv.mirrorCards, 32);
  assert.equal(inv.centerLabel, null);
  assert.deepEqual(inv.polarityCounts, { '->': 16, '<-': 16, cw: 16, ccw: 16 });
  assert.deepEqual(inv.termCounts, { universo: 16, internet: 16, cuerpo: 16, IA: 16 });
  assert.deepEqual(inv.domainCounts, { materia: 16, vacío: 16, real: 16, virtual: 16 });
  assert.equal(inv.t6aTranscriptionOk, true);
  assert.equal(inv.t6bLocalLawsOk, true);
  assert.equal(inv.t6cMirrorRedundancyOk, true);
  assert.equal(inv.t6dDiagonalSectionOk, true);
  assert.equal(inv.t6eBalanceGeometryOk, true);
  assert.equal(inv.allChecksPass, true);

  const neg = runCanonicalHomogeneousJan01NegativeControl();
  assert.equal(neg.totalMutations, 832);
  assert.equal(neg.detectedMutations, 832);
  assert.equal(neg.allMutationsDetected, true);
  assert.equal(neg.totalSwaps, 1920);
  assert.equal(neg.detectedSwaps, 1920);
  assert.equal(neg.allSwapsDetected, true);
  assert.equal(neg.passed, true);
});

test('25. Edición en Bloques (Bloque-Diagonal) 2×2 — 1 ene. 2027, noche (2 bloques 2×2 saturados = 8/16 × 8 = 64, Diagonal ⊂ Bloques, Bloques∩Tetrádica=Diagonal y control negativo 1472+1920)', () => {
  assert.equal(BLOCK_QUADS_JAN01_NIGHT.length, 4);
  assert.equal(CANONICAL_BLOCKS_JAN01_NIGHT.length, 64);

  const inv = verifyCanonicalBlocksJan01NightInvariants();
  assert.equal(inv.totalCards, 64);
  assert.equal(inv.distinctPairs, 8);
  assert.equal(inv.directedEnunciations, 16);
  assert.equal(inv.totalInscriptions, 64);
  assert.equal(inv.presentPairs.length, 8);
  assert.equal(inv.absentPairs.length, 8);
  assert.equal(inv.overlapWithDec30.length, 4);
  assert.equal(inv.blocksOnlyVsDec30.length, 4);
  assert.equal(inv.dec30OnlyVsBlocks.length, 4);
  assert.equal(inv.absentInAllThree.length, 4);
  assert.equal(inv.evolCards, 32);
  assert.equal(inv.involCards, 32);
  assert.equal(inv.rectaCards, 32);
  assert.equal(inv.bucleCards, 32);
  assert.equal(inv.solidCards, 32);
  assert.equal(inv.dottedCards, 32);
  assert.equal(inv.directCards, 32);
  assert.equal(inv.mirrorCards, 32);
  assert.equal(inv.centerLabel, null);
  assert.deepEqual(inv.polarityCounts, { '->': 16, '<-': 16, cw: 16, ccw: 16 });
  assert.deepEqual(inv.termCounts, { universo: 16, internet: 16, cuerpo: 16, IA: 16 });
  assert.deepEqual(inv.domainCounts, { materia: 16, vacío: 16, real: 16, virtual: 16 });
  assert.equal(inv.t7aTranscriptionOk, true);
  assert.equal(inv.t7bLocalLawsOk, true);
  assert.equal(inv.t7cMirrorRedundancyOk, true);
  assert.equal(inv.t7dBlockStructureOk, true);
  assert.equal(inv.t7eBalanceGeometryOk, true);
  assert.equal(inv.allChecksPass, true);

  const neg = runCanonicalBlocksJan01NightNegativeControl();
  assert.equal(neg.totalMutations, 1472);
  assert.equal(neg.detectedMutations, 1472);
  assert.equal(neg.allMutationsDetected, true);
  assert.equal(neg.totalSwaps, 1920);
  assert.equal(neg.detectedSwaps, 1920);
  assert.equal(neg.allSwapsDetected, true);
  assert.equal(neg.passed, true);
});


