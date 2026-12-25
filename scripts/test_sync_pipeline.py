#!/usr/bin/env python3
"""
Isolated Automated Test for the STUDY_HQ Auto-Sync Pipeline (scripts/sync_study_hq.py).

Copies live STUDY_HQ into a temporary directory, injects simulated study progression
to Quant M9, runs sync_study_hq.py to a temp JSON output, verifies status precedence,
appendix handling, mistake lifecycle, formula playbook additions, and privacy/pending
filtering, and cleans up automatically with zero edits to live STUDY_HQ or src/.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
LIVE_STUDY_HQ = Path(r"d:\CFA STUDY MATERIAL-20261031T102634Z-1-001\STUDY_HQ")
SYNC_SCRIPT = REPO_ROOT / "scripts" / "sync_study_hq.py"
PRIVACY_SCRIPT = REPO_ROOT / "scripts" / "check_privacy.py"


def test_privacy_escaped_paths_regression() -> None:
    """Verify check_privacy.py --root catches escaped backslashes in TS and JSON."""
    assert PRIVACY_SCRIPT.is_file(), f"Privacy script not found: {PRIVACY_SCRIPT}"

    with tempfile.TemporaryDirectory(prefix="cfa_privacy_test_") as tmp_root:
        tmp_path = Path(tmp_root)
        src_dir = tmp_path / "src"
        src_dir.mkdir(parents=True, exist_ok=True)

        # 1. Clean src/ok.json -> must exit 0
        (src_dir / "ok.json").write_text(
            json.dumps({"status": "ok", "note": "synthetic study hub data"}, indent=2),
            encoding="utf-8",
        )
        ok_proc = subprocess.run(
            [sys.executable, str(PRIVACY_SCRIPT), "--root", str(tmp_path)],
            cwd=REPO_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        assert ok_proc.returncode == 0, (
            f"Expected check_privacy.py --root to pass on clean temp dir:\n{ok_proc.stdout}\n{ok_proc.stderr}"
        )
        assert "PRIVACY CHECK PASSED" in ok_proc.stdout

        # 2. Canary src/leak.ts and src/leak.json with escaped backslashes -> must exit 1 and flag both
        (src_dir / "leak.ts").write_text(
            'export const leakedPath = "d:\\\\CFA STUDY MATERIAL\\\\secret";\n',
            encoding="utf-8",
        )
        (src_dir / "leak.json").write_text(
            '{"path": "C:\\\\Users\\\\gaura\\\\secret"}\n',
            encoding="utf-8",
        )
        leak_proc = subprocess.run(
            [sys.executable, str(PRIVACY_SCRIPT), "--root", str(tmp_path)],
            cwd=REPO_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        assert leak_proc.returncode == 1, (
            f"Expected check_privacy.py --root to fail on escaped-backslash leaks:\n{leak_proc.stdout}\n{leak_proc.stderr}"
        )
        out_norm = leak_proc.stdout.replace("\\", "/")
        assert "PRIVACY CHECK FAILED" in out_norm
        assert "src/leak.ts" in out_norm, f"Expected src/leak.ts flagged in:\n{leak_proc.stdout}"
        assert "src/leak.json" in out_norm, f"Expected src/leak.json flagged in:\n{leak_proc.stdout}"


def main() -> int:
    assert LIVE_STUDY_HQ.is_dir(), f"Live STUDY_HQ directory not found: {LIVE_STUDY_HQ}"
    assert SYNC_SCRIPT.is_file(), f"Sync script not found: {SYNC_SCRIPT}"

    with tempfile.TemporaryDirectory(prefix="cfa_sync_test_") as tmp_root:
        tmp_path = Path(tmp_root)
        temp_hq = tmp_path / "STUDY_HQ"
        temp_out = tmp_path / "studyHq.generated.json"
        shutil.copytree(LIVE_STUDY_HQ, temp_hq)

        # 1. Inject simulated progression into progress.md
        progress_path = temp_hq / "progress.md"
        progress_text = progress_path.read_text(encoding="utf-8")
        progress_text_new, count_cp = re.subn(
            r"(-\s+\*\*Current Position:\*\*\s*`)[^`]+(`)",
            r"\g<1>Step 14 (In Progress) — Quantitative Methods M9: Simple Linear Regression\g<2>",
            progress_text,
            count=1,
        )
        assert count_cp == 1, "Failed to update Current Position in temp progress.md"

        progress_text_new, count_lc = re.subn(
            r"(-\s+\*\*Last Completed Step:\*\*\s*`)[^`]+(`)",
            r"\g<1>Step 13 — Quant M8: Return & Risk of a Financial Portfolio (6/6 = 100%)\g<2>",
            progress_text_new,
            count=1,
        )
        assert count_lc == 1, "Failed to update Last Completed Step in temp progress.md"

        progress_text_new = re.sub(
            r"\|\s*1\s*\|\s*\*\*Quantitative Methods\*\*[^\n]+",
            "| 1 | **Quantitative Methods** | 11% – 14% | Nov 28 – Dec 21 | 12 | 85 | 88% (75/85; 1 pending recap) | Pending |",
            progress_text_new,
            count=1,
        )
        progress_path.write_text(progress_text_new, encoding="utf-8")

        # 2. Inject simulated mistake lifecycle into mistake_log.md
        mistake_path = temp_hq / "mistake_log.md"
        mistake_text = mistake_path.read_text(encoding="utf-8")
        assert "Step 12 Q1" in mistake_text and "Pending Recap" in mistake_text
        mistake_text_new = re.sub(
            r"(Step 12 Q1[^\n]*\|\s*)Pending Recap(\s*\|)",
            r"\g<1>Cleared (Recap #1)\g<2>",
            mistake_text,
            count=1,
        )
        assert "Cleared (Recap #1)" in mistake_text_new
        mistake_text_new = mistake_text_new.rstrip() + (
            "\n| 2026-12-26 | Quant M9 (Simulation & Regression) | Step 14 Q2 | "
            "Formula / Concept | Used arithmetic drift instead of variance-adjusted lognormal drift | "
            "Pending Recap |\n"
        )
        mistake_path.write_text(mistake_text_new, encoding="utf-8")

        # 3. Inject real M9 formula block into formula_and_calc.md (leaving FSA..Ethics *(Pending)*)
        formula_path = temp_hq / "formula_and_calc.md"
        formula_text = formula_path.read_text(encoding="utf-8")
        m9_block = (
            "\n### M9: Simulation of Financial Asset Prices and Returns (2027 Module 9)\n"
            "- **Monte Carlo Lognormal Price Step:**\n"
            "  $$S_{t+\\Delta t} = S_t \\exp\\left[\\left(\\mu - \\frac{\\sigma^2}{2}\\right)\\Delta t + \\sigma\\sqrt{\\Delta t}\\,Z\\right]$$\n"
            "- **Bootstrap vs. Historical Simulation:** Bootstrap resamples historical returns **with replacement**.\n\n"
        )
        assert "## 2. Financial Statement Analysis" in formula_text
        formula_text_new = formula_text.replace(
            "## 2. Financial Statement Analysis",
            m9_block + "## 2. Financial Statement Analysis",
            1,
        )
        formula_path.write_text(formula_text_new, encoding="utf-8")

        # 4. Run sync_study_hq.py against temp STUDY_HQ
        proc = subprocess.run(
            [
                sys.executable,
                str(SYNC_SCRIPT),
                "--study-hq",
                str(temp_hq),
                "--out",
                str(temp_out),
            ],
            cwd=REPO_ROOT,
            capture_output=True,
            text=True,
            encoding="utf-8",
            check=False,
        )
        assert proc.returncode == 0, f"sync_study_hq.py failed:\n{proc.stderr}\n{proc.stdout}"
        assert temp_out.is_file(), "Temp output JSON was not generated"

        payload = json.loads(temp_out.read_text(encoding="utf-8"))

        # 5. Assert Progress & Status Precedence
        prog = payload["progress"]
        assert prog["currentSubjectId"] == "quant"
        assert prog["currentModuleCode"] == "m9"
        quant_prog = next(s for s in prog["subjects"] if s["id"] == "quant")
        assert quant_prog["microLoopsDone"] == 12
        assert quant_prog["qBankAnswered"] == 85
        assert quant_prog["accuracyPct"] == 88

        quant_curr = next(c for c in payload["curriculum"] if c["id"] == "quant")
        mod_by_id = {m["id"]: m for m in quant_curr["modules"]}

        for i in range(1, 9):
            mid = f"quant-m{i}"
            assert mod_by_id[mid]["status"] == "completed", f"{mid} expected completed, got {mod_by_id[mid]['status']}"
            assert mod_by_id[mid]["kind"] == "core"

        assert mod_by_id["quant-m9"]["status"] == "in_progress", f"quant-m9 status={mod_by_id['quant-m9']['status']}"
        assert mod_by_id["quant-m9"]["kind"] == "core"
        assert mod_by_id["quant-m10"]["status"] == "upcoming"
        assert mod_by_id["quant-m11"]["status"] == "upcoming"
        assert mod_by_id["quant-m12"]["kind"] == "appendix"
        assert mod_by_id["quant-m12"]["status"] == "upcoming"

        # 6. Assert Mistakes Updated (12 total: 1 ACTIVE on M9, 11 CLEARED including Step 12 Q1)
        mistakes = payload["mistakes"]
        assert len(mistakes) == 12, f"Expected 12 mistakes, got {len(mistakes)}"
        active_mistakes = [m for m in mistakes if m["status"] == "ACTIVE"]
        cleared_mistakes = [m for m in mistakes if m["status"] == "CLEARED"]
        assert len(active_mistakes) == 1, f"Expected 1 ACTIVE mistake, got {len(active_mistakes)}"
        assert len(cleared_mistakes) == 11, f"Expected 11 CLEARED mistakes, got {len(cleared_mistakes)}"
        assert active_mistakes[0]["subjectId"] == "quant"
        assert active_mistakes[0]["moduleCode"] == "m9"
        assert active_mistakes[0]["source"] == "Step 14 Q2"

        step12_q1 = next((m for m in mistakes if m["source"] == "Step 12 Q1"), None)
        assert step12_q1 is not None and step12_q1["status"] == "CLEARED", "Step 12 Q1 was not cleared"

        # 7. Assert M9 Formula Playbook Entry Present & Zero *(Pending)* / Section 3 PDF Leaks
        entries = payload["formulaPlaybook"]["entries"]
        m9_entry = next((e for e in entries if e["moduleKey"] == "quant-m9"), None)
        assert m9_entry is not None, "Missing quant-m9 formulaPlaybook entry"
        assert any("S_{t+\\Delta t}" in expr for expr in m9_entry["latexExpressions"]), (
            f"Missing M9 Monte Carlo expression: {m9_entry['latexExpressions']}"
        )

        # Ensure pending subjects (fsa..ethics) did not generate entries
        non_quant_entries = [e for e in entries if e["subjectId"] != "quant"]
        assert not non_quant_entries, f"Pending subjects leaked into playbook: {non_quant_entries}"

        raw_json_lower = temp_out.read_text(encoding="utf-8").lower()
        assert "*(pending)*" not in raw_json_lower, "Found *(Pending)* leak in generated JSON"
        assert ".pdf" not in raw_json_lower, "Found .pdf filename leak in generated JSON"
        assert "d:\\cfa study material" not in raw_json_lower, "Found local OS path leak in generated JSON"

    test_privacy_escaped_paths_regression()

    print(
        "SYNC PIPELINE TEST PASSED: temp STUDY_HQ progression to Quant M9 verified "
        "(12 mistakes: 1 ACTIVE on M9, 11 CLEARED; M1-M8 completed, M9 in_progress, "
        "M12 appendix; M9 formula synced; 0 pending/PDF leaks; live files untouched) "
        "+ privacy escaped-backslash regression passed."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
