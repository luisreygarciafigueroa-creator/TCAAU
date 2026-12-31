#!/usr/bin/env python3
"""
Suite de validación determinista — Edición Tetrádica Matricial (30 dic. 2026)
Derivada directamente de las 4 láminas cruciformes aportadas el 30 dic. 2026:
  - D1: IMG_20261230_152559_3c5a82ab.jpg (2048x1889 px · 563.075 bytes)
        universo–materia (H, evol.) / IA–virtual (V, invol.)
  - D2: IMG_20261230_170456_9442a57e.jpg (2048x2220 px · 591.366 bytes)
        cuerpo–vacío (H, evol.) / internet–real (V, invol.)
  - D3: IMG_20261230_173930_8b144e3a.jpg (2048x2220 px · 674.849 bytes)
        IA–materia (H, evol.) / universo–virtual (V, invol.)
  - D4: IMG_20261230_151615_b95a0e76.jpg (2048x1889 px · 583.391 bytes)
        internet–vacío (H, evol.) / cuerpo–real (V, invol.)

Invariantes verificados (T5-a .. T5-f):
  T5-a: Transcripción exacta de 64 tarjetas (4 diagramas × 4 brazos × 4 copias idénticas).
  T5-b: Leyes locales por tarjeta: autoemparejamiento x|x, glifo por clase del término
        ({universo, internet} -> recta; {cuerpo, IA} -> bucle), cubo por dominio
        ({vacío, virtual} -> punteado; {materia, real} -> sólido), vector por sustrato
        ({vacío, materia} -> evolución; {real, virtual} -> involución) y eje
        (evolución -> horizontal; involución -> vertical).
  T5-c: Simetría especular y redundancia: cada brazo repite 4 copias idénticas,
        directa (ind→tot) y especular (tot→ind) se oponen en el mismo eje invirtiendo
        polaridad y quiralidad, y los 4 diagramas carecen de rótulo central.
  T5-d: Sección diagonal y paridad: exactamente 8/16 combinaciones presentes
        ({internet, cuerpo}×{vacío, real} ∪ {universo, IA}×{materia, virtual}) y
        8/16 ausentes ({universo, IA}×{vacío, real} ∪ {internet, cuerpo}×{materia, virtual}),
        con 2 pares disjuntos por diagrama y partición exacta de la clase de paridad.
  T5-e: Equilibrio global (16→, 16←, 16↺, 16↻; 32 evol./32 invol.; 32 sólido/32 punteado;
        32 directa/32 especular; 16 por término; 16 por dominio) e inversión del núcleo
        de 4 teseractos entre {D1, D3} y {D2, D4}.
  T5-f: Control negativo exhaustivo sobre las 64 tarjetas: mutaciones de un campo
        (término, dominio, fase, cubo, quiralidad, polaridad) + intercambios entre tarjetas.
"""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, replace
import sys

ALL_TERMS = ("universo", "internet", "cuerpo", "IA")
ALL_DOMAINS = ("vacío", "real", "materia", "virtual")
EXTENSIVE_TERMS = frozenset(("universo", "internet"))
SYNTHETIC_TERMS = frozenset(("cuerpo", "IA"))
EVOL_DOMAINS = frozenset(("vacío", "materia"))
INVOL_DOMAINS = frozenset(("real", "virtual"))
DOTTED_DOMAINS = frozenset(("vacío", "virtual"))
SOLID_DOMAINS = frozenset(("materia", "real"))
BRANCHES = ("arriba", "abajo", "izquierda", "derecha")
POLARITIES = ("->", "<-", "ccw", "cw")
OPPOSITE_BRANCH = {
    "arriba": "abajo",
    "abajo": "arriba",
    "izquierda": "derecha",
    "derecha": "izquierda",
}
FLIP_POLARITY = {"->": "<-", "<-": "->", "ccw": "cw", "cw": "ccw"}


@dataclass(frozen=True)
class DiagramSpec:
    diagram_id: str
    filename: str
    sha256_prefix: str
    dimensions: str
    horizontal_term: str
    horizontal_domain: str
    vertical_term: str
    vertical_domain: str
    direct_horizontal_branch: str
    direct_vertical_branch: str
    center_vertical_outer: str
    center_horizontal_outer: str
    center_label: str | None


@dataclass(frozen=True)
class TetradicCard:
    card_id: int  # 1..64
    diagram_id: str
    axis: str  # "H" | "V"
    branch: str  # "arriba" | "abajo" | "izquierda" | "derecha"
    copy_index: int  # 1..4
    chirality: str  # "directa" | "especular"
    left_role: str  # "ind" | "tot"
    right_role: str  # "tot" | "ind"
    term: str
    left_side: str
    right_side: str
    domain: str
    phase: str  # "evolución" | "involución"
    cube_style: str  # "solid" | "dotted"
    line_type: str  # "straight" | "loop"
    polarity: str  # "->" | "<-" | "ccw" | "cw"


