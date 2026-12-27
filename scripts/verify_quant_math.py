#!/usr/bin/env python3
"""
100% Mathematical Verification Suite for Quant M1-M8 & All 5 Interactive Widgets.

Uses Python stdlib + numpy only (NO scipy, NO pytest).
Extracts the exact TypeScript module objects (m1..m8) and widget math helpers
(src/utils/math.ts) via `node` + `typescript` (`ts.transpileModule` + `vm`).
"""

from __future__ import annotations

import json
import math
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Any, Callable

import numpy as np

REPO_ROOT = Path(__file__).resolve().parent.parent


# ---------------------------------------------------------------------------
# TypeScript Extraction via Node + ts.transpileModule + vm
# ---------------------------------------------------------------------------

NODE_LOADER_SCRIPT = r"""
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const ts = require(path.join(process.cwd(), 'node_modules', 'typescript'));

function loadTsModule(relPath) {
  const absPath = path.join(process.cwd(), relPath);
  const src = fs.readFileSync(absPath, 'utf8');
  const transpiled = ts.transpileModule(src, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
    fileName: absPath,
  });
  const mod = { exports: {} };
  const sandbox = {
    module: mod,
    exports: mod.exports,
    require: require,
    console: console,
    Math: Math,
    Number: Number,
    Infinity: Infinity,
    Array: Array,
    Object: Object,
  };
  vm.runInNewContext(transpiled.outputText, sandbox, { filename: absPath });
  return mod.exports;
}

const modules = [];
for (let i = 1; i <= 11; i++) {
  const exp = loadTsModule(`src/data/modules/quant/m${i}.ts`);
  modules.push(exp[`m${i}`]);
}

const mathUtils = loadTsModule('src/utils/math.ts');

const widgetChecks = {
  tvmDiscrete: mathUtils.computeTvm({
    principal: 10000,
    annualRatePct: 8,
    years: 5,
    compoundingFreq: 4,
    pmt: 0,
    paymentsPerYear: 1,
  }),
  tvmContinuous: mathUtils.computeTvm({
    principal: 10000,
    annualRatePct: 8,
    years: 10,
    compoundingFreq: Infinity,
    pmt: 0,
    paymentsPerYear: 1,
  }),
  tvmMonthlyAnnuity: mathUtils.computeTvm({
    principal: 5000,
    annualRatePct: 7,
    years: 10,
    compoundingFreq: 12,
    pmt: 500,
    paymentsPerYear: 12,
  }),
  tvmZeroGuard: mathUtils.computeTvm({
    principal: 10000,
    annualRatePct: 0,
    years: 5,
    compoundingFreq: 12,
    pmt: 1000,
    paymentsPerYear: 1,
  }),
  skewNeg: mathUtils.computeSkewKurtosisCurve(-1.1, 1.2),
  skewZero: mathUtils.computeSkewKurtosisCurve(0, 0),
  skewPos: mathUtils.computeSkewKurtosisCurve(1.1, 0.8),
  skewExtremeMin: mathUtils.computeSkewKurtosisCurve(-1.5, -0.8),
  skewExtremeMax: mathUtils.computeSkewKurtosisCurve(1.5, 2.5),
  bayesDefault: mathUtils.computeBayesTree(0.4, 0.8, 0.25),
  bayesCredit: mathUtils.computeBayesTree(0.05, 0.85, 0.12),
  bayesM6: mathUtils.computeBayesTree(0.25, 0.8, 0.2),
  normalLandmarks: {
    cdf0: mathUtils.normalCdf(0),
    cdf16449: mathUtils.normalCdf(1.6448536269514722),
    cdfNeg16449: mathUtils.normalCdf(-1.6448536269514722),
    cdf196: mathUtils.normalCdf(1.959963984540054),
    cdfNeg196: mathUtils.normalCdf(-1.959963984540054),
    cdf25758: mathUtils.normalCdf(2.5758293035489004),
    cdfNeg25758: mathUtils.normalCdf(-2.5758293035489004),
    cdf165: mathUtils.normalCdf(1.65),
    cdf196Rounded: mathUtils.normalCdf(1.96),
    cdf258: mathUtils.normalCdf(2.58),
    pdf0: mathUtils.normalPdf(0),
  },
  roysNormal: mathUtils.roysSafetyFirst(11, 3, 10),
  roysZeroSd: mathUtils.roysSafetyFirst(8, 3, 0),
  frontierStandard: mathUtils.computeGmvpAndOptimalSharpe({
    expectedReturnA: 14,
    stdDevA: 20,
    expectedReturnB: 6,
    stdDevB: 8,
    correlation: 0.2,
    riskFreeRate: 3,
  }),
  frontierNegOne: mathUtils.computeGmvpAndOptimalSharpe({
    expectedReturnA: 14,
    stdDevA: 20,
    expectedReturnB: 6,
    stdDevB: 10,
    correlation: -1.0,
    riskFreeRate: 3,
  }),
  frontierZeroDenomGuard: mathUtils.computeGmvpAndOptimalSharpe({
    expectedReturnA: 10,
    stdDevA: 15,
    expectedReturnB: 10,
    stdDevB: 15,
    correlation: 1.0,
    riskFreeRate: 3,
  }),
  frontierNoPosSharpe: mathUtils.computeGmvpAndOptimalSharpe({
    expectedReturnA: 4,
    stdDevA: 15,
    expectedReturnB: 3,
    stdDevB: 8,
    correlation: 0.2,
    riskFreeRate: 5,
  }),
};

process.stdout.write(JSON.stringify({ modules, widgetChecks }));
"""


