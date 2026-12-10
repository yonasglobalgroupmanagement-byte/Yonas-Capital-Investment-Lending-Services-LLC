import { useState, useEffect } from "react";
import { motion, animate } from "motion/react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from "recharts";
import { 
  TrendingDown, 
  Coins, 
  Calculator, 
  Sparkles, 
  ShieldCheck, 
  ArrowDownCircle, 
  Percent, 
  PiggyBank,
  ArrowRight,
  Info,
  Scale,
  FileSpreadsheet,
  CheckCircle2
} from "lucide-react";
import ExecutiveInquiryAccordion from "./ExecutiveInquiryAccordion";
import StepProgressIndicator, { StepItem } from "./StepProgressIndicator";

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
  isSimulated?: boolean;
  sources: Array<{ title: string; uri: string }>;
  lastUpdated: string;
}

interface RatesComparisonChartProps {
  onAction?: (serviceName: string) => void;
}

export default function RatesComparisonChart({ onAction }: RatesComparisonChartProps = {}) {
  const [rates, setRates] = useState<RatesData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // States for parametric model
  const [loanAmount, setLoanAmount] = useState<number>(650000);
  const [selectedSpreadBps, setSelectedSpreadBps] = useState<number>(50); // bps (e.g. 50 bps = 0.50% spread reduction)
  const [selectedTerm, setSelectedTerm] = useState<15 | 30>(30); // 15-year or 30-year active toggle

  // States for animated parameters for smooth transitions
  const [animatedLoanAmount, setAnimatedLoanAmount] = useState<number>(650000);
  const [animatedSpreadBps, setAnimatedSpreadBps] = useState<number>(50);
  const [animatedTerm, setAnimatedTerm] = useState<number>(30);

  useEffect(() => {
    const controls = animate(animatedLoanAmount, loanAmount, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedLoanAmount(latest)
    });
    return () => controls.stop();
  }, [loanAmount]);

  useEffect(() => {
    const controls = animate(animatedSpreadBps, selectedSpreadBps, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedSpreadBps(latest)
    });
    return () => controls.stop();
  }, [selectedSpreadBps]);

  const RATE_OPTIMIZATION_STEPS: StepItem[] = [
    {
      step: 1,
      phase: "Collateral & Debt Profiling",
      title: "Debt & Collateral Matrix Diagnostic",
      description: "Analyze LTV exposure, property cash flows, and credit profiles to establish optimal debt positioning across fixed or DSCR commercial vehicles.",
      timeline: "Days 1 - 2",
      completionPercentage: 35,
      statusBadge: "Phase 1: Valuation Audit",
      clarityInsight: "Identifies maximum basis points reduction available across wholesale prime and DSCR rate brackets.",
      deliverables: [
        "Automated DSCR & debt-yield model",
        "Asset valuation & equity cushion calculation",
        "Target rate spread savings estimate"
      ],
      icon: Scale
    },
    {
      step: 2,
      phase: "Wholesale Syndicate Matching",
      title: "Secondary Syndicate Price Benchmarking",
      description: "Price loan requirements across 30+ institutional liquidity providers, matching secondary yield curve parity and locking favorable spreads.",
      timeline: "Days 3 - 5",
      completionPercentage: 70,
      statusBadge: "Phase 2: Spread Compression",
      clarityInsight: "Circumvents retail markup by routing borrowing requirements directly through wholesale capital clearing desks.",
      deliverables: [
        "Multi-lender term sheet comparison",
        "Secondary market spread rate lock",
        "Buydown & amortization schedule optimization"
      ],
      icon: FileSpreadsheet
    },
    {
      step: 3,
      phase: "Escrow Clearing & Funding",
      title: "Fiduciary Rate Execution & Escrow Settlement",
      description: "Complete formal title audit, underwrite closing stipulations, and disburse capital with full regulatory and NMLS compliance.",
      timeline: "Days 6 - 10",
      completionPercentage: 100,
      statusBadge: "Phase 3: Capital Disbursed",
      clarityInsight: "Locks in compressed borrowing drag over the full life of loan, maximizing investor equity yield.",
      deliverables: [
        "Binding wholesale rate lock confirmation",
        "Escrow title & settlement clearance",
        "Final closing disclosure & wire disbursement"
      ],
      icon: CheckCircle2
    }
  ];

  useEffect(() => {
    const controls = animate(animatedTerm, selectedTerm, {
      type: "spring",
      stiffness: 80,
      damping: 18,
      onUpdate: (latest) => setAnimatedTerm(latest)
    });
    return () => controls.stop();
  }, [selectedTerm]);
  
  useEffect(() => {
    const fetchRates = async () => {
      try {
        const response = await fetch("/api/market-rates");
        if (!response.ok) {
          throw new Error("API connection failed.");
        }
        const data = await response.json();
        setRates(data);
      } catch (err: any) {
        console.warn("Using offline fallback parameters for comparative chart due to limit.", err);
        setError("Rate limit active. Utilizing high-fidelity dynamic comparison model.");
      } finally {
        setLoading(false);
      }
    };
    fetchRates();
  }, []);

  // Custom animated bar shape component matching yonas structural palettes
  const AnimateBar = (props: any) => {
    const { fill, x, y, width, height } = props;
    if (x === undefined || y === undefined || width === undefined || height === undefined) {
      return null;
    }
    return (
      <motion.rect
        x={x}
        y={y}
        width={width}
        height={Math.max(0, height)}
        fill={fill}
        initial={false}
        animate={{ x, y, width, height: Math.max(0, height) }}
        transition={{ type: "spring", stiffness: 120, damping: 20, mass: 0.6 }}
        rx={4}
        ry={4}
      />
    );
  };

  // Standard index rates
  const getStandardRate = () => {
    if (!rates) return selectedTerm === 30 ? 6.85 : 6.12;
    return selectedTerm === 30 ? rates.mortgageRates.fixed30 : rates.mortgageRates.fixed15;
  };

  const standardRate = getStandardRate();
  const optimizedRate = parseFloat((standardRate - (animatedSpreadBps / 100)).toFixed(3));

  // Payment formula
  const calculatePayment = (principal: number, interestRate: number, termYears = 30) => {
    const r = (interestRate / 100) / 12;
    const n = termYears * 12;
    if (r === 0) return principal / n;
    return principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  };

  // Calculations for custom slider
  const standardMonthly = Math.round(calculatePayment(animatedLoanAmount, standardRate, animatedTerm));
  const optimizedMonthly = Math.round(calculatePayment(animatedLoanAmount, optimizedRate, animatedTerm));
  const monthlySavings = standardMonthly - optimizedMonthly;

  const standardTotalInterest = Math.round((standardMonthly * animatedTerm * 12) - animatedLoanAmount);
  const optimizedTotalInterest = Math.round((optimizedMonthly * animatedTerm * 12) - animatedLoanAmount);
  const lifetimeSavings = standardTotalInterest - optimizedTotalInterest;

  // Real-time custom-configured data for customized Recharts comparative bar chart
  const sliderComparisonData = [
    {
      name: "Monthly Payment (P&I)",
      "Standard Loan": standardMonthly,
      "Yonas-Optimized": optimizedMonthly,
      customUnit: "$",
    },
    {
      name: "Lifetime Interest Cost",
      "Standard Loan": Math.round(standardTotalInterest / 1000), // convert to thousands for balanced scale
      "Yonas-Optimized": Math.round(optimizedTotalInterest / 1000),
      customUnit: "K",
    }
  ];

  // Pre-calculated institutional benchmarks for multi-tier bar chart
  const tierAmounts = [400000, 800000, 1500000, 3000000];
  const multiTierData = tierAmounts.map(val => {
    const standardPay = Math.round(calculatePayment(val, standardRate, animatedTerm));
    const optimizedPay = Math.round(calculatePayment(val, optimizedRate, animatedTerm));
    return {
      name: val >= 1000000 ? `$${(val / 1000000).toFixed(1)}M Label` : `$${val / 1000}K`,
      amountNum: val,
      "Standard index": standardPay,
      "Yonas Advantage": optimizedPay,
      savings: standardPay - optimizedPay,
    };
  });

  // Custom tooltips for nice dark-financial visualization style
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const isInterest = label === "Lifetime Interest Cost";
      const unit = isInterest ? " Thousand" : "";
      return (
        <div className="bg-[#0c1426] border border-white/10 p-3.5 rounded shadow-xl font-mono text-[10px] space-y-2">
          <p className="text-gray-300 font-bold uppercase tracking-wider">{label}</p>
          <div className="flex justify-between gap-6">
            <span className="text-gray-400">Standard 30Y Index:</span>
            <span className="text-white font-extrabold">
              ${payload[0].value.toLocaleString()}{unit}
            </span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-gold-400">Yonas Sovereign:</span>
            <span className="text-gold-300 font-extrabold">
              ${payload[1].value.toLocaleString()}{unit}
            </span>
          </div>
          <div className="border-t border-white/5 pt-1.5 flex justify-between gap-6">
            <span className="text-emerald-400 font-bold">Absolute Savings:</span>
            <span className="text-emerald-400 font-black">
              ${(payload[0].value - payload[1].value).toLocaleString()}{unit}
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const MultiTierTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0c1426] border border-white/10 p-3 p-y-2 rounded shadow-xl font-mono text-[10px] space-y-1.5">
          <p className="text-gray-300 font-bold uppercase tracking-wider">Tier Scale: {label.replace(" Label", "")}</p>
          <div className="flex justify-between gap-6">
            <span className="text-gray-400">Standard Payment:</span>
            <span className="text-white font-bold">${payload[0].value.toLocaleString()}/mo</span>
          </div>
          <div className="flex justify-between gap-6">
            <span className="text-gold-400">Yonas Optimized:</span>
            <span className="text-gold-300 font-bold">${payload[1].value.toLocaleString()}/mo</span>
          </div>
          <div className="border-t border-white/5 pt-1 text-right text-[9px] text-emerald-450 font-black">
            Monthly Delta: -${(payload[0].value - payload[1].value).toLocaleString()}/mo
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <section id="comparative-efficiency" className="py-24 relative overflow-hidden bg-gradient-to-b from-[#01040a] to-[#03060d] border-t border-white/5">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-12 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/4 left-10 w-80 h-80 bg-gold-400/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Title Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16"
        >
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-400/5 border border-gold-500/20 text-[10px] font-mono tracking-widest text-[#bf9c4e] font-bold rounded mb-6 uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sovereign Leverage Optimization</span>
            </div>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight mb-4">
              Monthly Amortization Analysis & <br />Capital Placement Differences
            </h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-2xl">
              Compare standard indexing against Yonas Global's institutional underwriting channel. By bridging local placements directly into sovereign treasury buffers, Yonas structures interest write-downs to reduce financing expense lines.
            </p>
          </div>
          
          {/* Dual Dynamic Rate Status Cards */}
          <div className="lg:col-span-4 bg-[#0a101f]/80 p-4 border border-white/10 rounded-xl font-mono text-[10px] grid grid-cols-2 gap-4 divide-x divide-white/5 shadow-inner interactive-card-hover">
            <div 
              onClick={() => setSelectedTerm(30)}
              className={`p-2 rounded-lg transition-all duration-300 cursor-pointer interactive-stat-hover ${selectedTerm === 30 ? 'bg-white/5 border border-gold-400/30' : 'opacity-60 hover:opacity-100'}`}
            >
              <p className="text-gray-400 uppercase tracking-widest font-bold">30Y Baseline</p>
              <p className="text-lg font-bold text-white font-sans mt-0.5">{(rates ? rates.mortgageRates.fixed30 : 6.85).toFixed(2)}% APY</p>
              <span className="text-[8px] text-emerald-450 uppercase font-bold">Active Principal</span>
            </div>
            <div 
              onClick={() => setSelectedTerm(15)}
              className={`p-2 rounded-lg pl-3 transition-all duration-300 cursor-pointer interactive-stat-hover ${selectedTerm === 15 ? 'bg-white/5 border border-gold-400/30' : 'opacity-60 hover:opacity-100'}`}
            >
              <p className="text-gray-400 uppercase tracking-widest font-bold">15Y Baseline</p>
              <p className="text-lg font-bold text-gold-300 font-sans mt-0.5">{(rates ? rates.mortgageRates.fixed15 : 6.12).toFixed(2)}% APY</p>
              <span className="text-[8px] text-[#00F0FF] uppercase font-bold">Low Interest</span>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Comparison Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          
          {/* Setup controls / sliders on the left (Col Span 4) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-4 p-6.5 rounded-lg bg-gradient-to-br from-[#080d1e] to-[#04060d] border border-white/5 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#0b1425] text-[9px] font-mono text-gold-400 font-bold mb-6 border border-white/5">
                <Calculator className="w-3.5 h-3.5" />
                <span>SCENARIO BUILDER DECK</span>
              </div>

              <h3 className="font-display font-bold text-lg text-white mb-2 tracking-tight">Custom Deal Dimensions</h3>
              <p className="text-[10px] text-gray-450 font-light mb-6 leading-relaxed">
                Tune loan magnitude and desired banking write-down margins to simulate customized capital service schedules.
              </p>

              <div className="space-y-6">

                {/* Amortization Term Toggle */}
                <div>
                  <span className="block font-mono text-[9px] text-gray-400 mb-2 uppercase tracking-widest font-bold">AMORTIZATION TERM PERIOD</span>
                  <div className="grid grid-cols-2 gap-2 bg-[#0a101f] p-1.5 rounded-lg border border-white/5 relative z-20">
                    {[30, 15].map(term => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setSelectedTerm(term as 15 | 30)}
                        className={`relative py-1.5 text-center text-xs font-mono rounded-md transition-all duration-300 select-none cursor-pointer flex items-center justify-center gap-1.5 ${
                          selectedTerm === term
                            ? "bg-gold-550 text-navy-950 font-extrabold shadow-md transform scale-[1.02]"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <span>{term}-Year Term</span>
                        {selectedTerm === term && (
                          <span className="w-1.5 h-1.5 rounded-full bg-navy-950 animate-ping absolute right-2" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Loan Amount Input Slider */}
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-gray-300 mb-1.5">
                    <span className="uppercase tracking-wider">MORTGAGE PRINCIPAL SIZE</span>
                    <span className="text-gold-400 font-black">${loanAmount.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="150000"
                    max="5000000"
                    step="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(parseInt(e.target.value, 10))}
                    className="w-full accent-gold-550 h-1 bg-navy-950 rounded cursor-pointer"
                  />
                  <div className="flex justify-between text-[8px] font-mono text-gray-600 mt-1">
                    <span>$150K Standard</span>
                    <span>$2.5M Mid-Market</span>
                    <span>$5.0M Institutional</span>
                  </div>
                </div>

                {/* Yonas Spread reductions options */}
                <div>
                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-300 mb-2">
                    <span className="uppercase tracking-wider">SPREAD ADJUSTMENT MARGIN</span>
                    <span className="text-[#00F0FF] font-black">-{selectedSpreadBps} bps (-{(selectedSpreadBps/100).toFixed(2)}%)</span>
                  </div>
                  
                  <div className="grid grid-cols-4 gap-1.5">
                    {[25, 50, 75, 100].map(bps => (
                      <button
                        key={bps}
                        type="button"
                        onClick={() => setSelectedSpreadBps(bps)}
                        className={`py-2 text-center text-[9px] font-mono rounded border transition-all ${
                          selectedSpreadBps === bps
                            ? "bg-gold-550 border-gold-400 text-navy-950 font-bold"
                            : "bg-navy-950 border-white/5 text-gray-400 hover:text-white"
                        }`}
                      >
                        -{bps} BPS
                      </button>
                    ))}
                  </div>
                  <p className="text-[8px] text-gray-500 font-mono italic mt-1.5 leading-normal">
                    *Basis points (bps) reduction represents fiduciary placement margins achieved via structural treasury offsets.
                  </p>
                </div>

                {/* Dynamic Ratio Bar styled cleanly using framer-motion */}
                <div className="bg-[#0c1426]/60 border border-white/5 rounded-lg p-3.5 font-mono text-[9px] space-y-2.5">
                  <div className="flex justify-between text-gray-400">
                    <span className="uppercase tracking-wider font-bold text-gray-400">AMORTIZATION COST PERFORMANCE</span>
                    <span className="text-gold-400 font-black">{((optimizedTotalInterest / (standardTotalInterest || 1)) * 100).toFixed(1)}% OF INDEX</span>
                  </div>
                  <div className="h-1.5 w-full bg-navy-950 rounded-full overflow-hidden flex relative">
                    <motion.div 
                      layout
                      style={{ width: `${(optimizedTotalInterest / (standardTotalInterest || 1)) * 100}%` }}
                      transition={{ type: "spring", stiffness: 80, damping: 15 }}
                      className="h-full bg-gradient-to-r from-gold-600 to-gold-400 rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-[8px] text-gray-500">
                    <span>${Math.round(optimizedTotalInterest).toLocaleString()} Sovereign interest</span>
                    <span>${Math.round(standardTotalInterest).toLocaleString()} Standard index</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Micro comparison summary list */}
            <div className="pt-6 border-t border-white/5 space-y-4 mt-6">
              <motion.div 
                layout
                className="bg-navy-950/80 p-3 rounded border border-white/5 flex items-center gap-3"
              >
                <PiggyBank className="w-5 h-5 text-emerald-400" />
                <div>
                  <span className="text-[8px] font-mono text-gray-500 block">ESTIMATED INTEREST OVER LIFE SAVED</span>
                  <p className="text-base font-bold font-mono text-emerald-450">${lifetimeSavings.toLocaleString()}</p>
                </div>
              </motion.div>

              <motion.div 
                layout
                className="bg-navy-950/80 p-3 rounded border border-white/5 flex items-center gap-3"
              >
                <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                  <ArrowDownCircle className="w-5 h-5 text-gold-400" />
                </motion.div>
                <div>
                  <span className="text-[8px] font-mono text-gray-500 block">ESTIMATED MONTHLY INSTALLMENT SAVED</span>
                  <p className="text-base font-bold font-mono text-gold-300">${monthlySavings}/mo</p>
                </div>
              </motion.div>
            </div>

          </motion.div>

          {/* Interactive Recharts Chart on the right (Col Span 8) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
            className="lg:col-span-8 p-6 rounded-lg bg-navy-950/40 border border-white/5 flex flex-col justify-between shadow-2xl"
          >
            
            {/* Chart label */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-gold-400 animate-pulse" />
                <span className="text-[10px] font-mono text-gray-300 font-bold uppercase tracking-wider">
                  Scenario Amortization Metrics ({selectedTerm}-Year Standard vs. Yonas Sovereign)
                </span>
              </div>
              <div className="text-[9px] font-mono text-gray-500 flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-gray-550 rounded-full" />
                  <span>Standard Rate ({standardRate.toFixed(2)}%)</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-gold-550 rounded-full" />
                  <span>Yonas Yield ({optimizedRate.toFixed(2)}%)</span>
                </div>
              </div>
            </div>

            {/* Recharts active plot wrapper */}
            <div className="h-64 sm:h-80 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={sliderComparisonData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{ fontSize: 9, fontFamily: 'monospace' }}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{ fontSize: 8, fontFamily: 'monospace' }}
                    tickFormatter={(val) => `$${val.toLocaleString()}`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36} 
                    content={() => null} // Override default Legend for cleaner interface
                  />
                  <Bar 
                    dataKey="Standard Loan" 
                    fill="rgba(75, 85, 99, 0.6)" 
                    shape={<AnimateBar />}
                    maxBarSize={45}
                  />
                  <Bar 
                    dataKey="Yonas-Optimized" 
                    fill="#bf9c4e" 
                    shape={<AnimateBar />}
                    maxBarSize={45} 
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Dynamic informative visual footer stats bar */}
            <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-[9px] font-mono text-gray-500">
              <div className="flex items-center gap-1">
                <Info className="w-3.5 h-3.5 text-gold-400" />
                <span>Lifetime rates calculated over standard {selectedTerm * 12}-month Amortization schedule.</span>
              </div>
              <span className="text-[#00F0FF]">Sovereign Underwriting Spread Saved: -{(selectedSpreadBps / 100).toFixed(2)}% APY</span>
            </div>

          </motion.div>

        </div>

        {/* Multi-tier Institutional Tiers comparative bar chart underneath */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="mt-16 border border-white/5 rounded-lg bg-navy-950/40 p-6 md:p-8"
        >
          <div className="flex flex-col md:flex-row gap-8 items-stretch">
            
            {/* Detailed tier info description */}
            <div className="w-full md:w-1/3 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-mono font-black tracking-widest text-white uppercase mb-3 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-455" /> Institutional Tier Placing Advantage
                </h4>
                <p className="text-xs text-gray-300 font-light leading-relaxed mb-4">
                  Leveraging higher capital thresholds allows Yonas Enterprise LLC to scale down borrowing indices. This secondary multi-tier index shows monthly payment savings as capital pool balances grow from $400K up to $3M.
                </p>
                <p className="text-[11px] text-gray-450 font-mono italic">
                  Observe how the delta expands exponentially, compounding liquidity within your reserves.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-gold-400 hover:text-white transition-colors"
                >
                  <span>Connect with underwriting deck</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Recharts Multi-tier comparison bar chart */}
            <div className="w-full md:w-2/3 h-56 sm:h-64 relative min-h-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={multiTierData}
                  margin={{ top: 5, right: 5, left: -15, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{ fontSize: 8, fontFamily: 'monospace' }}
                    tickFormatter={(val) => val.replace(" Label", "")}
                  />
                  <YAxis 
                    stroke="rgba(255,255,255,0.3)" 
                    tick={{ fontSize: 7, fontFamily: 'monospace' }}
                    tickFormatter={(val) => `$${val/1000}k`}
                  />
                  <Tooltip content={<MultiTierTooltip />} />
                  <Bar 
                    dataKey="Standard index" 
                    fill="rgba(75, 85, 99, 0.5)" 
                    shape={<AnimateBar />}
                  />
                  <Bar 
                    dataKey="Yonas Advantage" 
                    fill="#dfb75c" 
                    shape={<AnimateBar />}
                  />
                </BarChart>
              </ResponsiveContainer>
              
              <div className="text-center font-mono text-[8px] text-gray-500 mt-2">
                Institutional Principal Tier Scales (Comparison of Estimated Monthly Installments)
              </div>
            </div>

          </div>
        </motion.div>

        {/* Step-by-Step Progress Indicator for Rate Spread Optimization */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <StepProgressIndicator 
            sectionId="rates-steps-to-get-started"
            badgeText="Rate Optimization Architecture"
            title="Three Steps to Secure Optimal Capital Spread"
            subtitle="How Yonas Capital Investment & Lending Services coordinates institutional debt pricing and compresses wholesale borrower spreads."
            steps={RATE_OPTIMIZATION_STEPS}
            themeColor="amber"
            onAction={(stepNum) => onAction?.("Wholesale Borrowing Rate Spread Optimization")}
            actionButtonLabel="Analyze Debt Structure"
          />
        </div>

        {/* Division Call-To-Action Banner representing Lending Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 p-8 rounded-lg bg-gradient-to-br from-[#0c1426] to-[#040811] border border-[#bf9c4e]/20 relative overflow-hidden group shadow-2xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(ellipse_at_top_right,rgba(191,156,78,0.06),transparent_60%)] pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none animate-pulse" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-gold-400/5 border border-gold-500/20 text-[9px] font-mono tracking-widest text-[#bf9c4e] font-bold uppercase mb-4">
                Deploy Institutional Leverage
              </span>
              <h3 className="font-display font-medium text-xl sm:text-2xl text-white tracking-tight mb-3">
                Underwrite Commercial Assets with Standard-to-Sovereign Efficiency
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Our Lending Services division structures bespoke Debt Service Coverage Ratio (DSCR) underwriting schedules, home equity lines, and construction bridge financing. Align your property acquisitions directly against our optimizing liquid treasury buffers to reduce lifetime borrowing drag.
              </p>
            </div>
            <div className="flex-shrink-0 flex items-center">
              <button
                type="button"
                onClick={() => onAction?.("Real Estate Portfolio & DSCR Lending")}
                className="w-full md:w-auto px-6 py-3.5 rounded bg-gradient-to-r from-gold-400 to-gold-600 hover:from-gold-300 hover:to-gold-550 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-gold-500/15 cursor-pointer transform group-hover:scale-[1.02]"
              >
                <span>Connect with Underwriting Deck</span>
                <ArrowRight className="w-4 h-4 text-navy-950 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Executive Inquiry FAQ Accordion */}
        <ExecutiveInquiryAccordion divisionId="lending-services" />

      </div>
    </section>
  );
}
