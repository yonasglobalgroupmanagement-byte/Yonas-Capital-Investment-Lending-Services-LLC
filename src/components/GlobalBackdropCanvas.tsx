import { useEffect, useRef, useState } from "react";
import { Globe, Cpu, Radio, Shield, HelpCircle, Activity } from "lucide-react";

type SectionType = "hero" | "structure" | "services" | "why-yonas" | "analytica" | "markets" | "contact";

interface HubLocation {
  city: string;
  lat: number;
  lng: number;
  label: string;
  desc: string;
}

interface NetworkArc {
  from: string;
  to: string;
  color: string;
  speed: number;
}

interface StarParticle {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
}

interface GlobeDot {
  x: number;
  y: number;
  z: number;
  isLand: boolean;
  density: number;
  sparkleOffset: number;
}

interface CloudParticle {
  x: number;
  y: number;
  z: number;
  size: number;
  density: number;
  opacity: number;
}

// Camera coordinates mapping regional focuses to page sections
const CAMERA_SECTOR_TARGETS: Record<SectionType, { lat: number; lng: number; scale: number; hOffset: number; vOffset: number }> = {
  hero: { 
    lat: 38, 
    lng: -35, 
    scale: 0.78, 
    hOffset: 0.18, 
    vOffset: 0.05 
  }, // Focus on Atlantic (connecting NA & West Europe)
  structure: { 
    lat: 48, 
    lng: -5, 
    scale: 1.05, 
    hOffset: -0.22, 
    vOffset: -0.1 
  }, // Europe closeup view
  services: { 
    lat: 12, 
    lng: 40, 
    scale: 1.25, 
    hOffset: 0.2, 
    vOffset: 0.05 
  }, // East Africa / Addis Ababa & Middle East closeup
  "why-yonas": { 
    lat: 22, 
    lng: 85, 
    scale: 0.95, 
    hOffset: -0.15, 
    vOffset: 0.15 
  }, // Deep Space overview centering Indian continent
  analytica: { 
    lat: 36, 
    lng: 138, 
    scale: 1.15, 
    hOffset: 0.22, 
    vOffset: -0.05 
  }, // East Asia closeup view representing ledger intelligence
  markets: { 
    lat: -12, 
    lng: 135, 
    scale: 0.82, 
    hOffset: -0.18, 
    vOffset: 0.08 
  }, // Wide angle Southern Hemisphere view
  contact: { 
    lat: 34, 
    lng: -110, 
    scale: 1.1, 
    hOffset: 0.15, 
    vOffset: -0.12 
  } // America West Coast closeup view
};

