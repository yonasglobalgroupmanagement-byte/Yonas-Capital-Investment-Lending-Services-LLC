import React, { useState, useEffect, useRef, useCallback } from "react";
import { Mic, MicOff, Search, X, Sparkles, Volume2, AlertCircle, Check } from "lucide-react";

// Web Speech Recognition API TypeScript interfaces
interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message?: string;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onstart: ((this: SpeechRecognitionInstance, ev: Event) => any) | null;
  onresult: ((this: SpeechRecognitionInstance, ev: SpeechRecognitionEvent) => any) | null;
  onerror: ((this: SpeechRecognitionInstance, ev: SpeechRecognitionErrorEvent) => any) | null;
  onend: ((this: SpeechRecognitionInstance, ev: Event) => any) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export interface VoiceSearchBridgeProps {
  onSearch: (sectorQuery: string) => void;
  currentQuery?: string;
  isSearching?: boolean;
  placeholder?: string;
  className?: string;
}

const POPULAR_SECTORS = [
  "Commercial Real Estate",
  "Automotive Dealerships",
  "10Y Treasury Spreads",
  "Private Debt & DSCR",
  "Holding & M&A Structures",
  "Industrial Logistics"
];

export default function VoiceSearchBridge({
  onSearch,
  currentQuery = "",
  isSearching = false,
  placeholder = "Search or speak a market sector (e.g. 'Commercial Real Estate', 'Automotive Logistics')...",
  className = ""
}: VoiceSearchBridgeProps) {
  const [searchTerm, setSearchTerm] = useState(currentQuery);
  const [isListening, setIsListening] = useState(false);
  const [interimText, setInterimText] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [lastSpokenSector, setLastSpokenSector] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const audioAnimationTimerRef = useRef<any>(null);
  const [audioLevels, setAudioLevels] = useState<number[]>([40, 65, 30, 80, 50]);

  // Keep internal input in sync if parent resets or changes query
  useEffect(() => {
    setSearchTerm(currentQuery);
  }, [currentQuery]);

  // Initialize SpeechRecognition API
  useEffect(() => {
    const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setIsSupported(false);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onstart = () => {
        setIsListening(true);
        setVoiceNotice("Listening... speak your target market sector now.");
        setInterimText("");

        // Simulate dynamic audio visualizer while active
        audioAnimationTimerRef.current = setInterval(() => {
          setAudioLevels([
            Math.floor(20 + Math.random() * 80),
            Math.floor(35 + Math.random() * 65),
            Math.floor(25 + Math.random() * 75),
            Math.floor(40 + Math.random() * 60),
            Math.floor(20 + Math.random() * 80)
          ]);
        }, 120);
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let interim = "";
        let final = "";

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            final += transcript;
          } else {
            interim += transcript;
          }
        }

        if (interim) {
          setInterimText(interim);
        }

        if (final) {
          const cleaned = final.trim();
          setSearchTerm(cleaned);
          setInterimText("");
          setLastSpokenSector(cleaned);
          setVoiceNotice(`Voice capture verified: "${cleaned}"`);
          onSearch(cleaned);
        }
      };

      recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
        console.warn("[VoiceSearchBridge] Speech recognition event error:", event.error);
        if (event.error === "not-allowed") {
          setVoiceNotice("Microphone access denied. Please grant microphone permissions in your browser.");
        } else if (event.error === "no-speech") {
          setVoiceNotice("No voice detected. Tap the mic and speak a sector name.");
        } else if (event.error === "network") {
          setVoiceNotice("Network connection required for speech recognition.");
        } else {
          setVoiceNotice(`Voice probe notice: ${event.error}`);
        }
        setIsListening(false);
        clearInterval(audioAnimationTimerRef.current);
      };

      recognition.onend = () => {
        setIsListening(false);
        clearInterval(audioAnimationTimerRef.current);
      };

      recognitionRef.current = recognition;
    } catch (err) {
      console.warn("[VoiceSearchBridge] Could not instantiate speech recognition:", err);
      setIsSupported(false);
    }

    return () => {
      clearInterval(audioAnimationTimerRef.current);
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // ignore cleanup abort
        }
      }
    };
  }, [onSearch]);

  const toggleListening = useCallback(() => {
    if (!isSupported) {
      setVoiceNotice("Speech Recognition is not supported by this browser. Type your query directly.");
      return;
    }

    if (isListening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setIsListening(false);
      clearInterval(audioAnimationTimerRef.current);
      setVoiceNotice(null);
    } else {
      setVoiceNotice(null);
      setInterimText("");
      try {
        recognitionRef.current?.start();
      } catch (err: any) {
        console.warn("[VoiceSearchBridge] Error starting speech recognition:", err);
        // If already started, stop and restart
        try {
          recognitionRef.current?.stop();
          setTimeout(() => {
            recognitionRef.current?.start();
          }, 150);
        } catch {
          setVoiceNotice("Could not activate microphone. Please try again.");
        }
      }
    }
  }, [isListening, isSupported]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
    onSearch(searchTerm.trim());
  };

  const handleClear = () => {
    setSearchTerm("");
    setInterimText("");
    setLastSpokenSector(null);
    setVoiceNotice(null);
    onSearch("");
  };

  const handleSelectQuickSector = (sector: string) => {
    setSearchTerm(sector);
    setLastSpokenSector(sector);
    setVoiceNotice(`Selected sector: "${sector}"`);
    onSearch(sector);
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Main Search Bar with Integrated Microphone Bridge */}
      <form onSubmit={handleSubmit} className="relative z-10">
        <div className={`relative flex items-center rounded-xl bg-black/60 border transition-all duration-300 shadow-xl ${
          isListening 
            ? "border-cyan-400 ring-2 ring-cyan-400/30 shadow-[0_0_30px_rgba(0,240,255,0.25)]" 
            : searchTerm 
              ? "border-cyan-500/50 hover:border-cyan-400/70" 
              : "border-white/10 hover:border-white/20"
        }`}>
          {/* Search Icon */}
          <div className="pl-3.5 pr-2 flex items-center pointer-events-none text-gray-400">
            <Search className={`w-4 h-4 transition-colors ${isListening ? "text-cyan-400 animate-pulse" : "text-gray-400"}`} />
          </div>

          {/* Text Input */}
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isListening ? "Listening... speak sector now (e.g. 'Commercial Real Estate')" : placeholder}
            className="flex-1 bg-transparent py-3 px-1 text-xs sm:text-sm text-white placeholder-gray-500 focus:outline-none font-sans"
            aria-label="Search or speak market sector"
          />

          {/* Action Tools Cluster: Clear Button, Voice-to-Text Button, Execute Search */}
          <div className="flex items-center gap-1.5 pr-2 shrink-0">
            {searchTerm && (
              <button
                type="button"
                onClick={handleClear}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Clear sector query"
                aria-label="Clear query"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Voice-to-Text Microphone Button */}
            <button
              type="button"
              onClick={toggleListening}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all flex items-center gap-1.5 cursor-pointer border ${
                isListening
                  ? "bg-gradient-to-r from-cyan-500 to-teal-400 text-navy-950 border-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.6)] animate-pulse"
                  : isSupported
                    ? "bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border-cyan-400/30 hover:border-cyan-400/60"
                    : "bg-white/5 text-gray-500 border-white/5 cursor-not-allowed opacity-50"
              }`}
              title={
                !isSupported
                  ? "SpeechRecognition not available in this browser"
                  : isListening
                    ? "Click to stop recording voice"
                    : "Click to speak a market sector using SpeechRecognition API"
              }
              aria-label={isListening ? "Stop listening" : "Start voice search"}
            >
              {isListening ? (
                <>
                  <div className="flex items-center gap-0.5 h-3.5">
                    {audioLevels.map((lvl, idx) => (
                      <span
                        key={idx}
                        className="w-0.5 bg-navy-950 rounded-full transition-all duration-100"
                        style={{ height: `${Math.max(4, lvl * 0.14)}px` }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider">Listening</span>
                </>
              ) : (
                <>
                  <Mic className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="hidden sm:inline text-[10px] tracking-wider uppercase font-mono">Voice</span>
                </>
              )}
            </button>

            {/* Submit Query Button */}
            <button
              type="submit"
              disabled={isSearching}
              className="px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer bg-gradient-to-r from-cyan-450 via-teal-400 to-cyan-500 hover:from-cyan-350 hover:to-teal-300 text-navy-950 shadow-md shadow-cyan-500/20 active:scale-95 disabled:opacity-50"
              title="Execute sector query"
            >
              <span>{isSearching ? "Querying..." : "Search"}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Voice Status & Interim Speech Feedback Bar */}
      {(isListening || interimText || voiceNotice) && (
        <div className={`px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between gap-3 border transition-all ${
          isListening
            ? "bg-cyan-950/40 border-cyan-400/40 text-cyan-200"
            : voiceNotice?.includes("denied") || voiceNotice?.includes("not supported")
              ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
              : "bg-navy-950/60 border-white/10 text-gray-300"
        }`}>
          <div className="flex items-center gap-2 truncate">
            {isListening ? (
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
            ) : voiceNotice?.includes("verified") ? (
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            )}

            <span className="text-[11px] truncate">
              {interimText ? (
                <>
                  <span className="text-gray-400">Hearing: </span>
                  <span className="font-semibold text-white italic">"{interimText}"</span>
                </>
              ) : (
                voiceNotice || "Voice engine ready"
              )}
            </span>
          </div>

          {isListening && (
            <button
              type="button"
              onClick={toggleListening}
              className="text-[10px] uppercase font-mono text-cyan-400 hover:text-white underline shrink-0 cursor-pointer"
            >
              Done Speaking
            </button>
          )}
        </div>
      )}

      {/* Curated Voice Prompt Chips */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        <span className="text-[9.5px] font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1 mr-1">
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>Quick Voice Prompts:</span>
        </span>
        {POPULAR_SECTORS.map((sector) => {
          const isSelected = searchTerm.toLowerCase() === sector.toLowerCase();
          return (
            <button
              key={sector}
              type="button"
              onClick={() => handleSelectQuickSector(sector)}
              className={`px-2.5 py-1 rounded-md text-[10px] font-mono transition-all flex items-center gap-1 cursor-pointer border ${
                isSelected
                  ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold shadow-sm shadow-cyan-500/20"
                  : "bg-white/[0.03] hover:bg-white/[0.08] text-gray-400 hover:text-white border-white/5 hover:border-white/20"
              }`}
              title={`Query ${sector}`}
            >
              <span>{sector}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
