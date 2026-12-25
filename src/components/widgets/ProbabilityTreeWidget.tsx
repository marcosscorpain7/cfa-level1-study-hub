import { useMemo, useState } from 'react';
import { computeBayesTree } from '../../utils/math';

interface TreePreset {
  name: string;
  labelA: string;
  labelNotA: string;
  labelB: string;
  labelNotB: string;
  pA: number;
  pBGivenA: number;
  pBGivenNotA: number;
}

const PRESETS: TreePreset[] = [
  {
    name: 'Earnings Beat / Guidance',
    labelA: 'Beat (A)',
    labelNotA: 'Miss (Aᶜ)',
    labelB: 'Raise Guide (B)',
    labelNotB: 'No Raise (Bᶜ)',
    pA: 0.4,
    pBGivenA: 0.8,
    pBGivenNotA: 0.25,
  },
  {
    name: 'Default / Downgrade',
    labelA: 'Default (A)',
    labelNotA: 'Solvent (Aᶜ)',
    labelB: 'Downgrade (B)',
    labelNotB: 'No Cut (Bᶜ)',
    pA: 0.05,
    pBGivenA: 0.85,
    pBGivenNotA: 0.12,
  },
];

export function ProbabilityTreeWidget() {
  const [pA, setPA] = useState(0.4);
  const [pBGivenA, setPBGivenA] = useState(0.8);
  const [pBGivenNotA, setPBGivenNotA] = useState(0.25);
  const [labels, setLabels] = useState({
    labelA: PRESETS[0].labelA,
    labelNotA: PRESETS[0].labelNotA,
    labelB: PRESETS[0].labelB,
    labelNotB: PRESETS[0].labelNotB,
  });

  const tree = useMemo(
    () => computeBayesTree(pA, pBGivenA, pBGivenNotA),
    [pA, pBGivenA, pBGivenNotA]
  );

  const applyPreset = (preset: TreePreset) => {
    setPA(preset.pA);
    setPBGivenA(preset.pBGivenA);
    setPBGivenNotA(preset.pBGivenNotA);
    setLabels({
      labelA: preset.labelA,
      labelNotA: preset.labelNotA,
      labelB: preset.labelB,
      labelNotB: preset.labelNotB,
    });
  };

  const svgW = 660;
  const svgH = 260;

  // Node coordinates
  const root = { x: 48, y: 130 };
  const nodeA = { x: 230, y: 68 };
  const nodeNotA = { x: 230, y: 192 };

  const leafAB = { x: 470, y: 34 };
  const leafANotB = { x: 470, y: 98 };
  const leafNotAB = { x: 470, y: 162 };
  const leafNotANotB = { x: 470, y: 226 };

  return (
    <div
      data-testid="widget-prob-tree"
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300">
            M6 Interactive Lab
          </span>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">
            Probability Tree &amp; Bayes&apos; Theorem Updater
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            See how prior odds <code className="font-mono">P(A)</code> update into posterior odds{' '}
            <code className="font-mono">P(A | B)</code> once new evidence <code className="font-mono">B</code> arrives.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 no-print">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-4">
        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Total Evidence P(B)
          </div>
          <div
            data-testid="bayes-pb-readout"
            className="text-lg font-mono font-bold text-slate-900 dark:text-slate-100"
          >
            {(tree.pB * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            {tree.jointAB.toFixed(4)} + {tree.jointNotAB.toFixed(4)}
          </div>
        </div>

        <div className="rounded-lg bg-sky-50 dark:bg-sky-950/40 p-2.5 border border-sky-200 dark:border-sky-800/70">
          <div className="text-[11px] uppercase tracking-wider text-sky-700 dark:text-sky-300 font-semibold">
            Posterior P(A | B)
          </div>
          <div
            data-testid="bayes-posterior-readout"
            className="text-lg font-mono font-bold text-sky-600 dark:text-sky-400"
          >
            {(tree.pAGivenB * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-sky-700/80 dark:text-sky-300/80">
            Prior P(A): {(tree.pA * 100).toFixed(1)}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Complement P(Aᶜ | B)
          </div>
          <div className="text-lg font-mono font-bold text-amber-600 dark:text-amber-400">
            {(tree.pNotAGivenB * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            Sum = {((tree.pAGivenB + tree.pNotAGivenB) * 100).toFixed(1)}%
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 dark:bg-slate-800/70 p-2.5 border border-slate-200/70 dark:border-slate-700/70">
          <div className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Posterior Lift
          </div>
          <div className="text-lg font-mono font-bold text-emerald-600 dark:text-emerald-400">
            {tree.pA > 0 ? `${(tree.pAGivenB / tree.pA).toFixed(2)}×` : '—'}
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">
            P(A|B) / P(A)
          </div>
        </div>
      </div>

      {/* SVG 2-Stage Tree */}
      <div className="w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-2 mb-4">
        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Bayes Probability Tree Diagram"
        >
          {/* Stage 1 Edges */}
          <line
            x1={root.x}
            y1={root.y}
            x2={nodeA.x}
            y2={nodeA.y}
            stroke="#0284c7"
            strokeWidth={Math.max(1.5, tree.pA * 6)}
          />
          <line
            x1={root.x}
            y1={root.y}
            x2={nodeNotA.x}
            y2={nodeNotA.y}
            stroke="#64748b"
            strokeWidth={Math.max(1.5, tree.pNotA * 6)}
          />

          {/* Stage 2 Edges (from A) */}
          <line
            x1={nodeA.x}
            y1={nodeA.y}
            x2={leafAB.x}
            y2={leafAB.y}
            stroke="#0284c7"
            strokeWidth={Math.max(1.5, tree.pBGivenA * 5)}
          />
          <line
            x1={nodeA.x}
            y1={nodeA.y}
            x2={leafANotB.x}
            y2={leafANotB.y}
            stroke="#94a3b8"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />

          {/* Stage 2 Edges (from A^c) */}
          <line
            x1={nodeNotA.x}
            y1={nodeNotA.y}
            x2={leafNotAB.x}
            y2={leafNotAB.y}
            stroke="#f59e0b"
            strokeWidth={Math.max(1.5, tree.pBGivenNotA * 5)}
          />
          <line
            x1={nodeNotA.x}
            y1={nodeNotA.y}
            x2={leafNotANotB.x}
            y2={leafNotANotB.y}
            stroke="#94a3b8"
            strokeWidth={1.5}
            strokeDasharray="4 3"
          />

          {/* Stage 1 Labels */}
          <text
            x={(root.x + nodeA.x) / 2 - 12}
            y={(root.y + nodeA.y) / 2 - 10}
            className="fill-sky-600 dark:fill-sky-400 text-[11px] font-mono font-bold"
          >
            P(A)={tree.pA.toFixed(2)}
          </text>
          <text
            x={(root.x + nodeNotA.x) / 2 - 14}
            y={(root.y + nodeNotA.y) / 2 + 18}
            className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono font-bold"
          >
            P(Aᶜ)={tree.pNotA.toFixed(2)}
          </text>

          {/* Stage 2 Conditional Labels */}
          <text
            x={(nodeA.x + leafAB.x) / 2 - 20}
            y={(nodeA.y + leafAB.y) / 2 - 8}
            className="fill-sky-600 dark:fill-sky-400 text-[10.5px] font-mono font-semibold"
          >
            P(B|A)={tree.pBGivenA.toFixed(2)}
          </text>
          <text
            x={(nodeA.x + leafANotB.x) / 2 - 20}
            y={(nodeA.y + leafANotB.y) / 2 + 14}
            className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-mono"
          >
            P(Bᶜ|A)={tree.pNotBGivenA.toFixed(2)}
          </text>
          <text
            x={(nodeNotA.x + leafNotAB.x) / 2 - 24}
            y={(nodeNotA.y + leafNotAB.y) / 2 - 8}
            className="fill-amber-600 dark:fill-amber-400 text-[10.5px] font-mono font-semibold"
          >
            P(B|Aᶜ)={tree.pBGivenNotA.toFixed(2)}
          </text>
          <text
            x={(nodeNotA.x + leafNotANotB.x) / 2 - 24}
            y={(nodeNotA.y + leafNotANotB.y) / 2 + 14}
            className="fill-slate-500 dark:fill-slate-400 text-[10.5px] font-mono"
          >
            P(Bᶜ|Aᶜ)={tree.pNotBGivenNotA.toFixed(2)}
          </text>

          {/* Nodes */}
          <circle cx={root.x} cy={root.y} r={8} className="fill-slate-700 dark:fill-slate-200" />
          <text
            x={root.x}
            y={root.y + 22}
            textAnchor="middle"
            className="fill-slate-600 dark:fill-slate-400 text-[10px] font-semibold"
          >
            Start
          </text>

          <g>
            <rect
              x={nodeA.x - 42}
              y={nodeA.y - 13}
              width={84}
              height={26}
              rx={6}
              className="fill-sky-100 dark:fill-sky-900 stroke-sky-500"
              strokeWidth={1.5}
            />
            <text
              x={nodeA.x}
              y={nodeA.y + 4}
              textAnchor="middle"
              className="fill-sky-900 dark:fill-sky-100 text-[10.5px] font-semibold"
            >
              {labels.labelA}
            </text>
          </g>

          <g>
            <rect
              x={nodeNotA.x - 42}
              y={nodeNotA.y - 13}
              width={84}
              height={26}
              rx={6}
              className="fill-slate-200 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600"
              strokeWidth={1.5}
            />
            <text
              x={nodeNotA.x}
              y={nodeNotA.y + 4}
              textAnchor="middle"
              className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold"
            >
              {labels.labelNotA}
            </text>
          </g>

          {/* Joint Probability Leaf Pills */}
          {[
            {
              pt: leafAB,
              title: `${labels.labelB}`,
              joint: `P(A∩B) = ${tree.jointAB.toFixed(4)}`,
              highlight: 'sky',
            },
            {
              pt: leafANotB,
              title: `${labels.labelNotB}`,
              joint: `P(A∩Bᶜ) = ${tree.jointANotB.toFixed(4)}`,
              highlight: 'none',
            },
            {
              pt: leafNotAB,
              title: `${labels.labelB}`,
              joint: `P(Aᶜ∩B) = ${tree.jointNotAB.toFixed(4)}`,
              highlight: 'amber',
            },
            {
              pt: leafNotANotB,
              title: `${labels.labelNotB}`,
              joint: `P(Aᶜ∩Bᶜ) = ${tree.jointNotANotB.toFixed(4)}`,
              highlight: 'none',
            },
          ].map((leaf, idx) => {
            const boxClass =
              leaf.highlight === 'sky'
                ? 'fill-sky-50 dark:fill-sky-950 stroke-sky-500'
                : leaf.highlight === 'amber'
                ? 'fill-amber-50 dark:fill-amber-950 stroke-amber-500'
                : 'fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700';

            return (
              <g key={idx}>
                <rect
                  x={leaf.pt.x - 10}
                  y={leaf.pt.y - 16}
                  width={186}
                  height={32}
                  rx={6}
                  className={boxClass}
                  strokeWidth={leaf.highlight === 'none' ? 1 : 1.75}
                />
                <text
                  x={leaf.pt.x}
                  y={leaf.pt.y - 2}
                  className="fill-slate-700 dark:fill-slate-200 text-[10px] font-semibold"
                >
                  {leaf.title}
                </text>
                <text
                  x={leaf.pt.x}
                  y={leaf.pt.y + 11}
                  className="fill-slate-900 dark:fill-slate-100 text-[10.5px] font-mono font-bold"
                >
                  {leaf.joint}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sliders + TI BA II Plus STO registers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3 no-print">
        <label className="block">
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
            <span>Prior P(A)</span>
            <span className="font-mono font-semibold">{(pA * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            aria-label="Prior Probability P(A)"
            data-testid="bayes-pa-slider"
            min={0.01}
            max={0.99}
            step={0.01}
            value={pA}
            onChange={(e) => setPA(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
            <span>Likelihood P(B | A)</span>
            <span className="font-mono font-semibold">{(pBGivenA * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            aria-label="Conditional Probability P(B given A)"
            data-testid="bayes-pba-slider"
            min={0.01}
            max={0.99}
            step={0.01}
            value={pBGivenA}
            onChange={(e) => setPBGivenA(Number(e.target.value))}
            className="w-full accent-sky-600"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs text-slate-700 dark:text-slate-300 mb-1">
            <span>False Alarm P(B | Aᶜ)</span>
            <span className="font-mono font-semibold">{(pBGivenNotA * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            aria-label="Conditional Probability P(B given not A)"
            data-testid="bayes-pbna-slider"
            min={0.01}
            max={0.99}
            step={0.01}
            value={pBGivenNotA}
            onChange={(e) => setPBGivenNotA(Number(e.target.value))}
            className="w-full accent-amber-600"
          />
        </label>
      </div>

      <div className="rounded-lg bg-slate-50 dark:bg-slate-800/60 px-3 py-2 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/60">
        <strong className="text-slate-800 dark:text-slate-100">TI BA II Plus Registers:</strong>{' '}
        <code className="font-mono">
          {tree.pA.toFixed(2)} × {tree.pBGivenA.toFixed(2)} = {tree.jointAB.toFixed(4)} → STO 1
        </code>{' '}
        |{' '}
        <code className="font-mono">
          {tree.pNotA.toFixed(2)} × {tree.pBGivenNotA.toFixed(2)} = {tree.jointNotAB.toFixed(4)} → STO 2
        </code>{' '}
        |{' '}
        <code className="font-mono font-semibold text-sky-700 dark:text-sky-300">
          RCL 1 ÷ ( RCL 1 + RCL 2 ) = {tree.pAGivenB.toFixed(4)}
        </code>
      </div>
    </div>
  );
}