def extract_ts_data() -> dict[str, Any]:
    node_exe = shutil.which("node")
    if not node_exe:
        raise RuntimeError("Node.js executable not found on PATH.")
    proc = subprocess.run(
        [node_exe, "-e", NODE_LOADER_SCRIPT],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=False,
    )
    if proc.returncode != 0:
        raise RuntimeError(
            f"Node TS extraction failed (code {proc.returncode}):\n{proc.stderr}"
        )
    return json.loads(proc.stdout)


# ---------------------------------------------------------------------------
# Helper Formulas in Python (stdlib + numpy only)
# ---------------------------------------------------------------------------

def solve_quadratic_pos_growth(a: float, b: float, c: float) -> float:
    """Solve a*(1+r)^2 + b*(1+r) + c = 0 for positive (1+r), return r in %."""
    disc = b * b - 4.0 * a * c
    if disc < 0:
        raise ValueError("Negative discriminant in IRR quadratic")
    root = (-b + math.sqrt(disc)) / (2.0 * a)
    return (root - 1.0) * 100.0


def solve_bond_ytm_bisection(
    n_periods: int, price: float, pmt: float, fv: float, periods_per_year: int = 2
) -> float:
    """Solve annualized bond-equivalent YTM (%) via bisection."""
    def pv_at(r: float) -> float:
        return sum(pmt / ((1.0 + r) ** t) for t in range(1, n_periods + 1)) + fv / (
            (1.0 + r) ** n_periods
        )

    lo, hi = 1e-6, 0.5
    for _ in range(100):
        mid = 0.5 * (lo + hi)
        if pv_at(mid) > price:
            lo = mid
        else:
            hi = mid
    return 0.5 * (lo + hi) * periods_per_year * 100.0


def py_normal_cdf(z: float) -> float:
    return 0.5 * (1.0 + math.erf(z / math.sqrt(2.0)))


# ---------------------------------------------------------------------------
# 78 Independent Verifiers (40 in M1-M4 + 38 in M5-M8)
# ---------------------------------------------------------------------------

