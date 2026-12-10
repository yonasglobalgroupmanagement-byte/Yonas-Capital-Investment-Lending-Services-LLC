import React, { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Plus,
  RotateCcw,
  Scale,
  CheckCircle2,
  Compass,
  HelpCircle
} from "lucide-react";
import {
  BorrowerSituationTag,
  CatalogLoanProgram,
  CURRENT_LOAN_PROGRAMS_LIST,
  ESTIMATOR_TO_COMPARE_ID_MAP,
  EstimatorPropertyType,
  LOAN_AMOUNT_PRESETS,
  PROPERTY_TYPE_CHOICES
} from "./QualificationEstimator";
import {
  ProgramFitAssessment,
  ProgramFitLabel,
  computeProgramFitAssessment
} from "../utils/loanEligibilityEngine";

export interface EligibilityCalculatorProps {
  creditScore: number;
  onCreditScoreChange: (score: number) => void;
  noFicoMode: boolean;
  onNoFicoModeChange: (val: boolean) => void;
  propertyType: EstimatorPropertyType;
  onPropertyTypeChange: (prop: EstimatorPropertyType) => void;
  loanAmount: number;
  onLoanAmountChange: (amt: number) => void;
  borrowerProfile: BorrowerSituationTag;
  onAction: (serviceTag: string) => void;
  selectedCompareIds?: string[];
  onToggleCompare?: (programId: string) => void;
  onSetCompareIds?: (programIds: string[]) => void;
}

function FitBadge({
  fitLabel,
  tone
}: {
  fitLabel: ProgramFitLabel;
  tone: "emerald" | "gold" | "amber";
}) {
  const styles =
    tone === "emerald"
      ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-300"
      : tone === "gold"
      ? "bg-gold-500/15 border-gold-400/45 text-gold-300"
      : "bg-amber-500/15 border-amber-400/45 text-amber-300";

  const Icon =
    tone === "emerald" ? CheckCircle2 : tone === "gold" ? Compass : HelpCircle;

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono text-xs font-bold whitespace-nowrap shrink-0 ${styles}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{fitLabel}</span>
    </div>
  );
}

