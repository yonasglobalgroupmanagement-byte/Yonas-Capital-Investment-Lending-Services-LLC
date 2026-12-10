import React, { useMemo, useState, useId } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine
} from "recharts";
import {
  ArrowRight,
  Calendar,
  Download,
  Info,
  RotateCcw
} from "lucide-react";
import {
  calculateAmortizationSchedule,
  exportAmortizationCsv,
  getSuggestedRateFromCreditScore,
  INTEREST_ONLY_OPTIONS,
  InterestOnlyYears,
  REPAYMENT_TIMELINES,
  RepaymentTimelineYears
} from "../utils/amortizationEngine";

export interface AmortizationSchedulePreviewProps {
  loanAmount: number;
  onLoanAmountChange: (amount: number) => void;
  creditScore: number;
  noFicoMode: boolean;
  onAction: (serviceTag: string) => void;
}

const LOAN_QUICK_AMOUNTS = [250000, 450000, 750000, 1250000, 2500000];
const RATE_PRESETS = [5.75, 6.25, 6.75, 7.25, 8.25];

function formatCurrency(val: number): string {
  return `$${Math.round(val).toLocaleString("en-US")}`;
}

function formatCompactDollar(val: number): string {
  if (val >= 1000000) {
    const m = val / 1000000;
    return `$${m % 1 === 0 ? m.toFixed(0) : m.toFixed(2)}M`;
  }
  if (val >= 1000) {
    return `$${Math.round(val / 1000)}K`;
  }
  return `$${Math.round(val)}`;
}

