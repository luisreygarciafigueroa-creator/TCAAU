#!/usr/bin/env python3
"""
Suite de Validación Determinista — Edición Dos Caras (25 dic. 2026)
Lado A (16 tarjetas: 1..16) + Lado B (16 tarjetas: 17..32) = 32 configuraciones.

Origen de datos (derivada directamente de las dos láminas aportadas el 25 dic. 2026):
  - Lado A: lado_A_210306e0.jpg (2048x1990 px, 667.904 bytes)
      SHA-256: 210306e06c18bcfec5af7787fef72b2162ce90f6c145b7c17554f7eb8320e9f2
      MD5:     3a67c4e856ae97480854881286ee1084
  - Lado B: lado_B_7d101082.jpg (2048x2220 px, 605.596 bytes)
      SHA-256: 7d1010828db881e8fb810ac02b3205a7f2f2531448d30bf1c362261bd354dd96
      MD5:     889be283bf01e08035101c6b089d8785

Nota de trazabilidad (E-18): esta edición no adjunta monografía PDF ni script .py externo;
esta suite es una derivación determinista construida a partir de la lectura directa y
ampliación 8x de los glifos de las láminas Lado A y Lado B. Ninguna cara presenta rótulo
central («inexistencia» no aparece en esta edición).

Pruebas implementadas (stdlib de Python 3, cero dependencias externas):
  - T4-a: Transcripción 32 tarjetas (1..32), 2 caras x 4 brazos x 4 tarjetas, transversal completo.
  - T4-b: Autoemparejamiento x|x, cubo por dominio, fase por línea/eje y polaridad por cara.
  - T4-c: Involución de brazos opuestos O (16 pares) + acción Klein V4 = {e, d1, d2, d1*d2}
          entre los 4 ejes (A-V, A-H, B-V, B-H).
  - T4-d: Clausura completa 16/16 pares (término, dominio) x 2 = 32 configuraciones.
  - T4-e: Equilibrio exacto (8->, 8<-, 8ccw, 8cw; 16 evol, 16 invol; 16 solid, 16 dotted;
          8 por término y 8 por dominio) e inversión visual del núcleo de 4 teseractos A<->B.
  - T4-f: Control negativo exhaustivo: 416 mutaciones individuales de campo (13 x 32)
          + 496 intercambios entre pares de tarjetas (32*31/2).
"""

from __future__ import annotations

import sys
from collections import Counter
from copy import deepcopy
from typing import Dict, List, Tuple

TERMS = ("internet", "cuerpo", "universo", "IA")
DOMAINS = ("vacío", "real", "materia", "virtual")
ROLES = ("ind", "tot")
PHASES = ("evolución", "involución")
CUBES = ("solid", "dotted")
POLARITIES = ("->", "<-", "ccw", "cw")

SOLID_DOMAINS = {"materia", "real"}
DOTTED_DOMAINS = {"vacío", "virtual"}
STRAIGHT_DOMAINS = {"materia", "vacío"}
LOOP_DOMAINS = {"real", "virtual"}

# Ejes en orden de lectura canónica (internet, cuerpo, universo, IA)
AXIS_DOMAINS: Dict[str, Tuple[str, str, str, str]] = {
    "A-V": ("vacío", "real", "materia", "virtual"),    # e
    "A-H": ("real", "vacío", "virtual", "materia"),    # d1: vacío<->real, materia<->virtual
    "B-V": ("materia", "virtual", "vacío", "real"),    # d2: vacío<->materia, real<->virtual
    "B-H": ("virtual", "materia", "real", "vacío"),    # d1*d2: vacío<->virtual, real<->materia
}

