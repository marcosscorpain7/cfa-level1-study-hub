#!/usr/bin/env python3
"""
End-to-End Browser Verification Suite (Playwright Headless Chromium).

Supports:
  - Default local run: `npm run build` + `npm run preview -- --port 4173`
    against http://127.0.0.1:4173/cfa-level1-study-hub/
  - Live deployment verification: `--url https://marcosscorpain7.github.io/cfa-level1-study-hub/`

Checks:
  1. Zero console errors, zero uncaught pageerrors, zero HTTP >= 400 responses.
  2. M1-M8 modules: zero .katex-error, zero raw $$ leaks, all 5 module-level sections,
     and all 9 concept-level sub-elements on every concept.
  3. Dark/Light mode toggle persistence across page.reload().
  4. Flashcard hint, reveal, Confident mark, and localStorage persistence across reload.
  5. Global Search modal open, query, result click, and navigation.
  6. Decision Wizard domain filter, cue selection, KaTeX formula, and Open Module Concept deep link.
  7. Mistake Ledger tabs (All=11, Active=1, Cleared=10) & M7 1 ACTIVE badge.
  8. All 5 Interactive SVG Widgets dynamically update both readouts and SVG DOM geometry.
  9. Mobile 375x812 viewport overflow check (scrollWidth <= innerWidth) across Dashboard,
     Module M1 & M7, Decision Wizard, Mistake Ledger, and Widgets Lab.
 10. Print-to-PDF CSS check (emulate_media(media="print") -> #answer-key visible, .no-print hidden).
"""

from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

from playwright.sync_api import Locator, Page, sync_playwright

REPO_ROOT = Path(__file__).resolve().parent.parent
DEFAULT_LOCAL_URL = "http://127.0.0.1:4173/cfa-level1-study-hub/"


def wait_for_http_ok(url: str, timeout_sec: float = 25.0) -> None:
    deadline = time.time() + timeout_sec
    last_err: Exception | None = None
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=2.0) as resp:
                if 200 <= resp.status < 400:
                    return
        except Exception as exc:  # noqa: BLE001
            last_err = exc
        time.sleep(0.35)
    raise RuntimeError(f"Preview server did not respond at {url}: {last_err}")


def kill_process_tree(proc: subprocess.Popen[str]) -> None:
    if proc.poll() is not None:
        return
    if sys.platform == "win32":
        subprocess.run(
            ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
            capture_output=True,
            check=False,
        )
    else:
        proc.terminate()
        try:
            proc.wait(timeout=5)
        except subprocess.TimeoutExpired:
            proc.kill()


def set_range_input(locator: Locator, value: str) -> None:
    locator.evaluate(
        """(el, val) => {
            const setter = Object.getOwnPropertyDescriptor(
                window.HTMLInputElement.prototype,
                'value'
            ).set;
            setter.call(el, val);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }""",
        value,
    )


def goto_hash(page: Page, base_url: str, hash_route: str) -> None:
    clean_base = base_url.rstrip("/") + "/"
    target = f"{clean_base}{hash_route}"
    page.goto(target, wait_until="networkidle")
    page.wait_for_timeout(150)


def check_modules_m1_to_m8(page: Page, base_url: str) -> int:
    expected_module_sections = [
        "big-picture",
        "comparison-table",
        "decision-flowchart",
        "rapid-revision",
        "flashcards",
        "answer-key",
    ]
    expected_concept_subs = [
        "abbreviations",
        "why-needed",
        "desk-scenario",
        "formulas",
        "worked-examples",
        "implication",
        "closest-cousin",
        "ti-keystrokes",
        "exam-traps",
    ]

    total_concepts = 0
    for i in range(1, 9):
        goto_hash(page, base_url, f"#/module/quant-m{i}")
        page.locator('[data-section="big-picture"]').wait_for(state="visible", timeout=10000)

        # KaTeX errors & raw $$ leaks
        katex_errors = page.locator(".katex-error").count()
        assert katex_errors == 0, f"quant-m{i}: found {katex_errors} .katex-error elements"

        body_text = page.locator("body").inner_text()
        assert "$$" not in body_text, f"quant-m{i}: found unrendered $$ in visible text"

        # All 5 module-level sections + answer key
        for sec in expected_module_sections:
            loc = page.locator(f'[data-section="{sec}"]')
            assert loc.count() == 1, f"quant-m{i}: missing [data-section='{sec}']"
            assert loc.is_visible(), f"quant-m{i}: [data-section='{sec}'] not visible"

        # All 9 sub-elements inside every concept
        concepts = page.locator("[data-concept-id]")
        c_count = concepts.count()
        assert c_count >= 1, f"quant-m{i}: expected >= 1 concepts, found {c_count}"
        total_concepts += c_count

        for idx in range(c_count):
            c_el = concepts.nth(idx)
            cid = c_el.get_attribute("data-concept-id")
            for sub in expected_concept_subs:
                sub_loc = c_el.locator(f'[data-sub="{sub}"]')
                assert sub_loc.count() >= 1, (
                    f"quant-m{i} concept '{cid}': missing [data-sub='{sub}']"
                )

    return total_concepts