VERIFIERS: dict[str, Callable[[], float]] = {
    # --- M1 (9 worked + 3 recall = 12) ---
    "m1_ex_hpr": lambda: ((1.0 + (96 - 80 + 4) / 80) * (1.0 + (78 - 96 + 2) / 96) - 1.0) * 100.0,
    "m1_ex_arith_mean": lambda: float(np.mean([20.0, -10.0, 15.0, 5.0])),
    "m1_ex_geom_mean": lambda: (math.prod([1.20, 0.90, 1.15, 1.05]) ** (1.0 / 4.0) - 1.0) * 100.0,
    "m1_ex_ear_quarterly": lambda: ((1.0 + 0.08 / 4.0) ** 4 - 1.0) * 100.0,
    "m1_ex_log_to_hpr": lambda: (math.exp(0.05 + 0.03) - 1.0) * 100.0,
    "m1_ex_req_return": lambda: 2.50 + 3.00 + 1.00 + 0.50 + 1.50,
    "m1_ex_fisher_real": lambda: ((1.0 + 0.09) / (1.0 + 0.03) - 1.0) * 100.0,
    "m1_ex_real_after_tax": lambda: ((1.0 + 0.09 * (1.0 - 0.25)) / (1.0 + 0.03) - 1.0) * 100.0,
    "m1_ex_leveraged_return": lambda: (0.11 + (600000.0 / 400000.0) * (0.11 - 0.05)) * 100.0,
    "m1_rq_geom": lambda: (
        math.sqrt((1.0 + (60 - 50 + 2) / 50) * (1.0 + (52 - 60 + 2) / 60)) - 1.0
    ) * 100.0,
    "m1_rq_log_hpr": lambda: (math.exp(0.065 + 0.025) - 1.0) * 100.0,
    "m1_rq_real_at": lambda: ((1.0 + 0.10 * (1.0 - 0.30)) / (1.0 + 0.04) - 1.0) * 100.0,

    # --- M2 (5 worked + 3 recall = 8) ---
    "m2_ex_annualize_73d": lambda: ((1.0 + 0.009) ** (365.0 / 73.0) - 1.0) * 100.0,
    "m2_ex_annualize_18m": lambda: ((1.0 + 0.15) ** (12.0 / 18.0) - 1.0) * 100.0,
    "m2_ex_price_return": lambda: ((2520.0 - 2400.0) / 2400.0) * 100.0,
    "m2_ex_total_return": lambda: ((2520.0 - 2400.0 + 60.0) / 2400.0) * 100.0,
    "m2_ex_fx_return": lambda: ((1.0 + 0.14) * (1.0450 / 1.1000) - 1.0) * 100.0,
    "m2_rq_annualize_90d": lambda: ((1.0 + 0.015) ** (365.0 / 90.0) - 1.0) * 100.0,
    "m2_rq_total_return": lambda: ((4240.0 - 4000.0 + 80.0) / 4000.0) * 100.0,
    "m2_rq_fx_dc": lambda: ((1.0 + 0.12) * (0.8100 / 0.7500) - 1.0) * 100.0,

    # --- M3 (5 worked + 3 recall = 8) ---
    "m3_ex_mwrr": lambda: solve_quadratic_pos_growth(50.0, 58.0, -112.0),
    "m3_ex_twrr": lambda: (
        math.sqrt((1.0 + (60.0 - 50.0 + 2.0) / 50.0) * (1.0 + (54.0 - 60.0 + 2.0) / 60.0))
        - 1.0
    ) * 100.0,
    "m3_ex_pw_divisor": lambda: (40.0 + 60.0 + 50.0) / ((40.0 + 60.0 + 100.0) / 3.0),
    "m3_ex_ew_ret": lambda: (10.0 + 25.0) / 2.0,
    "m3_ex_mcw_ret": lambda: (200.0 * 10.0 + 800.0 * 25.0) / (200.0 + 800.0),
    "m3_rq_mwrr": lambda: solve_quadratic_pos_growth(100.0, 108.0, -260.0),
    "m3_rq_divisor": lambda: (30.0 + 50.0 + 40.0) / ((30.0 + 50.0 + 120.0) / 3.0),
    "m3_rq_twrr": lambda: (
        math.sqrt(1.20 * (1.0 + (450.0 - 500.0) / 500.0)) - 1.0
    ) * 100.0,

    # --- M4 (9 worked + 3 recall = 12) ---
    "m4_ex_bond_price": lambda: (
        30.0 * (1.0 - (1.04 ** -10)) / 0.04 + 1000.0 / (1.04 ** 10)
    ),
    "m4_ex_implied_ytm": lambda: solve_bond_ytm_bisection(8, 965.0, 25.0, 1000.0, 2),
    "m4_ex_mortgage_pmt": lambda: (
        (300000.0 * (0.06 / 12.0)) / (1.0 - (1.0 + 0.06 / 12.0) ** -360)
    ),
    "m4_ex_mortgage_prn1": lambda: (
        (300000.0 * (0.06 / 12.0)) / (1.0 - (1.0 + 0.06 / 12.0) ** -360)
        - 300000.0 * (0.06 / 12.0)
    ),
    "m4_ex_delayed_perp": lambda: (5.0 / 0.10) / (1.10 ** 3),
    "m4_ex_ggm": lambda: (2.00 * 1.04) / (0.09 - 0.04),
    "m4_ex_f11": lambda: ((1.05 ** 2) / 1.04 - 1.0) * 100.0,
    "m4_ex_cirp_fx": lambda: 1.1000 * (1.05 / 1.03),
    "m4_ex_binomial_c0": lambda: (
        (((1.05 - 0.80) / (1.25 - 0.80)) * max(0.0, 125.0 - 105.0)) / 1.05
    ),
    "m4_rq_delayed_perp": lambda: (8.0 / 0.08) / (1.08 ** 4),
    "m4_rq_f11": lambda: ((1.045 ** 2) / 1.035 - 1.0) * 100.0,
    "m4_rq_binomial": lambda: (
        (((1.04 - 40.0 / 50.0) / (65.0 / 50.0 - 40.0 / 50.0)) * max(0.0, 65.0 - 50.0))
        / 1.04
    ),

    # --- M5 (5 worked + 2 numeric recall = 7) ---
    "m5_ex_winsorized": lambda: float(
        np.mean([2.0, 2.0, 4.0, 6.0, 8.0, 9.0, 10.0, 12.0, 15.0, 15.0])
    ),
    "m5_ex_cv": lambda: min(13.5 / 9.0, 14.4 / 12.0),
    "m5_ex_target_dd": lambda: math.sqrt(
        sum((x - 4.0) ** 2 for x in [10.0, 6.0, -2.0, 8.0, -4.0] if x < 4.0) / (5 - 1)
    ),
    "m5_ex_excess_kurtosis": lambda: 4.85 - 3.0,
    "m5_ex_corr": lambda: float(
        np.corrcoef([2.0, 4.0, 6.0, 8.0, 10.0], [3.0, 5.0, 4.0, 9.0, 9.0])[0, 1]
    ),
    "m5_rq_target_dd": lambda: math.sqrt(
        sum((x - 4.0) ** 2 for x in [11.0, 8.0, -1.0, 15.0, -8.0] if x < 4.0) / (5 - 1)
    ),
    "m5_rq_cv": lambda: min(10.0 / 8.0, 16.5 / 15.0),

    # --- M6 (7 worked + 3 recall = 10) ---
    "m6_ex_addition_rule": lambda: 0.40 + 0.55 - 0.25,
    "m6_ex_prob_sd": lambda: (
        lambda probs, rets: math.sqrt(
            sum(
                p * (r - sum(p2 * r2 for p2, r2 in zip(probs, rets))) ** 2
                for p, r in zip(probs, rets)
            )
        )
    )([0.30, 0.50, 0.20], [22.0, 10.0, -8.0]),
    "m6_ex_bayes": lambda: (0.80 * 0.25) / (0.80 * 0.25 + 0.20 * 0.75) * 100.0,
    "m6_ex_uniform": lambda: ((14.0 - 10.0) / (20.0 - 4.0)) * 100.0,
    "m6_ex_binomial": lambda: math.comb(5, 3) * (0.40 ** 3) * (0.60 ** 2) * 100.0,
    "m6_ex_roy_sf": lambda: (11.5 - 4.0) / 10.0,
    "m6_ex_lognormal_vol": lambda: 24.0 * math.sqrt(0.25),
    "m6_rq_bayes": lambda: (0.90 * 0.10) / (0.90 * 0.10 + 0.10 * 0.90) * 100.0,
    "m6_rq_prob_sd": lambda: (
        lambda probs, rets: math.sqrt(
            sum(
                p * (r - sum(p2 * r2 for p2, r2 in zip(probs, rets))) ** 2
                for p, r in zip(probs, rets)
            )
        )
    )([0.25, 0.50, 0.25], [24.0, 12.0, 0.0]),
    "m6_rq_roy_sf": lambda: (13.5 - 3.5) / 8.0,

    # --- M7 (9 worked + 3 recall = 12) ---
    "m7_ex_se": lambda: 18.0 / math.sqrt(36),
    "m7_ex_ci_upper": lambda: 8.40 + 2.064 * (3.00 / math.sqrt(25)),
    "m7_ex_power": lambda: (1.0 - 0.18) * 100.0,
    "m7_ex_tstat_single": lambda: (9.20 - 8.00) / (2.40 / math.sqrt(36)),
    "m7_ex_matched_pairs": lambda: (1.50 - 0.0) / (3.00 / math.sqrt(16)),
    "m7_ex_chi2_var": lambda: (21 - 1) * (6.0 ** 2) / (5.0 ** 2),
    "m7_ex_f_var": lambda: (12.0 ** 2) / (8.0 ** 2),
    "m7_ex_corr_t": lambda: (0.50 * math.sqrt(29 - 2)) / math.sqrt(1.0 - 0.50 ** 2),
    "m7_ex_contingency": lambda: (
        ((30 - 20) ** 2) / 20.0
        + ((20 - 30) ** 2) / 30.0
        + ((10 - 20) ** 2) / 20.0
        + ((40 - 30) ** 2) / 30.0
    ),
    "m7_rq_tstat_single": lambda: (10.80 - 10.00) / (2.40 / math.sqrt(36)),
    "m7_rq_f_var": lambda: (15.0 ** 2) / (10.0 ** 2),
    "m7_rq_se_quad": lambda: 25.0 * ((2.00 / 1.00) ** 2),

    # --- M8 (6 worked + 3 recall = 9) ---
    "m8_ex_port_return": lambda: 0.60 * 12.0 + 0.40 * 7.0,
    "m8_ex_port_sd": lambda: math.sqrt(
        (0.50 ** 2) * (20.0 ** 2)
        + (0.50 ** 2) * (12.0 ** 2)
        + 2.0 * 0.50 * 0.50 * 0.50 * 20.0 * 12.0
    ),
    "m8_ex_cov_pairs": lambda: 40 * (40 - 1) / 2.0,
    "m8_ex_joint_cov": lambda: (
        0.30 * (20.0 - 10.0) * (14.0 - 8.0)
        + 0.40 * (10.0 - 10.0) * (8.0 - 8.0)
        + 0.30 * (0.0 - 10.0) * (2.0 - 8.0)
    ),
    "m8_ex_gmvp": lambda: (
        (10.0 ** 2 - 0.25 * 20.0 * 10.0)
        / (20.0 ** 2 + 10.0 ** 2 - 2.0 * 0.25 * 20.0 * 10.0)
    ) * 100.0,
    "m8_ex_sharpe": lambda: (12.5 - 3.5) / 15.0,
    "m8_rq_port_sd": lambda: math.sqrt(
        (0.50 ** 2) * (18.0 ** 2)
        + (0.50 ** 2) * (12.0 ** 2)
        + 2.0 * 0.50 * 0.50 * 0.25 * 18.0 * 12.0
    ),
    "m8_rq_gmvp": lambda: (
        (12.0 ** 2 - 0.25 * 18.0 * 12.0)
        / (18.0 ** 2 + 12.0 ** 2 - 2.0 * 0.25 * 18.0 * 12.0)
    ) * 100.0,
    "m8_rq_sharpe_cal": lambda: 4.0 + 0.75 * 12.0,
    # M9: Simulation of Financial Asset Prices and Returns
    "m9_ex_hist_var": lambda: 1000000.0 * 0.084,
    "m9_ex_boot_path": lambda: (1.06 * 0.95 * 1.06 - 1.0) * 100.0,
    "m9_ex_gbm_1m": lambda: 100.0 * math.exp((0.08 - 0.5 * (0.20 ** 2)) * (1.0 / 12.0) + 0.20 * math.sqrt(1.0 / 12.0) * 1.20),
    "m9_ex_mc_trials": lambda: 1000.0 * ((0.60 / 0.30) ** 2),
    "m9_ex_cholesky_zb": lambda: 0.60 * 1.00 + math.sqrt(1.0 - 0.60 ** 2) * (-0.50),
    "m9_rq_gbm_price": lambda: 50.0 * math.exp((0.10 - 0.5 * (0.20 ** 2)) * 1.0 + 0.20 * 1.0 * 1.00),
    "m9_rq_cholesky_shock": lambda: 0.80 * 1.50 + math.sqrt(1.0 - 0.80 ** 2) * (-1.00),
    # M10: Applications of Simple Linear Regression in Finance
    "m10_ex_slope_b1": lambda: 24.0 / 16.0,
    "m10_ex_forecast_y": lambda: (1.6 - (24.0 / 16.0) * 1.0) + (24.0 / 16.0) * 4.0,
    "m10_ex_anova_r2": lambda: (180.0 / (180.0 + 120.0)) * 100.0,
    "m10_ex_anova_f": lambda: 180.0 / (120.0 / 20.0),
    "m10_ex_beta_tstat": lambda: (1.30 - 1.00) / 0.12,
    "m10_ex_pred_se": lambda: math.sqrt(120.0 / 20.0) * math.sqrt(1.0 + 1.0 / 22.0 + ((5.0 - 1.0) ** 2) / (21.0 * 16.0)),
    "m10_rq_forecast": lambda: (5.0 - (18.0 / 9.0) * 2.0) + (18.0 / 9.0) * 6.0,
    "m10_rq_anova_f": lambda: 240.0 / (160.0 / 30.0),
    # M11: Introduction to Financial Data Science
    "m11_ex_split_counts": lambda: 5000.0 * 0.20,
    "m11_ex_precision": lambda: (36.0 / (36.0 + 9.0)) * 100.0,
    "m11_ex_recall": lambda: (36.0 / (36.0 + 4.0)) * 100.0,
    "m11_ex_f1": lambda: (2.0 * 0.80 * 0.90 / (0.80 + 0.90)) * 100.0,
    "m11_ex_imbalanced_acc": lambda: ((0.0 + 990.0) / 1000.0) * 100.0,
    "m11_rq_precision": lambda: (40.0 / (40.0 + 10.0)) * 100.0,
    "m11_rq_f1": lambda: (2.0 * 0.60 * 0.90 / (0.60 + 0.90)) * 100.0,
}