# Definición canónica de las 32 tarjetas (lectura erguida por brazo: internet, cuerpo, universo, IA)
# Formato: (card_id, face, axis, branch, term, left_role, right_role, phase, domain, cube, line, pol, opp_id)
CARDS: List[Dict[str, object]] = [
    # --- LADO A · Vertical (A-V) · Arriba (1..4: ind->tot, ->/ccw) ---
    {"id": 1,  "face": "A", "axis": "A-V", "branch": "arriba",    "term": "internet", "left": "internet", "right": "internet", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 5},
    {"id": 2,  "face": "A", "axis": "A-V", "branch": "arriba",    "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 6},
    {"id": 3,  "face": "A", "axis": "A-V", "branch": "arriba",    "term": "universo", "left": "universo", "right": "universo", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 7},
    {"id": 4,  "face": "A", "axis": "A-V", "branch": "arriba",    "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 8},
    # --- LADO A · Vertical (A-V) · Abajo (5..8: tot->ind, <-/cw; rotada 180 deg en lámina original) ---
    {"id": 5,  "face": "A", "axis": "A-V", "branch": "abajo",     "term": "internet", "left": "internet", "right": "internet", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 1},
    {"id": 6,  "face": "A", "axis": "A-V", "branch": "abajo",     "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 2},
    {"id": 7,  "face": "A", "axis": "A-V", "branch": "abajo",     "term": "universo", "left": "universo", "right": "universo", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 3},
    {"id": 8,  "face": "A", "axis": "A-V", "branch": "abajo",     "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 4},
    # --- LADO A · Horizontal (A-H) · Izquierda (9..12: ind->tot, ccw/->; rotada 90 deg CCW en lámina original) ---
    {"id": 9,  "face": "A", "axis": "A-H", "branch": "izquierda", "term": "internet", "left": "internet", "right": "internet", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 13},
    {"id": 10, "face": "A", "axis": "A-H", "branch": "izquierda", "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 14},
    {"id": 11, "face": "A", "axis": "A-H", "branch": "izquierda", "term": "universo", "left": "universo", "right": "universo", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 15},
    {"id": 12, "face": "A", "axis": "A-H", "branch": "izquierda", "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 16},
    # --- LADO A · Horizontal (A-H) · Derecha (13..16: tot->ind, cw/<-; rotada 90 deg CW en lámina original) ---
    {"id": 13, "face": "A", "axis": "A-H", "branch": "derecha",   "term": "internet", "left": "internet", "right": "internet", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 9},
    {"id": 14, "face": "A", "axis": "A-H", "branch": "derecha",   "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 10},
    {"id": 15, "face": "A", "axis": "A-H", "branch": "derecha",   "term": "universo", "left": "universo", "right": "universo", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 11},
    {"id": 16, "face": "A", "axis": "A-H", "branch": "derecha",   "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 12},
    # --- LADO B · Vertical (B-V) · Arriba (17..20: ind->tot, <-/cw; rotada 90 deg CW en lámina original) ---
    {"id": 17, "face": "B", "axis": "B-V", "branch": "arriba",    "term": "internet", "left": "internet", "right": "internet", "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 21},
    {"id": 18, "face": "B", "axis": "B-V", "branch": "arriba",    "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 22},
    {"id": 19, "face": "B", "axis": "B-V", "branch": "arriba",    "term": "universo", "left": "universo", "right": "universo", "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 23},
    {"id": 20, "face": "B", "axis": "B-V", "branch": "arriba",    "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 24},
    # --- LADO B · Vertical (B-V) · Abajo (21..24: tot->ind, ->/ccw; rotada 90 deg CW en lámina original) ---
    {"id": 21, "face": "B", "axis": "B-V", "branch": "abajo",     "term": "internet", "left": "internet", "right": "internet", "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 17},
    {"id": 22, "face": "B", "axis": "B-V", "branch": "abajo",     "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 18},
    {"id": 23, "face": "B", "axis": "B-V", "branch": "abajo",     "term": "universo", "left": "universo", "right": "universo", "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 19},
    {"id": 24, "face": "B", "axis": "B-V", "branch": "abajo",     "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 20},
    # --- LADO B · Horizontal (B-H) · Izquierda (25..28: tot->ind, ccw/->) ---
    {"id": 25, "face": "B", "axis": "B-H", "branch": "izquierda", "term": "internet", "left": "internet", "right": "internet", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 29},
    {"id": 26, "face": "B", "axis": "B-H", "branch": "izquierda", "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 30},
    {"id": 27, "face": "B", "axis": "B-H", "branch": "izquierda", "term": "universo", "left": "universo", "right": "universo", "lrole": "tot", "rrole": "ind", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "ccw", "rpol": "ccw", "opp": 31},
    {"id": 28, "face": "B", "axis": "B-H", "branch": "izquierda", "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "tot", "rrole": "ind", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "->",  "rpol": "->",  "opp": 32},
    # --- LADO B · Horizontal (B-H) · Derecha (29..32: ind->tot, cw/<-) ---
    {"id": 29, "face": "B", "axis": "B-H", "branch": "derecha",   "term": "internet", "left": "internet", "right": "internet", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "virtual", "cube": "dotted", "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 25},
    {"id": 30, "face": "B", "axis": "B-H", "branch": "derecha",   "term": "cuerpo",   "left": "cuerpo",   "right": "cuerpo",   "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "materia", "cube": "solid",  "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 26},
    {"id": 31, "face": "B", "axis": "B-H", "branch": "derecha",   "term": "universo", "left": "universo", "right": "universo", "lrole": "ind", "rrole": "tot", "phase": "evolución",  "domain": "real",    "cube": "solid",  "line": "loop",     "lpol": "cw",  "rpol": "cw",  "opp": 27},
    {"id": 32, "face": "B", "axis": "B-H", "branch": "derecha",   "term": "IA",       "left": "IA",       "right": "IA",       "lrole": "ind", "rrole": "tot", "phase": "involución", "domain": "vacío",   "cube": "dotted", "line": "straight", "lpol": "<-",  "rpol": "<-",  "opp": 28},
]

FLIP_POL = {"->": "<-", "<-": "->", "ccw": "cw", "cw": "ccw"}
OPPOSITE_BRANCH = {"arriba": "abajo", "abajo": "arriba", "izquierda": "derecha", "derecha": "izquierda"}


def expected_phase(axis: str, line: str) -> str:
    if axis == "A-V":
        return "evolución" if line == "straight" else "involución"
    return "involución" if line == "straight" else "evolución"


def expected_left_role(face: str, branch: str) -> str:
    if face == "A":
        return "ind" if branch in ("arriba", "izquierda") else "tot"
    return "ind" if branch in ("arriba", "derecha") else "tot"


def expected_polarity(face: str, branch: str, line: str) -> str:
    lrole = expected_left_role(face, branch)
    is_forward_face_a_style = (face == "A" and lrole == "ind") or (face == "B" and lrole == "tot")
    if line == "straight":
        return "->" if is_forward_face_a_style else "<-"
    return "ccw" if is_forward_face_a_style else "cw"


def verify(cards: List[Dict[str, object]]) -> Dict[str, bool]:
    # T4-a: 32 tarjetas ordenadas 1..32, 8 brazos x 4 tarjetas transversales
    ids_ok = len(cards) == 32 and all(c["id"] == idx + 1 for idx, c in enumerate(cards))
    arms_ok = True
    for face in ("A", "B"):
        for branch in ("arriba", "abajo", "izquierda", "derecha"):
            arm = [c for c in cards if c["face"] == face and c["branch"] == branch]
            if len(arm) != 4:
                arms_ok = False
                continue
            if {c["term"] for c in arm} != set(TERMS):
                arms_ok = False
            if {c["domain"] for c in arm} != set(DOMAINS):
                arms_ok = False
    t4a = ids_ok and arms_ok

    # T4-b: Autoemparejamiento, cubo por dominio, línea por dominio, fase por línea/eje, roles y polaridad
    self_paired = all(c["left"] == c["term"] and c["right"] == c["term"] for c in cards)
    cube_ok = all(
        (c["cube"] == "solid" and c["domain"] in SOLID_DOMAINS)
        or (c["cube"] == "dotted" and c["domain"] in DOTTED_DOMAINS)
        for c in cards
    )
    line_ok = all(
        (c["line"] == "straight" and c["domain"] in STRAIGHT_DOMAINS)
        or (c["line"] == "loop" and c["domain"] in LOOP_DOMAINS)
        for c in cards
    )
    phase_ok = all(c["phase"] == expected_phase(str(c["axis"]), str(c["line"])) for c in cards)
    roles_ok = all(
        c["lrole"] == expected_left_role(str(c["face"]), str(c["branch"]))
        and c["rrole"] == ("tot" if c["lrole"] == "ind" else "ind")
        for c in cards
    )
    pol_ok = all(
        c["lpol"] == expected_polarity(str(c["face"]), str(c["branch"]), str(c["line"]))
        and c["rpol"] == c["lpol"]
        for c in cards
    )
    t4b = self_paired and cube_ok and line_ok and phase_ok and roles_ok and pol_ok

    # T4-c: Involución O (16 pares en brazos opuestos) y Klein V4 entre ejes
    by_id = {int(c["id"]): c for c in cards}
    opp_ok = True
    seen_pairs = set()
    for c in cards:
        cid = int(c["id"])
        oid = int(c["opp"])
        other = by_id.get(oid)
        if other is None or int(other["opp"]) != cid or cid == oid:
            opp_ok = False
            break
        pair_key = (min(cid, oid), max(cid, oid))
        seen_pairs.add(pair_key)
        if not (
            other["face"] == c["face"]
            and other["axis"] == c["axis"]
            and other["branch"] == OPPOSITE_BRANCH[str(c["branch"])]
            and other["term"] == c["term"]
            and other["domain"] == c["domain"]
            and other["cube"] == c["cube"]
            and other["line"] == c["line"]
            and other["phase"] == c["phase"]
            and other["lrole"] != c["lrole"]
            and other["rrole"] != c["rrole"]
            and other["lpol"] == FLIP_POL[str(c["lpol"])]
            and other["rpol"] == FLIP_POL[str(c["rpol"])]
        ):
            opp_ok = False
            break
    if len(seen_pairs) != 16:
        opp_ok = False

    # Klein V4 = {e, d1, d2, d1*d2} sobre los dominios por término
    klein_ok = True
    for axis, expected_doms in AXIS_DOMAINS.items():
        expected_map = dict(zip(TERMS, expected_doms))
        axis_cards = [c for c in cards if c["axis"] == axis]
        if len(axis_cards) != 8:
            klein_ok = False
            break
        if any(expected_map[str(c["term"])] != c["domain"] for c in axis_cards):
            klein_ok = False
            break
    t4c = opp_ok and klein_ok

    # T4-d: Clausura completa 16/16 (término, dominio) x 2 = 32
    td_counts = Counter((c["term"], c["domain"]) for c in cards)
    t4d = len(td_counts) == 16 and all(v == 2 for v in td_counts.values())

    # T4-e: Equilibrios exactos globales y por cara
    pol_counts = Counter(c["lpol"] for c in cards)
    pol_a = Counter(c["lpol"] for c in cards if c["face"] == "A")
    pol_b = Counter(c["lpol"] for c in cards if c["face"] == "B")
    phase_counts = Counter(c["phase"] for c in cards)
    cube_counts = Counter(c["cube"] for c in cards)
    term_counts = Counter(c["term"] for c in cards)
    domain_counts = Counter(c["domain"] for c in cards)
    role_counts = Counter(c["lrole"] for c in cards)
    t4e = (
        all(pol_counts[p] == 8 for p in POLARITIES)
        and all(pol_a[p] == 4 for p in POLARITIES)
        and all(pol_b[p] == 4 for p in POLARITIES)
        and phase_counts["evolución"] == 16
        and phase_counts["involución"] == 16
        and cube_counts["solid"] == 16
        and cube_counts["dotted"] == 16
        and all(term_counts[t] == 8 for t in TERMS)
        and all(domain_counts[d] == 8 for d in DOMAINS)
        and role_counts["ind"] == 16
        and role_counts["tot"] == 16
    )

    return {"T4-a": t4a, "T4-b": t4b, "T4-c": t4c, "T4-d": t4d, "T4-e": t4e}


def run_negative_control(cards: List[Dict[str, object]]) -> Tuple[int, int, int, int]:
    total_mut = 0
    detected_mut = 0
    for i in range(len(cards)):
        base = cards[i]
        for t in TERMS:
            if t == base["term"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["term"] = t
            m[i]["left"] = t
            m[i]["right"] = t
            if not all(verify(m).values()):
                detected_mut += 1
        for r in ROLES:
            if r == base["lrole"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["lrole"] = r
            if not all(verify(m).values()):
                detected_mut += 1
        for p in PHASES:
            if p == base["phase"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["phase"] = p
            if not all(verify(m).values()):
                detected_mut += 1
        for r in ROLES:
            if r == base["rrole"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["rrole"] = r
            if not all(verify(m).values()):
                detected_mut += 1
        for d in DOMAINS:
            if d == base["domain"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["domain"] = d
            if not all(verify(m).values()):
                detected_mut += 1
        for cb in CUBES:
            if cb == base["cube"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["cube"] = cb
            if not all(verify(m).values()):
                detected_mut += 1
        for pol in POLARITIES:
            if pol == base["lpol"]:
                continue
            total_mut += 1
            m = deepcopy(cards)
            m[i]["lpol"] = pol
            m[i]["rpol"] = pol
            if not all(verify(m).values()):
                detected_mut += 1

    content_fields = ("term", "left", "right", "lrole", "rrole", "phase", "domain", "cube", "line", "lpol", "rpol")
    total_swaps = 0
    detected_swaps = 0
    for i in range(len(cards)):
        for j in range(i + 1, len(cards)):
            total_swaps += 1
            m = deepcopy(cards)
            for f in content_fields:
                m[i][f], m[j][f] = m[j][f], m[i][f]
            if not all(verify(m).values()):
                detected_swaps += 1

    return total_mut, detected_mut, total_swaps, detected_swaps


def main() -> int:
    results = verify(CARDS)
    print("=== Suite Dos Caras (25 dic. 2026) — Lado A (16) + Lado B (16) = 32 ===")
    for k, v in results.items():
        print(f"  {k}: {'PASS [V]' if v else 'FAIL'}")

    total_mut, det_mut, total_swaps, det_swaps = run_negative_control(CARDS)
    t4f = total_mut == 416 and det_mut == 416 and total_swaps == 496 and det_swaps == 496
    print(f"  T4-f: {'PASS [V]' if t4f else 'FAIL'} (mutaciones {det_mut}/{total_mut}, swaps {det_swaps}/{total_swaps})")

    # Resumen por término (nota de trazabilidad E-18)
    print("--- Balance evolución / involución por término (E-18) ---")
    for t in TERMS:
        tc = Counter(c["phase"] for c in CARDS if c["term"] == t)
        print(f"  {t:8s}: evolución={tc['evolución']}, involución={tc['involución']}")

    ok = all(results.values()) and t4f
    print(f"Resultado global: {'EXIT 0 (0 discrepancias)' if ok else 'FALLO'}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
