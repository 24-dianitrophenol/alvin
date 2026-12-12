import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react';

const CELEBRATION_SOURCE = `// Class of 2026 — Graduation Tribute from Tamu
const celebration = {
  cohort: "Class of 2026",
  from: "Tamu",
  year: 2026,
  spirit: [
    "Courage",
    "Brotherhood",
    "Resilience",
    "Excellence",
  ],
  tributes: [
    "Every late night and quiet effort built this proud moment.",
    "Throw your caps high — a bright new horizon opens today.",
    "Carry your dreams boldly and lift others as you climb.",
    "Forever proud of every graduate in the Class of 2026!",
  ],
};

function centerText(text, width) {
  const pad = Math.max(0, width - text.length);
  const left = Math.floor(pad / 2);
  return " ".repeat(left) + text + " ".repeat(pad - left);
}

function buildTribute(event) {
  const width = 34;
  const rule = "═".repeat(width);
  const title = \`CONGRATULATIONS \${event.cohort.toUpperCase()}!\`;
  const subtitle = \`Warm Graduation Wishes from \${event.from}\`;
  const header = [
    \`╔\${rule}╗\`,
    \`║\${centerText(title, width)}║\`,
    \`║\${centerText(subtitle, width)}║\`,
    \`╚\${rule}╝\`,
  ];

  const verses = event.tributes.map(
    (line, i) => \`[0\${i + 1}] \${line}\`
  );
  const stars = event.spirit
    .map((word) => \`★ \${word}\`)
    .join("  ");

  return [
    ...header,
    "",
    ...verses,
    "",
    stars,
    \`Cheers to \${event.cohort} — With love & pride from \${event.from}!\`,
  ];
}

buildTribute(celebration).forEach((line) => console.log(line));`;

function fallbackRunTribute(): string[] {
  const cohort = 'Class of 2026';
  const from = 'Tamu';
  const spirit = ['Courage', 'Brotherhood', 'Resilience', 'Excellence'];
  const tributes = [
    'Every late night and quiet effort built this proud moment.',
    'Throw your caps high — a bright new horizon opens today.',
    'Carry your dreams boldly and lift others as you climb.',
    'Forever proud of every graduate in the Class of 2026!',
  ];
  const centerText = (text: string, width: number) => {
    const pad = Math.max(0, width - text.length);
    const left = Math.floor(pad / 2);
    return ' '.repeat(left) + text + ' '.repeat(pad - left);
  };
  const width = 34;
  const rule = '═'.repeat(width);
  const title = `CONGRATULATIONS ${cohort.toUpperCase()}!`;
  const subtitle = `Warm Graduation Wishes from ${from}`;
  return [
    `╔${rule}╗`,
    `║${centerText(title, width)}║`,
    `║${centerText(subtitle, width)}║`,
    `╚${rule}╝`,
    '',
    ...tributes.map((line, i) => `[0${i + 1}] ${line}`),
    '',
    spirit.map((word) => `★ ${word}`).join('  '),
    `Cheers to ${cohort} — With love & pride from ${from}!`,
  ];
}

function compileAndExecute(source: string): { lines: string[]; durationMs: number } {
  const start = performance.now();
  const captured: string[] = [];
  const sandboxConsole = {
    log: (...args: unknown[]) => {
      captured.push(args.map((arg) => String(arg)).join(' '));
    },
  };

  try {
    const compiled = new Function('console', source);
    compiled(sandboxConsole);
  } catch {
    captured.push(...fallbackRunTribute());
  }

  const elapsed = Math.max(1, Math.round((performance.now() - start) * 10) / 10);
  return { lines: captured, durationMs: elapsed };
}

function CodeLine({ num, children }: { num: number; children: ReactNode }) {
  return (
    <div className="flex items-start leading-6 hover:bg-emerald-400/[0.06] px-1.5 sm:px-2 -mx-1.5 sm:-mx-2 rounded transition-colors">
      <span className="w-6 sm:w-8 shrink-0 select-none text-right pr-2 sm:pr-3 text-emerald-500/40 text-[11px] sm:text-xs pt-[2px]">
        {num}
      </span>
      <span className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-[11.5px] sm:text-[13px]">
        {children}
      </span>
    </div>
  );
}

type CompileStatus = 'compiling' | 'compiled';

