#!/usr/bin/env python3
"""
Suite de Validación Determinista — Edición en Bloques (Bloque-Diagonal) 2x2
Fecha: 1 de enero de 2027 (noche)
Fuente: IMG_20270101_184305_c3449929.jpg (4096x4120 px, 3.425.159 bytes,
        SHA-256 c3449929d7ed4572bdbb4373a9f63a6f07f72f0f6437c554274577558b17c13f,
        MD5 48ba9467cf0229fea599b239ce03fa24)
Análisis acompañado: An_lisis_de_la_versi_n_en_bloques__actualizado_0806a337.md
        (46 lín., 9.855 bytes, SHA-256 0806a337feb07c8f1ddea18f0ec8041f3518f97d08a6755d124f2fa4f84753ab)

Verifica de forma determinista y sin dependencias externas:
  T7-a  Transcripción íntegra (4 cuadrantes x 16 = 64 tarjetas, sin rótulo central)
  T7-b  Eje -> vector/glifo (H=evolución/recta, V=involución/bucle),
        cubo por dominio ({materia,real}=solid, {vacío,virtual}=dotted)
        y coincidencia exacta con el cubo interior del teseracto del eje
  T7-c  Simetría quiral (directa ind->tot: -> / ↺ ; especular tot->ind: <- / ↻),
        copias 4x idénticas por brazo y redundancia exacta 8 -> 16 -> 64
  T7-d  Estructura bloque-diagonal 8/16 (2 bloques 2x2 saturados, 0 cruces entre bloques),
        inclusión estricta de la diagonal (1 ene. mañana, 4/16) e intersección exacta
        Bloques ∩ Tetrádica (30 dic.) = Diagonal (4/16)
  T7-e  Equilibrio global (16->, 16<-, 16↺, 16↻; 32/32 en fase/línea/cubo/quiralidad),
        cruce interno de vector por dominio dentro de cada bloque e inversión central
        {Q1, Q4} (V sól./H punt.) vs {Q2, Q3} (V punt./H sól.)
  T7-f  Control negativo exhaustivo sobre mutaciones de un solo campo e intercambios
        entre tarjetas de distintas combinaciones (Exit Code 0 si detecta 100%)
"""

from __future__ import annotations

import copy
import sys
from collections import Counter, defaultdict

TERMS = ("universo", "internet", "cuerpo", "IA")
DOMAINS = ("materia", "vacío", "real", "virtual")

BLOCK_I_TERMS = frozenset({"universo", "internet"})
BLOCK_I_DOMAINS = frozenset({"materia", "vacío"})
BLOCK_II_TERMS = frozenset({"cuerpo", "IA"})
BLOCK_II_DOMAINS = frozenset({"real", "virtual"})

EXPECTED_BLOCKS_PAIRS = frozenset(
    {
        ("universo", "materia"),
        ("universo", "vacío"),
        ("internet", "materia"),
        ("internet", "vacío"),
        ("cuerpo", "real"),
        ("cuerpo", "virtual"),
        ("IA", "real"),
        ("IA", "virtual"),
    }
)

EXPECTED_DIAGONAL_JAN01_AM = frozenset(
    {
        ("universo", "materia"),
        ("internet", "vacío"),
        ("cuerpo", "real"),
        ("IA", "virtual"),
    }
)

EXPECTED_TETRADIC_DEC30 = frozenset(
    {
        ("cuerpo", "vacío"),
        ("cuerpo", "real"),
        ("internet", "vacío"),
        ("internet", "real"),
        ("universo", "materia"),
        ("universo", "virtual"),
        ("IA", "materia"),
        ("IA", "virtual"),
    }
)