export default function GlobalBackdropCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeSection, setActiveSection] = useState<SectionType>("hero");

  // Camera current coordinate state to smoothly interpolate towards the target section
  const cameraRef = useRef({
    lat: CAMERA_SECTOR_TARGETS.hero.lat,
    lng: CAMERA_SECTOR_TARGETS.hero.lng,
    scale: CAMERA_SECTOR_TARGETS.hero.scale,
    hOffset: CAMERA_SECTOR_TARGETS.hero.hOffset,
    vOffset: CAMERA_SECTOR_TARGETS.hero.vOffset,
    rotationActive: true
  });

  const stateRef = useRef({
    width: typeof window !== "undefined" && window.innerWidth ? window.innerWidth : 1920,
    height: typeof window !== "undefined" && window.innerHeight ? window.innerHeight : 1080,
    lastSection: "hero",
    stars: [] as StarParticle[],
    globeDots: [] as GlobeDot[],
    clouds: [] as CloudParticle[]
  });

  // Track scroll section entries beautifully
  useEffect(() => {
    const sections: SectionType[] = ["hero", "structure", "services", "why-yonas", "analytica", "markets", "contact"];
    
    const observerOptions = {
      root: null,
      rootMargin: "-30% 0px -30% 0px", // Snappy switches crossing benchmarks
      threshold: 0.12,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      const intersecting = entries.filter((e) => e.isIntersecting);
      if (intersecting.length === 0) return;

      let maxRatio = 0;
      let targetId: SectionType = activeSection;

      intersecting.forEach((entry) => {
        if (entry.intersectionRatio > maxRatio) {
          maxRatio = entry.intersectionRatio;
          targetId = entry.target.id as SectionType;
        }
      });

      if (sections.includes(targetId) && targetId !== stateRef.current.lastSection) {
        stateRef.current.lastSection = targetId;
        setActiveSection(targetId);
      }
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [activeSection]);

  // Handle high quality procedural planet data creation on load
  useEffect(() => {
    // 1. STARFIELD Particles (Extensive 4K Deep Space celestial map)
    const stars: StarParticle[] = [];
    for (let i = 0; i < 420; i++) {
      // Distribute mostly tiny sharp stars with rare high-luminosity colored giants
      const depthFactor = Math.random();
      const rgbRandom = Math.random();
      let size = 0.35 + Math.pow(Math.random(), 3.5) * 1.65;
      
      stars.push({
        x: Math.random(),
        y: Math.random(),
        size,
        alpha: 0.15 + Math.random() * 0.8,
        twinkleSpeed: 0.0006 + Math.random() * 0.0028
      });
    }
    stateRef.current.stars = stars;

    // 2. GEOGRAPHICAL LAND MASS SIMULATION (Recognizable continents via procedural noise checks)
    const checkIsLand = (lat: number, lng: number): boolean => {
      const inAmerica = (lat > 6 && lat < 72 && lng > -165 && lng < -50);
      const inSAmerica = (lat > -55 && lat <= 6 && lng > -85 && lng < -35);
      const inEurope = (lat > 35 && lat < 72 && lng > -15 && lng < 45);
      const inAfrica = (lat > -34 && lat <= 35 && lng > -18 && lng < 51);
      const inAsia = (lat > 5 && lat < 75 && lng > 45 && lng < 172);
      const inAustralia = (lat > -42 && lat < -10 && lng > 110 && lng < 155);
      
      if (inAmerica || inSAmerica || inEurope || inAfrica || inAsia || inAustralia) {
        // Coastal boundaries modeled using overlapping high-frequency harmonic waves
        const scale1 = Math.sin(lat * 0.16) * Math.cos(lng * 0.22) * 11;
        const scale2 = Math.cos(lng * 0.48) * Math.sin(lat * 0.55) * 5;
        const jagged = Math.sin(lng * 1.5) * Math.cos(lat * 1.5) * 1.8;
        
        // Block core geographical oceans represented globally
        if (lat > 16 && lat < 28 && lng > -98 && lng < -82) return false; // Gulf of Mexico
        if (lat > 31 && lat < 46 && lng > -4 && lng < 36) return false;   // Mediterranean Sea
        if (lat > 11 && lat < 28 && lng > 34 && lng < 44) return false;   // Red Sea
        if (lat > 52 && lat < 66 && lng > 5 && lng < 25) return false;    // Baltic Sea
        
        return (Math.sin(lat * 1.45 + scale1) * Math.cos(lng * 1.45 + scale2 + jagged) > -0.25);
      }
      return false;
    };

    // Fibonacci distribution to map dense coordinates on a unit spherical surface
    // Increased dramatically to 9500 for pristine "4K texturing" granularity
    const totalPoints = 9500;
    const dots: GlobeDot[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalPoints; i++) {
      const y = 1 - (i / (totalPoints - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;

      const lat = Math.asin(y) * (180 / Math.PI);
      const lng = Math.atan2(z, x) * (180 / Math.PI);

      const isLand = checkIsLand(lat, lng);
      
      // Determine local NASA human night light density mapping (high density on coastal hubs)
      let density = 0.22;
      if (isLand) {
        if (lat > 26 && lat < 52 && lng > -98 && lng < -70) density = 0.98; // US Eastern/Central
        else if (lat > 36 && lat < 60 && lng > -8 && lng < 28) density = 0.95;  // Core Europe
        else if (lat > 18 && lat < 45 && lng > 98 && lng < 145) density = 0.92; // East Asia/Japan
        else if (lat > 6 && lat < 28 && lng > 68 && lng < 92) density = 0.82;   // India
        else if (lat > 18 && lat < 32 && lng > 45 && lng < 60) density = 0.88;  // Gulf Middle East
        else if (lat > -38 && lat < -12 && lng > 115 && lng < 152) density = 0.65; // East Australia
        else if (lat > -35 && lat < -18 && lng > -52 && lng < -38) density = 0.58; // S-East Brazil
        else if (lat > 4 && lat < 12 && lng > 34 && lng < 42) density = 0.75;   // Ethiopia/Nile Desk
        else if (lat > 21 && lat < 31 && lng > 28 && lng < 34) density = 0.96;  // Egypt Nile Delta Corridor
        else if (lat > -35 && lat < -22 && lng > 16 && lng < 32) density = 0.50;  // South Africa (Johannesburg/Cape Town)
        else if (lat > 8 && lat < 22 && lng > -105 && lng < -85) density = 0.55; // Central America
      }

      dots.push({
        x,
        y,
        z,
        isLand,
        density,
        sparkleOffset: Math.random() * Math.PI * 2
      });
    }
    stateRef.current.globeDots = dots;

    // 3. DETAILED METEOROLOGICAL PARALLAX CLOUD MASSES
    const clouds: CloudParticle[] = [];
    const totalClouds = 420;
    for (let i = 0; i < totalClouds; i++) {
      const lat = -65 + Math.random() * 135;
      const lng = -180 + Math.random() * 360;
      
      const latRad = (lat * Math.PI) / 180;
      const lngRad = (lng * Math.PI) / 180;

      const y = Math.sin(latRad);
      const r = Math.cos(latRad);
      const x = r * Math.cos(lngRad);
      const z = r * Math.sin(lngRad);

      clouds.push({
        x,
        y,
        z,
        size: 8 + Math.pow(Math.random(), 2.2) * 26,
        density: 0.15 + Math.random() * 0.45,
        opacity: 0.10 + Math.random() * 0.35
      });
    }
    stateRef.current.clouds = clouds;
  }, []);

  // Main high speed canvas flight simulation engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let cloudT = 0;

    const safeAddColorStop = (grad: CanvasGradient, offset: number, color: string) => {
      if (!Number.isFinite(offset)) return;
      const clamped = Math.max(0, Math.min(1, offset));
      try {
        grad.addColorStop(clamped, color);
      } catch {
        // Prevent unhandled browser CanvasGradient errors
      }
    };

    const handleResize = () => {
      const w = window.innerWidth || document.documentElement.clientWidth || 1920;
      const h = window.innerHeight || document.documentElement.clientHeight || 1080;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      stateRef.current.width = w;
      stateRef.current.height = h;
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Dynamic assets coordinates
    const hubs: HubLocation[] = [
      { city: "Addis Ababa", lat: 9.03, lng: 38.74, label: "ADD", desc: "Sovereign African Desk" },
      { city: "Dubai", lat: 25.20, lng: 55.27, label: "DXB", desc: "Middle East Corporate Desk" },
      { city: "Tokyo", lat: 35.67, lng: 139.65, label: "TYO", desc: "East Asia Liquidity Hub" },
      { city: "London", lat: 51.50, lng: -0.12, label: "LON", desc: "UK Fiduciary Hub" },
      { city: "New York", lat: 40.71, lng: -74.00, label: "NYC", desc: "Global Underwriting Exchange" },
      { city: "Atlanta", lat: 33.74, lng: -84.38, label: "ATL", desc: "Core Audit Hub" },
      { city: "Denver", lat: 39.73, lng: -104.99, label: "DEN", desc: "Credit Underwriting Hub" },
      { city: "Los Angeles", lat: 34.05, lng: -118.24, label: "LAX", desc: "Automotive Management Base" }
    ];

    const arcs: NetworkArc[] = [
      { from: "NYC", to: "LON", color: "rgba(34, 211, 238, 0.75)", speed: 0.007 },
      { from: "LON", to: "DXB", color: "rgba(34, 211, 238, 0.75)", speed: 0.011 },
      { from: "DXB", to: "ADD", color: "rgba(251, 191, 36, 0.75)", speed: 0.014 },
      { from: "ADD", to: "TYO", color: "rgba(34, 211, 238, 0.75)", speed: 0.008 },
      { from: "TYO", to: "LAX", color: "rgba(34, 211, 238, 0.75)", speed: 0.006 },
      { from: "LAX", to: "DEN", color: "rgba(251, 191, 36, 0.75)", speed: 0.013 },
      { from: "DEN", to: "ATL", color: "rgba(34, 211, 238, 0.75)", speed: 0.010 },
      { from: "ATL", to: "NYC", color: "rgba(34, 211, 238, 0.75)", speed: 0.009 }
    ];

    const pulses = arcs.map(() => Math.random());
    const sunDir = { x: 0.75, y: 0.62, z: 0.22 }; // Top-right standard twilight lighting

    const tick = () => {
      const state = stateRef.current;
      const w = state.width;
      const h = state.height;

      if (!w || !h || w <= 0 || h <= 0 || !Number.isFinite(w) || !Number.isFinite(h)) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }

      // 1. SMOOTHLY INTERPOLATE CAMERA COORDINATES
      const cam = cameraRef.current;
      const targetCam = CAMERA_SECTOR_TARGETS[activeSection] || CAMERA_SECTOR_TARGETS.hero;
      const camEase = 0.038;

      cam.lat += (targetCam.lat - cam.lat) * camEase;
      
      // Handle cleanest Y axis longitude wrap rotation path
      let diffLng = targetCam.lng - cam.lng;
      while (diffLng < -180) diffLng += 360;
      while (diffLng > 180) diffLng -= 360;
      cam.lng += diffLng * camEase;

      cam.scale += (targetCam.scale - cam.scale) * camEase;
      cam.hOffset += (targetCam.hOffset - cam.hOffset) * camEase;
      cam.vOffset += (targetCam.vOffset - cam.vOffset) * camEase;

      // Subtle perpetual drift rotation so scene feels cinematic even when static
      if (cam.rotationActive) {
        cam.lng += 0.033; 
        cloudT += 0.0012; // Independent slow cloud movement
      }

      // 2. DEFINE GLOBE DIMENSIONS
      // Radius matches dynamic viewport to fill the screen peak edges beautifully
      const radius = Math.max(w, h) * 0.44 * (Number.isFinite(cam.scale) ? cam.scale : 1);
      if (!Number.isFinite(radius) || radius <= 10) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }
      const cx = (w / 2) + (w * cam.hOffset);
      const cy = (h / 2) + (h * cam.vOffset);

      // Trigonometric variables conversion from spherical coordinates
      const tRad = (cam.lng * Math.PI) / 180;
      const pRad = (cam.lat * Math.PI) / 180;

      const cosT = Math.cos(tRad);
      const sinT = Math.sin(tRad);
      const cosP = Math.cos(pRad);
      const sinP = Math.sin(pRad);

      // 3. CLEAR FRAME TRANSPARENTLY TO REVEAL SKYLINE BACKDROP
      ctx.clearRect(0, 0, w, h);

      // Star particles twinkling mapping with depth cues
      state.stars.forEach(star => {
        const tw = star.alpha * (0.55 + Math.sin(Date.now() * star.twinkleSpeed) * 0.45);
        ctx.fillStyle = `rgba(255, 255, 255, ${tw})`;
        ctx.beginPath();
        ctx.arc(star.x * w, star.y * h, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // RENDER GORGEOUS COSMIC NEBULA WASH CORES (Slowly blending background gases)
      const tConst = Date.now() * 0.00004;
      
      // Nebulous blue/indigo field
      const neb1X = cx + Math.sin(tConst) * radius * 0.7;
      const neb1Y = cy + Math.cos(tConst * 0.85) * radius * 0.7;
      const neb1 = ctx.createRadialGradient(neb1X, neb1Y, 10, neb1X, neb1Y, radius * 3.5);
      neb1.addColorStop(0, "rgba(99, 102, 241, 0.065)"); // Indigo
      neb1.addColorStop(0.5, "rgba(34, 211, 238, 0.015)"); // Cyan
      neb1.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, w, h);

      // Nebulous violet/rose field
      const neb2X = cx - Math.cos(tConst * 1.1) * radius * 1.1;
      const neb2Y = cy - Math.sin(tConst * 0.72) * radius * 1.1;
      const neb2 = ctx.createRadialGradient(neb2X, neb2Y, 5, neb2X, neb2Y, radius * 2.8);
      neb2.addColorStop(0, "rgba(168, 85, 247, 0.045)"); // Magenta/violet
      neb2.addColorStop(0.65, "rgba(15, 23, 42, 0.005)");
      neb2.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, w, h);

      // 3D coordinate converter projection equations
      const projectPoint = (x: number, y: number, z: number, rVal: number) => {
        // Y-axis spin
        const x1 = x * cosT - z * sinT;
        const z1 = x * sinT + z * cosT;
        const y1 = y;

        // X-axis camera elevation tilt
        const xRot = x1;
        const yRot = y1 * cosP - z1 * sinP;
        const zRot = y1 * sinP + z1 * cosP;

        return {
          sx: cx + xRot * rVal,
          sy: cy - yRot * rVal,
          sz: zRot // Depth coordinate (positive = front side hemisphere facing user)
        };
      };

      // 4. MULTI-PASS COMPLIANT ATMOSPHERIC HORIZON SCATTERING (Pristine 4K Corona)
      // Layer A: Intense Solar eclipse corona (Extreme white backlighting)
      const coronaRad = radius * 1.045;
      const corona = ctx.createRadialGradient(cx, cy, radius * 0.96, cx, cy, coronaRad);
      corona.addColorStop(0, "rgba(255, 255, 255, 0)");
      corona.addColorStop(0.22, "rgba(255, 255, 255, 0.98)"); // Stark pure white solar crescent
      corona.addColorStop(0.55, "rgba(34, 211, 238, 0.8)");   // Brilliant high-energy cyan
      corona.addColorStop(1, "rgba(14, 64, 169, 0)");
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, coronaRad, 0, Math.PI * 2);
      ctx.fill();

      // Layer B: Deep Space Ozone Backscattering (Royal indigo scatter envelope)
      const atmRad = radius * 1.14;
      const atmGlow = ctx.createRadialGradient(cx, cy, radius * 0.97, cx, cy, atmRad);
      atmGlow.addColorStop(0, "rgba(14, 64, 169, 0)");
      atmGlow.addColorStop(0.18, "rgba(22, 98, 222, 0.90)"); // Crisp ozone blue horizon edge
      atmGlow.addColorStop(0.45, "rgba(10, 48, 140, 0.42)");
      atmGlow.addColorStop(0.85, "rgba(5, 18, 55, 0.12)");
      atmGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = atmGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, atmRad * 1.05, 0, Math.PI * 2);
      ctx.fill();

      // Atmospheric high energy razor perimeter line
      ctx.strokeStyle = "rgba(165, 205, 255, 0.72)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Deep base ocean background shade representing true sphere shade gradient under sunset
      const oceanGlow = ctx.createRadialGradient(cx - radius * 0.28, cy - radius * 0.28, radius * 0.18, cx, cy, radius);
      oceanGlow.addColorStop(0, "#020718");
      oceanGlow.addColorStop(0.72, "#010309");
      oceanGlow.addColorStop(1, "#000001");
      ctx.fillStyle = oceanGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // 5. DRAW DETAILED CONTINENTS AND HIGH FREQUENCY NIGHT CITIES (NASA 4K Earth at Night Modeled)
      state.globeDots.forEach((pt) => {
        const { sx, sy, sz } = projectPoint(pt.x, pt.ptY ?? pt.y, pt.z, radius);
        if (sz < -0.15) return; // Back hemisphere eclipse filter

        const depthFade = (sz + 0.15) / 1.15; // Smooth edge blending fade
        const sunDot = pt.x * sunDir.x + pt.y * sunDir.y + pt.z * sunDir.z;
        const inLight = sunDot > -0.06;

        if (pt.isLand) {
          if (inLight) {
            // Earth Day-Side: Soft greenish-slate land contours peaking
            ctx.fillStyle = `rgba(16, 55, 48, ${depthFade * 0.45})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 0.95, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Earth Night-Side (NASA Earth at Night): High intensity incandescent golden cities twinkling!
            const twinkle = 0.65 + Math.sin(Date.now() * 0.0032 + pt.sparkleOffset) * 0.35;
            const size = (pt.density > 0.82 ? 1.35 : 0.75) * (1.1 + Math.sin(Date.now() * 0.006 + pt.sparkleOffset) * 0.1);

            // Core intense metallic incandescent core
            ctx.fillStyle = pt.density > 0.82
              ? `rgba(255, 235, 195, ${depthFade * twinkle})` // Stark metallic cores
              : `rgba(245, 158, 11, ${depthFade * twinkle * 0.72})`; // Amber neighborhoods
            
            ctx.beginPath();
            ctx.arc(sx, sy, size, 0, Math.PI * 2);
            ctx.fill();

            // Broad scattering atmospheric bloom (warm sodium heating effect over dense clusters)
            if (pt.density > 0.85) {
              ctx.fillStyle = `rgba(239, 68, 68, ${depthFade * twinkle * 0.18})`; // Volumetric red-orange heat
              ctx.beginPath();
              ctx.arc(sx, sy, size * 2.8, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        } else {
          // Oceans: simple deep slate day-side grids representation
          if (inLight) {
            ctx.fillStyle = `rgba(10, 42, 92, ${depthFade * 0.18})`;
            ctx.beginPath();
            ctx.arc(sx, sy, 0.65, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      });

      // 6. DRAW PARALLAX drifting CLOUD BUFFER (Independent Y rotational angle)
      const cloudCos = Math.cos(cloudT);
      const cloudSin = Math.sin(cloudT);

      state.clouds.forEach(cl => {
        // Rotate cloud point independently for parallax depth
        const x1 = cl.x * cloudCos - cl.z * cloudSin;
        const z1 = cl.x * cloudSin + cl.z * cloudCos;
        const y1 = cl.y;

        const xRot = x1;
        const yRot = y1 * cosP - z1 * sinP;
        const zRot = y1 * sinP + z1 * cosP;

        if (zRot < -0.15) return;

        const sx = cx + xRot * radius * 1.025;
        const sy = cy - (yRot + cam.vOffset * 0.4) * radius * 1.025;
        const cSize = Math.max(1, Number.isFinite(cl.size) ? cl.size : 10);
        if (!Number.isFinite(sx) || !Number.isFinite(sy) || !Number.isFinite(cSize)) return;

        const depthFade = Math.max(0, Math.min(1, (zRot + 0.15) / 1.15));

        // Apply solar light multiplier so night-side clouds are silhouettes and day-side is bright white
        const sunDot = cl.x * sunDir.x + cl.y * sunDir.y + cl.z * sunDir.z;
        const rawLum = (sunDot + 0.3) / 1.3;
        const scaleLum = Math.max(0.1, Math.min(1.5, Number.isFinite(rawLum) ? rawLum : 0.5));

        const opac = Math.max(0, Math.min(1, Number.isFinite(cl.opacity) ? cl.opacity : 0.2));
        const alpha1 = Math.max(0, Math.min(1, opac * depthFade * scaleLum * 1.05));
        const alpha2 = Math.max(0, Math.min(1, opac * depthFade * scaleLum * 0.45));

        try {
          const cloudGrad = ctx.createRadialGradient(sx - cSize * 0.22, sy - cSize * 0.22, 0, sx, sy, cSize);
          safeAddColorStop(cloudGrad, 0, `rgba(250, 252, 255, ${alpha1})`);
          safeAddColorStop(cloudGrad, 0.55, `rgba(182, 195, 220, ${alpha2})`);
          safeAddColorStop(cloudGrad, 1, "rgba(255, 255, 255, 0)");

          ctx.fillStyle = cloudGrad;
          ctx.beginPath();
          ctx.arc(sx, sy, cSize, 0, Math.PI * 2);
          ctx.fill();
        } catch {
          // Fallback if gradient creation fails
        }
      });

      // 7. ARCS CONNECTIONS AND PROJECTED ACTIVE ASSET HUBS
      const projHubsMap = new Map<string, { sx: number; sy: number; sz: number; hub: HubLocation }>();
      hubs.forEach(hb => {
        const latRad = (hb.lat * Math.PI) / 180;
        const lngRad = (hb.lng * Math.PI) / 180;

        const y = Math.sin(latRad);
        const r = Math.cos(latRad);
        const x = r * Math.cos(lngRad);
        const z = r * Math.sin(lngRad);

        const proj = projectPoint(x, y, z, radius);
        projHubsMap.set(hb.label, { ...proj, hub: hb });
      });

      arcs.forEach((arc, idx) => {
        const start = projHubsMap.get(arc.from);
        const end = projHubsMap.get(arc.to);

        if (!start || !end) return;
        if (start.sz < -0.2 && end.sz < -0.2) return; // Back quadrant clipping

        const arcPoints = 35;
        const coords: { sx: number; sy: number; sz: number }[] = [];

        // Geodesic 3D spline math with dynamic flight altitude
        const lat1 = (start.hub.lat * Math.PI) / 180;
        const lng1 = (start.hub.lng * Math.PI) / 180;
        const lat2 = (end.hub.lat * Math.PI) / 180;
        const lng2 = (end.hub.lng * Math.PI) / 180;

        const x1 = Math.cos(lat1) * Math.cos(lng1);
        const y1 = Math.sin(lat1);
        const z1 = Math.cos(lat1) * Math.sin(lng1);

        const x2 = Math.cos(lat2) * Math.cos(lng2);
        const y2 = Math.sin(lat2);
        const z2 = Math.cos(lat2) * Math.sin(lng2);

        for (let j = 0; j <= arcPoints; j++) {
          const t = j / arcPoints;
          let xi = x1 * (1 - t) + x2 * t;
          let yi = y1 * (1 - t) + y2 * t;
          let zi = z1 * (1 - t) + z2 * t;

          const len = Math.hypot(xi, yi, zi);
          const xu = xi / len;
          const yu = yi / len;
          const zu = zi / len;

          const hFactor = 0.14 * Math.sin(Math.PI * t); // Flight parabolic arc flight peak
          const mappedR = radius * (1 + hFactor);

          coords.push(projectPoint(xu, yu, zu, mappedR));
        }

        // Draw network connection lines
        ctx.beginPath();
        ctx.moveTo(coords[0].sx, coords[0].sy);
        let avgZ = 0;
        for (let j = 1; j < coords.length; j++) {
          ctx.lineTo(coords[j].sx, coords[j].sy);
          avgZ += coords[j].sz;
        }
        avgZ /= coords.length;

        const opac = Math.max(0.04, (avgZ + 0.3) / 1.35);
        ctx.strokeStyle = `rgba(34, 211, 238, ${opac * 0.58})`; // Laser cyan lines
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Increment dynamic traveling pulse coordinate
        if (cam.rotationActive) {
          pulses[idx] += arc.speed;
          if (pulses[idx] > 1) pulses[idx] = 0;
        }

        const pVal = pulses[idx];
        const pIdx = Math.floor(pVal * arcPoints);
        const pPt = coords[pIdx];

        if (pPt && pPt.sz > -0.1 && Number.isFinite(pPt.sx) && Number.isFinite(pPt.sy)) {
          try {
            const glowGrad = ctx.createRadialGradient(pPt.sx, pPt.sy, 0, pPt.sx, pPt.sy, 5.5);
            safeAddColorStop(glowGrad, 0, "#ffffff");
            safeAddColorStop(glowGrad, 0.35, "rgba(56, 189, 248, 1.0)"); // Cyan spark
            safeAddColorStop(glowGrad, 1, "rgba(56, 189, 248, 0)");

            ctx.fillStyle = glowGrad;
            ctx.beginPath();
            ctx.arc(pPt.sx, pPt.sy, 5.5, 0, Math.PI * 2);
            ctx.fill();
          } catch {
            // safe fallback
          }
        }
      });

      // 8. RENDER ACTIVE SOVEREIGN TERMINAL ANCHORS OVER THE EARTH RIMS
      projHubsMap.forEach(({ sx, sy, sz, hub }) => {
        if (sz < -0.15) return;

        const depth = (sz + 0.15) / 1.15;
        const radarSec = (Date.now() / 950) % 2;

        // Double expander radar pulses
        ctx.beginPath();
        ctx.arc(sx, sy, 3 + radarSec * 6.5, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(251, 191, 36, ${Math.max(0, 1 - radarSec / 2) * depth * 0.7})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Terminal metallic dot core
        ctx.beginPath();
        ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = "#f59e0b";
        ctx.fill();
        ctx.strokeStyle = "#020409";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Terminal text label index
        ctx.font = "bold 8px monospace";
        ctx.fillStyle = `rgba(255, 255, 255, ${depth * 0.78})`;
        ctx.fillText(hub.label, sx + 6, sy + 3);
      });

      // 9. DRAW DYNAMIC PERSPECTIVAL POLAR AURORAL CURTAINS (Aurora Borealis & Australis)
      const drawAurora = (isNorth: boolean) => {
        const polarLat = isNorth ? 66 : -66;
        const auroraPoints = 48;
        const coords: { sx: number; sy: number; sz: number }[] = [];

        // Project coordinate segments around target polar latitude line
        for (let j = 0; j <= auroraPoints; j++) {
          const angle = (j / auroraPoints) * Math.PI * 2;
          const latRad = (polarLat * Math.PI) / 180;
          
          // Kinetic wave curtain distortions
          const waveHeight = 0.02 * Math.sin(angle * 5 + Date.now() * 0.0012) * Math.cos(angle * 2.2);
          const r = Math.cos(latRad) * (1.025 + waveHeight);
          const y = Math.sin(latRad) * (1.025 + waveHeight);
          const x = r * Math.cos(angle);
          const z = r * Math.sin(angle);

          coords.push(projectPoint(x, y, z, radius));
        }

        ctx.beginPath();
        ctx.moveTo(coords[0].sx, coords[0].sy);
        let visibleCount = 0;
        for (let j = 1; j < coords.length; j++) {
          ctx.lineTo(coords[j].sx, coords[j].sy);
          if (coords[j].sz > -0.05) visibleCount++;
        }
        if (visibleCount < 4) return; // Behind horizon eclipse

        // Linear flow aurora color gradient
        try {
          const auroraGrad = ctx.createLinearGradient(cx, cy - radius, cx, cy + radius);
          safeAddColorStop(auroraGrad, 0, "rgba(52, 211, 153, 0)");
          safeAddColorStop(auroraGrad, 0.35, "rgba(16, 185, 129, 0.08)"); // Emerald polar curtain
          safeAddColorStop(auroraGrad, 0.65, "rgba(45, 212, 191, 0.10)"); // Icy teal waves
          safeAddColorStop(auroraGrad, 1, "rgba(59, 130, 246, 0)");

          ctx.strokeStyle = auroraGrad;
          ctx.lineWidth = 3.2 + Math.sin(Date.now() * 0.0015) * 1.25;
          ctx.stroke();
        } catch {
          // safe fallback
        }
      };

      drawAurora(true);  // North Pole aurora
      drawAurora(false); // South Pole aurora

      // 10. DRAW ANAMORPHIC CINEMATIC LENS FLARES (Horizontal laser streak corresponding with sunrise)
      const flareX = cx + radius * 0.76;
      const flareY = cy - radius * 0.14;

      if (Number.isFinite(flareX) && Number.isFinite(flareY) && w > 0) {
        const rawRatio = flareX / w;
        const validRatio = Number.isFinite(rawRatio) ? rawRatio : 0.5;
        const fRatio = Math.max(0.05, Math.min(0.95, validRatio));

        const stop1 = Math.max(0, Math.min(1, fRatio - 0.28));
        const stop2 = Math.max(stop1, Math.min(1, fRatio - 0.07));
        const stop3 = Math.max(stop2, Math.min(1, fRatio));
        const stop4 = Math.max(stop3, Math.min(1, fRatio + 0.07));
        const stop5 = Math.max(stop4, Math.min(1, fRatio + 0.28));

        try {
          // Dual-direction linear streak
          const flareLinear = ctx.createLinearGradient(0, flareY, w, flareY);
          safeAddColorStop(flareLinear, 0, "rgba(99, 102, 241, 0)");
          safeAddColorStop(flareLinear, stop1, "rgba(139, 92, 246, 0.06)");
          safeAddColorStop(flareLinear, stop2, "rgba(34, 211, 238, 0.40)");  // Cyber blue/teal
          safeAddColorStop(flareLinear, stop3, "rgba(255, 255, 255, 0.95)");  // Pure white core hotspot
          safeAddColorStop(flareLinear, stop4, "rgba(34, 211, 238, 0.40)");
          safeAddColorStop(flareLinear, stop5, "rgba(139, 92, 246, 0.06)");
          safeAddColorStop(flareLinear, 1, "rgba(99, 102, 241, 0)");

          ctx.fillStyle = flareLinear;
          ctx.fillRect(0, flareY - 1.8, w, 3.6);
        } catch {
          // safe fallback
        }

        // Spherical ambient bloom aura under the hotspot
        const auraRadius = Math.max(2, radius * 0.5);
        if (Number.isFinite(auraRadius)) {
          try {
            const flareAura = ctx.createRadialGradient(flareX, flareY, 2, flareX, flareY, auraRadius);
            safeAddColorStop(flareAura, 0, "rgba(255, 255, 255, 0.45)");
            safeAddColorStop(flareAura, 0.2, "rgba(34, 211, 238, 0.18)");
            safeAddColorStop(flareAura, 1, "rgba(0,0,0,0)");
            ctx.fillStyle = flareAura;
            ctx.beginPath();
            ctx.arc(flareX, flareY, auraRadius, 0, Math.PI * 2);
            ctx.fill();
          } catch {
            // safe fallback
          }
        }

        // Individual refraction octagonal ghosts along sun-vector projection
        const ghosts = [
          { dist: 0.15, size: 10, color: "rgba(147, 197, 253, 0.08)" },
          { dist: -0.22, size: 26, color: "rgba(139, 92, 246, 0.04)" },
          { dist: -0.45, size: 14, color: "rgba(34, 211, 238, 0.03)" },
          { dist: 0.58, size: 48, color: "rgba(168, 85, 247, 0.02)" }
        ];
        ghosts.forEach(gh => {
          const gx = cx + (flareX - cx) * gh.dist;
          const gy = cy + (flareY - cy) * gh.dist;
          if (!Number.isFinite(gx) || !Number.isFinite(gy) || gh.size <= 0) return;
          try {
            const gGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, gh.size);
            safeAddColorStop(gGrad, 0, gh.color);
            safeAddColorStop(gGrad, 0.85, gh.color);
            safeAddColorStop(gGrad, 1, "rgba(0,0,0,0)");
            ctx.fillStyle = gGrad;
            ctx.beginPath();
            ctx.arc(gx, gy, gh.size, 0, Math.PI * 2);
            ctx.fill();
          } catch {
            // safe fallback
          }
        });
      }

      // Minimalist NASA telemetry layout overlays peak in corner
      ctx.fillStyle = "rgba(34, 211, 238, 0.14)";
      ctx.font = "8px 'JetBrains Mono', 'Fira Code', monospace";
      ctx.fillText(`NASA v20k ORBIT :: CAM_LAT_${cam.lat.toFixed(1)} :: CAM_LNG_${cam.lng.toFixed(1)} :: ALT_${(radius/10).toFixed(0)}m`, 24, h - 24);

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeSection]);

  return (
    <div ref={containerRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-transparent block">
      {/* 3D Render Earth Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block w-full h-full opacity-85 select-none pointer-events-none" />

      {/* Futuristic telemetry/analog radar visual filters */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none opacity-45 mix-blend-color-dodge" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)+50%,rgba(0,0,0,0.25)+50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,30,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none opacity-[0.015]" />
    </div>
  );
}
