import { useMemo, useState } from 'react';
import { normalCdf, normalPdf, roysSafetyFirst } from '../../utils/math';

type ZMode = 'left' | 'right' | 'interval' | 'two-tailed' | 'roys';

const MODE_TABS: Array<{ id: ZMode; label: string }> = [
  { id: 'left', label: 'Left Tail P(Z ≤ z)' },
  { id: 'right', label: 'Right Tail P(Z ≥ z)' },
  { id: 'interval', label: 'Interval P(z₁ ≤ Z ≤ z₂)' },
  { id: 'two-tailed', label: 'Two-Tailed CI' },
  { id: 'roys', label: "Roy's Safety-First" },
];

export function NormalZCurveWidget() {
  const [mode, setMode] = useState<ZMode>('two-tailed');
  const [mu, setMu] = useState(8);
  const [sigma, setSigma] = useState(12);
  const [z, setZ] = useState(1.96);
  const [z1, setZ1] = useState(-1);
  const [z2, setZ2] = useState(1);

  // Roy's Safety-First inputs (%)
  const [expectedReturn, setExpectedReturn] = useState(11);
  const [thresholdReturn, setThresholdReturn] = useState(3);
  const [portfolioSigma, setPortfolioSigma] = useState(10);

  const computed = useMemo(() => {
    const loZ = Math.min(z1, z2);
    const hiZ = Math.max(z1, z2);
    const sf = roysSafetyFirst(expectedReturn, thresholdReturn, portfolioSigma);

    let activeProb = 0;
    let complementProb = 0;
    let headlineLabel = '';
    let xReadout = '';

    if (mode === 'left') {
      activeProb = normalCdf(z);
      complementProb = 1 - activeProb;
      headlineLabel = `P(Z ≤ ${z.toFixed(2)})`;
      xReadout = `X = ${(mu + z * sigma).toFixed(2)}`;
    } else if (mode === 'right') {
      activeProb = 1 - normalCdf(z);
      complementProb = 1 - activeProb;
      headlineLabel = `P(Z ≥ ${z.toFixed(2)})`;
      xReadout = `X = ${(mu + z * sigma).toFixed(2)}`;
    } else if (mode === 'interval') {
      activeProb = normalCdf(hiZ) - normalCdf(loZ);
      complementProb = 1 - activeProb;
      headlineLabel = `P(${loZ.toFixed(2)} ≤ Z ≤ ${hiZ.toFixed(2)})`;
      xReadout = `[${(mu + loZ * sigma).toFixed(1)}, ${(mu + hiZ * sigma).toFixed(1)}]`;
    } else if (mode === 'two-tailed') {
      const absZ = Math.abs(z);
      activeProb = normalCdf(absZ) - normalCdf(-absZ);
      complementProb = 1 - activeProb;
      headlineLabel = `Confidence P(|Z| ≤ ${absZ.toFixed(2)})`;
      xReadout = `±${absZ.toFixed(2)}σ`;
    } else {
      activeProb = sf.shortfallProb;
      complementProb = sf.survivalProb;
      headlineLabel = `Shortfall P(R < ${thresholdReturn.toFixed(1)}%)`;
      xReadout = `SF Ratio = ${Number.isFinite(sf.sfRatio) ? sf.sfRatio.toFixed(3) : '∞'}`;
    }

    return {
      loZ,
      hiZ,
      sf,
      activeProb,
      complementProb,
      headlineLabel,
      xReadout,
    };
  }, [mode, z, z1, z2, mu, sigma, expectedReturn, thresholdReturn, portfolioSigma]);

  // SVG Bell Curve Grid [-3.8, 3.8]
  const svgW = 640;
  const svgH = 245;
  const padL = 32;
  const padR = 32;
  const padT = 28;
  const padB = 42;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const zMin = -3.8;
  const zMax = 3.8;
  const maxPdf = normalPdf(0) * 1.12;

  const toX = (zv: number) => padL + ((zv - zMin) / (zMax - zMin)) * plotW;
  const toY = (pv: number) => padT + plotH - (pv / maxPdf) * plotH;

  const curvePts = useMemo(() => {
    const pts: Array<{ z: number; pdf: number }> = [];
    const n = 190;
    for (let i = 0; i <= n; i++) {
      const zv = zMin + (i / n) * (zMax - zMin);
      pts.push({ z: zv, pdf: normalPdf(zv) });
    }
    return pts;
  }, []);

  const curvePath = curvePts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(p.z).toFixed(1)} ${toY(p.pdf).toFixed(1)}`)
    .join(' ');

  const shadePathBetween = (startZ: number, endZ: number) => {
    const a = Math.max(zMin, startZ);
    const b = Math.min(zMax, endZ);
    if (b <= a) return '';
    const steps = 80;
    const coords: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const zv = a + (i / steps) * (b - a);
      coords.push(`${i === 0 ? 'M' : 'L'} ${toX(zv).toFixed(1)} ${toY(normalPdf(zv)).toFixed(1)}`);
    }
    return `${coords.join(' ')} L ${toX(b).toFixed(1)} ${toY(0).toFixed(1)} L ${toX(a).toFixed(1)} ${toY(0).toFixed(1)} Z`;
  };

  let shadedAreaPath = '';
  let shadedClass = 'fill-sky-500/30 dark:fill-sky-400/30';

  if (mode === 'left') {
    shadedAreaPath = shadePathBetween(zMin, z);
  } else if (mode === 'right') {
    shadedAreaPath = shadePathBetween(z, zMax);
  } else if (mode === 'interval') {
    shadedAreaPath = shadePathBetween(computed.loZ, computed.hiZ);
  } else if (mode === 'two-tailed') {
    const absZ = Math.abs(z);
    shadedAreaPath = shadePathBetween(-absZ, absZ);
  } else {
    const cutZ = Number.isFinite(computed.sf.sfRatio) ? -computed.sf.sfRatio : -4;
    shadedAreaPath = shadePathBetween(zMin, cutZ);
    shadedClass = 'fill-rose-500/35 dark:fill-rose-500/35';
  }

  return (
    <div
      data-testid="widget-normal-z"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-cyan-100 text-cyan-800 dark:bg-cyan-900/50 dark:text-cyan-300">
            M6 &amp; M7 Interactive Lab
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
            Interactive Normal Z-Curve &amp; Roy&apos;s Safety-First Explorer
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            High-precision Normal CDF (<code className="font-mono">|error| &lt; 1.5e-7</code>), empirical 68–95–99.7% rules, and shortfall probability.
          </p>
        </div>
      </div>

      {/* Mode Selector Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-4 no-print">
        {MODE_TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            data-testid={`zcurve-mode-${t.id}`}
            onClick={() => setMode(t.id)}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              mode === t.id
                ? 'bg-sky-600 text-white border-sky-600'
                : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Live Numeric Readout */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {mode === 'roys' ? 'Shortfall Risk' : 'Active Probability'}
          </div>
          <div
            data-testid="zcurve-prob-readout"
            className={`text-lg font-mono font-bold ${
              mode === 'roys'
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-sky-600 dark:text-sky-400'
            }`}
          >
            {(computed.activeProb * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">{computed.headlineLabel}</div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {mode === 'roys' ? 'Safety Survival' : mode === 'two-tailed' ? 'Alpha (2-Tail)' : 'Complement'}
          </div>
          <div className="text-lg font-mono font-bold text-slate-900 dark:text-slate-100">
            {(computed.complementProb * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {mode === 'two-tailed' ? 'Outside ±|z|' : '1 − Active Prob'}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {mode === 'roys' ? "Roy's SF Ratio" : 'Mapped X Value'}
          </div>
          <div
            data-testid="zcurve-secondary-readout"
            className="text-base sm:text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400"
          >
            {mode === 'roys'
              ? Number.isFinite(computed.sf.sfRatio)
                ? computed.sf.sfRatio.toFixed(3)
                : '∞'
              : computed.xReadout}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {mode === 'roys' ? '(E(R) − R_L) / σ_P' : `μ=${mu}, σ=${sigma}`}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            CFA Z-Landmarks
          </div>
          <div className="text-xs font-mono text-slate-700 dark:text-slate-200 mt-0.5 leading-snug">
            90%: ±1.65 · 95%: ±1.96 · 99%: ±2.58
          </div>
        </div>
      </div>

      {/* SVG Bell Curve */}
      <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 mb-4">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Standard Normal Distribution Z-Curve"
        >
          {/* Baseline */}
          <line
            x1={padL}
            y1={toY(0)}
            x2={svgW - padR}
            y2={toY(0)}
            stroke="currentColor"
            className="text-slate-300 dark:text-slate-700"
          />

          {/* Landmark vertical dashed lines: ±1, ±2, ±3 */}
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line
                x1={toX(k)}
                y1={padT + 4}
                x2={toX(k)}
                y2={toY(0)}
                stroke="currentColor"
                className={
                  k === 0
                    ? 'text-slate-400 dark:text-slate-600'
                    : 'text-slate-200 dark:text-slate-800'
                }
                strokeDasharray={k === 0 ? undefined : '3 3'}
              />
              <text
                x={toX(k)}
                y={svgH - 22}
                textAnchor="middle"
                className="fill-slate-600 dark:fill-slate-300 text-[10px] font-mono"
              >
                {k === 0 ? '0' : `${k > 0 ? '+' : ''}${k}σ`}
              </text>
              {mode !== 'roys' && (
                <text
                  x={toX(k)}
                  y={svgH - 9}
                  textAnchor="middle"
                  className="fill-slate-400 dark:fill-slate-500 text-[9px] font-mono"
                >
                  {(mu + k * sigma).toFixed(0)}
                </text>
              )}
            </g>
          ))}

          {/* Shaded Active Probability */}
          {shadedAreaPath && <path d={shadedAreaPath} className={shadedClass} />}

          {/* Normal PDF Curve */}
          <path
            d={curvePath}
            fill="none"
            stroke="#0284c7"
            strokeWidth={2.5}
            strokeLinecap="round"
          />

          {/* Critical CFA Markers 1.65 / 1.96 / 2.58 */}
          {[1.65, 1.96, 2.58].map((crit) => (
            <g key={crit}>
              <line
                x1={toX(crit)}
                y1={toY(normalPdf(crit))}
                x2={toX(crit)}
                y2={toY(0)}
                stroke="#f59e0b"
                strokeWidth={1}
                strokeDasharray="2 2"
              />
              <text
                x={toX(crit)}
                y={padT - 6}
                textAnchor="middle"
                className="fill-amber-600 dark:fill-amber-400 text-[9px] font-mono"
              >
                {crit}
              </text>
            </g>
          ))}

          {/* Active Cut Line(s) */}
          {mode === 'interval' ? (
            <>
              <line
                x1={toX(computed.loZ)}
                y1={padT}
                x2={toX(computed.loZ)}
                y2={toY(0)}
                stroke="#0ea5e9"
                strokeWidth={2}
              />
              <line
                x1={toX(computed.hiZ)}
                y1={padT}
                x2={toX(computed.hiZ)}
                y2={toY(0)}
                stroke="#0ea5e9"
                strokeWidth={2}
              />
            </>
          ) : mode === 'two-tailed' ? (
            <>
              <line
                x1={toX(-Math.abs(z))}
                y1={padT}
                x2={toX(-Math.abs(z))}
                y2={toY(0)}
                stroke="#0ea5e9"
                strokeWidth={2}
              />
              <line
                x1={toX(Math.abs(z))}
                y1={padT}
                x2={toX(Math.abs(z))}
                y2={toY(0)}
                stroke="#0ea5e9"
                strokeWidth={2}
              />
            </>
          ) : mode === 'roys' ? (
            <line
              x1={toX(Math.max(zMin, Math.min(zMax, -computed.sf.sfRatio)))}
              y1={padT}
              x2={toX(Math.max(zMin, Math.min(zMax, -computed.sf.sfRatio)))}
              y2={toY(0)}
              stroke="#e11d48"
              strokeWidth={2}
            />
          ) : (
            <line
              x1={toX(z)}
              y1={padT}
              x2={toX(z)}
              y2={toY(0)}
              stroke="#0ea5e9"
              strokeWidth={2}
            />
          )}
        </svg>
      </div>

      {/* Mode-Specific Controls */}
      <div className="space-y-3 no-print">
        {mode !== 'roys' && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mr-1">
              Quick Z:
            </span>
            {[
              { label: '±1.00 (68%)', val: 1.0 },
              { label: '1.65 (90%)', val: 1.65 },
              { label: '1.96 (95%)', val: 1.96 },
              { label: '2.58 (99%)', val: 2.58 },
              { label: '-1.65', val: -1.65 },
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  if (mode === 'interval') {
                    setZ1(-Math.abs(chip.val));
                    setZ2(Math.abs(chip.val));
                  } else {
                    setZ(chip.val);
                  }
                }}
                className="px-2 py-1 rounded text-[11px] font-mono bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
              >
                {chip.label}
              </button>
            ))}
          </div>
        )}

        {mode === 'roys' ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Expected Return E(R_P)</span>
                <span className="font-mono font-semibold">{expectedReturn.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                aria-label="Expected Return"
                data-testid="roys-expected-slider"
                min={0}
                max={25}
                step={0.5}
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Threshold R_L</span>
                <span className="font-mono font-semibold">{thresholdReturn.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                aria-label="Threshold Return R_L"
                data-testid="roys-threshold-slider"
                min={-10}
                max={15}
                step={0.5}
                value={thresholdReturn}
                onChange={(e) => setThresholdReturn(Number(e.target.value))}
                className="w-full accent-rose-600"
              />
            </label>

            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Portfolio Std Dev (σ_P)</span>
                <span className="font-mono font-semibold">{portfolioSigma.toFixed(1)}%</span>
              </div>
              <input
                type="range"
                aria-label="Portfolio Standard Deviation"
                data-testid="roys-sigma-slider"
                min={1}
                max={35}
                step={0.5}
                value={portfolioSigma}
                onChange={(e) => setPortfolioSigma(Number(e.target.value))}
                className="w-full accent-amber-600"
              />
            </label>
          </div>
        ) : mode === 'interval' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Lower z₁</span>
                <span className="font-mono font-semibold">{z1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Lower Z1"
                data-testid="zcurve-z1-slider"
                min={-3.5}
                max={3.5}
                step={0.05}
                value={z1}
                onChange={(e) => setZ1(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Upper z₂</span>
                <span className="font-mono font-semibold">{z2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Upper Z2"
                data-testid="zcurve-z2-slider"
                min={-3.5}
                max={3.5}
                step={0.05}
                value={z2}
                onChange={(e) => setZ2(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Mean (μ)</span>
                <span className="font-mono font-semibold">{mu}%</span>
              </div>
              <input
                type="range"
                aria-label="Distribution Mean"
                min={-20}
                max={30}
                step={1}
                value={mu}
                onChange={(e) => setMu(Number(e.target.value))}
                className="w-full accent-slate-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Std Dev (σ)</span>
                <span className="font-mono font-semibold">{sigma}%</span>
              </div>
              <input
                type="range"
                aria-label="Distribution Std Dev"
                min={1}
                max={40}
                step={1}
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="w-full accent-slate-600"
              />
            </label>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Z-Score</span>
                <span className="font-mono font-semibold">{z.toFixed(2)}</span>
              </div>
              <input
                type="range"
                aria-label="Z Score Slider"
                data-testid="zcurve-z-slider"
                min={mode === 'two-tailed' ? 0.1 : -3.5}
                max={3.5}
                step={0.01}
                value={mode === 'two-tailed' ? Math.abs(z) : z}
                onChange={(e) => setZ(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Mean (μ)</span>
                <span className="font-mono font-semibold">{mu}%</span>
              </div>
              <input
                type="range"
                aria-label="Distribution Mean"
                min={-20}
                max={30}
                step={1}
                value={mu}
                onChange={(e) => setMu(Number(e.target.value))}
                className="w-full accent-slate-600"
              />
            </label>
            <label className="block">
              <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
                <span>Std Dev (σ)</span>
                <span className="font-mono font-semibold">{sigma}%</span>
              </div>
              <input
                type="range"
                aria-label="Distribution Std Dev"
                min={1}
                max={40}
                step={1}
                value={sigma}
                onChange={(e) => setSigma(Number(e.target.value))}
                className="w-full accent-slate-600"
              />
            </label>
          </div>
        )}
      </div>
    </div>
  );
}