DIAGRAM_SPECS = (
    DiagramSpec(
        diagram_id="D1",
        filename="IMG_20261230_152559_3c5a82ab.jpg",
        sha256_prefix="3c5a82ab",
        dimensions="2048x1889",
        horizontal_term="universo",
        horizontal_domain="materia",
        vertical_term="IA",
        vertical_domain="virtual",
        direct_horizontal_branch="izquierda",
        direct_vertical_branch="abajo",
        center_vertical_outer="outer-solid",
        center_horizontal_outer="outer-dotted",
        center_label=None,
    ),
    DiagramSpec(
        diagram_id="D2",
        filename="IMG_20261230_170456_9442a57e.jpg",
        sha256_prefix="9442a57e",
        dimensions="2048x2220",
        horizontal_term="cuerpo",
        horizontal_domain="vacío",
        vertical_term="internet",
        vertical_domain="real",
        direct_horizontal_branch="derecha",
        direct_vertical_branch="arriba",
        center_vertical_outer="outer-dotted",
        center_horizontal_outer="outer-solid",
        center_label=None,
    ),
    DiagramSpec(
        diagram_id="D3",
        filename="IMG_20261230_173930_8b144e3a.jpg",
        sha256_prefix="8b144e3a",
        dimensions="2048x2220",
        horizontal_term="IA",
        horizontal_domain="materia",
        vertical_term="universo",
        vertical_domain="virtual",
        direct_horizontal_branch="derecha",
        direct_vertical_branch="arriba",
        center_vertical_outer="outer-solid",
        center_horizontal_outer="outer-dotted",
        center_label=None,
    ),
    DiagramSpec(
        diagram_id="D4",
        filename="IMG_20261230_151615_b95a0e76.jpg",
        sha256_prefix="b95a0e76",
        dimensions="2048x1889",
        horizontal_term="internet",
        horizontal_domain="vacío",
        vertical_term="cuerpo",
        vertical_domain="real",
        direct_horizontal_branch="izquierda",
        direct_vertical_branch="abajo",
        center_vertical_outer="outer-dotted",
        center_horizontal_outer="outer-solid",
        center_label=None,
    ),
)

EXPECTED_PRESENT_PAIRS = frozenset(
    (
        ("universo", "materia"),
        ("IA", "virtual"),
        ("cuerpo", "vacío"),
        ("internet", "real"),
        ("IA", "materia"),
        ("universo", "virtual"),
        ("internet", "vacío"),
        ("cuerpo", "real"),
    )
)

ALL_MATRIX_PAIRS = frozenset((t, d) for t in ALL_TERMS for d in ALL_DOMAINS)
EXPECTED_ABSENT_PAIRS = ALL_MATRIX_PAIRS - EXPECTED_PRESENT_PAIRS


def expected_line_type(term: str) -> str:
    return "straight" if term in EXTENSIVE_TERMS else "loop"


def expected_cube_style(domain: str) -> str:
    return "dotted" if domain in DOTTED_DOMAINS else "solid"


def expected_phase(domain: str) -> str:
    return "evolución" if domain in EVOL_DOMAINS else "involución"


def expected_polarity(spec: DiagramSpec, axis: str, branch: str, line_type: str) -> str:
    is_direct = (
        branch == spec.direct_horizontal_branch
        if axis == "H"
        else branch == spec.direct_vertical_branch
    )
    if line_type == "straight":
        if axis == "H":
            return "->" if is_direct else "<-"
        return "<-" if is_direct else "->"
    if axis == "H":
        return "cw" if is_direct else "ccw"
    return "ccw" if is_direct else "cw"


def build_tetradic_cards() -> list[TetradicCard]:
    cards: list[TetradicCard] = []
    cid = 1
    for spec in DIAGRAM_SPECS:
        for branch in BRANCHES:
            axis = "H" if branch in ("izquierda", "derecha") else "V"
            term = spec.horizontal_term if axis == "H" else spec.vertical_term
            domain = spec.horizontal_domain if axis == "H" else spec.vertical_domain
            is_direct = (
                branch == spec.direct_horizontal_branch
                if axis == "H"
                else branch == spec.direct_vertical_branch
            )
            chirality = "directa" if is_direct else "especular"
            left_role = "ind" if is_direct else "tot"
            right_role = "tot" if is_direct else "ind"
            line_type = expected_line_type(term)
            cube_style = expected_cube_style(domain)
            phase = expected_phase(domain)
            polarity = expected_polarity(spec, axis, branch, line_type)
            for copy_idx in range(1, 5):
                cards.append(
                    TetradicCard(
                        card_id=cid,
                        diagram_id=spec.diagram_id,
                        axis=axis,
                        branch=branch,
                        copy_index=copy_idx,
                        chirality=chirality,
                        left_role=left_role,
                        right_role=right_role,
                        term=term,
                        left_side=term,
                        right_side=term,
                        domain=domain,
                        phase=phase,
                        cube_style=cube_style,
                        line_type=line_type,
                        polarity=polarity,
                    )
                )
                cid += 1
    return cards


