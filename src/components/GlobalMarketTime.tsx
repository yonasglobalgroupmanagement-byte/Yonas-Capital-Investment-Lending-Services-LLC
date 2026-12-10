import { useState, useEffect } from "react";
import { Clock, Globe, TrendingUp } from "lucide-react";
import { motion } from "motion/react";

interface TimezoneInfo {
  city: string;
  timezone: string;
  label: string;
}

export default function GlobalMarketTime() {
  const [time, setTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timezones: TimezoneInfo[] = [
    { city: "Addis Ababa", timezone: "Africa/Addis_Ababa", label: "ADD" },
    { city: "Dubai", timezone: "Asia/Dubai", label: "DXB" },
    { city: "Tokyo", timezone: "Asia/Tokyo", label: "TYO" },
    { city: "London", timezone: "Europe/London", label: "LON" },
    { city: "New York", timezone: "America/New_York", label: "NYC" },
    { city: "Atlanta", timezone: "America/New_York", label: "ATL" },
    { city: "Denver", timezone: "America/Denver", label: "DEN" },
    { city: "Los Angeles", timezone: "America/Los_Angeles", label: "LAX" }
  ];

  const formatTime = (date: Date, timezone: string) => {
    try {
      return date.toLocaleTimeString("en-US", {
        timeZone: timezone,
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } catch (e) {
      // Fallback
      return "00:00:00";
    }
  };

  return (
    <div className="w-full bg-[#020510] border-b border-white/5 py-1.5 px-6 relative overflow-hidden shrink-0 z-50">
      {/* Absolute micro grid overlay for cyber aesthetics */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px)] bg-[size:20px_1px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-[10px] font-mono select-none relative z-10">
        
        {/* Core Institutional Ticker Title */}
        <div className="flex items-center gap-2 text-gold-400 shrink-0 select-none">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          <span className="tracking-widest font-semibold text-gray-400 uppercase flex items-center gap-1.5">
            <Globe className="w-3 h-3 text-gold-400" />
            Global Financial Market Desks
          </span>
        </div>

        {/* Scrolling Ticker for Mobile / Flex Grid for Desktops */}
        <div className="flex items-center justify-end flex-grow overflow-hidden relative">
          
          {/* Scrollable container on small viewports */}
          <div className="flex items-center gap-6 sm:gap-7 overflow-x-auto no-scrollbar scroll-smooth py-0.5 pr-2 pl-4 w-full justify-start max-md:justify-start md:justify-end">
            {timezones.map((tz) => {
              const formatted = formatTime(time, tz.timezone);
              return (
                <div 
                  key={tz.city} 
                  className="flex items-center gap-1.5 hover:text-white transition-colors duration-200 shrink-0 text-gray-500"
                >
                  <span className="font-bold text-gray-300 tracking-wider">
                    {tz.label}
                  </span>
                  
                  {/* Subtle City-Name tooltip alternative on hover */}
                  <span className="text-[9px] text-[#bf9c4e] tracking-tight bg-gold-400/5 px-1 py-0.5 rounded text-center border border-gold-400/10 hidden sm:inline">
                    {tz.city}
                  </span>

                  <span className="text-white font-medium tracking-normal text-[11px] font-mono">
                    {formatted}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Fade overlays on mobile sides */}
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#020510] to-transparent pointer-events-none md:hidden" />
          <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-[#020510] to-transparent pointer-events-none md:hidden" />
        </div>

      </div>
    </div>
  );
}
