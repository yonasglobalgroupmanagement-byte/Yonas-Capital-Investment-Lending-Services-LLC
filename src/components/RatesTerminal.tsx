import { useState, useEffect } from "react";
import { animate } from "motion/react";
import { 
  Clock, 
  TrendingUp, 
  Coins, 
  ShieldAlert, 
  RefreshCw, 
  Percent, 
  Info, 
  Calculator, 
  HelpCircle, 
  Globe, 
  Sparkles, 
  ArrowUpRight, 
  Activity,
  ArrowRight,
  Database
} from "lucide-react";

interface RatesData {
  mortgageRates: {
    fixed30: number;
    fixed15: number;
    jumbo30: number;
    arm51: number;
  };
  treasuryYields: {
    tBill3m: number;
    tNote2y: number;
    tNote5y: number;
    tNote10y: number;
    tBond30y: number;
  };
  spreadRate: number;
  explanation: string;
  isPlaceholder: boolean;
  sources: Array<{ title: string; uri: string }>;
  lastUpdated: string;
}

export default function RatesTerminal() {
  const [rates, setRates] = useState<RatesData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Calculator form states
  const [loanAmount, setLoanAmount] = useState<number>(450000);
  const [propertyLtv, setPropertyLtv] = useState<number>(80); // 80% LTV
  const [selectedProduct, setSelectedProduct] = useState<"fixed30" | "fixed15" | "jumbo30" | "arm51">("fixed30");
  const [customSpreadAdjustment, setCustomSpreadAdjustment] = useState<number>(0); // Custom premium interest discount

  const [animatedMonthlyPayment, setAnimatedMonthlyPayment] = useState<number>(0);
  const [animatedTotalInterestPaid, setAnimatedTotalInterestPaid] = useState<number>(0);
  
  // Informational help tab matching fiduciary guides
  const [activeTab, setActiveTab] = useState<"spread" | "inversion" | "dscr">("spread");

  const fetchRates = async (showRefreshState = false) => {
    if (showRefreshState) setRefreshing(true);
    else setLoading(true);
    setError(null);

    try {
      const url = showRefreshState ? "/api/market-rates?refresh=true" : "/api/market-rates";
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Unable to establish handshake with live rates nodes.");
      }
      const data = await response.json();
      setRates(data);
    } catch (err: any) {
      console.error(err);
      setError("Failed to retrieve live market interest rate vectors. Reverting to sandbox metrics.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRates();
  }, []);

  // Compute Loan principal based on LTV or flat input
  const calculatedLoanAmount = Math.round(loanAmount);
  const getSelectedProductValue = () => {
    if (!rates) return 6.85;
    return rates.mortgageRates[selectedProduct];
  };

  const finalBorrowingRate = Math.max(
    1.0, 
    parseFloat((getSelectedProductValue() - customSpreadAdjustment).toFixed(3))
  );

  // Standard Mortgage Payments: M = P [ r(1+r)^n ] / [ (1+r)^n - 1 ]
  const calculateMonthlyPayment = () => {
    const P = calculatedLoanAmount;
    const annualRate = finalBorrowingRate / 100;
    const r = annualRate / 12;
    
    // Determine term in months
    let n = 360;
    if (selectedProduct === "fixed15") n = 180;
    else if (selectedProduct === "arm51") n = 360; // 30-year amortization baseline

    if (r === 0) return P / n;

    const payment = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return Math.round(payment);
  };

  const monthlyPayment = calculateMonthlyPayment();
  const estimatedTotalPayments = monthlyPayment * (selectedProduct === "fixed15" ? 180 : 360);
  const totalInterestPaid = Math.max(0, estimatedTotalPayments - calculatedLoanAmount);

  useEffect(() => {
    const controls = animate(animatedMonthlyPayment, monthlyPayment, {
      type: "spring",
      stiffness: 85,
      damping: 17,
      onUpdate: (latest) => setAnimatedMonthlyPayment(Math.round(latest))
    });
    return () => controls.stop();
  }, [monthlyPayment]);

  useEffect(() => {
    const controls = animate(animatedTotalInterestPaid, totalInterestPaid, {
      type: "spring",
      stiffness: 85,
      damping: 17,
      onUpdate: (latest) => setAnimatedTotalInterestPaid(Math.round(latest))
    });
    return () => controls.stop();
  }, [totalInterestPaid]);

  // Coordinates data calculation helper for Yield Curve line plotting
  const getYieldCurvePoints = () => {
    if (!rates) return [];
    const yields = rates.treasuryYields;
    // Map maturities to indices 0..4 for horizontal division
    const maturities = [
      { id: "3M T-Bill", val: yields.tBill3m },
      { id: "2Y T-Note", val: yields.tNote2y },
      { id: "5Y T-Note", val: yields.tNote5y },
      { id: "10Y T-Note", val: yields.tNote10y },
      { id: "30Y T-Bond", val: yields.tBond30y }
    ];

    // Find min and max for vertical scaling to stretch accurately
    const values = maturities.map(m => m.val);
    const maxVal = Math.max(...values, 6.0) + 0.5;
    const minVal = Math.max(0, Math.min(...values, 3.5) - 0.5);
    const valRange = maxVal - minVal;

    return maturities.map((m, index) => {
      const x = (index / 4) * 100; // 0% to 100% wide
      // SVG Y points downwards, so invert
      const y = 90 - ((m.val - minVal) / valRange) * 70; // Map range to 20% - 90% space
      return { label: m.id, val: m.val, x, y };
    });
  };

  const yieldCurvePoints = getYieldCurvePoints();
  const getProductLabel = (prod: string) => {
    switch (prod) {
      case "fixed30": return "30-Year Fixed Mortgage";
      case "fixed15": return "15-Year Fixed Mortgage";
      case "jumbo30": return "30-Year Jumbo Securities";
      case "arm51": return "5/1 Adjustable ARM";
      default: return "";
    }
  };

  return (
    <section id="fiduciary-rates" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#03060d] to-[#01040a]">
      {/* Visual backdrops */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[150px]" />
        <div className="absolute top-12 right-12 w-64 h-64 bg-electric-blue/5 rounded-full blur-[100px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/5 border border-gold-500/20 text-[10px] font-mono tracking-widest text-[#bf9c4e] font-bold rounded mb-6 uppercase">
            <TrendingUp className="w-3.5 h-3.5 animate-pulse" />
            <span>Real-Time Market Indicators</span>
          </div>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight mb-4">
            Treasury Yield Curves & <br />Borrowing Mortgage Cost Indexes
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            Sovereign capital placement depends directly on real-time borrowing benchmarks. Examine the inverse spreads linking US Treasury securities (T-Bills) with commercial and residential primary borrowing yield margins.
          </p>
        </div>

        {/* Real-time rates widget layout bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main yields monitoring center (Col Span 8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Header Control panel */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-navy-950/70 border border-white/5 rounded-lg backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Globe className={`w-4 h-4 text-emerald-400 ${refreshing ? "animate-spin" : ""}`} />
                <span className="text-[10px] font-mono text-gray-300 font-semibold uppercase tracking-wider">
                  {rates?.isPlaceholder ? "INDICATIVE BENCHMARKS · SECURED SPREADS" : "LIVE TREASURY FEED · VERIFIED BENCHMARKS"}
                </span>
                {rates && !rates.isPlaceholder && (
                  <span className="text-[9px] bg-emerald-500/10 border border-emerald-400/30 text-emerald-400 px-2 py-0.5 rounded font-mono font-semibold uppercase">
                    ACTIVE FEED
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                {rates && (
                  <div className="text-[9px] font-mono text-gray-500 flex items-center gap-1.5">
                    <Clock className="w-3 h-3 text-gold-400" />
                    <span>CYCLE REF: {new Date(rates.lastUpdated).toLocaleTimeString()}</span>
                  </div>
                )}
                
                <button
                  onClick={() => fetchRates(true)}
                  disabled={loading || refreshing}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-navy-900 hover:bg-navy-800 text-[10px] font-mono text-gold-400 font-bold border border-gold-400/10 hover:border-gold-400/30 transition-all cursor-pointer disabled:opacity-40"
                  id="refresh-rates-btn"
                >
                  <RefreshCw className={`w-3 h-3 ${refreshing ? "animate-spin" : ""}`} />
                  {refreshing ? "REFRESHING..." : "LIVE INDEX SYNC"}
                </button>
              </div>
            </div>

            {loading ? (
              <div className="p-16 rounded-lg bg-gradient-to-br from-[#080d1e] to-[#04060d] border border-white/5 flex flex-col items-center justify-center gap-4">
                <RefreshCw className="w-8 h-8 text-gold-400 animate-spin" />
                <p className="text-xs font-mono tracking-widest text-gray-400 uppercase animate-pulse">
                  Querying real-time Treasury indexes & mortgage yields...
                </p>
              </div>
            ) : error && !rates ? (
              <div className="p-8 rounded-lg bg-rose-500/10 border border-rose-500/20 text-sm text-rose-300 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-rose-400" />
                <div>
                  <p className="font-bold">Index Interlock Interrupted</p>
                  <p className="text-xs text-rose-300/80 mt-1">{error}</p>
                </div>
              </div>
            ) : rates ? (
              <div className="space-y-8">
                
                {/* Visual Comparative metrics deck */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Treasury Security Rates (T-Rates) */}
                  <div className="p-6 rounded-xl bg-gradient-to-br from-[#080d1d] to-[#04060c] border border-white/5 relative overflow-hidden group shadow-xl interactive-card-hover interactive-beam">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(ellipse_at_top_right,rgba(0,240,255,0.06),transparent_60%)]" />
                    
                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                      <span className="text-[10px] font-mono font-bold text-gray-400 tracking-wider">
                        SECURE US TREASURY DECK
                      </span>
                      <Coins className="w-4 h-4 text-electric-blue interactive-icon-bounce transition-transform" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">3-Month T-Bill (Short Term Rate)</span>
                        <span className="font-mono text-white font-bold">{rates.treasuryYields.tBill3m.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">2-Year Treasury Note</span>
                        <span className="font-mono text-white font-bold">{rates.treasuryYields.tNote2y.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">5-Year Treasury Note</span>
                        <span className="font-mono text-white font-bold">{rates.treasuryYields.tNote5y.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">10-Year Treasury Note (Core Index)</span>
                        <span className="font-mono text-gold-400 font-extrabold">{rates.treasuryYields.tNote10y.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">30-Year Treasury Bond</span>
                        <span className="font-mono text-white font-bold">{rates.treasuryYields.tBond30y.toFixed(2)}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Primaries Mortgage Borrowing Rates */}
                  <div className="p-6 rounded-xl bg-gradient-to-br from-[#080d1d] to-[#04060c] border border-gold-400/10 relative overflow-hidden group shadow-xl interactive-card-hover interactive-beam">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(ellipse_at_top_right,rgba(191,156,78,0.08),transparent_60%)]" />
                    
                    <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                      <span className="text-[10px] font-mono font-bold text-gold-300 tracking-wider">
                        PRIMARY BORROWING RATES
                      </span>
                      <Percent className="w-4 h-4 text-gold-400 animate-pulse interactive-icon-bounce transition-transform" />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">30-Year Fixed Mortgage Index</span>
                        <span className="font-mono text-white font-extrabold">{rates.mortgageRates.fixed30.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">15-Year Fixed Mortgage Index</span>
                        <span className="font-mono text-white font-bold">{rates.mortgageRates.fixed15.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">30-Year Premium Jumbo Placement</span>
                        <span className="font-mono text-gold-400 font-extrabold">{rates.mortgageRates.jumbo30.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400">5/1 Adjustable ARM Securities</span>
                        <span className="font-mono text-white font-bold">{rates.mortgageRates.arm51.toFixed(2)}%</span>
                      </div>
                      <div className="flex justify-between items-center text-xs p-2 pt-2 border-t border-white/5 rounded interactive-row-hover cursor-pointer">
                        <span className="text-gray-400 font-mono text-[9px]">Calculated MBS-TO-T10 Spread</span>
                        <span className="font-mono text-indigo-400 text-xs font-bold">+{rates.spreadRate.toFixed(2)}% ({(rates.spreadRate * 100).toFixed(0)} bps)</span>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Interactive Dynamic SVG Plotting of Yield Curve */}
                <div className="p-6 rounded-lg bg-navy-950/40 border border-white/5 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-4 h-4 text-[#00F0FF] animate-pulse" />
                      <span className="text-[10px] font-mono text-gray-300 font-bold uppercase tracking-wider">
                        Treasury sovereign yield curve matrix
                      </span>
                    </div>

                    {rates.treasuryYields.tBill3m > rates.treasuryYields.tNote10y && (
                      <div className="flex items-center gap-1 bg-amber-550/10 border border-amber-500/30 px-2 py-0.5 rounded text-[8px] font-mono text-amber-400 tracking-wider font-bold">
                        <ShieldAlert className="w-3 h-3 text-amber-400 shrink-0" />
                        <span>INVERTED COUPLING</span>
                      </div>
                    )}
                  </div>

                  {/* SVG Yield curve graph */}
                  <div className="h-44 w-full relative pt-2">
                    {/* Y-axis Ticks */}
                    <div className="absolute left-0 inset-y-0 w-8 flex flex-col justify-between text-[8px] font-mono text-gray-600 select-none">
                      <span>Max Yield</span>
                      <span>Mid-Point</span>
                      <span>Base Line</span>
                    </div>

                    {/* SVG canvas */}
                    <div className="ml-8 h-full relative">
                      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                        {/* Horizontal reference mesh lines */}
                        <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                        <line x1="0" y1="55" x2="100" y2="55" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                        <line x1="0" y1="90" x2="100" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />

                        {/* Glowing Connection Vector Arc Path */}
                        {yieldCurvePoints.length > 1 && (
                          <>
                            {/* Curve Line Fill Backing */}
                            <path
                              d={`M 0 100 L ${yieldCurvePoints.map(p => `${p.x} ${p.y}`).join(" L ")} L 100 100 Z`}
                              fill="url(#grad-yield)"
                              opacity="0.1"
                            />
                            {/* Curved connector */}
                            <path
                              d={`M ${yieldCurvePoints[0].x} ${yieldCurvePoints[0].y} ` + 
                                 yieldCurvePoints.slice(1).map((p, i) => `L ${p.x} ${p.y}`).join(" ")}
                              fill="none"
                              stroke="rgba(191,156,78,0.75)"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                            />
                          </>
                        )}

                        {/* Defs block */}
                        <defs>
                          <linearGradient id="grad-yield" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#bf9c4e" stopOpacity="0.4" />
                            <stop offset="100%" stopColor="#bf9c4e" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                      </svg>

                      {/* Absolute-placed interactive nodes */}
                      <div className="absolute inset-0">
                        {yieldCurvePoints.map((pt, i) => (
                          <div 
                            key={pt.label}
                            className="absolute transform -translate-x-1/2 -middle"
                            style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                          >
                            <div className="group/node relative flex flex-col items-center select-none">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#050915] border border-gold-400 group-hover/node:scale-135 group-hover/node:bg-gold-400 transition-all cursor-crosshair z-10" />
                              <div className="absolute bottom-4 bg-[#050915] border border-white/5 px-1.5 py-0.5 rounded shadow text-[7px] font-mono text-gray-400 whitespace-nowrap opacity-0 group-hover/node:opacity-100 transition-opacity pointer-events-none">
                                {pt.label}: <span className="font-bold text-white">{pt.val.toFixed(2)}%</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                  {/* X-axis maturity tags */}
                  <div className="mt-4 flex justify-between ml-8 text-[9px] font-mono text-gray-400">
                    {yieldCurvePoints.map(pt => (
                      <span key={pt.label} className="text-center font-semibold">
                        {pt.label}
                        <span className="text-[8px] text-gold-400 block mt-0.5">{pt.val.toFixed(2)}%</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* AI Explanation Summary Card */}
                <div className="p-5.5 rounded-lg bg-[#040815] border border-white/5">
                  <div className="flex gap-3">
                    <Sparkles className="w-5 h-5 text-gold-450 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[9px] font-mono text-gold-400 tracking-wider block font-bold uppercase">
                        YONAANALYTICA LIVE MACRO ADVISORY
                      </span>
                      <p className="text-xs text-gray-300 font-light mt-1.5 leading-relaxed">
                        {rates.explanation}
                      </p>
                    </div>
                  </div>
                  
                  {/* Citations list links */}
                  {rates.sources && rates.sources.length > 0 && (
                    <div className="mt-4 pt-3.5 border-t border-white/5 flex flex-wrap items-center gap-3">
                      <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Web Reference Verification Logs:</span>
                      {rates.sources.map((src, index) => (
                        <a
                          key={index}
                          href={src.uri}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[9px] font-mono text-gold-400 hover:text-white transition-colors"
                        >
                          <Globe className="w-2.5 h-2.5" />
                          {src.title}
                          <ArrowUpRight className="w-2 h-2" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            ) : null}

          </div>

          {/* Interactive Calculator Block (Col Span 4) */}
          <div className="lg:col-span-4 p-6 rounded-lg bg-gradient-to-br from-[#080d1e] to-[#04060d] border border-gold-400/15 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(ellipse_at_top_right,rgba(191,156,78,0.05),transparent_60%)] pointer-events-none" />

            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0b1425] text-[9px] font-mono text-[#00F0FF] font-bold mb-6 border border-white/5">
              <Calculator className="w-3.5 h-3.5" />
              <span>BORROWING CALC V1.0</span>
            </div>

            <h3 className="font-display font-bold text-xl text-white tracking-tight mb-2">
              Cost of Capital Modeling
            </h3>
            <p className="text-[10px] text-gray-450 font-light leading-relaxed mb-6">
              Simulate direct leverage placement thresholds. Change parameters below to project cash-flow metrics.
            </p>

            {/* Params Inputs form fields */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 mb-1">
                  <span>CAPITAL LOAN SIZE</span>
                  <span className="text-white font-bold">${calculatedLoanAmount.toLocaleString()}</span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="2000000"
                  step="25000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
                  className="w-full accent-gold-550 h-1 bg-navy-950 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                  <span>$100K Base</span>
                  <span>$1M Premium</span>
                  <span>$2M Institutional</span>
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono text-gray-400 block mb-1">SELECT LIQUIDITY STRUCTURE</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProduct("fixed30")}
                    className={`p-2.5 rounded border text-left transition-all ${
                      selectedProduct === "fixed30"
                        ? "bg-gold-550/15 border-gold-400 text-white font-bold"
                        : "bg-navy-950 border-white/5 text-gray-400"
                    }`}
                  >
                    <span className="text-[8px] font-mono block">30Y FIXED</span>
                    <span className="text-xs font-semibold block mt-0.5">
                      {rates ? rates.mortgageRates.fixed30.toFixed(2) : "6.85"}%
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct("fixed15")}
                    className={`p-2.5 rounded border text-left transition-all ${
                      selectedProduct === "fixed15"
                        ? "bg-gold-550/15 border-gold-400 text-white font-bold"
                        : "bg-navy-950 border-white/5 text-gray-400"
                    }`}
                  >
                    <span className="text-[8px] font-mono block">15Y FIXED</span>
                    <span className="text-xs font-semibold block mt-0.5">
                      {rates ? rates.mortgageRates.fixed15.toFixed(2) : "6.12"}%
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct("jumbo30")}
                    className={`p-2.5 rounded border text-left transition-all ${
                      selectedProduct === "jumbo30"
                        ? "bg-gold-550/15 border-gold-400 text-white font-bold"
                        : "bg-navy-950 border-white/5 text-gray-400"
                    }`}
                  >
                    <span className="text-[8px] font-mono block">30Y JUMBO</span>
                    <span className="text-xs font-semibold block mt-0.5">
                      {rates ? rates.mortgageRates.jumbo30.toFixed(2) : "7.24"}%
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct("arm51")}
                    className={`p-2.5 rounded border text-left transition-all ${
                      selectedProduct === "arm51"
                        ? "bg-gold-550/15 border-gold-400 text-white font-bold"
                        : "bg-navy-950 border-white/5 text-gray-400"
                    }`}
                  >
                    <span className="text-[8px] font-mono block">5/1 ARM</span>
                    <span className="text-xs font-semibold block mt-0.5">
                      {rates ? rates.mortgageRates.arm51.toFixed(2) : "6.45"}%
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5">
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 mb-1">
                  <span className="flex items-center gap-1">
                    YONAS SPREAD OPTIMIZATION
                    <Info className="w-3 h-3 text-gold-400" title="Select custom fiduciary financing structures to see how indexing through Yonas Enterprise LLC optimization drops capital cost indices." />
                  </span>
                  <span className="text-[#00F0FF] font-bold">-{customSpreadAdjustment}%</span>
                </div>
                <div className="grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setCustomSpreadAdjustment(0)}
                    className={`py-1.5 text-center text-[9px] font-mono rounded ${
                      customSpreadAdjustment === 0 ? "bg-navy-900 border border-white/10 text-white" : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    Standard
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomSpreadAdjustment(0.25)}
                    className={`py-1.5 text-center text-[9px] font-mono rounded ${
                      customSpreadAdjustment === 0.25 ? "bg-gold-550 text-navy-950 font-bold" : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    -25 bps
                  </button>
                  <button
                    type="button"
                    onClick={() => setCustomSpreadAdjustment(0.50)}
                    className={`py-1.5 text-center text-[9px] font-mono rounded ${
                      customSpreadAdjustment === 0.50 ? "bg-[#00F0FF] text-navy-950 font-bold" : "text-gray-500 hover:text-gray-300"
                    }`}
                  >
                    -50 bps
                  </button>
                </div>
              </div>

              {/* Calculated Outputs projection layout block */}
              <div className="p-4 bg-navy-950/90 rounded-lg border border-white/10 mt-6 space-y-4">
                <div>
                  <span className="text-[8px] font-mono text-gray-500 block uppercase">Estimated Borrowing Yield Index</span>
                  <p className="text-lg font-bold font-mono text-white mt-0.5">
                    {finalBorrowingRate.toFixed(2)}% APY
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-white/5">
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block uppercase">Est. Monthly principal & Int.</span>
                    <p className="text-base font-bold font-mono text-gold-400 mt-0.5">
                      ${animatedMonthlyPayment.toLocaleString()}/mo
                    </p>
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-gray-500 block">TOTAL AMORTIZED INTEREST</span>
                    <p className="text-xs font-semibold font-mono text-gray-300 mt-1">
                      ${animatedTotalInterestPaid.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action consultations button linking to Contact form section */}
              <a
                href="#contact"
                className="w-full py-3.5 mt-2 rounded bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-550 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 cursor-pointer"
              >
                <span>Sovereign Underwriting Portal</span>
                <ArrowRight className="w-4 h-4 text-navy-950" />
              </a>

            </div>

          </div>

        </div>

        {/* Fiduciary Rates Informative Guides Slider below */}
        <div className="mt-16 bg-navy-950/40 border border-white/5 rounded-lg p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            
            {/* Guide selectors (Col span 3) */}
            <div className="w-full md:w-1/4 flex flex-col gap-2 shrink-0">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest font-bold block mb-2">Technical Capital Guides</span>
              <button
                onClick={() => setActiveTab("spread")}
                className={`w-full text-left p-3 rounded text-xs transition-colors flex items-center justify-between ${
                  activeTab === "spread" ? "bg-navy-900 text-white font-semibold border-l-2 border-gold-400" : "text-gray-400 hover:bg-navy-900/50 hover:text-white"
                }`}
              >
                <span>10Y Treasury Spreads</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab("inversion")}
                className={`w-full text-left p-3 rounded text-xs transition-colors flex items-center justify-between ${
                  activeTab === "inversion" ? "bg-navy-900 text-white font-semibold border-l-2 border-gold-400" : "text-gray-400 hover:bg-navy-900/50 hover:text-white"
                }`}
              >
                <span>Yield Curve Inversion</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setActiveTab("dscr")}
                className={`w-full text-left p-3 rounded text-xs transition-colors flex items-center justify-between ${
                  activeTab === "dscr" ? "bg-navy-900 text-white font-semibold border-l-2 border-gold-400" : "text-gray-400 hover:bg-navy-900/50 hover:text-white"
                }`}
              >
                <span>DSCR Underwriting</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Guide Content Description */}
            <div className="w-full md:w-3/4 bg-navy-950/75 border border-white/5 p-6 rounded-lg font-light text-xs text-gray-300 leading-relaxed">
              {activeTab === "spread" && (
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-widest mb-3 flex items-center gap-1.5 uppercase font-mono">
                    <Database className="w-4 h-4 text-gold-400" /> Defining Capital spreads: Mortgages over treasuries
                  </h4>
                  <p className="mb-3">
                    Borrowing mortage rates do not track the Federal Funds rate directly. Instead, they are deeply correlated with 10-Year US Treasury Yields. This moves because lenders pool mortgages into Mortgage-Backed Securities (MBS) which buy/sell competitively alongside sovereign government securities.
                  </p>
                  <p>
                    Historically, the spread is around 150 to 200 basis points (1.5% to 2.0%). Under structural capital constraints or market tightening, this spread can broaden to over 250-300 basis points. Connect with **Yonas Enterprise LLC** & Lending Services to explore optimized commercial property financing options that mitigate these margins.
                  </p>
                </div>
              )}

              {activeTab === "inversion" && (
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-widest mb-3 flex items-center gap-1.5 uppercase font-mono">
                    <Activity className="w-4 h-4 text-electric-blue" /> Yield Curve Inversion dynamics
                  </h4>
                  <p className="mb-3">
                    A healthy yield curve slopes upwards: investors demand greater yield indices for locking property capital up for 10 or 30 years compared to short-term T-bills. 
                  </p>
                  <p>
                    An inverted yield curve (where 3-Month or 2-Year yields exceed 10-Year yields) indicates short-run monetary restriction. It suggests the cost of immediate capital is highly constrained, while long-term rates expect gradual normalization. Smart operators utilize these inversion phases to position into short-term corporate bridge liquidity before refinancing when long rates decrease.
                  </p>
                </div>
              )}

              {activeTab === "dscr" && (
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-widest mb-3 flex items-center gap-1.5 uppercase font-mono">
                    <Coins className="w-4 h-4 text-emerald-400" /> Debt Service Coverage Ratio (DSCR) and HELOC pools
                  </h4>
                  <p className="mb-3">
                    For commercial enterprises and family holdings, borrowing rates can be structured differently. Rather than relying purely on residential secondary income indicators, our **Lending Services** division structures real-estate acquisition on investment cash-flow metrics.
                  </p>
                  <p>
                    Through customized Debt Service Coverage Ratio (DSCR) models, property loans are underwritten based on the asset's gross rent divided by debt payments. This approach, paired with adaptive credit pools of Home Equity Lines of Credit (HELOC) or construction facilities, empowers business principals to access liquidity quickly even during high-interest cycles.
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
