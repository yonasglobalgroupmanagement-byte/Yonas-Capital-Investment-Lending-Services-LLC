import React, { useEffect, useRef, useState } from "react";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  RefreshCw, 
  Maximize2, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Video,
  Camera,
  Navigation,
  Compass,
  MapPin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SubtitleCue {
  start: number; // in seconds
  end: number;
  text: string;
}

interface SpotlightDivision {
  id: string;
  name: string;
  shortName: string;
  clientName: string;
  clientTitle: string;
  company: string;
  metricLabel: string;
  metricValue: string;
  serviceName: string;
  droneVideoUrl: string;
  location: string;
  telemetry: {
    altitude: string;
    gimbal: string;
    coordinates: string;
    sensor: string;
    speed: string;
  };
  cues: SubtitleCue[];
}

const spotlightData: SpotlightDivision[] = [
  {
    id: "yonas-enterprise",
    name: "Yonas Enterprise LLC",
    shortName: "NYC Manhattan Skyline & Wall St Corridor",
    clientName: "Elena Rostova",
    clientTitle: "VP of Treasury",
    company: "Zenith Infrastructure Corp",
    metricLabel: "Market Leverage & Rate Safeguard",
    metricValue: "-2.4% Raw Premium Saved",
    serviceName: "Commercial Capital Strategy & Funding",
    droneVideoUrl: "/videos/drone_newyork.mp4",
    location: "NYC Manhattan Skyline · Empire State & Wall Street Canyon",
    telemetry: {
      altitude: "ALT 480m ASL",
      gimbal: "GIMBAL -35°",
      coordinates: "40°42'46\"N 74°00'21\"W",
      sensor: "4K UHD · OPTICAL 3.0X",
      speed: "14.2 KTS"
    },
    cues: [
      { start: 0, end: 3.5, text: "4K aerial drone surveillance sweeping over the Midtown Manhattan skyscraper canyon." },
      { start: 3.5, end: 7.5, text: "The Empire State Building, One Vanderbilt, and Wall Street financial towers align below." },
      { start: 7.5, end: 11.5, text: "Real-time institutional capital corridors operating across the New York asset exchange grid." },
      { start: 11.5, end: 16.0, text: "Yonas Enterprise LLC structures ringfenced fiduciary reserves against global market volatility." }
    ]
  },
  {
    id: "yonas-management",
    name: "Yonas Management Inc.",
    shortName: "Dealership & Commercial Campus",
    clientName: "Marcus Vance",
    clientTitle: "Managing Director",
    company: "West Coast Automotive Group",
    metricLabel: "Contract-to-Funding Compression",
    metricValue: "8 Days to 3 Days",
    serviceName: "Dealership Operations Management",
    droneVideoUrl: "/videos/drone_addis.mp4",
    location: "Commercial Campus & Multi-Bay Dealership Facilities",
    telemetry: {
      altitude: "ALT 380m ASL",
      gimbal: "GIMBAL -42°",
      coordinates: "9°01'48\"N 38°44'24\"E",
      sensor: "4K UHD · OPTICAL 2.4X",
      speed: "18.4 KTS"
    },
    cues: [
      { start: 0, end: 3.5, text: "Aerial reconnaissance confirms re-architected multi-bay intake campus workflows." },
      { start: 3.5, end: 7.5, text: "By deploying Yonas Management compliance protocols, contract lag compressed to three business days." },
      { start: 7.5, end: 11.5, text: "Direct pipeline clearance between title clearing, inventory holding, and banking nodes." },
      { start: 11.5, end: 16.0, text: "Permanent operational velocity unlocked across commercial balance sheets." }
    ]
  },
  {
    id: "yona-analytica",
    name: "YonaAnalytica Inc.",
    shortName: "Pacific Logistics & Data Grid Hub",
    clientName: "Dr. Kenji Sato",
    clientTitle: "Chief Operational Officer",
    company: "Apex Logistical Systems",
    metricLabel: "Operational Margin Recovery",
    metricValue: "+11.4% Net Margin Offset",
    serviceName: "YonaAnalytica AI Reporting Structures",
    droneVideoUrl: "/videos/drone_tokyo.mp4",
    location: "Container Port & Algorithmic Ledger Grid",
    telemetry: {
      altitude: "ALT 410m ASL",
      gimbal: "GIMBAL -50°",
      coordinates: "35°41'22\"N 139°41'30\"E",
      sensor: "4K UHD · OPTICAL 1.8X",
      speed: "22.0 KTS"
    },
    cues: [
      { start: 0, end: 3.5, text: "High-altitude reconnaissance of logistical supply chain hubs and terminal nodes." },
      { start: 3.5, end: 7.5, text: "YonaAnalytica deployed Ledger Intelligence directly onto enterprise P&L structures." },
      { start: 7.5, end: 11.5, text: "Automated models flagged latent cost hemorrhages across transit lanes." },
      { start: 11.5, end: 16.0, text: "Empirical margin expansion supporting global distribution expansions." }
    ]
  },
  {
    id: "lending-services",
    name: "Lending Services Division",
    shortName: "Mercantile Multi-Family Development",
    clientName: "Devon Carter",
    clientTitle: "Principal Developer",
    company: "Vanguard Holdings",
    metricLabel: "Underwriting Pipeline Efficiency",
    metricValue: "4.2x Client Intake Velocity",
    serviceName: "Real Estate Portfolio & DSCR Lending",
    droneVideoUrl: "/videos/drone_chicago.mp4",
    location: "Chicago Financial Loop & Development Basin",
    telemetry: {
      altitude: "ALT 320m ASL",
      gimbal: "GIMBAL -28°",
      coordinates: "41°52'55\"N 87°37'50\"W",
      sensor: "4K UHD · OPTICAL 2.2X",
      speed: "16.8 KTS"
    },
    cues: [
      { start: 0, end: 3.5, text: "Aerial progression audit of asset-backed multi-family construction projects." },
      { start: 3.5, end: 7.5, text: "Custom DSCR debt structures engineered to match project cashflow buffers." },
      { start: 7.5, end: 11.5, text: "Elimination of conventional underwriting latency for institutional sponsors." },
      { start: 11.5, end: 16.0, text: "Asset-level capital bridges executed with pristine fiduciary compliance." }
    ]
  },
  {
    id: "sovereign-vault",
    name: "Sovereign Private Banking",
    shortName: "Alpine Vaults & Ringfenced Custody",
    clientName: "Christoph Meyer",
    clientTitle: "Fiduciary Trustee",
    company: "Helvetia Capital Partners",
    metricLabel: "Ringfencing Insulation Index",
    metricValue: "100% Insolvency Insulation",
    serviceName: "Sovereign Fiduciary Holding Setup",
    droneVideoUrl: "/videos/drone_zurich.mp4",
    location: "Paradeplatz & Swiss Wealth Corridor",
    telemetry: {
      altitude: "ALT 510m ASL",
      gimbal: "GIMBAL -40°",
      coordinates: "47°22'12\"N 8°32'15\"E",
      sensor: "4K UHD · OPTICAL 2.0X",
      speed: "19.5 KTS"
    },
    cues: [
      { start: 0, end: 3.5, text: "Aerial inspection of sovereign asset vaults and private fiduciary banking centers." },
      { start: 3.5, end: 7.5, text: "Cellular risk partitions established to safeguard parent equity reserves." },
      { start: 7.5, end: 11.5, text: "Bespoke legal wrappers ensuring total cross-border ringfencing integrity." },
      { start: 11.5, end: 16.0, text: "Consolidated holding control verified by sovereign board trustees." }
    ]
  }
];

