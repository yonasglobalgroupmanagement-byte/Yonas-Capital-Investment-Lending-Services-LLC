export interface EligibilityProgramInput {
  id: string;
  name: string;
  categoryCode: string;
  categoryLabel: string;
  description: string;
  ctaText: string;
  minCreditScore: number;
  maxLoanAmount: number;
  minLoanAmount: number;
  eligiblePropertyTypes: string[];
  borrowerTags: string[];
  bestFor: string;
  highlights: string[];
}

export interface ApprovalAssessment<T extends EligibilityProgramInput = EligibilityProgramInput> {
  program: T;
  probability: number;
  tierLabel: string;
  tierTone: "emerald" | "gold" | "amber" | "rose";
  creditScoreFit: number;
  propertyFit: number;
  loanSizeFit: number;
  isFullyEligible: boolean;
  underwritingNote: string;
  improvementTip: string;
}

const PROGRAM_CONDITION_NOTES: Record<string, string> = {
  "prog-va": "Assumes eligible U.S. military service / valid Certificate of Eligibility (COE).",
  "prog-usda": "Subject to USDA eligible rural/suburban property map and household income caps.",
  "prog-fha-203k": "Requires HUD-approved renovation scope and licensed contractor bid.",
  "prog-one-time-close": "Requires builder approval, fixed-price contract, and plans/specs review.",
  "prog-dscr": "Final approval anchored on property rent-to-PITIA DSCR ratio (typically >= 1.00x).",
  "prog-bank-statement": "Underwritten on 12-24 months of verifiable personal or business bank deposits.",
  "prog-asset-depletion": "Requires verifiable seasoned liquid or retirement account balances.",
  "prog-itin": "Designed for IRS ITIN holders with documented U.S. tax or bank deposit history.",
  "prog-foreign-national": "Requires valid passport/visa and verifiable international asset reserves.",
  "prog-sba": "Requires >= 51% owner-occupancy for commercial real estate and 2-year operating history."
};

export function computeApprovalAssessment<T extends EligibilityProgramInput>(
  program: T,
  effectiveScore: number,
  noFicoMode: boolean,
  propertyType: string,
  loanAmount: number,
  borrowerProfile: string
): ApprovalAssessment<T> | null {
  const propIndex = program.eligiblePropertyTypes.indexOf(propertyType);
  if (propIndex === -1) {
    return null;
  }

  // 1. Property Alignment Score (30% weight)
  const propertyFit = propIndex === 0 ? 98 : propIndex === 1 ? 90 : 84;

  // 2. Credit Margin Score (45% weight)
  const creditDelta = effectiveScore - program.minCreditScore;
  let creditScoreFit: number;
  let meetsCredit = effectiveScore >= program.minCreditScore;

  if (noFicoMode) {
    if (program.minCreditScore <= 300) {
      creditScoreFit = 92;
      meetsCredit = true;
    } else if (program.id === "prog-itin" || program.id === "prog-hard-money") {
      creditScoreFit = 68;
      meetsCredit = false;
    } else {
      creditScoreFit = 28;
      meetsCredit = false;
    }
  } else if (creditDelta < 0) {
    creditScoreFit = Math.max(18, Math.round(56 + creditDelta * 0.75));
  } else if (creditDelta < 20) {
    creditScoreFit = Math.round(72 + creditDelta * 0.4);
  } else if (creditDelta < 60) {
    creditScoreFit = Math.round(80 + (creditDelta - 20) * 0.22);
  } else if (creditDelta < 120) {
    creditScoreFit = Math.round(89 + (creditDelta - 60) * 0.13);
  } else {
    creditScoreFit = Math.min(98, Math.round(97 + (creditDelta - 120) * 0.02));
  }

  // 3. Loan Sizing Comfort Score (25% weight)
  const meetsAmount =
    loanAmount >= program.minLoanAmount && loanAmount <= program.maxLoanAmount;
  let loanSizeFit: number;
  if (meetsAmount) {
    const span = Math.max(1, program.maxLoanAmount - program.minLoanAmount);
    const ratio = (loanAmount - program.minLoanAmount) / span;
    if (ratio >= 0.05 && ratio <= 0.82) {
      loanSizeFit = 96;
    } else if (ratio > 0.82) {
      loanSizeFit = Math.round(96 - ((ratio - 0.82) / 0.18) * 14);
    } else {
      loanSizeFit = 88;
    }
  } else if (loanAmount < program.minLoanAmount) {
    const shortfallRatio = (program.minLoanAmount - loanAmount) / program.minLoanAmount;
    loanSizeFit = Math.max(22, Math.round(62 - shortfallRatio * 55));
  } else {
    const excessRatio = (loanAmount - program.maxLoanAmount) / program.maxLoanAmount;
    loanSizeFit = Math.max(18, Math.round(60 - excessRatio * 50));
  }

  // Optional borrower profile alignment bonus
  const profileMatchBonus =
    borrowerProfile !== "all" && program.borrowerTags.includes(borrowerProfile) ? 3 : 0;

  let rawProbability =
    creditScoreFit * 0.45 + propertyFit * 0.3 + loanSizeFit * 0.25 + profileMatchBonus;

  const isFullyEligible = meetsCredit && meetsAmount;
  if (!isFullyEligible) {
    rawProbability = Math.min(rawProbability, 62);
  }

  const probability = Math.max(15, Math.min(98, Math.round(rawProbability)));

  let tierLabel: string;
  let tierTone: "emerald" | "gold" | "amber" | "rose";
  if (probability >= 86) {
    tierLabel = "High Approval Confidence";
    tierTone = "emerald";
  } else if (probability >= 74) {
    tierLabel = "Strong Approval Likelihood";
    tierTone = "gold";
  } else if (probability >= 60) {
    tierLabel = "Moderate / Conditional Fit";
    tierTone = "amber";
  } else {
    tierLabel = "Stretch — Manual Underwriting";
    tierTone = "rose";
  }

  const baseCondition =
    PROGRAM_CONDITION_NOTES[program.id] ||
    "Backed by 300+ wholesale lender guidelines with full pre-underwriting packaging.";

  let improvementTip: string;
  if (!meetsCredit && !noFicoMode) {
    const ptsNeeded = program.minCreditScore - effectiveScore;
    improvementTip = `Raise FICO by ${ptsNeeded} pts to reach the ${program.minCreditScore} minimum threshold, or add compensating equity reserves.`;
  } else if (!meetsAmount && loanAmount > program.maxLoanAmount) {
    improvementTip = `Exceeds typical $${program.maxLoanAmount.toLocaleString()} cap; consider a Jumbo or Non-QM structure or higher down payment.`;
  } else if (!meetsAmount && loanAmount < program.minLoanAmount) {
    improvementTip = `Below typical $${program.minLoanAmount.toLocaleString()} floor; verify minimum loan size with a licensed loan officer.`;
  } else if (creditDelta < 40 && !noFicoMode) {
    improvementTip = `Meets credit minimum; adding 20-40 FICO points or 3-6 months liquid reserves can unlock lower wholesale rate tiers.`;
  } else {
    improvementTip = `Well inside wholesale underwriting guidelines; ready for multi-lender rate shopping across 300+ partners.`;
  }

  return {
    program,
    probability,
    tierLabel,
    tierTone,
    creditScoreFit,
    propertyFit,
    loanSizeFit,
    isFullyEligible,
    underwritingNote: baseCondition,
    improvementTip
  };
}