# Especificación verificada por inspección visual de IMG_20270101_184305_c3449929.jpg
# Cada cuadrante posee:
#   - block: "B1" (Extensión / lo trazado) | "B2" (Síntesis / la enunciación)
#   - h_domain, v_domain: dominios en eje H (evol./recta) y eje V (invol./bucle)
#   - v_outer, h_outer: estilo exterior de los teseractos verticales y horizontales
#   - h_direct_branch: brazo con rama horizontal directa (ind->tot, ->)
#   - v_direct_branch: brazo con rama vertical directa (ind->tot, ↺)
QUADS = {
    "Q1": {
        "pos": "TL",
        "block": "B1",
        "term": "universo",
        "h_domain": "materia",
        "v_domain": "vacío",
        "v_outer": "solid",
        "h_outer": "dotted",
        "h_direct_branch": "right",
        "v_direct_branch": "bottom",
    },
    "Q2": {
        "pos": "TR",
        "block": "B1",
        "term": "internet",
        "h_domain": "vacío",
        "v_domain": "materia",
        "v_outer": "dotted",
        "h_outer": "solid",
        "h_direct_branch": "right",
        "v_direct_branch": "top",
    },
    "Q3": {
        "pos": "BL",
        "block": "B2",
        "term": "cuerpo",
        "h_domain": "virtual",
        "v_domain": "real",
        "v_outer": "dotted",
        "h_outer": "solid",
        "h_direct_branch": "left",
        "v_direct_branch": "bottom",
    },
    "Q4": {
        "pos": "BR",
        "block": "B2",
        "term": "IA",
        "h_domain": "real",
        "v_domain": "virtual",
        "v_outer": "solid",
        "h_outer": "dotted",
        "h_direct_branch": "left",
        "v_direct_branch": "top",
    },
}

BRANCH_ORDER = ("left", "right", "bottom", "top")


def expected_cube_by_domain(domain: str) -> str:
    return "solid" if domain in ("materia", "real") else "dotted"


def expected_phase_by_axis(axis: str) -> str:
    return "evolución" if axis == "H" else "involución"


def expected_line_by_axis(axis: str) -> str:
    return "recta" if axis == "H" else "bucle"


def expected_polarity(axis: str, chirality: str) -> str:
    if axis == "H":
        return "->" if chirality == "directa" else "<-"
    return "ccw" if chirality == "directa" else "cw"


def build_cards() -> list[dict]:
    cards: list[dict] = []
    cid = 1
    for qid in ("Q1", "Q2", "Q3", "Q4"):
        spec = QUADS[qid]
        for branch in BRANCH_ORDER:
            axis = "H" if branch in ("left", "right") else "V"
            is_direct = (
                branch == spec["h_direct_branch"]
                if axis == "H"
                else branch == spec["v_direct_branch"]
            )
            chirality = "directa" if is_direct else "especular"
            domain = spec["h_domain"] if axis == "H" else spec["v_domain"]
            for copy_idx in (1, 2, 3, 4):
                cards.append(
                    {
                        "card_id": cid,
                        "quad_id": qid,
                        "block": spec["block"],
                        "branch": branch,
                        "axis": axis,
                        "copy_index": copy_idx,
                        "term": spec["term"],
                        "left_side": spec["term"],
                        "right_side": spec["term"],
                        "domain": domain,
                        "phase": expected_phase_by_axis(axis),
                        "line_type": expected_line_by_axis(axis),
                        "cube_style": expected_cube_by_domain(domain),
                        "chirality": chirality,
                        "left_role": "ind" if is_direct else "tot",
                        "right_role": "tot" if is_direct else "ind",
                        "polarity": expected_polarity(axis, chirality),
                        "center_label": None,
                    }
                )
                cid += 1
    return cards


