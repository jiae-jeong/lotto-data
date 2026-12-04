#!/usr/bin/env python3
"""Fail-closed, workspace-only overlay of a verified draw snapshot.

The workflow's downstream scripts currently read the canonical lotto_data.csv.
When that file is one verified draw behind, this helper temporarily overlays an
independently preserved snapshot for the duration of the job, then restores the
exact original bytes before any research outputs are committed.
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import os
import sys
from pathlib import Path

FIELDS = ["round", "date", "no1", "no2", "no3", "no4", "no5", "no6", "bonus"]


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def read_rows(path: Path) -> list[dict[str, str]]:
    with path.open("r", encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if reader.fieldnames != FIELDS:
            raise ValueError(f"{path}: unexpected CSV header {reader.fieldnames!r}")
        return list(reader)


def validate_rows(path: Path, expected_cutoff: int) -> list[dict[str, str]]:
    rows = read_rows(path)
    if len(rows) != expected_cutoff:
        raise ValueError(f"{path}: row_count={len(rows)} expected={expected_cutoff}")
    for expected_round, row in enumerate(rows, 1):
        if int(row["round"]) != expected_round:
            raise ValueError(f"{path}: non-contiguous round at row {expected_round}")
        nums = [int(row[f"no{i}"]) for i in range(1, 7)]
        bonus = int(row["bonus"])
        if len(set(nums)) != 6 or any(n < 1 or n > 45 for n in nums):
            raise ValueError(f"{path}: invalid main numbers at round {expected_round}")
        if bonus < 1 or bonus > 45 or bonus in nums:
            raise ValueError(f"{path}: invalid bonus at round {expected_round}")
    return rows


def find_verified_snapshot(root: Path, cutoff: int) -> tuple[Path, dict, list[dict[str, str]]]:
    metadata_paths = sorted(
        (root / "data" / "snapshots").glob(
            f"lotto_data_through_{cutoff}_*_SOURCE.json"
        )
    )
    if len(metadata_paths) != 1:
        raise ValueError(
            f"expected exactly one provenance record for cutoff {cutoff}; "
            f"found {len(metadata_paths)}"
        )
    metadata_path = metadata_paths[0]
    metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
    snapshot_info = metadata["snapshot"]
    snapshot_path = root / snapshot_info["path"]
    if not snapshot_path.is_file():
        raise ValueError(f"verified snapshot file is missing: {snapshot_info['path']}")
    raw = snapshot_path.read_bytes()
    if sha256(raw) != snapshot_info["sha256"]:
        raise ValueError("snapshot SHA-256 mismatch")
    if len(raw) != int(snapshot_info["bytes"]):
        raise ValueError("snapshot byte-count mismatch")
    rows = validate_rows(snapshot_path, cutoff)
    if int(snapshot_info["rows"]) != len(rows):
        raise ValueError("snapshot metadata row-count mismatch")
    if int(snapshot_info["round_min"]) != 1 or int(snapshot_info["round_max"]) != cutoff:
        raise ValueError("snapshot metadata cutoff mismatch")

    target = metadata["target_draw"]
    last = rows[-1]
    main = [int(last[f"no{i}"]) for i in range(1, 7)]
    if int(target["round"]) != cutoff:
        raise ValueError("snapshot target-draw round mismatch")
    if sorted(int(n) for n in target["main_numbers"]) != sorted(main):
        raise ValueError("snapshot target-draw main-number provenance mismatch")
    if int(target["bonus"]) != int(last["bonus"]):
        raise ValueError("snapshot target-draw bonus provenance mismatch")

    provenance = metadata["provenance"]
    sources = provenance["sources"]
    publishers = {source["publisher"] for source in sources}
    urls = {source["url"] for source in sources}
    if (
        provenance.get("cross_check_agreement") is not True
        or len(publishers) < 2
        or len(urls) < 2
    ):
        raise ValueError("snapshot does not have two-source cross-check provenance")
    validation = metadata["validation"]
    required_true = (
        "rounds_contiguous",
        "six_distinct_main_numbers_each",
        "main_numbers_in_1_to_45",
        "bonus_valid_and_distinct",
    )
    if any(validation.get(key) is not True for key in required_true):
        raise ValueError("snapshot provenance validation flags are incomplete")
    return snapshot_path, metadata, rows


def atomic_write(path: Path, data: bytes) -> None:
    temp = path.with_name(path.name + ".overlay-tmp")
    with temp.open("wb") as stream:
        stream.write(data)
        stream.flush()
        os.fsync(stream.fileno())
    os.replace(temp, path)


def prepare_overlay(root: Path, required_cutoff: int, backup_path: Path) -> dict:
    canonical = root / "lotto_data.csv"
    if not canonical.is_file():
        raise ValueError("canonical lotto_data.csv is missing")
    original = canonical.read_bytes()
    original_rows = read_rows(canonical)
    if not original_rows:
        raise ValueError("canonical lotto_data.csv is empty")
    current_cutoff = int(original_rows[-1]["round"])
    if current_cutoff >= required_cutoff:
        return {
            "overlay_applied": False,
            "reason": "canonical data already meets required cutoff",
            "canonical_cutoff": current_cutoff,
            "required_cutoff": required_cutoff,
        }

    snapshot_path, metadata, snapshot_rows = find_verified_snapshot(root, required_cutoff)
    canonical_info = metadata["canonical_source"]
    if sha256(original) != canonical_info["sha256"]:
        raise ValueError("canonical source SHA does not match snapshot provenance")
    if len(original_rows) != int(canonical_info["rows"]):
        raise ValueError("canonical row count does not match snapshot provenance")
    if current_cutoff != int(canonical_info["cutoff"]):
        raise ValueError("canonical cutoff does not match snapshot provenance")
    if snapshot_rows[:len(original_rows)] != original_rows:
        raise ValueError("snapshot prefix differs from the current canonical rows")
    if backup_path.exists() or Path(str(backup_path) + ".json").exists():
        raise ValueError("backup path already exists; refusing to overwrite")
    backup_path.parent.mkdir(parents=True, exist_ok=True)
    with backup_path.open("xb") as stream:
        stream.write(original)
        stream.flush()
        os.fsync(stream.fileno())
    backup_meta = {
        "canonical_path": "lotto_data.csv",
        "original_sha256": sha256(original),
        "original_bytes": len(original),
        "snapshot_path": str(snapshot_path.relative_to(root)),
        "snapshot_sha256": sha256(snapshot_path.read_bytes()),
        "snapshot_cutoff": required_cutoff,
    }
    Path(str(backup_path) + ".json").write_text(
        json.dumps(backup_meta, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    try:
        atomic_write(canonical, snapshot_path.read_bytes())
    except Exception:
        atomic_write(canonical, original)
        backup_path.unlink(missing_ok=True)
        Path(str(backup_path) + ".json").unlink(missing_ok=True)
        raise
    return {
        "overlay_applied": True,
        "canonical_cutoff_before": current_cutoff,
        "overlay_cutoff": required_cutoff,
        "snapshot_path": backup_meta["snapshot_path"],
        "snapshot_sha256": backup_meta["snapshot_sha256"],
        "original_canonical_sha256": backup_meta["original_sha256"],
    }


def restore_overlay(root: Path, backup_path: Path) -> dict:
    canonical = root / "lotto_data.csv"
    sidecar = Path(str(backup_path) + ".json")
    if not backup_path.is_file():
        if sidecar.exists():
            raise ValueError("overlay backup is missing but backup metadata exists")
        return {"restored": False, "reason": "no overlay was applied"}
    if not sidecar.is_file():
        raise ValueError("overlay backup metadata is missing; refusing blind restore")
    metadata = json.loads(sidecar.read_text(encoding="utf-8"))
    original = backup_path.read_bytes()
    if sha256(original) != metadata["original_sha256"]:
        raise ValueError("canonical backup SHA-256 mismatch")
    if len(original) != int(metadata["original_bytes"]):
        raise ValueError("canonical backup byte-count mismatch")
    atomic_write(canonical, original)
    restored_sha = sha256(canonical.read_bytes())
    if restored_sha != metadata["original_sha256"]:
        raise ValueError("canonical restoration verification failed")
    backup_path.unlink()
    sidecar.unlink()
    return {
        "restored": True,
        "canonical_sha256": restored_sha,
        "canonical_bytes": len(original),
    }


def main() -> None:
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="command", required=True)
    prepare = sub.add_parser("prepare")
    prepare.add_argument("run_date")
    prepare.add_argument("backup_path")
    restore = sub.add_parser("restore")
    restore.add_argument("backup_path")
    args = parser.parse_args()
    root = Path(__file__).resolve().parents[1]
    if args.command == "prepare":
        sys.path.insert(0, str(root))
        from automation.data_freshness_guard import (
            expected_completed_round,
            parse_moment,
        )
        required = expected_completed_round(parse_moment(args.run_date))
        result = prepare_overlay(root, required, Path(args.backup_path))
        print(json.dumps(result, ensure_ascii=False))
    else:
        result = restore_overlay(root, Path(args.backup_path))
        print(json.dumps(result, ensure_ascii=False))


if __name__ == "__main__":
    main()
