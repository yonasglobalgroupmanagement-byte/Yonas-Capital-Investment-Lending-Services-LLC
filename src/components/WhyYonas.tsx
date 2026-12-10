import { WHY_YONAS } from "../data";
import { ShieldCheck, CalendarRange, Workflow, Layers, BrainCircuit, Landmark } from "lucide-react";

// Map key-values to icons representation
const ICON_MAP_WHY: Record<number, any> = {
  0: ShieldCheck, // Umbrella structure
  1: Workflow, // Multi-industry cohesion
  2: Landmark, // Lending mechanics
  3: CalendarRange, // Dealership knowledge
  4: Layers, // Brand Authority
  5: BrainCircuit, // AI tracking
};

export default function WhyYonas() {
  return (
    <section id="why-yonas" className="py-24 relative overflow-hidden bg-navy-950/20">
      
      {/* Background glowing particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-2/3 w-80 h-80 bg-gold-550/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold">
            Institutional Advantages
          </span>
          <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-2 mb-4">
            Why Yonas Global Group LLC
          </h2>
          <p className="text-sm text-gray-400 font-light leading-relaxed">
            We provide a unified risk-fencing paradigm coupled with highly specialized sector expertise to scale client holdings, coordinate premium liquidity pathways, and ensure long-term wealth containment.
          </p>
        </div>

        {/* Bento-like Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_YONAS.map((item, idx) => {
            const IconComponent = ICON_MAP_WHY[idx] || ShieldCheck;
            
            return (
              <div
                key={item.title}
                className="group relative p-8 rounded-xl bg-[#070c20]/60 border border-white/5 hover:border-gold-400/40 transition-all duration-300 flex flex-col justify-between cursor-pointer interactive-card-hover interactive-beam step-shimmer-card step-card-hover-feedback"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-lg bg-[#0b142d] border border-gold-550/20 flex items-center justify-center text-gold-400 group-hover:text-gold-200 group-hover:border-gold-400/50 transition-all">
                      <IconComponent className="w-5 h-5 interactive-icon-bounce transition-transform" />
                    </div>
                    {item.metric && (
                      <span className="text-[10px] font-mono font-semibold tracking-wider text-electric-blue bg-electric-blue/5 border border-electric-blue/15 px-2.5 py-1 rounded interactive-stat-hover">
                        {item.metric}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-3 group-hover:text-gold-200 transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Fine visual corporate grid design on hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-gold-500/5 to-transparent rounded-tr pointer-events-none group-hover:from-gold-500/15 transition-all" />
              </div>
            );
          })}
        </div>

        {/* Corporate Trust Banner */}
        <div className="mt-16 p-6 rounded border border-white/5 bg-navy-900/40 text-center max-w-4xl mx-auto">
          <p className="text-xs text-gold-300 font-mono tracking-wider">
            SECURITY STATEMENT: RISK SEPARATION • SOVEREIGN COMPLIANCE • FIDUCIARY CONTROL
          </p>
          <p className="text-[11px] text-gray-400 mt-1.5 font-light">
            Each branch under Yonas Global Group LLC is separately registered, capital-fenced, and operates in full compliance with United States operational regulations, securing safe avenues for investors.
          </p>
        </div>

      </div>
    </section>
  );
}