export default function AmortizationSchedulePreview({
  loanAmount,
  onLoanAmountChange,
  creditScore,
  noFicoMode,
  onAction
}: AmortizationSchedulePreviewProps) {
  const balanceGradId = useId();
  const [termYears, setTermYears] = useState<RepaymentTimelineYears>(30);
  const [ioYears, setIoYears] = useState<InterestOnlyYears>(5);
  const [annualRate, setAnnualRate] = useState<number>(6.75);
  const [chartMode, setChartMode] = useState<"cashflow" | "balance">("cashflow");
  const [tableGranularity, setTableGranularity] = useState<"annual" | "monthly">("annual");
  const [selectedYearForMonthly, setSelectedYearForMonthly] = useState<number>(1);
  const [csvExportedMessage, setCsvExportedMessage] = useState<string | null>(null);

  const suggestedRate = useMemo(
    () => getSuggestedRateFromCreditScore(creditScore, noFicoMode),
    [creditScore, noFicoMode]
  );

  // Ensure selected monthly year remains within chosen term
  const safeMonthlyYear = Math.min(selectedYearForMonthly, termYears);

  // Active schedule calculation
  const schedule = useMemo(
    () => calculateAmortizationSchedule(loanAmount, annualRate, termYears, ioYears),
    [loanAmount, annualRate, termYears, ioYears]
  );

  // Side-by-side timeline matrix across all 5 repayment timelines using current rate & I/O
  const timelineComparison = useMemo(() => {
    return REPAYMENT_TIMELINES.map((item) => {
      const calc = calculateAmortizationSchedule(loanAmount, annualRate, item.years, ioYears);
      return {
        ...item,
        effectiveIoYears: calc.effectiveIoYears,
        initialMonthlyPayment: calc.initialMonthlyPayment,
        postIoMonthlyPayment: calc.postIoMonthlyPayment,
        totalInterestPaid: calc.totalInterestPaid,
        fiveYearEquityBuilt: calc.fiveYearEquityBuilt
      };
    });
  }, [loanAmount, annualRate, ioYears]);

  // Chart data derived directly from annual schedule
  const chartData = useMemo(() => {
    return schedule.annualRows.map((row) => ({
      yearLabel: `Yr ${row.year}`,
      yearNum: row.year,
      monthlyPrincipal: Math.round(row.monthlyPrincipalAvg),
      monthlyInterest: Math.round(row.monthlyInterestAvg),
      monthlyTotal: Math.round(row.monthlyPayment),
      endingBalance: Math.round(row.endingBalance),
      cumulativeInterest: Math.round(row.cumulativeInterest),
      phase: row.phase
    }));
  }, [schedule]);

  // Filtered monthly rows when viewing Monthly Breakdown
  const visibleMonthlyRows = useMemo(() => {
    return schedule.monthlyRows.filter((r) => r.year === safeMonthlyYear);
  }, [schedule.monthlyRows, safeMonthlyYear]);

  const handleSelectTerm = (nextTerm: RepaymentTimelineYears) => {
    setTermYears(nextTerm);
    if (ioYears >= nextTerm) {
      setIoYears(7);
    }
    if (selectedYearForMonthly > nextTerm) {
      setSelectedYearForMonthly(1);
    }
  };

  const handleExportCsv = () => {
    exportAmortizationCsv(schedule);
    setCsvExportedMessage(
      `Exported ${schedule.termYears}-Yr (${
        schedule.effectiveIoYears > 0 ? `${schedule.effectiveIoYears}-Yr I/O` : "Standard P&I"
      }) schedule to CSV`
    );
    setTimeout(() => setCsvExportedMessage(null), 4500);
  };

  const handleReset = () => {
    setTermYears(30);
    setIoYears(5);
    setAnnualRate(6.75);
    setChartMode("cashflow");
    setTableGranularity("annual");
    setSelectedYearForMonthly(1);
  };

  const recastYearLabel =
    schedule.effectiveIoYears > 0 ? `Yr ${schedule.effectiveIoYears + 1}` : null;

  return (
    <div
      id="amortization-schedule-preview"
      className="rounded-3xl bg-[#070E20] border border-white/12 p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8"
    >
      {/* Header Row — clean unboxed metadata & single-line utility actions */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-gold-300 tracking-wide">
            <span>Cash Flow &amp; Debt Service Modeling</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-gray-400">Synced with Estimator Inputs</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-gray-400">Illustrative P&amp;I / I/O Preview</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-white tracking-tight [text-wrap:balance]">
            Amortization Schedule Preview
          </h2>
          <p className="text-sm text-gray-300 font-light leading-relaxed">
            Toggle repayment timelines and interest-only periods to evaluate monthly cash flow relief, post-I/O payment recasts, and total lifetime interest before selecting a loan structure.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="px-4 py-2 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download CSV</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-mono text-xs transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {csvExportedMessage && (
        <div className="px-4 py-2.5 rounded-lg bg-emerald-950/60 border border-emerald-500/35 text-xs font-mono text-emerald-200 flex items-center justify-between gap-2">
          <span>{csvExportedMessage}</span>
          <button
            type="button"
            onClick={() => setCsvExportedMessage(null)}
            className="text-emerald-300 hover:text-white underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Primary Interactive Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Controls: Repayment Timeline & Interest-Only Period */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Repayment Timeline Segmented Control */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-mono text-gray-300 font-semibold">
                Repayment Timeline
              </label>
              <span className="text-xs font-mono text-gold-300 tabular-nums">
                {schedule.termYears} Years ({schedule.termYears * 12} monthly payments)
              </span>
            </div>
            <div
              role="group"
              aria-label="Select repayment timeline"
              className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1.5 rounded-xl bg-black/45 border border-white/10"
            >
              {REPAYMENT_TIMELINES.map((option) => {
                const active = termYears === option.years;
                return (
                  <button
                    key={option.years}
                    type="button"
                    onClick={() => handleSelectTerm(option.years)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer text-center whitespace-nowrap ${
                      active
                        ? "bg-gold-500 text-navy-950 font-bold"
                        : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Interest-Only Period Segmented Control */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-mono text-gray-300 font-semibold">
                Interest-Only (I/O) Period
              </label>
              <span className="text-xs font-mono text-gray-400 tabular-nums">
                {schedule.effectiveIoYears === 0
                  ? `Fully amortizing over ${schedule.termYears} yrs`
                  : `Yrs 1–${schedule.effectiveIoYears} Interest-Only · Yrs ${
                      schedule.effectiveIoYears + 1
                    }–${schedule.termYears} Amortizing (${schedule.amortizingYears} yrs)`}
              </span>
            </div>
            <div
              role="group"
              aria-label="Select interest-only period"
              className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1.5 rounded-xl bg-black/45 border border-white/10"
            >
              {INTEREST_ONLY_OPTIONS.map((opt) => {
                const disabled = opt.years >= termYears;
                const active = schedule.effectiveIoYears === opt.years && !disabled;
                return (
                  <button
                    key={opt.years}
                    type="button"
                    disabled={disabled}
                    onClick={() => setIoYears(opt.years)}
                    title={
                      disabled
                        ? `Requires a repayment timeline longer than ${opt.years} years`
                        : opt.label
                    }
                    className={`py-2.5 px-2.5 rounded-lg text-xs font-mono transition-colors text-center whitespace-nowrap ${
                      disabled
                        ? "text-gray-600 cursor-not-allowed opacity-45"
                        : active
                        ? "bg-emerald-500 text-navy-950 font-bold cursor-pointer"
                        : "text-gray-300 hover:text-white hover:bg-white/5 cursor-pointer"
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Controls: Loan Amount & Interest Rate */}
        <div className="lg:col-span-5 space-y-5 lg:border-l lg:border-white/10 lg:pl-8">
          {/* Loan Principal */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="amort-loan-amount"
                className="text-xs font-mono text-gray-300 font-semibold"
              >
                Loan Principal
              </label>
              <span className="text-base font-mono font-bold text-white tabular-nums">
                {formatCurrency(loanAmount)}
              </span>
            </div>
            <input
              id="amort-loan-amount"
              type="range"
              min={75000}
              max={5000000}
              step={25000}
              value={loanAmount}
              onChange={(e) => onLoanAmountChange(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10"
            />
            <div className="flex flex-wrap gap-1.5">
              {LOAN_QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => onLoanAmountChange(amt)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono tabular-nums transition-colors cursor-pointer border ${
                    loanAmount === amt
                      ? "bg-gold-500/20 text-gold-300 border-gold-400/60 font-semibold"
                      : "bg-white/[0.03] text-gray-400 hover:text-white border-white/10"
                  }`}
                >
                  {formatCompactDollar(amt)}
                </button>
              ))}
            </div>
          </div>

          {/* Interest Rate */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="amort-interest-rate"
                className="text-xs font-mono text-gray-300 font-semibold"
              >
                Assumed Interest Rate
              </label>
              <div className="flex items-center gap-2.5">
                {Math.abs(annualRate - suggestedRate) > 0.01 && (
                  <button
                    type="button"
                    onClick={() => setAnnualRate(suggestedRate)}
                    className="text-[11px] font-mono text-gold-300 hover:text-gold-200 underline underline-offset-2 cursor-pointer whitespace-nowrap"
                  >
                    Use {suggestedRate.toFixed(2)}% ({noFicoMode ? "No FICO" : `${creditScore} FICO`})
                  </button>
                )}
                <span className="text-base font-mono font-bold text-gold-300 tabular-nums">
                  {annualRate.toFixed(3)}%
                </span>
              </div>
            </div>
            <input
              id="amort-interest-rate"
              type="range"
              min={3.5}
              max={11.5}
              step={0.125}
              value={annualRate}
              onChange={(e) => setAnnualRate(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer h-2 rounded-lg bg-white/10"
            />
            <div className="flex flex-wrap gap-1.5">
              {RATE_PRESETS.map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setAnnualRate(rate)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono tabular-nums transition-colors cursor-pointer border ${
                    Math.abs(annualRate - rate) < 0.001
                      ? "bg-gold-500/20 text-gold-300 border-gold-400/60 font-semibold"
                      : "bg-white/[0.03] text-gray-400 hover:text-white border-white/10"
                  }`}
                >
                  {rate.toFixed(2)}%
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Cash Flow Impact KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/10 rounded-2xl overflow-hidden bg-[#0A1328] divide-y sm:divide-y-0 sm:divide-x divide-white/10">
        <div className="p-5 space-y-1.5">
          <div className="text-xs font-mono text-gray-400">
            {schedule.effectiveIoYears > 0
              ? `Initial Monthly (Yrs 1–${schedule.effectiveIoYears} I/O)`
              : "Fixed Monthly Payment (P&I)"}
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
            {formatCurrency(schedule.initialMonthlyPayment)}
            <span className="text-xs font-normal text-gray-400">/mo</span>
          </div>
          <div className="text-xs font-mono text-emerald-300 tabular-nums">
            {schedule.effectiveIoYears > 0
              ? `Saves ${formatCurrency(schedule.monthlyIoCashFlowSavings)}/mo vs. standard ${schedule.termYears}-Yr P&I`
              : `Principal + Interest fixed for all ${schedule.termYears} years`}
          </div>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="text-xs font-mono text-gray-400">
            {schedule.effectiveIoYears > 0
              ? `Post-I/O Recast (Yrs ${schedule.effectiveIoYears + 1}–${schedule.termYears})`
              : "Payment Recast Exposure"}
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-gold-300 tabular-nums">
            {formatCurrency(schedule.postIoMonthlyPayment)}
            <span className="text-xs font-normal text-gray-400">/mo</span>
          </div>
          <div
            className={`text-xs font-mono tabular-nums ${
              schedule.effectiveIoYears > 0 ? "text-amber-300" : "text-gray-400"
            }`}
          >
            {schedule.effectiveIoYears > 0
              ? `+${formatCurrency(schedule.postIoPaymentStepUp)}/mo step-up in Year ${
                  schedule.effectiveIoYears + 1
                }`
              : "No recast — level payment through maturity"}
          </div>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="text-xs font-mono text-gray-400">
            5-Year Total Cash Outflow
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
            {formatCurrency(schedule.fiveYearTotalOutflow)}
          </div>
          <div className="text-xs font-mono text-gray-300 tabular-nums">
            Principal paid in Yrs 1–5: {formatCurrency(schedule.fiveYearEquityBuilt)}
          </div>
        </div>

        <div className="p-5 space-y-1.5">
          <div className="text-xs font-mono text-gray-400">
            Total Lifetime Interest
          </div>
          <div className="text-2xl sm:text-3xl font-mono font-bold text-white tabular-nums">
            {formatCurrency(schedule.totalInterestPaid)}
          </div>
          <div className="text-xs font-mono text-gray-400 tabular-nums">
            {schedule.effectiveIoYears > 0
              ? `+${formatCurrency(schedule.extraLifetimeInterestFromIo)} more vs. 0-Yr I/O`
              : `Total repaid: ${formatCurrency(schedule.totalCostOfLoan)}`}
          </div>
        </div>
      </div>

      {/* Cash Flow Visualization Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-serif font-bold text-white">
              {chartMode === "cashflow"
                ? "Monthly Cash Flow Composition by Loan Year"
                : "Remaining Principal Balance vs. Cumulative Interest"}
            </h3>
            <p className="text-xs text-gray-400">
              {chartMode === "cashflow"
                ? "Compare monthly interest vs. principal allocation across the full repayment timeline."
                : "Track equity paydown velocity and cumulative interest cost over time."}
            </p>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-black/45 border border-white/10 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setChartMode("cashflow")}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                chartMode === "cashflow"
                  ? "bg-white/15 text-white font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Monthly Cash Flow
            </button>
            <button
              type="button"
              onClick={() => setChartMode("balance")}
              className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                chartMode === "balance"
                  ? "bg-white/15 text-white font-semibold"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Balance Curve
            </button>
          </div>
        </div>

        {/* Chart Canvas */}
        <div
          className="h-[290px] min-h-[290px] w-full min-w-[240px] rounded-2xl bg-[#050A18] border border-white/10 p-4"
          style={{ minHeight: 290, minWidth: 240 }}
        >
          <ResponsiveContainer width="100%" height={258} minWidth={200}>
            {chartMode === "cashflow" ? (
              <BarChart data={chartData} margin={{ top: 14, right: 16, left: 4, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" vertical={false} />
                <XAxis
                  dataKey="yearLabel"
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontFamily: "monospace" }}
                  interval={termYears >= 30 ? 4 : termYears >= 20 ? 2 : 0}
                />
                <YAxis
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontFamily: "monospace" }}
                  tickFormatter={(v: number) => `$${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A1328",
                    border: "1px solid rgba(255,255,255,0.16)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    fontFamily: "monospace",
                    color: "#F8FAFC"
                  }}
                  formatter={(value: number, name: string) => [
                    `${formatCurrency(value)}/mo`,
                    name
                  ]}
                  labelFormatter={(label: string) => `${label} Average Monthly Payment`}
                />
                {recastYearLabel && (
                  <ReferenceLine
                    x={recastYearLabel}
                    stroke="#FBBF24"
                    strokeDasharray="4 4"
                    label={{
                      value: "I/O Recast",
                      position: "top",
                      fill: "#FBBF24",
                      fontSize: 10,
                      fontFamily: "monospace"
                    }}
                  />
                )}
                <Bar
                  dataKey="monthlyInterest"
                  name="Interest"
                  stackId="pmt"
                  fill="#D97706"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="monthlyPrincipal"
                  name="Principal"
                  stackId="pmt"
                  fill="#10B981"
                  radius={[3, 3, 0, 0]}
                />
              </BarChart>
            ) : (
              <AreaChart data={chartData} margin={{ top: 14, right: 16, left: 4, bottom: 4 }}>
                <defs>
                  <linearGradient id={balanceGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.32} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.07)" vertical={false} />
                <XAxis
                  dataKey="yearLabel"
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontFamily: "monospace" }}
                  interval={termYears >= 30 ? 4 : termYears >= 20 ? 2 : 0}
                />
                <YAxis
                  stroke="#94A3B8"
                  tick={{ fill: "#94A3B8", fontSize: 11, fontFamily: "monospace" }}
                  tickFormatter={(v: number) => formatCompactDollar(v)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0A1328",
                    border: "1px solid rgba(255,255,255,0.16)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    fontFamily: "monospace",
                    color: "#F8FAFC"
                  }}
                  formatter={(value: number, name: string) => [formatCurrency(value), name]}
                />
                {recastYearLabel && (
                  <ReferenceLine
                    x={recastYearLabel}
                    stroke="#FBBF24"
                    strokeDasharray="4 4"
                    label={{
                      value: "Amortization Begins",
                      position: "top",
                      fill: "#FBBF24",
                      fontSize: 10,
                      fontFamily: "monospace"
                    }}
                  />
                )}
                <Area
                  type="monotone"
                  dataKey="endingBalance"
                  name="Remaining Balance"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill={`url(#${balanceGradId})`}
                />
                <Area
                  type="monotone"
                  dataKey="cumulativeInterest"
                  name="Cumulative Interest"
                  stroke="#D97706"
                  strokeWidth={2}
                  fill="none"
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Clean Legend Row */}
        <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-gray-400">
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-2 rounded-xs bg-emerald-500 inline-block" />
            <span>{chartMode === "cashflow" ? "Principal Portion" : "Remaining Loan Balance"}</span>
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="w-3 h-2 rounded-xs bg-amber-600 inline-block" />
            <span>{chartMode === "cashflow" ? "Interest Portion" : "Cumulative Interest Paid"}</span>
          </span>
          {recastYearLabel && (
            <span className="inline-flex items-center gap-2 text-gold-300">
              <span className="w-4 border-t border-dashed border-gold-400 inline-block" />
              <span>Recast to Amortizing P&amp;I at {recastYearLabel}</span>
            </span>
          )}
        </div>
      </div>

      {/* Interactive Timeline Comparison Table */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-serif font-bold text-white">
            Timeline Cash-Flow Comparison ({annualRate.toFixed(3)}% Rate ·{" "}
            {ioYears === 0 ? "Standard P&I" : `${ioYears}-Yr I/O Preference`})
          </h3>
          <span className="text-xs font-mono text-gray-400">
            Select any row to switch timeline
          </span>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B152C] border-b border-white/10 text-[11px] font-mono text-gray-400">
                <th className="py-2.5 px-4 font-semibold">Timeline</th>
                <th className="py-2.5 px-4 font-semibold">Structure</th>
                <th className="py-2.5 px-4 font-semibold text-right">Initial Monthly</th>
                <th className="py-2.5 px-4 font-semibold text-right">Post-I/O Monthly</th>
                <th className="py-2.5 px-4 font-semibold text-right">5-Yr Principal Paid</th>
                <th className="py-2.5 px-4 font-semibold text-right">Total Interest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-xs font-mono tabular-nums">
              {timelineComparison.map((row) => {
                const isSelected = row.years === termYears;
                return (
                  <tr
                    key={row.years}
                    onClick={() => handleSelectTerm(row.years)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-gold-500/12 text-white"
                        : "bg-transparent hover:bg-white/[0.03] text-gray-300"
                    }`}
                  >
                    <td className="py-2.5 px-4 font-semibold whitespace-nowrap">
                      <span className={isSelected ? "text-gold-300" : "text-white"}>
                        {row.label}
                      </span>
                      {isSelected && (
                        <span className="ml-2 text-[10px] text-gold-300 font-normal">
                          Active
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-gray-400 whitespace-nowrap">
                      {row.effectiveIoYears > 0
                        ? `${row.effectiveIoYears} Yr I/O + ${row.years - row.effectiveIoYears} Yr P&I`
                        : `${row.years} Yr Fixed P&I`}
                    </td>
                    <td className="py-2.5 px-4 text-right font-semibold text-white whitespace-nowrap">
                      {formatCurrency(row.initialMonthlyPayment)}/mo
                    </td>
                    <td className="py-2.5 px-4 text-right whitespace-nowrap">
                      {formatCurrency(row.postIoMonthlyPayment)}/mo
                    </td>
                    <td className="py-2.5 px-4 text-right text-emerald-300 whitespace-nowrap">
                      {formatCurrency(row.fiveYearEquityBuilt)}
                    </td>
                    <td className="py-2.5 px-4 text-right text-gray-300 whitespace-nowrap">
                      {formatCurrency(row.totalInterestPaid)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Amortization Schedule Ledger (Annual or Monthly) */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gold-400 shrink-0" />
            <h3 className="text-base font-serif font-bold text-white">
              Detailed Amortization Schedule
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {tableGranularity === "monthly" && (
              <div className="flex items-center gap-2">
                <label htmlFor="amort-year-select" className="text-xs font-mono text-gray-400">
                  Inspect Year:
                </label>
                <select
                  id="amort-year-select"
                  value={safeMonthlyYear}
                  onChange={(e) => setSelectedYearForMonthly(Number(e.target.value))}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0B152C] border border-white/15 text-xs font-mono text-white cursor-pointer"
                >
                  {schedule.annualRows.map((ar) => (
                    <option key={ar.year} value={ar.year}>
                      Year {ar.year} ({ar.phase})
                    </option>
                  ))}
                </select>
                {schedule.effectiveIoYears > 0 && (
                  <button
                    type="button"
                    onClick={() => setSelectedYearForMonthly(schedule.effectiveIoYears + 1)}
                    className="px-2.5 py-1.5 rounded-lg bg-gold-500/15 hover:bg-gold-500/25 border border-gold-400/40 text-[11px] font-mono text-gold-300 cursor-pointer whitespace-nowrap"
                  >
                    Jump to Recast (Yr {schedule.effectiveIoYears + 1})
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-1 p-1 rounded-lg bg-black/45 border border-white/10">
              <button
                type="button"
                onClick={() => setTableGranularity("annual")}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  tableGranularity === "annual"
                    ? "bg-white/15 text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Annual ({schedule.termYears} Yrs)
              </button>
              <button
                type="button"
                onClick={() => setTableGranularity("monthly")}
                className={`px-3 py-1 rounded-md text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                  tableGranularity === "monthly"
                    ? "bg-white/15 text-white font-semibold"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Monthly (Yr {safeMonthlyYear})
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto max-h-[380px] overflow-y-auto rounded-xl border border-white/10">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 z-10 bg-[#0B152C] border-b border-white/10">
              <tr className="text-[11px] font-mono text-gray-400">
                <th className="py-2.5 px-4 font-semibold">
                  {tableGranularity === "annual" ? "Year" : "Month"}
                </th>
                <th className="py-2.5 px-4 font-semibold">Phase</th>
                <th className="py-2.5 px-4 font-semibold text-right">
                  {tableGranularity === "annual" ? "Avg Monthly Pmt" : "Scheduled Payment"}
                </th>
                <th className="py-2.5 px-4 font-semibold text-right">Principal</th>
                <th className="py-2.5 px-4 font-semibold text-right">Interest</th>
                <th className="py-2.5 px-4 font-semibold text-right">Cumulative Interest</th>
                <th className="py-2.5 px-4 font-semibold text-right">Ending Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8 text-xs font-mono tabular-nums">
              {tableGranularity === "annual"
                ? schedule.annualRows.map((row) => {
                    const isRecastRow =
                      schedule.effectiveIoYears > 0 &&
                      row.year === schedule.effectiveIoYears + 1;
                    return (
                      <tr
                        key={row.year}
                        onClick={() => {
                          setSelectedYearForMonthly(row.year);
                          setTableGranularity("monthly");
                        }}
                        title="Click to inspect monthly breakdown for this year"
                        className={`transition-colors cursor-pointer ${
                          isRecastRow
                            ? "bg-amber-500/10 hover:bg-amber-500/15"
                            : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <td className="py-2.5 px-4 text-white font-semibold whitespace-nowrap">
                          Year {row.year}
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap">
                          <span
                            className={
                              row.phase === "Interest-Only"
                                ? "text-emerald-300"
                                : isRecastRow
                                ? "text-amber-300 font-semibold"
                                : "text-gray-400"
                            }
                          >
                            {isRecastRow ? "Recast · Amortizing" : row.phase}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-right text-white font-semibold whitespace-nowrap">
                          {formatCurrency(row.monthlyPayment)}/mo
                        </td>
                        <td className="py-2.5 px-4 text-right text-emerald-300 whitespace-nowrap">
                          {formatCurrency(row.principalPaid)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-amber-200 whitespace-nowrap">
                          {formatCurrency(row.interestPaid)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-gray-400 whitespace-nowrap">
                          {formatCurrency(row.cumulativeInterest)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-white whitespace-nowrap">
                          {formatCurrency(row.endingBalance)}
                        </td>
                      </tr>
                    );
                  })
                : visibleMonthlyRows.map((row) => {
                    const isFirstAmortMonth =
                      schedule.effectiveIoYears > 0 &&
                      row.month === schedule.effectiveIoYears * 12 + 1;
                    return (
                      <tr
                        key={row.month}
                        className={
                          isFirstAmortMonth
                            ? "bg-amber-500/10"
                            : "hover:bg-white/[0.03]"
                        }
                      >
                        <td className="py-2.5 px-4 text-white font-semibold whitespace-nowrap">
                          Mo {row.month}{" "}
                          <span className="text-gray-500 font-normal">
                            (Y{row.year}·M{row.monthInYear})
                          </span>
                        </td>
                        <td className="py-2.5 px-4 whitespace-nowrap">
                          <span
                            className={
                              row.phase === "Interest-Only"
                                ? "text-emerald-300"
                                : isFirstAmortMonth
                                ? "text-amber-300 font-semibold"
                                : "text-gray-400"
                            }
                          >
                            {isFirstAmortMonth ? "Recast · Amortizing" : row.phase}
                          </span>
                        </td>
                        <td className="py-2.5 px-4 text-right text-white font-semibold whitespace-nowrap">
                          {formatCurrency(row.payment)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-emerald-300 whitespace-nowrap">
                          {formatCurrency(row.principal)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-amber-200 whitespace-nowrap">
                          {formatCurrency(row.interest)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-gray-400 whitespace-nowrap">
                          {formatCurrency(row.cumulativeInterest)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-white whitespace-nowrap">
                          {formatCurrency(row.endingBalance)}
                        </td>
                      </tr>
                    );
                  })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Advisory Strip & CTA */}
      <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-xs text-gray-400 max-w-2xl leading-relaxed">
          <Info className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>
            <strong className="text-gray-200">Principal &amp; Interest Illustration:</strong> Figures exclude property taxes, hazard insurance, HOA dues, and mortgage insurance where applicable. Interest-only periods are available on qualifying DSCR, Non-QM, Jumbo, and Bank Statement programs across our 300+ wholesale lenders (NMLS ID: 2643979).
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            onAction(
              `Amortization Schedule Consultation — ${formatCurrency(loanAmount)} | ${
                schedule.termYears
              }-Yr Term | ${
                schedule.effectiveIoYears > 0
                  ? `${schedule.effectiveIoYears}-Yr Interest-Only`
                  : "Standard P&I"
              } @ ${annualRate.toFixed(3)}%`
            )
          }
          className="px-5 py-2.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-mono text-xs font-bold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Quote This Repayment Structure</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