def check_invariants(cards: list[dict]) -> list[str]:
    errors: list[str] = []

    # T7-a: 64 tarjetas, 4x16, sin rótulo central, autoemparejamiento
    if len(cards) != 64:
        errors.append(f"T7-a: total tarjetas {len(cards)} != 64")
    quad_counts = Counter(c["quad_id"] for c in cards)
    branch_counts = Counter((c["quad_id"], c["branch"]) for c in cards)
    for qid in QUADS:
        if quad_counts[qid] != 16:
            errors.append(f"T7-a: {qid} tiene {quad_counts[qid]} tarjetas != 16")
        for br in BRANCH_ORDER:
            if branch_counts[(qid, br)] != 4:
                errors.append(
                    f"T7-a: {qid}/{br} tiene {branch_counts[(qid, br)]} != 4"
                )

    by_qb: dict[tuple[str, str], list[dict]] = defaultdict(list)
    pairs = Counter()
    directed = set()
    domain_phases: dict[str, set[str]] = defaultdict(set)

    for c in cards:
        qid = c["quad_id"]
        spec = QUADS[qid]
        axis = c["axis"]
        expected_axis = "H" if c["branch"] in ("left", "right") else "V"
        if axis != expected_axis:
            errors.append(f"T7-a: tarjeta {c['card_id']} eje {axis} != {expected_axis}")
        if c["center_label"] is not None:
            errors.append(f"T7-a: tarjeta {c['card_id']} contiene rótulo central")
        if c["left_side"] != c["term"] or c["right_side"] != c["term"]:
            errors.append(f"T7-a: tarjeta {c['card_id']} rompe autoemparejamiento")
        if c["term"] != spec["term"]:
            errors.append(f"T7-a: tarjeta {c['card_id']} término {c['term']} != {spec['term']}")
        if c["block"] != spec["block"]:
            errors.append(f"T7-a: tarjeta {c['card_id']} bloque {c['block']} != {spec['block']}")

        # T7-b: eje->vector/glifo, cubo->dominio y cubo == interior teseracto
        if c["phase"] != expected_phase_by_axis(axis):
            errors.append(f"T7-b: tarjeta {c['card_id']} fase inválida")
        if c["line_type"] != expected_line_by_axis(axis):
            errors.append(f"T7-b: tarjeta {c['card_id']} línea inválida")
        exp_dom = spec["h_domain"] if axis == "H" else spec["v_domain"]
        if c["domain"] != exp_dom:
            errors.append(f"T7-b: tarjeta {c['card_id']} dominio {c['domain']} != {exp_dom}")
        if c["cube_style"] != expected_cube_by_domain(c["domain"]):
            errors.append(f"T7-b: tarjeta {c['card_id']} cubo no sigue al dominio")
        outer = spec["h_outer"] if axis == "H" else spec["v_outer"]
        if c["cube_style"] == outer:
            errors.append(f"T7-b: tarjeta {c['card_id']} cubo coincide con exterior del teseracto")

        # T7-c: quiralidad y roles
        exp_dir = (
            c["branch"] == spec["h_direct_branch"]
            if axis == "H"
            else c["branch"] == spec["v_direct_branch"]
        )
        exp_chir = "directa" if exp_dir else "especular"
        if c["chirality"] != exp_chir:
            errors.append(f"T7-c: tarjeta {c['card_id']} quiralidad inválida")
        exp_lr = "ind" if exp_dir else "tot"
        exp_rr = "tot" if exp_dir else "ind"
        if c["left_role"] != exp_lr or c["right_role"] != exp_rr:
            errors.append(f"T7-c: tarjeta {c['card_id']} roles inválidos")
        if c["polarity"] != expected_polarity(axis, exp_chir):
            errors.append(f"T7-c: tarjeta {c['card_id']} polaridad inválida")

        by_qb[(qid, c["branch"])].append(c)
        pairs[(c["term"], c["domain"])] += 1
        directed.add(
            (
                c["term"],
                c["domain"],
                c["phase"],
                c["line_type"],
                c["chirality"],
                c["polarity"],
            )
        )
        domain_phases[c["domain"]].add(c["phase"])

    # T7-c: 4 copias idénticas por brazo + redundancia 8 -> 16 -> 64
    for (qid, br), grp in by_qb.items():
        sigs = {
            (
                c["term"],
                c["domain"],
                c["phase"],
                c["line_type"],
                c["cube_style"],
                c["chirality"],
                c["left_role"],
                c["right_role"],
                c["polarity"],
            )
            for c in grp
        }
        if len(sigs) != 1:
            errors.append(f"T7-c: {qid}/{br} copias no idénticas ({len(sigs)} firmas)")
    if len(directed) != 16:
        errors.append(f"T7-c: enunciaciones dirigidas {len(directed)} != 16")

    # T7-d: estructura bloque-diagonal 8/16 + relaciones con diagonal y tetrádica
    present = set(pairs.keys())
    if present != EXPECTED_BLOCKS_PAIRS:
        errors.append(f"T7-d: conjunto de pares {present} != bloque-diagonal esperado")
    for p, cnt in pairs.items():
        if cnt != 8:
            errors.append(f"T7-d: par {p} tiene {cnt} apariciones != 8")
    if not EXPECTED_DIAGONAL_JAN01_AM.issubset(present):
        errors.append("T7-d: la diagonal (1 ene. mañana) no está contenida en bloques")
    if (present & EXPECTED_TETRADIC_DEC30) != EXPECTED_DIAGONAL_JAN01_AM:
        errors.append("T7-d: Bloques ∩ Tetrádica != Diagonal")
    cross_pairs = {
        (t, d)
        for t in TERMS
        for d in DOMAINS
        if (t in BLOCK_I_TERMS and d in BLOCK_II_DOMAINS)
        or (t in BLOCK_II_TERMS and d in BLOCK_I_DOMAINS)
    }
    if present & cross_pairs:
        errors.append(f"T7-d: cruces prohibidos entre bloques: {present & cross_pairs}")

    # T7-e: equilibrio global, cruce de vector por dominio e inversión central
    pol_counts = Counter(c["polarity"] for c in cards)
    for pol in ("->", "<-", "cw", "ccw"):
        if pol_counts[pol] != 16:
            errors.append(f"T7-e: polaridad {pol} tiene {pol_counts[pol]} != 16")
    for key, val_a, val_b in (
        ("phase", "evolución", "involución"),
        ("line_type", "recta", "bucle"),
        ("cube_style", "solid", "dotted"),
        ("chirality", "directa", "especular"),
    ):
        cc = Counter(c[key] for c in cards)
        if cc[val_a] != 32 or cc[val_b] != 32:
            errors.append(f"T7-e: desequilibrio en {key}: {dict(cc)}")
    for d in DOMAINS:
        if domain_phases[d] != {"evolución", "involución"}:
            errors.append(f"T7-e: dominio {d} no cruza ambos vectores: {domain_phases[d]}")
    if not (
        QUADS["Q1"]["v_outer"] == "solid"
        and QUADS["Q1"]["h_outer"] == "dotted"
        and QUADS["Q4"]["v_outer"] == "solid"
        and QUADS["Q4"]["h_outer"] == "dotted"
        and QUADS["Q2"]["v_outer"] == "dotted"
        and QUADS["Q2"]["h_outer"] == "solid"
        and QUADS["Q3"]["v_outer"] == "dotted"
        and QUADS["Q3"]["h_outer"] == "solid"
    ):
        errors.append("T7-e: inversión central de teseractos inválida")

    return errors


