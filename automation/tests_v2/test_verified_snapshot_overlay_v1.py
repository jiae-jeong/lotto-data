from __future__ import annotations

import csv
import hashlib
import json
import tempfile
import unittest
from pathlib import Path

from automation.verified_snapshot_overlay_v1 import (
    prepare_overlay,
    restore_overlay,
)


FIELDS = ["round", "date", "no1", "no2", "no3", "no4", "no5", "no6", "bonus"]


def csv_bytes(rows):
    import io
    stream = io.StringIO(newline="")
    writer = csv.DictWriter(stream, fieldnames=FIELDS, lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    return stream.getvalue().encode("utf-8")


def make_row(r):
    nums = [((r - 1 + i * 7) % 45) + 1 for i in range(6)]
    bonus = next(n for n in range(1, 46) if n not in nums)
    return {
        "round": str(r),
        "date": f"2026.01.{r:02d}",
        **{f"no{i+1}": str(n) for i, n in enumerate(nums)},
        "bonus": str(bonus),
    }


class VerifiedSnapshotOverlayTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "data" / "snapshots").mkdir(parents=True)
        self.canonical = self.root / "lotto_data.csv"
        self.snapshot = self.root / "data" / "snapshots" / "lotto_data_through_2_20260102.csv"
        self.meta_path = self.root / "data" / "snapshots" / "lotto_data_through_2_20260102_SOURCE.json"
        self.original = csv_bytes([make_row(1)])
        self.snapshot_bytes = csv_bytes([make_row(1), make_row(2)])
        self.canonical.write_bytes(self.original)
        self.snapshot.write_bytes(self.snapshot_bytes)
        metadata = {
            "canonical_source": {
                "sha256": hashlib.sha256(self.original).hexdigest(),
                "rows": 1,
                "cutoff": 1,
            },
            "snapshot": {
                "path": "data/snapshots/lotto_data_through_2_20260102.csv",
                "sha256": hashlib.sha256(self.snapshot_bytes).hexdigest(),
                "bytes": len(self.snapshot_bytes),
                "rows": 2,
                "round_min": 1,
                "round_max": 2,
            },
            "target_draw": {
                "round": 2,
                "main_numbers": [int(make_row(2)[f"no{i}"]) for i in range(1, 7)],
                "bonus": int(make_row(2)["bonus"]),
            },
            "provenance": {
                "cross_check_agreement": True,
                "sources": [
                    {"publisher": "Publisher A", "url": "https://a.example/result"},
                    {"publisher": "Publisher B", "url": "https://b.example/result"},
                ],
            },
            "validation": {
                "rounds_contiguous": True,
                "six_distinct_main_numbers_each": True,
                "main_numbers_in_1_to_45": True,
                "bonus_valid_and_distinct": True,
            },
        }
        self.meta_path.write_text(json.dumps(metadata), encoding="utf-8")
        self.backup = self.root / "runner-temp" / "canonical.backup"

    def tearDown(self):
        self.tmp.cleanup()

    def test_overlay_then_exact_restore(self):
        result = prepare_overlay(self.root, 2, self.backup)
        self.assertTrue(result["overlay_applied"])
        self.assertEqual(self.canonical.read_bytes(), self.snapshot_bytes)
        restored = restore_overlay(self.root, self.backup)
        self.assertTrue(restored["restored"])
        self.assertEqual(self.canonical.read_bytes(), self.original)
        self.assertFalse(self.backup.exists())
        self.assertFalse(Path(str(self.backup) + ".json").exists())

    def test_snapshot_hash_mismatch_fails_closed(self):
        self.snapshot.write_bytes(self.snapshot_bytes + b"tampered")
        with self.assertRaisesRegex(ValueError, "SHA-256 mismatch"):
            prepare_overlay(self.root, 2, self.backup)
        self.assertEqual(self.canonical.read_bytes(), self.original)
        self.assertFalse(self.backup.exists())

    def test_no_overlay_when_canonical_is_already_current(self):
        self.canonical.write_bytes(self.snapshot_bytes)
        result = prepare_overlay(self.root, 2, self.backup)
        self.assertFalse(result["overlay_applied"])
        self.assertEqual(self.canonical.read_bytes(), self.snapshot_bytes)
        self.assertFalse(self.backup.exists())


if __name__ == "__main__":
    unittest.main()
