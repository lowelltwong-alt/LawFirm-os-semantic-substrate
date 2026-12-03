"""Regression checks for source dictionary identities and the pinned reference ontology."""
from pathlib import Path
from tempfile import TemporaryDirectory
import os
import sys
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
REFERENCE = ROOT / "examples/slices/04-legal-taxonomy-reference"
AUDIT = ROOT / "docs/legal-taxonomy-km-review-2026-12-01/audit-2026-12-03"

with patch.object(sys, "path", [str(REFERENCE), *sys.path]):
    from interop import Crosswalk, Vocabulary, default_sali_owl, inputs, read_bundle
    from verify_review import verify_owl


class TestAlbertOntologySource(unittest.TestCase):
    def test_checkout_default_local_override_and_explicit_missing_source(self):
        pin = read_bundle(REFERENCE / "sali-alignment.proposed.json")["sha256"]
        with TemporaryDirectory() as scratch, patch.dict(os.environ):
            os.environ.pop("LAWFIRM_TAXONOMY_SALI_OWL", None)
            with patch.object(Path, "cwd", return_value=Path(scratch)):
                bundled = default_sali_owl()
                self.assertEqual(bundled, AUDIT.parent / "upstream/LMSS.owl")
                verify_owl(bundled, pin)

                local = Path(scratch) / "LMSS.owl"
                local.write_bytes(b"different ontology")
                self.assertEqual(default_sali_owl(), local)
                with self.assertRaisesRegex(ValueError, "SHA-256 mismatch"):
                    verify_owl(default_sali_owl(), pin)

                missing = Path(scratch) / "specified-but-missing.owl"
                os.environ["LAWFIRM_TAXONOMY_SALI_OWL"] = str(missing)
                self.assertEqual(default_sali_owl(), missing)
                with self.assertRaises(FileNotFoundError):
                    verify_owl(default_sali_owl(), pin)


class TestAlbertCrosswalkOrigins(unittest.TestCase):
    def setUp(self):
        matters, vocabulary, first, _ = inputs()
        engagements = {row["id"] for row in matters["engagements"]}
        vocab = Vocabulary(vocabulary)
        second = read_bundle(AUDIT / "second-codebook.json")
        self.first = Crosswalk(first, vocab, engagements)
        self.second = Crosswalk(second, vocab, engagements)
        self.assignment = next(row for row in first["assignments"] if row["code"] == "DOC-17")
        self.assertEqual(self.assignment, second["assignments"][0])

    def test_same_code_different_sources(self):
        for book, target in [(self.first, "document-deposition"), (self.second, "work-deposition")]:
            origin = book.data["id"]
            with self.subTest(origin=origin):
                result = book.derive_from(origin, self.assignment)
                self.assertEqual(result["assignment"], self.assignment)
                self.assertEqual(result["source_scheme"], origin)
                self.assertEqual([item["target"] for item in result["targets"]], [target])
                self.assertEqual(result, book.derive(self.assignment))

    def test_wrong_and_missing_source_never_fall_back(self):
        for origin in (None, "", self.first.data["id"]):
            with self.subTest(origin=origin), self.assertRaises(ValueError):
                self.second.derive_from(origin, self.assignment)

    def test_revision_still_required(self):
        assignment = dict(self.assignment, source_revision="unknown-revision")
        result = self.first.derive_from(self.first.data["id"], assignment)
        self.assertEqual((result["status"], result["targets"]), ("source-version-unavailable", []))
        self.assertEqual(result["assignment"], assignment)
