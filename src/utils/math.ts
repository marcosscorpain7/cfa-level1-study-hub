export interface TvmParams {
  principal: number;
  annualRatePct: number; // Stated annual rate r_s in percent (e.g. 8 for 8%)
  years: number;
  compoundingFreq: number; // 1, 2, 4, 12, 365, or Infinity for continuous
  pmt?: number; // Periodic payment at end of each payment period
  paymentsPerYear?: number; // k payments per year (default 1)
}

export interface TvmTimelinePoint {
  year: number;
  balance: number;
  principalContributed: number;
  interestEarned: number;
}

export interface TvmResult {
  ear: number;
  earPct: number;
  continuousEar: number;
  continuousEarPct: number;
  earDeltaPct: number;
  effectivePeriodRate: number;
  fvPrincipal: number;
  fvAnnuity: number;
  fvTotal: number;
  totalContributed: number;
  totalInterest: number;
  isContinuous: boolean;
  isZeroRate: boolean;
  timeline: TvmTimelinePoint[];
}

export function computeTvm(params: TvmParams): TvmResult {
  const {
    principal,
    annualRatePct,
    years,
    compoundingFreq,
    pmt = 0,
    paymentsPerYear = 1,
  } = params;

  const r = annualRatePct / 100;
  const T = Math.max(0, years);
  const k = Math.max(1, paymentsPerYear);
  const isContinuous = !Number.isFinite(compoundingFreq) || compoundingFreq <= 0;
  const isZeroRate = Math.abs(r) < 1e-12;

  let ear = 0;
  let continuousEar = 0;
  let effectivePeriodRate = 0;

  if (!isZeroRate) {
    continuousEar = Math.exp(r) - 1;
    if (isContinuous) {
      ear = continuousEar;
      effectivePeriodRate = Math.exp(r / k) - 1;
    } else {
      const m = compoundingFreq;
      ear = Math.pow(1 + r / m, m) - 1;
      effectivePeriodRate = Math.pow(1 + ear, 1 / k) - 1;
    }
  }

  const fvAtYear = (t: number): { fvP: number; fvA: number; total: number; contributed: number } => {
    const contributed = principal + pmt * k * t;
    if (isZeroRate) {
      const fvP = principal;
      const fvA = pmt * k * t;
      return { fvP, fvA, total: fvP + fvA, contributed };
    }

    const fvP = isContinuous
      ? principal * Math.exp(r * t)
      : principal * Math.pow(1 + r / compoundingFreq, compoundingFreq * t);

    let fvA = 0;
    if (Math.abs(pmt) > 0 && t > 0) {
      if (Math.abs(effectivePeriodRate) < 1e-12) {
        fvA = pmt * k * t;
      } else {
        fvA = pmt * ((Math.pow(1 + effectivePeriodRate, k * t) - 1) / effectivePeriodRate);
      }
    }

    return { fvP, fvA, total: fvP + fvA, contributed };
  };

  const finalState = fvAtYear(T);

  const wholeYears = Math.floor(T);
  const timeline: TvmTimelinePoint[] = [];
  for (let yr = 0; yr <= wholeYears; yr++) {
    const st = fvAtYear(yr);
    timeline.push({
      year: yr,
      balance: st.total,
      principalContributed: st.contributed,
      interestEarned: st.total - st.contributed,
    });
  }
  if (T - wholeYears > 1e-6) {
    timeline.push({
      year: T,
      balance: finalState.total,
      principalContributed: finalState.contributed,
      interestEarned: finalState.total - finalState.contributed,
    });
  }

  return {
    ear,
    earPct: ear * 100,
    continuousEar,
    continuousEarPct: continuousEar * 100,
    earDeltaPct: (continuousEar - ear) * 100,
    effectivePeriodRate,
    fvPrincipal: finalState.fvP,
    fvAnnuity: finalState.fvA,
    fvTotal: finalState.total,
    totalContributed: finalState.contributed,
    totalInterest: finalState.total - finalState.contributed,
    isContinuous,
    isZeroRate,
    timeline,
  };
}

export interface DistributionPoint {
  x: number;
  pdf: number;
  normalPdf: number;
}

export interface SkewKurtosisResult {
  points: DistributionPoint[];
  mean: number;
  median: number;
  mode: number;
  stdDev: number;
  computedSkewness: number;
  computedExcessKurtosis: number;
  minPdf: number;
  maxPdf: number;
}

function asinh(x: number): number {
  return Math.log(x + Math.sqrt(x * x + 1));
}

