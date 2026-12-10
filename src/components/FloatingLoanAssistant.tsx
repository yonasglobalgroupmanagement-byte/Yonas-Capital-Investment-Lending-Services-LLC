import React, { Suspense, lazy, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MessageSquare, Loader2 } from "lucide-react";
import { useLoanAssistant } from "../context/LoanAssistantContext";
import { ContactContext } from "../utils/contactRouting";

// Defer loading the chat drawer module until the visitor first opens the chat button
const LazyFloatingLoanAssistantDrawer = lazy(() => import("./FloatingLoanAssistantDrawer"));

const BRAND_CREST_URL =
  "/assets/aistudio/938709426_122096595255581230_416705882974628180_n_709ff06a.jpg";

export interface FloatingLoanAssistantProps {
  onOpenContact: (ctx: ContactContext) => void;
}

export default function FloatingLoanAssistant({ onOpenContact }: FloatingLoanAssistantProps) {
  const { isFloatingOpen, setIsFloatingOpen } = useLoanAssistant();
  const [hasEverOpened, setHasEverOpened] = useState(false);

  const handleOpen = () => {
    setHasEverOpened(true);
    setIsFloatingOpen(true);
  };

  return (
    <>
      {/* Floating Chat Trigger Button (Bottom-Right, visible on every section) */}
      <AnimatePresence>
        {!isFloatingOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            onClick={handleOpen}
            aria-label="Ask Yonas's Loan Assistant"
            aria-haspopup="dialog"
            className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-40 inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2.5 min-h-[48px] rounded-full bg-gradient-to-r from-gold-400 via-gold-500 to-amber-600 hover:from-gold-300 hover:to-amber-500 text-navy-950 font-semibold text-xs sm:text-sm shadow-[0_12px_35px_rgba(200,159,82,0.45)] border border-gold-200/70 transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <img
              src={BRAND_CREST_URL}
              alt="Yonas Capital crest"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-7 h-7 rounded-full object-cover border border-navy-950/30 shrink-0"
            />
            <span className="whitespace-nowrap">Ask Yonas&apos;s Loan Assistant</span>
            <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Lazy-Loaded Floating Chat Drawer (Only loaded once first opened) */}
      <AnimatePresence>
        {isFloatingOpen && hasEverOpened && (
          <Suspense
            fallback={
              <div
                role="status"
                aria-label="Loading Yonas's Loan Assistant"
                className="fixed bottom-20 md:bottom-6 right-3 sm:right-6 z-50 px-5 py-4 rounded-2xl bg-[#060E20] border border-gold-400/45 shadow-2xl flex items-center gap-2.5 text-xs font-mono text-gold-300"
              >
                <Loader2 className="w-4 h-4 animate-spin text-gold-400" aria-hidden="true" />
                <span>Opening Yonas&apos;s Loan Assistant...</span>
              </div>
            }
          >
            <LazyFloatingLoanAssistantDrawer
              onOpenContact={onOpenContact}
              onClose={() => setIsFloatingOpen(false)}
            />
          </Suspense>
        )}
      </AnimatePresence>
    </>
  );
}
