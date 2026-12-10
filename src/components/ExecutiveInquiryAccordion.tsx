import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface ExecutiveInquiryAccordionProps {
  divisionId: "yonas-management" | "yonas-enterprise" | "yona-analytica" | "lending-services" | "lending" | string;
  divisionName?: string;
  onAction?: (serviceName: string) => void;
}

const FAQ_DATABASE: Record<string, FAQItem[]> = {
  "lending-services": [
    {
      question: "What is the minimum Debt Service Coverage Ratio (DSCR) typically required?",
      answer: "Most wholesale lenders look for a 1.00x to 1.20x DSCR threshold, meaning the property's rental income covers or exceeds the monthly housing payment. For multi-family investments or well-capitalized buyers, we can also explore lower-ratio options supported by cash reserves."
    },
    {
      question: "How does a private construction bridge loan differ from a traditional bank loan?",
      answer: "Traditional banks often take 60 to 90 days to close construction loans and process draws. Our wholesale private lending partners can fund acquisitions and release renovation draws much faster—often within 10 to 14 business days—using clear draw schedules and prompt inspections."
    },
    {
      question: "Are interest rates on commercial and investor bridge loans fixed or adjustable?",
      answer: "Both options are available depending on your timeline. Borrowers can choose fixed-rate financing for predictable monthly payments, or an adjustable-rate bridge loan with rate-cap protection when planning a near-term sale or refinance."
    },
    {
      question: "Can I combine multiple rental or commercial properties under one portfolio loan?",
      answer: "Yes. Blanket and portfolio loans let you group multiple investment properties under a single mortgage and monthly payment, simplifying management while unlocking equity across your holdings."
    },
    {
      question: "What paperwork helps start a DSCR or commercial loan review?",
      answer: "To review terms quickly, we typically look at current leases or market rent estimates, recent property expenses, estimated credit range, and your purchase price or current property value—no personal tax returns required for standard DSCR options."
    }
  ]
};

FAQ_DATABASE["lending"] = FAQ_DATABASE["lending-services"];

export default function ExecutiveInquiryAccordion({ divisionId }: ExecutiveInquiryAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = FAQ_DATABASE[divisionId] || FAQ_DATABASE["lending-services"] || [];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="mt-12 w-full">
      {/* Section Anchor Header */}
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="w-4 h-4 text-[#bf9c4e]" aria-hidden="true" />
        <h2 className="text-xs font-mono tracking-widest text-gold-300 uppercase font-bold">
          Investor &amp; Commercial Loan Quick Answers
        </h2>
        <div className="h-[1px] bg-white/10 flex-grow" />
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const panelId = `faq-panel-${divisionId}-${index}`;
          const triggerId = `faq-trigger-${divisionId}-${index}`;

          return (
            <div
              key={index}
              id={`faq-${divisionId}-${index}`}
              className={`rounded-lg border transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                isOpen
                  ? "bg-navy-950/90 border-[#bf9c4e]/40 shadow-lg shadow-[#bf9c4e]/5"
                  : "bg-navy-950/20 border-white/10 hover:border-white/20 hover:bg-navy-950/40"
              }`}
            >
              <h3 className="m-0">
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(index)}
                  className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none min-h-[48px] group"
                >
                  <span className="flex items-start gap-3">
                    <span className={`text-xs font-mono font-bold mt-0.5 shrink-0 ${
                      isOpen ? "text-gold-300" : "text-gray-400"
                    }`}>
                      0{index + 1}
                    </span>
                    <span className={`text-sm tracking-tight font-medium ${
                      isOpen ? "text-gold-200" : "text-white group-hover:text-gold-300"
                    }`}>
                      {faq.question}
                    </span>
                  </span>
                  <span
                    className={`p-1.5 rounded-full bg-white/5 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-gold-300 bg-[#bf9c4e]/15" : "text-gray-300 group-hover:text-white"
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
                    aria-labelledby={triggerId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-2 border-t border-white/10 text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
                      <div className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-2 shrink-0" aria-hidden="true" />
                        <p>{faq.answer}</p>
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
  );
}
