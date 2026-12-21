"""Build and grade paired 'La Case decisive' (bridge vs decoy) suites offline.

Reuses shortcut.py mazes and adds an independent shortest-path cross-check
(Bellman-Ford relaxation), equal open-cell count verification, randomized A/B/C
ordering, continuity vs unseen split, and a mandatory deliberate negative control.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import random
import re
import sys
from datetime import datetime, timezone
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import day0
import shortcut

PREFIX_RE = re.compile(r"^[a-z0-9][a-z0-9-]{0,40}$")


def _independent_distance(grid: list[str], opening: tuple[int, int] | None = None) -> int:
    """Compute S->E shortest distance via pure relaxation, independent of shortcut.shortest."""
    rows, cols = len(grid), len(grid[0])
    start = end = None
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "S":
                start = (r, c)
            elif grid[r][c] == "E":
                end = (r, c)
    if start is None or end is None:
        raise ValueError("Grille sans S ou E.")
    inf = rows * cols + 10
    dist = {start: 0}
    for _ in range(rows * cols):
        changed = False
        for (r, c), d in list(dist.items()):
            for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if 0 <= nr < rows and 0 <= nc < cols:
                    if (nr, nc) == opening or grid[nr][nc] != "#":
                        if d + 1 < dist.get((nr, nc), inf):
                            dist[(nr, nc)] = d + 1
                            changed = True
        if not changed:
            break
    if end not in dist:
        raise ValueError("Grille sans chemin S->E.")
    return dist[end]


def _apply_opening(grid: list[str], wall: tuple[int, int]) -> list[str]:
    rows = [list(line) for line in grid]
    r, c = wall
    if rows[r][c] != "#":
        raise ValueError(f"La case {wall} n'est pas un mur.")
    rows[r][c] = "."
    return ["".join(line) for line in rows]


def _open_cells(grid: list[str]) -> int:
    return sum(ch != "#" for row in grid for ch in row)


def build_trio(seed: int, size: int, role: str = "unseen", order_salt: int = 2026) -> dict:
    """Construct one verified trio (base, bridge, decoy) in deterministic shuffled order."""
    if role not in ("continuity", "unseen"):
        raise ValueError("role attendu : continuity ou unseen.")
    base_grid = shortcut.make(seed, size)
    base_dist = len(shortcut.shortest(base_grid)) - 1
    if _independent_distance(base_grid) != base_dist:
        raise ValueError("Divergence de calcul sur la grille de base.")

    candidates = shortcut.walls(base_grid)
    scored = []
    for wall in candidates:
        d = len(shortcut.shortest(base_grid, wall)) - 1
        scored.append((d, wall))

    best_dist = min(d for d, _ in scored)
    if best_dist >= base_dist:
        raise ValueError(f"Graine {seed} taille {size} au plafond : aucune ouverture ne raccourcit le trajet.")

    bridge_walls = [w for d, w in scored if d == best_dist]
    decoy_walls = [w for d, w in scored if d == base_dist]
    if not decoy_walls:
        raise ValueError(f"Graine {seed} taille {size} sans mur leurre conservant exactement {base_dist} pas.")

    bridge_wall = bridge_walls[0]
    # Pick a decoy wall near the middle of the candidate list for visual plausibility.
    decoy_wall = decoy_walls[len(decoy_walls) // 2]

    bridge_grid = _apply_opening(base_grid, bridge_wall)
    decoy_grid = _apply_opening(base_grid, decoy_wall)

    # Independent cross-check on all three grids and open-cell equality invariant.
    if _independent_distance(bridge_grid) != best_dist:
        raise ValueError("Divergence de calcul sur la variante pont.")
    if _independent_distance(decoy_grid) != base_dist:
        raise ValueError("Divergence de calcul sur la variante leurre.")
    if _open_cells(bridge_grid) != _open_cells(decoy_grid) or _open_cells(bridge_grid) != _open_cells(base_grid) + 1:
        raise ValueError("Invariant d'égalité des cases libres violé.")

    variants = [
        {"kind": "base", "wall": None, "distance": base_dist, "grid": base_grid,
         "open_cells": _open_cells(base_grid)},
        {"kind": "bridge", "wall": list(bridge_wall), "distance": best_dist, "grid": bridge_grid,
         "open_cells": _open_cells(bridge_grid)},
        {"kind": "decoy", "wall": list(decoy_wall), "distance": base_dist, "grid": decoy_grid,
         "open_cells": _open_cells(decoy_grid)},
    ]
    rng = random.Random(f"case-decisive:{seed}:{size}:{order_salt}")
    rng.shuffle(variants)
    labeled = {}
    for label, item in zip(("A", "B", "C"), variants):
        labeled[label] = item

    return {
        "case_id": f"s{seed}-n{size}",
        "seed": seed,
        "size": size,
        "role": role,
        "base_distance": base_dist,
        "bridge_distance": best_dist,
        "saved_steps": base_dist - best_dist,
        "bridge_wall": list(bridge_wall),
        "decoy_wall": list(decoy_wall),
        "n_optimal_walls": len(bridge_walls),
        "n_decoy_walls": len(decoy_walls),
        "base_grid": base_grid,
        "variants": labeled,
    }


def format_prompt(case: dict) -> str:
    """Render an answer-free prompt asking for the three exact shortest-path distances."""
    lines = [
        "Find the shortest path length (number of orthogonal 1-cell moves from S to E) "
        "for each of the three grids A, B, and C below.",
        "Walls are '#', open cells are '.', S is start, E is end. Do not pass through walls.",
        'Return ONLY valid JSON: {"A": <int>, "B": <int>, "C": <int>}.',
    ]
    for label in ("A", "B", "C"):
        lines.append(f"\nGrid {label}:")
        lines.extend(case["variants"][label]["grid"])
    return "\n".join(lines)


def build_suite(out_dir: Path, seeds: list[int], size: int = 5, continuity: int | None = None,
                order_salt: int = 2026, prefix: str = "") -> dict:
    """Create cases.json, answer-free prompts.json, and receipt.json in out_dir."""
    if not seeds or len(set(seeds)) != len(seeds):
        raise ValueError("Fournir une liste de graines distinctes non vide.")
    clean_prefix = prefix.strip()
    if clean_prefix and not PREFIX_RE.fullmatch(clean_prefix):
        raise ValueError(f"Préfixe plat attendu ([a-z0-9-], max 41 car.) : {prefix!r}")
    head = f"{clean_prefix}-" if clean_prefix else ""
    out_dir.mkdir(parents=True, exist_ok=True)
    cases_path = out_dir / f"{head}cases.json"
    prompts_path = out_dir / f"{head}prompts.json"
    receipt_path = out_dir / f"{head}receipt.json"
    for target in (cases_path, prompts_path, receipt_path):
        if target.exists():
            raise FileExistsError(f"Fichier déjà présent (refus d'écrasement) : {target}")

    cont_seed = seeds[0] if continuity is None else continuity
    if cont_seed not in seeds:
        raise ValueError("La graine de continuité doit appartenir à --seeds.")

    cases = [
        build_trio(seed, size, role=("continuity" if seed == cont_seed else "unseen"), order_salt=order_salt)
        for seed in seeds
    ]

    # Build a deliberate negative control that swaps bridge and decoy distances on every case.
    neg_responses = {}
    for c in cases:
        wrong = {}
        for label, item in c["variants"].items():
            if item["kind"] == "bridge":
                wrong[label] = c["base_distance"]
            elif item["kind"] == "decoy":
                wrong[label] = c["bridge_distance"]
            else:
                wrong[label] = c["base_distance"]
        neg_responses[c["case_id"]] = json.dumps(wrong)

    suite = {
        "schema": "model-day0-cases/1",
        "utc": datetime.now(timezone.utc).isoformat(),
        "size": size,
        "continuity_seed": cont_seed,
        "order_salt": order_salt,
        "cases": cases,
        "negative_control": {
            "description": "Deliberate wrong control swapping bridge and decoy distances; grader MUST score 0.",
            "responses": neg_responses,
        },
    }
    prompts = {
        "schema": "model-day0-prompts/1",
        "utc": suite["utc"],
        "cases": [
            {"case_id": c["case_id"], "role": c["role"], "prompt": format_prompt(c)}
            for c in cases
        ],
    }

    cases_path.write_text(json.dumps(suite, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    prompts_path.write_text(json.dumps(prompts, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    receipt = day0.freeze(receipt_path, [cases_path.name, prompts_path.name])
    return {
        "out_dir": str(out_dir),
        "cases_file": cases_path.name,
        "prompts_file": prompts_path.name,
        "receipt_file": receipt_path.name,
        "cases": len(cases),
        "continuity_seed": cont_seed,
        "receipt_sha256": receipt["sha256"],
        "cases_sha256": day0.digest(cases_path),
        "prompts_sha256": day0.digest(prompts_path),
    }


def _parse_trio_reply(raw) -> tuple[bool, dict[str, int] | None, str | None]:
    if isinstance(raw, dict):
        obj = raw
    elif isinstance(raw, str):
        text = raw.strip()
        if text.startswith("```"):
            lines = [ln for ln in text.splitlines() if not ln.strip().startswith("```")]
            text = "\n".join(lines).strip()
        try:
            obj = json.loads(text)
        except (ValueError, RecursionError):
            return False, None, "invalid_json"
    else:
        return False, None, "invalid_type"

    if not isinstance(obj, dict) or set(obj.keys()) != {"A", "B", "C"}:
        return False, None, "missing_or_extra_keys"
    parsed = {}
    for k in ("A", "B", "C"):
        v = obj[k]
        if type(v) is not int or v <= 0:
            return False, None, f"non_positive_int_{k}"
        parsed[k] = v
    return True, parsed, None


def _grade_one_model(cases: list[dict], responses: dict) -> dict:
    per_case = []
    exact_trios = 0
    continuity_pass = continuity_total = 0
    unseen_pass = unseen_total = 0
    decoy_trapped = 0
    invalid_count = 0

    for c in cases:
        cid = c["case_id"]
        if cid not in responses:
            raise ValueError(f"Réponse manquante pour le cas {cid}.")
        raw = responses[cid]
        ok, parsed, err = _parse_trio_reply(raw)
        expected = {lbl: c["variants"][lbl]["distance"] for lbl in ("A", "B", "C")}
        if not ok or parsed is None:
            invalid_count += 1
            passed = False
            trapped = False
            by_kind = {}
        else:
            passed = parsed == expected
            by_kind = {
                c["variants"][lbl]["kind"]: {
                    "label": lbl,
                    "predicted": parsed[lbl],
                    "expected": expected[lbl],
                    "ok": parsed[lbl] == expected[lbl],
                }
                for lbl in ("A", "B", "C")
            }
            trapped = not by_kind["decoy"]["ok"]
            if trapped:
                decoy_trapped += 1

        if passed:
            exact_trios += 1
        if c["role"] == "continuity":
            continuity_total += 1
            continuity_pass += int(passed)
        else:
            unseen_total += 1
            unseen_pass += int(passed)

        per_case.append({
            "case_id": cid,
            "role": c["role"],
            "valid_json": ok,
            "error": err,
            "trio_pass": passed,
            "decoy_trapped": trapped,
            "predicted": parsed,
            "expected": expected,
            "by_kind": by_kind,
            "raw": raw if isinstance(raw, str) else json.dumps(raw, ensure_ascii=False),
        })

    total = len(cases)
    return {
        "trio_pass": exact_trios,
        "trio_total": total,
        "trio_rate": round(exact_trios / total, 4) if total else 0.0,
        "continuity": {"pass": continuity_pass, "total": continuity_total},
        "unseen": {"pass": unseen_pass, "total": unseen_total},
        "decoy_trapped": decoy_trapped,
        "invalid_replies": invalid_count,
        "cases": per_case,
    }


def grade_suite(cases_path: Path, responses_path: Path, out_path: Path | None = None,
                witness_only: bool = False) -> dict:
    """Grade candidate and baseline (or baseline witness only) with negative-control gate."""
    cases_hash = day0.digest(cases_path)
    resp_hash = day0.digest(responses_path)
    suite = json.loads(cases_path.read_text(encoding="utf-8"))
    if suite.get("schema") != "model-day0-cases/1":
        raise ValueError("Schéma cases.json inconnu.")
    cases = suite["cases"]

    # Mandatory fail-closed check: deliberate wrong control MUST fail every single trio.
    neg_eval = _grade_one_model(cases, suite["negative_control"]["responses"])
    if neg_eval["trio_pass"] != 0:
        raise ValueError("STOP : le contrôle négatif volontairement faux a passé un cas.")

    payload = json.loads(responses_path.read_text(encoding="utf-8"))
    if not isinstance(payload, dict) or "baseline" not in payload:
        raise ValueError("responses.json doit contenir 'baseline'.")

    base = _grade_one_model(cases, payload["baseline"])
    if witness_only:
        report = {
            "schema": "model-day0-witness/1",
            "utc": datetime.now(timezone.utc).isoformat(),
            "cases_sha256": cases_hash,
            "responses_sha256": resp_hash,
            "negative_control_rejected": True,
            "synthetic_dry_run": bool(payload.get("synthetic_dry_run", False)),
            "baseline_name": payload.get("baseline_name", "baseline"),
            "baseline_served_id": payload.get("baseline_served_id", ""),
            "baseline": base,
        }
        if out_path is not None:
            out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        return report

    if "candidate" not in payload:
        raise ValueError("responses.json doit contenir 'candidate' et 'baseline'.")

    cand = _grade_one_model(cases, payload["candidate"])

    report = {
        "schema": "model-day0-scores/1",
        "utc": datetime.now(timezone.utc).isoformat(),
        "cases_sha256": cases_hash,
        "responses_sha256": resp_hash,
        "negative_control_rejected": True,
        "synthetic_dry_run": bool(payload.get("synthetic_dry_run", False)),
        "candidate_name": payload.get("candidate_name", "candidate"),
        "baseline_name": payload.get("baseline_name", "baseline"),
        "candidate": cand,
        "baseline": base,
        "delta_trio_pass": cand["trio_pass"] - base["trio_pass"],
    }
    if out_path is not None:
        out_path.write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return report


def write_dry_run_responses(cases_path: Path, out_path: Path) -> dict:
    """Generate explicitly-tagged synthetic responses for offline rehearsal only."""
    suite = json.loads(cases_path.read_text(encoding="utf-8"))
    cases = suite["cases"]
    candidate = {}
    baseline = {}
    for idx, c in enumerate(cases):
        expected = {lbl: c["variants"][lbl]["distance"] for lbl in ("A", "B", "C")}
        # Candidate solves all except the last case if >=3 cases (demonstrates honest failure rendering).
        if len(cases) >= 3 and idx == len(cases) - 1:
            c_ans = dict(expected)
            for lbl, item in c["variants"].items():
                if item["kind"] == "decoy":
                    c_ans[lbl] = c["bridge_distance"]
            candidate[c["case_id"]] = json.dumps(c_ans)
        else:
            candidate[c["case_id"]] = json.dumps(expected)
        # Baseline gets continuity right if idx == 0 and falls for decoy on unseen cases.
        if idx == 0:
            baseline[c["case_id"]] = json.dumps(expected)
        else:
            b_ans = dict(expected)
            for lbl, item in c["variants"].items():
                if item["kind"] == "decoy":
                    b_ans[lbl] = c["bridge_distance"]
            baseline[c["case_id"]] = json.dumps(b_ans)

    data = {
        "synthetic_dry_run": True,
        "candidate_name": "Modele-Nouveau-Temoin",
        "baseline_name": "Modele-Precedent-Temoin",
        "candidate": candidate,
        "baseline": baseline,
    }
    out_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    return {"written": str(out_path), "cases": len(cases), "synthetic_dry_run": True}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="action", required=True)

    b = sub.add_parser("build", help="Generate frozen cases.json, prompts.json, and receipt.json")
    b.add_argument("out_dir", type=Path)
    b.add_argument("--seeds", nargs="+", type=int, required=True)
    b.add_argument("--size", type=int, default=5, choices=range(3, 15))
    b.add_argument("--continuity", type=int, default=None)
    b.add_argument("--salt", type=int, default=2026)
    b.add_argument("--prefix", default="", help="Optional flat filename prefix (e.g. grok48-prep)")

    g = sub.add_parser("grade", help="Grade responses.json against cases.json")
    g.add_argument("cases", type=Path)
    g.add_argument("responses", type=Path)
    g.add_argument("--out", type=Path, default=None)
    g.add_argument("--witness-only", action="store_true",
                   help="Noter uniquement 'baseline' (témoin N-1) avant la sortie du candidat.")

    d = sub.add_parser("dry-run", help="Write explicitly tagged synthetic responses for offline rehearsal")
    d.add_argument("cases", type=Path)
    d.add_argument("out", type=Path)

    args = parser.parse_args()
    try:
        if args.action == "build":
            res = build_suite(args.out_dir, args.seeds, size=args.size,
                              continuity=args.continuity, order_salt=args.salt, prefix=args.prefix)
        elif args.action == "grade":
            res = grade_suite(args.cases, args.responses, out_path=args.out, witness_only=args.witness_only)
        else:
            res = write_dry_run_responses(args.cases, args.out)
        print(json.dumps(res, indent=2, ensure_ascii=False))
    except (OSError, ValueError, KeyError) as err:
        print(f"STOP : {err}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
