import React, { useState } from "react";
import { ChevronDown, Phone, Mail } from "lucide-react";
import { FAQ_DATABASE } from "./ExecutiveInquiryAccordion";
import {
  BUSINESS_COMMERCIAL_EMAIL,
  HOME_LOANS_EMAIL,
  YONAS_PHONE_DISPLAY,
  YONAS_TEL_HREF
} from "../utils/contactRouting";

export interface HomebuyerFaqItem {
  id: string;
  question: string;
  answer: string;
  emailAddress: string;
  emailSubject: string;
}

export const HOMEBUYER_FAQ_ITEMS: HomebuyerFaqItem[] = [
  {
    id: "how-pre-approval-works",
    question: "How does pre-approval work?",
    answer:
      "Getting started takes just a few minutes: we review your goals, estimated budget, credit profile, and income documents, then match you with the strongest options across our 300+ wholesale lenders. Once your credit and documents are reviewed, Yonas issues a verified pre-approval letter you can submit with your offer.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: How Pre-Approval Works"
  },
  {
    id: "down-payment-needed",
    question: "How much do I need for a down payment?",
    answer:
      "It depends on the loan program, far less than the old 20% myth. VA and USDA loans allow 0% down for eligible buyers, Conventional loans start at 3% down for qualified first-time buyers, and FHA loans start at 3.5% down with a 580+ credit score. Investment and DSCR loans typically require 15% to 25% down.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Down Payment Options"
  },
  {
    id: "credit-check-impact",
    question: "Will checking my options hurt my credit?",
    answer:
      "No. Exploring loan options, running numbers with our estimators, and talking through your scenario with Yonas does not affect your credit score at all. A formal credit pull only happens when you decide you are ready to apply for full pre-approval.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Checking Loan Options & Credit"
  },
  {
    id: "documents-needed",
    question: "What documents do I need?",
    answer:
      "For a standard home loan, plan on your last 30 days of pay stubs, 2 years of W-2s or tax returns, 2 months of bank statements, and a government-issued photo ID. If you are self-employed or buying a rental property, alternative programs can qualify using 12 to 24 months of bank statements or the property's rental income instead of tax returns.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Loan Document Checklist"
  },
  {
    id: "self-employed-qualify",
    question: "I'm self-employed, can I qualify?",
    answer:
      "Yes. Many business owners write off legitimate expenses on tax returns, which can lower traditional qualifying income. Alongside standard loans, Yonas offers 12- and 24-month Bank Statement loans, 1099-only programs, P&L-only options, and Asset Depletion loans designed specifically for self-employed borrowers.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Self-Employed Mortgage Options"
  },
  {
    id: "what-is-dscr-loan",
    question: "What is a DSCR loan?",
    answer:
      "A DSCR (Debt Service Coverage Ratio) loan is an investment property mortgage that qualifies based on the property's rental cash flow rather than your personal tax returns or W-2s. If the rent covers the monthly mortgage payment (often a 1.0x to 1.25x ratio), investors can close in their personal name or an LLC with streamlined paperwork.",
    emailAddress: BUSINESS_COMMERCIAL_EMAIL,
    emailSubject: "Question: DSCR Investment Property Loans"
  },
  {
    id: "closing-timeline",
    question: "How long does closing take?",
    answer:
      "Most well-prepared home purchases and refinances close in about 21 to 30 days, and wholesale partners can often move even faster when documents are organized upfront. Construction, renovation, SBA, and commercial loans usually take 30 to 60 days depending on appraisals and third-party reports.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Expected Closing Timeline"
  },
  {
    id: "broker-vs-bank",
    question: "Why use a broker instead of a bank?",
    answer:
      "A retail bank can only sell its own loan products at its own posted rates. As an independent licensed mortgage broker (NMLS #2643979) powered by NEXA Lending LLC (NMLS #1660690), Yonas shops 300+ wholesale lenders at once, negotiating wholesale pricing and matching you to niche programs a single bank may not even offer.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Working With an Independent Mortgage Broker"
  }
];

export default function HomebuyerFaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOMEBUYER_FAQ_ITEMS[0].id);

  const investorItems = (FAQ_DATABASE["lending-services"] || []).map((faq, index) => ({
    id: `investor-${index}`,
    question: faq.question,
    answer: faq.answer,
    emailAddress: BUSINESS_COMMERCIAL_EMAIL,
    emailSubject: `Question: ${faq.question}`
  }));

  const renderRow = (item: HomebuyerFaqItem) => {
    const isOpen = openId === item.id;
    const panelId = `homebuyer-faq-panel-${item.id}`;
    const buttonId = `homebuyer-faq-trigger-${item.id}`;
    const mailtoHref = `mailto:${item.emailAddress}?subject=${encodeURIComponent(item.emailSubject)}`;
    return (
      <li key={item.id} className="border-t border-rule">
        <h3 className="m-0 max-w-none text-[length:var(--text-lg)]">
          <button
            id={buttonId}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={() => setOpenId(isOpen ? null : item.id)}
            className="group flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-[var(--space-md)] py-[var(--space-md)] text-left text-ink hover:text-gold-200"
          >
            <span>{item.question}</span>
            <ChevronDown
              aria-hidden="true"
              className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
        </h3>
        {isOpen && (
          <div id={panelId} role="region" aria-labelledby={buttonId} className="pb-[var(--space-lg)]">
            <p className="max-w-[65ch] font-sans text-ink-2">{item.answer}</p>
            <div className="mt-[var(--space-md)] flex flex-wrap items-center gap-[var(--space-sm)]">
              <a href={YONAS_TEL_HREF} className="btn btn-primary">
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Call {YONAS_PHONE_DISPLAY}
              </a>
              <a href={mailtoHref} className="btn btn-quiet">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                Email {item.emailAddress}
              </a>
            </div>
          </div>
        )}
      </li>
    );
  };

  return (
    <section id="frequently-asked-questions" aria-labelledby="faq-section-heading" className="section">
      <div className="container grid grid-cols-1 gap-[var(--space-2xl)] lg:grid-cols-12 lg:gap-[var(--gap-columns)]">
        <div className="lg:col-span-4">
          <h2 id="faq-section-heading">Questions before you apply</h2>
          <p className="lead mt-[var(--space-md)] text-ink-2">
            Plain answers for homebuyers, the self-employed and investors.
          </p>
        </div>
        <div className="lg:col-span-8">
          <ul className="border-b border-rule">{HOMEBUYER_FAQ_ITEMS.map(renderRow)}</ul>
          <h3 className="mt-[var(--space-2xl)] mb-[var(--space-md)] text-ink">Investor and commercial loans</h3>
          <ul className="border-b border-rule">{investorItems.map(renderRow)}</ul>
        </div>
      </div>
    </section>
  );
}
