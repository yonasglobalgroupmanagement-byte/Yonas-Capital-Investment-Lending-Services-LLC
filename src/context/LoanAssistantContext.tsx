import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import {
  BUSINESS_COMMERCIAL_EMAIL,
  HOME_LOANS_EMAIL,
  resolveRecipientEmail
} from "../utils/contactRouting";

export interface AssistantMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: string;
  recommendedProgramIds?: string[];
  advisorRoleLabel?: string;
  showContactSteering?: boolean;
}

export interface ClientGoalProfile {
  goal: string;
  creditTier: string;
  downPaymentTarget: string;
  docPreference: string;
}

export const ASSISTANT_STARTER_CHIPS = [
  "Which loan fits me?",
  "How do I get pre-approved?",
  "FHA vs Conventional?",
  "I'm self-employed, what are my options?"
];

export const ASSISTANT_FOOTER_TEXT =
  "AI assistant for Yonas, NMLS #2643979 | NEXA Lending LLC NMLS #1660690 | Equal Housing Opportunity";

const INITIAL_WELCOME_MESSAGE: AssistantMessage = {
  id: "welcome-advisor-msg",
  role: "model",
  content: `Hi! I'm the AI Loan Assistant for **Yonas Ayalew Mengistu** (Licensed Mortgage Loan Originator, **NMLS #2643979**, brokering through **NEXA Lending LLC, NMLS #1660690** with access to **300+ wholesale lenders**).

I can explain any loan program on this site in plain language, from **Conventional, FHA, VA, USDA, Jumbo, Refinance, Cash-Out & HELOC** to **DSCR, Bank Statement, Non-QM, Construction, Fix-and-Flip, SBA & Commercial**, and walk you through pre-approval steps or help narrow down 2 to 3 programs worth discussing with Yonas.

Tap a starter question below or tell me what you're looking to do! *(Note: I'm an AI assistant, not a loan commitment.)*`,
  timestamp: "Ready",
  recommendedProgramIds: [],
  advisorRoleLabel: "Yonas's AI Loan Assistant",
  showContactSteering: false
};

interface LoanAssistantContextValue {
  messages: AssistantMessage[];
  isLoading: boolean;
  errorMessage: string | null;
  advisorMode: "general" | "fast" | "complex";
  setAdvisorMode: (mode: "general" | "fast" | "complex") => void;
  clientProfile: ClientGoalProfile;
  setClientProfile: React.Dispatch<React.SetStateAction<ClientGoalProfile>>;
  isFloatingOpen: boolean;
  setIsFloatingOpen: React.Dispatch<React.SetStateAction<boolean>>;
  sendMessage: (text: string, overrideProfile?: ClientGoalProfile) => Promise<void>;
  resetChat: () => void;
  getChatSummary: () => string;
  inferredEmail: typeof HOME_LOANS_EMAIL | typeof BUSINESS_COMMERCIAL_EMAIL;
}

const LoanAssistantContext = createContext<LoanAssistantContextValue | null>(null);

export function LoanAssistantProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<AssistantMessage[]>([INITIAL_WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [advisorMode, setAdvisorMode] = useState<"general" | "fast" | "complex">("general");
  const [isFloatingOpen, setIsFloatingOpen] = useState(false);
  const [clientProfile, setClientProfile] = useState<ClientGoalProfile>({
    goal: "Primary Home Purchase",
    creditTier: "680 to 739 Good",
    downPaymentTarget: "Low Down Payment (3% to 3.5%)",
    docPreference: "Open to All Options"
  });

  const sendMessage = useCallback(
    async (rawText: string, overrideProfile?: ClientGoalProfile) => {
      const text = rawText.trim();
      if (!text || isLoading) return;

      const activeProfile = overrideProfile || clientProfile;
      setErrorMessage(null);

      const userMsg: AssistantMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      };

      const nextMessages = [...messages, userMsg];
      setMessages(nextMessages);
      setIsLoading(true);

      try {
        const response = await fetch("/api/lending-advisor-chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: nextMessages.map((m) => ({
              role: m.role,
              content: m.content
            })),
            clientProfile: activeProfile,
            advisorMode
          })
        });

        const rawBody = await response.text();
        let data: any;
        try {
          data = rawBody ? JSON.parse(rawBody) : null;
        } catch {
          data = null;
        }
        if (!data || typeof data !== "object") {
          data = {
            error:
              "Yonas's assistant is busy right now. Please try again in a minute, or call or text Yonas at (720) 862-6380."
          };
        }

        if (!response.ok || typeof data.reply !== "string") {
          throw new Error(data.error || "Unable to reach the AI Loan Assistant right now.");
        }

        const modelMsg: AssistantMessage = {
          id: `model-${Date.now()}`,
          role: "model",
          content: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          recommendedProgramIds: Array.isArray(data.recommendedProgramIds)
            ? data.recommendedProgramIds
            : [],
          advisorRoleLabel: "Yonas's AI Loan Assistant",
          showContactSteering: true
        };

        setMessages((prev) => [...prev, modelMsg]);
      } catch (err: any) {
        const friendlyError =
          err?.message ||
          "The AI Loan Assistant is temporarily unavailable. Please call or text Yonas directly at (720) 862-6380.";
        setErrorMessage(friendlyError);
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, clientProfile, advisorMode]
  );

  const resetChat = useCallback(() => {
    setMessages([INITIAL_WELCOME_MESSAGE]);
    setErrorMessage(null);
  }, []);

  const getChatSummary = useCallback(() => {
    const userMessages = messages.filter((m) => m.role === "user");
    if (userMessages.length === 0) return "";
    const recent = messages.slice(-6);
    return recent
      .map((m) => {
        const prefix = m.role === "user" ? "Visitor" : "AI Assistant";
        const clean = m.content
          .replace(/[#*`]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 260);
        return `${prefix}: ${clean}${m.content.length > 260 ? "…" : ""}`;
      })
      .join("\n");
  }, [messages]);

  const inferredEmail = useMemo(() => {
    const allText = messages.map((m) => m.content).join(" ");
    const recIds = messages.flatMap((m) => m.recommendedProgramIds || []);
    return resolveRecipientEmail({
      loanType: `${allText.slice(-600)} ${recIds.join(" ")}`,
      programsCompared: recIds
    });
  }, [messages]);

  const value = useMemo(
    () => ({
      messages,
      isLoading,
      errorMessage,
      advisorMode,
      setAdvisorMode,
      clientProfile,
      setClientProfile,
      isFloatingOpen,
      setIsFloatingOpen,
      sendMessage,
      resetChat,
      getChatSummary,
      inferredEmail
    }),
    [
      messages,
      isLoading,
      errorMessage,
      advisorMode,
      clientProfile,
      isFloatingOpen,
      sendMessage,
      resetChat,
      getChatSummary,
      inferredEmail
    ]
  );

  return (
    <LoanAssistantContext.Provider value={value}>
      {children}
    </LoanAssistantContext.Provider>
  );
}

export function useLoanAssistant() {
  const ctx = useContext(LoanAssistantContext);
  if (!ctx) {
    throw new Error("useLoanAssistant must be used inside LoanAssistantProvider");
  }
  return ctx;
}
