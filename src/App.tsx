/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import UmbrellaChart from "./components/UmbrellaChart";
import YonasManagementSection from "./components/YonasManagementSection";
import YonasEnterpriseSection from "./components/YonasEnterpriseSection";
import ServicesGrid from "./components/ServicesGrid";
import WhyYonas from "./components/WhyYonas";
import YonaAnalytica from "./components/YonaAnalytica";
import RatesTerminal from "./components/RatesTerminal";
import RatesComparisonChart from "./components/RatesComparisonChart";
import Markets from "./components/Markets";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FinancialSkylineBackdrop from "./components/FinancialSkylineBackdrop";
import ActionOutcomesPortal from "./components/ActionOutcomesPortal";
import ClientReviews from "./components/ClientReviews";
import VideoSpotlight from "./components/VideoSpotlight";
import YonasCapitalLendingSection from "./components/YonasCapitalLendingSection";
import InteractiveIntro from "./components/InteractiveIntro";

export default function App() {
  const [contactService, setContactService] = useState<string>("");
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const triggerScroll = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOutcomesAction = (serviceName: string) => {
    setContactService(serviceName);
    triggerScroll("contact");
  };

  const handleIntroComplete = (targetDivision?: string) => {
    setShowIntro(false);
    if (targetDivision) {
      setTimeout(() => {
        triggerScroll(targetDivision);
      }, 250);
    }
  };

  return (
    <div id="app-root" className="mesh-primary min-h-screen text-gray-100 selection:bg-gold-550 selection:text-navy-950">
      
      {/* Interactive Site Intro Sequence */}
      <InteractiveIntro 
        isOpen={showIntro} 
        onComplete={handleIntroComplete} 
      />

      {/* Global Addis Ababa & World Financial Hub Skyscraper Skyline & Financial Hum Backdrop */}
      <FinancialSkylineBackdrop isPaused={showIntro} />

      {/* Structural Global Background Ambient Sheen */}
      <div className="absolute top-0 left-0 w-full h-[600px] pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-gold-500/5 to-transparent rounded-full blur-[160px] animate-pulse" />
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-electric-blue/3 to-transparent rounded-full blur-[140px]" />
      </div>

      {/* Corporate Fixed Navigation header */}
      <Navbar 
        onContactClick={() => triggerScroll("contact")}
        onExploreClick={() => triggerScroll("structure")}
        onReplayIntro={() => setShowIntro(true)}
      />

      {/* Main Core View Modules */}
      <main className="relative z-10">
        
        {/* Module 1: Premium Narrative Hero */}
        <Hero 
          onExploreClick={() => triggerScroll("structure")}
          onContactClick={() => triggerScroll("contact")}
        />

        {/* Module 2: Connected Umbrella Architecture Chart */}
        <UmbrellaChart />

        {/* Module 2.5: Interactive Yonas Management Operations */}
        <YonasManagementSection onAction={handleOutcomesAction} />
        <ClientReviews 
          division="Yonas Management Inc."
          title="Verified Intake & Dealership Audits"
          subtitle="Real-world compliance, velocity, and operations performance records for Yonas Management Inc. dealership pipelines."
        />

        {/* Module 2.6: Interactive Yonas Enterprise Capital Strategy */}
        <YonasEnterpriseSection onAction={handleOutcomesAction} />
        <ClientReviews 
          division="Yonas Enterprise LLC"
          title="Verified Corporate Reserves & Risk Audits"
          subtitle="Sovereign asset protection, capital allocations, and corporate audits of operations under Yonas Enterprise LLC."
        />

        {/* Module 5: YonaAnalytica AI Reporting Suite (Division 03 // Intellectual Performance Systems) */}
        <YonaAnalytica onAction={handleOutcomesAction} />
        <ClientReviews 
          division="YonaAnalytica Inc."
          title="Verified P&L & Operational Margin Audits"
          subtitle="Analytical deconstructions and intelligence outputs verifying real-world operational margin recovery under YonaAnalytica."
        />

        {/* Module 5.4: Interactive Yonas Capital Investment & Lending Services LLC (Division 04) */}
        <YonasCapitalLendingSection onAction={handleOutcomesAction} />
        <ClientReviews 
          division="Yonas Capital Investment & Lending Services LLC"
          title="Verified Borrower Readiness & Lending Coordination Audits"
          subtitle="Empirical proof of organized financial packaging, borrower readiness, and lending coordination under Yonas Capital Investment & Lending Services LLC."
        />

        {/* Module 3: Interactive Services Deck */}
        <ServicesGrid onAction={handleOutcomesAction} />

        {/* Module 4: Why Yonas Section */}
        <WhyYonas />

        {/* Module 5.5: Real-Time Corporate rates terminal */}
        <RatesTerminal />

        {/* Module 5.6: Comparative Amortization Bar Chart Section */}
        <RatesComparisonChart onAction={handleOutcomesAction} />
        <ClientReviews 
          division="Yonas Capital Investment & Lending Services LLC"
          title="Verified Real Estate & DSCR Lending Audits"
          subtitle="Empirical proof of custom Debt Service Coverage Ratio (DSCR) underwriting schedules and asset-backed construction bridges."
        />

        {/* Video Spotlight Interactive Testimonials */}
        <VideoSpotlight onAction={handleOutcomesAction} />

        {/* Module 6: Global Presence Hub Network Map */}
        <Markets />

        {/* Interactive Fiduciary Outcomes and Action Pathways */}
        <ActionOutcomesPortal onNavigationAction={handleOutcomesAction} />

        {/* Module 7: Consultation Onboarding Intake */}
        <Contact selectedService={contactService} />

      </main>

      {/* Unified Regulatory Footer */}
      <Footer />

    </div>
  );
}
