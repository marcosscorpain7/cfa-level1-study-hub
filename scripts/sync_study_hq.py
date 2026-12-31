#!/usr/bin/env python3
"""
Sync live STUDY_HQ markdown files into src/data/studyHq.generated.json.

Strictly skips Section 3 (Local Study Material Cross-Reference) of
syllabus_2027_map.md so no local PDF filenames or copyrighted paths are ever
emitted into the web app bundle.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_STUDY_HQ = Path(r"d:\CFA STUDY MATERIAL-20261031T102634Z-1-001\STUDY_HQ")
REPO_ROOT = Path(__file__).resolve().parent.parent
CLOUD_STUDY_HQ = REPO_ROOT / "study_hq"
DEFAULT_OUT = REPO_ROOT / "src" / "data" / "studyHq.generated.json"


def resolve_default_study_hq() -> Path:
    """Use local workstation STUDY_HQ when present; fall back to repo study_hq/ in cloud sandboxes."""
    if DEFAULT_STUDY_HQ.is_dir():
        return DEFAULT_STUDY_HQ
    return CLOUD_STUDY_HQ

# 10-Subject Alias Lookup Table (SPEC §4.3)
SUBJECT_ALIAS_PAIRS: list[tuple[str, str]] = [
    ("ethical and professional standards", "ethics"),
    ("ethical & professional standards", "ethics"),
    ("quantitative methods", "quant"),
    ("quantitative method", "quant"),
    ("financial statement analysis", "fsa"),
    ("corporate finance", "corp-fin"),
    ("corporate issuers", "corp-fin"),
    ("derivatives and risk management", "derivatives"),
    ("derivatives & risk management", "derivatives"),
    ("derivatives & risk mgmt", "derivatives"),
    ("portfolio construction", "portfolio"),
    ("portfolio management", "portfolio"),
    ("alternative investments", "alts"),
    ("equity investments", "equities"),
    ("fixed income", "fixed-income"),
    ("derivatives", "derivatives"),
    ("economics", "economics"),
    ("equities", "equities"),
    ("equity", "equities"),
    ("corp fin", "corp-fin"),
    ("portfolio", "portfolio"),
    ("quant", "quant"),
    ("ethics", "ethics"),
    ("alts", "alts"),
    ("econ", "economics"),
    ("fsa", "fsa"),
    ("derv", "derivatives"),
    ("fi", "fixed-income"),
    ("pm", "portfolio"),
    ("ai", "alts"),
]

CANONICAL_SUBJECTS: dict[str, tuple[int, str]] = {
    "quant": (1, "Quantitative Methods"),
    "fsa": (2, "Financial Statement Analysis"),
    "corp-fin": (3, "Corporate Finance"),
    "equities": (4, "Equities"),
    "fixed-income": (5, "Fixed Income"),
    "derivatives": (6, "Derivatives & Risk Management"),
    "portfolio": (7, "Portfolio Construction"),
    "economics": (8, "Economics"),
    "alts": (9, "Alternative Investments"),
    "ethics": (10, "Ethical & Professional Standards"),
}


def strip_markdown(text: str) -> str:
    cleaned = re.sub(r"`([^`]*)`", r"\1", text)
    cleaned = re.sub(r"\*\*([^*]+)\*\*", r"\1", cleaned)
    cleaned = re.sub(r"\*([^*]+)\*", r"\1", cleaned)
    cleaned = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def normalize_subject_id(raw: str) -> str:
    text = strip_markdown(raw).lower()
    text = re.sub(r"^\d+\.\s*", "", text)
    # Remove parenthetical details like "(Part 1: M1-M6)" for cleaner matching
    text_no_parens = re.sub(r"\([^)]*\)", " ", text)
    for candidate_text in (text_no_parens, text):
        for alias, sid in SUBJECT_ALIAS_PAIRS:
            pattern = r"(?<![a-z0-9])" + re.escape(alias) + r"(?![a-z0-9])"
            if re.search(pattern, candidate_text):
                return sid
    return "quant"


def slugify(text: str) -> str:
    s = text.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def split_md_row(line: str) -> list[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [cell.strip() for cell in stripped.split("|")]


def is_separator_row(cells: list[str]) -> bool:
    return all(re.fullmatch(r":?-{2,}:?", c.replace(" ", "")) for c in cells if c)


def parse_progress(progress_text: str) -> dict[str, Any]:
    def extract_field(label: str) -> str:
        pattern = rf"-\s+\*\*{re.escape(label)}[^:]*:\*\*\s*(.+)"
        m = re.search(pattern, progress_text)
        if not m:
            return ""
        val = m.group(1).strip()
        # Strip outer backticks if entire value is wrapped
        m_bt = re.match(r"^`([^`]+)`(?:\s*(.*))?$", val)
        if m_bt:
            main_part = m_bt.group(1).strip()
            tail = (m_bt.group(2) or "").strip()
            return f"{main_part} {tail}".strip() if tail and label != "Current Position" else main_part
        return strip_markdown(val)

    current_pos_raw = ""
    m_cp = re.search(r"-\s+\*\*Current Position:\*\*\s*`([^`]+)`", progress_text)
    if m_cp:
        current_pos_raw = m_cp.group(1).strip()
    else:
        current_pos_raw = extract_field("Current Position")

    current_subject_id = normalize_subject_id(current_pos_raw)
    m_mod = re.search(r"\bM(\d+)[A-Za-z]?\b", current_pos_raw, re.IGNORECASE)
    current_module_code = f"m{int(m_mod.group(1))}" if m_mod else "m1"

    m_last = re.search(r"-\s+\*\*Last Completed Step:\*\*\s*`([^`]+)`", progress_text)
    last_completed_step = m_last.group(1).strip() if m_last else extract_field("Last Completed Step")

    spaced_current = 0
    spaced_target = 5
    m_sr = re.search(
        r"\*\*Spaced-Repetition Counter:\*\*\s*`?(\d+)\s*/\s*(\d+)`?",
        progress_text,
    )
    if m_sr:
        spaced_current = int(m_sr.group(1))
        spaced_target = int(m_sr.group(2))

    post_trip_warmup = extract_field("Post-Trip Warm-Up (Jan 13, 2027)")
    if not post_trip_warmup:
        m_pt = re.search(r"-\s+\*\*Post-Trip Warm-Up[^:]*:\*\*\s*(.+)", progress_text)
        post_trip_warmup = strip_markdown(m_pt.group(1)) if m_pt else "Scheduled"

    les_portal_sync = ""
    m_les = re.search(r"-\s+\*\*2027 CFA LES Portal Sync:\*\*\s*(.+)", progress_text)
    if m_les:
        les_portal_sync = strip_markdown(m_les.group(1))

    # Checklist
    checklist: list[dict[str, Any]] = []
    m_chk_sec = re.search(
        r"##\s+Hardware & Practical Skills Checklist\s*(.*?)(?=\n---|\n##\s)",
        progress_text,
        re.DOTALL,
    )
    if m_chk_sec:
        for line in m_chk_sec.group(1).splitlines():
            m_item = re.match(r"^\s*-\s+\[([ xX])\]\s+\*\*(.+?)\*\*\s*(.*)$", line)
            if m_item:
                done = m_item.group(1).lower() == "x"
                label = strip_markdown(m_item.group(2))
                detail = strip_markdown(m_item.group(3))
                checklist.append({"label": label, "done": done, "detail": detail})

    # Topic Mastery Dashboard
    subjects: list[dict[str, Any]] = []
    m_dash = re.search(
        r"##\s+Topic Mastery Dashboard[^\n]*\n(.*?)(?=\n---|\n##\s)",
        progress_text,
        re.DOTALL,
    )
    if m_dash:
        for line in m_dash.group(1).splitlines():
            if not line.strip().startswith("|"):
                continue
            cells = split_md_row(line)
            if len(cells) < 8 or is_separator_row(cells):
                continue
            if not re.fullmatch(r"\d+", cells[0]):
                continue
            order = int(cells[0])
            raw_name = strip_markdown(cells[1])
            sid = normalize_subject_id(raw_name)
            weight = strip_markdown(cells[2])
            target_dates = strip_markdown(cells[3])
            micro_loops = int(re.sub(r"[^\d]", "", cells[4]) or "0")
            q_answered = int(re.sub(r"[^\d]", "", cells[5]) or "0")
            acc_text = strip_markdown(cells[6])
            cum_status = strip_markdown(cells[7])

            m_pct = re.search(r"(\d+(?:\.\d+)?)%", acc_text)
            acc_pct = float(m_pct.group(1)) if m_pct else None
            if acc_pct is not None and acc_pct.is_integer():
                acc_pct = int(acc_pct)

            m_frac = re.search(r"(\d+)\s*/\s*(\d+)", acc_text)
            correct_cnt = int(m_frac.group(1)) if m_frac else None
            total_cnt = int(m_frac.group(2)) if m_frac else None

            m_pend = re.search(r"(\d+)\s+pending\s+recap", acc_text, re.IGNORECASE)
            pending_recap = int(m_pend.group(1)) if m_pend else 0

            subjects.append(
                {
                    "order": order,
                    "id": sid,
                    "name": CANONICAL_SUBJECTS.get(sid, (order, raw_name))[1],
                    "weight": weight,
                    "targetDates": target_dates,
                    "microLoopsDone": micro_loops,
                    "qBankAnswered": q_answered,
                    "accuracyText": acc_text,
                    "accuracyPct": acc_pct,
                    "correctCount": correct_cnt,
                    "totalCount": total_cnt,
                    "pendingRecapCount": pending_recap,
                    "cumulativeTestStatus": cum_status,
                }
            )

    # Mock Exam Tracker
    mocks: list[dict[str, Any]] = []
    m_mock = re.search(
        r"##\s+Mock Exam Tracker[^\n]*\n(.*)",
        progress_text,
        re.DOTALL,
    )
    if m_mock:
        for line in m_mock.group(1).splitlines():
            if not line.strip().startswith("|"):
                continue
            cells = split_md_row(line)
            if len(cells) < 7 or is_separator_row(cells):
                continue
            if not re.fullmatch(r"\d+", cells[0]):
                continue
            mocks.append(
                {
                    "mockNumber": int(cells[0]),
                    "source": strip_markdown(cells[1]),
                    "dateTaken": strip_markdown(cells[2]),
                    "session1Pct": strip_markdown(cells[3]),
                    "session2Pct": strip_markdown(cells[4]),
                    "overallPct": strip_markdown(cells[5]),
                    "weakTopics": strip_markdown(cells[6]),
                }
            )

    return {
        "currentPosition": current_pos_raw,
        "currentSubjectId": current_subject_id,
        "currentModuleCode": current_module_code,
        "lastCompletedStep": last_completed_step,
        "spacedRepCurrent": spaced_current,
        "spacedRepTarget": spaced_target,
        "postTripWarmup": post_trip_warmup,
        "lesPortalSync": les_portal_sync,
        "checklist": checklist,
        "subjects": subjects,
        "mocks": mocks,
    }


def parse_mistakes(mistake_text: str) -> list[dict[str, Any]]:
    mistakes: list[dict[str, Any]] = []
    seen_ids: dict[str, int] = {}

    m_sec = re.search(r"##\s+Active Mistakes Ledger\s*\n(.*)", mistake_text, re.DOTALL)
    body = m_sec.group(1) if m_sec else mistake_text

    for line in body.splitlines():
        if not line.strip().startswith("|"):
            continue
        cells = split_md_row(line)
        if len(cells) < 6 or is_separator_row(cells):
            continue
        date_val = strip_markdown(cells[0])
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_val):
            continue

        topic_raw = strip_markdown(cells[1])
        source = strip_markdown(cells[2])
        mistake_type = strip_markdown(cells[3])
        root_cause = strip_markdown(cells[4])
        redo_status = strip_markdown(cells[5])

        subject_id = normalize_subject_id(topic_raw)
        m_mod = re.search(r"\bM(\d+)([A-Za-z]?)\b", topic_raw, re.IGNORECASE)
        if m_mod:
            module_code = f"m{int(m_mod.group(1))}"
            mod_token = f"M{int(m_mod.group(1))}{m_mod.group(2).upper()}"
        else:
            module_code = "m1"
            mod_token = "M1"

        m_sec_ref = re.search(r"\(([^)]+)\)", topic_raw)
        if m_sec_ref and re.search(r"\bSec\b", m_sec_ref.group(1), re.IGNORECASE):
            sub_section = m_sec_ref.group(1).strip()
        elif m_mod and m_mod.group(2):
            sub_section = mod_token
        elif m_sec_ref:
            sub_section = m_sec_ref.group(1).strip()
        else:
            sub_section = mod_token

        redo_lower = redo_status.lower()
        is_active = (
            any(k in redo_lower for k in ("pending", "active", "redo", "open"))
            and "cleared" not in redo_lower
        )
        status = "ACTIVE" if is_active else "CLEARED"

        base_slug = slugify(f"{date_val}-{subject_id}-{mod_token}-{source}")
        count = seen_ids.get(base_slug, 0) + 1
        seen_ids[base_slug] = count
        entry_id = base_slug if count == 1 else f"{base_slug}-{count}"

        mistakes.append(
            {
                "id": entry_id,
                "date": date_val,
                "topicModuleRaw": topic_raw,
                "subjectId": subject_id,
                "moduleCode": module_code,
                "subSection": sub_section,
                "source": source,
                "mistakeType": mistake_type,
                "rootCause": root_cause,
                "redoStatusRaw": redo_status,
                "status": status,
            }
        )

    return mistakes


def parse_formula_playbook(formula_text: str) -> dict[str, Any]:
    ti_setup: list[str] = []
    m_ti = re.search(
        r"##\s+TI BA II Plus Essential Setup[^\n]*\n(.*?)(?=\n---|\n##\s)",
        formula_text,
        re.DOTALL,
    )
    if m_ti:
        for line in m_ti.group(1).splitlines():
            s = line.strip()
            if re.match(r"^\d+\.\s+", s) or s.startswith("- "):
                ti_setup.append(strip_markdown(re.sub(r"^(\d+\.\s+|-\s+)", "", s)))

    entries: list[dict[str, Any]] = []
    # Split by top-level ## Subject headers
    sec_matches = list(re.finditer(r"^##\s+(.+)$", formula_text, re.MULTILINE))
    for idx, match in enumerate(sec_matches):
        header_title = strip_markdown(match.group(1))
        if "ti ba ii plus" in header_title.lower():
            continue
        start = match.end()
        end = sec_matches[idx + 1].start() if idx + 1 < len(sec_matches) else len(formula_text)
        sec_body = formula_text[start:end].strip()

        # Skip entire subject section if solely *(Pending)* or empty
        cleaned_sec = re.sub(r"[-*_`#\s]", "", sec_body).lower()
        if not sec_body or cleaned_sec == "pending" or sec_body == "*(Pending)*":
            continue

        subject_id = normalize_subject_id(header_title)

        sub_matches = list(re.finditer(r"^###\s+(.+)$", sec_body, re.MULTILINE))
        for s_idx, s_match in enumerate(sub_matches):
            sub_heading = strip_markdown(s_match.group(1))
            s_start = s_match.end()
            s_end = sub_matches[s_idx + 1].start() if s_idx + 1 < len(sub_matches) else len(sec_body)
            sub_body = sec_body[s_start:s_end].strip()

            sub_plain = re.sub(r"[-*_`\s]", "", sub_body).lower()
            if not sub_body or sub_plain == "pending":
                continue

            m_code = re.match(r"^(M\d+[A-Za-z]?)\b", sub_heading, re.IGNORECASE)
            raw_mod_token = m_code.group(1).lower() if m_code else f"item{s_idx+1}"
            m_num = re.match(r"^m(\d+)", raw_mod_token)
            module_code = f"m{int(m_num.group(1))}" if m_num else raw_mod_token
            module_key = f"{subject_id}-{raw_mod_token}"

            bullets: list[str] = []
            for b_line in sub_body.splitlines():
                stripped = b_line.strip()
                if stripped.startswith("- "):
                    bullets.append(stripped[2:].strip())
                elif re.match(r"^\d+\.\s+", stripped):
                    bullets.append(re.sub(r"^\d+\.\s+", "", stripped).strip())

            latex_expressions: list[str] = []
            for dm in re.finditer(r"\$\$(.+?)\$\$", sub_body, re.DOTALL):
                expr = dm.group(1).strip()
                if expr and expr not in latex_expressions:
                    latex_expressions.append(expr)
            if not latex_expressions:
                # Fallback: capture inline $...$ formulas that represent full equations (contain '=')
                body_no_display = re.sub(r"\$\$.+?\$\$", "", sub_body, flags=re.DOTALL)
                for im in re.finditer(r"\$([^$\n]+?)\$", body_no_display):
                    expr = im.group(1).strip()
                    if "=" in expr and len(expr) >= 8 and expr not in latex_expressions:
                        latex_expressions.append(expr)

            entries.append(
                {
                    "moduleKey": module_key,
                    "subjectId": subject_id,
                    "moduleCode": module_code,
                    "heading": sub_heading,
                    "bullets": bullets,
                    "latexExpressions": latex_expressions,
                }
            )

    return {"tiSetup": ti_setup, "entries": entries}


def parse_syllabus_map(
    syllabus_text: str,
    progress_data: dict[str, Any],
    playbook_entries: list[dict[str, Any]],
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    # Split top-level `## ` sections and EXPLICITLY SKIP Section 3 (Local Study Material Cross-Reference)
    sec_matches = list(re.finditer(r"^##\s+(.+)$", syllabus_text, re.MULTILINE))
    sections: dict[str, str] = {}
    for idx, match in enumerate(sec_matches):
        heading = strip_markdown(match.group(1))
        if heading.startswith("3.") or "local study material" in heading.lower():
            # Strictly skip Section 3 so local PDF filenames are never parsed
            continue
        start = match.end()
        end = sec_matches[idx + 1].start() if idx + 1 < len(sec_matches) else len(syllabus_text)
        sections[heading] = syllabus_text[start:end]

    # Meta extraction from header
    exam_date = "2027-05-15"
    m_pace = re.search(r"\*\*Target Pace:\*\*\s*([^|\n]+)", syllabus_text)
    weekly_pace = strip_markdown(m_pace.group(1)) if m_pace else "14–16 hrs/week"

    meta = {
        "syncedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "examDate": exam_date,
        "term": "CFA-27-05-LI",
        "weeklyPace": weekly_pace,
        "blackoutPeriod": {
            "start": "2027-01-01",
            "end": "2027-01-12",
            "label": "Trip Break (12 days off)",
        },
    }

    # Section 1: Roadmap phase & weights per subject
    roadmap_by_subject: dict[str, tuple[str, str]] = {}
    sec1_body = next((v for k, v in sections.items() if k.startswith("1.")), "")
    for line in sec1_body.splitlines():
        if not line.strip().startswith("|"):
            continue
        cells = split_md_row(line)
        if len(cells) < 4 or is_separator_row(cells):
            continue
        phase = strip_markdown(cells[0])
        if phase.lower().startswith("phase") or phase.upper() in ("BLACKOUT",):
            continue
        subj_cell = strip_markdown(cells[2])
        # A single row can mention multiple subjects separated by "+"
        parts = re.split(r"\s*\+\s*", subj_cell)
        for part in parts:
            if "warm-up" in part.lower() or "psm" in part.lower() or "remediation" in part.lower():
                continue
            sid = normalize_subject_id(part)
            m_wt = re.search(r"\(([^)]*%[^)]*)\)", part)
            weight = m_wt.group(1).replace("↑", "").replace("↓", "").strip() if m_wt else ""
            if sid in CANONICAL_SUBJECTS:
                prev_phase, prev_wt = roadmap_by_subject.get(sid, ("", ""))
                combined_phase = f"{prev_phase}; {phase}".strip("; ") if prev_phase and prev_phase != phase else phase
                roadmap_by_subject[sid] = (combined_phase, weight or prev_wt)

    # Progress lookup for weights and completion
    prog_by_sid = {s["id"]: s for s in progress_data.get("subjects", [])}

    # Section 2: Quant FinTree Video Chapter & Timestamp mapping
    quant_fintree: dict[str, tuple[str, str]] = {}
    sec2_body = next((v for k, v in sections.items() if k.startswith("2.")), "")
    m_qt = re.search(r"###\s+Quantitative Methods[^\n]*\n(.*)", sec2_body, re.DOTALL)
    if m_qt:
        for line in m_qt.group(1).splitlines():
            if not line.strip().startswith("|"):
                continue
            cells = split_md_row(line)
            if len(cells) < 3 or is_separator_row(cells):
                continue
            mod_cell = strip_markdown(cells[0])
            m_mod = re.search(r"Module\s+(\d+)", mod_cell, re.IGNORECASE)
            if not m_mod:
                continue
            code = f"m{int(m_mod.group(1))}"
            ts = strip_markdown(cells[1])
            notes = strip_markdown(cells[2])
            quant_fintree[code] = (ts, notes)

    # Section 4: Exact 2027 Topics & Learning Modules
    sec4_body = next((v for k, v in sections.items() if k.startswith("4.")), "")

    # Optional LOS list for Next Up
    los_map: dict[str, list[str]] = {}
    m_los = re.search(r"###\s+Next Up\s+—\s+([^\n]+)\n(.*)", sec4_body, re.DOTALL)
    if m_los:
        next_up_title = strip_markdown(m_los.group(1))
        nu_sid = normalize_subject_id(next_up_title)
        m_nu_mod = re.search(r"Module\s+(\d+)", next_up_title, re.IGNORECASE)
        if m_nu_mod:
            nu_code = f"m{int(m_nu_mod.group(1))}"
            los_items: list[str] = []
            for l_line in m_los.group(2).splitlines():
                m_l = re.match(r"^\s*\d+\.\s+(.+)$", l_line)
                if m_l:
                    los_items.append(strip_markdown(m_l.group(1)))
            if los_items:
                los_map[f"{nu_sid}-{nu_code}"] = los_items

    # Playbook module keys with non-pending entries
    playbook_keys = {(e["subjectId"], e["moduleCode"]) for e in playbook_entries}

    current_sid = progress_data.get("currentSubjectId", "quant")
    current_code = progress_data.get("currentModuleCode", "m8")
    current_order = CANONICAL_SUBJECTS.get(current_sid, (1, ""))[0]
    m_cur_num = re.match(r"^m(\d+)$", current_code)
    current_mod_num = int(m_cur_num.group(1)) if m_cur_num else 1

    # Extract subject blocks inside `### Exact 2027 Topics & Learning Modules`
    topics_block = sec4_body
    m_exact = re.search(
        r"###\s+Exact 2027 Topics & Learning Modules\s*\n(.*?)(?=\n###\s|\Z)",
        sec4_body,
        re.DOTALL,
    )
    if m_exact:
        topics_block = m_exact.group(1)

    subject_headers = list(
        re.finditer(r"^(\d+)\.\s+\*\*(.+?)\*\*\s*(?:\(`([^`]+)`\))?.*$", topics_block, re.MULTILINE)
    )

    curriculum: list[dict[str, Any]] = []
    for idx, s_match in enumerate(subject_headers):
        order = int(s_match.group(1))
        raw_name = strip_markdown(s_match.group(2))
        course_path = s_match.group(3) or ""
        sid = normalize_subject_id(raw_name)
        canonical_name = CANONICAL_SUBJECTS.get(sid, (order, raw_name))[1]

        b_start = s_match.end()
        b_end = subject_headers[idx + 1].start() if idx + 1 < len(subject_headers) else len(topics_block)
        block_text = topics_block[b_start:b_end]

        raw_modules: list[tuple[str, str, str]] = []
        # Match either multi-line "- **M1:** Title" or pipe-separated "- M1: Title | M2: Title"
        for line in block_text.splitlines():
            stripped = line.strip()
            if not stripped.startswith("-"):
                continue
            content = stripped.lstrip("-").strip()
            parts = [p.strip() for p in content.split("|") if p.strip()]
            for part in parts:
                part_clean = strip_markdown(part)
                m_item = re.match(r"^(M(\d+)):\s*(.+)$", part_clean, re.IGNORECASE)
                if m_item:
                    display_code = m_item.group(1).upper()
                    mod_num = int(m_item.group(2))
                    code = f"m{mod_num}"
                    title = m_item.group(3).strip()
                    raw_modules.append((code, display_code, title))

        prog_subj = prog_by_sid.get(sid, {})
        cum_status = (prog_subj.get("cumulativeTestStatus") or "").lower()
        subj_complete = any(w in cum_status for w in ("complete", "done", "passed"))

        modules: list[dict[str, Any]] = []
        for code, display_code, title in raw_modules:
            mod_num = int(code[1:])
            is_appendix = (
                "appendices" in title.lower()
                or "appendix" in title.lower()
                or (sid == "quant" and code == "m12")
            )
            kind = "appendix" if is_appendix else "core"

            # Exact status precedence: in_progress > completed > upcoming
            if sid == current_sid and code == current_code:
                status = "in_progress"
            elif (
                (kind == "core" and (subj_complete or order < current_order))
                or (kind == "core" and sid == current_sid and mod_num < current_mod_num)
                or ((sid, code) in playbook_keys)
            ):
                status = "completed"
            else:
                status = "upcoming"

            mod_obj: dict[str, Any] = {
                "id": f"{sid}-{code}",
                "subjectId": sid,
                "code": code,
                "displayCode": display_code,
                "title": title,
                "kind": kind,
                "status": status,
            }
            if sid == "quant" and code in quant_fintree:
                ts, notes = quant_fintree[code]
                if ts and ts != "—":
                    mod_obj["finTreeTimestamp"] = ts
                if notes:
                    mod_obj["alignmentNotes"] = notes
            if f"{sid}-{code}" in los_map:
                mod_obj["losList"] = los_map[f"{sid}-{code}"]

            modules.append(mod_obj)

        rm_phase, rm_weight = roadmap_by_subject.get(sid, ("", ""))
        weight = prog_subj.get("weight") or rm_weight or ""

        curriculum.append(
            {
                "order": order,
                "id": sid,
                "name": canonical_name,
                "coursePath": course_path,
                "weight": weight,
                "roadmapPhase": rm_phase,
                "modules": modules,
            }
        )

    return meta, curriculum


def sync_study_hq(study_hq_dir: Path, out_path: Path) -> dict[str, Any]:
    required_files = [
        "progress.md",
        "mistake_log.md",
        "syllabus_2027_map.md",
        "formula_and_calc.md",
    ]
    for fname in required_files:
        fpath = study_hq_dir / fname
        if not fpath.is_file():
            raise FileNotFoundError(f"Missing required STUDY_HQ file: {fpath}")

    progress_text = (study_hq_dir / "progress.md").read_text(encoding="utf-8")
    mistake_text = (study_hq_dir / "mistake_log.md").read_text(encoding="utf-8")
    syllabus_text = (study_hq_dir / "syllabus_2027_map.md").read_text(encoding="utf-8")
    formula_text = (study_hq_dir / "formula_and_calc.md").read_text(encoding="utf-8")

    progress_data = parse_progress(progress_text)
    mistakes = parse_mistakes(mistake_text)
    formula_playbook = parse_formula_playbook(formula_text)
    meta, curriculum = parse_syllabus_map(
        syllabus_text,
        progress_data,
        formula_playbook["entries"],
    )

    payload: dict[str, Any] = {
        "meta": meta,
        "progress": progress_data,
        "mistakes": mistakes,
        "curriculum": curriculum,
        "formulaPlaybook": formula_playbook,
    }

    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(
        json.dumps(payload, indent=2, ensure_ascii=False) + "\n",
        encoding="utf-8",
    )
    return payload


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync STUDY_HQ markdown files into studyHq.generated.json")
    parser.add_argument(
        "--study-hq",
        type=Path,
        default=resolve_default_study_hq(),
        help="Path to STUDY_HQ directory (auto-falls back to ./study_hq in cloud environments)",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=DEFAULT_OUT,
        help="Output path for studyHq.generated.json",
    )
    args = parser.parse_args()

    payload = sync_study_hq(args.study_hq, args.out)
    mistakes = payload["mistakes"]
    active_count = sum(1 for m in mistakes if m["status"] == "ACTIVE")
    cleared_count = sum(1 for m in mistakes if m["status"] == "CLEARED")
    total_modules = sum(len(c["modules"]) for c in payload["curriculum"])
    in_prog = [
        m["id"]
        for c in payload["curriculum"]
        for m in c["modules"]
        if m["status"] == "in_progress"
    ]
    completed = [
        m["id"]
        for c in payload["curriculum"]
        for m in c["modules"]
        if m["status"] == "completed"
    ]

    print(f"Synced STUDY_HQ -> {args.out}")
    print(f"  Current Position : {payload['progress']['currentPosition']}")
    print(f"  Curriculum       : {len(payload['curriculum'])} subjects, {total_modules} modules")
    print(f"  In Progress      : {in_prog}")
    print(f"  Completed        : {completed}")
    print(f"  Mistakes         : {len(mistakes)} total ({active_count} ACTIVE, {cleared_count} CLEARED)")
    print(f"  Formula Entries  : {len(payload['formulaPlaybook']['entries'])}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