def check_theme_toggle(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/")
    btn = page.get_by_test_id("theme-toggle-btn")
    initial_dark = page.evaluate("document.documentElement.classList.contains('dark')")
    btn.click()
    toggled_dark = page.evaluate("document.documentElement.classList.contains('dark')")
    assert toggled_dark != initial_dark, "Theme toggle did not flip html.dark class"

    page.reload(wait_until="networkidle")
    persisted_dark = page.evaluate("document.documentElement.classList.contains('dark')")
    assert persisted_dark == toggled_dark, "Theme toggle state did not persist across reload"

    # Toggle back to original state
    page.get_by_test_id("theme-toggle-btn").click()


def check_flashcards(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/module/quant-m1")
    card = page.locator('[data-question-id="m1-rq-1"]')
    card.wait_for(state="visible")

    card.get_by_role("button", name="Show Hint").click()
    assert "Hint:" in card.inner_text(), "Flashcard hint did not expand"

    card.get_by_role("button", name="Reveal Answer & Explanation").click()
    assert "Answer:" in card.inner_text(), "Flashcard answer did not reveal"

    card.get_by_role("button", name="Confident").click()
    status_badge = page.get_by_test_id("flashcard-status-m1-rq-1")
    assert status_badge.inner_text().strip() == "Confident"

    page.reload(wait_until="networkidle")
    persisted_badge = page.get_by_test_id("flashcard-status-m1-rq-1")
    assert persisted_badge.inner_text().strip() == "Confident", (
        "Flashcard 'Confident' status did not persist across reload"
    )
    stored = page.evaluate("localStorage.getItem('cfa_hub_flashcards_v1')")
    assert stored and "confident" in stored, "cfa_hub_flashcards_v1 missing confident status"


def check_global_search(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/")
    page.get_by_test_id("open-search-btn").click()
    modal = page.get_by_test_id("global-search-modal")
    modal.wait_for(state="visible")

    search_input = modal.get_by_label("Search study hub")
    search_input.fill("Bayes")
    page.wait_for_timeout(100)

    results = modal.locator("ul li button")
    assert results.count() >= 1, "Global search returned 0 results for 'Bayes'"
    results.first.click()

    modal.wait_for(state="hidden")
    assert "#/module/quant-m6" in page.url, f"Expected navigation to quant-m6, got {page.url}"


def check_decision_wizard(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/wizard")
    page.locator("button", has_text="Probability & Bayes (").first.click()
    cue_filter = page.get_by_label("Filter decision cues")
    cue_filter.fill("Bayes")
    page.wait_for_timeout(100)

    cue_btn = page.locator("button", has_text="Update prior probability").first
    cue_btn.click()

    assert page.locator(".katex").count() >= 1, "Decision Wizard did not render KaTeX formula"
    page.get_by_role("button", name="Open Module Concept").click()
    assert "#/module/quant-m6#m6-total-prob-bayes" in page.url, (
        f"Expected deep link to #/module/quant-m6#m6-total-prob-bayes, got {page.url}"
    )


def check_mistake_ledger_and_badges(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/mistakes")
    all_tab = page.locator('[data-filter="all"]')
    active_tab = page.locator('[data-filter="active"]')
    cleared_tab = page.locator('[data-filter="cleared"]')

    assert "(11)" in all_tab.inner_text(), f"Expected All (11), got {all_tab.inner_text()}"
    assert "(1)" in active_tab.inner_text(), f"Expected Active (1), got {active_tab.inner_text()}"
    assert "(10)" in cleared_tab.inner_text(), f"Expected Cleared (10), got {cleared_tab.inner_text()}"

    assert page.locator("[data-mistake-id]").count() == 11
    active_tab.click()
    assert page.locator("[data-mistake-id]").count() == 1
    cleared_tab.click()
    assert page.locator("[data-mistake-id]").count() == 10
    all_tab.click()
    assert page.locator("[data-mistake-id]").count() == 11

    # Verify M7 displays 1 ACTIVE badge
    goto_hash(page, base_url, "#/module/quant-m7")
    assert page.locator("main header", has_text="1 ACTIVE").count() >= 1, (
        "M7 header missing '1 ACTIVE' badge"
    )
    assert page.locator('[data-mistake-badge="ACTIVE"]').count() == 1


def check_all_5_widgets(page: Page, base_url: str) -> None:
    goto_hash(page, base_url, "#/widgets")
    page.get_by_test_id("all-widgets-lab").wait_for(state="visible")

    # 1. TVM Compounding Widget
    tvm = page.get_by_test_id("widget-tvm")
    tvm_ear_before = tvm.get_by_test_id("tvm-ear-readout").inner_text()
    tvm_fv_before = tvm.get_by_test_id("tvm-fv-readout").inner_text()
    tvm_path_before = tvm.locator("svg path").first.get_attribute("d")

    tvm.get_by_test_id("tvm-freq-m=∞").click()
    set_range_input(tvm.get_by_test_id("tvm-rate-slider"), "14")
    page.wait_for_timeout(50)

    tvm_ear_after = tvm.get_by_test_id("tvm-ear-readout").inner_text()
    tvm_fv_after = tvm.get_by_test_id("tvm-fv-readout").inner_text()
    tvm_path_after = tvm.locator("svg path").first.get_attribute("d")
    assert tvm_ear_after != tvm_ear_before and tvm_fv_after != tvm_fv_before
    assert tvm_path_after != tvm_path_before, "TVM SVG path did not update"

    # 2. Skewness & Kurtosis Widget
    skew = page.get_by_test_id("widget-skew-kurtosis")
    skew_val_before = skew.get_by_test_id("skew-value-readout").inner_text()
    skew_path_before = skew.locator('svg path[stroke="#0284c7"]').get_attribute("d")

    skew.get_by_test_id("skew-preset-positive").click()
    page.wait_for_timeout(50)

    skew_val_after = skew.get_by_test_id("skew-value-readout").inner_text()
    skew_path_after = skew.locator('svg path[stroke="#0284c7"]').get_attribute("d")
    assert skew_val_after != skew_val_before
    assert skew_path_after != skew_path_before, "Skewness SVG curve path did not update"
    assert "Mode < Median < Mean" in skew.get_by_test_id("skew-ordering-badge").inner_text()

    # 3. Probability Tree & Bayes Widget
    bayes = page.get_by_test_id("widget-prob-tree")
    bayes_post_before = bayes.get_by_test_id("bayes-posterior-readout").inner_text()
    bayes_stroke_before = bayes.locator("svg line").first.get_attribute("stroke-width")

    set_range_input(bayes.get_by_test_id("bayes-pa-slider"), "0.75")
    page.wait_for_timeout(50)

    bayes_post_after = bayes.get_by_test_id("bayes-posterior-readout").inner_text()
    bayes_stroke_after = bayes.locator("svg line").first.get_attribute("stroke-width")
    assert bayes_post_after != bayes_post_before
    assert bayes_stroke_after != bayes_stroke_before, "Bayes tree SVG line stroke-width did not update"

    # 4. Normal Z-Curve Widget
    zcurve = page.get_by_test_id("widget-normal-z")
    z_prob_before = zcurve.get_by_test_id("zcurve-prob-readout").inner_text()
    z_shade_before = zcurve.locator("svg path").first.get_attribute("d")

    zcurve.get_by_test_id("zcurve-mode-roys").click()
    set_range_input(zcurve.get_by_test_id("roys-expected-slider"), "16")
    page.wait_for_timeout(50)

    z_prob_after = zcurve.get_by_test_id("zcurve-prob-readout").inner_text()
    z_shade_after = zcurve.locator("svg path").first.get_attribute("d")
    assert z_prob_after != z_prob_before
    assert z_shade_after != z_shade_before, "Normal Z-curve SVG shaded area did not update"

    # 5. 2-Asset Efficient Frontier Widget
    ef = page.get_by_test_id("widget-efficient-frontier")
    ef_sigma_before = ef.get_by_test_id("frontier-sigma-readout").inner_text()
    ef_dot_before = ef.locator('svg circle.fill-sky-500[r="6.5"]').get_attribute("cx")
    ef_curve_before = ef.locator('svg path[stroke="#0284c7"]').get_attribute("d")

    set_range_input(ef.get_by_test_id("frontier-rho-slider"), "-0.8")
    ef.get_by_test_id("frontier-snap-gmvp").click()
    page.wait_for_timeout(50)

    ef_sigma_after = ef.get_by_test_id("frontier-sigma-readout").inner_text()
    ef_dot_after = ef.locator('svg circle.fill-sky-500[r="6.5"]').get_attribute("cx")
    ef_curve_after = ef.locator('svg path[stroke="#0284c7"]').get_attribute("d")
    assert ef_sigma_after != ef_sigma_before
    assert ef_dot_after != ef_dot_before, "Efficient Frontier portfolio dot cx did not update"
    assert ef_curve_after != ef_curve_before, "Efficient Frontier SVG curve path did not update"


def check_mobile_overflow(page: Page, base_url: str) -> None:
    page.set_viewport_size({"width": 375, "height": 812})
    routes = [
        "#/",
        "#/module/quant-m1",
        "#/module/quant-m7",
        "#/wizard",
        "#/mistakes",
        "#/widgets",
    ]
    for route in routes:
        goto_hash(page, base_url, route)
        dims = page.evaluate(
            "({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth })"
        )
        assert dims["scrollWidth"] <= dims["innerWidth"], (
            f"Mobile 375px horizontal overflow on {route}: "
            f"scrollWidth={dims['scrollWidth']} > innerWidth={dims['innerWidth']}"
        )
    page.set_viewport_size({"width": 1280, "height": 800})


def check_print_css(page: Page, base_url: str) -> None:
    page.set_viewport_size({"width": 1280, "height": 800})
    goto_hash(page, base_url, "#/module/quant-m1")
    page.emulate_media(media="print")
    page.wait_for_timeout(100)

    answer_key_display = page.evaluate(
        "getComputedStyle(document.getElementById('answer-key')).display"
    )
    header_display = page.evaluate(
        "getComputedStyle(document.querySelector('header.no-print')).display"
    )
    sidebar_display = page.evaluate(
        "getComputedStyle(document.querySelector('aside.no-print')).display"
    )

    assert answer_key_display != "none", f"#answer-key hidden in print CSS: {answer_key_display}"
    assert header_display == "none", f"header.no-print visible in print CSS: {header_display}"
    assert sidebar_display == "none", f"aside.no-print visible in print CSS: {sidebar_display}"
    page.emulate_media(media="screen")


def run_suite(target_url: str) -> None:
    console_errors: list[str] = []
    page_errors: list[str] = []
    failed_requests: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1280, "height": 800})
        page = context.new_page()

        page.on(
            "console",
            lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
        )
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "response",
            lambda resp: failed_requests.append(f"{resp.status} {resp.url}")
            if resp.status >= 400
            else None,
        )

        try:
            total_concepts = check_modules_m1_to_m8(page, target_url)
            check_theme_toggle(page, target_url)
            check_flashcards(page, target_url)
            check_global_search(page, target_url)
            check_decision_wizard(page, target_url)
            check_mistake_ledger_and_badges(page, target_url)
            check_all_5_widgets(page, target_url)
            check_mobile_overflow(page, target_url)
            check_print_css(page, target_url)
        finally:
            context.close()
            browser.close()

    assert not console_errors, f"Console errors detected: {console_errors}"
    assert not page_errors, f"Uncaught page errors detected: {page_errors}"
    assert not failed_requests, f"Failed HTTP requests (>=400): {failed_requests}"

    print(
        f"BROWSER E2E VERIFICATION PASSED ({target_url}): "
        f"8/8 modules ({total_concepts} concepts x 9 sub-elements, 0 KaTeX/$$ errors), "
        f"theme persistence, flashcard persistence, search modal, decision wizard, "
        f"mistake ledger (11/1/10) + M7 ACTIVE badge, 5/5 SVG widgets, "
        f"375px mobile overflow (6 routes), and print CSS verified with 0 errors."
    )


def main() -> int:
    parser = argparse.ArgumentParser(description="Playwright E2E Verification for CFA Study Hub")
    parser.add_argument(
        "--url",
        type=str,
        default="",
        help="Optional live HTTPS URL to test instead of building & previewing locally",
    )
    args = parser.parse_args()

    if args.url:
        run_suite(args.url)
        return 0

    npm_exe = shutil.which("npm") or shutil.which("npm.cmd")
    if not npm_exe:
        raise RuntimeError("npm executable not found on PATH.")

    print("Building production bundle (`npm run build`)...")
    build_proc = subprocess.run(
        [npm_exe, "run", "build"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if build_proc.returncode != 0:
        raise RuntimeError(f"npm run build failed:\n{build_proc.stderr}\n{build_proc.stdout}")

    print("Starting `npm run preview -- --port 4173 --host 127.0.0.1`...")
    preview_proc = subprocess.Popen(
        [npm_exe, "run", "preview", "--", "--port", "4173", "--host", "127.0.0.1"],
        cwd=REPO_ROOT,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True,
        encoding="utf-8",
    )
    try:
        wait_for_http_ok(DEFAULT_LOCAL_URL, timeout_sec=25.0)
        run_suite(DEFAULT_LOCAL_URL)
    finally:
        kill_process_tree(preview_proc)

    return 0


if __name__ == "__main__":
    sys.exit(main())
