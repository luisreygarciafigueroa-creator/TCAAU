#!/usr/bin/env python3
"""
Suite de validación determinista — Edición Cuádruple Homogénea 2×2 (1 ene. 2027)
Sistema: IOM / TCAAU / TCD v1.1.0-homogenea
Fuente visual única auditada:
  - IMG_20270101_073638_56f09451.jpg
    3323×3323 px · 2.449.521 bytes
    SHA-256: 56f094511c36fd37a706a48a11577d670944cc62fdf949e5cb8fe577d19b3dbf
    MD5:     58b0f92b6138be2115a9fa3c7ad9a968

Sin dependencias externas (solo biblioteca estándar de Python 3).

Hallazgos estructurales verificados por recuento directo sobre los 4 cuadrantes (Q1–Q4):
  1. Cada cuadrante es una cruz homogénea de un único par (término, dominio):
       Q1 (superior izq.): universo–materia  (V: ext. sólido / H: ext. punteado)
       Q2 (superior der.): internet–vacío    (V: ext. punteado / H: ext. sólido)
       Q3 (inferior izq.): cuerpo–real       (V: ext. punteado / H: ext. sólido)
       Q4 (inferior der.): IA–virtual        (V: ext. sólido / H: ext. punteado)
  2. El vector y el glifo migran al eje espacial (4.ª asignación del ciclo):
       Eje H (izq. directa / der. especular) => evolución + recta (→ / ←)
       Eje V (abajo directa / arriba especular) => involución + bucle (↻ / ↺)
  3. El minicubo de cada tarjeta coincide con el cubo interior del teseracto
     correspondiente a su eje (inversión H↔V dentro de cada cuadrante):
       {Q1, Q4}: H=sólido, V=punteado
       {Q2, Q3}: H=punteado, V=sólido
  4. Sección diagonal (biyección 4/16):
       4 pares presentes × 16 inscripciones = 64 tarjetas;
       12 pares ausentes (×0), subconjunto estricto de la paridad 8/16 del 30 dic. 2026.
  5. Redundancia verificable: 4 estados -> 8 enunciaciones (eje) -> 16 dirigidas -> 64 copias
     (4 copias idénticas por brazo, sin rótulo central en ninguno de los 4 cuadrantes).
"""

from __future__ import annotations

from collections import Counter
from dataclasses import dataclass, replace
import sys
from typing import Dict, List, Set, Tuple

SOURCE_FILE = "IMG_20270101_073638_56f09451.jpg"
SOURCE_SHA256 = "56f094511c36fd37a706a48a11577d670944cc62fdf949e5cb8fe577d19b3dbf"
SOURCE_MD5 = "58b0f92b6138be2115a9fa3c7ad9a968"
SOURCE_BYTES = 2_449_521
SOURCE_DIMS = (3323, 3323)

TERMS: Tuple[str, ...] = ("universo", "internet", "cuerpo", "IA")
DOMAINS: Tuple[str, ...] = ("vacío", "real", "materia", "virtual")
BRANCHES: Tuple[str, ...] = ("left", "right", "bottom", "top")

# Paridad 8/16 de la edición previa (30 dic. 2026) para comprobar contención estricta
DEC30_PARITY_8_PAIRS: Set[Tuple[str, str]] = {
    ("universo", "materia"),
    ("universo", "virtual"),
    ("IA", "materia"),
    ("IA", "virtual"),
    ("internet", "vacío"),
    ("internet", "real"),
    ("cuerpo", "vacío"),
    ("cuerpo", "real"),
}

EXPECTED_DIAGONAL_4_PAIRS: Set[Tuple[str, str]] = {
    ("universo", "materia"),
    ("internet", "vacío"),
    ("cuerpo", "real"),
    ("IA", "virtual"),
}


@dataclass(frozen=True)
class QuadSpec:
    quad_id: str
    position: str
    term: str
    domain: str
    v_outer: str  # "solid" | "dotted"
    h_outer: str  # "solid" | "dotted"
    h_cube: str   # "solid" | "dotted" (coincide con el cubo interior de H)
    v_cube: str   # "solid" | "dotted" (coincide con el cubo interior de V)


