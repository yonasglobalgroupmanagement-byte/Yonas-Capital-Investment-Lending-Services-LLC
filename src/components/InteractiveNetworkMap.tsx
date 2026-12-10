import { useEffect, useRef, useState } from "react";
import { LOCATIONS } from "../data";
import { OfficeLocation } from "../types";
import { MapPin, ArrowLeftRight, Compass, ShieldAlert, MonitorCheck, HelpCircle } from "lucide-react";

interface InteractiveNetworkMapProps {
  activeCity: string;
  onSelectCity: (city: string) => void;
}

interface DataPacket {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  speed: number;
  size: number;
  color: string;
}

export default function InteractiveNetworkMap({ activeCity, onSelectCity }: InteractiveNetworkMapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"all" | "bridge" | "fiduciary">("all");
  const [showHelper, setShowHelper] = useState<boolean>(true);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const activeLoc = LOCATIONS.find((l) => l.city === activeCity) || LOCATIONS[0];

  // Store canvas coordinates and dynamic structures inside reference refs to keep draw loop running smoothly 
  const stateRef = useRef({
    width: 0,
    height: 0,
    mouse: { x: -1000, y: -1000, isOver: false },
    packets: [] as DataPacket[],
    ripples: [] as { x: number; y: number; r: number; maxR: number; alpha: number }[],
    ticks: 0,
  });

  // Calculate approximate orthodromic distance (great-circle distance) between two layout coordinates
  const calculateRelativeDistance = (loc1: OfficeLocation, loc2: OfficeLocation) => {
    const dx = loc1.coords.x - loc2.coords.x;
    const dy = loc1.coords.y - loc2.coords.y;
    // Map percentages roughly scaled to approximate real-world miles
    // Transatlantic flight from DC to Addis Ababa is ~7,200 miles
    const percentageDistance = Math.sqrt(dx * dx + dy * dy);
    return Math.round(percentageDistance * 175); // Scaled for aesthetic feel
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Responsive Canvas Resize Observer
    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        let width = Math.floor(entry.contentRect.width);
        let height = Math.floor(entry.contentRect.height);
        
        if (width === 0) width = container.clientWidth || 800;
        if (height === 0) height = container.clientHeight || 400;

        canvas.width = width;
        canvas.height = height;
        stateRef.current.width = width;
        stateRef.current.height = height;
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      window.requestAnimationFrame(() => handleResize(entries));
    });
    resizeObserver.observe(container);

    // Initial setup sizing
    const initialWidth = container.clientWidth || 800;
    const initialHeight = container.clientHeight || 400;
    canvas.width = initialWidth;
    canvas.height = initialHeight;
    stateRef.current.width = initialWidth;
    stateRef.current.height = initialHeight;

    // Seed visual packets representing flowing finance / advisory coordination channels
    const packets: DataPacket[] = [];
    const addis = LOCATIONS.find((l) => l.city === "Addis Ababa");
    
    if (addis) {
      LOCATIONS.forEach((loc) => {
        if (loc.city !== "Addis Ababa") {
          // Inbound packets
          packets.push({
            fromX: loc.coords.x,
            fromY: loc.coords.y,
            toX: addis.coords.x,
            toY: addis.coords.y,
            progress: Math.random(),
            speed: 0.003 + Math.random() * 0.005,
            size: 2 + Math.random() * 2,
            color: "rgba(0, 240, 255, 0.95)", // Cyan data syncing
          });

          // Outbound packets
          packets.push({
            fromX: addis.coords.x,
            fromY: addis.coords.y,
            toX: loc.coords.x,
            toY: loc.coords.y,
            progress: Math.random(),
            speed: 0.002 + Math.random() * 0.004,
            size: 2.5 + Math.random() * 1.5,
            color: "rgba(191, 156, 78, 0.95)", // Gold advisory logic
          });
        }
      });
    }

    // Seed some general state interlink connectivity packets within US Hubs
    const usHubs = LOCATIONS.filter((l) => l.city !== "Addis Ababa");
    for (let t = 0; t < 6; t++) {
      const fromHub = usHubs[t % usHubs.length];
      const toHub = usHubs[(t + 1) % usHubs.length];
      packets.push({
        fromX: fromHub.coords.x,
        fromY: fromHub.coords.y,
        toX: toHub.coords.x,
        toY: toHub.coords.y,
        progress: Math.random(),
        speed: 0.005 + Math.random() * 0.005,
        size: 1.5 + Math.random() * 1.5,
        color: "rgba(255, 255, 255, 0.8)",
      });
    }

    stateRef.current.packets = packets;

    // Main Draw Tick Loop
    let animId: number;
    const draw = () => {
      const state = stateRef.current;
      const w = state.width;
      const h = state.height;
      state.ticks++;

      ctx.clearRect(0, 0, w, h);

      // --- 1. RENDER WORLD CONTINENT CONSTELLATION MESH (High-Tech holographic look) ---
      // Instead of an empty background, let's render a gorgeous dotted world grid
      // with slight brightness gradients around our active hubs.
      ctx.fillStyle = "rgba(43, 62, 102, 0.06)";
      
      const gridSpacingX = w / 35;
      const gridSpacingY = h / 20;

      for (let x = 0; x < w; x += gridSpacingX) {
        for (let y = 0; y < h; y += gridSpacingY) {
          // Design mathematical aesthetic waves representing world geographic clusters
          const clusterFormula = 
            Math.sin(x * 0.005) * Math.cos(y * 0.008) + 
            Math.sin(x * 0.015 + y * 0.01) * 0.3;

          if (clusterFormula > -0.2) {
            // Find proximity to mouse to add hover dynamic reactivity
            const mouseDx = state.mouse.x - x;
            const mouseDy = state.mouse.y - y;
            const mouseDist = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
            
            let alpha = 0.06;
            let radius = 1;

            if (mouseDist < 120) {
              const hoverBonus = (120 - mouseDist) / 120;
              alpha += hoverBonus * 0.15;
              radius += hoverBonus * 1.5;
            }

            ctx.fillStyle = `rgba(191, 156, 78, ${alpha})`;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // --- 2. DRAW LONGITUDE & LATITUDE GRID LINES ---
      ctx.strokeStyle = "rgba(255, 255, 255, 0.012)";
      ctx.lineWidth = 0.8;
      
      // Parallel latitudes
      for (let i = 1; i < 6; i++) {
        const latitudeY = (h / 6) * i;
        ctx.beginPath();
        ctx.moveTo(w * 0.05, latitudeY);
        ctx.lineTo(w * 0.95, latitudeY);
        ctx.stroke();
      }

      // Meridians curves
      for (let i = 1; i < 9; i++) {
        const meridianX = (w / 9) * i;
        ctx.beginPath();
        // Structural curved arc representing spherical distortion
        ctx.moveTo(meridianX, h * 0.05);
        ctx.quadraticCurveTo(w / 2 + (meridianX - w / 2) * 0.8, h / 2, meridianX, h * 0.95);
        ctx.stroke();
      }

      // --- 3. DRAW ADVISORY TRANS-ATLANTIC CURVED PIPES ---
      LOCATIONS.forEach((loc) => {
        // Coordinates mappings
        const xCoord = (loc.coords.x / 100) * w;
        const yCoord = (loc.coords.y / 100) * h;

        // Draw connections to selected hub based on viewMode
        const isSelected = loc.city === activeCity;
        const addisNode = LOCATIONS.find((l) => l.city === "Addis Ababa");
        
        if (addisNode) {
          const addisX = (addisNode.coords.x / 100) * w;
          const addisY = (addisNode.coords.y / 100) * h;

          // Decide if connection is active under current filter mode
          let shouldShowPipe = false;
          if (viewMode === "all") {
            shouldShowPipe = true;
          } else if (viewMode === "bridge") {
            shouldShowPipe = loc.city === "Addis Ababa" || isSelected || activeCity === "Addis Ababa";
          } else if (viewMode === "fiduciary") {
            shouldShowPipe = loc.city !== "Addis Ababa" && activeCity !== "Addis Ababa";
          }

          if (shouldShowPipe && loc.city !== "Addis Ababa") {
            ctx.beginPath();
            ctx.moveTo(xCoord, yCoord);
            
            // Design high bezier curve peak to simulate sub-orbital satellite connectivity
            const controlX = (xCoord + addisX) / 2;
            const controlY = Math.min(yCoord, addisY) - Math.abs(xCoord - addisX) * 0.18 - 30;
            
            ctx.quadraticCurveTo(controlX, controlY, addisX, addisY);

            // Style line: Highlighting connections connecting to currently active or hovered node
            const pipeIsRelevant = isSelected || loc.city === hoveredCity || (activeCity === "Addis Ababa" && (loc.city === activeCity || loc.city === hoveredCity));
            
            if (pipeIsRelevant) {
              ctx.strokeStyle = "rgba(191, 156, 78, 0.45)";
              ctx.lineWidth = 1.8;
              ctx.setLineDash([]);
            } else {
              ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
              ctx.lineWidth = 1.0;
              ctx.setLineDash([3, 3]);
            }
            ctx.stroke();
            ctx.setLineDash([]); // Reset dash state
          }
        }
      });

      // --- 4. RENDER & SIMULATE SHIFTING DATA SYSTEM PACKETS ---
      state.packets.forEach((p) => {
        // Translate state percentage locations to client pixels
        const startX = (p.fromX / 100) * w;
        const startY = (p.fromY / 100) * h;
        const targetX = (p.toX / 100) * w;
        const targetY = (p.toY / 100) * h;

        // Bezier calculus mapping for fluid coordinates
        const controlX = (startX + targetX) / 2;
        const controlY = Math.min(startY, targetY) - Math.abs(startX - targetX) * 0.18 - 30;

        // Quadratic Bezier Formula: B(t) = (1-t)^2 * P0 + 2*(1-t)*t * P1 + t^2 * P2
        const t = p.progress;
        const mt = 1 - t;
        const curX = mt * mt * startX + 2 * mt * t * controlX + t * t * targetX;
        const curY = mt * mt * startY + 2 * mt * t * controlY + t * t * targetY;

        // Update progress speed based on proximity to active city
        let speedMultiplier = 1;
        const isActiveStream = 
          (activeCity === "Addis Ababa" && (p.fromX > 50 || p.toX > 50)) ||
          (p.fromX === activeLoc.coords.x && p.fromY === activeLoc.coords.y) ||
          (p.toX === activeLoc.coords.x && p.toY === activeLoc.coords.y);
          
        if (isActiveStream) {
          speedMultiplier = 1.6; // Accelerating capital flow
        }

        p.progress += p.speed * speedMultiplier;
        if (p.progress >= 1) {
          p.progress = 0;
          // Add miniature landing ripple
          if (Math.random() > 0.6) {
            state.ripples.push({
              x: targetX,
              y: targetY,
              r: 2,
              maxR: 35,
              alpha: 0.6,
            });
          }
        }

        // Render glow trail
        const gradient = ctx.createRadialGradient(curX, curY, 0, curX, curY, p.size * 3.5);
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(0.3, p.color);
        gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(curX, curY, p.size * 3, 0, Math.PI * 2);
        ctx.fill();

        // Lead signal point core
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(curX, curY, p.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // --- 5. ANIMATE ACTIVE COMPLICANCE CLIENT RIPPLES ---
      state.ripples.forEach((rip, idx) => {
        rip.r += 0.8;
        rip.alpha -= 0.015;

        if (rip.alpha <= 0) {
          state.ripples.splice(idx, 1);
          return;
        }

        ctx.strokeStyle = `rgba(191, 156, 78, ${rip.alpha * 0.5})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Periodic ambient radar emission concentric curves from active hub
      if (state.ticks % 110 === 0) {
        const activeX = (activeLoc.coords.x / 100) * w;
        const activeY = (activeLoc.coords.y / 100) * h;
        state.ripples.push({
          x: activeX,
          y: activeY,
          r: 3,
          maxR: 110,
          alpha: 0.9,
        });
      }

      // --- 6. FLOATING CURSOR TOOLTIP ON CANVAS ---
      if (hoveredCity) {
        const hoverTarget = LOCATIONS.find((l) => l.city === hoveredCity);
        if (hoverTarget) {
          const hoverX = (hoverTarget.coords.x / 100) * w;
          const hoverY = (hoverTarget.coords.y / 100) * h;

          ctx.save();
          // Draw a sleek HUD cursor card pointing to current target 
          ctx.strokeStyle = "rgba(191, 156, 78, 0.7)";
          ctx.lineWidth = 1;
          
          // Draw target indicator reticle
          ctx.beginPath();
          ctx.arc(hoverX, hoverY, 12, 0, Math.PI * 2);
          ctx.stroke();

          // crosshair ticks
          ctx.beginPath();
          ctx.moveTo(hoverX - 16, hoverY); ctx.lineTo(hoverX - 8, hoverY);
          ctx.moveTo(hoverX + 8, hoverY); ctx.lineTo(hoverX + 16, hoverY);
          ctx.moveTo(hoverX, hoverY - 16); ctx.lineTo(hoverX, hoverY - 8);
          ctx.moveTo(hoverX, hoverY + 8); ctx.lineTo(hoverX, hoverY + 16);
          ctx.stroke();

          ctx.restore();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    draw();

    // Mouse tracker inside canvas boundaries 
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const state = stateRef.current;
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      state.mouse.x = mx;
      state.mouse.y = my;
      state.mouse.isOver = true;
      setMousePosition({ x: Math.round(mx), y: Math.round(my) });
    };

    const handleMouseLeave = () => {
      const state = stateRef.current;
      state.mouse.isOver = false;
      state.mouse.x = -1000;
      state.mouse.y = -1000;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(animId);
      if (canvas) {
        canvas.removeEventListener("mousemove", handleMouseMove);
        canvas.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [activeCity, viewMode, hoveredCity]);

  // Handle direct click on map coordinates triggers
  const triggerHubClick = (cityName: string) => {
    onSelectCity(cityName);
    // Add rapid expanding waves on click coordinates
    const state = stateRef.current;
    const targetLoc = LOCATIONS.find((l) => l.city === cityName);
    if (targetLoc) {
      const px = (targetLoc.coords.x / 100) * state.width;
      const py = (targetLoc.coords.y / 100) * state.height;
      state.ripples.push({
        x: px,
        y: py,
        r: 3,
        maxR: 160,
        alpha: 1.0,
      });
    }
  };

  return (
    <div className="flex flex-col h-full justify-between">
      {/* Topology controller toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 mb-2 bg-navy-950/40 border border-white/5 rounded-t-lg backdrop-blur-md relative z-20">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-gold-400 animate-spin" style={{ animationDuration: "12s" }} />
          <span className="text-[10px] font-mono tracking-wider font-semibold text-gray-300">
            NETWORK TOPOLOGY CONTROLLER
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-navy-950/80 p-0.5 rounded border border-white/5">
          <button
            onClick={() => setViewMode("all")}
            className={`px-2.5 py-1 rounded text-[9px] font-mono tracking-wider font-bold transition-all ${
              viewMode === "all" ? "bg-gold-550 text-navy-950 shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            ALL PIPES
          </button>
          <button
            onClick={() => setViewMode("bridge")}
            className={`px-2.5 py-1 rounded text-[9px] font-mono tracking-wider font-bold transition-all ${
              viewMode === "bridge" ? "bg-gold-550 text-navy-950 shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            AFRICA BRIDGE LINK
          </button>
          <button
            onClick={() => setViewMode("fiduciary")}
            className={`px-2.5 py-1 rounded text-[9px] font-mono tracking-wider font-bold transition-all ${
              viewMode === "fiduciary" ? "bg-gold-550 text-navy-950 shadow" : "text-gray-400 hover:text-white"
            }`}
          >
            US INTRA-STREAMS
          </button>
        </div>
      </div>

      {/* Main Map Box relative element */}
      <div 
        ref={containerRef} 
        id="interactive-canvas-container" 
        className="relative flex-1 min-h-[380px] rounded-b-lg border-x border-b border-white/5 overflow-hidden bg-gradient-to-br from-[#050915] to-[#010307]"
      >
        {/* Dynamic Canvas element */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

        {/* Floating instruction tooltip banner */}
        {showHelper && (
          <div className="absolute top-4 left-4 right-4 sm:left-auto sm:right-4 z-10 p-3 bg-navy-950/95 border border-gold-400/20 rounded shadow-xl max-w-sm backdrop-blur-md flex items-start gap-2.5">
            <MonitorCheck className="w-5 h-5 text-gold-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-[10px] font-mono font-bold text-white tracking-wider">
                HOLOGRAPHIC GEOGRAPHY MAP
              </h4>
              <p className="text-[10px] text-gray-300 font-light leading-relaxed mt-1">
                Hover pins to inspect local timezone, drag mouse over nodes to warp magnetic constellations, or click hubs to redirect active advisory stream pipelines!
              </p>
            </div>
            <button 
              onClick={() => setShowHelper(false)}
              className="text-[10px] font-mono text-gray-500 hover:text-white px-1 ml-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* HTML Interactive absolute position Map Node Pins */}
        <div className="absolute inset-0 pointer-events-none">
          {LOCATIONS.map((loc) => {
            const isActive = loc.city === activeCity;
            const isHovered = loc.city === hoveredCity;
            
            // Filter pins based on View Mode
            if (viewMode === "fiduciary" && loc.city === "Addis Ababa") return null;

            return (
              <div
                key={loc.city}
                className="absolute transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2 select-none"
                style={{ left: `${loc.coords.x}%`, top: `${loc.coords.y}%` }}
              >
                <div className="relative flex flex-col items-center">
                  
                  {/* Glowing active satellite target halo */}
                  {isActive && (
                    <div className="absolute -inset-4 rounded-full bg-gold-400/10 border border-gold-400/30 animate-ping" style={{ animationDuration: "2.5s" }} />
                  )}

                  <button
                    onClick={() => triggerHubClick(loc.city)}
                    onMouseEnter={() => setHoveredCity(loc.city)}
                    onMouseLeave={() => setHoveredCity(null)}
                    aria-label={`Select ${loc.city} hub`}
                    className={`pointer-events-auto w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                      isActive
                        ? "bg-gold-550 text-navy-950 scale-125 shadow-lg shadow-gold-500/20 ring-4 ring-gold-900/40"
                        : "bg-navy-950/90 text-gold-300 hover:bg-gold-550 hover:text-navy-950 border border-gold-400/30 scale-100 hover:scale-115 hover:shadow-md hover:shadow-cyan-400/10"
                    }`}
                  >
                    <MapPin className={`w-3.5 h-3.5 ${isActive ? "animate-bounce" : ""}`} />
                  </button>

                  <div 
                    className={`mt-2 px-2 py-0.5 rounded font-mono text-[9px] tracking-wider transition-all pointer-events-auto cursor-pointer ${
                      isActive 
                        ? "bg-gold-550 text-navy-950 font-bold shadow-md" 
                        : "bg-navy-950/80 text-gray-300 hover:text-white hover:bg-navy-900 border border-white/5"
                    }`}
                    onClick={() => triggerHubClick(loc.city)}
                  >
                    {loc.city}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Real-time location summary micro-card */}
        <div className="absolute bottom-3 left-3 z-10 bg-navy-950/90 border border-white/5 p-2 rounded backdrop-blur-sm shadow-md hidden sm:block max-w-[240px]">
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-gray-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>ACTIVE SIGNAL LATENCY: SECURE</span>
          </div>
          <div className="mt-1 text-[10px] font-mono font-bold text-white flex items-center justify-between gap-4">
            <span className="truncate">{activeCity.toUpperCase()} ⇆ ADD. EAT</span>
            <span className="text-gold-400">{calculateRelativeDistance(activeLoc, LOCATIONS.find(l => l.city === "Addis Ababa") || activeLoc)} MI</span>
          </div>
        </div>

        {/* Vector coordinates dynamic log status rail */}
        <div className="absolute bottom-3 right-3 z-10 bg-navy-950/90 border border-white/5 px-2 py-1 rounded backdrop-blur-sm text-[8px] font-mono text-gray-400 flex items-center gap-2.5">
          <span>X: {mousePosition.x}px | Y: {mousePosition.y}px</span>
          <span className="text-gray-600">|</span>
          <span className="text-gold-400">{activeLoc.timezone.split(" (")[1]?.replace(")", "") || "UTC-7"}</span>
        </div>
      </div>
    </div>
  );
}
