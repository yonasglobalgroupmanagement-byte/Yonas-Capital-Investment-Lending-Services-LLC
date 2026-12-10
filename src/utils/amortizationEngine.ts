export type RepaymentTimelineYears = 10 | 15 | 20 | 30 | 40;
export type InterestOnlyYears = 0 | 3 | 5 | 7 | 10;

export const REPAYMENT_TIMELINES: {
  years: RepaymentTimelineYears;
  label: string;
  note: string;
}[] = [
  { years: 10, label: "10-Year", note: "Fastest equity payoff" },
  { years: 15, label: "15-Year", note: "Accelerated amortization" },
  { years: 20, label: "20-Year", note: "Balanced payoff & cash flow" },
  { years: 30, label: "30-Year", note: "Standard conventional / DSCR" },
  { years: 40, label: "40-Year", note: "Extended Non-QM cash flow" }
];

export const INTEREST_ONLY_OPTIONS: {
  years: InterestOnlyYears;
  label: string;
  shortLabel: string;
}[] = [
  { years: 0, label: "No Interest-Only (Standard P&I)", shortLabel: "None (0 Yr)" },
  { years: 3, label: "3-Year Interest-Only", shortLabel: "3 Yr I/O" },
  { years: 5, label: "5-Year Interest-Only", shortLabel: "5 Yr I/O" },
  { years: 7, label: "7-Year Interest-Only", shortLabel: "7 Yr I/O" },
  { years: 10, label: "10-Year Interest-Only", shortLabel: "10 Yr I/O" }
];

export interface MonthlyAmortizationRow {
  month: number;
  year: number;
  monthInYear: number;
  phase: "Interest-Only" | "Amortizing";
  beginningBalance: number;
  payment: number;
  principal: number;
  interest: number;
  cumulativeInterest: number;
  cumulativePrincipal: number;
  endingBalance: number;
}

export interface AnnualAmortizationRow {
  year: number;
  phase: "Interest-Only" | "Amortizing" | "Transition";
  monthlyPayment: number;
  annualPayment: number;
  principalPaid: number;
  interestPaid: number;
  monthlyPrincipalAvg: number;
  monthlyInterestAvg: number;
  cumulativeInterest: number;
  cumulativePrincipal: number;
  endingBalance: number;
}

export interface AmortizationSummary {
  loanAmount: number;
  annualRate: number;
  termYears: RepaymentTimelineYears;
  effectiveIoYears: InterestOnlyYears;
  amortizingYears: number;
  initialMonthlyPayment: number;
  postIoMonthlyPayment: number;
  standardSameTermPayment: number;
  monthlyIoCashFlowSavings: number;
  postIoPaymentStepUp: number;
  fiveYearTotalOutflow: number;
  fiveYearEquityBuilt: number;
  totalInterestPaid: number;
  standardSameTermTotalInterest: number;
  extraLifetimeInterestFromIo: number;
  totalCostOfLoan: number;
  monthlyRows: MonthlyAmortizationRow[];
  annualRows: AnnualAmortizationRow[];
}

export function getEffectiveInterestOnlyYears(
  termYears: RepaymentTimelineYears,
  requestedIoYears: InterestOnlyYears
): InterestOnlyYears {
  if (requestedIoYears >= termYears) {
    // Ensure at least a 3-year amortizing tail on 10-year notes
    return 7;
  }
  return requestedIoYears;
}

export function computeMonthlyPI(
  principal: number,
  annualRatePercent: number,
  totalMonths: number
): number {
  if (principal <= 0 || totalMonths <= 0) return 0;
  const r = annualRatePercent / 100 / 12;
  if (r <= 0) return principal / totalMonths;
  const factor = Math.pow(1 + r, totalMonths);
  return (principal * (r * factor)) / (factor - 1);
}