/**
 * Generates a strictly positive PDF via the standardized Jones-Pewsey Sinh-Arcsinh
 * transformation Y = sinh((asinh(Z) + epsilon) / delta), standardized to W = (Y - mu_Y)/sigma_Y.
 * Guaranteed f(x) > 0 for all x across gamma1 in [-1.5, +1.5] and excessKurtosis in [-0.8, +2.5].
 */
export function computeSkewKurtosisCurve(
  gamma1: number,
  excessKurtosis: number,
  options?: { xMin?: number; xMax?: number; numPoints?: number }
): SkewKurtosisResult {
  const clampedGamma = Math.max(-1.5, Math.min(1.5, gamma1));
  const clampedKurt = Math.max(-0.8, Math.min(2.5, excessKurtosis));

  // Smooth parameter mapping: gamma1=0, kappa=0 => epsilon=0, delta=1 (exact N(0,1))
  const epsilon = 0.42 * clampedGamma;
  const delta = Math.max(0.48, Math.exp(-0.2 * clampedKurt));

  // Integrate over a wide internal grid [-9, 9] so moments are accurate even for heavy tails
  const rawMin = -9;
  const rawMax = 9;
  const rawSteps = 720;
  const rawDx = (rawMax - rawMin) / rawSteps;
  const invSqrt2Pi = 1 / Math.sqrt(2 * Math.PI);

  const rawDensity = (y: number): number => {
    const u = Math.sinh(delta * asinh(y) - epsilon);
    const jac = (delta * Math.cosh(delta * asinh(y) - epsilon)) / Math.sqrt(1 + y * y);
    return invSqrt2Pi * Math.exp(-0.5 * u * u) * jac;
  };

  const rawXs: number[] = [];
  const rawPdfs: number[] = [];
  let area = 0;
  for (let i = 0; i <= rawSteps; i++) {
    const y = rawMin + i * rawDx;
    const p = rawDensity(y);
    rawXs.push(y);
    rawPdfs.push(p);
    const weight = i === 0 || i === rawSteps ? 0.5 : 1;
    area += weight * p * rawDx;
  }

  const normFactor = area > 0 ? area : 1;
  let muY = 0;
  for (let i = 0; i <= rawSteps; i++) {
    rawPdfs[i] /= normFactor;
    const weight = i === 0 || i === rawSteps ? 0.5 : 1;
    muY += weight * rawXs[i] * rawPdfs[i] * rawDx;
  }

  let varY = 0;
  for (let i = 0; i <= rawSteps; i++) {
    const weight = i === 0 || i === rawSteps ? 0.5 : 1;
    const d = rawXs[i] - muY;
    varY += weight * d * d * rawPdfs[i] * rawDx;
  }
  const sigmaY = Math.sqrt(Math.max(1e-8, varY));

  // Display grid in standardized coordinates W = (Y - muY) / sigmaY
  const xMin = options?.xMin ?? -4.2;
  const xMax = options?.xMax ?? 4.2;
  const numPoints = options?.numPoints ?? 169;
  const dx = (xMax - xMin) / (numPoints - 1);

  const rawPoints: Array<{ x: number; pdf: number; normalPdf: number }> = [];
  let displayArea = 0;
  for (let i = 0; i < numPoints; i++) {
    const x = xMin + i * dx;
    const y = muY + sigmaY * x;
    // Strictly positive floor (even at extreme tails under IEEE-754 underflow, keep > 0)
    const p = Math.max(1e-18, sigmaY * (rawDensity(y) / normFactor));
    rawPoints.push({
      x,
      pdf: p,
      normalPdf: normalPdf(x),
    });
  }

  // Also compute moments & median/mode on full wide standardized grid [-8, 8] for accuracy
  const wideMin = -8;
  const wideMax = 8;
  const wideSteps = 800;
  const wideDx = (wideMax - wideMin) / wideSteps;
  const wideXs: number[] = [];
  const widePdfs: number[] = [];
  let wideArea = 0;

  for (let i = 0; i <= wideSteps; i++) {
    const x = wideMin + i * wideDx;
    const y = muY + sigmaY * x;
    const p = Math.max(1e-18, sigmaY * (rawDensity(y) / normFactor));
    wideXs.push(x);
    widePdfs.push(p);
    const weight = i === 0 || i === wideSteps ? 0.5 : 1;
    wideArea += weight * p * wideDx;
  }

  for (let i = 0; i <= wideSteps; i++) {
    widePdfs[i] /= wideArea;
  }
  for (let i = 0; i < numPoints; i++) {
    rawPoints[i].pdf /= wideArea;
    const weight = i === 0 || i === numPoints - 1 ? 0.5 : 1;
    displayArea += weight * rawPoints[i].pdf * dx;
  }
  void displayArea;

  let mean = 0;
  let variance = 0;
  let m3 = 0;
  let m4 = 0;
  let cumCdf = 0;
  let median = 0;
  let medianFound = false;
  let mode = 0;
  let maxWidePdf = -1;

  for (let i = 0; i <= wideSteps; i++) {
    const w = i === 0 || i === wideSteps ? 0.5 : 1;
    const p = widePdfs[i];
    const x = wideXs[i];
    mean += w * x * p * wideDx;
    if (p > maxWidePdf) {
      maxWidePdf = p;
      mode = x;
    }
    if (i > 0) {
      const prevCdf = cumCdf;
      cumCdf += 0.5 * (widePdfs[i - 1] + p) * wideDx;
      if (!medianFound && cumCdf >= 0.5) {
        const frac = (0.5 - prevCdf) / Math.max(1e-15, cumCdf - prevCdf);
        median = wideXs[i - 1] + frac * wideDx;
        medianFound = true;
      }
    }
  }

  // Refine mode via local quadratic interpolation around grid peak
  const peakIdx = widePdfs.indexOf(maxWidePdf);
  if (peakIdx > 0 && peakIdx < wideSteps) {
    const y1 = widePdfs[peakIdx - 1];
    const y2 = widePdfs[peakIdx];
    const y3 = widePdfs[peakIdx + 1];
    const denom = y1 - 2 * y2 + y3;
    if (Math.abs(denom) > 1e-15) {
      const shift = (0.5 * (y1 - y3)) / denom;
      mode = wideXs[peakIdx] + Math.max(-1, Math.min(1, shift)) * wideDx;
    }
  }

  for (let i = 0; i <= wideSteps; i++) {
    const w = i === 0 || i === wideSteps ? 0.5 : 1;
    const d = wideXs[i] - mean;
    const p = widePdfs[i];
    variance += w * d * d * p * wideDx;
    m3 += w * d * d * d * p * wideDx;
    m4 += w * d * d * d * d * p * wideDx;
  }

  const stdDev = Math.sqrt(Math.max(1e-12, variance));
  const computedSkewness = m3 / Math.pow(stdDev, 3);
  const computedExcessKurtosis = m4 / Math.pow(stdDev, 4) - 3;

  let minPdf = Infinity;
  let maxPdf = -Infinity;
  for (const pt of rawPoints) {
    if (pt.pdf < minPdf) minPdf = pt.pdf;
    if (pt.pdf > maxPdf) maxPdf = pt.pdf;
  }

  return {
    points: rawPoints,
    mean,
    median,
    mode,
    stdDev,
    computedSkewness,
    computedExcessKurtosis,
    minPdf,
    maxPdf,
  };
}

