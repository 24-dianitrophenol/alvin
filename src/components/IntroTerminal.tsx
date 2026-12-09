import { useState, useEffect, useRef } from 'react';
import MatrixBackground from './MatrixBackground';

interface IntroTerminalProps {
  onComplete: () => void;
}

const IntroTerminal = ({ onComplete }: IntroTerminalProps) => {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  // Extensive script to mimic a complex boot sequence/coding session
  const scriptLines = [
    "> INITIALIZING KERNEL...",
    "> LOADING MODULES: [REACT, TYPESCRIPT, VITE, TAILWIND]...",
    "> MOUNTING VIRTUAL FILE SYSTEM...",
    "> ACCESSING SECURE ENVIRONMENT...",
    "> USER AUTHENTICATED: PROGRAMMER ALVIN",
    "> LOADING PREFERENCES...",
    "> SETTING UP WORKSPACE...",
    "> IMPORTING 'Watmon-Shafik' FROM 'Systems/Watmon-Shafik'...",
    "> EXECUTING 'main.tsx'...",
    "> COMPILING ASSETS...",
    "  [SUCCESS] index.css built in 20ms",
    "  [SUCCESS] App.tsx transpiled",
    "> RUNNING DIAGNOSTICS...",
    "  CHECKING MEMORY INTEGRITY... OK",
    "  CHECKING NETWORK LATENCY... 12ms",
    "> ALL SYSTEMS GO.",
    "> INITIATING LAUNCH SEQUENCE...",
    "> 3...",
    "> 2...",
    "> 1...",
    "> WELCOME."
  ];

  useEffect(() => {
    try {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API not supported", e);
    }
    
    return () => {
      audioContextRef.current?.close();
    };
  }, []);

  const playKeySound = () => {
    if (!audioContextRef.current || audioContextRef.current.state === 'suspended') {
        audioContextRef.current?.resume().catch(() => {});
    }
    if (!audioContextRef.current) return;

    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(150 + Math.random() * 50, ctx.currentTime); 
    
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  };

  useEffect(() => {
    if (currentLineIndex >= scriptLines.length) {
      const timer = setTimeout(onComplete, 1000);
      return () => clearTimeout(timer);
    }

    const currentLineText = scriptLines[currentLineIndex];

    // Reveal full line immediately
    setLines(prev => {
      const newLines = [...prev];
      newLines[currentLineIndex] = currentLineText;
      return newLines;
    });
    
    playKeySound();

    const timer = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1);
        setLines(prev => [...prev, ""]); 
    }, 100);

    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }

    return () => clearTimeout(timer);
  }, [currentLineIndex]); 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black">
      <MatrixBackground />
      
      <div className="relative w-full max-w-4xl h-[80vh] bg-black/80 backdrop-blur-md rounded-lg shadow-2xl border border-gray-700 flex flex-col overflow-hidden z-10">
          {/* Fake VS Code Header */}
          <div className="flex items-center justify-between px-4 py-2 bg-black/40 border-b border-gray-700 text-xs text-gray-400">
              <div className="flex space-x-2">
                   <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
                   <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
                   <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
              </div>
              <div>programmer_alvin@system: ~/projects/jasper  —  bash</div>
              <div className="hidden sm:block">UTF-8</div>
          </div>

          {/* Terminal Content */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-8 font-mono text-sm md:text-lg leading-snug">
              {lines.map((line, index) => (
                  <div key={index} className="flex">
                      <span className="mr-4 text-gray-600 min-w-[20px] select-none text-right">{index + 1}</span>
                      <span className={line.startsWith(">") ? "text-green-400" : "text-blue-300"}>
                          {line} 
                          {index === currentLineIndex && (
                              <span className="inline-block w-2.5 h-5 ml-1 bg-gray-400 animate-pulse align-middle"></span>
                          )}
                      </span>
                  </div>
              ))}
          </div>
      </div>
    </div>
  );
};

export default IntroTerminal;
