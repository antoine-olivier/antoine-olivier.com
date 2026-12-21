"""Offline tools for a launch experiment. No model calls, no publication."""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import math
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path


def digest(path):
    with path.open("rb") as stream:
        return hashlib.file_digest(stream, "sha256").hexdigest()


def member(root, name):
    # Evidence is deliberately flat. Never follow an input-controlled pointer.
    if not name or Path(name).name != name or any(c in name for c in "/\\:") or name in (".", ".."):
        raise ValueError(f"Nom de fichier local attendu : {name!r}")
    path = root / name
    if path.is_symlink() or not path.is_file() or path.resolve().parent != root:
        raise ValueError(f"Fichier absent ou lien : {name}")
    return path


def freeze(receipt, names):
    root = receipt.parent.resolve(strict=True)
    if not names or len({n.casefold() for n in names}) != len(names):
        raise ValueError("Liste vide ou noms en double.")
    hashes = {name: digest(member(root, name)) for name in sorted(names)}
    if receipt.name.casefold() in {n.casefold() for n in names}:
        raise ValueError("Le reçu ne doit pas faire partie des entrées.")
    record = {"schema": "model-day0/1", "utc": datetime.now(timezone.utc).isoformat(),
              "sha256": hashes}
    with receipt.open("x", encoding="utf-8", newline="\n") as out:
        json.dump(record, out, ensure_ascii=False, indent=2)
        out.write("\n")
    return {"receipt": receipt.name, "sha256": digest(receipt), "files": len(hashes)}


def verify(receipt, pin):
    if receipt.is_symlink() or digest(receipt) != pin.lower():
        raise ValueError("Empreinte du reçu différente.")
    record = json.loads(receipt.read_text(encoding="utf-8"))
    if not isinstance(record, dict) or record.get("schema") != "model-day0/1":
        raise ValueError("Reçu inconnu.")
    expected = record.get("sha256")
    if not isinstance(expected, dict) or not expected:
        raise ValueError("Aucune pièce.")
    root = receipt.parent.resolve()
    for name, value in expected.items():
        if digest(member(root, name)) != value:
            raise ValueError(f"Pièce modifiée : {name}")
    return {"unchanged": len(expected), "sha256": pin.lower()}


def number(raw):
    x = float(raw)
    if not math.isfinite(x):
        raise ValueError("Valeur non finie.")
    return x


def compare(path, key, actual, model, baseline, metric, group=None, where=None, challengers=(), roster=None):
    """Compare paired predictions. Each cell belongs to exactly one stratum."""
    methods = [model, baseline, *challengers]
    fields = [key, actual, *methods] + ([group] if group else [])
    if len(set(fields)) != len(fields):
        raise ValueError("Choisir des colonnes distinctes.")
    selector = None
    if where is not None:
        selector, sep, value = where.partition("=")
        if not sep or not selector or not value or selector in [*methods, actual]:
            raise ValueError("Filtre attendu sur une colonne de contexte : nom=valeur.")
    pairs = defaultdict(list)
    seen = set()
    skipped = 0
    before = digest(path)
    with path.open(encoding="utf-8-sig", newline="") as stream:
        rows = csv.DictReader(stream, strict=True)
        headers = rows.fieldnames or []
        required = fields + ([selector] if selector else [])
        if len(set(headers)) != len(headers) or set(required) - set(headers):
            raise ValueError("Colonnes en double ou manquantes.")
        for row in rows:
            if None in row or None in row.values() or (selector and not row[selector].strip()):
                raise ValueError(f"Ligne {rows.line_num} incomplète ou décalée.")
            if selector and row[selector] != value:
                skipped += 1
                continue
            if any(not row[f].strip() for f in fields):
                raise ValueError(f"Cellule vide ligne {rows.line_num}.")
            label = row[group].strip() if group else "all"
            uid = (label, row[key].strip())
            if uid in seen:
                raise ValueError(f"Paire en double : {uid}")
            seen.add(uid)
            if metric == "mae":
                y = number(row[actual])
                errors = [abs(number(row[c]) - y) for c in methods]
            elif metric == "exact":
                errors = [int(row[c] != row[actual]) for c in methods]
            else:
                raise ValueError("Mesure inconnue.")
            pairs[label].append(errors)
    if not seen or digest(path) != before:
        raise ValueError("Aucune paire ou fichier modifié pendant la lecture.")
    roster_hash = None
    if roster is not None:
        roster_hash = digest(roster)
        expected = set()
        with roster.open(encoding="utf-8-sig", newline="") as stream:
            rows = csv.DictReader(stream, strict=True)
            cols = [key] + ([group] if group else [])
            if sorted(rows.fieldnames or []) != sorted(cols):
                raise ValueError(f"Colonnes de la liste attendue : {cols}")
            for row in rows:
                if None in row or not all((row[c] or "").strip() for c in cols):
                    raise ValueError("Identifiant manquant ou décalé dans la liste attendue.")
                uid = (row[group].strip() if group else "all", row[key].strip())
                if uid in expected:
                    raise ValueError("Cas en double dans la liste attendue.")
                expected.add(uid)
        if seen != expected or roster_hash != digest(roster):
            raise ValueError(f"Cas manquants : {len(expected-seen)}, imprévus : {len(seen-expected)}.")
    groups = {}
    for label, scores in sorted(pairs.items()):
        n = len(scores)
        errors = [math.fsum(col) / n for col in zip(*scores)]
        # Choose one fixed reference per group, never the winner of each individual row.
        best = min(range(1, len(errors)), key=errors.__getitem__)
        a, b = errors[0], errors[best]
        wins = sum(row[0] < row[best] for row in scores)
        ties = sum(row[0] == row[best] for row in scores)
        if not all(math.isfinite(x) for x in (*errors, b - a)):
            raise ValueError("Erreur hors limites.")
        groups[label] = {"n": n, "model_error": a, "baseline_error": errors[1],
                         "reference": methods[best], "reference_error": b,
                         "all_errors": dict(zip(methods, errors)),
                         "error_reduction": b - a, "wins": wins, "ties": ties,
                         "losses": n - wins - ties}
    return {"sha256": before, "metric": metric, "model": model, "baseline": baseline,
            "actual": actual, "key": key, "group": group, "where": where,
            "n": len(seen), "excluded_by_filter": skipped, "roster_sha256": roster_hash, "groups": groups}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    cmds = parser.add_subparsers(dest="action", required=True)
    for name in ("freeze", "verify"):
        sub = cmds.add_parser(name)
        sub.add_argument("receipt", type=Path)
        if name == "freeze":
            sub.add_argument("names", nargs="+", help="File names next to the new receipt")
        else:
            sub.add_argument("pin", help="SHA-256 saved separately at freeze time")
    sub = cmds.add_parser("compare", help="Report paired error separately in every group")
    sub.add_argument("path", type=Path)
    for field in ("key", "actual", "model", "baseline"):
        sub.add_argument("--" + field, required=True)
    sub.add_argument("--metric", choices=["mae", "exact"], required=True)
    sub.add_argument("--group")
    sub.add_argument("--challengers", nargs="+", default=[], help="Additional reference columns")
    sub.add_argument("--roster", type=Path, help="Predeclared CSV containing only key and optional group")
    sub.add_argument("--where", help="Exact filter on a context column: field=value")
    args = vars(parser.parse_args())
    fn = {"freeze": freeze, "verify": verify, "compare": compare}[args.pop("action")]
    try:
        result = fn(**args)
        print(json.dumps(result, indent=2, ensure_ascii=False, allow_nan=False))
    except (OSError, ValueError, OverflowError, csv.Error) as error:
        print(f"STOP : {error}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