export interface BayesTreeResult {
  pA: number;
  pNotA: number;
  pBGivenA: number;
  pNotBGivenA: number;
  pBGivenNotA: number;
  pNotBGivenNotA: number;
  jointAB: number;
  jointANotB: number;
  jointNotAB: number;
  jointNotANotB: number;
  pB: number;
  pNotB: number;
  pAGivenB: number;
  pNotAGivenB: number;
  pAGivenNotB: number;
  pNotAGivenNotB: number;
}

export function computeBayesTree(
  pAInput: number,
  pBGivenAInput: number,
  pBGivenNotAInput: number
): BayesTreeResult {
  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const pA = clamp01(pAInput);
  const pNotA = 1 - pA;
  const pBGivenA = clamp01(pBGivenAInput);
  const pNotBGivenA = 1 - pBGivenA;
  const pBGivenNotA = clamp01(pBGivenNotAInput);
  const pNotBGivenNotA = 1 - pBGivenNotA;

  const jointAB = pA * pBGivenA;
  const jointANotB = pA * pNotBGivenA;
  const jointNotAB = pNotA * pBGivenNotA;
  const jointNotANotB = pNotA * pNotBGivenNotA;

  const pB = jointAB + jointNotAB;
  const pNotB = jointANotB + jointNotANotB;

  const pAGivenB = pB > 1e-15 ? jointAB / pB : 0;
  const pNotAGivenB = pB > 1e-15 ? jointNotAB / pB : 0;
  const pAGivenNotB = pNotB > 1e-15 ? jointANotB / pNotB : 0;
  const pNotAGivenNotB = pNotB > 1e-15 ? jointNotANotB / pNotB : 0;

  return {
    pA,
    pNotA,
    pBGivenA,
    pNotBGivenA,
    pBGivenNotA,
    pNotBGivenNotA,
    jointAB,
    jointANotB,
    jointNotAB,
    jointNotANotB,
    pB,
    pNotB,
    pAGivenB,
    pNotAGivenB,
    pAGivenNotB,
    pNotAGivenNotB,
  };
}

