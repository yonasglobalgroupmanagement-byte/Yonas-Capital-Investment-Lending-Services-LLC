import { useEffect, useRef } from "react";

interface ServiceBackgroundCanvasProps {
  activeCategory: string;
}

export default function ServiceBackgroundCanvas({ activeCategory }: ServiceBackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    mouse: { x: -1000, y: -1000, targetX: -1000, targetY: -1000, isOver: false },
    activeCategory: "all",
    particles: [] as Particle[],
    ripples: [] as Ripple[],
    networkGrid: [] as { x: number; y: number }[],
    width: 0,
    height: 0,
  });

  // Simple particle type
  interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    baseX: number;
    baseY: number;
    size: number;
    color: string;
    alpha: number;
    speed: number;
    angle: number;
    spin: number;
    orbitRadius: number;
    text?: string;
  }

  interface Ripple {
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
    alpha: number;
    speed: number;
  }

  // Update current active category in state ref to avoid resetting the loop
  useEffect(() => {
    stateRef.current.activeCategory = activeCategory;
    
    // Add extra effects or re-init partially on mode shift
    const state = stateRef.current;
    if (activeCategory === "branding") {
      // Trigger a starting ripple under current mouse or center
      const rx = state.mouse.isOver ? state.mouse.x : state.width / 2;
      const ry = state.mouse.isOver ? state.mouse.y : state.height / 2;
      state.ripples.push({
        x: rx,
        y: ry,
        radius: 10,
        maxRadius: Math.min(state.width, state.height) * 0.4,
        alpha: 0.8,
        speed: 3,
      });
    }
  }, [activeCategory]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    // Handle Resize using ResizeObserver
    const handleResize = (entries: ResizeObserverEntry[]) => {
      for (const entry of entries) {
        let width = Math.floor(entry.contentRect.width);
        let height = Math.floor(entry.contentRect.height);
        
        // Ensure minimum sizing for visibility
        if (width === 0) width = container.clientWidth || window.innerWidth;
        if (height === 0) height = container.clientHeight || 500;

        canvas.width = width;
        canvas.height = height;
        stateRef.current.width = width;
        stateRef.current.height = height;

        // Re-generate or adjust particle distributions for new dimensions
        const state = stateRef.current;
        initParticles(state, width, height);
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      // Debounced frame-handling to prevent heavy overhead
      window.requestAnimationFrame(() => handleResize(entries));
    });

    resizeObserver.observe(container);

    // Initial setup with client dimensions
    const initialWidth = container.clientWidth || window.innerWidth;
    const initialHeight = container.clientHeight || 500;
    canvas.width = initialWidth;
    canvas.height = initialHeight;
    stateRef.current.width = initialWidth;
    stateRef.current.height = initialHeight;
    initParticles(stateRef.current, initialWidth, initialHeight);

    // Dynamic state initialization
    function initParticles(state: typeof stateRef.current, w: number, h: number) {
      const particles: Particle[] = [];
      const particleCount = Math.floor((w * h) / 18000); // Responsive density

      // Generate nodes for Management grid
      const grid: { x: number; y: number }[] = [];
      const cols = 15;
      const rows = 10;
      for (let c = 0; c <= cols; c++) {
        for (let r = 0; r <= rows; r++) {
          grid.push({
            x: (w / cols) * c,
            y: (h / rows) * r,
          });
        }
      }
      state.networkGrid = grid;

      // Analytics texts
      const analyticsWords = ["COGS", "P&L", "MARGIN", "ROI", "AI-MODEL", "VELOCITY", "FORECAST", "EAT", "DSCR", "Bridges", "ALPHA"];

      for (let i = 0; i < Math.max(particleCount, 40); i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          baseX: x,
          baseY: y,
          size: Math.random() * 2 + 1,
          color: Math.random() > 0.4 ? "rgba(191,156,78,0.7)" : "rgba(0,240,255,0.7)", // Gold vs Cyan base
          alpha: Math.random() * 0.5 + 0.3,
          speed: Math.random() * 1 + 0.4,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.02,
          orbitRadius: Math.random() * 180 + 30,
          text: analyticsWords[Math.floor(Math.random() * analyticsWords.length)],
        });
      }
      state.particles = particles;
    }

    // Animation Tick Frame
    let animationFrameId: number;
    const tick = () => {
      const state = stateRef.current;
      const w = state.width;
      const h = state.height;

      // Clear with very slight trailing fade effect for nice smooth movement
      ctx.clearRect(0, 0, w, h);

      // Smooth mouse coordinates interpolation
      state.mouse.x += (state.mouse.targetX - state.mouse.x) * 0.12;
      state.mouse.y += (state.mouse.targetY - state.mouse.y) * 0.12;

      const currentMode = state.activeCategory;

      // Draw active ripples
      state.ripples.forEach((rip, idx) => {
        rip.radius += rip.speed;
        rip.alpha -= 0.012;
        if (rip.alpha <= 0 || rip.radius >= rip.maxRadius) {
          state.ripples.splice(idx, 1);
          return;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(191, 156, 78, ${rip.alpha * 0.15})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      // RENDER SPECIFIC BACKGROUND MOTIFS BASED ON CURRENT SUB-SERVICES
      if (currentMode === "management") {
        // DRAW SUBTLE BACKGROUND GRID
        ctx.strokeStyle = "rgba(255, 255, 255, 0.015)";
        ctx.lineWidth = 1;
        const gridSpacingX = w / 15;
        for (let x = 0; x < w; x += gridSpacingX) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        const gridSpacingY = h / 10;
        for (let y = 0; y < h; y += gridSpacingY) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
      }

      // Render & Simulate Particles
      state.particles.forEach((p, index) => {
        
        switch (currentMode) {
          case "management": // Structured Grid aligned organization system
            // Find closest neat grid intersection
            const colIndex = Math.floor(p.baseX / (w / 15));
            const rowIndex = Math.floor(p.baseY / (h / 10));
            const targetX = (w / 15) * colIndex + (index % 3 - 1) * 8;
            const targetY = (h / 10) * rowIndex + (index % 3 - 1) * 8;

            p.x += (targetX - p.x) * 0.05;
            p.y += (targetY - p.y) * 0.05;
            p.color = "rgba(191, 156, 78, 0.75)"; // Pristine gold theme
            p.size = 1.5;
            
            // Draw Right-angled connections to nearby grid neighbors
            state.particles.forEach((p2, idx2) => {
              if (idx2 > index) {
                const dx = Math.abs(p.x - p2.x);
                const dy = Math.abs(p.y - p2.y);
                // Connect if aligned on grid lanes
                if ((dx < 40 && dy < h / 5) || (dy < 40 && dx < w / 5)) {
                  const dist = Math.sqrt(dx * dx + dy * dy);
                  if (dist < 180) {
                    ctx.beginPath();
                    // Structured orthogonal pathways (Compliance flow)
                    ctx.moveTo(p.x, p.y);
                    if (dx > dy) {
                      ctx.lineTo(p2.x, p.y);
                    } else {
                      ctx.lineTo(p.x, p2.y);
                    }
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(191, 156, 78, ${(1 - dist/180) * 0.06})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                  }
                }
              }
            });

            // Connect nearest node to cursor if active
            if (state.mouse.isOver) {
              const dx = state.mouse.x - p.x;
              const dy = state.mouse.y - p.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 150) {
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(state.mouse.x, state.mouse.y);
                ctx.strokeStyle = `rgba(191, 156, 78, ${(1 - dist/150) * 0.15})`;
                ctx.lineWidth = 1;
                ctx.stroke();
              }
            }
            break;

          case "lending":
          case "enterprise": // Upward Capital flow pipelines
            // Particles bubble upwards representing capital volume velocity
            p.y -= p.speed * 1.5;
            p.angle += p.spin;
            p.x += Math.sin(p.angle) * 0.6;

            // Loop back to bottom
            if (p.y < -20) {
              p.y = h + 20;
              p.x = Math.random() * w;
            }

            // Interactive Attraction (Springing to mouse column as dynamic finance streams)
            if (state.mouse.isOver) {
              const dx = state.mouse.x - p.x;
              if (Math.abs(dx) < 180) {
                // Flow inwards towards cursor, accelerating upward
                p.x += dx * 0.08;
                p.y -= 0.6; // Speed boost
              }
            }

            p.color = "rgba(0, 240, 255, 0.8)"; // Cyan investment blueprint theme
            p.size = Math.max(0.8, p.size);

            // Draw finance column indicators under the mouse
            if (state.mouse.isOver && index % 12 === 0) {
              ctx.beginPath();
              ctx.moveTo(p.x, h);
              ctx.lineTo(p.x, p.y);
              ctx.strokeStyle = `rgba(0, 240, 255, 0.03)`;
              ctx.lineWidth = p.size * 2;
              ctx.stroke();
            }
            break;

          case "branding": // Golden Prestige circular orbits around mouse
            p.angle += p.spin * 0.8;
            
            const targetXCenter = state.mouse.isOver ? state.mouse.x : w / 2;
            const targetYCenter = state.mouse.isOver ? state.mouse.y : h / 2;

            // Orbital coordinates math
            const orbitX = targetXCenter + Math.cos(p.angle) * p.orbitRadius;
            const orbitY = targetYCenter + Math.sin(p.angle) * p.orbitRadius * 0.5; // Elliptical elegance

            p.x += (orbitX - p.x) * 0.08;
            p.y += (orbitY - p.y) * 0.08;

            p.color = "#bf9c4e"; // Rich gold brand coloring
            p.size = 2.2;

            // Draw concentric subtle orbit tracks
            if (index % 15 === 0) {
              ctx.beginPath();
              ctx.ellipse(targetXCenter, targetYCenter, p.orbitRadius, p.orbitRadius * 0.5, 0, 0, Math.PI * 2);
              ctx.strokeStyle = `rgba(191, 156, 78, 0.018)`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
            break;

          case "analytics": // Firing Synapse lines and drifting diagnostic indicators
            p.x += p.vx * 0.7;
            p.y += p.vy * 0.7;

            // Bounce checks
            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;

            p.color = "rgba(0, 240, 255, 0.85)";
            p.size = 1.8;

            // Connect neighboring synapse nodes
            state.particles.forEach((p2, idx2) => {
              if (idx2 > index) {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 110) {
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  ctx.lineTo(p2.x, p2.y);
                  ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist/110) * 0.08})`;
                  ctx.lineWidth = 0.6;
                  ctx.stroke();

                  // Synapse signals sending down pathways randomly
                  if (state.mouse.isOver && index % 14 === 0 && Math.random() > 0.98) {
                    ctx.beginPath();
                    ctx.arc(p.x + (p2.x - p.x) * Math.sin(Date.now() / 300), p.y + (p2.y - p.y) * Math.sin(Date.now() / 300), 2, 0, Math.PI * 2);
                    ctx.fillStyle = "#ffffff";
                    ctx.fill();
                  }
                }
              }
            });

            // Float diagnostic keywords instead of standard nodes for index subsets
            if (index % 10 === 0 && p.text) {
              ctx.font = "8px 'Fira Code', 'JetBrains Mono', monospace";
              ctx.fillStyle = `rgba(0, 240, 255, ${p.alpha * 0.25})`;
              ctx.fillText(p.text, p.x + 8, p.y + 3);
            }
            break;

          default: // Classic elegant standard stellar particles (Golden with small connectors)
            p.x += p.vx * 0.5;
            p.y += p.vy * 0.5;

            if (p.x < 0 || p.x > w) p.vx *= -1;
            if (p.y < 0 || p.y > h) p.vy *= -1;

            p.color = index % 2 === 0 ? "rgba(191,156,78,0.5)" : "rgba(0,240,255,0.4)";
            p.size = Math.random() > 0.8 ? 2.5 : 1.2;

            // Soft generic mouse steering field
            if (state.mouse.isOver) {
              const dx = p.x - state.mouse.x;
              const dy = p.y - state.mouse.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              if (dist < 120) {
                const force = (120 - dist) / 120;
                p.x += (dx / dist) * force * 1.5;
                p.y += (dy / dist) * force * 1.5;
              }
            }

            // General simple constellation traces
            state.particles.forEach((p2, idx2) => {
              if (idx2 > index && idx2 % 3 === 0) {
                const dx = p.x - p2.x;
                const dy = p.y - p2.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 90) {
                  ctx.beginPath();
                  ctx.moveTo(p.x, p.y);
                  ctx.lineTo(p2.x, p2.y);
                  ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist/90) * 0.025})`;
                  ctx.lineWidth = 0.5;
                  ctx.stroke();
                }
              }
            });
            break;
        }

        // DRAW COG / DECORATIVE VECTOR NODES
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // RENDER INTUITIVE GLOW POINTER ELEMENT IN COMPLIANCE WITH CATEGORY MOTIF
      if (state.mouse.isOver) {
        ctx.beginPath();
        ctx.arc(state.mouse.x, state.mouse.y, currentMode === "branding" ? 18 : 6, 0, Math.PI * 2);
        ctx.fillStyle = currentMode === "management" || currentMode === "branding"
          ? "rgba(191, 156, 78, 0.15)"
          : "rgba(0, 240, 255, 0.12)";
        ctx.fill();
        ctx.closePath();
      }

      animationFrameId = window.requestAnimationFrame(tick);
    };

    animationFrameId = window.requestAnimationFrame(tick);

    // Mouse interactive handlers attached on target component
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const state = stateRef.current;
      state.mouse.targetX = e.clientX - rect.left;
      state.mouse.targetY = e.clientY - rect.top;
      state.mouse.isOver = true;
    };

    const handleMouseEnter = () => {
      stateRef.current.mouse.isOver = true;
    };

    const handleMouseLeave = () => {
      const state = stateRef.current;
      state.mouse.isOver = false;
      state.mouse.targetX = -1000;
      state.mouse.targetY = -1000;
    };

    const handleMouseClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      const state = stateRef.current;

      // Add a dynamic click event ripple
      state.ripples.push({
        x: clickX,
        y: clickY,
        radius: 5,
        maxRadius: 180,
        alpha: 0.8,
        speed: 2.8,
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);
    container.addEventListener("click", handleMouseClick);

    return () => {
      resizeObserver.disconnect();
      window.cancelAnimationFrame(animationFrameId);
      if (container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseenter", handleMouseEnter);
        container.removeEventListener("mouseleave", handleMouseLeave);
        container.removeEventListener("click", handleMouseClick);
      }
    };
  }, []);

  return (
    <div ref={containerRef} id="interactive-background-canvas" className="absolute inset-0 w-full h-full pointer-events-auto">
      <canvas ref={canvasRef} className="block w-full h-full pointer-events-none opacity-40 mix-blend-screen" />
    </div>
  );
}