export function calculateAmortizationSchedule(
  loanAmount: number,
  annualRatePercent: number,
  termYears: RepaymentTimelineYears,
  requestedIoYears: InterestOnlyYears
): AmortizationSummary {
  const safePrincipal = Math.max(25000, loanAmount);
  const safeRate = Math.max(0.5, Math.min(20, annualRatePercent));
  const effectiveIoYears = getEffectiveInterestOnlyYears(termYears, requestedIoYears);

  const totalMonths = termYears * 12;
  const ioMonths = effectiveIoYears * 12;
  const amortizingMonths = totalMonths - ioMonths;
  const r = safeRate / 100 / 12;

  const ioMonthlyPayment = safePrincipal * r;
  const amortMonthlyPayment = computeMonthlyPI(safePrincipal, safeRate, amortizingMonths);
  const standardSameTermPayment = computeMonthlyPI(safePrincipal, safeRate, totalMonths);

  const initialMonthlyPayment = ioMonths > 0 ? ioMonthlyPayment : amortMonthlyPayment;
  const postIoMonthlyPayment = amortMonthlyPayment;

  const monthlyRows: MonthlyAmortizationRow[] = [];
  let balance = safePrincipal;
  let cumulativeInterest = 0;
  let cumulativePrincipal = 0;

  for (let month = 1; month <= totalMonths; month++) {
    const year = Math.ceil(month / 12);
    const monthInYear = ((month - 1) % 12) + 1;
    const isIo = month <= ioMonths;
    const beginningBalance = balance;

    const interest = beginningBalance * r;
    let principal = 0;
    let payment = 0;

    if (isIo) {
      payment = interest;
      principal = 0;
    } else {
      const scheduledPrincipal = amortMonthlyPayment - interest;
      if (month === totalMonths || scheduledPrincipal >= beginningBalance) {
        principal = beginningBalance;
        payment = principal + interest;
      } else {
        principal = Math.max(0, scheduledPrincipal);
        payment = amortMonthlyPayment;
      }
    }

    balance = Math.max(0, beginningBalance - principal);
    cumulativeInterest += interest;
    cumulativePrincipal += principal;

    monthlyRows.push({
      month,
      year,
      monthInYear,
      phase: isIo ? "Interest-Only" : "Amortizing",
      beginningBalance,
      payment,
      principal,
      interest,
      cumulativeInterest,
      cumulativePrincipal,
      endingBalance: balance
    });
  }

  // Build annual aggregates
  const annualRows: AnnualAmortizationRow[] = [];
  for (let y = 1; y <= termYears; y++) {
    const yearSlice = monthlyRows.slice((y - 1) * 12, y * 12);
    if (yearSlice.length === 0) continue;

    const annualPayment = yearSlice.reduce((sum, row) => sum + row.payment, 0);
    const principalPaid = yearSlice.reduce((sum, row) => sum + row.principal, 0);
    const interestPaid = yearSlice.reduce((sum, row) => sum + row.interest, 0);
    const lastRow = yearSlice[yearSlice.length - 1];

    const hasIo = yearSlice.some((row) => row.phase === "Interest-Only");
    const hasAmort = yearSlice.some((row) => row.phase === "Amortizing");
    const phase: AnnualAmortizationRow["phase"] =
      hasIo && hasAmort ? "Transition" : hasIo ? "Interest-Only" : "Amortizing";

    annualRows.push({
      year: y,
      phase,
      monthlyPayment: annualPayment / yearSlice.length,
      annualPayment,
      principalPaid,
      interestPaid,
      monthlyPrincipalAvg: principalPaid / yearSlice.length,
      monthlyInterestAvg: interestPaid / yearSlice.length,
      cumulativeInterest: lastRow.cumulativeInterest,
      cumulativePrincipal: lastRow.cumulativePrincipal,
      endingBalance: lastRow.endingBalance
    });
  }

  // 5-Year cash flow window (first 60 months)
  const first60 = monthlyRows.slice(0, Math.min(60, monthlyRows.length));
  const fiveYearTotalOutflow = first60.reduce((sum, row) => sum + row.payment, 0);
  const fiveYearEquityBuilt = first60.reduce((sum, row) => sum + row.principal, 0);

  // Standard 0-Yr I/O total interest for exact lifetime comparison
  const standardSameTermTotalInterest = standardSameTermPayment * totalMonths - safePrincipal;
  const totalInterestPaid = cumulativeInterest;
  const extraLifetimeInterestFromIo = Math.max(0, totalInterestPaid - standardSameTermTotalInterest);

  return {
    loanAmount: safePrincipal,
    annualRate: safeRate,
    termYears,
    effectiveIoYears,
    amortizingYears: termYears - effectiveIoYears,
    initialMonthlyPayment,
    postIoMonthlyPayment,
    standardSameTermPayment,
    monthlyIoCashFlowSavings: Math.max(0, standardSameTermPayment - initialMonthlyPayment),
    postIoPaymentStepUp:
      effectiveIoYears > 0 ? Math.max(0, postIoMonthlyPayment - initialMonthlyPayment) : 0,
    fiveYearTotalOutflow,
    fiveYearEquityBuilt,
    totalInterestPaid,
    standardSameTermTotalInterest,
    extraLifetimeInterestFromIo,
    totalCostOfLoan: safePrincipal + totalInterestPaid,
    monthlyRows,
    annualRows
  };
}

export function getSuggestedRateFromCreditScore(creditScore: number, noFicoMode: boolean): number {
  if (noFicoMode) return 8.25;
  if (creditScore >= 760) return 6.25;
  if (creditScore >= 720) return 6.5;
  if (creditScore >= 680) return 6.75;
  if (creditScore >= 640) return 7.125;
  if (creditScore >= 580) return 7.5;
  return 8.5;
}

export function exportAmortizationCsv(summary: AmortizationSummary): void {
  const headers = [
    "Month",
    "Year",
    "Phase",
    "Beginning Balance",
    "Scheduled Payment",
    "Principal",
    "Interest",
    "Cumulative Interest",
    "Ending Balance"
  ];

  const rows = summary.monthlyRows.map((r) => [
    r.month,
    r.year,
    r.phase,
    r.beginningBalance.toFixed(2),
    r.payment.toFixed(2),
    r.principal.toFixed(2),
    r.interest.toFixed(2),
    r.cumulativeInterest.toFixed(2),
    r.endingBalance.toFixed(2)
  ]);

  const csvContent = [
    `Yonas Global Lending and Capital Management - Amortization Schedule Preview`,
    `Loan Amount,$${summary.loanAmount.toFixed(2)},Interest Rate,${summary.annualRate.toFixed(3)}%,Term,${summary.termYears} Years,Interest-Only Period,${summary.effectiveIoYears} Years`,
    "",
    headers.join(","),
    ...rows.map((r) => r.join(","))
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dateTag = new Date().toISOString().split("T")[0];
  link.href = url;
  link.download = `Yonas_Amortization_${summary.termYears}Yr_${summary.effectiveIoYears}YrIO_${dateTag}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