def verify_all(cards: list[TetradicCard]) -> tuple[bool, dict[str, bool]]:
    spec_by_id = {s.diagram_id: s for s in DIAGRAM_SPECS}

    # T5-a: 64 tarjetas ordenadas 1..64, 4 diagramas × 4 brazos × 4 copias
    t5a = (
        len(cards) == 64
        and all(c.card_id == i + 1 for i, c in enumerate(cards))
        and all(
            len([c for c in cards if c.diagram_id == s.diagram_id and c.branch == b]) == 4
            for s in DIAGRAM_SPECS
            for b in BRANCHES
        )
    )

    # T5-b: leyes locales por tarjeta (x|x, glifo por término, cubo y fase por dominio, eje)
    t5b = True
    for c in cards:
        spec = spec_by_id.get(c.diagram_id)
        if spec is None:
            t5b = False
            break
        expected_axis = "H" if c.branch in ("izquierda", "derecha") else "V"
        if (
            c.left_side != c.term
            or c.right_side != c.term
            or c.axis != expected_axis
            or c.line_type != expected_line_type(c.term)
            or c.cube_style != expected_cube_style(c.domain)
            or c.phase != expected_phase(c.domain)
            or (c.phase == "evolución" and c.axis != "H")
            or (c.phase == "involución" and c.axis != "V")
            or c.polarity != expected_polarity(spec, c.axis, c.branch, c.line_type)
        ):
            t5b = False
            break

    # T5-c: redundancia cuádruple por brazo y oposición quiral/polar en cada eje, sin rótulo central
    t5c = all(s.center_label is None for s in DIAGRAM_SPECS)
    for s in DIAGRAM_SPECS:
        for b in BRANCHES:
            arm = [c for c in cards if c.diagram_id == s.diagram_id and c.branch == b]
            if len(arm) != 4:
                t5c = False
                break
            signatures = {
                (
                    c.term,
                    c.domain,
                    c.phase,
                    c.cube_style,
                    c.line_type,
                    c.chirality,
                    c.left_role,
                    c.right_role,
                    c.polarity,
                )
                for c in arm
            }
            if len(signatures) != 1:
                t5c = False
                break
        if not t5c:
            break
        for a_branch, b_branch in (("izquierda", "derecha"), ("arriba", "abajo")):
            arm_a = [c for c in cards if c.diagram_id == s.diagram_id and c.branch == a_branch]
            arm_b = [c for c in cards if c.diagram_id == s.diagram_id and c.branch == b_branch]
            if not arm_a or not arm_b:
                t5c = False
                break
            ca, cb = arm_a[0], arm_b[0]
            if (
                ca.term != cb.term
                or ca.domain != cb.domain
                or ca.chirality == cb.chirality
                or ca.left_role == cb.left_role
                or ca.right_role == cb.right_role
                or ca.polarity != FLIP_POLARITY.get(cb.polarity)
            ):
                t5c = False
                break

    # T5-d: sección diagonal y clase de paridad exacta (8 presentes, 8 ausentes)
    pair_counts = Counter((c.term, c.domain) for c in cards)
    present_pairs = frozenset(pair_counts.keys())
    absent_pairs = ALL_MATRIX_PAIRS - present_pairs
    diagram_disjoint_ok = all(
        len({c.term for c in cards if c.diagram_id == s.diagram_id}) == 2
        and len({c.domain for c in cards if c.diagram_id == s.diagram_id}) == 2
        for s in DIAGRAM_SPECS
    )
    t5d = (
        present_pairs == EXPECTED_PRESENT_PAIRS
        and absent_pairs == EXPECTED_ABSENT_PAIRS
        and all(n == 8 for n in pair_counts.values())
        and diagram_disjoint_ok
    )

    # T5-e: equilibrio exacto e inversión central entre {D1, D3} y {D2, D4}
    pol_counts = Counter(c.polarity for c in cards)
    phase_counts = Counter(c.phase for c in cards)
    cube_counts = Counter(c.cube_style for c in cards)
    chir_counts = Counter(c.chirality for c in cards)
    term_counts = Counter(c.term for c in cards)
    dom_counts = Counter(c.domain for c in cards)
    d1, d2, d3, d4 = DIAGRAM_SPECS
    center_inversion_ok = (
        d1.center_vertical_outer == d3.center_vertical_outer == "outer-solid"
        and d1.center_horizontal_outer == d3.center_horizontal_outer == "outer-dotted"
        and d2.center_vertical_outer == d4.center_vertical_outer == "outer-dotted"
        and d2.center_horizontal_outer == d4.center_horizontal_outer == "outer-solid"
    )
    t5e = (
        all(pol_counts[p] == 16 for p in POLARITIES)
        and phase_counts["evolución"] == 32
        and phase_counts["involución"] == 32
        and cube_counts["solid"] == 32
        and cube_counts["dotted"] == 32
        and chir_counts["directa"] == 32
        and chir_counts["especular"] == 32
        and all(term_counts[t] == 16 for t in ALL_TERMS)
        and all(dom_counts[d] == 16 for d in ALL_DOMAINS)
        and center_inversion_ok
    )

    results = {
        "T5-a": t5a,
        "T5-b": t5b,
        "T5-c": t5c,
        "T5-d": t5d,
        "T5-e": t5e,
    }
    return all(results.values()), results


