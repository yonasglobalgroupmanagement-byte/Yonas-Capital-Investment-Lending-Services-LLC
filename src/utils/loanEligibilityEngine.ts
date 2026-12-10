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

export type ProgramFitLabel = "Strong fit" | "Possible fit" | "Needs review";

export interface ProgramFitAssessment<
  T extends EligibilityProgramInput = EligibilityProgramInput
> {
  program: T;
  fitLabel: ProgramFitLabel;
  fitTone: "emerald" | "gold" | "amber";
  rankScore: number;
  isFullyEligible: boolean;
  creditAlignmentLabel: string;
  propertyAlignmentLabel: string;
  sizingAlignmentLabel: string;
  underwritingNote: string;
  improvementTip: string;
}

const PROGRAM_CONDITION_NOTES: Record<string, string> = {
  "prog-conventional":
    "Standard Fannie Mae / Freddie Mac conforming structure (2026 baseline $832,750, up to $1,249,125 in high-cost areas).",
  "prog-fha":
    "Government-insured mortgage with 3.5% down starting at 580 FICO (2026 county limits $541,287 floor to $1,249,125 ceiling).",
  "prog-va":
    "Assumes eligible U.S. military service / valid Certificate of Eligibility (COE) with 0% down and no monthly PMI.",
  "prog-usda":
    "Subject to USDA eligible rural/suburban property map and household income limits.",
  "prog-jumbo":
    "Designed for loan amounts above county conforming limits ($832,751+) with strong credit and reserve profiles.",
  "prog-fha-203k": "Requires HUD-approved renovation scope and licensed contractor bid.",
  "prog-one-time-close": "Requires builder approval, fixed-price contract, and plans/specs review.",
  "prog-dscr": "Qualified on subject property rental income vs. mortgage payment (no personal tax returns).",
  "prog-bank-statement": "Underwritten on 12 to 24 months of verifiable personal or business bank deposits.",
  "prog-asset-depletion": "Requires verifiable seasoned liquid or retirement account balances.",
  "prog-itin": "Designed specifically for IRS ITIN holders without an SSN.",
  "prog-foreign-national": "Designed for non-U.S. citizens with valid passport/visa and international reserves.",
  "prog-no-fico": "Specialty option using alternative trade lines for borrowers without a traditional credit score.",
  "prog-bankruptcy-foreclosure": "Specialty recovery track for borrowers with a recent bankruptcy, foreclosure, or short sale.",
  "prog-sba": "Business owners buying, building or refinancing owner-occupied commercial property, plus working capital and expansion (SBA 7(a) and SBA 504). Terms depend on the lender and the full application."
};

const CORE_PRIMARY_AGENCY_IDS = new Set([
  "prog-conventional",
  "prog-fha",
  "prog-va",
  "prog-usda"
]);

const SPECIALTY_CREDIT_ONLY_IDS = new Set([
  "prog-no-fico",
  "prog-bankruptcy-foreclosure",
  "prog-itin",
  "prog-foreign-national"
]);

const SELF_EMPLOYED_ALT_DOC_IDS = new Set([
  "prog-non-qm",
  "prog-self-employed",
  "prog-bank-statement",
  "prog-asset-depletion",
  "prog-stated-income",
  "prog-no-income",
  "prog-no-ratio",
  "prog-verified-employment"
]);

const INVESTOR_BUSINESS_IDS = new Set([
  "prog-dscr",
  "prog-investor",
  "prog-fix-and-flip",
  "prog-hard-money",
  "prog-close-in-llc",
  "prog-cross-collateral",
  "prog-sba"
]);

const CONSTRUCTION_IDS = new Set([
  "prog-construction",
  "prog-one-time-close",
  "prog-renovation",
  "prog-fha-203k"
]);