interface VideoSpotlightProps {
  onAction?: (serviceName: string) => void;
}

export default function VideoSpotlight({ onAction }: VideoSpotlightProps) {
  const [activeTab, setActiveTab] = useState<string>("yonas-enterprise");
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [volume, setVolume] = useState<number>(0.8);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activeDiv = spotlightData.find(d => d.id === activeTab) || spotlightData[0];
  const maxDuration = 16.0;

  // Handle Tab changes
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    setIsPlaying(true);
  };

  // Sync Video Element with Play State
  useEffect(() => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isPlaying, activeTab]);

  // Sync playback speed and audio mute
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackSpeed;
      videoRef.current.muted = isMuted;
      videoRef.current.volume = volume;
    }
  }, [playbackSpeed, isMuted, volume]);

  // Handle clicking on a subtitle in the transcript or seek bar
  const handleJumpToTime = (time: number) => {
    const target = Math.min(Math.max(0, time), maxDuration);
    setCurrentTime(target);
    if (videoRef.current) {
      videoRef.current.currentTime = target;
      if (!isPlaying) {
        setIsPlaying(true);
      }
    }
  };

  // Identify active cue text based on current playbackTime
  const currentCue = activeDiv.cues.find(
    cue => currentTime >= cue.start && currentTime < cue.end
  );

  const formatTimeStr = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 10);
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}.${ms}`;
  };

  return (
    <section id="video-spotlight" className="py-24 relative overflow-hidden bg-navy-950/20 border-b border-white/5">
      {/* Visual background ambient sheen */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(12,20,38,0.7),transparent_75%)] pointer-events-none" />
      <div className="absolute top-12 left-10 w-96 h-96 bg-[#bf9c4e]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Module Header and Metadata Accent lines */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono tracking-[0.25em] text-gold-300 font-semibold uppercase mb-3 border-b border-gold-400/30 pb-1">
              <Camera className="w-3.5 h-3.5 text-gold-400" />
              Aerial Drone Reconnaissance · Site Inspections
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white tracking-tight leading-none mb-3">
              Operational Drone Footage & Portfolio Audits
            </h2>
            <p className="text-sm text-gray-400 max-w-2xl font-light font-sans leading-relaxed">
              Real 4K aerial drone surveillance documenting physical operational footprints, dealership campuses, commercial multi-family developments, logistics hubs, and sovereign banking towers across our global holdings.
            </p>
          </div>
          <div className="flex items-center gap-2 font-mono text-[10px] text-gray-400 bg-navy-950/80 border border-gold-400/30 px-3.5 py-1.5 rounded self-start md:self-end">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gold-300 font-semibold">4K UHD SENSOR LIVE</span>
            <span className="text-gray-500">·</span>
            <span>GIMBAL LOCKED</span>
          </div>
        </div>

        {/* Dynamic Division Tab Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 mb-8">
          {spotlightData.map((d) => {
            const isActive = d.id === activeTab;
            return (
              <button
                key={d.id}
                onClick={() => handleTabChange(d.id)}
                className={`text-left p-3.5 rounded-lg border transition-all duration-300 relative overflow-hidden group select-none cursor-pointer ${
                  isActive
                    ? "bg-[#091022] border-gold-400 text-white shadow-lg shadow-black/40"
                    : "bg-[#02050c]/60 border-white/5 hover:border-white/20 text-gray-400 hover:text-white"
                }`}
              >
                {/* Horizontal progress highlight indicator for active tab */}
                {isActive && (
                  <motion.div 
                    layoutId="activeTabGlow"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold-400"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="text-[9px] font-mono tracking-wider font-bold block mb-1 text-gold-400 uppercase truncate">
                  {d.name.split(" ")[0]} {d.name.split(" ")[1] || ""}
                </span>
                <span className="font-display text-xs font-semibold leading-tight block tracking-tight line-clamp-1">
                  {d.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Video Cockpit Panel Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: INTERACTIVE DRONE PLAYER DOCK */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#040813] border border-white/10 rounded-xl overflow-hidden shadow-2xl relative">
            
            {/* Top Diagnostic Drone HUD Bar */}
            <div className="bg-[#02040a] px-4 py-2.5 border-b border-white/10 flex items-center justify-between text-[10px] font-mono text-gray-400">
              <div className="flex items-center gap-2">
                <span className={`inline-block w-2 h-2 rounded-full ${isPlaying ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
                <span className="text-white font-semibold">FEED: [DRONE-4K-{activeDiv.id.toUpperCase()}]</span>
              </div>
              <div className="flex items-center gap-4 text-[9px]">
                <span className="text-gold-300 font-semibold">{activeDiv.telemetry.altitude}</span>
                <span className="text-gray-400 hidden sm:inline">{activeDiv.telemetry.speed}</span>
                <span className="text-cyan-300 font-mono font-bold">{activeDiv.telemetry.sensor}</span>
              </div>
            </div>

            {/* Main High-Definition Drone Video Workspace */}
            <div className="relative aspect-[16/10] bg-[#02050c] flex items-center justify-center overflow-hidden">
              
              {/* Actual Drone Video Element */}
              <video
                ref={videoRef}
                key={activeDiv.droneVideoUrl}
                src={activeDiv.droneVideoUrl}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                className="w-full h-full object-cover transition-all duration-700"
              />

              {/* Crosshair Drone Telemetry Reticle Overlays */}
              <div className="absolute inset-0 pointer-events-none p-4 flex flex-col justify-between">
                <div className="flex justify-between items-start text-[8px] font-mono text-gold-300/80 bg-black/40 px-2.5 py-1 rounded w-fit backdrop-blur-sm">
                  <span>REC [●] {formatTimeStr(currentTime)} · {activeDiv.telemetry.gimbal}</span>
                </div>
                
                {/* Center Crosshair Aiming Sight */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 pointer-events-none opacity-40">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-white" />
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-3 bg-white" />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] w-3 bg-white" />
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[1px] w-3 bg-white" />
                  <div className="w-8 h-8 rounded-full border border-white/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>

                <div className="flex justify-between items-end text-[8px] font-mono text-gray-300 bg-black/40 px-2.5 py-1 rounded backdrop-blur-sm">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-gold-400" />
                    {activeDiv.telemetry.coordinates}
                  </span>
                  <span className="text-emerald-400 font-bold">OPTICAL LOCK ACTIVE</span>
                </div>
              </div>

              {/* Subtitles Overlay Bar inside the stream */}
              <div className="absolute bottom-10 left-4 right-4 z-20 text-center pointer-events-none">
                <AnimatePresence mode="wait">
                  {currentCue ? (
                    <motion.div
                      key={currentCue.text}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.16 }}
                      className="inline-block px-4 py-2 rounded-lg bg-black/85 border border-gold-400/30 text-xs sm:text-sm text-gray-100 font-light max-w-full font-serif italic text-center shadow-2xl leading-relaxed backdrop-blur-md"
                    >
                      "{currentCue.text}"
                    </motion.div>
                  ) : (
                    <motion.div 
                      key="no-cue"
                      className="inline-block px-3 py-1 rounded bg-black/60 border border-white/10 text-[9px] font-mono tracking-widest text-gray-400 uppercase"
                    >
                      [ DRONE AERIAL SURVEILLANCE ACTIVE ]
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Transport and Control Dashboard */}
            <div className="bg-[#02040b] p-4 border-t border-white/5 space-y-3.5">
              
              {/* Progress Slider Track */}
              <div className="space-y-1.5">
                <div 
                  className="relative h-1.5 w-full bg-white/10 rounded-full cursor-pointer group"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const pct = x / rect.width;
                    handleJumpToTime(pct * maxDuration);
                  }}
                >
                  <div 
                    className="absolute top-0 bottom-0 left-0 bg-gold-400 rounded-full" 
                    style={{ width: `${(currentTime / maxDuration) * 100}%` }} 
                  />
                  <div 
                    className="absolute w-3 h-3 rounded-full bg-white border border-gold-400 -top-[3px] shadow transition-transform group-hover:scale-125 pointer-events-none"
                    style={{ left: `calc(${(currentTime / maxDuration) * 100}% - 6px)` }} 
                  />
                </div>
                
                {/* Duration markers */}
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
                  <span>{formatTimeStr(currentTime)}</span>
                  <div className="flex gap-1 items-center bg-white/5 px-2 py-0.5 rounded text-[9px] text-gold-300">
                    <Clock className="w-3 h-3 text-gold-400" />
                    <span>TIMELINE SYNCHRONIZED</span>
                  </div>
                  <span>{formatTimeStr(maxDuration)}</span>
                </div>
              </div>

              {/* Primary Buttons Panel */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {/* Play / Pause switch */}
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className={`p-2.5 rounded-full transition-all cursor-pointer font-bold border ${
                      isPlaying 
                        ? "bg-transparent text-white border-white/20 hover:border-gold-400" 
                        : "bg-gradient-to-r from-gold-400 to-gold-600 text-navy-950 border-transparent hover:scale-105"
                    }`}
                    title={isPlaying ? "Pause Drone Video" : "Play Drone Video"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-white text-white" /> : <Play className="w-4 h-4 fill-navy-950 text-navy-950" />}
                  </button>

                  {/* 5s Backward Jump */}
                  <button
                    onClick={() => handleJumpToTime(currentTime - 5)}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer text-xs font-mono font-bold"
                    title="Rewind 5s"
                  >
                    -5S
                  </button>

                  {/* 5s Forward Jump */}
                  <button
                    onClick={() => handleJumpToTime(currentTime + 5)}
                    className="p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer text-xs font-mono font-bold"
                    title="Fast Forward 5s"
                  >
                    +5S
                  </button>
                </div>

                {/* Subtitle Audio Voice parameters & speeds */}
                <div className="flex items-center gap-4">
                  {/* Multi-speed rate selection options */}
                  <div className="flex items-center bg-white/5 border border-white/10 p-0.5 rounded text-[9px] font-mono">
                    {[0.75, 1.0, 1.25].map((speed) => (
                      <button
                        key={speed}
                        onClick={() => setPlaybackSpeed(speed)}
                        className={`px-2 py-1 rounded cursor-pointer ${
                          playbackSpeed === speed 
                            ? "bg-gold-500/20 text-gold-200 border border-gold-400/50 font-bold" 
                            : "text-gray-400 hover:text-white"
                        }`}
                      >
                        {speed === 0.75 ? "0.75x" : `${speed}x`}
                      </button>
                    ))}
                  </div>

                  {/* Audio Mute toggle */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                      title={isMuted ? "Unmute Video Audio" : "Mute Video Audio"}
                    >
                      {isMuted || volume === 0 ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-gold-400" />}
                    </button>
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* COLUMN 2: DIVISION DOSSIER AND TRANSCRIPT */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Upper Client Header Metadata Profile Widget */}
            <div className="p-6 rounded-xl bg-[#071022] border border-white/10 space-y-4 shadow-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[9px] font-mono text-gold-400 tracking-widest uppercase block mb-1 font-semibold">
                    AERIAL RECONNAISSANCE SITE
                  </span>
                  <h3 className="font-display font-semibold text-lg text-white leading-tight">
                    {activeDiv.location}
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Client Sponsor: <span className="text-gray-200 font-medium">{activeDiv.clientName}</span> ({activeDiv.clientTitle}) — <span className="text-gold-300 font-medium">{activeDiv.company}</span>
                  </p>
                </div>
                
                <div className="w-10 h-10 rounded-lg bg-[#02050c] border border-gold-400/30 flex items-center justify-center shrink-0">
                  <Camera className="w-5 h-5 text-gold-400" />
                </div>
              </div>

              {/* Key Divisional Metric Highlighted */}
              <div className="p-3 bg-black/40 border border-white/5 rounded-lg space-y-1">
                <span className="text-[9px] font-mono text-gray-400 tracking-wider uppercase block">
                  {activeDiv.metricLabel}
                </span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-base font-bold text-white tracking-tight">
                    {activeDiv.metricValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Middle Live Synced Interface Transcript */}
            <div className="flex-grow p-6 rounded-xl bg-[#02050c]/80 border border-white/5 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                  <span className="text-[10px] font-mono tracking-wider font-bold text-gray-300 uppercase flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-gold-400" />
                    Synchronized Drone Audio Transcript
                  </span>
                  <span className="text-[8px] font-mono text-gray-500">
                    CLICK CUE TO JUMP
                  </span>
                </div>

                <div className="space-y-2.5 max-h-[170px] overflow-y-auto pr-1 no-scrollbar">
                  {activeDiv.cues.map((cue, idx) => {
                    const isCueActive = currentTime >= cue.start && currentTime < cue.end;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleJumpToTime(cue.start)}
                        className={`w-full text-left p-2.5 rounded-lg transition-all duration-200 cursor-pointer block group text-xs ${
                          isCueActive
                            ? "bg-gold-500/10 border border-gold-400/30 text-white font-medium shadow-sm"
                            : "bg-transparent border border-transparent text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className={`text-[9px] font-mono tracking-tight mt-0.5 ${isCueActive ? "text-gold-400 font-bold" : "text-gray-600"}`}>
                            [{cue.start.toFixed(1)}s]
                          </span>
                          <p className="flex-grow leading-relaxed font-light font-sans text-xs">
                            "{cue.text}"
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lower direct CTA action connection banner inside the dossier */}
              <div className="mt-4 pt-4 border-t border-white/5">
                <button
                  onClick={() => onAction?.(activeDiv.serviceName)}
                  type="button"
                  className="w-full py-3 rounded bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600 hover:from-gold-300 hover:to-gold-500 text-navy-950 font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-gold-500/10 cursor-pointer active:translate-y-0.5"
                >
                  <span>Connect with {activeDiv.name.split(" ")[0]} Team</span>
                  <ArrowRight className="w-3.5 h-3.5 text-navy-950" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
