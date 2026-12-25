import { useMemo, useState } from 'react';
import {
  computeTwoAssetFrontier,
  evaluateTwoAssetPortfolio,
} from '../../utils/math';

export function EfficientFrontierWidget() {
  const [expectedReturnA, setExpectedReturnA] = useState(14);
  const [stdDevA, setStdDevA] = useState(20);
  const [expectedReturnB, setExpectedReturnB] = useState(6);
  const [stdDevB, setStdDevB] = useState(8);
  const [riskFreeRate, setRiskFreeRate] = useState(3);
  const [correlation, setCorrelation] = useState(0.2);
  const [wA, setWA] = useState(0.5);

  const params = useMemo(
    () => ({
      expectedReturnA,
      stdDevA,
      expectedReturnB,
      stdDevB,
      correlation,
      riskFreeRate,
      steps: 100,
    }),
    [expectedReturnA, stdDevA, expectedReturnB, stdDevB, correlation, riskFreeRate]
  );

  const frontier = useMemo(() => computeTwoAssetFrontier(params), [params]);
  const selected = useMemo(
    () => evaluateTwoAssetPortfolio(wA, params),
    [wA, params]
  );

  // SVG layout
  const svgW = 640;
  const svgH = 280;
  const padL = 52;
  const padR = 28;
  const padT = 24;
  const padB = 40;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const maxSigma = Math.max(25, stdDevA, stdDevB) * 1.15;
  const minRet = Math.min(0, riskFreeRate, expectedReturnA, expectedReturnB) - 1;
  const maxRet = Math.max(16, riskFreeRate, expectedReturnA, expectedReturnB) + 3;

  const toX = (sd: number) => padL + (Math.max(0, sd) / maxSigma) * plotW;
  const toY = (ret: number) =>
    padT + plotH - ((ret - minRet) / Math.max(1, maxRet - minRet)) * plotH;

  const inefficientPts = frontier.points.filter((p) => !p.isEfficient);
  const efficientPts = frontier.points.filter((p) => p.isEfficient);

  const buildPath = (pts: typeof frontier.points) =>
    pts
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.stdDev).toFixed(1)} ${toY(p.expectedReturn).toFixed(1)}`)
      .join(' ');

  const fullPath = buildPath(frontier.points);
  const efficientPath = buildPath(efficientPts);
  const inefficientPath = buildPath(inefficientPts);

  // Capital Allocation Line (CAL) from (0, R_f) through Optimal Sharpe portfolio
  const showCal =
    frontier.hasPositiveSharpe &&
    Number.isFinite(frontier.optimalSharpe.sharpeRatio) &&
    frontier.optimalSharpe.stdDev > 0.1;

  const calEndX = maxSigma * 0.96;
  const calEndRet = showCal
    ? riskFreeRate + frontier.optimalSharpe.sharpeRatio * calEndX
    : riskFreeRate;

  const snapToGmvp = () => setWA(Number(frontier.gmvp.wA.toFixed(4)));
  const snapToOptimalSharpe = () => setWA(Number(frontier.optimalSharpe.wA.toFixed(4)));

  return (
    <div
      data-testid="widget-efficient-frontier"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-violet-100 text-violet-800 dark:bg-violet-900/50 dark:text-violet-300">
            M8 Interactive Lab
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
            2-Asset Efficient Frontier, GMVP &amp; CAL Explorer
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Slide correlation <code className="font-mono">ρ_AB</code> from <code className="font-mono">−1</code> to{' '}
            <code className="font-mono">+1</code> to watch the Markowitz bullet bend and diversification benefit appear.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 no-print">
          <button
            type="button"
            data-testid="frontier-snap-gmvp"
            onClick={snapToGmvp}
            className="px-2.5 py-1.5 rounded-md text-xs font-semibold bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/50 dark:hover:bg-amber-900 text-amber-800 dark:text-amber-200"
          >
            Snap to GMVP
          </button>
          <button
            type="button"
            data-testid="frontier-snap-sharpe"
            onClick={snapToOptimalSharpe}
            className="px-2.5 py-1.5 rounded-md text-xs font-semibold bg-emerald-100 hover:bg-emerald-200 dark:bg-emerald-900/50 dark:hover:bg-emerald-900 text-emerald-800 dark:text-emerald-200"
          >
            Snap to Optimal Sharpe
          </button>
        </div>
      </div>

      {/* Status alert if Rf >= max asset return */}
      {!frontier.hasPositiveSharpe && (
        <div
          data-testid="frontier-status-note"
          className="mb-3 px-3 py-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-xs font-semibold text-amber-800 dark:text-amber-200"
        >
          {frontier.statusNote} (R_f = {riskFreeRate.toFixed(1)}% ≥ max asset return{' '}
          {Math.max(expectedReturnA, expectedReturnB).toFixed(1)}%).
        </div>
      )}

      {/* KPI Readout Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Selected Weights
          </div>
          <div
            data-testid="frontier-weights-readout"
            className="text-base font-mono font-bold text-slate-900 dark:text-slate-100"
          >
            {(selected.wA * 100).toFixed(0)}% A / {(selected.wB * 100).toFixed(0)}% B
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            E(R_P) = {selected.expectedReturn.toFixed(2)}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Portfolio Risk (σ_P)
          </div>
          <div
            data-testid="frontier-sigma-readout"
            className="text-base font-mono font-bold text-sky-600 dark:text-sky-400"
          >
            {selected.stdDev.toFixed(2)}%
          </div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400">
            Div. Benefit: −{selected.diversificationBenefit.toFixed(2)}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Selected Sharpe
          </div>
          <div
            data-testid="frontier-sharpe-readout"
            className="text-base font-mono font-bold text-emerald-600 dark:text-emerald-400"
          >
            {Number.isFinite(selected.sharpeRatio) ? selected.sharpeRatio.toFixed(3) : '∞'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Max Sharpe:{' '}
            {Number.isFinite(frontier.optimalSharpe.sharpeRatio)
              ? frontier.optimalSharpe.sharpeRatio.toFixed(3)
              : '∞'}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            GMVP (Min Risk)
          </div>
          <div
            data-testid="frontier-gmvp-readout"
            className="text-base font-mono font-bold text-amber-600 dark:text-amber-400"
          >
            σ = {frontier.gmvp.stdDev.toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            w_A* = {(frontier.gmvp.wA * 100).toFixed(1)}%
          </div>
        </div>
      </div>

      {/* SVG Risk-Return Plot */}
      <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 mb-4">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Two-Asset Efficient Frontier and Capital Allocation Line Plot"
        >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const retVal = minRet + frac * (maxRet - minRet);
            const y = toY(retVal);
            const sigVal = frac * maxSigma;
            const x = toX(sigVal);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={svgW - padR}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeDasharray="2 3"
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {retVal.toFixed(0)}%
                </text>
                <line
                  x1={x}
                  y1={padT}
                  x2={x}
                  y2={padT + plotH}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeDasharray="2 3"
                />
                <text
                  x={x}
                  y={svgH - 12}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {sigVal.toFixed(0)}%
                </text>
              </g>
            );
          })}

          {/* Axes titles */}
          <text
            x={padL + plotW / 2}
            y={svgH - 1}
            textAnchor="middle"
            className="fill-slate-500 dark:fill-slate-400 text-[10px]"
          >
            Portfolio Standard Deviation σ_P (%)
          </text>

          {/* No-diversification rho = +1 dashed chord */}
          <line
            x1={toX(stdDevB)}
            y1={toY(expectedReturnB)}
            x2={toX(stdDevA)}
            y2={toY(expectedReturnA)}
            stroke="currentColor"
            className="text-slate-400/70 dark:text-slate-600"
            strokeWidth={1.25}
            strokeDasharray="4 4"
          />

          {/* Capital Allocation Line (CAL) */}
          {showCal && (
            <line
              x1={toX(0)}
              y1={toY(riskFreeRate)}
              x2={toX(calEndX)}
              y2={toY(Math.min(maxRet + 2, calEndRet))}
              stroke="#10b981"
              strokeWidth={1.75}
              strokeDasharray="6 3"
            />
          )}

          {/* Inefficient lower branch / full curve */}
          <path
            d={inefficientPts.length >= 2 ? inefficientPath : fullPath}
            fill="none"
            stroke="currentColor"
            className="text-slate-400 dark:text-slate-500"
            strokeWidth={2}
          />

          {/* Efficient Frontier upper branch */}
          {efficientPts.length >= 2 && (
            <path
              d={efficientPath}
              fill="none"
              stroke="#0284c7"
              strokeWidth={3.2}
              strokeLinecap="round"
            />
          )}

          {/* Risk-Free Rate point */}
          <circle cx={toX(0)} cy={toY(riskFreeRate)} r={4} className="fill-emerald-500" />
          <text
            x={toX(0) + 6}
            y={toY(riskFreeRate) + 4}
            className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-mono"
          >
            R_f={riskFreeRate}%
          </text>

          {/* Asset A & Asset B endpoints */}
          <circle cx={toX(stdDevA)} cy={toY(expectedReturnA)} r={4.5} className="fill-slate-700 dark:fill-slate-200" />
          <text
            x={toX(stdDevA) - 6}
            y={toY(expectedReturnA) - 7}
            textAnchor="end"
            className="fill-slate-800 dark:fill-slate-200 text-[10px] font-bold"
          >
            Asset A
          </text>

          <circle cx={toX(stdDevB)} cy={toY(expectedReturnB)} r={4.5} className="fill-slate-700 dark:fill-slate-200" />
          <text
            x={toX(stdDevB) + 6}
            y={toY(expectedReturnB) + 12}
            className="fill-slate-800 dark:fill-slate-200 text-[10px] font-bold"
          >
            Asset B
          </text>

          {/* GMVP Marker */}
          <circle
            cx={toX(frontier.gmvp.stdDev)}
            cy={toY(frontier.gmvp.expectedReturn)}
            r={5.5}
            className="fill-amber-500 stroke-white dark:stroke-slate-900"
            strokeWidth={1.5}
          />
          <text
            x={toX(frontier.gmvp.stdDev) - 8}
            y={toY(frontier.gmvp.expectedReturn) + 3}
            textAnchor="end"
            className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold"
          >
            GMVP
          </text>

          {/* Optimal Sharpe Marker */}
          {frontier.hasPositiveSharpe && (
            <g>
              <circle
                cx={toX(frontier.optimalSharpe.stdDev)}
                cy={toY(frontier.optimalSharpe.expectedReturn)}
                r={5.5}
                className="fill-emerald-500 stroke-white dark:stroke-slate-900"
                strokeWidth={1.5}
              />
              <text
                x={toX(frontier.optimalSharpe.stdDev) + 7}
                y={toY(frontier.optimalSharpe.expectedReturn) - 6}
                className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-bold"
              >
                Max Sharpe
              </text>
            </g>
          )}

          {/* Selected Current Portfolio Dot */}
          <circle
            cx={toX(selected.stdDev)}
            cy={toY(selected.expectedReturn)}
            r={6.5}
            className="fill-sky-500 stroke-white dark:stroke-slate-900"
            strokeWidth={2}
          />

          {/* Top Legend */}
          <g transform={`translate(${padL + 8}, 14)`}>
            <line x1={0} y1={-3} x2={16} y2={-3} stroke="#0284c7" strokeWidth={3} />
            <text x={20} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Efficient Frontier
            </text>
            <line x1={115} y1={-3} x2={131} y2={-3} stroke="#10b981" strokeWidth={1.75} strokeDasharray="4 2" />
            <text x={135} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              CAL
            </text>
            <circle cx={175} cy={-3} r={4} className="fill-sky-500" />
            <text x={183} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Your Portfolio
            </text>
          </g>
        </svg>
      </div>

      {/* Primary Interactive Sliders */}
      <div className="space-y-3 no-print">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="block">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>Correlation (ρ_AB)</span>
              <span className="font-mono font-semibold">
                {correlation >= 0 ? '+' : ''}
                {correlation.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              aria-label="Correlation rho AB"
              data-testid="frontier-rho-slider"
              min={-1}
              max={1}
              step={0.05}
              value={correlation}
              onChange={(e) => setCorrelation(Number(e.target.value))}
              className="w-full accent-violet-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
              <span>−1.0 (Perfect Hedge)</span>
              <span>0.0</span>
              <span>+1.0 (No Div.)</span>
            </div>
          </label>

          <label className="block">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>Weight in Asset A (w_A)</span>
              <span className="font-mono font-semibold">{(wA * 100).toFixed(0)}%</span>
            </div>
            <input
              type="range"
              aria-label="Portfolio Weight Asset A"
              data-testid="frontier-wa-slider"
              min={0}
              max={1}
              step={0.01}
              value={wA}
              onChange={(e) => setWA(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
              <span>0% (100% B)</span>
              <span>50/50</span>
              <span>100% A</span>
            </div>
          </label>
        </div>

        {/* Asset Parameters Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
          <label className="block rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200 dark:border-slate-700">
            <span className="block text-[10px] text-slate-500 dark:text-slate-400">E(R_A) %</span>
            <input
              type="number"
              aria-label="Expected Return A"
              value={expectedReturnA}
              step={0.5}
              min={-20}
              max={40}
              onChange={(e) => setExpectedReturnA(Number(e.target.value))}
              className="w-full bg-transparent text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </label>
          <label className="block rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200 dark:border-slate-700">
            <span className="block text-[10px] text-slate-500 dark:text-slate-400">σ_A %</span>
            <input
              type="number"
              aria-label="Std Dev A"
              value={stdDevA}
              step={0.5}
              min={0.5}
              max={60}
              onChange={(e) => setStdDevA(Math.max(0.1, Number(e.target.value)))}
              className="w-full bg-transparent text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </label>
          <label className="block rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200 dark:border-slate-700">
            <span className="block text-[10px] text-slate-500 dark:text-slate-400">E(R_B) %</span>
            <input
              type="number"
              aria-label="Expected Return B"
              value={expectedReturnB}
              step={0.5}
              min={-20}
              max={40}
              onChange={(e) => setExpectedReturnB(Number(e.target.value))}
              className="w-full bg-transparent text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </label>
          <label className="block rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200 dark:border-slate-700">
            <span className="block text-[10px] text-slate-500 dark:text-slate-400">σ_B %</span>
            <input
              type="number"
              aria-label="Std Dev B"
              value={stdDevB}
              step={0.5}
              min={0.5}
              max={60}
              onChange={(e) => setStdDevB(Math.max(0.1, Number(e.target.value)))}
              className="w-full bg-transparent text-xs font-mono font-bold text-slate-900 dark:text-slate-100 focus:outline-none"
            />
          </label>
          <label className="block rounded-lg bg-slate-50 dark:bg-slate-800/60 p-2 border border-slate-200 dark:border-slate-700 col-span-2 sm:col-span-1">
            <span className="block text-[10px] text-slate-500 dark:text-slate-400">Risk-Free R_f %</span>
            <input
              type="number"
              aria-label="Risk Free Rate"
              data-testid="frontier-rf-input"
              value={riskFreeRate}
              step={0.5}
              min={-5}
              max={30}
              onChange={(e) => setRiskFreeRate(Number(e.target.value))}
              className="w-full bg-transparent text-xs font-mono font-bold text-emerald-700 dark:text-emerald-300 focus:outline-none"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
