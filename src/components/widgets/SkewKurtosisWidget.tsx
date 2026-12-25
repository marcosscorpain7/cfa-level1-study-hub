import { useMemo, useState } from 'react';
import { computeSkewKurtosisCurve } from '../../utils/math';

export function SkewKurtosisWidget() {
  const [gamma1, setGamma1] = useState(-0.9);
  const [excessKurtosis, setExcessKurtosis] = useState(0.8);

  const curve = useMemo(
    () => computeSkewKurtosisCurve(gamma1, excessKurtosis),
    [gamma1, excessKurtosis]
  );

  const svgW = 640;
  const svgH = 250;
  const padL = 42;
  const padR = 20;
  const padT = 32;
  const padB = 38;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const xMin = -4.2;
  const xMax = 4.2;
  const maxY = Math.max(
    0.45,
    curve.maxPdf * 1.1,
    ...curve.points.map((p) => p.normalPdf * 1.1)
  );

  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (pdf: number) => padT + plotH - (pdf / maxY) * plotH;

  const baselinePath = curve.points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.normalPdf).toFixed(1)}`)
    .join(' ');

  const activePath = curve.points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.pdf).toFixed(1)}`)
    .join(' ');

  // Shaded tail-risk regions (|x| >= 1.96) under active curve
  const leftTailPts = curve.points.filter((p) => p.x <= -1.96);
  const rightTailPts = curve.points.filter((p) => p.x >= 1.96);

  const buildAreaPath = (pts: typeof curve.points) => {
    if (pts.length < 2) return '';
    const baseY = toY(0).toFixed(1);
    const firstX = toX(pts[0].x).toFixed(1);
    const lastX = toX(pts[pts.length - 1].x).toFixed(1);
    const top = pts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${toX(pt.x).toFixed(1)} ${toY(pt.pdf).toFixed(1)}`)
      .join(' ');
    return `${top} L ${lastX} ${baseY} L ${firstX} ${baseY} Z`;
  };

  const orderingLabel =
    Math.abs(curve.computedSkewness) < 0.04
      ? 'Mode ≈ Median ≈ Mean (Symmetric)'
      : curve.computedSkewness < 0
      ? 'Mean < Median < Mode (Left / Negative Skew)'
      : 'Mode < Median < Mean (Right / Positive Skew)';

  const kurtosisLabel =
    Math.abs(excessKurtosis) < 0.1
      ? 'Mesokurtic (Normal Tails)'
      : excessKurtosis > 0
      ? 'Leptokurtic (Peaked + Fat Tails)'
      : 'Platykurtic (Flat + Thin Tails)';

  return (
    <div
      data-testid="widget-skew-kurtosis"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
            M5 Interactive Lab
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
            Skewness &amp; Excess Kurtosis Explorer
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Observe how Mean, Median, and Mode separate under skewness and how tail risk shifts relative to a dashed Normal benchmark.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 no-print">
          <button
            type="button"
            onClick={() => {
              setGamma1(0);
              setExcessKurtosis(0);
            }}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            Normal
          </button>
          <button
            type="button"
            data-testid="skew-preset-negative"
            onClick={() => {
              setGamma1(-1.1);
              setExcessKurtosis(1.2);
            }}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:hover:bg-rose-900/50 text-rose-700 dark:text-rose-300"
          >
            Negative Skew / Crash Risk
          </button>
          <button
            type="button"
            data-testid="skew-preset-positive"
            onClick={() => {
              setGamma1(1.1);
              setExcessKurtosis(0.8);
            }}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300"
          >
            Positive Skew / Lottery
          </button>
          <button
            type="button"
            data-testid="skew-preset-leptokurtic"
            onClick={() => {
              setGamma1(0);
              setExcessKurtosis(2.2);
            }}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/50 dark:hover:bg-amber-900/50 text-amber-700 dark:text-amber-300"
          >
            Leptokurtic Fat Tails
          </button>
        </div>
      </div>

      {/* Live Diagnostics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Mean / Median / Mode
          </div>
          <div
            data-testid="skew-moments-readout"
            className="text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-slate-100 mt-0.5"
          >
            {curve.mean.toFixed(2)} / {curve.median.toFixed(2)} / {curve.mode.toFixed(2)}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Realized Skewness
          </div>
          <div
            data-testid="skew-value-readout"
            className="text-base font-mono font-bold text-sky-600 dark:text-sky-400"
          >
            {curve.computedSkewness >= 0 ? '+' : ''}
            {curve.computedSkewness.toFixed(2)}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Realized Excess Kurtosis
          </div>
          <div
            data-testid="kurtosis-value-readout"
            className="text-base font-mono font-bold text-amber-600 dark:text-amber-400"
          >
            {curve.computedExcessKurtosis >= 0 ? '+' : ''}
            {curve.computedExcessKurtosis.toFixed(2)}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Shape Classification
          </div>
          <div className="text-xs font-semibold text-indigo-700 dark:text-indigo-300 mt-0.5">
            {kurtosisLabel}
          </div>
        </div>
      </div>

      {/* SVG Plot */}
      <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 mb-4">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Skewness and Kurtosis Probability Density Chart"
        >
          {/* Baseline horizontal axis */}
          <line
            x1={padL}
            y1={toY(0)}
            x2={svgW - padR}
            y2={toY(0)}
            stroke="currentColor"
            className="text-slate-300 dark:text-slate-700"
          />

          {/* X-axis ticks */}
          {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((z) => (
            <g key={z}>
              <line
                x1={toX(z)}
                y1={padT}
                x2={toX(z)}
                y2={toY(0)}
                stroke="currentColor"
                className="text-slate-200/70 dark:text-slate-800/70"
                strokeDasharray="2 3"
              />
              <text
                x={toX(z)}
                y={svgH - 12}
                textAnchor="middle"
                className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
              >
                {z === 0 ? '0σ' : `${z > 0 ? '+' : ''}${z}σ`}
              </text>
            </g>
          ))}

          {/* Shaded tail risk (|z| >= 1.96) */}
          {leftTailPts.length >= 2 && (
            <path d={buildAreaPath(leftTailPts)} className="fill-rose-500/25 dark:fill-rose-500/30" />
          )}
          {rightTailPts.length >= 2 && (
            <path d={buildAreaPath(rightTailPts)} className="fill-rose-500/25 dark:fill-rose-500/30" />
          )}

          {/* Dashed Normal N(0,1) Baseline */}
          <path
            d={baselinePath}
            fill="none"
            stroke="currentColor"
            className="text-slate-400 dark:text-slate-500"
            strokeWidth={1.75}
            strokeDasharray="5 4"
          />

          {/* Active Distribution Curve */}
          <path
            d={activePath}
            fill="none"
            stroke="#0284c7"
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {/* Mean, Median, Mode Vertical Markers */}
          {[
            { label: 'Mean', val: curve.mean, color: '#ef4444', yLabel: padT + 10 },
            { label: 'Median', val: curve.median, color: '#f59e0b', yLabel: padT + 24 },
            { label: 'Mode', val: curve.mode, color: '#10b981', yLabel: padT + 38 },
          ].map((m) => {
            const mx = toX(Math.max(xMin, Math.min(xMax, m.val)));
            return (
              <g key={m.label}>
                <line
                  x1={mx}
                  y1={padT}
                  x2={mx}
                  y2={toY(0)}
                  stroke={m.color}
                  strokeWidth={1.75}
                  strokeDasharray="3 2"
                />
                <circle cx={mx} cy={toY(0)} r={3} fill={m.color} />
              </g>
            );
          })}

          {/* Top Legend */}
          <g transform={`translate(${padL + 6}, 14)`}>
            <line x1={0} y1={-3} x2={16} y2={-3} stroke="#0284c7" strokeWidth={2.5} />
            <text x={20} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Active Curve
            </text>

            <line
              x1={96}
              y1={-3}
              x2={112}
              y2={-3}
              stroke="currentColor"
              className="text-slate-400"
              strokeWidth={1.75}
              strokeDasharray="4 3"
            />
            <text x={116} y={0} className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Normal N(0,1)
            </text>

            <circle cx={200} cy={-3} r={3.5} fill="#ef4444" />
            <text x={207} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Mean
            </text>

            <circle cx={248} cy={-3} r={3.5} fill="#f59e0b" />
            <text x={255} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Median
            </text>

            <circle cx={304} cy={-3} r={3.5} fill="#10b981" />
            <text x={311} y={0} className="fill-slate-700 dark:fill-slate-200 text-[10px]">
              Mode
            </text>

            <rect x={356} y={-8} width={10} height={10} rx={2} className="fill-rose-500/35" />
            <text x={370} y={0} className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Tail Risk (|z|≥1.96)
            </text>
          </g>
        </svg>
      </div>

      {/* Ordering Banner + Sliders */}
      <div className="mb-3 px-3 py-2 rounded-lg bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/60 text-xs font-semibold text-indigo-800 dark:text-indigo-200 flex flex-wrap items-center justify-between gap-2">
        <span data-testid="skew-ordering-badge">{orderingLabel}</span>
        <span className="font-mono text-[11px] font-normal text-indigo-700 dark:text-indigo-300">
          Tail mass outside ±1.96σ widens as κ_e rises
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 no-print">
        <label className="block">
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
            <span>Skewness Input (γ₁)</span>
            <span className="font-mono font-semibold">
              {gamma1 >= 0 ? '+' : ''}
              {gamma1.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            aria-label="Skewness Slider"
            data-testid="skew-gamma-slider"
            min={-1.5}
            max={1.5}
            step={0.05}
            value={gamma1}
            onChange={(e) => setGamma1(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>−1.5 (Left Tail)</span>
            <span>0</span>
            <span>+1.5 (Right Tail)</span>
          </div>
        </label>

        <label className="block">
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
            <span>Excess Kurtosis Input (κ_e = Kurtosis − 3)</span>
            <span className="font-mono font-semibold">
              {excessKurtosis >= 0 ? '+' : ''}
              {excessKurtosis.toFixed(2)}
            </span>
          </div>
          <input
            type="range"
            aria-label="Excess Kurtosis Slider"
            data-testid="skew-kurtosis-slider"
            min={-0.8}
            max={2.5}
            step={0.05}
            value={excessKurtosis}
            onChange={(e) => setExcessKurtosis(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
            <span>−0.8 (Platykurtic)</span>
            <span>0 (Normal=3)</span>
            <span>+2.5 (Leptokurtic)</span>
          </div>
        </label>
      </div>
    </div>
  );
}