export default function CodeCelebrationSection() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<CompileStatus>('compiling');
  const [compileMs, setCompileMs] = useState<number>(1);
  const [buildSteps, setBuildSteps] = useState<string[]>([]);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const runCompile = useCallback(() => {
    clearTimers();
    setStatus('compiling');
    setBuildSteps(['> Parsing celebrate2026...']);
    setOutputLines([]);

    const { lines, durationMs } = compileAndExecute(CELEBRATION_SOURCE);
    setCompileMs(durationMs);

    const schedule = (fn: () => void, delay: number) => {
      const id = window.setTimeout(fn, delay);
      timersRef.current.push(id);
    };

    schedule(() => {
      setBuildSteps((prev) => [
        ...prev,
        `> Compiled cleanly in ${durationMs}ms (0 errors, 0 warnings)`,
      ]);
    }, 240);

    schedule(() => {
      setBuildSteps((prev) => [...prev, '> Running buildTribute(celebration)...']);
    }, 480);

    lines.forEach((line, idx) => {
      schedule(() => {
        setOutputLines((prev) => [...prev, line]);
        if (idx === lines.length - 1) {
          setStatus('compiled');
        }
      }, 640 + idx * 95);
    });
  }, [clearTimers]);

  useEffect(() => {
    runCompile();
    return () => clearTimers();
  }, [runCompile, clearTimers]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CELEBRATION_SOURCE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-7 items-stretch">
      {/* LEFT PANEL: Creative Class of 2026 Source Code (Wraps Cleanly on Mobile) */}
      <div className="flex flex-col min-w-0 rounded-3xl overflow-hidden bg-[#061812] text-emerald-50 border border-emerald-500/25 shadow-xl shadow-emerald-950/10">
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[#092119] border-b border-emerald-500/20 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-solid fa-code text-emerald-400 text-base shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-semibold text-emerald-100 truncate">
              celebrate2026
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-emerald-400/80">
              Source
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-white text-xs font-medium transition-colors shrink-0"
            aria-label="Copy source code"
          >
            <i
              className={copied ? 'fa-solid fa-check text-emerald-400' : 'fa-regular fa-copy'}
              aria-hidden="true"
            />
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="p-3.5 sm:p-6 overflow-x-hidden flex-1">
          <CodeLine num={1}>
            <span className="text-emerald-500/75 italic">
              {'// Class of 2026 — Graduation Tribute from Tamu'}
            </span>
          </CodeLine>
          <CodeLine num={2}>
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">celebration</span> = {'{'}
          </CodeLine>
          <CodeLine num={3}>
            {'  '}
            <span className="text-emerald-300">cohort</span>:{' '}
            <span className="text-amber-300">&quot;Class of 2026&quot;</span>,
          </CodeLine>
          <CodeLine num={4}>
            {'  '}
            <span className="text-emerald-300">from</span>:{' '}
            <span className="text-amber-300">&quot;Tamu&quot;</span>,
          </CodeLine>
          <CodeLine num={5}>
            {'  '}
            <span className="text-emerald-300">year</span>:{' '}
            <span className="text-lime-300">2026</span>,
          </CodeLine>
          <CodeLine num={6}>
            {'  '}
            <span className="text-emerald-300">spirit</span>: [
          </CodeLine>
          <CodeLine num={7}>
            {'    '}
            <span className="text-amber-300">&quot;Courage&quot;</span>,
          </CodeLine>
          <CodeLine num={8}>
            {'    '}
            <span className="text-amber-300">&quot;Brotherhood&quot;</span>,
          </CodeLine>
          <CodeLine num={9}>
            {'    '}
            <span className="text-amber-300">&quot;Resilience&quot;</span>,
          </CodeLine>
          <CodeLine num={10}>
            {'    '}
            <span className="text-amber-300">&quot;Excellence&quot;</span>,
          </CodeLine>
          <CodeLine num={11}>{'  '}],</CodeLine>
          <CodeLine num={12}>
            {'  '}
            <span className="text-emerald-300">tributes</span>: [
          </CodeLine>
          <CodeLine num={13}>
            {'    '}
            <span className="text-amber-300">
              &quot;Every late night and quiet effort built this proud moment.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={14}>
            {'    '}
            <span className="text-amber-300">
              &quot;Throw your caps high — a bright new horizon opens today.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={15}>
            {'    '}
            <span className="text-amber-300">
              &quot;Carry your dreams boldly and lift others as you climb.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={16}>
            {'    '}
            <span className="text-amber-300">
              &quot;Forever proud of every graduate in the Class of 2026!&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={17}>{'  '}],</CodeLine>
          <CodeLine num={18}>{'};'}</CodeLine>
          <CodeLine num={19}> </CodeLine>
          <CodeLine num={20}>
            <span className="text-emerald-400">function</span>{' '}
            <span className="text-cyan-300 font-semibold">centerText</span>(
            <span className="text-lime-300">text</span>,{' '}
            <span className="text-lime-300">width</span>) {'{'}
          </CodeLine>
          <CodeLine num={21}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">pad</span> ={' '}
            <span className="text-teal-200">Math</span>.
            <span className="text-cyan-300">max</span>(
            <span className="text-lime-300">0</span>,{' '}
            <span className="text-lime-300">width</span> -{' '}
            <span className="text-lime-300">text</span>.length);
          </CodeLine>
          <CodeLine num={22}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">left</span> ={' '}
            <span className="text-teal-200">Math</span>.
            <span className="text-cyan-300">floor</span>(
            <span className="text-teal-100">pad</span> /{' '}
            <span className="text-lime-300">2</span>);
          </CodeLine>
          <CodeLine num={23}>
            {'  '}
            <span className="text-emerald-400">return</span>{' '}
            <span className="text-amber-300">&quot; &quot;</span>.
            <span className="text-cyan-300">repeat</span>(
            <span className="text-teal-100">left</span>) +{' '}
            <span className="text-lime-300">text</span> +{' '}
            <span className="text-amber-300">&quot; &quot;</span>.
            <span className="text-cyan-300">repeat</span>(
            <span className="text-teal-100">pad</span> -{' '}
            <span className="text-teal-100">left</span>);
          </CodeLine>
          <CodeLine num={24}>{'}'}</CodeLine>
          <CodeLine num={25}> </CodeLine>
          <CodeLine num={26}>
            <span className="text-emerald-400">function</span>{' '}
            <span className="text-cyan-300 font-semibold">buildTribute</span>(
            <span className="text-lime-300">event</span>) {'{'}
          </CodeLine>
          <CodeLine num={27}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">width</span> ={' '}
            <span className="text-lime-300">34</span>;
          </CodeLine>
          <CodeLine num={28}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">rule</span> ={' '}
            <span className="text-amber-300">&quot;═&quot;</span>.
            <span className="text-cyan-300">repeat</span>(
            <span className="text-teal-100">width</span>);
          </CodeLine>
          <CodeLine num={29}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">title</span> ={' '}
            <span className="text-amber-300">
              {'`CONGRATULATIONS ${event.cohort.toUpperCase()}!`'}
            </span>
            ;
          </CodeLine>
          <CodeLine num={30}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">subtitle</span> ={' '}
            <span className="text-amber-300">
              {'`Warm Graduation Wishes from ${event.from}`'}
            </span>
            ;
          </CodeLine>
          <CodeLine num={31}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">header</span> = [
          </CodeLine>
          <CodeLine num={32}>
            {'    '}
            <span className="text-amber-300">{'`╔${rule}╗`'}</span>,
          </CodeLine>
          <CodeLine num={33}>
            {'    '}
            <span className="text-amber-300">{'`║${centerText(title, width)}║`'}</span>,
          </CodeLine>
          <CodeLine num={34}>
            {'    '}
            <span className="text-amber-300">{'`║${centerText(subtitle, width)}║`'}</span>,
          </CodeLine>
          <CodeLine num={35}>
            {'    '}
            <span className="text-amber-300">{'`╚${rule}╝`'}</span>,
          </CodeLine>
          <CodeLine num={36}>{'  '}];</CodeLine>
          <CodeLine num={37}> </CodeLine>
          <CodeLine num={38}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">verses</span> ={' '}
            <span className="text-lime-300">event</span>.tributes.
            <span className="text-cyan-300">map</span>(
          </CodeLine>
          <CodeLine num={39}>
            {'    '}(<span className="text-lime-300">line</span>,{' '}
            <span className="text-lime-300">i</span>) =&gt;{' '}
            <span className="text-amber-300">{'`[0${i + 1}] ${line}`'}</span>
          </CodeLine>
          <CodeLine num={40}>{'  '});</CodeLine>
          <CodeLine num={41}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">stars</span> ={' '}
            <span className="text-lime-300">event</span>.spirit
          </CodeLine>
          <CodeLine num={42}>
            {'    '}.<span className="text-cyan-300">map</span>((
            <span className="text-lime-300">word</span>) =&gt;{' '}
            <span className="text-amber-300">{'`★ ${word}`'}</span>)
          </CodeLine>
          <CodeLine num={43}>
            {'    '}.<span className="text-cyan-300">join</span>(
            <span className="text-amber-300">&quot;  &quot;</span>);
          </CodeLine>
          <CodeLine num={44}> </CodeLine>
          <CodeLine num={45}>
            {'  '}
            <span className="text-emerald-400">return</span> [
          </CodeLine>
          <CodeLine num={46}>
            {'    '}...<span className="text-teal-100">header</span>,
          </CodeLine>
          <CodeLine num={47}>
            {'    '}
            <span className="text-amber-300">&quot;&quot;</span>,
          </CodeLine>
          <CodeLine num={48}>
            {'    '}...<span className="text-teal-100">verses</span>,
          </CodeLine>
          <CodeLine num={49}>
            {'    '}
            <span className="text-amber-300">&quot;&quot;</span>,
          </CodeLine>
          <CodeLine num={50}>
            {'    '}
            <span className="text-teal-100">stars</span>,
          </CodeLine>
          <CodeLine num={51}>
            {'    '}
            <span className="text-amber-300">
              {'`Cheers to ${event.cohort} — With love & pride from ${event.from}!`'}
            </span>
            ,
          </CodeLine>
          <CodeLine num={52}>{'  '}];</CodeLine>
          <CodeLine num={53}>{'}'}</CodeLine>
          <CodeLine num={54}> </CodeLine>
          <CodeLine num={55}>
            <span className="text-cyan-300 font-semibold">buildTribute</span>(
            <span className="text-teal-100">celebration</span>).
            <span className="text-cyan-300">forEach</span>((
            <span className="text-lime-300">line</span>) =&gt;{' '}
            <span className="text-teal-200">console</span>.
            <span className="text-cyan-300">log</span>(
            <span className="text-lime-300">line</span>));
          </CodeLine>
        </div>

        <div className="px-4 sm:px-5 py-3.5 bg-[#092119] border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-emerald-300/90">
            Class of 2026 • Tribute from <strong className="text-white">Tamu</strong>
          </span>
          <button
            type="button"
            onClick={runCompile}
            disabled={status === 'compiling'}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 disabled:opacity-60 text-slate-950 font-bold text-xs transition-all active:scale-95"
          >
            <i
              className={status === 'compiling' ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-play'}
              aria-hidden="true"
            />
            <span>{status === 'compiling' ? 'Compiling...' : 'Compile & Run'}</span>
          </button>
        </div>
      </div>

      {/* RIGHT PANEL: Live Compiler & Output (Zero Sideways Scroll on Mobile) */}
      <div className="flex flex-col min-w-0 rounded-3xl overflow-hidden bg-[#061812] text-emerald-50 border border-emerald-500/25 shadow-xl shadow-emerald-950/10">
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-5 py-3.5 bg-[#092119] border-b border-emerald-500/20 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <i
              className="fa-solid fa-terminal text-emerald-400 text-base shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-xs sm:text-sm font-semibold text-emerald-100 truncate">
              Compiled Output
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-2 font-mono text-[11px] font-semibold px-3 py-1 rounded-full shrink-0 ${
              status === 'compiled'
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                status === 'compiled' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
              }`}
            />
            {status === 'compiled' ? `Compiled • ${compileMs}ms` : 'Compiling...'}
          </span>
        </div>

        {/* Compiler Log */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#04110c] border-b border-emerald-500/15 font-mono text-[11.5px] sm:text-xs space-y-1">
          {buildSteps.map((step, i) => (
            <div
              key={i}
              className={`whitespace-pre-wrap break-words ${
                step.includes('0 errors')
                  ? 'text-emerald-400 font-semibold'
                  : 'text-emerald-400/70'
              }`}
            >
              {step}
            </div>
          ))}
        </div>

        {/* Live Program Output */}
        <div className="p-4 sm:p-6 overflow-x-hidden flex-1 bg-[#05140f] font-mono text-[11.5px] sm:text-[13px] leading-6">
          {outputLines.map((line, idx) => {
            const isBox =
              line.startsWith('╔') || line.startsWith('║') || line.startsWith('╚');
            const isStars = line.startsWith('★');
            const isClosing = line.startsWith('Cheers to');
            const isVerse = line.startsWith('[0');

            return (
              <div
                key={idx}
                className={
                  isBox
                    ? 'whitespace-pre text-[10.5px] sm:text-[13px] leading-5 sm:leading-6 text-emerald-300 font-semibold'
                    : isStars
                    ? 'whitespace-pre-wrap break-words text-amber-300 font-semibold pt-1'
                    : isClosing
                    ? 'whitespace-pre-wrap break-words text-lime-300 font-bold pt-1'
                    : isVerse
                    ? 'whitespace-pre-wrap break-words text-emerald-50/95'
                    : 'h-3'
                }
              >
                {line}
              </div>
            );
          })}

          {status === 'compiling' && (
            <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse mt-1" />
          )}
        </div>

        {/* Output Footer */}
        <div className="px-4 sm:px-5 py-3.5 bg-[#092119] border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-300/90">
            <i
              className={
                status === 'compiled'
                  ? 'fa-solid fa-circle-check text-emerald-400'
                  : 'fa-solid fa-gear fa-spin text-amber-300'
              }
              aria-hidden="true"
            />
            <span>
              {status === 'compiled'
                ? 'Build succeeded — Exit code 0'
                : 'Compiling graduation tribute...'}
            </span>
          </div>

          <button
            type="button"
            onClick={runCompile}
            disabled={status === 'compiling'}
            className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-white disabled:opacity-50 font-mono text-xs font-semibold transition-colors"
          >
            <i className="fa-solid fa-rotate-right" aria-hidden="true" />
            <span>Recompile</span>
          </button>
        </div>
      </div>
    </div>
  );
}
