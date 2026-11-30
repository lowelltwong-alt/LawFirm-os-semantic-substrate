"""Verify the pinned upstream dependency and replay the synthetic review example."""
import argparse
from hashlib import sha256
from importlib.util import find_spec
import json
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from urllib.error import URLError
from urllib.request import urlopen


HERE = Path(__file__).resolve().parent
MAX_ONTOLOGY_BYTES = 64 * 1024 * 1024


def verify_owl(path, expected):
    digest = sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(block)
    if digest.hexdigest() != expected:
        raise ValueError(f"SALI LMSS SHA-256 mismatch for {path.name}. Use the recorded revision.")


def download_owl(path, commit):
    url = f"https://raw.githubusercontent.com/sali-legal/LMSS/{commit}/LMSS.owl"
    with urlopen(url, timeout=25) as stream:
        data = stream.read(MAX_ONTOLOGY_BYTES + 1)
    if len(data) > MAX_ONTOLOGY_BYTES:
        raise ValueError("The pinned ontology download exceeded the size limit.")
    path.write_bytes(data)


def run_review(owl, pin):
    verify_owl(owl, pin["sha256"])
    if find_spec("jsonschema") is None:
        raise ValueError("Install the review dependency first: python -m pip install jsonschema")
    env = dict(os.environ, LAWFIRM_TAXONOMY_SALI_OWL=str(owl))
    subprocess.run(
        [sys.executable, "-B", "-m", "unittest", "discover", "-s", ".", "-q"],
        cwd=HERE, env=env, check=True,
    )
    result = subprocess.run(
        [sys.executable, "-B", "interop.py", "--as-of", "2026-06-20"],
        cwd=HERE, env=env, check=True, capture_output=True, text=True, encoding="utf-8",
    )
    report = json.loads(result.stdout)
    print(json.dumps({
        "sali": {"release": pin["release"], "commit": pin["commit"], "sha256": pin["sha256"]},
        "search": report["search"],
        "reverse": report["reverse"],
        "verified_external_identifiers_and_named_parents": report["verified_external_identifiers_and_named_parents"],
        "sali_semantic_matches": report["sali_semantic_matches"],
    }, indent=2))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group()
    source.add_argument("--sali-owl", type=Path, help="Use a local copy of the exact recorded LMSS.owl")
    source.add_argument("--download", action="store_true", help="Use the pinned GitHub source in a temporary directory")
    args = parser.parse_args()
    pin = json.loads((HERE / "sali-alignment.proposed.json").read_text(encoding="utf-8"))
    try:
        if args.download:
            with TemporaryDirectory(prefix="taxonomy-sali-") as scratch:
                owl = Path(scratch) / "LMSS.owl"
                download_owl(owl, pin["commit"])
                run_review(owl, pin)
        else:
            source_path = args.sali_owl or os.environ.get("LAWFIRM_TAXONOMY_SALI_OWL")
            if not source_path:
                parser.error("Supply --sali-owl PATH for offline review or use --download for the pinned public file.")
            run_review(Path(source_path).resolve(), pin)
    except (OSError, URLError, ValueError, subprocess.CalledProcessError) as exc:
        parser.exit(1, f"Review verification failed: {exc}\n")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
