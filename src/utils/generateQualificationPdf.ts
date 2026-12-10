/**
 * Client-Side Multi-Page PDF Generation Utility for Personalized Loan Program Fit Summaries
 * Produces a valid, standards-compliant PDF-1.4 binary document with exact byte xref offsets.
 */

export interface ExportedProgramRecommendation {
  name: string;
  categoryCode: string;
  categoryLabel: string;
  fitLabel: "Strong fit" | "Possible fit" | "Needs review";
  creditAlignmentLabel: string;
  propertyAlignmentLabel: string;
  sizingAlignmentLabel: string;
  minCreditScore: number;
  minLoanAmount: number;
  maxLoanAmount: number;
  bestFor: string;
  highlights: string[];
  underwritingNote: string;
}

export interface QualificationPdfInput {
  creditScoreDisplay: string;
  creditTierLabel: string;
  propertyTypeLabel: string;
  loanAmount: number;
  estimatedMonthlyPayment: number;
  borrowerProfileLabel: string;
  categoryFilterLabel: string;
  recommendations: ExportedProgramRecommendation[];
}

export interface QualificationPdfResult {
  reportId: string;
  fileName: string;
  timestamp: string;
  pageCount: number;
}

function normalizePdfText(raw: string): string {
  return raw
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2022/g, "*")
    .replace(/\u00B7/g, "|")
    .replace(/\u2192/g, "->")
    .replace(/\u2265/g, ">=")
    .replace(/\u2264/g, "<=")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text: string, maxChars: number): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  const words = clean.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function formatDollarCompact(amount: number): string {
  if (amount >= 1000000) {
    const m = amount / 1000000;
    return `$${Number.isInteger(m) ? m : m.toFixed(2)}M`;
  }
  return `$${Math.round(amount / 1000)}K`;
}

