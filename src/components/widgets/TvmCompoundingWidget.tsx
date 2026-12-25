import { useMemo, useState } from 'react';
import { computeTvm } from '../../utils/math';

const FREQ_OPTIONS: Array<{ label: string; short: string; value: number }> = [
  { label: 'Annual (m=1)', short: 'm=1', value: 1 },
  { label: 'Semi (m=2)', short: 'm=2', value: 2 },
  { label: 'Quarterly (m=4)', short: 'm=4', value: 4 },
  { label: 'Monthly (m=12)', short: 'm=12', value: 12 },
  { label: 'Daily (m=365)', short: 'm=365', value: 365 },
  { label: 'Continuous (∞)', short: 'm=∞', value: Infinity },
];

function formatCurrency(val: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(val);
}

export function TvmCompoundingWidget() {
  const [principal, setPrincipal] = useState(10000);
  const [annualRatePct, setAnnualRatePct] = useState(8);
  const [years, setYears] = useState(5);
  const [compoundingFreq, setCompoundingFreq] = useState<number>(4);
  const [pmt, setPmt] = useState(0);
  const [paymentsPerYear, setPaymentsPerYear] = useState<1 | 12>(1);

  const result = useMemo(
    () =>
      computeTvm({
        principal,
        annualRatePct,
        years,
        compoundingFreq,
        pmt,
        paymentsPerYear,
      }),
    [principal, annualRatePct, years, compoundingFreq, pmt, paymentsPerYear]
  );

  // SVG geometry
  const svgW = 640;
  const svgH = 240;
  const padL = 56;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const maxBalance = Math.max(
    100,
    ...result.timeline.map((pt) => pt.balance),
    principal
  );

  const xForYear = (yr: number) =>
    years <= 0 ? padL : padL + (yr / years) * plotW;
  const yForVal = (val: number) =>
    padT + plotH - (Math.max(0, val) / maxBalance) * plotH;

  const linePath = result.timeline
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${xForYear(pt.year).toFixed(1)} ${yForVal(pt.balance).toFixed(1)}`)
    .join(' ');

  const barStep = result.timeline.length > 1 ? plotW / result.timeline.length : 28;
  const barWidth = Math.max(6, Math.min(26, barStep * 0.56));

  const applyPreset = (
    p: number,
    r: number,
    t: number,
    m: number,
    payment: number,
    k: 1 | 12 = 1
  ) => {
    setPrincipal(p);
    setAnnualRatePct(r);
    setYears(t);
    setCompoundingFreq(m);
    setPmt(payment);
    setPaymentsPerYear(k);
  };

  return (
    <div
      data-testid="widget-tvm"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-sky-100 text-sky-800 dark:bg-sky-900/50 dark:text-sky-300">
            M1 &amp; M4 Interactive Lab
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
            Compounding Frequency &amp; TVM Growth Timeline
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Compare discrete compounding (<code className="font-mono">m</code>) against continuous compounding (<code className="font-mono">e^r − 1</code>) and periodic PMT cash flows.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 no-print">
          <button
            type="button"
            onClick={() => applyPreset(10000, 8, 5, 4, 0, 1)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            Quarterly 8%
          </button>
          <button
            type="button"
            onClick={() => applyPreset(10000, 8, 10, Infinity, 0, 1)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            Continuous m=∞
          </button>
          <button
            type="button"
            onClick={() => applyPreset(5000, 7, 10, 12, 500, 12)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            Monthly Savings
          </button>
          <button
            type="button"
            onClick={() => applyPreset(10000, 0, 5, 12, 1000, 1)}
            className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
          >
            0% Rate Guard
          </button>
        </div>
      </div>

      {/* KPI Readout Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Effective Annual Rate
          </div>
          <div
            data-testid="tvm-ear-readout"
            className="text-lg font-bold font-mono text-sky-600 dark:text-sky-400"
          >
            {result.earPct.toFixed(4)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {result.isContinuous ? 'Continuous e^r − 1' : `Nominal ${annualRatePct.toFixed(2)}%`}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Future Value (FV)
          </div>
          <div
            data-testid="tvm-fv-readout"
            className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400"
          >
            {formatCurrency(result.fvTotal)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            at T = {years} yr{years === 1 ? '' : 's'}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Interest Compounded
          </div>
          <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
            {formatCurrency(result.totalInterest)}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Contrib: {formatCurrency(result.totalContributed)}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            vs Continuous Delta
          </div>
          <div className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400">
            +{(result.earDeltaPct * 100).toFixed(2)} bps
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            e^r−1 = {result.continuousEarPct.toFixed(4)}%
          </div>
        </div>
      </div>

      {/* SVG Timeline Chart */}
      <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 mb-4">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block"
          role="img"
          aria-label="TVM Compounding Timeline Chart"
        >
          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
            const val = maxBalance * frac;
            const y = yForVal(val);
            return (
              <g key={frac}>
                <line
                  x1={padL}
                  y1={y}
                  x2={svgW - padR}
                  y2={y}
                  stroke="currentColor"
                  className="text-slate-200 dark:text-slate-800"
                  strokeDasharray={frac === 0 ? undefined : '3 3'}
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                >
                  {val >= 1000 ? `$${(val / 1000).toFixed(val >= 10000 ? 0 : 1)}k` : `$${val.toFixed(0)}`}
                </text>
              </g>
            );
          })}

          {/* Stacked bars: Principal Contributed + Compounding Interest */}
          {result.timeline.map((pt, idx) => {
            const cx = xForYear(pt.year);
            const contribH = (Math.max(0, pt.principalContributed) / maxBalance) * plotH;
            const totalH = (Math.max(0, pt.balance) / maxBalance) * plotH;
            const interestH = Math.max(0, totalH - contribH);
            const barX = Math.max(padL, Math.min(svgW - padR - barWidth, cx - barWidth / 2));

            const showLabel =
              result.timeline.length <= 12 ||
              idx === 0 ||
              idx === result.timeline.length - 1 ||
              idx % Math.ceil(result.timeline.length / 8) === 0;

            return (
              <g key={pt.year}>
                <rect
                  x={barX}
                  y={padT + plotH - contribH}
                  width={barWidth}
                  height={contribH}
                  rx={2}
                  className="fill-sky-500/80 dark:fill-sky-500/75"
                />
                <rect
                  x={barX}
                  y={padT + plotH - totalH}
                  width={barWidth}
                  height={interestH}
                  rx={2}
                  className="fill-emerald-500/85 dark:fill-emerald-400/80"
                />
                {showLabel && (
                  <text
                    x={cx}
                    y={svgH - 12}
                    textAnchor="middle"
                    className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono"
                  >
                    t={pt.year}
                  </text>
                )}
              </g>
            );
          })}

          {/* Balance Trajectory Curve */}
          <path
            d={linePath}
            fill="none"
            stroke="#0ea5e9"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Key endpoint node */}
          {result.timeline.length > 0 && (() => {
            const last = result.timeline[result.timeline.length - 1];
            const lx = xForYear(last.year);
            const ly = yForVal(last.balance);
            return (
              <g>
                <circle cx={lx} cy={ly} r={4.5} className="fill-emerald-500 stroke-white dark:stroke-slate-900" strokeWidth={2} />
                <text
                  x={Math.min(svgW - padR - 4, lx - 6)}
                  y={Math.max(padT + 10, ly - 9)}
                  textAnchor="end"
                  className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-bold font-mono"
                >
                  FV {formatCurrency(last.balance)}
                </text>
              </g>
            );
          })()}

          {/* Legend */}
          <g transform={`translate(${padL + 8}, 12)`}>
            <rect x={0} y={-8} width={10} height={10} rx={2} className="fill-sky-500/80" />
            <text x={14} y={0} className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              Principal + PMT
            </text>
            <rect x={108} y={-8} width={10} height={10} rx={2} className="fill-emerald-500/85" />
            <text x={122} y={0} className="fill-slate-600 dark:fill-slate-300 text-[10px]">
              Compounded Interest
            </text>
          </g>
        </svg>
      </div>

      {/* Controls */}
      <div className="space-y-3 no-print">
        <div>
          <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
            Compounding Frequency (<code className="font-mono">m</code>)
          </div>
          <div className="flex flex-wrap gap-1.5">
            {FREQ_OPTIONS.map((opt) => {
              const active =
                (!Number.isFinite(opt.value) && !Number.isFinite(compoundingFreq)) ||
                opt.value === compoundingFreq;
              return (
                <button
                  key={opt.short}
                  type="button"
                  data-testid={`tvm-freq-${opt.short}`}
                  onClick={() => setCompoundingFreq(opt.value)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                    active
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <label className="block">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>Principal (PV)</span>
              <span className="font-mono font-semibold">{formatCurrency(principal)}</span>
            </div>
            <input
              type="range"
              aria-label="Principal PV"
              data-testid="tvm-principal-slider"
              min={1000}
              max={50000}
              step={500}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>Stated Rate (r_s)</span>
              <span className="font-mono font-semibold">{annualRatePct.toFixed(2)}%</span>
            </div>
            <input
              type="range"
              aria-label="Stated Annual Rate"
              data-testid="tvm-rate-slider"
              min={0}
              max={20}
              step={0.25}
              value={annualRatePct}
              onChange={(e) => setAnnualRatePct(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>

          <label className="block">
            <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>Horizon (T Years)</span>
              <span className="font-mono font-semibold">{years} yrs</span>
            </div>
            <input
              type="range"
              aria-label="Horizon Years"
              data-testid="tvm-years-slider"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </label>

          <label className="block">
            <div className="flex justify-between items-center text-xs text-slate-700 dark:text-slate-300 mb-1">
              <span>
                PMT ({paymentsPerYear === 1 ? 'Annual' : 'Monthly'})
              </span>
              <span className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaymentsPerYear(paymentsPerYear === 1 ? 12 : 1)}
                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono border border-slate-300 dark:border-slate-700"
                >
                  k={paymentsPerYear}
                </button>
                <span className="font-mono font-semibold">{formatCurrency(pmt)}</span>
              </span>
            </div>
            <input
              type="range"
              aria-label="Periodic Payment PMT"
              data-testid="tvm-pmt-slider"
              min={0}
              max={5000}
              step={100}
              value={pmt}
              onChange={(e) => setPmt(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </label>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2">
          <span>
            <strong className="text-slate-800 dark:text-slate-100">TI BA II Plus ICONV:</strong>{' '}
            <code className="font-mono">2ND [ICONV]</code> → <code className="font-mono">NOM={annualRatePct.toFixed(2)}</code> →{' '}
            <code className="font-mono">C/Y={result.isContinuous ? '∞ (use e^r - 1)' : compoundingFreq}</code> → <code className="font-mono">EFF CPT = {result.earPct.toFixed(4)}%</code>
          </span>
        </div>
      </div>
    </div>
  );
}
