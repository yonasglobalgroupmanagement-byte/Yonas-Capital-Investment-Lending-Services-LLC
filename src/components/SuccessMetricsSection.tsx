import React, { useState } from "react";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from "recharts";
import { 
  Activity, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  ArrowUpRight,
  LucideIcon,
  ChevronRight,
  Zap,
  Info
} from "lucide-react";

export interface SuccessMetricKPI {
  id: string;
  keyLabel: string; // e.g. "Key Metric 01"
  title: string;
  value: string;
  unit: string;
  comparisonText: string;
  description: string;
  icon: LucideIcon;
  chartType: "area" | "bar" | "line";
  chartTitle: string;
  chartSubtitle: string;
  chartData: Array<Record<string, any>>;
  series: Array<{
    dataKey: string;
    name: string;
    color: string;
    fillOpacity?: number;
    unit?: string;
  }>;
  yAxisUnit?: string;
  yAxisDomain?: [number, number | "auto"];
}

export interface SuccessMetricsSectionProps {
  sectionId?: string;
  divisionBadge: string;
  title: string;
  subtitle: string;
  kpis: SuccessMetricKPI[];
  themeColor?: "gold" | "cyan" | "emerald" | "amber" | "blue";
  onExploreAction?: (kpiTitle: string) => void;
  actionButtonLabel?: string;
}