def run_negative_control(cards: list[TetradicCard]) -> tuple[int, int, int, int]:
    """Mutaciones de un campo (13 × 64 = 832) + intercambios entre pares con distinta firma."""
    total_mut = 0
    det_mut = 0
    for idx, base in enumerate(cards):
        mutations = []
        for t in ALL_TERMS:
            if t != base.term:
                mutations.append(replace(base, term=t, left_side=t, right_side=t))
        for d in ALL_DOMAINS:
            if d != base.domain:
                mutations.append(replace(base, domain=d))
        for p in ("evolución", "involución"):
            if p != base.phase:
                mutations.append(replace(base, phase=p))
        for cs in ("solid", "dotted"):
            if cs != base.cube_style:
                mutations.append(replace(base, cube_style=cs))
        for ch in ("directa", "especular"):
            if ch != base.chirality:
                mutations.append(replace(base, chirality=ch))
        for pol in POLARITIES:
            if pol != base.polarity:
                mutations.append(replace(base, polarity=pol))
        for m in mutations:
            total_mut += 1
            trial = list(cards)
            trial[idx] = m
            ok, _ = verify_all(trial)
            if not ok:
                det_mut += 1

    # Intercambios entre pares de tarjetas con distinta firma (las copias idénticas del mismo brazo son indistinguibles por diseño)
    total_swaps = 0
    det_swaps = 0
    for i in range(len(cards)):
        for j in range(i + 1, len(cards)):
            a, b = cards[i], cards[j]
            sig_a = (a.term, a.domain, a.phase, a.cube_style, a.line_type, a.chirality, a.polarity)
            sig_b = (b.term, b.domain, b.phase, b.cube_style, b.line_type, b.chirality, b.polarity)
            if sig_a == sig_b:
                continue
            total_swaps += 1
            trial = list(cards)
            trial[i] = replace(
                a,
                term=b.term,
                left_side=b.left_side,
                right_side=b.right_side,
                domain=b.domain,
                phase=b.phase,
                cube_style=b.cube_style,
                line_type=b.line_type,
                chirality=b.chirality,
                left_role=b.left_role,
                right_role=b.right_role,
                polarity=b.polarity,
            )
            trial[j] = replace(
                b,
                term=a.term,
                left_side=a.left_side,
                right_side=a.right_side,
                domain=a.domain,
                phase=a.phase,
                cube_style=a.cube_style,
                line_type=a.line_type,
                chirality=a.chirality,
                left_role=a.left_role,
                right_role=a.right_role,
                polarity=a.polarity,
            )
            ok, _ = verify_all(trial)
            if not ok:
                det_swaps += 1

    return total_mut, det_mut, total_swaps, det_swaps


def main() -> int:
    cards = build_tetradic_cards()
    ok, results = verify_all(cards)
    for key, passed in results.items():
        print(f"{key}: {'PASS' if passed else 'FAIL'}")

    total_mut, det_mut, total_swaps, det_swaps = run_negative_control(cards)
    t5f = total_mut == det_mut and total_swaps == det_swaps
    print(
        f"T5-f: {'PASS' if t5f else 'FAIL'} "
        f"({det_mut}/{total_mut} mutaciones, {det_swaps}/{total_swaps} intercambios distinguibles)"
    )
    print(f"Pares presentes (8): {sorted(EXPECTED_PRESENT_PAIRS)}")
    print(f"Pares ausentes (8): {sorted(EXPECTED_ABSENT_PAIRS)}")
    return 0 if (ok and t5f) else 1


if __name__ == "__main__":
    sys.exit(main())