def looks_numeric_recall(q: dict[str, Any]) -> bool:
    """Detect whether a recallQuestion asks for a numerical calculation/value."""
    if q.get("numericValue") is not None:
        return True
    # Check if at least half of choices look purely/primarily numerical (not conceptual ordering sentences)
    choices = q.get("choices") or []
    if not choices:
        return False
    import re
    num_choices = 0
    for c in choices:
        c_str = str(c).strip()
        if re.match(r"^([+\-]?\s*(?:USD|\$)?\s*\d+(?:\.\d+)?%?(?:\s*(?:observations|divisor|USD/EUR))?)$", c_str, re.I):
            num_choices += 1
    return num_choices >= 2


def verify_modules(modules: list[dict[str, Any]]) -> tuple[int, int]:
    assert len(modules) == 11, f"Expected 11 quant modules, found {len(modules)}"
    verified_keys_seen: list[str] = []
    worked_count = 0
    recall_numeric_count = 0

    for mod in modules:
        mod_id = mod.get("id", "<unknown>")
        rqs = mod.get("recallQuestions") or []
        assert len(rqs) == 3, f"{mod_id}: expected exactly 3 recallQuestions, got {len(rqs)}"

        for concept in mod.get("concepts", []):
            cid = concept.get("id", "<unknown>")
            for ex in concept.get("workedExamples", []):
                ex_id = ex.get("id", "<unknown>")
                vkey = ex.get("verifyKey")
                nval = ex.get("numericValue")
                tol = ex.get("tolerance")
                assert vkey, f"{mod_id}/{cid}/{ex_id}: missing verifyKey"
                assert nval is not None, f"{mod_id}/{cid}/{ex_id}: missing numericValue"
                assert tol is not None, f"{mod_id}/{cid}/{ex_id}: missing tolerance"
                assert vkey in VERIFIERS, f"{mod_id}/{cid}/{ex_id}: no verifier for '{vkey}'"

                actual = VERIFIERS[vkey]()
                diff = abs(actual - float(nval))
                assert diff <= float(tol), (
                    f"{mod_id}/{cid}/{ex_id} [{vkey}]: expected {nval} +/- {tol}, got {actual:.6f} (diff={diff:.6f})"
                )
                verified_keys_seen.append(vkey)
                worked_count += 1

        for rq in rqs:
            rq_id = rq.get("id", "<unknown>")
            if looks_numeric_recall(rq):
                vkey = rq.get("verifyKey")
                nval = rq.get("numericValue")
                tol = rq.get("tolerance")
                assert vkey, f"{mod_id}/{rq_id}: numeric recallQuestion missing verifyKey"
                assert nval is not None, f"{mod_id}/{rq_id}: numeric recallQuestion missing numericValue"
                assert tol is not None, f"{mod_id}/{rq_id}: numeric recallQuestion missing tolerance"
                assert vkey in VERIFIERS, f"{mod_id}/{rq_id}: no verifier for '{vkey}'"

                actual = VERIFIERS[vkey]()
                diff = abs(actual - float(nval))
                assert diff <= float(tol), (
                    f"{mod_id}/{rq_id} [{vkey}]: expected {nval} +/- {tol}, got {actual:.6f} (diff={diff:.6f})"
                )
                verified_keys_seen.append(vkey)
                recall_numeric_count += 1

    # Ensure 1:1 coverage — no duplicates and no unexercised verifier functions
    assert len(verified_keys_seen) == len(set(verified_keys_seen)), "Duplicate verifyKeys detected!"
    unused = set(VERIFIERS.keys()) - set(verified_keys_seen)
    assert not unused, f"Unexercised verifier keys: {sorted(unused)}"
    assert len(verified_keys_seen) == 100, f"Expected 100 verified keys, got {len(verified_keys_seen)}"
    return worked_count, recall_numeric_count