export default function EligibilityCalculator({
  creditScore,
  onCreditScoreChange,
  noFicoMode,
  onNoFicoModeChange,
  propertyType,
  onPropertyTypeChange,
  loanAmount,
  onLoanAmountChange,
  borrowerProfile,
  onAction,
  selectedCompareIds = [],
  onToggleCompare,
  onSetCompareIds
}: EligibilityCalculatorProps) {
  const [sortBy, setSortBy] = useState<"fit" | "creditFloor" | "category">("fit");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [includeNeedsReview, setIncludeNeedsReview] = useState<boolean>(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const effectiveScore = noFicoMode ? 300 : creditScore;

  const activePropertyLabel = useMemo(() => {
    return (
      PROPERTY_TYPE_CHOICES.find((p) => p.id === propertyType)?.label || "Primary Residence"
    );
  }, [propertyType]);

  const assessments = useMemo(() => {
    const scored = CURRENT_LOAN_PROGRAMS_LIST.map((prog) =>
      computeProgramFitAssessment(
        prog,
        effectiveScore,
        noFicoMode,
        propertyType,
        loanAmount,
        borrowerProfile
      )
    ).filter((item): item is ProgramFitAssessment<CatalogLoanProgram> => Boolean(item));

    const filtered = scored.filter((item) => {
      if (!includeNeedsReview && !item.isFullyEligible) return false;
      if (borrowerProfile !== "all" && !item.program.borrowerTags.includes(borrowerProfile)) {
        return false;
      }
      if (categoryFilter !== "all" && item.program.categoryCode !== categoryFilter) {
        return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === "fit") {
        if (b.rankScore !== a.rankScore) return b.rankScore - a.rankScore;
        return a.program.name.localeCompare(b.program.name);
      }
      if (sortBy === "creditFloor") {
        if (a.program.minCreditScore !== b.program.minCreditScore) {
          return a.program.minCreditScore - b.program.minCreditScore;
        }
        return b.rankScore - a.rankScore;
      }
      if (a.program.categoryCode !== b.program.categoryCode) {
        return a.program.categoryCode.localeCompare(b.program.categoryCode);
      }
      return b.rankScore - a.rankScore;
    });
  }, [
    effectiveScore,
    noFicoMode,
    propertyType,
    loanAmount,
    borrowerProfile,
    categoryFilter,
    includeNeedsReview,
    sortBy
  ]);

  const summaryStats = useMemo(() => {
    const strongFitCount = assessments.filter((a) => a.fitLabel === "Strong fit").length;
    const possibleFitCount = assessments.filter((a) => a.fitLabel === "Possible fit").length;
    const needsReviewCount = assessments.filter((a) => a.fitLabel === "Needs review").length;
    const topProgramName = assessments[0]?.program.name || "None";
    return {
      strongFitCount,
      possibleFitCount,
      needsReviewCount,
      topProgramName
    };
  }, [assessments]);

  const handleResetInputs = () => {
    onCreditScoreChange(710);
    onNoFicoModeChange(false);
    onPropertyTypeChange("single-family-primary");
    onLoanAmountChange(450000);
    setCategoryFilter("all");
    setIncludeNeedsReview(false);
    setSortBy("fit");
  };

  return (
    <section
      id="eligibility-calculator"
      aria-labelledby="eligibility-calculator-heading"
      className="rounded-3xl bg-gradient-to-b from-[#0A142E] via-[#060C1D] to-[#030712] border border-gold-400/40 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gold-300">
            <Calculator className="w-4 h-4 text-gold-400 shrink-0" />
            <span>Wholesale Guideline Fit Matcher</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-gray-300">Synced with Qualification Estimator Inputs</span>
          </div>
          <h2
            id="eligibility-calculator-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight"
            style={{ textWrap: "balance" }}
          >
            Program Fit Estimator
          </h2>
          <p className="text-sm text-gray-300 font-light leading-relaxed">
            Uses your estimated credit range, property type, and target loan amount to classify programs as Strong fit, Possible fit, or Needs review across our 300+ wholesale lenders.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {assessments.length >= 2 && (
            <button
              type="button"
              onClick={() => {
                const topAssessments = assessments.slice(0, 4);
                const topCompareIds = topAssessments
                  .map((a) => ESTIMATOR_TO_COMPARE_ID_MAP[a.program.id])
                  .filter(Boolean);
                if (onSetCompareIds && topCompareIds.length >= 2) {
                  onSetCompareIds(topCompareIds);
                }
                onAction(
                  `Compare Top Matches — ${topAssessments
                    .map((a) => `${a.program.name} (${a.fitLabel})`)
                    .join(", ")} | Credit: ${
                    noFicoMode ? "No FICO" : creditScore
                  } | Property: ${activePropertyLabel} | Loan: $${loanAmount.toLocaleString()}`
                );
              }}
              className="px-4 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Compare Top Matches</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleResetInputs}
            className="px-3.5 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white border border-white/10 font-mono text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Synchronized User Input Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b border-white/10">
        {/* Field 1: Credit Score */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="elig-credit-score"
              className="text-xs font-mono text-gold-300 font-semibold"
            >
              Estimated Credit Score
            </label>
            <span className="text-base font-mono font-bold text-white tabular-nums">
              {noFicoMode ? "No FICO / Alt" : `${creditScore} FICO`}
            </span>
          </div>
          <input
            id="elig-credit-score"
            type="range"
            min={500}
            max={820}
            step={5}
            disabled={noFicoMode}
            value={creditScore}
            onChange={(e) => onCreditScoreChange(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10 disabled:opacity-40"
          />
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-gray-400">
            <span className="tabular-nums">500</span>
            <button
              type="button"
              onClick={() => onNoFicoModeChange(!noFicoMode)}
              className={`px-2.5 py-1 rounded border text-[11px] font-mono transition-colors cursor-pointer ${
                noFicoMode
                  ? "bg-gold-500 text-navy-950 border-gold-400 font-bold"
                  : "bg-white/5 text-gray-300 border-white/10 hover:text-white"
              }`}
            >
              {noFicoMode ? "No-FICO Mode On" : "Switch to No-FICO"}
            </button>
            <span className="tabular-nums">820</span>
          </div>
        </div>

        {/* Field 2: Property Type */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="elig-property-type"
              className="text-xs font-mono text-gold-300 font-semibold"
            >
              Property Type
            </label>
            <span className="text-xs font-mono text-gray-400 truncate max-w-[160px]">
              {activePropertyLabel}
            </span>
          </div>
          <select
            id="elig-property-type"
            value={propertyType}
            onChange={(e) => onPropertyTypeChange(e.target.value as EstimatorPropertyType)}
            className="w-full px-3.5 py-2.5 rounded-lg bg-[#040814] border border-white/15 focus:border-gold-400 text-sm text-white focus:outline-none cursor-pointer"
          >
            {PROPERTY_TYPE_CHOICES.map((prop) => (
              <option key={prop.id} value={prop.id}>
                {prop.label} — {prop.sublabel}
              </option>
            ))}
          </select>
          <p className="text-[11px] text-gray-400">
            Determines eligible loan categories and guideline alignment.
          </p>
        </div>

        {/* Field 3: Target Loan Amount */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="elig-loan-amount"
              className="text-xs font-mono text-gold-300 font-semibold"
            >
              Target Loan Amount
            </label>
            <span className="text-base font-mono font-bold text-gold-300 tabular-nums">
              ${loanAmount.toLocaleString()}
            </span>
          </div>
          <input
            id="elig-loan-amount"
            type="range"
            min={75000}
            max={5000000}
            step={25000}
            value={loanAmount}
            onChange={(e) => onLoanAmountChange(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10"
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {LOAN_AMOUNT_PRESETS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => onLoanAmountChange(amt)}
                className={`px-2 py-0.5 rounded text-[10px] font-mono tabular-nums transition-colors cursor-pointer border ${
                  loanAmount === amt
                    ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                    : "bg-white/5 text-gray-300 border-white/10 hover:text-white"
                }`}
              >
                ${amt >= 1000000 ? `${(amt / 1000000).toFixed(1)}M` : `${amt / 1000}K`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Qualitative Fit Summary Strip (4-column KPI row — zero percentages) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pb-6 border-b border-white/10">
        <div className="space-y-1">
          <div className="text-xs text-gray-400">Strong Fit Programs</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-emerald-300 tabular-nums">
            {summaryStats.strongFitCount}
          </div>
          <div className="text-xs text-gray-400 truncate">
            Top Match: <span className="text-white font-medium">{summaryStats.topProgramName}</span>
          </div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-gray-400">Possible Fit Programs</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-gold-300 tabular-nums">
            {summaryStats.possibleFitCount}
          </div>
          <div className="text-xs text-gray-400">Worth reviewing with Yonas</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-gray-400">Needs Review</div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-amber-300 tabular-nums">
            {summaryStats.needsReviewCount}
          </div>
          <div className="text-xs text-gray-400">Specialty or custom guidelines</div>
        </div>

        <div className="space-y-1">
          <div className="text-xs text-gray-400">Active Input Profile</div>
          <div className="text-sm sm:text-base font-mono font-bold text-white tabular-nums pt-1">
            {noFicoMode ? "No FICO" : `${creditScore} FICO`} · ${(loanAmount / 1000).toFixed(0)}K
          </div>
          <div className="text-xs text-gray-400 truncate">{activePropertyLabel}</div>
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { code: "all", label: "All Categories" },
            { code: "01", label: "01 Gov & Conv" },
            { code: "03", label: "03 Construction" },
            { code: "05", label: "05 Investor & SBA" },
            { code: "07", label: "07 Non-QM & Alt" }
          ].map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() => setCategoryFilter(cat.code)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                categoryFilter === cat.code
                  ? "bg-gold-500 text-navy-950 font-bold border-gold-400"
                  : "bg-white/5 text-gray-300 hover:text-white border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIncludeNeedsReview((prev) => !prev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              includeNeedsReview
                ? "bg-amber-500/20 text-amber-200 border-amber-400/50 font-semibold"
                : "bg-white/5 text-gray-300 hover:text-white border-white/10"
            }`}
          >
            {includeNeedsReview ? "Showing Needs Review Options" : "Include Needs Review"}
          </button>

          <div className="flex items-center gap-2">
            <label htmlFor="elig-sort-select" className="text-xs font-mono text-gray-400 whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="elig-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "fit" | "creditFloor" | "category")}
              className="px-3 py-1.5 rounded-lg bg-[#040814] border border-white/15 focus:border-gold-400 text-xs font-mono text-white focus:outline-none cursor-pointer"
            >
              <option value="fit">Best Program Fit</option>
              <option value="creditFloor">Lowest Credit Guideline</option>
              <option value="category">Program Category (01–07)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results List */}
      {assessments.length === 0 ? (
        <div className="py-12 px-6 text-center rounded-2xl bg-black/40 border border-white/10 space-y-4">
          <p className="text-sm text-gray-200 max-w-lg mx-auto">
            No loan programs meet every threshold for your current combination of{" "}
            <span className="font-mono text-gold-300 tabular-nums">
              {noFicoMode ? "No FICO" : `${creditScore} FICO`}
            </span>
            , <span className="text-white">{activePropertyLabel}</span>, and{" "}
            <span className="font-mono text-gold-300 tabular-nums">
              ${loanAmount.toLocaleString()}
            </span>
            .
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setIncludeNeedsReview(true)}
              className="px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold cursor-pointer"
            >
              Show Needs Review Programs
            </button>
            <button
              type="button"
              onClick={handleResetInputs}
              className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 font-mono text-xs cursor-pointer"
            >
              Reset Estimator Inputs
            </button>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {assessments.map((item) => {
            const { program, fitLabel, fitTone } = item;
            const compareId = ESTIMATOR_TO_COMPARE_ID_MAP[program.id];
            const isComparing = compareId ? selectedCompareIds.includes(compareId) : false;
            const isExpanded = expandedId === program.id;

            return (
              <div
                key={program.id}
                className="py-5 px-2 sm:px-4 hover:bg-white/[0.025] transition-colors space-y-4"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  {/* Left: Fit Badge + Program Title & Metadata */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 flex-1 min-w-0">
                    <FitBadge fitLabel={fitLabel} tone={fitTone} />

                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-gray-400">
                        <span className="text-gold-300 font-semibold">
                          Category {program.categoryCode}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          Min FICO: {program.minCreditScore <= 300 ? "No FICO" : program.minCreditScore}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          Max: $
                          {program.maxLoanAmount / 1000000 >= 1
                            ? `${(program.maxLoanAmount / 1000000).toFixed(
                                program.maxLoanAmount % 1000000 === 0 ? 0 : 2
                              )}M`
                            : `${Math.round(program.maxLoanAmount / 1000)}K`}
                        </span>
                      </div>

                      <h3 className="text-lg font-serif font-bold text-white leading-snug">
                        {program.name}
                      </h3>

                      <p className="text-xs text-gray-300 leading-relaxed max-w-2xl">
                        {program.bestFor} — {item.underwritingNote}
                      </p>
                    </div>
                  </div>

                  {/* Middle: Qualitative Guideline Summary */}
                  <div className="w-full lg:w-56 shrink-0 space-y-1 text-[11px] font-mono text-gray-300">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-gray-400">Credit:</span>
                      <span className="text-white">{item.creditAlignmentLabel}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-gray-400">Property:</span>
                      <span className="text-white">{item.propertyAlignmentLabel}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-gray-400">Loan Size:</span>
                      <span className="text-white">{item.sizingAlignmentLabel}</span>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : program.id)}
                      className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-mono text-xs transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                      aria-expanded={isExpanded}
                    >
                      <span>Details</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>

                    {onToggleCompare && compareId && (
                      <button
                        type="button"
                        onClick={() => onToggleCompare(compareId)}
                        className={`px-3 py-2 rounded-lg font-mono text-xs font-semibold transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer border ${
                          isComparing
                            ? "bg-gold-500 text-navy-950 border-gold-400"
                            : "bg-white/5 hover:bg-white/10 text-gray-200 border-white/10"
                        }`}
                      >
                        {isComparing ? (
                          <>
                            <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            <span>Comparing</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Compare</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onAction(
                          `Verify Rate (${fitLabel}) — ${program.name} | Credit: ${
                            noFicoMode ? "No FICO" : creditScore
                          } | Property: ${activePropertyLabel} | Loan: $${loanAmount.toLocaleString()}`
                        )
                      }
                      className="px-4 py-2 rounded-lg bg-gold-500/15 hover:bg-gold-500 text-gold-300 hover:text-navy-950 border border-gold-400/40 font-mono text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Verify Rate →
                    </button>
                  </div>
                </div>

                {/* Expandable Guideline Details */}
                {isExpanded && (
                  <div className="pt-4 mt-2 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
                    <div className="space-y-1.5">
                      <div className="font-mono text-gold-300 font-semibold">
                        1. Credit Guideline — <span className="text-white">{item.creditAlignmentLabel}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        {noFicoMode
                          ? program.minCreditScore <= 300
                            ? "Non-traditional credit and No-FICO underwriting supported under this program."
                            : `Standard track expects ${program.minCreditScore}+ FICO; alternative credit requires review with Yonas.`
                          : `Estimated ${creditScore} score compared against typical ${program.minCreditScore} guideline floor.`}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-gold-300 font-semibold">
                        2. Property &amp; Loan Sizing —{" "}
                        <span className="text-white">{item.sizingAlignmentLabel}</span>
                      </div>
                      <p className="text-gray-300 leading-relaxed">
                        Target loan of{" "}
                        <span className="font-mono text-white tabular-nums">
                          ${loanAmount.toLocaleString()}
                        </span>{" "}
                        checked against general program range (
                        <span className="font-mono tabular-nums">
                          ${program.minLoanAmount.toLocaleString()} – $
                          {program.maxLoanAmount.toLocaleString()}
                        </span>
                        ) for {activePropertyLabel}.
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="font-mono text-emerald-300 font-semibold">
                        3. Next Step Note
                      </div>
                      <p className="text-gray-300 leading-relaxed">{item.improvementTip}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Non-Binding Statutory Disclosure Footer */}
      <div className="flex items-start gap-3 text-xs text-gray-400 leading-relaxed pt-2">
        <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-gray-200">Educational Program Fit Preview Only:</strong> Fit labels
          (Strong fit, Possible fit, Needs review) are preliminary guides based strictly on your
          self-reported credit range, property type, and target loan amount across{" "}
          <strong className="text-white">
            Yonas Capital Investment &amp; Lending Services LLC (NMLS #2643979 · NEXA Lending LLC NMLS #1660690)
          </strong>
          . Final pre-approval requires a full application, credit review, documentation, and appraisal and is not a commitment to lend.
        </p>
      </div>
    </section>
  );
}
