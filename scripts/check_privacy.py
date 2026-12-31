#!/usr/bin/env python3
"""
Privacy & Copyright Guardrail Checker (SPEC §3.3).

Validates that:
1. Zero binary document/archive files (.pdf, .epub, .zip, .docx) exist anywhere in the repo.
2. Zero local copyrighted PDF filenames or local OS paths appear in src/, public/,
   dist/ (if built), .github/, index.html, or tracked source/config files.
3. Explicitly excludes scripts/check_privacy.py itself so signatures do not self-match.
"""

from __future__ import annotations

import argparse
import base64
import os
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LOCAL_SYLLABUS_MAP = Path(r"d:\CFA STUDY MATERIAL-20261031T102634Z-1-001\STUDY_HQ\syllabus_2027_map.md")

FORBIDDEN_EXTENSIONS = {".pdf", ".epub", ".zip", ".docx"}

# Base64-encoded fallback tokens so no literal copyrighted filenames sit in this file.
FALLBACK_B64_TOKENS = [
    "cHJlbWl1bSBwYWNrICgxKS5wZGY=",
    "cHJlbWl1bSBwYWNrLnBkZg==",
    "cHJlbWl1bSBwYWNrLTEucGRm",
    "a2FwbGFuIDIwMjU=",
    "cXVlc3Rpb24gYmFuay5wZGY=",
    "ZmluYWwgcG4ucGRm",
    "cGFnZW51bWJlci5wZGY=",
    "bDEgdjEgcXVhbnQucGRm",
    "bDEgdjEwIGV0aGljcy5wZGY=",
    "bW9jayAxICgxKS5wZGY=",
    "bW9jayAyLnBkZg==",
    "bW9jayAzLnBkZg==",
    "bW9jayA0LnBkZg==",
    "bW9jayA1LnBkZg==",
    "bW9jayA2LnBkZg==",
    "cG9ydGZvbGlvIG1hbmFnZW1lbnQgMjAyNi5wZGY=",
    "MjAyNi1sMS0=",
]

# Base64-encoded local OS path signatures
LOCAL_PATH_B64_TOKENS = [
    "ZDpcY2ZhIHN0dWR5IG1hdGVyaWFs",
    "ZDovY2ZhIHN0dWR5IG1hdGVyaWFs",
    "YzpcdXNlcnNc",
    "YzovdXNlcnMv",
    "Y2ZhIHN0dWR5IG1hdGVyaWFsLw==",
]

SCAN_DIRS = ("src", "public", "dist", ".github", "study_hq")
SCAN_FILES = ("index.html", "package.json", "vite.config.ts", "tsconfig.json", "AGENTS.md")
ALLOWED_SCAN_EXTS = {".ts", ".tsx", ".json", ".html", ".css", ".yml", ".yaml", ".js", ".md"}

IGNORE_WALK_DIRS = {".git", "node_modules", ".vite", "__pycache__"}


def decode_tokens(b64_list: list[str]) -> list[str]:
    return [base64.b64decode(item).decode("utf-8").lower() for item in b64_list]


def extract_section3_filenames() -> list[str]:
    """Dynamically extract Section 3 PDF names from local STUDY_HQ if present."""
    if not LOCAL_SYLLABUS_MAP.is_file():
        return []
    text = LOCAL_SYLLABUS_MAP.read_text(encoding="utf-8")
    m = re.search(r"##\s+3\.\s+Local Study Material Cross-Reference.*?(?=\n##\s+4\.|\Z)", text, re.DOTALL)
    if not m:
        return []
    names: list[str] = []
    for match in re.finditer(r"`([^`]+\.pdf)`", m.group(0), re.IGNORECASE):
        token = match.group(1).strip().lower()
        if token and token not in names:
            names.append(token)
    return names


