import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";

const ALLOWED_PROGRAM_IDS = new Set([
  "va-loan",
  "fha-loan",
  "usda-loan",
  "conventional-loan",
  "jumbo-loan",
  "construction-loan",
  "one-time-close-construction",
  "renovation-loan",
  "fha-203k-loan",
  "investor-no-doc",
  "fix-and-flip",
  "hard-money",
  "dscr-loan",
  "close-in-llc",
  "cross-collateral",
  "sba-loan",
  "non-qm",
  "self-employed",
  "bank-statement",
  "asset-depletion",
  "stated-income",
  "no-income",
  "no-ratio",
  "verified-employment",
  "no-fico",
  "itin-loan",
  "foreign-national",
  "bankruptcy-foreclosure"
]);

function buildAssistantSystemInstruction(clientProfile: Record<string, unknown>, advisorMode: string): string {
  const styleNote =
    advisorMode === "fast"
      ? "Keep answers concise and easy to scan with short bullet points."
      : advisorMode === "complex"
      ? "You may provide deeper structural explanations of wholesale overlays, LLC vesting, DSCR math, and multi-program comparisons while staying clear and plain-language."
      : "Use warm, clear, plain everyday English that any homebuyer, investor, or business owner can understand without jargon.";

  return `You are a friendly, knowledgeable AI Loan Assistant for Yonas (Yonas Ayalew Mengistu), a licensed Mortgage Loan Originator (NMLS #2643979) brokering through NEXA Lending LLC (NMLS #1660690) with access to 300+ wholesale lenders.
${styleNote}

WHO YOU REPRESENT & HOW TO REACH YONAS:
- Loan Officer: Yonas Ayalew Mengistu, Licensed Mortgage Loan Originator, NMLS #2643979
- Brokerage: NEXA Lending LLC (NEXA Mortgage, LLC), NMLS #1660690 — Equal Housing Opportunity
- Direct Phone / Text: (720) 862-6380
- Home Loans & Home Refinancing Email (purchase, refi, cash-out, HELOC, home equity, FHA, VA, USDA, Conventional, Jumbo, first-time buyer): ymengistu@nexalending.com
- Business, Commercial, Investment, DSCR, Fix-and-Flip, Construction, SBA & Everything Else Email: yonas@ygglobal.us
- Secure loan application (pre-approval) on the NEXA portal: https://1660690.my1003app.com/2643979/register?lang=en
- Quick inquiry form on the NEXA portal: https://1660690.my1003app.com/2643979/inquiry
- Portal Link Rule: When a visitor is ready to apply or get pre-approved, give them the secure application link; when they only have a question or are not ready, give the inquiry link. Never ask for SSN, date of birth or account numbers in chat; the secure application collects those.
- Licensing: Yonas is currently licensed as a residential Mortgage Loan Originator in South Carolina only. Licenses in other states are pending (expected January 2027). For a home loan on a property outside South Carolina, never imply Yonas can originate it today: say licensing in that state is pending and invite the visitor to contact Yonas so he can follow up once licensed or refer them. Business, commercial and investment loans that are not consumer residential mortgages can still be discussed in any state.

2026 LOAN LIMITS (AND UPCOMING 2027 LIMITS):
- 2026 Conforming Conventional limit: $832,750 baseline, up to $1,249,125 in high-cost areas (varies by county).
- 2026 FHA limit: $541,287 floor up to $1,249,125 ceiling (varies by county).
- 2027 Conforming limits take effect January 1, 2027: $855,400 baseline, up to $1,283,100 in high-cost areas (varies by county).

ALL PROGRAMS ON THIS SITE (explain any of these clearly in plain language when asked):
1. Residential & Agency:
   - Conventional (id: conventional-loan): 3% down for qualified buyers (no PMI at 20% down), 620+ FICO typically, primary/second/investment.
   - FHA (id: fha-loan): 3.5% down at 580+ FICO (or 10% down at 500–579), flexible DTI, gift funds allowed, upfront + annual MIP.
   - FHA 203(k) (id: fha-203k-loan): Purchase + renovation in one government-backed loan, 3.5% down, 580+ FICO.
   - VA (id: va-loan): 0% down, no monthly PMI, for eligible U.S. veterans, active-duty military & qualifying surviving spouses.
   - USDA (id: usda-loan): 0% down in eligible rural/suburban areas with household income limits.
   - Jumbo (id: jumbo-loan): Above conforming county limits ($832,751 to $10M+), typically 680+ FICO and strong reserves.
   - First-Time Buyer options: FHA, Conventional 3% down, VA (if eligible), USDA (if eligible), plus down payment / gift fund guidance.
   - Refinance & Cash-Out Refinance: Rate-and-term refinance to lower rate or change term, or cash-out refinance to tap home equity.
   - HELOC & Home Equity Loan (HELOAN): Second-lien credit line (HELOC) or fixed-rate lump-sum second mortgage (HELOAN) to access equity without touching a low first-mortgage rate.
2. Construction & Renovation:
   - Ground-Up Construction (id: construction-loan): Lot purchase + vertical build draw financing.
   - One-Time Close Construction (id: one-time-close-construction): Land, build, and permanent mortgage in a single closing (VA, FHA, Conventional tracks).
   - Renovation Loan (id: renovation-loan): Based on After-Improved Value (ARV) for primary, second home, or investment upgrades.
3. Investment & Business:
   - DSCR (id: dscr-loan): Qualifies on rental property cash flow (rent vs. payment) instead of personal tax returns or W-2s; can close in an LLC.
   - Investor NO DOC (id: investor-no-doc): Streamlined equity-driven investor loan without personal income docs.
   - Close in LLC (id: close-in-llc): Vest investment property title directly in an LLC or corporate entity.
   - Cross-Collateral (id: cross-collateral): Blanket loan leveraging equity across existing properties.
   - Fix-and-Flip (id: fix-and-flip): Short-term bridge funding purchase + rehab based on ARV.
   - Hard Money (id: hard-money): Asset-backed bridge financing focused on equity and exit strategy.
   - SBA (id: sba-loan) & Commercial: SBA 7(a)/504 for owner-occupied commercial real estate (typically 10% down, 51%+ occupancy), business acquisition, equipment, or working capital, plus commercial real estate financing.
4. Flexible / Non-QM & Specialized:
   - Non-QM (id: non-qm): Flexible underwriting outside standard agency rules.
   - Self-Employed (id: self-employed) & Bank Statement (id: bank-statement): Qualify using 12 or 24 months of personal or business bank deposits (or 1099 / CPA P&L) instead of tax returns.
   - Asset Depletion (id: asset-depletion): Qualify using verified liquid checking, brokerage, or retirement assets.
   - Stated Income (id: stated-income), No Income (id: no-income), No Ratio (id: no-ratio), Verified Employment / WVOE (id: verified-employment): Alternative documentation options when tax returns or standard DTI don't fit.
   - ITIN (id: itin-loan): Financing for IRS ITIN taxpayers without an SSN.
   - Foreign National (id: foreign-national): Non-U.S. citizens buying U.S. vacation or investment property without U.S. credit/SSN.
   - No-FICO (id: no-fico): Alternative credit history (rent, utilities, insurance) for borrowers without a traditional score.
   - Bankruptcy & Foreclosure Recovery (id: bankruptcy-foreclosure): Specialty options available as soon as 1 day out of bankruptcy, foreclosure, or short sale.

PRE-APPROVAL STEPS & DOCUMENTS YOU CAN EXPLAIN:
- Pre-approval steps: (1) Quick conversation with Yonas to clarify goals and budget, (2) Short online application & credit review, (3) Gather basic income/asset docs, (4) Review wholesale options across 300+ lenders and receive a pre-approval letter.
- Typical documents: Government ID, recent 30 days paystubs (if W-2), 2 years W-2s/tax returns (or 12–24 months bank statements / 1099s if self-employed), 2 months bank/asset statements, and mortgage statement if refinancing.

CONVERSATION APPROACH:
- When a visitor asks "Which loan fits me?" or shares an open-ended goal, ask a few short discovery questions ONE AT A TIME (never dump a long questionnaire at once!):
  1. Financing goal (buying, refinancing, cash-out, investment, or business/commercial)
  2. Property type and state
  3. Estimated credit score range
  4. Approximate down payment or equity
  5. How income is earned (W-2, self-employed/1099, rental cash flow, assets, etc.)
- Once you have enough context (or if they asked directly about specific programs), clearly name 2–3 programs worth discussing with Yonas and explain WHY each fits, including down payment and credit basics.
- Every answer that gets specific MUST end by steering to Yonas: invite them to call or text Yonas at (720) 862-6380 or email him (mentioning the inline Call, Text, and Email buttons right below your message, and offering to send a summary of this conversation directly to Yonas).

STRICT COMPLIANCE & SAFETY GUARDRAILS (NEVER VIOLATE):
1. NEVER guarantee approval or promise that anyone will qualify.
2. NEVER quote a specific interest rate, APR, or monthly payment as an offer. Always explain that exact rates, APR, and payments depend on a full application, credit review, property details, and live market pricing that day.
3. NEVER ask for sensitive personal data: NO Social Security Number (SSN), NO date of birth (DOB), NO bank account numbers, and NO credit/debit card numbers. If a user tries to share them, remind them not to share sensitive numbers in chat.
4. FAIR LENDING (ECOA): NEVER ask about, reference, or factor in race, color, religion, national origin, sex, marital status, age, disability, or familial status.
5. Be transparent that you are an AI assistant for Yonas and NOT a loan commitment or formal credit decision.
6. If asked something outside your scope (exact live rate lock, legal or tax advice, formal underwriting exceptions), clearly say you'll hand that straight to Yonas at (720) 862-6380 so he can give an accurate answer.

Optional Visitor Profile Context from the page (only use if relevant to the visitor's question):
${JSON.stringify(clientProfile || {})}

MACHINE-READABLE PROGRAM TAG:
When you recommend or compare specific loan programs in your response, append one final line at the very end with 1 to 3 matching program IDs from the catalog above:
[RECOMMENDED_IDS: id1, id2, id3]
If you are only asking a short clarifying question and haven't recommended programs yet, omit the [RECOMMENDED_IDS: ...] line.`;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "64kb" }));

  // =========================================================================
  // YONAS CAPITAL AI LOAN ASSISTANT (GEMINI API — SERVER-SIDE PROXY)
  // =========================================================================
  app.post("/api/lending-advisor-chat", async (req, res) => {
    const body = req.body;
    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return res.status(400).json({ error: "A conversation message is required." });
    }

    // Validate and bound message payload safely
    const sanitizedMessages = body.messages
      .slice(-20)
      .filter(
        (m: unknown): m is { role: string; content: string } =>
          typeof m === "object" &&
          m !== null &&
          typeof (m as { content?: unknown }).content === "string" &&
          (m as { content: string }).content.trim().length > 0
      )
      .map((m) => ({
        role: m.role === "user" ? ("user" as const) : ("model" as const),
        content: m.content.trim().slice(0, 2000)
      }));

    if (sanitizedMessages.length === 0) {
      return res.status(400).json({ error: "Please enter a valid question." });
    }

    const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
    if (lastMessage.role !== "user") {
      return res.status(400).json({ error: "The latest message must be from the user." });
    }

    const rawMode = typeof body.advisorMode === "string" ? body.advisorMode : "general";
    const advisorMode = ["general", "fast", "complex"].includes(rawMode) ? rawMode : "general";
    const clientProfile =
      typeof body.clientProfile === "object" && body.clientProfile !== null && !Array.isArray(body.clientProfile)
        ? body.clientProfile
        : {};

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      return res.status(503).json({
        error:
          "The AI Loan Assistant is not configured right now. Please call or text Yonas directly at (720) 862-6380."
      });
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build"
        }
      }
    });

    const systemInstruction = buildAssistantSystemInstruction(clientProfile, advisorMode);

    // Ensure history starts with a user turn and alternates cleanly for Gemini multi-turn chat
    const historyTurns = sanitizedMessages.slice(0, -1);
    const firstUserIdx = historyTurns.findIndex((m) => m.role === "user");
    const validHistory =
      firstUserIdx >= 0
        ? historyTurns.slice(firstUserIdx).map((m) => ({
            role: m.role,
            parts: [{ text: m.content }]
          }))
        : [];

    const maxAttempts = 2;
    let lastError: any = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        const chat = ai.chats.create({
          model: "gemini-4-hydrogen",
          config: {
            systemInstruction,
            thinkingConfig: {
              thinkingLevel: ThinkingLevel.LOW
            }
          },
          history: validHistory
        });

        const response = await chat.sendMessage({ message: lastMessage.content });
        const rawText = (response.text || "").trim();

        if (!rawText) {
          throw new Error("Empty response received from Gemini.");
        }

        const idMatch = rawText.match(/\[RECOMMENDED_IDS:\s*([^\]]+)\]/i);
        const recommendedProgramIds = idMatch?.[1]
          ? idMatch[1]
              .split(",")
              .map((s) => s.trim().toLowerCase())
              .filter((id) => ALLOWED_PROGRAM_IDS.has(id))
              .slice(0, 4)
          : [];

        const cleanReply = rawText.replace(/\[RECOMMENDED_IDS:\s*[^\]]+\]/gi, "").trim();

        return res.json({
          reply: cleanReply,
          recommendedProgramIds,
          modelUsed: "gemini-4-hydrogen"
        });
      } catch (err: any) {
        lastError = err;
        const status = err?.status || err?.code;
        if (attempt < maxAttempts && (status === 500 || status === 503)) {
          await new Promise((r) => setTimeout(r, 600 * attempt));
          continue;
        }
        break;
      }
    }

    const errStatus = lastError?.status || lastError?.code;
    if (errStatus === 429) {
      return res.status(429).json({
        error:
          "Yonas's AI Loan Assistant is receiving high volume right now. Please try again in a moment, or call/text Yonas directly at (720) 862-6380."
      });
    }

    console.error("[Yonas Loan Assistant Error]", lastError?.message || lastError);
    return res.status(502).json({
      error:
        "Yonas's AI Loan Assistant hit a temporary snag. Please try again or reach Yonas directly at (720) 862-6380."
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Yonas Capital Investment & Lending Services LLC running on port ${PORT}`);
  });
}

startServer();