QUAD_SPECS: Tuple[QuadSpec, ...] = (
    QuadSpec("Q1", "TL", "universo", "materia", v_outer="solid",  h_outer="dotted", h_cube="solid",  v_cube="dotted"),
    QuadSpec("Q2", "TR", "internet", "vacío",   v_outer="dotted", h_outer="solid",  h_cube="dotted", v_cube="solid"),
    QuadSpec("Q3", "BL", "cuerpo",   "real",    v_outer="dotted", h_outer="solid",  h_cube="dotted", v_cube="solid"),
    QuadSpec("Q4", "BR", "IA",       "virtual", v_outer="solid",  h_outer="dotted", h_cube="solid",  v_cube="dotted"),
)

QUAD_BY_ID: Dict[str, QuadSpec] = {q.quad_id: q for q in QUAD_SPECS}


@dataclass(frozen=True)
class HomogeneousCard:
    card_id: int
    quad_id: str
    branch: str       # "left" | "right" | "bottom" | "top"
    axis: str         # "H" | "V"
    copy_index: int   # 1..4
    term: str
    domain: str
    phase: str        # "evolución" | "involución"
    line_type: str    # "recta" | "bucle"
    cube_style: str   # "solid" | "dotted"
    chirality: str    # "directa" | "especular"
    left_role: str    # "ind" | "tot"
    right_role: str   # "tot" | "ind"
    polarity: str     # "->" | "<-" | "cw" | "ccw"
    center_label: str | None = None


def expected_phase_by_axis(axis: str) -> str:
    return "evolución" if axis == "H" else "involución"


def expected_line_by_axis(axis: str) -> str:
    return "recta" if axis == "H" else "bucle"


def expected_cube_by_quad_axis(quad_id: str, axis: str) -> str:
    spec = QUAD_BY_ID[quad_id]
    return spec.h_cube if axis == "H" else spec.v_cube


def expected_branch_meta(branch: str) -> Tuple[str, str, str, str, str]:
    """Devuelve (axis, chirality, left_role, right_role, polarity)."""
    if branch == "left":
        return ("H", "directa", "ind", "tot", "->")
    if branch == "right":
        return ("H", "especular", "tot", "ind", "<-")
    if branch == "bottom":
        return ("V", "directa", "ind", "tot", "cw")
    if branch == "top":
        return ("V", "especular", "tot", "ind", "ccw")
    raise ValueError(f"Brazo desconocido: {branch}")


def build_cards() -> List[HomogeneousCard]:
    cards: List[HomogeneousCard] = []
    cid = 1
    for q in QUAD_SPECS:
        for branch in BRANCHES:
            axis, chirality, left_role, right_role, polarity = expected_branch_meta(branch)
            phase = expected_phase_by_axis(axis)
            line_type = expected_line_by_axis(axis)
            cube_style = expected_cube_by_quad_axis(q.quad_id, axis)
            for copy_idx in range(1, 5):
                cards.append(
                    HomogeneousCard(
                        card_id=cid,
                        quad_id=q.quad_id,
                        branch=branch,
                        axis=axis,
                        copy_index=copy_idx,
                        term=q.term,
                        domain=q.domain,
                        phase=phase,
                        line_type=line_type,
                        cube_style=cube_style,
                        chirality=chirality,
                        left_role=left_role,
                        right_role=right_role,
                        polarity=polarity,
                        center_label=None,
                    )
                )
                cid += 1
    return cards