def main() -> int:
    parser = argparse.ArgumentParser(description="Validate repository privacy & copyright guardrails.")
    parser.add_argument(
        "--root",
        type=Path,
        default=REPO_ROOT,
        help="Repository or target root directory to scan (default: repo root)",
    )
    args = parser.parse_args()
    scan_root = args.root.resolve()

    violations: list[str] = []
    self_path = Path(__file__).resolve()

    # 1. Check for forbidden binary files anywhere in the repository
    for root, dirs, files in os.walk(scan_root):
        dirs[:] = [d for d in dirs if d not in IGNORE_WALK_DIRS]
        for fname in files:
            fpath = Path(root) / fname
            if fpath.suffix.lower() in FORBIDDEN_EXTENSIONS:
                violations.append(f"Forbidden binary file in repo: {fpath.relative_to(scan_root)}")

    # Build signature list
    forbidden_tokens = decode_tokens(FALLBACK_B64_TOKENS) + decode_tokens(LOCAL_PATH_B64_TOKENS)
    for dynamic_tok in extract_section3_filenames():
        if dynamic_tok not in forbidden_tokens:
            forbidden_tokens.append(dynamic_tok)

    # 2. Collect files to scan (excluding scripts/check_privacy.py itself)
    files_to_scan: list[Path] = []
    for rel_dir in SCAN_DIRS:
        target_dir = scan_root / rel_dir
        if not target_dir.exists():
            continue
        for root, dirs, files in os.walk(target_dir):
            dirs[:] = [d for d in dirs if d not in IGNORE_WALK_DIRS]
            for fname in files:
                fpath = Path(root) / fname
                if fpath.suffix.lower() in ALLOWED_SCAN_EXTS:
                    files_to_scan.append(fpath)

    for rel_file in SCAN_FILES:
        fpath = scan_root / rel_file
        if fpath.is_file():
            files_to_scan.append(fpath)

    # Also scan any tracked/root .ts/.tsx/.json/.html files
    for root, dirs, files in os.walk(scan_root):
        dirs[:] = [d for d in dirs if d not in IGNORE_WALK_DIRS]
        for fname in files:
            fpath = Path(root) / fname
            if fpath.resolve() == self_path:
                continue
            if fpath.suffix.lower() in {".ts", ".tsx", ".json", ".html"} and fpath not in files_to_scan:
                files_to_scan.append(fpath)

    for fpath in files_to_scan:
        if fpath.resolve() == self_path:
            continue
        try:
            content_lower = fpath.read_text(encoding="utf-8", errors="ignore").lower()
        except OSError as exc:
            violations.append(f"Could not read {fpath}: {exc}")
            continue

        content_unescaped = content_lower.replace("\\\\", "\\")
        rel = fpath.relative_to(scan_root)
        for token in forbidden_tokens:
            if token in content_lower or token in content_unescaped:
                violations.append(f"Forbidden signature '{token}' found in {rel}")

        # Generic check for stray .pdf/.epub/.docx filename strings or paths in generated/app files
        if rel.parts[0] in ("src", "public", "dist") or rel.name == "index.html":
            doc_name_re = re.compile(r"[a-z0-9_\-()\s]{2,}\.(?:pdf|epub|docx)\b")
            # 1. Check inside paired string literals ("..." and '...') so JS property accesses
            #    such as p.pdf / pt.pdf / de.pdf in code or minified bundles are never flagged.
            for str_match in re.finditer(r"""(["'])(?:\\.|(?!\1)[^\\\n])*\1""", content_lower):
                literal_body = str_match.group(0)[1:-1]
                for pdf_match in doc_name_re.finditer(literal_body):
                    violations.append(
                        f"Document filename reference '{pdf_match.group(0).strip()}' found in {rel}"
                    )
            # 2. Check inside backtick templates (ignoring ${...} code interpolations)
            for tpl_match in re.finditer(r"`(?:\\.|[^`\\\n])*`", content_lower):
                tpl_body = re.sub(r"\$\{[^}]*\}", " ", tpl_match.group(0)[1:-1])
                for pdf_match in doc_name_re.finditer(tpl_body):
                    violations.append(
                        f"Document filename reference '{pdf_match.group(0).strip()}' found in {rel}"
                    )
            # 3. Check unquoted file paths (/path/file.pdf or d:\path\file.pdf)
            for path_match in re.finditer(
                r"(?:^|[\s(=])(?:[a-z]:)?[/\\][a-z0-9_\-()./\\]{1,120}\.(?:pdf|epub|docx)\b",
                content_lower,
            ):
                violations.append(
                    f"Document filename path '{path_match.group(0).strip()}' found in {rel}"
                )

    if violations:
        print("PRIVACY CHECK FAILED:")
        for v in violations:
            print(f"  - {v}")
        return 1

    print(f"PRIVACY CHECK PASSED: scanned {len(files_to_scan)} files, 0 violations.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