export function normalPdf(z: number): number {
  return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
}

/**
 * Standard normal CDF Phi(z) using Abramowitz & Stegun formula 7.1.26 (|error| < 1.5e-7).
 */
export function normalCdf(z: number): number {
  if (!Number.isFinite(z)) {
    return z > 0 ? 1 : 0;
  }
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const erf = 1 - (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

export interface RoysSafetyFirstResult {
  sfRatio: number;
  shortfallProb: number;
  survivalProb: number;
}

export function roysSafetyFirst(
  expectedReturn: number,
  thresholdReturn: number,
  stdDev: number
): RoysSafetyFirstResult {
  if (stdDev <= 1e-12) {
    const diff = expectedReturn - thresholdReturn;
    if (Math.abs(diff) <= 1e-12) {
      return { sfRatio: 0, shortfallProb: 0.5, survivalProb: 0.5 };
    }
    return diff > 0
      ? { sfRatio: Infinity, shortfallProb: 0, survivalProb: 1 }
      : { sfRatio: -Infinity, shortfallProb: 1, survivalProb: 0 };
  }
  const sfRatio = (expectedReturn - thresholdReturn) / stdDev;
  const shortfallProb = normalCdf(-sfRatio);
  return {
    sfRatio,
    shortfallProb,
    survivalProb: 1 - shortfallProb,
  };
}

export interface TwoAssetParams {
  expectedReturnA: number;
  stdDevA: number;
  expectedReturnB: number;
  stdDevB: number;
  correlation: number;
  riskFreeRate: number;
  steps?: number;
}

export interface FrontierPoint {
  wA: number;
  wB: number;
  expectedReturn: number;
  stdDev: number;
  sharpeRatio: number;
  weightedAvgStdDev: number;
  diversificationBenefit: number;
  isEfficient: boolean;
}

export interface GmvpAndSharpeResult {
  gmvp: FrontierPoint;
  optimalSharpe: FrontierPoint;
  hasPositiveSharpe: boolean;
  statusNote: string;
  denominatorGuardTriggered: boolean;
}

export function evaluateTwoAssetPortfolio(wAInput: number, params: TwoAssetParams): FrontierPoint {
  const wA = Math.max(0, Math.min(1, wAInput));
  const wB = 1 - wA;
  const { expectedReturnA, stdDevA, expectedReturnB, stdDevB, correlation, riskFreeRate } = params;
  const rho = Math.max(-1, Math.min(1, correlation));

  const expectedReturn = wA * expectedReturnA + wB * expectedReturnB;
  const variance = Math.max(
    0,
    wA * wA * stdDevA * stdDevA +
      wB * wB * stdDevB * stdDevB +
      2 * wA * wB * rho * stdDevA * stdDevB
  );
  const stdDev = Math.sqrt(variance);
  const excess = expectedReturn - riskFreeRate;
  const sharpeRatio =
    stdDev > 1e-10 ? excess / stdDev : excess > 1e-10 ? Infinity : excess < -1e-10 ? -Infinity : 0;
  const weightedAvgStdDev = wA * stdDevA + wB * stdDevB;
  const diversificationBenefit = Math.max(0, weightedAvgStdDev - stdDev);

  return {
    wA,
    wB,
    expectedReturn,
    stdDev,
    sharpeRatio,
    weightedAvgStdDev,
    diversificationBenefit,
    isEfficient: true,
  };
}

export function computeGmvpAndOptimalSharpe(params: TwoAssetParams): GmvpAndSharpeResult {
  const { expectedReturnA, stdDevA, expectedReturnB, stdDevB, correlation, riskFreeRate } = params;
  const rho = Math.max(-1, Math.min(1, correlation));

  const D = stdDevA * stdDevA + stdDevB * stdDevB - 2 * rho * stdDevA * stdDevB;
  let denominatorGuardTriggered = false;
  let gmvpWa = 0.5;

  if (Math.abs(D) < 1e-10) {
    denominatorGuardTriggered = true;
    if (Math.abs(stdDevA - stdDevB) < 1e-10) {
      gmvpWa = 0.5;
    } else {
      gmvpWa = stdDevA < stdDevB ? 1 : 0;
    }
  } else {
    const rawWa = (stdDevB * stdDevB - rho * stdDevA * stdDevB) / D;
    gmvpWa = Math.max(0, Math.min(1, rawWa));
  }

  const gmvp = evaluateTwoAssetPortfolio(gmvpWa, params);

  const maxAssetReturn = Math.max(expectedReturnA, expectedReturnB);
  const hasPositiveSharpe = maxAssetReturn > riskFreeRate + 1e-12;

  let optimalSharpe: FrontierPoint;
  let statusNote = 'Optimal risky portfolio maximizes the Capital Allocation Line (CAL) slope.';

  if (!hasPositiveSharpe) {
    const maxReturnWa =
      Math.abs(expectedReturnA - expectedReturnB) < 1e-12
        ? gmvpWa
        : expectedReturnA > expectedReturnB
        ? 1
        : 0;
    optimalSharpe = evaluateTwoAssetPortfolio(maxReturnWa, params);
    statusNote = 'No positive Sharpe above R_f';
  } else {
    // Grid search + golden-section refinement over feasible wA in [0, 1]
    const gridN = 1000;
    let bestW = gmvpWa;
    let bestSharpe = -Infinity;

    for (let i = 0; i <= gridN; i++) {
      const w = i / gridN;
      const pt = evaluateTwoAssetPortfolio(w, params);
      if (pt.sharpeRatio > bestSharpe) {
        bestSharpe = pt.sharpeRatio;
        bestW = w;
      }
    }

    // Also check exact zero-variance hedge weight when rho == -1
    if (Math.abs(rho + 1) < 1e-9 && stdDevA + stdDevB > 1e-12) {
      const hedgeW = stdDevB / (stdDevA + stdDevB);
      const hedgePt = evaluateTwoAssetPortfolio(hedgeW, params);
      if (hedgePt.sharpeRatio >= bestSharpe) {
        bestSharpe = hedgePt.sharpeRatio;
        bestW = hedgeW;
      }
    }

    // Golden-section search in [max(0, bestW - 1/gridN), min(1, bestW + 1/gridN)]
    let lo = Math.max(0, bestW - 1 / gridN);
    let hi = Math.min(1, bestW + 1 / gridN);
    const phi = (Math.sqrt(5) - 1) / 2;
    for (let iter = 0; iter < 40; iter++) {
      const c = hi - phi * (hi - lo);
      const d = lo + phi * (hi - lo);
      const fc = evaluateTwoAssetPortfolio(c, params).sharpeRatio;
      const fd = evaluateTwoAssetPortfolio(d, params).sharpeRatio;
      if (fc >= fd) {
        hi = d;
      } else {
        lo = c;
      }
    }
    const refinedW = 0.5 * (lo + hi);
    const refinedPt = evaluateTwoAssetPortfolio(refinedW, params);
    optimalSharpe = refinedPt.sharpeRatio >= bestSharpe ? refinedPt : evaluateTwoAssetPortfolio(bestW, params);
    optimalSharpe = {
      ...optimalSharpe,
      isEfficient: optimalSharpe.expectedReturn >= gmvp.expectedReturn - 1e-9,
    };
  }

  return {
    gmvp,
    optimalSharpe,
    hasPositiveSharpe,
    statusNote,
    denominatorGuardTriggered,
  };
}

export function computeTwoAssetFrontier(params: TwoAssetParams): {
  points: FrontierPoint[];
  gmvp: FrontierPoint;
  optimalSharpe: FrontierPoint;
  hasPositiveSharpe: boolean;
  statusNote: string;
} {
  const steps = Math.max(10, params.steps ?? 100);
  const { gmvp, optimalSharpe, hasPositiveSharpe, statusNote } =
    computeGmvpAndOptimalSharpe(params);

  const points: FrontierPoint[] = [];
  for (let i = 0; i <= steps; i++) {
    const wA = i / steps;
    const pt = evaluateTwoAssetPortfolio(wA, params);
    points.push({
      ...pt,
      isEfficient: pt.expectedReturn >= gmvp.expectedReturn - 1e-9,
    });
  }

  return {
    points,
    gmvp,
    optimalSharpe,
    hasPositiveSharpe,
    statusNote,
  };
}