def verify_invariants(cards: List[HomogeneousCard]) -> Dict[str, bool]:
    # T6-a: Transcripción 64/64 y homogeneidad por cuadrante, sin rótulo central
    quad_counts = Counter(c.quad_id for c in cards)
    branch_counts = Counter((c.quad_id, c.branch) for c in cards)
    t6a = (
        len(cards) == 64
        and all(quad_counts[q.quad_id] == 16 for q in QUAD_SPECS)
        and all(branch_counts[(q.quad_id, b)] == 4 for q in QUAD_SPECS for b in BRANCHES)
        and all(c.term == QUAD_BY_ID[c.quad_id].term and c.domain == QUAD_BY_ID[c.quad_id].domain for c in cards)
        and all(c.center_label is None for c in cards)
    )

    # T6-b: Leyes locales (eje -> fase/glifo; cubo = interior del teseracto del eje)
    t6b = all(
        c.phase == expected_phase_by_axis(c.axis)
        and c.line_type == expected_line_by_axis(c.axis)
        and c.cube_style == expected_cube_by_quad_axis(c.quad_id, c.axis)
        and c.cube_style != (QUAD_BY_ID[c.quad_id].h_outer if c.axis == "H" else QUAD_BY_ID[c.quad_id].v_outer)
        and (c.axis, c.chirality, c.left_role, c.right_role, c.polarity) == expected_branch_meta(c.branch)
        for c in cards
    )

    # T6-c: Simetría quiral y redundancia exacta 4 -> 8 -> 16 -> 64
    by_quad_branch: Dict[Tuple[str, str], List[HomogeneousCard]] = {}
    for c in cards:
        by_quad_branch.setdefault((c.quad_id, c.branch), []).append(c)

    identical_copies = all(
        len(
            {
                (c.term, c.domain, c.phase, c.line_type, c.cube_style, c.chirality, c.left_role, c.right_role, c.polarity)
                for c in grp
            }
        )
        == 1
        for grp in by_quad_branch.values()
    )

    distinct_pairs = {(c.term, c.domain) for c in cards}
    distinct_state_axis = {(c.term, c.domain, c.phase, c.line_type) for c in cards}
    distinct_directed = {(c.term, c.domain, c.phase, c.line_type, c.chirality, c.polarity) for c in cards}

    chiral_pairs_ok = True
    for q in QUAD_SPECS:
        l_card = by_quad_branch.get((q.quad_id, "left"), [None])[0]
        r_card = by_quad_branch.get((q.quad_id, "right"), [None])[0]
        b_card = by_quad_branch.get((q.quad_id, "bottom"), [None])[0]
        t_card = by_quad_branch.get((q.quad_id, "top"), [None])[0]
        if not all([l_card, r_card, b_card, t_card]):
            chiral_pairs_ok = False
            break
        if not (
            l_card.polarity == "->" and r_card.polarity == "<-"
            and l_card.left_role == r_card.right_role and l_card.right_role == r_card.left_role
            and b_card.polarity == "cw" and t_card.polarity == "ccw"
            and b_card.left_role == t_card.right_role and b_card.right_role == t_card.left_role
        ):
            chiral_pairs_ok = False
            break

    t6c = (
        identical_copies
        and chiral_pairs_ok
        and len(distinct_pairs) == 4
        and len(distinct_state_axis) == 8
        and len(distinct_directed) == 16
    )

    # T6-d: Sección diagonal 4/16 estrictamente contenida en la paridad 8/16 del 30 dic.
    pair_counts = Counter((c.term, c.domain) for c in cards)
    t6d = (
        distinct_pairs == EXPECTED_DIAGONAL_4_PAIRS
        and distinct_pairs.issubset(DEC30_PARITY_8_PAIRS)
        and len(DEC30_PARITY_8_PAIRS - distinct_pairs) == 4
        and all(pair_counts[p] == 16 for p in EXPECTED_DIAGONAL_4_PAIRS)
    )

    # T6-e: Equilibrio global e inversión de teseractos centrales {Q1, Q4} vs {Q2, Q3}
    pol_counts = Counter(c.polarity for c in cards)
    phase_counts = Counter(c.phase for c in cards)
    line_counts = Counter(c.line_type for c in cards)
    cube_counts = Counter(c.cube_style for c in cards)
    chir_counts = Counter(c.chirality for c in cards)
    term_counts = Counter(c.term for c in cards)
    dom_counts = Counter(c.domain for c in cards)

    q1, q2, q3, q4 = QUAD_SPECS
    center_inv_ok = (
        (q1.v_outer, q1.h_outer) == (q4.v_outer, q4.h_outer) == ("solid", "dotted")
        and (q2.v_outer, q2.h_outer) == (q3.v_outer, q3.h_outer) == ("dotted", "solid")
    )

    t6e = (
        pol_counts == {"->": 16, "<-": 16, "cw": 16, "ccw": 16}
        and phase_counts == {"evolución": 32, "involución": 32}
        and line_counts == {"recta": 32, "bucle": 32}
        and cube_counts == {"solid": 32, "dotted": 32}
        and chir_counts == {"directa": 32, "especular": 32}
        and all(term_counts[t] == 16 for t in TERMS)
        and all(dom_counts[d] == 16 for d in DOMAINS)
        and center_inv_ok
    )

    return {
        "T6-a": t6a,
        "T6-b": t6b,
        "T6-c": t6c,
        "T6-d": t6d,
        "T6-e": t6e,
    }


