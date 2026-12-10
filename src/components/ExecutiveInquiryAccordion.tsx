import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, HelpCircle, ShieldCheck, Cpu, Sparkles, MessageSquare } from "lucide-react";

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
  "yonas-management": [
    {
      question: "What is the typical timeline to compress our dealership contract-to-funding times?",
      answer: "On average, Yonas Management establishes a complete workflow transition within 14 business days. This involves mapping your CRM pipelines, auditing current title follow-up calendars, organizing lender submission sequences, and training your finance department. This audit compresses traditional 8-day contract lag down to 3 business days or fewer."
    },
    {
      question: "Does Yonas Management integrate directly with our existing dealership CRMs and DMS?",
      answer: "Yes, we interface seamlessly with all major systems including Cox Automotive (Dealertrack/VinSolutions), CDK Global, and Reynolds & Reynolds. We establish custom operational dashboards that track active deal states, CRM pipeline bottlenecks, and title flow tracking templates without requiring a hardware overhaul."
    },
    {
      question: "How is accountability maintained across multi-location operations?",
      answer: "We construct custom Standard Operating Procedures (SOPs) paired with an active executive reporting cadence. By establishing inter-departmental role matrices and weekly KPI scorecards, each location maintains perfect transparency, ensuring +85% operational autonomy for sovereign ownership."
    },
    {
      question: "What is the focus of your compliance-conscious onboarding systems?",
      answer: "We design step-by-step intake packets, role-based system access logs, and workflow expectations templates. This systematic approach reduces training gaps, prevents documentation leaks, and compresses staff ramp-up times by an average of 60%."
    },
    {
      question: "How does your vendor coordination model handle lender SLAs?",
      answer: "We manage lender onboarding packet standardization, complete interface checks with floor-plan coordinators, and automate communication sequences with major commercial banks. This guarantees standard-to-sovereign level responsiveness and resolves disputes before they impact your liquidity."
    }
  ],
  "yonas-enterprise": [
    {
      question: "How does the Fiduciary Reserve model protect corporate capital from market volatility?",
      answer: "Yonas Enterprise LLC structures asset safeguarding strategies that isolate corporate reserves from short-term interest rate surges. By creating secondary capital lanes and diversifying liquid assets, we insulate your operational margin from sudden macroeconomic credit shocks."
    },
    {
      question: "What are the criteria for private equity placement allocations?",
      answer: "We prioritize high-yield logistics, sovereign real estate, and institutional automotive operations requiring transitional or growth capital. Placements are evaluated on debt service coverage metrics, historical contract performance, and baseline asset durability."
    },
    {
      question: "Can Yonas Enterprise help restructure complex commercial debt obligations?",
      answer: "Yes. Our underwriting desk works with primary commercial banks and private syndicates to restructure maturity timelines, swap floating exposures for fixed covenants, and secure premium rate reductions ranging up to -2.4% raw yield spreads."
    },
    {
      question: "How are fiduciary standards verified and reviewed?",
      answer: "We apply a continuous internal audit structure checking liquidity ratios, solvency margins, and cross-collateral limits. Regular evaluations are reported to the executive board via encrypted, secure, sovereign ledger dashboards."
    },
    {
      question: "What is the typical engagement duration for capital structuring?",
      answer: "Standard strategy advisory lasts between 6 to 12 weeks, during which we build complete capital reserve models, audit existing credit obligations, and establish your sovereign funding roadmap."
    }
  ],
  "yona-analytica": [
    {
      question: "How does YonaAnalytica identify hidden operational cost leakages?",
      answer: "We apply automated pattern-recognition formulas on raw P&L ledgers. This system cross-references material expenses, logistical transport costs, and administrative outlays to flag redundant payment lanes and cost structures that are eroding margins."
    },
    {
      question: "Is our sensitive ledger data safe during a YonaAnalytica audit?",
      answer: "Absolutely. Your financial data is reviewed in isolated server setups with native AES-256 end-to-end encryption. No third-party APIs or external neural models process your ledger logs without direct sovereign credential clearance."
    },
    {
      question: "What average margin recovery can executive boards expect?",
      answer: "On average, businesses utilizing YonaAnalytica's reporting structures recover between 8.5% and 11.4% in net operating margins. This is achieved by deleting redundant software seats, reorganizing high-cost logistics, and auditing supplier contracts."
    },
    {
      question: "How long does it take to implement your Ledger Intelligence dashboards?",
      answer: "Setup requires fewer than 7 days. We interface with your accounting books, clean historic transactional histories, and export an active, web-native analytics portal displaying real-time margin thresholds."
    },
    {
      question: "Can the analytical forecasting models adapt to changing market prices?",
      answer: "Yes. The models run dynamic Monte Carlo simulations and price-elasticity scenarios, enabling executives to model worst-case supply-chain inflation and see instant impact readouts on gross revenues."
    }
  ],
  "lending-services": [
    {
      question: "What is the minimum Debt Service Coverage Ratio (DSCR) required for underwriting?",
      answer: "We typically underwrite portfolios starting at a 1.20x DSCR threshold. However, for sovereign multi-family developments or high-liquidity builders, we structure custom schedules balancing underlying debt with liquid corporate reserves."
    },
    {
      question: "How does your asset-backed construction bridge differ from standard bank loans?",
      answer: "Traditional institutional banks take 60 to 90 days to close construction draws. Our private desk processes funding draws in as little as 10 business days by leveraging standardized inspections and real-time ledger verification, boosting client intake velocity by 4.2x."
    },
    {
      question: "Are interest rates on your corporate bridge lines fixed or floating?",
      answer: "We offer custom combinations. Borrowers can select fully fixed-rate covenants to lock in costs, or elect floating-rate lines indexed to SOFR with embedded cap-protection options to minimize initial premium expenses."
    },
    {
      question: "Can we consolidate multiple commercial properties under single sovereign portfolios?",
      answer: "Yes, we specialize in cross-collateralized umbrella covenants. This structure aggregates separate assets into a single portfolio debt vehicle, amplifying overall leverage potential while keeping loan compliance requirements uniform."
    },
    {
      question: "What documentation is required to initiate a DSCR loan pre-approval?",
      answer: "We secure initial term sheets based on current property rent rolls, a 12-month trailing operating statement, corporate credit summaries, and a completed onboarding document from our consultation deck."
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
      {/* Decorative Accordion Anchor Header */}
      <div className="flex items-center gap-2 mb-6">
        <HelpCircle className="w-4 h-4 text-[#bf9c4e]" />
        <span className="text-[10px] font-mono tracking-widest text-[#bf9c4e] uppercase font-bold">
          Executive Inquiry FAQ Ledger // Reducing Intake Friction
        </span>
        <div className="h-[1px] bg-white/5 flex-grow" />
      </div>

      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              id={`faq-${divisionId}-${index}`}
              className={`rounded-lg border transition-all duration-300 relative overflow-hidden backdrop-blur-md ${
                isOpen
                  ? "bg-navy-950/90 border-[#bf9c4e]/40 shadow-lg shadow-[#bf9c4e]/5"
                  : "bg-navy-950/20 border-white/5 hover:border-white/10 hover:bg-navy-950/40"
              }`}
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer select-none min-h-[44px] group"
              >
                <div className="flex items-start gap-3">
                  <span className={`text-[10px] font-mono font-bold mt-1 shrink-0 ${
                    isOpen ? "text-[#bf9c4e]" : "text-gray-500"
                  }`}>
                    0{index + 1}
                  </span>
                  <h4 className={`text-sm tracking-tight font-medium ${
                    isOpen ? "text-[#bf9c4e]" : "text-white group-hover:text-gold-300"
                  }`}>
                    {faq.question}
                  </h4>
                </div>
                <div className={`p-1.5 rounded-full bg-white/5 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#bf9c4e] bg-[#bf9c4e]/10" : "text-gray-400 group-hover:text-white"
                }`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-white/5 text-xs text-gray-305 font-light leading-relaxed font-sans">
                      <div className="flex items-start gap-2 text-gray-300">
                        <span className="w-1 h-1 rounded-full bg-[#bf9c4e] mt-2 shrink-0 animate-pulse" />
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
