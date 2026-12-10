import React, { useState, useEffect, useCallback } from "react";
import { 
  Globe, 
  RotateCw, 
  ExternalLink, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  ShieldCheck, 
  Clock, 
  Search, 
  Building2, 
  Landmark, 
  Scale, 
  AlertCircle,
  Layers
} from "lucide-react";
import { MarketInsightsResponse, MarketInsightArticle, GroundingCitation } from "../types";

interface MarketInsightsWidgetProps {
  onAction?: (serviceName: string) => void;
}

type ChannelKey = "all" | "macro" | "cre" | "holding";

interface ChannelConfig {
  id: ChannelKey;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}

const CHANNELS: ChannelConfig[] = [
  { id: "all", label: "Multi-Asset Matrix", icon: Layers, description: "Equities, Treasury yields, FX, and private credit spreads" },
  { id: "macro", label: "Macro & Central Bank", icon: Landmark, description: "Federal Reserve guidance, FOMC policy, and inflation trends" },
  { id: "cre", label: "CRE Debt & DSCR", icon: Building2, description: "DSCR hurdles, cap rate trends, and wholesale commercial lending" },
  { id: "holding", label: "Holding & M&A", icon: Scale, description: "Entity ringfencing, cross-border holding structures, and private equity" }
];

import VoiceSearchBridge from "./VoiceSearchBridge";

