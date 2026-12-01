"""Verify the published files and optionally restore the current replay kit to a new directory."""
import argparse
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parent


def verified_name(name):
    path = PurePosixPath(name)
    if not name or path.is_absolute() or ".." in path.parts or "\\" in name or ":" in name:
        raise ValueError(f"Unsafe relative path: {name}")
    return path


def read_checked(name, expected):
    path = ROOT / verified_name(name)
    if not path.resolve().is_relative_to(ROOT) or path.is_symlink():
        raise ValueError(f"Unexpected link: {name}")
    data = path.read_bytes()
    if sha256(data).hexdigest() != expected:
        raise ValueError(f"SHA-256 mismatch: {name}")
    return data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--restore", type=Path, help="Create this new replay directory under an existing parent")
    target = parser.parse_args().restore
    manifest = json.loads((ROOT / "MANIFEST.json").read_bytes())
    for row in manifest["files"]:
        read_checked(row["path"], row["sha256"])
    print(f"Verified {len(manifest['files'])} archived files.")
    if target is None:
        return
    if target.exists() or target.is_symlink():
        raise FileExistsError(f"Choose a new directory: {target}")
    index = json.loads((ROOT / "KIT_INDEX.json").read_bytes())
    with TemporaryDirectory(dir=target.parent) as tmp:
        stage = Path(tmp) / "review"
        for row in index["files"]:
            dest = stage / verified_name(row["source"])
            data = read_checked(row["file"], row["published_sha256"])
            if dest.suffix == ".md" and "links point to source listings" in row["presentation_changes"]:
                import re
                data = re.sub(rb"(\]\((?![a-zA-Z]+://)[^()\s]*?\.py)\.txt(?=[)#])", rb"\1", data)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
        pin = index["upstream"]
        for name, field in [(pin["file"], "sha256"), (pin["license_file"], "license_sha256")]:
            dest = stage / verified_name(name)
            dest.parent.mkdir(exist_ok=True)
            dest.write_bytes(read_checked(name, pin[field]))
        stage.rename(target)
    print(f"Restored the portable replay kit to {target}")


if __name__ == "__main__":
    main()
