import { useState } from "react";
import { LOCATIONS } from "../data";
import { OfficeLocation } from "../types";
import { MapPin, Globe, Clock, Navigation } from "lucide-react";
import InteractiveNetworkMap from "./InteractiveNetworkMap";

export default function Markets() {
  const [activeCity, setActiveCity] = useState<string>("Denver");
  const selectedLocation = LOCATIONS.find((loc) => loc.city === activeCity) || LOCATIONS[0];

  return (
    <section id="markets" className="py-24 relative overflow-hidden bg-[#040711]/15">
      
      {/* Background visual graphics */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-12 left-12 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-10 w-80 h-80 bg-electric-blue/5 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
          <div className="lg:col-span-7">
            <span className="text-[10px] font-mono tracking-[0.3em] text-gold-400 uppercase font-semibold">
              Global Presence
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-white mt-2 mb-4">
              Markets & Fiduciary Hubs
            </h2>
            <p className="text-sm text-gray-400 font-light leading-relaxed max-w-xl">
              Yonas Global Group LLC maintains a strategically distributed network of physical advisory presence, bridging major financial capitals of the United States with sovereign global economic gateways.
            </p>
          </div>
          
          <div className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.city}
                onClick={() => setActiveCity(loc.city)}
                className={`px-4 py-2 rounded text-xs font-semibold tracking-wide transition-all ${
                  activeCity === loc.city
                    ? "bg-gold-550 text-navy-950 shadow-md shadow-gold-900/10"
                    : "bg-navy-900 hover:bg-navy-800 text-gray-400 border border-white/5"
                }`}
              >
                {loc.city}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Global Grid Visual Platform */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Integrated High-fidelity Interactive Network Map */}
          <div className="lg:col-span-8 p-1 rounded-lg bg-gradient-to-br from-[#080d1d] to-[#04060d] border border-white/5 relative min-h-[460px] flex flex-col justify-between overflow-hidden shadow-2xl">
            <InteractiveNetworkMap activeCity={activeCity} onSelectCity={setActiveCity} />
          </div>

          {/* Location Registry Details card */}
          <div className="lg:col-span-4 p-6 rounded-lg bg-gradient-to-br from-[#080d1d] to-[#04060d] border border-gold-400/15 flex flex-col justify-between shadow-2xl relative">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-gold-400/5 border border-gold-500/20 text-[9px] font-mono text-gold-300 font-bold mb-6">
                <Navigation className="w-3 h-3" />
                <span>ACTIVE HUB SYNC</span>
              </div>

              <span className="text-[10px] font-mono text-gray-400 block tracking-widest uppercase">
                {selectedLocation.stateCountry}
              </span>
              <h3 className="font-display font-bold text-2xl text-white mt-1 mb-4 tracking-tight">
                {selectedLocation.city}
              </h3>

              <div className="h-[1px] bg-white/5 my-4" />

              <div className="space-y-4">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 block">PHYSICAL ADVISORY ADDRESS</span>
                  <p className="text-xs text-gray-200 mt-1 font-light leading-relaxed">
                    {selectedLocation.address}
                  </p>
                </div>

                <div>
                  <span className="text-[9px] font-mono text-gray-500 block">TIMEZONE SYNC</span>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-200">
                    <Clock className="w-3.5 h-3.5 text-electric-blue" />
                    <span className="font-mono">{selectedLocation.timezone}</span>
                  </div>
                </div>
              </div>

            </div>

            <div className="mt-8 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between text-[10px] font-mono">
                <span className="text-gray-500">FIDUCIARY LEVEL</span>
                <span className="text-gold-400">CLASS-A ENTERPRISE</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-2 font-light leading-normal">
                Scheduling consultations in this sector routing grid enables connection logs to state registrars.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