export function generateQualificationPdf(
  input: QualificationPdfInput
): QualificationPdfResult {
  const now = new Date();
  const dateStr = now.toISOString().split("T")[0];
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  const randCode = Math.random().toString(36).substring(2, 8).toUpperCase();
  const reportId = `YGL-FIT-${now.getFullYear()}-${randCode}`;
  const fileName = `Yonas_Loan_Program_Fit_Summary_${dateStr}_${randCode}.pdf`;

  const PAGE_WIDTH = 612;
  const PAGE_HEIGHT = 792;
  const MARGIN_X = 44;
  const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_X * 2;
  const FOOTER_LIMIT_Y = 74;

  const pages: string[] = [];
  let currentStream = "";
  let cursorY = PAGE_HEIGHT - 44;

  const pushText = (
    x: number,
    y: number,
    text: string,
    font: "F1" | "F2",
    size: number,
    rgb: [number, number, number] = [0.1, 0.14, 0.22]
  ) => {
    currentStream += `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg\n`;
    currentStream += `BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)} Tm (${normalizePdfText(text)}) Tj ET\n`;
  };

  const pushRect = (
    x: number,
    y: number,
    w: number,
    h: number,
    fillRgb: [number, number, number],
    strokeRgb?: [number, number, number]
  ) => {
    currentStream += `${fillRgb[0].toFixed(3)} ${fillRgb[1].toFixed(3)} ${fillRgb[2].toFixed(3)} rg\n`;
    if (strokeRgb) {
      currentStream += `${strokeRgb[0].toFixed(3)} ${strokeRgb[1].toFixed(3)} ${strokeRgb[2].toFixed(3)} RG 0.6 w\n`;
      currentStream += `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re B\n`;
    } else {
      currentStream += `${x.toFixed(1)} ${y.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f\n`;
    }
  };

  const pushLine = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    rgb: [number, number, number],
    width = 0.75
  ) => {
    currentStream += `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG ${width} w\n`;
    currentStream += `${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S\n`;
  };

  const startNewPage = (isFirstPage: boolean) => {
    if (currentStream) {
      pages.push(currentStream);
    }
    currentStream = "";

    if (isFirstPage) {
      pushRect(0, PAGE_HEIGHT - 104, PAGE_WIDTH, 104, [0.039, 0.075, 0.173]);
      pushRect(0, PAGE_HEIGHT - 108, PAGE_WIDTH, 4, [0.831, 0.686, 0.216]);

      pushText(
        MARGIN_X,
        PAGE_HEIGHT - 36,
        "YONAS CAPITAL INVESTMENT & LENDING SERVICES LLC",
        "F1",
        13.5,
        [0.95, 0.82, 0.42]
      );
      pushText(
        MARGIN_X,
        PAGE_HEIGHT - 56,
        "Personalized Loan Program Fit Summary",
        "F1",
        13,
        [1, 1, 1]
      );
      pushText(
        MARGIN_X,
        PAGE_HEIGHT - 74,
        "Yonas Ayalew Mengistu, NMLS #2643979  |  NEXA Lending LLC, NMLS #1660690  |  (720) 862-6380",
        "F2",
        8.5,
        [0.82, 0.86, 0.92]
      );
      pushText(
        MARGIN_X,
        PAGE_HEIGHT - 90,
        `Report ID: ${reportId}  |  Generated: ${dateStr} at ${timeStr}`,
        "F2",
        8,
        [0.68, 0.74, 0.84]
      );

      cursorY = PAGE_HEIGHT - 128;
    } else {
      pushRect(0, PAGE_HEIGHT - 44, PAGE_WIDTH, 44, [0.039, 0.075, 0.173]);
      pushRect(0, PAGE_HEIGHT - 46, PAGE_WIDTH, 2, [0.831, 0.686, 0.216]);
      pushText(
        MARGIN_X,
        PAGE_HEIGHT - 27,
        `YONAS CAPITAL LENDING  |  Program Fit Summary (${reportId})`,
        "F1",
        9.5,
        [0.95, 0.82, 0.42]
      );
      cursorY = PAGE_HEIGHT - 68;
    }
  };

  const ensureSpace = (neededHeight: number) => {
    if (cursorY - neededHeight < FOOTER_LIMIT_Y) {
      startNewPage(false);
    }
  };

  startNewPage(true);

  const strongCount = input.recommendations.filter((r) => r.fitLabel === "Strong fit").length;
  const possibleCount = input.recommendations.filter((r) => r.fitLabel === "Possible fit").length;

  pushText(MARGIN_X, cursorY, "1. BORROWER INPUT PROFILE & FIT SUMMARY", "F1", 10.5, [0.05, 0.1, 0.22]);
  cursorY -= 12;

  const summaryBoxHeight = 96;
  pushRect(
    MARGIN_X,
    cursorY - summaryBoxHeight,
    CONTENT_WIDTH,
    summaryBoxHeight,
    [0.965, 0.972, 0.985],
    [0.82, 0.85, 0.9]
  );

  const col1X = MARGIN_X + 14;
  const col2X = MARGIN_X + 272;
  let rowY = cursorY - 18;

  pushText(col1X, rowY, `Estimated Credit Score:  ${input.creditScoreDisplay}`, "F1", 9, [0.06, 0.11, 0.22]);
  pushText(col2X, rowY, `Target Loan Amount:  $${input.loanAmount.toLocaleString()}`, "F1", 9, [0.06, 0.11, 0.22]);
  rowY -= 15;

  pushText(col1X, rowY, `Credit Tier:  ${input.creditTierLabel}`, "F2", 8.5, [0.22, 0.27, 0.35]);
  pushText(
    col2X,
    rowY,
    `Illustrative 30-Yr P&I:  $${input.estimatedMonthlyPayment.toLocaleString()}/mo`,
    "F2",
    8.5,
    [0.22, 0.27, 0.35]
  );
  rowY -= 15;

  pushText(col1X, rowY, `Property Type:  ${input.propertyTypeLabel}`, "F2", 8.5, [0.22, 0.27, 0.35]);
  pushText(col2X, rowY, `Borrower Focus:  ${input.borrowerProfileLabel}`, "F2", 8.5, [0.22, 0.27, 0.35]);
  rowY -= 15;

  pushLine(MARGIN_X + 12, rowY + 6, MARGIN_X + CONTENT_WIDTH - 12, rowY + 6, [0.84, 0.87, 0.91], 0.5);
  rowY -= 10;

  pushText(
    col1X,
    rowY,
    `Matched Programs:  ${input.recommendations.length} (${input.categoryFilterLabel})`,
    "F1",
    9,
    [0.05, 0.38, 0.25]
  );
  pushText(
    col2X,
    rowY,
    `Strong Fit: ${strongCount}   |   Possible Fit: ${possibleCount}`,
    "F1",
    9,
    [0.05, 0.38, 0.25]
  );

  cursorY -= summaryBoxHeight + 22;

  pushText(
    MARGIN_X,
    cursorY,
    `2. RECOMMENDED LOAN PROGRAMS BY FIT (${input.recommendations.length} MATCHED)`,
    "F1",
    10.5,
    [0.05, 0.1, 0.22]
  );
  cursorY -= 6;
  pushLine(MARGIN_X, cursorY, MARGIN_X + CONTENT_WIDTH, cursorY, [0.831, 0.686, 0.216], 1);
  cursorY -= 14;

  if (input.recommendations.length === 0) {
    pushText(
      MARGIN_X,
      cursorY,
      "No programs matched that exact filter combination. Contact Yonas at (720) 862-6380 for custom options.",
      "F2",
      9,
      [0.3, 0.35, 0.42]
    );
    cursorY -= 24;
  } else {
    input.recommendations.forEach((rec, index) => {
      const bestForLines = wrapText(`Best For: ${rec.bestFor}`, 92);
      const highlightsText = rec.highlights.slice(0, 3).join("  |  ");
      const highlightLines = wrapText(`Key Benefits: ${highlightsText}`, 92);
      const noteLines = wrapText(`Program Note: ${rec.underwritingNote}`, 92);

      const blockHeight =
        44 +
        bestForLines.length * 11 +
        highlightLines.length * 11 +
        noteLines.length * 11 +
        12;

      ensureSpace(blockHeight + 10);

      pushRect(
        MARGIN_X,
        cursorY - blockHeight,
        CONTENT_WIDTH,
        blockHeight,
        [0.992, 0.994, 0.998],
        [0.85, 0.87, 0.91]
      );

      let innerY = cursorY - 16;

      pushText(
        MARGIN_X + 12,
        innerY,
        `${index + 1}. ${rec.name}  [Category ${rec.categoryCode}]`,
        "F1",
        10.5,
        [0.04, 0.08, 0.18]
      );

      const fitColor: [number, number, number] =
        rec.fitLabel === "Strong fit"
          ? [0.04, 0.47, 0.31]
          : rec.fitLabel === "Possible fit"
          ? [0.64, 0.44, 0.04]
          : [0.72, 0.28, 0.08];

      pushText(
        MARGIN_X + CONTENT_WIDTH - 130,
        innerY,
        `Fit: ${rec.fitLabel}`,
        "F1",
        10,
        fitColor
      );

      innerY -= 14;

      const minFicoStr = rec.minCreditScore <= 300 ? "No FICO Required" : `${rec.minCreditScore}+ FICO`;
      const rangeStr = `${formatDollarCompact(rec.minLoanAmount)} - ${formatDollarCompact(rec.maxLoanAmount)}`;
      pushText(
        MARGIN_X + 12,
        innerY,
        `Guidelines: Min Credit ${minFicoStr}  |  Loan Range: ${rangeStr}  |  ${rec.creditAlignmentLabel}  |  ${rec.sizingAlignmentLabel}`,
        "F2",
        7.8,
        [0.34, 0.39, 0.47]
      );

      innerY -= 13;

      for (const line of bestForLines) {
        pushText(MARGIN_X + 12, innerY, line, "F1", 8.2, [0.12, 0.17, 0.26]);
        innerY -= 11;
      }

      for (const line of highlightLines) {
        pushText(MARGIN_X + 12, innerY, line, "F2", 8, [0.22, 0.27, 0.35]);
        innerY -= 11;
      }

      for (const line of noteLines) {
        pushText(MARGIN_X + 12, innerY, line, "F2", 7.8, [0.35, 0.4, 0.48]);
        innerY -= 11;
      }

      cursorY -= blockHeight + 10;
    });
  }

  ensureSpace(92);
  cursorY -= 6;
  pushRect(MARGIN_X, cursorY - 76, CONTENT_WIDTH, 76, [0.97, 0.96, 0.93], [0.85, 0.77, 0.56]);

  pushText(
    MARGIN_X + 12,
    cursorY - 16,
    "NON-BINDING EDUCATIONAL FIT SUMMARY & DISCLOSURE",
    "F1",
    8.5,
    [0.45, 0.32, 0.05]
  );

  const disclosureLines = wrapText(
    "This report provides a non-binding educational summary of loan program fit based solely on your self-reported credit range, property type, and target loan amount. It is not a formal credit decision, loan commitment, rate lock, or TILA Loan Estimate. Final pre-approval and rates depend on a full application, credit review, documentation, and market pricing. Contact Yonas Ayalew Mengistu (NMLS #2643979 | NEXA Lending LLC NMLS #1660690 | Equal Housing Opportunity) at (720) 862-6380.",
    102
  );

  let discY = cursorY - 29;
  for (const line of disclosureLines) {
    pushText(MARGIN_X + 12, discY, line, "F2", 7.5, [0.28, 0.25, 0.2]);
    discY -= 10;
  }

  pages.push(currentStream);

  const totalPages = pages.length;
  const finalizedStreams = pages.map((stream, i) => {
    let footer = "";
    footer += `0.850 0.870 0.900 RG 0.5 w ${MARGIN_X} 52 m ${PAGE_WIDTH - MARGIN_X} 52 l S\n`;
    footer += `0.420 0.460 0.520 rg\n`;
    footer += `BT /F2 7.5 Tf 1 0 0 1 ${MARGIN_X} 38 Tm (${normalizePdfText(
      `Yonas Capital Lending  |  NMLS #2643979  |  NEXA Lending LLC NMLS #1660690  |  Ref: ${reportId}`
    )}) Tj ET\n`;
    footer += `BT /F1 7.5 Tf 1 0 0 1 ${PAGE_WIDTH - MARGIN_X - 58} 38 Tm (${normalizePdfText(
      `Page ${i + 1} of ${totalPages}`
    )}) Tj ET\n`;
    return stream + footer;
  });

  const encoder = new TextEncoder();
  const byteLen = (s: string) => encoder.encode(s).length;

  const kidsRefs = finalizedStreams.map((_, i) => `${5 + i * 2} 0 R`).join(" ");

  const objects: string[] = [
    `1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n`,
    `2 0 obj\n<< /Type /Pages /Kids [${kidsRefs}] /Count ${totalPages} >>\nendobj\n`,
    `3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n`,
    `4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n`
  ];

  finalizedStreams.forEach((stream, i) => {
    const pageObjId = 5 + i * 2;
    const contentObjId = 6 + i * 2;
    const streamByteLength = byteLen(stream);

    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${stream}endstream\nendobj\n`
    );
  });

  const header = "%PDF-1.4\n";
  let runningOffset = byteLen(header);
  const offsets: number[] = [];

  for (const obj of objects) {
    offsets.push(runningOffset);
    runningOffset += byteLen(obj);
  }

  const xrefOffset = runningOffset;
  const totalObjects = objects.length + 1;
  const pad10 = (n: number) => n.toString().padStart(10, "0");

  let xref = `xref\n0 ${totalObjects}\n`;
  xref += "0000000000 65535 f \n";
  for (const off of offsets) {
    xref += `${pad10(off)} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${totalObjects} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  const fullPdf = header + objects.join("") + xref + trailer;

  const blob = new Blob([fullPdf], { type: "application/pdf" });
  const downloadUrl = URL.createObjectURL(blob);

  const anchor = document.createElement("a");
  anchor.href = downloadUrl;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  setTimeout(() => {
    URL.revokeObjectURL(downloadUrl);
  }, 10000);

  return {
    reportId,
    fileName,
    timestamp: `${dateStr} ${timeStr}`,
    pageCount: totalPages
  };
}