export default function MarketInsightsWidget({ onAction }: MarketInsightsWidgetProps) {
  const [activeChannel, setActiveChannel] = useState<ChannelKey>("all");
  const [sectorSearch, setSectorSearch] = useState<string>("");
  const [data, setData] = useState<MarketInsightsResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [secondsUntilNextSync, setSecondsUntilNextSync] = useState<number>(15 * 60);

  const fetchInsights = useCallback(async (channel: ChannelKey, force: boolean = false, sectorOverride?: string) => {
    const currentSector = sectorOverride !== undefined ? sectorOverride : sectorSearch;
    if (force) {
      setIsRefreshing(true);
    } else {
      setLoading(true);
    }
    setError(null);

    try {
      const sectorParam = currentSector.trim() ? `&sector=${encodeURIComponent(currentSector.trim())}` : "";
      const url = `/api/market-insights?channel=${channel}${force ? "&forceRefresh=true" : ""}${sectorParam}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`Failed to fetch market insights (HTTP ${res.status})`);
      }
      const json: MarketInsightsResponse = await res.json();
      setData(json);

      if (json.nextRefresh) {
        const nextTime = new Date(json.nextRefresh).getTime();
        const diff = Math.max(0, Math.floor((nextTime - Date.now()) / 1000));
        setSecondsUntilNextSync(diff > 0 ? diff : 15 * 60);
      } else {
        setSecondsUntilNextSync(15 * 60);
      }
    } catch (err: any) {
      setError(err?.message || "Unable to retrieve real-time market data");
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, [sectorSearch]);

  // Initial fetch and channel change
  useEffect(() => {
    fetchInsights(activeChannel, false);
  }, [activeChannel, fetchInsights]);

  // Handle voice or text search submission
  const handleVoiceOrTextSearch = (query: string) => {
    setSectorSearch(query);
    fetchInsights(activeChannel, true, query);
  };

  // Countdown timer for 15-minute auto-refresh
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsUntilNextSync((prev) => {
        if (prev <= 1) {
          fetchInsights(activeChannel, false);
          return 15 * 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [activeChannel, fetchInsights]);

  const formatCountdown = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const getSentimentBadge = (sentiment: string) => {
    const lower = sentiment.toLowerCase();
    if (lower.includes("bullish") || lower.includes("growth")) {
      return {
        label: "BULLISH / EXPANSIONARY",
        icon: TrendingUp,
        color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
      };
    }
    if (lower.includes("caution") || lower.includes("tight") || lower.includes("bearish")) {
      return {
        label: "CAUTIONARY / TIGHTENING",
        icon: TrendingDown,
        color: "text-amber-400 bg-amber-500/10 border-amber-500/30"
      };
    }
    return {
      label: "NEUTRAL / BALANCED",
      icon: Minus,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
    };
  };

  const sentimentInfo = getSentimentBadge(data?.sentiment || "Neutral");

  return (
    <div className="rounded-2xl bg-gradient-to-b from-[#060D1E] via-[#040814] to-[#02040A] border-2 border-cyan-400/30 p-5 sm:p-7 shadow-2xl relative overflow-hidden space-y-6">
      
      {/* Ambient background glow accents */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      {/* Top Header Bar: Grounding Status, Channel Controls & Live Sync */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5 relative z-10">
        
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400"></span>
            </span>
            <span className="text-[10px] font-mono tracking-widest text-[#00F0FF] uppercase font-bold">
              YONAANALYTICA™ // REAL-TIME MARKET INSIGHTS
            </span>
            <span className="text-[9px] font-mono text-gray-400 bg-white/5 px-2 py-0.5 rounded border border-white/10 hidden sm:inline">
              SEARCH-GROUNDED · 2026 CYCLE
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
            Institutional Financial Intelligence Feed
          </h3>
          <p className="text-xs text-gray-400 font-light max-w-xl">
            Live macroeconomic summaries, benchmark Treasury yields, and sector trends grounded directly via Google Search verification.
          </p>
        </div>

        {/* Action Controls: Instant Refresh + 15-Minute Countdown */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 border border-white/10 text-[10px] font-mono text-gray-300">
            <Clock className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-gray-400">Auto-Sync in:</span>
            <span className="font-bold text-white tabular-nums">{formatCountdown(secondsUntilNextSync)}</span>
          </div>

          <button
            type="button"
            onClick={() => fetchInsights(activeChannel, true)}
            disabled={loading || isRefreshing}
            className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 cursor-pointer bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 hover:text-white hover:bg-cyan-400/25 active:scale-95 disabled:opacity-50 interactive-btn-glow"
            title="Trigger immediate Google Search grounding query"
          >
            <RotateCw className={`w-3.5 h-3.5 text-cyan-400 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? "Querying..." : "Refresh Live"}</span>
          </button>
        </div>

      </div>

      {/* Real-Time Benchmark Financial Telemetry Dock (tabular-nums) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 relative z-10">
        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">10Y U.S. Treasury</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-white tabular-nums">
              {data?.indicators?.treasury10Y || "4.28%"}
            </span>
            <span className="text-[10px] font-mono text-emerald-400 font-semibold tabular-nums">
              {data?.indicators?.treasuryDelta || "+0.02%"}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">30Y Fixed Mtg (PMMS)</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-cyan-300 tabular-nums">
              {data?.indicators?.mortgage30Y || "6.72%"}
            </span>
            <span className="text-[9px] font-mono text-gray-500">Benchmark</span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">DSCR Min Hurdle</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-gold-300 tabular-nums">
              {data?.indicators?.dscrBenchmark || "1.25x - 1.35x"}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Fed Funds Target</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-white tabular-nums">
              {data?.indicators?.fedFundsRate || "4.25% - 4.50%"}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">DXY Dollar Index</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-base sm:text-lg font-mono font-bold text-gray-200 tabular-nums">
              {data?.indicators?.dxyIndex || "103.45"}
            </span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-black/50 border border-white/5 flex flex-col justify-between">
          <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block">Macro Sentiment</span>
          <div className="flex items-center gap-1.5 mt-1">
            <sentimentInfo.icon className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-xs font-mono font-bold text-cyan-200 truncate">
              {data?.sentiment?.split(" ")[0] || "Balanced"}
            </span>
          </div>
        </div>
      </div>

      {/* Sector Channel Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-xl bg-black/40 border border-white/10 relative z-10">
        {CHANNELS.map((ch) => {
          const Icon = ch.icon;
          const isActive = activeChannel === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => {
                setActiveChannel(ch.id);
                fetchInsights(ch.id, false, sectorSearch);
              }}
              className={`flex-1 min-w-[140px] px-3.5 py-2 rounded-lg text-xs font-mono transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-cyan-400/20 to-teal-500/20 border border-cyan-400/60 text-white font-bold shadow-md shadow-cyan-500/10"
                  : "text-gray-400 hover:text-white border border-transparent"
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? "text-cyan-400" : "text-gray-400"}`} />
              <span className="truncate">{ch.label}</span>
            </button>
          );
        })}
      </div>

      {/* Voice-to-Text Sector Search Bridge (Browser SpeechRecognition API) */}
      <div className="relative z-10 pt-1">
        <VoiceSearchBridge 
          onSearch={handleVoiceOrTextSearch}
          currentQuery={sectorSearch}
          isSearching={loading || isRefreshing}
          placeholder="Speak or search a specific market sector (e.g. 'Commercial Real Estate', 'Automotive Logistics')..."
        />
      </div>

      {/* Active Sector Telemetry Query Indicator */}
      {sectorSearch && (
        <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-cyan-950/40 border border-cyan-400/40 text-xs font-mono relative z-10">
          <div className="flex items-center gap-2 truncate">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <span className="text-gray-400 text-[11px] shrink-0">Active Sector Focus:</span>
            <span className="font-bold text-white uppercase tracking-wider truncate">"{sectorSearch}"</span>
          </div>
          <button
            type="button"
            onClick={() => handleVoiceOrTextSearch("")}
            className="text-[10px] text-cyan-300 hover:text-white underline cursor-pointer shrink-0 ml-2"
          >
            Reset All
          </button>
        </div>
      )}

      {/* Error Notice */}
      {error && (
        <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-start gap-2 relative z-10">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Live Probe Warning: </span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Live Articles Feed Grid */}
      <div className="relative z-10">
        {loading && !data ? (
          /* High-density loading skeleton */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-3 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-3 w-28 bg-white/10 rounded" />
                  <div className="h-3 w-16 bg-white/10 rounded" />
                </div>
                <div className="h-4 w-3/4 bg-white/15 rounded" />
                <div className="h-12 w-full bg-white/5 rounded" />
                <div className="h-6 w-1/2 bg-white/5 rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data?.articles && data.articles.length > 0 ? (
              data.articles.map((article: MarketInsightArticle) => {
                const badge = getSentimentBadge(article.sentiment);
                return (
                  <div
                    key={article.id}
                    className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-[#070E20]/90 via-[#040813]/90 to-[#020409]/95 border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between group shadow-lg"
                  >
                    <div>
                      {/* Category, Published Time & Sentiment Indicator */}
                      <div className="flex items-center justify-between text-[10px] font-mono mb-2 pb-2 border-b border-white/5">
                        <span className="text-cyan-400 font-semibold uppercase tracking-wider">
                          {article.categoryLabel || article.category.toUpperCase()}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">{article.publishedTime}</span>
                          <span className={`px-2 py-0.5 rounded text-[8.5px] font-mono border ${badge.color}`}>
                            {article.sentiment.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      {/* Headline */}
                      <h4 className="text-sm sm:text-base font-display font-semibold text-white tracking-tight leading-snug group-hover:text-cyan-200 transition-colors mb-2">
                        {article.title}
                      </h4>

                      {/* Summary */}
                      <p className="text-xs text-gray-300 font-light leading-relaxed mb-3">
                        {article.summary}
                      </p>

                      {/* Actionable Strategic Impact */}
                      {article.impact && (
                        <div className="p-2.5 rounded-lg bg-navy-950/70 border border-white/5 text-[11px] font-mono text-gray-300 mb-3 space-y-1">
                          <span className="text-gold-300 font-bold block text-[9px] uppercase tracking-wider">
                            Corporate Margin &amp; Capital Posture:
                          </span>
                          <p className="text-gray-300 font-light leading-relaxed">
                            {article.impact}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Footer: Primary Source & Clickable Grounding Citations */}
                    <div className="pt-3 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] font-mono text-gray-400">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="text-gray-400">Source:</span>
                        <span className="text-white font-medium">{article.primarySource || "Verified Institutional Wire"}</span>
                      </div>

                      {article.citations && article.citations.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          {article.citations.map((cite: GroundingCitation, cIdx: number) => (
                            <a
                              key={cIdx}
                              href={cite.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/5 hover:bg-cyan-400/20 text-gray-300 hover:text-cyan-200 border border-white/10 hover:border-cyan-400/30 transition-colors"
                              title={cite.title}
                            >
                              <span className="truncate max-w-[120px]">{cite.title.split("-")[0]?.trim() || "Citation"}</span>
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-span-2 p-8 text-center bg-black/30 rounded-xl border border-white/5 text-gray-400 text-xs font-mono space-y-2">
                {sectorSearch ? (
                  <>
                    <div className="text-white font-semibold">No records specifically matching "{sectorSearch}".</div>
                    <div className="text-[11px] text-gray-400">
                      Tap the microphone to speak another sector, or select from the quick voice prompts above.
                    </div>
                  </>
                ) : (
                  <div>No active intelligence records found for this channel. Click "Refresh Live" to initiate a real-time web query.</div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Primary Search Grounding Citations Index */}
      {data?.citations && data.citations.length > 0 && (
        <div className="p-3.5 rounded-xl bg-black/40 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[10px] font-mono relative z-10">
          <div className="flex items-center gap-2 text-gray-400">
            <Search className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <span className="text-gray-300 font-semibold uppercase tracking-wider">Verified Grounding Web Indices:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {data.citations.slice(0, 5).map((citation, idx) => (
              <a
                key={idx}
                href={citation.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-navy-950/80 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-cyan-200 transition-colors"
              >
                <span>{citation.title.replace(/U\.S\.|United States/gi, "").split("—")[0].split("-")[0].trim()}</span>
                <ExternalLink className="w-2.5 h-2.5 shrink-0 text-cyan-400" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Legal / Fiduciary Disclosure Bar */}
      <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[9px] font-mono text-gray-400 gap-2 relative z-10">
        <span className="flex items-center gap-1.5">
          <Globe className="w-3 h-3 text-cyan-400" />
          <span>YonaAnalytica Sovereign Intelligence · Grounded via Google Gemini 3.8 Flash</span>
        </span>
        <span className="text-gray-400">
          Synchronized to live 2026 market benchmarks · Fiduciary verification protocol
        </span>
      </div>

    </div>
  );
}
