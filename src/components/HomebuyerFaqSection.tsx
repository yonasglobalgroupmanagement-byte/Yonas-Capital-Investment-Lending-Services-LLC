import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, HelpCircle, Phone, Mail } from "lucide-react";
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
      "It depends on the loan program—far less than the old 20% myth. VA and USDA loans allow 0% down for eligible buyers, Conventional loans start at 3% down for qualified first-time buyers, and FHA loans start at 3.5% down with a 580+ credit score. Investment and DSCR loans typically require 15% to 25% down.",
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
      "For a standard home loan, plan on your last 30 days of pay stubs, 2 years of W-2s or tax returns, 2 months of bank statements, and a government-issued photo ID. If you are self-employed or buying a rental property, alternative programs can qualify using 12–24 months of bank statements or the property's rental income instead of tax returns.",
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
      "Most well-prepared home purchases and refinances close in about 21 to 30 days—and wholesale partners can often move even faster when documents are organized upfront. Construction, renovation, SBA, and commercial loans usually take 30 to 60 days depending on appraisals and third-party reports.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Expected Closing Timeline"
  },
  {
    id: "broker-vs-bank",
    question: "Why use a broker instead of a bank?",
    answer:
      "A retail bank can only sell its own loan products at its own posted rates. As an independent licensed mortgage broker (NMLS #2643979) powered by NEXA Lending LLC (NMLS #1660690), Yonas shops 300+ wholesale lenders at once—negotiating wholesale pricing and matching you to niche programs a single bank may not even offer.",
    emailAddress: HOME_LOANS_EMAIL,
    emailSubject: "Question: Working With an Independent Mortgage Broker"
  }
];

export default function HomebuyerFaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOMEBUYER_FAQ_ITEMS[0].id);

  return (
    <section
      id="frequently-asked-questions"
      aria-labelledby="faq-section-heading"
      className="bg-[#040813] border-t border-white/10 py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-gold-300 uppercase font-semibold">
            <HelpCircle className="w-4 h-4 text-gold-400" aria-hidden="true" />
            <span>Clear Answers Before You Apply</span>
          </div>
          <h2
            id="faq-section-heading"
            className="text-2xl sm:text-4xl font-serif font-semibold text-white tracking-tight"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Straightforward answers to the most common homebuyer, self-employed, and real estate investor financing questions.
          </p>
        </div>

        <div className="space-y-3.5">
          {HOMEBUYER_FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `homebuyer-faq-panel-${item.id}`;
            const buttonId = `homebuyer-faq-trigger-${item.id}`;
            const mailtoHref = `mailto:${item.emailAddress}?subject=${encodeURIComponent(item.emailSubject)}`;

            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-[#071226] border-gold-400/50 shadow-lg shadow-black/40"
                    : "bg-[#060D1E] border-white/10 hover:border-gold-400/35"
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full text-left px-4 sm:px-6 py-4 min-h-[52px] flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="flex items-start gap-3">
                      <span className="text-xs font-mono font-semibold text-gold-300 mt-0.5 shrink-0 tabular-nums">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-sm sm:text-base font-medium leading-snug ${
                          isOpen ? "text-gold-200" : "text-white group-hover:text-gold-200"
                        }`}
                      >
                        {item.question}
                      </span>
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-gold-300 bg-gold-500/15" : "text-gray-300 group-hover:text-white"
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-5 pt-2 border-t border-white/10 space-y-4">
                        <p className="text-sm text-gray-200 leading-relaxed pl-0 sm:pl-7">
                          {item.answer}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pl-0 sm:pl-7 pt-1">
                          <a
                            href={YONAS_TEL_HREF}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold text-xs font-mono transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Call {YONAS_PHONE_DISPLAY}</span>
                          </a>
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-white/5 hover:bg-gold-500/15 border border-gold-400/40 text-gold-200 hover:text-white font-semibold text-xs font-mono transition-colors"
                          >
                            <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>Email {item.emailAddress}</span>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
