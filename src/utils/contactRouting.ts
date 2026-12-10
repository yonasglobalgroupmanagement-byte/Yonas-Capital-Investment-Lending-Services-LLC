export const YONAS_PHONE_DISPLAY = "(720) 862-6380";
export const YONAS_TEL_HREF = "tel:+17208626380";
export const YONAS_SMS_HREF = "sms:+17208626380";
export const HOME_LOANS_EMAIL = "ymengistu@nexalending.com";
export const BUSINESS_COMMERCIAL_EMAIL = "yonas@ygglobal.us";
/** Yonas's secure loan application and inquiry pages on the NEXA (my1003app) portal */
export const APPLY_URL = "https://1660690.my1003app.com/2643979/register?lang=en";
export const INQUIRY_URL = "https://1660690.my1003app.com/2643979/inquiry";

export type ContactGoalKey = "buy" | "refi" | "cash-out" | "investment" | "business";

export interface ContactContext {
  mode?: "contact" | "preapproval";
  sourceLabel?: string;
  loanType?: string;
  goal?: ContactGoalKey;
  programsCompared?: string[];
  creditRange?: string;
  propertyType?: string;
  loanAmount?: number | string;
  state?: string;
  chatSummary?: string;
  extraNotes?: string;
  forceEmail?: typeof HOME_LOANS_EMAIL | typeof BUSINESS_COMMERCIAL_EMAIL;
}

export const GOAL_LABELS: Record<ContactGoalKey, string> = {
  buy: "Buy a Home (Purchase)",
  refi: "Refinance Current Home",
  "cash-out": "Cash-Out Refinance / Home Equity",
  investment: "Investment / Rental / Fix-and-Flip",
  business: "Business / Commercial / SBA"
};

const BUSINESS_COMMERCIAL_KEYWORDS = [
  "business",
  "commercial",
  "investment",
  "investor",
  "dscr",
  "fix-and-flip",
  "fix and flip",
  "flip",
  "hard money",
  "construction",
  "sba",
  "llc",
  "cross-collateral",
  "cross collateral",
  "capital allocation",
  "portfolio",
  "rental",
  "bridge",
  "multi-family",
  "multifamily",
  "no doc",
  "no-doc"
];

const HOME_RESIDENTIAL_KEYWORDS = [
  "home loan",
  "home equity",
  "heloc",
  "heloan",
  "purchase",
  "refi",
  "refinance",
  "cash-out",
  "cash out",
  "fha",
  "203k",
  "203(k)",
  "va ",
  "va-",
  "va loan",
  "veteran",
  "usda",
  "conventional",
  "jumbo",
  "first-time",
  "first time",
  "primary residence",
  "primary home",
  "homebuyer",
  "pre-approved",
  "preapproval",
  "pre-approval",
  "mortgage"
];

/**
 * Picks ymengistu@nexalending.com for home loans & home refinancing,
 * and yonas@ygglobal.us for business, commercial, investment, DSCR, fix-and-flip, construction, SBA, and everything else.
 */
export function resolveRecipientEmail(ctx: ContactContext): typeof HOME_LOANS_EMAIL | typeof BUSINESS_COMMERCIAL_EMAIL {
  if (ctx.forceEmail) {
    return ctx.forceEmail;
  }
  if (ctx.mode === "preapproval") {
    return HOME_LOANS_EMAIL;
  }

  if (ctx.goal === "buy" || ctx.goal === "refi" || ctx.goal === "cash-out") {
    return HOME_LOANS_EMAIL;
  }
  if (ctx.goal === "investment" || ctx.goal === "business") {
    return BUSINESS_COMMERCIAL_EMAIL;
  }

  const combined = [
    ctx.loanType || "",
    ctx.sourceLabel || "",
    ctx.propertyType || "",
    ...(ctx.programsCompared || [])
  ]
    .join(" ")
    .toLowerCase();

  // Check explicit business/investment/commercial/construction/SBA keywords first
  const hasBusinessKeyword = BUSINESS_COMMERCIAL_KEYWORDS.some((kw) => combined.includes(kw));
  const hasHomeKeyword = HOME_RESIDENTIAL_KEYWORDS.some((kw) => combined.includes(kw));

  // Exception: One-Time Close Construction or FHA 203(k) explicitly for primary home vs general construction
  if (combined.includes("fha 203") || combined.includes("203(k)") || combined.includes("203k")) {
    return HOME_LOANS_EMAIL;
  }

  if (hasBusinessKeyword && !hasHomeKeyword) {
    return BUSINESS_COMMERCIAL_EMAIL;
  }
  if (hasHomeKeyword && !hasBusinessKeyword) {
    return HOME_LOANS_EMAIL;
  }
  if (hasBusinessKeyword && hasHomeKeyword) {
    // If specific business/investor program is explicitly named in loanType/sourceLabel, route to yonas@ygglobal.us
    const primaryText = `${ctx.loanType || ""} ${ctx.sourceLabel || ""}`.toLowerCase();
    if (BUSINESS_COMMERCIAL_KEYWORDS.some((kw) => primaryText.includes(kw))) {
      return BUSINESS_COMMERCIAL_EMAIL;
    }
    return HOME_LOANS_EMAIL;
  }

  return BUSINESS_COMMERCIAL_EMAIL;
}