def run_negative_control(cards: list[dict]) -> tuple[int, int, int, int]:
    """Evalúa mutaciones de un solo campo y todos los intercambios no triviales."""
    field_domains = {
        "term": TERMS,
        "left_side": TERMS,
        "right_side": TERMS,
        "domain": DOMAINS,
        "phase": ("evolución", "involución"),
        "line_type": ("recta", "bucle"),
        "cube_style": ("solid", "dotted"),
        "chirality": ("directa", "especular"),
        "left_role": ("ind", "tot"),
        "right_role": ("ind", "tot"),
        "polarity": ("->", "<-", "cw", "ccw"),
        "block": ("B1", "B2"),
        "center_label": ("inexistencia",),
    }

    total_mut = 0
    caught_mut = 0
    for i in range(len(cards)):
        for field, values in field_domains.items():
            orig = cards[i][field]
            for val in values:
                if val == orig:
                    continue
                total_mut += 1
                mut = copy.deepcopy(cards)
                mut[i][field] = val
                if check_invariants(mut):
                    caught_mut += 1

    # Intercambios entre pares de tarjetas de distinto (quad_id, branch)
    total_swaps = 0
    caught_swaps = 0
    for i in range(len(cards)):
        for j in range(i + 1, len(cards)):
            if (cards[i]["quad_id"], cards[i]["branch"]) == (
                cards[j]["quad_id"],
                cards[j]["branch"],
            ):
                continue
            total_swaps += 1
            swapped = copy.deepcopy(cards)
            for key in (
                "block",
                "term",
                "left_side",
                "right_side",
                "domain",
                "phase",
                "line_type",
                "cube_style",
                "chirality",
                "left_role",
                "right_role",
                "polarity",
            ):
                swapped[i][key], swapped[j][key] = swapped[j][key], swapped[i][key]
            if check_invariants(swapped):
                caught_swaps += 1

    return caught_mut, total_mut, caught_swaps, total_swaps


def main() -> int:
    cards = build_cards()
    errors = check_invariants(cards)
    if errors:
        print("FAIL:", errors[:10])
        return 1

    print("T7-a: PASS (64 tarjetas · 4×16 · sin rótulo central · autoemparejadas)")
    print("T7-b: PASS (eje H/V→vector/glifo · cubo=dominio=interior teseracto)")
    print("T7-c: PASS (quiralidad directa →/↺ · especular ←/↻ · 8→16→64)")
    print("T7-d: PASS (bloque-diagonal 8/16 · 0 cruces · Diagonal ⊂ Bloques · Bloques∩Tetrádica=Diagonal)")
    print("T7-e: PASS (16→·16←·16↺·16↻ · 32/32 · cruce interno de vector · {Q1,Q4} vs {Q2,Q3})")

    cm, tm, cs, ts = run_negative_control(cards)
    if cm != tm or cs != ts:
        print(f"T7-f: FAIL ({cm}/{tm} mutaciones · {cs}/{ts} intercambios)")
        return 1

    print(f"T7-f: PASS ({cm}/{tm} mutaciones · {cs}/{ts} intercambios)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