export default function SuccessMetricsSection({
  sectionId,
  divisionBadge,
  title,
  subtitle,
  kpis,
  themeColor = "gold",
  onExploreAction,
  actionButtonLabel = "Deploy Strategic Protocol"
}: SuccessMetricsSectionProps) {
  const [activeKpiIndex, setActiveKpiIndex] = useState<number>(0);
  const [timeHorizon, setTimeHorizon] = useState<"t12m" | "quarterly">("t12m");
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);

  if (!kpis || kpis.length === 0) {
    return null;
  }

  const activeKpi = kpis[activeKpiIndex] || kpis[0];

  const colorPalettes = {
    gold: {
      badge: "bg-gold-500/10 border-gold-400/30 text-gold-300",
      accent: "#E5B842",
      accentSecondary: "#94A3B8",
      activeCard: "bg-gradient-to-b from-gold-500/20 via-[#0a122e] to-black border-gold-400 shadow-xl shadow-gold-900/30 ring-2 ring-gold-400/30",
      activeTab: "bg-gold-500 text-navy-950 font-semibold shadow",
      iconBg: "bg-gold-400/10 text-gold-400 border-gold-400/20",
      tagText: "text-gold-300",
      button: "bg-gradient-to-r from-gold-400 via-gold-500 to-amber-500 hover:from-gold-300 hover:to-gold-400 text-navy-950 shadow-gold-500/20",
    },
    cyan: {
      badge: "bg-cyan-500/10 border-cyan-400/30 text-cyan-300",
      accent: "#00F0FF",
      accentSecondary: "#64748B",
      activeCard: "bg-gradient-to-b from-cyan-500/20 via-[#06182c] to-black border-cyan-400 shadow-xl shadow-cyan-900/30 ring-2 ring-cyan-400/30",
      activeTab: "bg-cyan-400 text-navy-950 font-semibold shadow",
      iconBg: "bg-cyan-400/10 text-cyan-300 border-cyan-400/20",
      tagText: "text-cyan-300",
      button: "bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 hover:from-cyan-300 hover:to-sky-400 text-navy-950 shadow-cyan-500/20",
    },
    emerald: {
      badge: "bg-emerald-500/10 border-emerald-400/30 text-emerald-300",
      accent: "#10B981",
      accentSecondary: "#64748B",
      activeCard: "bg-gradient-to-b from-emerald-500/20 via-[#081c16] to-black border-emerald-400 shadow-xl shadow-emerald-900/30 ring-2 ring-emerald-400/30",
      activeTab: "bg-emerald-400 text-navy-950 font-semibold shadow",
      iconBg: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
      tagText: "text-emerald-300",
      button: "bg-gradient-to-r from-emerald-400 via-teal-500 to-emerald-600 hover:from-emerald-300 hover:to-teal-400 text-navy-950 shadow-emerald-500/20",
    },
    amber: {
      badge: "bg-amber-500/10 border-amber-400/30 text-amber-300",
      accent: "#F59E0B",
      accentSecondary: "#64748B",
      activeCard: "bg-gradient-to-b from-amber-500/20 via-[#1c1306] to-black border-amber-400 shadow-xl shadow-amber-900/30 ring-2 ring-amber-400/30",
      activeTab: "bg-amber-400 text-navy-950 font-semibold shadow",
      iconBg: "bg-amber-400/10 text-amber-300 border-amber-400/20",
      tagText: "text-amber-300",
      button: "bg-gradient-to-r from-amber-400 via-orange-500 to-amber-600 hover:from-amber-300 hover:to-orange-400 text-navy-950 shadow-amber-500/20",
    },
    blue: {
      badge: "bg-blue-500/10 border-blue-400/30 text-blue-300",
      accent: "#3B82F6",
      accentSecondary: "#64748B",
      activeCard: "bg-gradient-to-b from-blue-500/20 via-[#0a1532] to-black border-blue-400 shadow-xl shadow-blue-900/30 ring-2 ring-blue-400/30",
      activeTab: "bg-blue-400 text-navy-950 font-semibold shadow",
      iconBg: "bg-blue-400/10 text-blue-300 border-blue-400/20",
      tagText: "text-blue-300",
      button: "bg-gradient-to-r from-blue-400 via-indigo-500 to-blue-600 hover:from-blue-300 hover:to-indigo-400 text-navy-950 shadow-blue-500/20",
    }
  }[themeColor];

  return (
    <div className="my-16" id={sectionId}>
      <div className="rounded-2xl border border-white/10 bg-[#040816]/90 backdrop-blur-xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        {/* Glow ambient background circles */}
        <div 
          className="absolute -top-24 -right-24 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-20"
          style={{ backgroundColor: colorPalettes.accent }}
        />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full blur-[100px] pointer-events-none opacity-10 bg-white" />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/10 relative z-10">
          <div>
            <div className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-2.5 ${colorPalettes.badge}`}>
              <Activity className="w-3.5 h-3.5 animate-pulse" />
              <span>{divisionBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-white font-medium">
              {title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Metric Selector Tab Controls */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-black/50 border border-white/10">
            {kpis.map((kpi, idx) => {
              const isActive = idx === activeKpiIndex;
              return (
                <button
                  key={kpi.id}
                  onClick={() => setActiveKpiIndex(idx)}
                  className={`px-3 py-1.5 rounded text-xs font-mono transition-all cursor-pointer ${
                    isActive 
                      ? colorPalettes.activeTab 
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {kpi.title.split(" ")[0]} {kpi.title.split(" ")[1] || ""}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Key Metric Hero Cards with Hover CSS Animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 pb-8 relative z-10">
          {kpis.map((kpi, idx) => {
            const Icon = kpi.icon;
            const isActive = idx === activeKpiIndex;
            const isHovered = hoveredCardIndex === idx;

            return (
              <div
                key={kpi.id}
                onClick={() => setActiveKpiIndex(idx)}
                onMouseEnter={() => setHoveredCardIndex(idx)}
                onMouseLeave={() => setHoveredCardIndex(null)}
                className={`p-5 rounded-xl border transition-all cursor-pointer step-shimmer-card step-card-hover-feedback interactive-card-hover group ${
                  isActive
                    ? `${colorPalettes.activeCard} is-step-active`
                    : "bg-white/[0.02] border-white/10 hover:border-gold-400/50 hover:bg-white/[0.04]"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-mono uppercase tracking-wider transition-colors ${
                    isActive ? colorPalettes.tagText : "text-gray-400 group-hover:text-gray-200"
                  }`}>
                    {kpi.keyLabel}
                  </span>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all ${
                    isActive ? colorPalettes.iconBg : "bg-white/5 border-white/10 text-gray-400 group-hover:text-white group-hover:bg-white/10"
                  }`}>
                    <Icon className="w-4 h-4 interactive-icon-bounce transition-transform" />
                  </div>
                </div>

                <div className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">
                  {kpi.title}
                </div>

                <div className="flex items-baseline gap-2 mt-1.5">
                  <span className="text-3xl sm:text-4xl font-serif font-bold text-white group-hover:scale-105 transition-transform inline-block">
                    {kpi.value}
                  </span>
                  <span className={`text-sm font-mono font-semibold ${colorPalettes.tagText}`}>
                    {kpi.unit}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400 font-medium">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span className="line-clamp-1">{kpi.comparisonText}</span>
                </div>

                <div className="mt-2 text-[11px] text-gray-400 leading-relaxed font-light">
                  {kpi.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Animated Chart Panel */}
        <div className="p-5 sm:p-6 rounded-xl bg-black/55 border border-white/10 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: colorPalettes.accent }} />
                <h3 className="text-base sm:text-lg font-serif text-white">
                  {activeKpi.chartTitle}
                </h3>
              </div>
              <p className="text-xs text-gray-400 mt-1 max-w-xl">
                {activeKpi.chartSubtitle}
              </p>
            </div>

            {/* Time Horizon Filter */}
            <div className="flex items-center gap-1 text-xs font-mono">
              <span className="text-gray-400 mr-2 text-[11px]">Horizon:</span>
              <button
                onClick={() => setTimeHorizon("t12m")}
                className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                  timeHorizon === "t12m" 
                    ? "bg-white/15 text-white font-medium shadow-sm" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Trailing 12M
              </button>
              <button
                onClick={() => setTimeHorizon("quarterly")}
                className={`px-2.5 py-1 rounded transition-all cursor-pointer ${
                  timeHorizon === "quarterly" 
                    ? "bg-white/15 text-white font-medium shadow-sm" 
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Quarterly Run-Rate
              </button>
            </div>
          </div>

          {/* Render Recharts chart dynamically based on active KPI */}
          <div 
            className="h-[280px] sm:h-[340px] w-full"
            key={`chart-viewport-${activeKpi.id}-${timeHorizon}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              {activeKpi.chartType === "area" ? (
                <AreaChart
                  data={activeKpi.chartData}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <defs>
                    {activeKpi.series.map((s, idx) => (
                      <linearGradient key={s.dataKey} id={`grad-${activeKpi.id}-${s.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={s.color} stopOpacity={s.fillOpacity ?? 0.45} />
                        <stop offset="95%" stopColor={s.color} stopOpacity={0.0} />
                      </linearGradient>
                    ))}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="period" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis 
                    stroke="#94A3B8" 
                    fontSize={11} 
                    tickLine={false} 
                    unit={activeKpi.yAxisUnit || ""} 
                    domain={activeKpi.yAxisDomain || ["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: "#060B18", 
                      borderColor: colorPalettes.accent, 
                      borderRadius: "8px", 
                      fontSize: "12px",
                      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.8)" 
                    }}
                    formatter={(value: any, name: any) => {
                      const v = Number(value);
                      const targetSeries = activeKpi.series.find(s => s.dataKey === name);
                      const label = targetSeries ? targetSeries.name : name;
                      const u = targetSeries?.unit || activeKpi.yAxisUnit || "";
                      return [`${v.toLocaleString()} ${u}`.trim(), label];
                    }}
                  />
                  <Legend 
                    verticalAlign="top" 
                    height={36}
                    formatter={(val) => {
                      const targetSeries = activeKpi.series.find(s => s.dataKey === val);
                      return targetSeries ? targetSeries.name : val;
                    }}
                  />
                  {activeKpi.series.map((s) => (
                    <Area
                      key={s.dataKey}
                      type="monotone"
                      dataKey={s.dataKey}
                      stroke={s.color}
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill={`url(#grad-${activeKpi.id}-${s.dataKey})`}
                      isAnimationActive={true}
                      animationDuration={1200}
                    />
                  ))}
                </AreaChart>
              ) : activeKpi.chartType === "bar" ? (
                <BarChart
                  data={activeKpi.chartData}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="period" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis 
                    stroke="#94A3B8" 
                    fontSize={11} 
                    tickLine={false} 
                    unit={activeKpi.yAxisUnit || ""}
                    domain={activeKpi.yAxisDomain || [0, "auto"]}
                  />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: "#060B18", 
                      borderColor: colorPalettes.accent, 
                      borderRadius: "8px", 
                      fontSize: "12px",
                      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.8)" 
                    }}
                    formatter={(value: any, name: any) => {
                      const v = Number(value);
                      const targetSeries = activeKpi.series.find(s => s.dataKey === name);
                      const label = targetSeries ? targetSeries.name : name;
                      const u = targetSeries?.unit || activeKpi.yAxisUnit || "";
                      return [`${v.toLocaleString()} ${u}`.trim(), label];
                    }}
                  />
                  <Legend 
                    verticalAlign="top" 
                    height={36}
                    formatter={(val) => {
                      const targetSeries = activeKpi.series.find(s => s.dataKey === val);
                      return targetSeries ? targetSeries.name : val;
                    }}
                  />
                  {activeKpi.series.map((s, idx) => (
                    <Bar
                      key={s.dataKey}
                      dataKey={s.dataKey}
                      fill={s.color}
                      radius={[4, 4, 0, 0]}
                      isAnimationActive={true}
                      animationDuration={1200}
                    />
                  ))}
                </BarChart>
              ) : (
                <LineChart
                  data={activeKpi.chartData}
                  margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="period" stroke="#94A3B8" fontSize={11} tickLine={false} />
                  <YAxis 
                    stroke="#94A3B8" 
                    fontSize={11} 
                    tickLine={false} 
                    unit={activeKpi.yAxisUnit || ""}
                    domain={activeKpi.yAxisDomain || ["auto", "auto"]}
                  />
                  <Tooltip
                    contentStyle={{ 
                      backgroundColor: "#060B18", 
                      borderColor: colorPalettes.accent, 
                      borderRadius: "8px", 
                      fontSize: "12px",
                      boxShadow: "0 10px 25px -5px rgba(0,0,0,0.8)" 
                    }}
                    formatter={(value: any, name: any) => {
                      const v = Number(value);
                      const targetSeries = activeKpi.series.find(s => s.dataKey === name);
                      const label = targetSeries ? targetSeries.name : name;
                      const u = targetSeries?.unit || activeKpi.yAxisUnit || "";
                      return [`${v.toLocaleString()} ${u}`.trim(), label];
                    }}
                  />
                  <Legend 
                    verticalAlign="top" 
                    height={36}
                    formatter={(val) => {
                      const targetSeries = activeKpi.series.find(s => s.dataKey === val);
                      return targetSeries ? targetSeries.name : val;
                    }}
                  />
                  {activeKpi.series.map((s) => (
                    <Line
                      key={s.dataKey}
                      type="monotone"
                      dataKey={s.dataKey}
                      stroke={s.color}
                      strokeWidth={3}
                      dot={{ r: 4, fill: s.color, strokeWidth: 1.5, stroke: "#000" }}
                      activeDot={{ r: 7, fill: s.color, strokeWidth: 2, stroke: "#fff" }}
                      isAnimationActive={true}
                      animationDuration={1200}
                    />
                  ))}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* Action and Explanatory HUD Footer */}
          <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-gray-400">
              <Info className="w-4 h-4 text-gold-400 shrink-0" />
              <span>
                Audited empirical dataset updated real-time across active operational pipelines.
              </span>
            </div>

            {onExploreAction && (
              <button
                type="button"
                onClick={() => onExploreAction(activeKpi.title)}
                className={`px-4 py-2 rounded font-mono text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer interactive-btn-glow ${colorPalettes.button}`}
              >
                <span>{actionButtonLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