def verify_widgets(wc: dict[str, Any]) -> int:
    checks = 0

    # 1. TVM Widget (Discrete, Continuous, Annuity, r_s=0 Guard)
    d = wc["tvmDiscrete"]
    exp_ear_d = (1.0 + 0.08 / 4.0) ** 4 - 1.0
    exp_fv_d = 10000.0 * (1.0 + 0.08 / 4.0) ** 20
    assert abs(d["ear"] - exp_ear_d) < 1e-12
    assert abs(d["fvTotal"] - exp_fv_d) < 1e-8
    checks += 1

    c = wc["tvmContinuous"]
    exp_ear_c = math.exp(0.08) - 1.0
    exp_fv_c = 10000.0 * math.exp(0.08 * 10.0)
    assert c["isContinuous"] is True
    assert abs(c["ear"] - exp_ear_c) < 1e-12
    assert abs(c["fvTotal"] - exp_fv_c) < 1e-8
    checks += 1

    ma = wc["tvmMonthlyAnnuity"]
    r_m = 0.07 / 12.0
    exp_fv_ma = 5000.0 * ((1.0 + r_m) ** 120) + 500.0 * (((1.0 + r_m) ** 120 - 1.0) / r_m)
    assert abs(ma["fvTotal"] - exp_fv_ma) < 1e-6
    checks += 1

    zg = wc["tvmZeroGuard"]
    assert zg["isZeroRate"] is True
    assert abs(zg["ear"] - 0.0) < 1e-12
    assert abs(zg["fvTotal"] - 15000.0) < 1e-12
    assert math.isfinite(zg["fvTotal"])
    checks += 1

    # 2. Sinh-Arcsinh Skewness & Kurtosis (Positivity & Exact Moment Ordering)
    for key in ("skewNeg", "skewZero", "skewPos", "skewExtremeMin", "skewExtremeMax"):
        sk = wc[key]
        assert sk["minPdf"] > 0.0, f"{key}: minPdf must be strictly positive, got {sk['minPdf']}"
        assert all(pt["pdf"] > 0.0 for pt in sk["points"]), f"{key}: non-positive point PDF"
        assert math.isfinite(sk["mean"]) and math.isfinite(sk["median"]) and math.isfinite(sk["mode"])

    sn = wc["skewNeg"]
    assert sn["computedSkewness"] < -0.2
    assert sn["mean"] < sn["median"] < sn["mode"], (
        f"Negative skew ordering failed: mean={sn['mean']}, median={sn['median']}, mode={sn['mode']}"
    )
    sz = wc["skewZero"]
    assert abs(sz["mean"]) < 1e-3 and abs(sz["median"]) < 1e-3 and abs(sz["mode"]) < 1e-3
    assert abs(sz["computedSkewness"]) < 1e-3 and abs(sz["computedExcessKurtosis"]) < 1e-2
    sp = wc["skewPos"]
    assert sp["computedSkewness"] > 0.2
    assert sp["mode"] < sp["median"] < sp["mean"], (
        f"Positive skew ordering failed: mode={sp['mode']}, median={sp['median']}, mean={sp['mean']}"
    )
    checks += 3

    # 3. Bayes Probability Tree (Sum-to-1 & Exact Posteriors)
    for key, (pA, pBA, pBnA) in [
        ("bayesDefault", (0.4, 0.8, 0.25)),
        ("bayesCredit", (0.05, 0.85, 0.12)),
        ("bayesM6", (0.25, 0.8, 0.2)),
    ]:
        bt = wc[key]
        exp_pb = pA * pBA + (1.0 - pA) * pBnA
        exp_post = (pA * pBA) / exp_pb
        assert abs(bt["pB"] - exp_pb) < 1e-12
        assert abs(bt["pAGivenB"] - exp_post) < 1e-12
        assert abs((bt["pAGivenB"] + bt["pNotAGivenB"]) - 1.0) < 1e-12
        assert abs((bt["pAGivenNotB"] + bt["pNotAGivenNotB"]) - 1.0) < 1e-12
        joint_sum = bt["jointAB"] + bt["jointANotB"] + bt["jointNotAB"] + bt["jointNotANotB"]
        assert abs(joint_sum - 1.0) < 1e-12
        checks += 1

    # 4. Normal Z-Curve (CDF Symmetry, Landmarks, Roy's Safety-First)
    nl = wc["normalLandmarks"]
    assert abs(nl["cdf0"] - 0.5) < 1e-7
    assert abs((nl["cdf16449"] + nl["cdfNeg16449"]) - 1.0) < 1e-7
    assert abs((nl["cdf196"] + nl["cdfNeg196"]) - 1.0) < 1e-7
    assert abs((nl["cdf25758"] + nl["cdfNeg25758"]) - 1.0) < 1e-7
    # Exact 90%, 95%, 99% two-tailed landmarks
    assert abs((nl["cdf16449"] - nl["cdfNeg16449"]) - 0.90) < 1e-6
    assert abs((nl["cdf196"] - nl["cdfNeg196"]) - 0.95) < 1e-6
    assert abs((nl["cdf25758"] - nl["cdfNeg25758"]) - 0.99) < 1e-6
    # Compare against Python math.erf reference
    assert abs(nl["cdf165"] - py_normal_cdf(1.65)) < 2e-7
    assert abs(nl["cdf196Rounded"] - py_normal_cdf(1.96)) < 2e-7
    assert abs(nl["cdf258"] - py_normal_cdf(2.58)) < 2e-7
    assert abs(nl["pdf0"] - (1.0 / math.sqrt(2.0 * math.pi))) < 1e-12

    rn = wc["roysNormal"]
    assert abs(rn["sfRatio"] - 0.8) < 1e-12
    assert abs(rn["shortfallProb"] - py_normal_cdf(-0.8)) < 2e-7
    assert abs((rn["shortfallProb"] + rn["survivalProb"]) - 1.0) < 1e-12

    rz = wc["roysZeroSd"]
    assert rz["shortfallProb"] == 0.0 and rz["survivalProb"] == 1.0
    checks += 3

    # 5. 2-Asset Efficient Frontier (GMVP, Sharpe, Zero-Denom & No-Positive-Sharpe Guards)
    fs = wc["frontierStandard"]
    cov_s = 0.2 * 20.0 * 8.0
    exp_wa_s = (8.0 ** 2 - cov_s) / (20.0 ** 2 + 8.0 ** 2 - 2.0 * cov_s)
    assert abs(fs["gmvp"]["wA"] - exp_wa_s) < 1e-10
    assert fs["optimalSharpe"]["sharpeRatio"] >= fs["gmvp"]["sharpeRatio"]
    assert fs["hasPositiveSharpe"] is True
    assert fs["denominatorGuardTriggered"] is False
    checks += 1

    fn = wc["frontierNegOne"]
    # Perfect negative correlation -> GMVP hits ~0 variance at wA = sB / (sA + sB) = 10/30
    assert abs(fn["gmvp"]["wA"] - (10.0 / 30.0)) < 1e-9
    assert fn["gmvp"]["stdDev"] < 1e-5
    checks += 1

    fz = wc["frontierZeroDenomGuard"]
    assert fz["denominatorGuardTriggered"] is True
    assert abs(fz["gmvp"]["wA"] - 0.5) < 1e-12
    assert math.isfinite(fz["gmvp"]["stdDev"])
    checks += 1

    fp = wc["frontierNoPosSharpe"]
    assert fp["hasPositiveSharpe"] is False
    assert "No positive Sharpe above R_f" in fp["statusNote"]
    checks += 1

    return checks


def main() -> int:
    data = extract_ts_data()
    worked_count, recall_numeric_count = verify_modules(data["modules"])
    widget_checks = verify_widgets(data["widgetChecks"])

    print(
        f"QUANT MATH VERIFICATION PASSED: "
        f"{worked_count} worked examples + {recall_numeric_count} numeric recall questions "
        f"= {worked_count + recall_numeric_count} keys verified (100% coverage), "
        f"plus {widget_checks} interactive widget math assertions."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