export function computeProgramFitAssessment<T extends EligibilityProgramInput>(
  program: T,
  effectiveScore: number,
  noFicoMode: boolean,
  propertyType: string,
  loanAmount: number,
  borrowerProfile: string
): ProgramFitAssessment<T> | null {
  const propIndex = program.eligiblePropertyTypes.indexOf(propertyType);
  if (propIndex === -1) {
    return null;
  }

  const isPrimaryResidential =
    propertyType === "single-family-primary" || propertyType === "rural-suburban";
  const isInvestorOrCommercialProperty =
    propertyType === "investment-rental" ||
    propertyType === "fix-and-flip" ||
    propertyType === "commercial-business";
  const isConstructionProperty = propertyType === "construction-renovation";

  const isStandardFullDocProfile =
    !noFicoMode && (borrowerProfile === "all" || borrowerProfile === "standard");
  const isVeteranProfile = borrowerProfile === "veteran";
  const isSelfEmployedProfile = borrowerProfile === "self-employed";
  const isInvestorProfile = borrowerProfile === "investor-entity";
  const isSpecializedCreditProfile = noFicoMode || borrowerProfile === "specialized-credit";

  const meetsCredit = noFicoMode
    ? program.minCreditScore <= 300
    : effectiveScore >= program.minCreditScore;

  const meetsAmount =
    loanAmount >= program.minLoanAmount && loanAmount <= program.maxLoanAmount;

  const isFullyEligible = meetsCredit && meetsAmount;

  // Determine clear qualitative alignment labels (no percentages)
  const creditAlignmentLabel = noFicoMode
    ? program.minCreditScore <= 300
      ? "Supports No-FICO"
      : "Requires score review"
    : meetsCredit
    ? effectiveScore - program.minCreditScore >= 40
      ? "Well above guideline"
      : "Meets guideline"
    : "Below typical floor";

  const propertyAlignmentLabel =
    propIndex === 0 ? "Direct property match" : "Eligible property";

  const sizingAlignmentLabel = meetsAmount
    ? "Within loan limits"
    : loanAmount > program.maxLoanAmount
    ? "Above typical limit"
    : "Below typical minimum";

  // Internal ranking score used ONLY for deterministic ordering (never displayed as a percentage)
  let rankScore = 50;

  // Baseline eligibility weight
  if (isFullyEligible) {
    rankScore += 30;
  } else {
    rankScore -= 25;
  }

  // Primary property match preference
  if (propIndex === 0) rankScore += 8;

  // -------------------------------------------------------------------------
  // SITUATION-AWARE RANKING RULES
  // With 680+ credit, standard/full-doc, and primary residence:
  // Conventional, FHA, and VA MUST rank strictly above No-FICO,
  // Bankruptcy & Foreclosure, Non-QM, ITIN, Foreign National, and other specialty tracks.
  // Specialty programs rise to the top ONLY when the visitor selects that situation.
  // -------------------------------------------------------------------------
  if (isPrimaryResidential && !isSpecializedCreditProfile) {
    if (isStandardFullDocProfile && effectiveScore >= 680) {
      if (program.id === "prog-conventional") {
        rankScore += loanAmount <= 1249125 ? 48 : 10;
      } else if (program.id === "prog-fha") {
        rankScore += 44;
      } else if (program.id === "prog-va") {
        rankScore += 42;
      } else if (program.id === "prog-usda") {
        rankScore += propertyType === "rural-suburban" ? 46 : 30;
      } else if (program.id === "prog-jumbo") {
        rankScore += loanAmount > 832750 ? 50 : 12;
      } else if (SPECIALTY_CREDIT_ONLY_IDS.has(program.id)) {
        // Demote No-FICO, Bankruptcy & Foreclosure, ITIN, Foreign National when borrower has 680+ standard profile
        rankScore -= 48;
      } else if (SELF_EMPLOYED_ALT_DOC_IDS.has(program.id)) {
        // Demote Non-QM / alt-doc programs below agency options for standard full-doc borrowers
        rankScore -= 32;
      } else if (CONSTRUCTION_IDS.has(program.id)) {
        rankScore -= 18;
      }
    } else if (isStandardFullDocProfile && effectiveScore >= 580 && effectiveScore < 680) {
      if (program.id === "prog-fha") rankScore += 46;
      else if (program.id === "prog-va") rankScore += 44;
      else if (program.id === "prog-conventional" && effectiveScore >= 620) rankScore += 38;
      else if (program.id === "prog-usda" && effectiveScore >= 620) rankScore += 36;
      else if (SPECIALTY_CREDIT_ONLY_IDS.has(program.id)) rankScore -= 38;
      else if (SELF_EMPLOYED_ALT_DOC_IDS.has(program.id)) rankScore -= 22;
    } else if (isVeteranProfile) {
      if (program.id === "prog-va") rankScore += 60;
      else if (CORE_PRIMARY_AGENCY_IDS.has(program.id)) rankScore += 32;
      else if (SPECIALTY_CREDIT_ONLY_IDS.has(program.id)) rankScore -= 40;
    } else if (isSelfEmployedProfile) {
      if (program.id === "prog-bank-statement" || program.id === "prog-self-employed") {
        rankScore += 52;
      } else if (SELF_EMPLOYED_ALT_DOC_IDS.has(program.id)) {
        rankScore += 36;
      } else if (program.id === "prog-jumbo" && loanAmount > 832750) {
        rankScore += 40;
      } else if (SPECIALTY_CREDIT_ONLY_IDS.has(program.id)) {
        rankScore -= 36;
      }
    }
  }

  // When visitor explicitly selects No-FICO or Specialized Credit / Low Credit (< 580)
  if (noFicoMode) {
    if (program.id === "prog-no-fico") rankScore += 65;
    else if (program.id === "prog-foreign-national" || program.id === "prog-itin") rankScore += 42;
  } else if (isSpecializedCreditProfile || effectiveScore < 580) {
    if (program.id === "prog-bankruptcy-foreclosure" || program.id === "prog-itin") rankScore += 46;
    else if (program.id === "prog-no-fico" || program.id === "prog-foreign-national") rankScore += 38;
    else if (program.id === "prog-fha" || program.id === "prog-non-qm") rankScore += 32;
    else if (program.id === "prog-hard-money") rankScore += 28;
  }

  // Investment, Fix-and-Flip, or Commercial property types
  if (isInvestorOrCommercialProperty) {
    if (propertyType === "commercial-business") {
      if (program.id === "prog-sba") rankScore += 55;
      else if (INVESTOR_BUSINESS_IDS.has(program.id)) rankScore += 38;
    } else if (propertyType === "fix-and-flip") {
      if (program.id === "prog-fix-and-flip" || program.id === "prog-hard-money") rankScore += 55;
      else if (INVESTOR_BUSINESS_IDS.has(program.id)) rankScore += 35;
    } else {
      // investment-rental
      if (program.id === "prog-dscr") rankScore += 54;
      else if (program.id === "prog-close-in-llc" || program.id === "prog-investor") rankScore += 44;
      else if (program.id === "prog-conventional" && !isInvestorProfile && effectiveScore >= 680) {
        rankScore += 42;
      } else if (INVESTOR_BUSINESS_IDS.has(program.id)) {
        rankScore += 36;
      } else if (SPECIALTY_CREDIT_ONLY_IDS.has(program.id) && !isSpecializedCreditProfile) {
        rankScore -= 42;
      }
    }
  }

  // Construction & Renovation property type
  if (isConstructionProperty) {
    if (program.id === "prog-one-time-close" || program.id === "prog-fha-203k") rankScore += 52;
    else if (program.id === "prog-renovation" || program.id === "prog-construction") rankScore += 46;
    else if (program.id === "prog-va" && isVeteranProfile) rankScore += 54;
  }

  // Determine qualitative Fit Label: Strong fit / Possible fit / Needs review
  let fitLabel: ProgramFitLabel;
  let fitTone: "emerald" | "gold" | "amber";

  if (!isFullyEligible) {
    fitLabel = "Needs review";
    fitTone = "amber";
  } else if (
    isPrimaryResidential &&
    isStandardFullDocProfile &&
    effectiveScore >= 680 &&
    SPECIALTY_CREDIT_ONLY_IDS.has(program.id)
  ) {
    // Specialty credit-recovery / no-FICO / ITIN / foreign national are never labeled "Strong fit"
    // for a standard 680+ full-doc primary residence borrower
    fitLabel = "Needs review";
    fitTone = "amber";
  } else if (
    isPrimaryResidential &&
    isStandardFullDocProfile &&
    effectiveScore >= 680 &&
    SELF_EMPLOYED_ALT_DOC_IDS.has(program.id)
  ) {
    fitLabel = "Possible fit";
    fitTone = "gold";
  } else if (rankScore >= 100) {
    fitLabel = "Strong fit";
    fitTone = "emerald";
  } else if (rankScore >= 72) {
    fitLabel = "Possible fit";
    fitTone = "gold";
  } else {
    fitLabel = "Needs review";
    fitTone = "amber";
  }

  const baseCondition =
    PROGRAM_CONDITION_NOTES[program.id] ||
    "Available through our 300+ wholesale lender network subject to full application review.";

  let improvementTip: string;
  if (!meetsCredit && !noFicoMode) {
    const ptsNeeded = program.minCreditScore - effectiveScore;
    improvementTip = `Typical guideline starts near ${program.minCreditScore} FICO (${ptsNeeded} pts above current estimate). Speak with Yonas about credit optimization or flexible alternatives.`;
  } else if (!meetsAmount && loanAmount > program.maxLoanAmount) {
    improvementTip = `Exceeds typical $${program.maxLoanAmount.toLocaleString()} limit for this track. Consider Jumbo or Non-QM options, or confirm your county limit with Yonas.`;
  } else if (!meetsAmount && loanAmount < program.minLoanAmount) {
    improvementTip = `Below typical $${program.minLoanAmount.toLocaleString()} minimum; confirm smaller loan sizing directly with Yonas.`;
  } else if (fitLabel === "Strong fit") {
    improvementTip = `Aligns cleanly with general guidelines for your selected inputs. Contact Yonas to review exact documentation and live wholesale lender pricing.`;
  } else {
    improvementTip = `May work depending on your documentation style, equity, or property details. Call or email Yonas for a quick side-by-side review.`;
  }

  return {
    program,
    fitLabel,
    fitTone,
    rankScore,
    isFullyEligible,
    creditAlignmentLabel,
    propertyAlignmentLabel,
    sizingAlignmentLabel,
    underwritingNote: baseCondition,
    improvementTip
  };
}
