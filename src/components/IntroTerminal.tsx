import { useState, useEffect, useRef } from 'react';
import MatrixBackground from './MatrixBackground';

interface IntroTerminalProps {
  onComplete: () => void;
}

const SCRIPT_LINES = [
  '> INITIALIZING TAMU_BILLING_SYSTEM CELEBRATION v2026...',
  '> RUNTIME: [REACT 18, JAVASCRIPT ES2026, TAILWIND]',
  '> HONORING: ALVIN — SOFTWARE ENGINEER & C.E.O, TAMU BILLING SYSTEM',
  "> IMPORTING <CelebrateAlvin /> FROM './src/pages/CongratulationsPage.tsx'...",
  '> TAMU TECH SYSTEMS:',
  '  [✓] Tamu Billing System — WiFi Hotspot & ISP Billing',
  '  [✓] TamuPOS — Cloud & Offline Point of Sale',
  '  [✓] SNOAMS System — St. Noa Mawaggali S.S.S E-Services',
  '> TAMU LEADERSHIP: [ALVIN (CEO), FARID (GM), JOEL (HR)] + CLASS OF 2026',
  '> OFFER ACTIVE: FREE SYSTEM OPERATIONS ALL GRADUATION WEEK',
  '> LAUNCHING CELEBRATION...',
];

const IntroTerminal = ({ onComplete }: IntroTerminalProps) => {
  const [visibleCount, setVisibleCount] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (visibleCount >= SCRIPT_LINES.length) {
      const doneTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 550);
      return () => window.clearTimeout(doneTimer);
    }

    const nextTimer = window.setTimeout(() => {
      setVisibleCount((prev) => prev + 1);
    }, 110);

    return () => window.clearTimeout(nextTimer);
  }, [visibleCount]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [visibleCount]);

  const progress = Math.min(100, Math.round((visibleCount / SCRIPT_LINES.length) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#02120c]">
      <MatrixBackground />

      <div className="relative w-full max-w-3xl h-[70vh] max-h-[540px] bg-[#041710]/92 backdrop-blur-md rounded-2xl shadow-2xl border border-emerald-500/25 flex flex-col overflow-hidden z-10">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#062218]/90 border-b border-emerald-500/20 text-xs text-emerald-300/80">
          <span className="font-mono truncate">alvin@tamu-billing: ~/class-of-2026</span>
          <button
            type="button"
            onClick={() => onCompleteRef.current()}
            className="inline-flex items-center gap-2 text-emerald-200 hover:text-white font-semibold transition-colors"
          >
            <span>Skip</span>
            <i className="fa-solid fa-forward text-[11px]" aria-hidden="true" />
          </button>
        </div>

        {/* Terminal Content */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-5 sm:p-7 font-mono text-xs sm:text-sm md:text-[15px] leading-relaxed space-y-1.5"
        >
          {SCRIPT_LINES.slice(0, visibleCount).map((line, index) => {
            const isReady = line.trim().startsWith('[✓]');
            const isOffer = line.includes('OFFER ACTIVE');
            return (
              <div key={index} className="flex items-start">
                <span className="mr-3.5 text-emerald-700 min-w-[20px] select-none text-right">
                  {index + 1}
                </span>
                <span
                  className={`min-w-0 flex-1 break-words ${
                    isOffer
                      ? 'text-lime-300 font-semibold'
                      : isReady
                      ? 'text-teal-300'
                      : 'text-emerald-400'
                  }`}
                >
                  {line}
                  {index === visibleCount - 1 && (
                    <span className="inline-block w-2 h-4 ml-1.5 bg-emerald-400 animate-pulse align-middle" />
                  )}
                </span>
              </div>
            );
          })}
        </div>

        {/* Progress Footer */}
        <div className="px-5 py-3 bg-[#062218]/90 border-t border-emerald-500/20 flex items-center justify-between gap-4">
          <div className="flex-1 h-1.5 bg-emerald-950 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 via-green-400 to-teal-400 transition-all duration-150 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-xs font-bold text-emerald-300 min-w-[38px] text-right">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
};

export default IntroTerminal;