export function inferGoalFromContext(ctx: ContactContext): ContactGoalKey {
  if (ctx.goal) return ctx.goal;
  const combined = `${ctx.loanType || ""} ${ctx.sourceLabel || ""} ${ctx.propertyType || ""}`.toLowerCase();
  if (combined.includes("cash-out") || combined.includes("cash out") || combined.includes("heloc") || combined.includes("heloan") || combined.includes("home equity")) {
    return "cash-out";
  }
  if (combined.includes("refi")) {
    return "refi";
  }
  if (combined.includes("sba") || combined.includes("commercial") || combined.includes("business")) {
    return "business";
  }
  if (
    combined.includes("dscr") ||
    combined.includes("invest") ||
    combined.includes("flip") ||
    combined.includes("hard money") ||
    combined.includes("llc") ||
    combined.includes("rental")
  ) {
    return "investment";
  }
  return "buy";
}

export function formatLoanAmountDisplay(amount?: number | string): string {
  if (amount === undefined || amount === null || amount === "") return "";
  if (typeof amount === "number") {
    return `$${amount.toLocaleString("en-US")}`;
  }
  return amount;
}

export interface MailtoSummaryInput {
  to: string;
  subject: string;
  name?: string;
  phone?: string;
  email?: string;
  goalLabel?: string;
  loanType?: string;
  creditRange?: string;
  propertyType?: string;
  loanAmount?: number | string;
  state?: string;
  programsCompared?: string[];
  chatSummary?: string;
  notes?: string;
}

export function buildMailtoHref(input: MailtoSummaryInput): string {
  const lines: string[] = [
    "Hello Yonas,",
    "",
    "I would like to discuss my financing options. Here is a summary of my request:",
    ""
  ];

  if (input.name) lines.push(`Name: ${input.name}`);
  if (input.phone) lines.push(`Phone: ${input.phone}`);
  if (input.email) lines.push(`Email: ${input.email}`);
  if (input.goalLabel) lines.push(`Financing Goal: ${input.goalLabel}`);
  if (input.loanType) lines.push(`Program / Topic: ${input.loanType}`);
  if (input.creditRange) lines.push(`Estimated Credit Range: ${input.creditRange}`);
  if (input.propertyType) lines.push(`Property Type: ${input.propertyType}`);
  const amt = formatLoanAmountDisplay(input.loanAmount);
  if (amt) lines.push(`Target Price / Loan Amount: ${amt}`);
  if (input.state) lines.push(`Property State: ${input.state}`);
  if (input.programsCompared && input.programsCompared.length > 0) {
    lines.push(`Programs Compared: ${input.programsCompared.join(", ")}`);
  }
  if (input.notes && input.notes.trim()) {
    lines.push("", "Additional Notes:", input.notes.trim());
  }
  if (input.chatSummary && input.chatSummary.trim()) {
    lines.push("", "Loan Assistant Chat Summary:", input.chatSummary.trim());
  }

  lines.push(
    "",
    "---",
    "Sent via Yonas Capital Investment & Lending Services LLC",
    "Yonas Ayalew Mengistu, NMLS #2643979 | NEXA Lending LLC, NMLS #1660690"
  );

  const body = lines.join("\n");
  return `mailto:${input.to}?subject=${encodeURIComponent(input.subject)}&body=${encodeURIComponent(body)}`;
}

export function openMailtoLink(href: string): void {
  const a = document.createElement("a");
  a.href = href;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
