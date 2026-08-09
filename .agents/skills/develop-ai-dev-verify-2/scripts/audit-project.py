#!/usr/bin/env python3

import argparse
import re
import sys
from pathlib import Path


KEBAB_CASE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
IMPORT_CSS = re.compile(r'from\s+["\'](\./[^"\']+\.css)["\']')
FETCH_CALL = re.compile(r"\bfetch\s*\(")
ENV_ACCESS = re.compile(r"\bprocess\.env\b")


def parse_arguments() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Audit repository-specific source conventions."
    )
    parser.add_argument(
        "--root",
        type=Path,
        default=Path(__file__).resolve().parents[1],
        help="Repository root. Defaults to the parent of scripts/.",
    )
    return parser.parse_args()


def display_path(path: Path, root: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return path.as_posix()


def check_kebab_case(path: Path, source_root: Path, root: Path) -> list[str]:
    issues: list[str] = []
    relative = path.relative_to(source_root)

    for part in relative.parts[:-1]:
        if part.startswith(("_", "(")):
            continue
        if not KEBAB_CASE.fullmatch(part):
            issues.append(
                f"{display_path(path, root)}: directory '{part}' must use kebab-case"
            )

    first_name_part = path.name.split(".")[0]
    if not KEBAB_CASE.fullmatch(first_name_part):
        issues.append(
            f"{display_path(path, root)}: filename must start with a kebab-case name"
        )

    return issues


def check_source_file(path: Path, source_root: Path, root: Path) -> list[str]:
    issues = check_kebab_case(path, source_root, root)
    content = path.read_text(encoding="utf-8")
    relative = path.relative_to(source_root)
    location = display_path(path, root)

    if ENV_ACCESS.search(content) and relative.as_posix() != "shared/config/config.ts":
        issues.append(f"{location}: access environment variables through shared/config")

    production_file = "__test__" not in relative.parts and "stories" not in relative.parts
    allowed_fetcher = relative.as_posix() == "services/fetcher-get/fetcher.ts"
    if production_file and not allowed_fetcher and FETCH_CALL.search(content):
        issues.append(f"{location}: use @/services/fetcher-get instead of fetch directly")

    if '"use client"' in content or "'use client'" in content:
        first_statement = next(
            (
                line.strip()
                for line in content.splitlines()
                if line.strip() and not line.strip().startswith("//")
            ),
            "",
        )
        if first_statement not in {'"use client";', "'use client';"}:
            issues.append(f'{location}: "use client" must be the first statement')

    for css_import in IMPORT_CSS.findall(content):
        css_path = (path.parent / css_import).with_suffix(".css.ts")
        if not css_path.exists():
            issues.append(
                f"{location}: imported Vanilla Extract file does not exist: "
                f"{display_path(css_path, root)}"
            )

    return issues


def audit(root: Path) -> list[str]:
    source_root = root / "app" / "src"
    if not source_root.is_dir():
        return [f"{display_path(source_root, root)}: source directory not found"]

    issues: list[str] = []
    for path in sorted(source_root.rglob("*")):
        if path.is_file() and path.suffix in {".ts", ".tsx", ".mts"}:
            issues.extend(check_source_file(path, source_root, root))

    features_root = source_root / "features"
    if features_root.is_dir():
        for feature in sorted(features_root.iterdir()):
            if feature.is_dir() and not (feature / "index.ts").is_file():
                issues.append(
                    f"{display_path(feature, root)}: feature must expose an index.ts"
                )

    return issues


def main() -> int:
    arguments = parse_arguments()
    root = arguments.root.resolve()
    issues = audit(root)

    if issues:
        print("Convention audit failed:")
        for issue in issues:
            print(f"- {issue}")
        return 1

    print("Convention audit passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
