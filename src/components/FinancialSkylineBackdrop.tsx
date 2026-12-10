import { useRef, useEffect } from "react";

export interface FinancialSkylineBackdropProps {
  videoUrl?: string;
  isPaused?: boolean;
}

export default function FinancialSkylineBackdrop({
  videoUrl = "/videos/drone_newyork.mp4",
  isPaused = false
}: FinancialSkylineBackdropProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isPaused) {
      videoRef.current.pause();
    } else {
      videoRef.current.play().catch(() => {
        // Autoplay may be restricted until user interaction
      });
    }
  }, [isPaused]);

  return (
    <div 
      className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden bg-[#02040b]"
      aria-hidden="true"
    >
      {/* Real 4K NYC Manhattan Drone Footage */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover transition-opacity duration-1000 scale-105"
          style={{
            opacity: 0.52,
            filter: "brightness(0.9) contrast(1.18) saturate(1.05)"
          }}
        />
      </div>

      {/* Clean cinematic vignettes for crisp text contrast */}
      <div className="absolute inset-0 bg-radial-vignette opacity-50 pointer-events-none mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#040711]/50 via-transparent to-[#040711]/30 pointer-events-none" />
    </div>
  );
}