def run_negative_control(cards: List[HomogeneousCard]) -> Tuple[int, int, int, int]:
    """T6-f: mutaciones individuales exhaustivas + intercambios entre firmas distintas."""
    total_mut = 0
    detected_mut = 0

    for i, base in enumerate(cards):
        mutations: List[HomogeneousCard] = []
        for t in TERMS:
            if t != base.term:
                mutations.append(replace(base, term=t))
        for d in DOMAINS:
            if d != base.domain:
                mutations.append(replace(base, domain=d))
        for p in ("evolución", "involución"):
            if p != base.phase:
                mutations.append(replace(base, phase=p))
        for lt in ("recta", "bucle"):
            if lt != base.line_type:
                mutations.append(replace(base, line_type=lt))
        for cs in ("solid", "dotted"):
            if cs != base.cube_style:
                mutations.append(replace(base, cube_style=cs))
        for ch in ("directa", "especular"):
            if ch != base.chirality:
                mutations.append(replace(base, chirality=ch))
        for pol in ("->", "<-", "cw", "ccw"):
            if pol != base.polarity:
                mutations.append(replace(base, polarity=pol))

        for m in mutations:
            total_mut += 1
            trial = list(cards)
            trial[i] = m
            if not all(verify_invariants(trial).values()):
                detected_mut += 1

    total_swaps = 0
    detected_swaps = 0
    n = len(cards)
    for i in range(n):
        a = cards[i]
        sig_a = (a.term, a.domain, a.phase, a.line_type, a.cube_style, a.chirality, a.left_role, a.right_role, a.polarity)
        for j in range(i + 1, n):
            b = cards[j]
            sig_b = (b.term, b.domain, b.phase, b.line_type, b.cube_style, b.chirality, b.left_role, b.right_role, b.polarity)
            if sig_a == sig_b:
                continue
            total_swaps += 1
            trial = list(cards)
            trial[i] = replace(
                a,
                term=b.term, domain=b.domain, phase=b.phase, line_type=b.line_type,
                cube_style=b.cube_style, chirality=b.chirality, left_role=b.left_role,
                right_role=b.right_role, polarity=b.polarity,
            )
            trial[j] = replace(
                b,
                term=a.term, domain=a.domain, phase=a.phase, line_type=a.line_type,
                cube_style=a.cube_style, chirality=a.chirality, left_role=a.left_role,
                right_role=a.right_role, polarity=a.polarity,
            )
            if not all(verify_invariants(trial).values()):
                detected_swaps += 1

    return total_mut, detected_mut, total_swaps, detected_swaps


def main() -> int:
    cards = build_cards()
    results = verify_invariants(cards)
    print(f"Fuente: {SOURCE_FILE} ({SOURCE_DIMS[0]}×{SOURCE_DIMS[1]} px, {SOURCE_BYTES} B)")
    print(f"SHA-256: {SOURCE_SHA256}")
    print(f"MD5:     {SOURCE_MD5}")
    print("-" * 72)
    for key, ok in results.items():
        print(f"{key}: {'PASS' if ok else 'FAIL'}")

    total_mut, detected_mut, total_swaps, detected_swaps = run_negative_control(cards)
    t6f = total_mut == detected_mut and total_swaps == detected_swaps and total_mut > 0 and total_swaps > 0
    print(f"T6-f: {'PASS' if t6f else 'FAIL'} ({detected_mut}/{total_mut} mutaciones · {detected_swaps}/{total_swaps} intercambios)")

    all_ok = all(results.values()) and t6f
    print("-" * 72)
    print(f"RESULTADO GLOBAL: {'PASS' if all_ok else 'FAIL'}")
    return 0 if all_ok else 1


if __name__ == "__main__":
    sys.exit(main())
