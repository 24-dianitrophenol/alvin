import { useState, type ReactNode } from 'react';

const REACT_PLAIN_CODE = `import React, { useState } from 'react';

export default function CelebrateAlvin() {
  const [cheers, setCheers] = useState(2026);

  const profile = {
    name: "Alvin",
    role: "Software Engineer & C.E.O",
    company: "Tamu Billing System | Tamu Tech",
    stack: ["React", "JavaScript", "TypeScript", "Node.js"],
    systems: ["Tamu Billing System", "TamuPOS", "SNOAMS"],
    graduatingTeam: ["Alvin (CEO)", "Farid (General Manager)", "Joel (HR)"],
    classOf: 2026,
  };

  return (
    <GraduationCelebration
      graduate={profile.name}
      title={profile.role}
      theme="green-gradient"
      offer="Free System Operations — Graduation Week"
      cheers={cheers}
      onCelebrate={() => setCheers((c) => c + 1)}
    />
  );
}`;

const JS_SUCCESS_PLAIN_CODE = `// wordsOfSuccess.js — Wishes from Tamu Billing System
const celebration = {
  ceo: "Alvin",
  generalManager: "Farid",
  hr: "Joel",
  from: "Tamu Billing System",
  systems: ["Tamu Billing System", "TamuPOS", "SNOAMS"],
  team: ["Alvin (CEO)", "Farid (General Manager)", "Joel (HR)", "Class of 2026"],
  gradWeekOffer: "Free System Operations All Graduation Week",
};

const wordsOfSuccess = [
  "Every bug debugged became a stepping stone to mastery.",
  "Dream in architecture, ship in React, scale with purpose.",
  "True success is building systems that empower people.",
  "Congratulations Alvin (CEO), Farid (GM), Joel (HR) & Class of 2026!",
];

function celebrateSuccess({ ceo, from, systems, gradWeekOffer }) {
  wordsOfSuccess.forEach((quote, i) => {
    console.log(\`[0\${i + 1}] \${quote}\`);
  });

  return \`Wishes from \${from} to C.E.O \${ceo} — \${systems.join(" • ")} (\${gradWeekOffer})\`;
}

celebrateSuccess(celebration);`;

function CodeLine({ num, children }: { num: number; children: ReactNode }) {
  return (
    <div className="flex leading-6 hover:bg-emerald-400/[0.06] px-2 -mx-2 rounded transition-colors">
      <span className="w-8 shrink-0 select-none text-right pr-3 text-emerald-500/40 text-xs pt-[2px]">
        {num}
      </span>
      <span className="whitespace-pre font-mono text-[12.5px] sm:text-[13px]">{children}</span>
    </div>
  );
}

export default function CodeCelebrationSection() {
  const [cheers, setCheers] = useState(2026);
  const [copiedCard, setCopiedCard] = useState<'react' | 'js' | null>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([
    '[01] Every bug debugged became a stepping stone to mastery.',
    '[02] Dream in architecture, ship in React, scale with purpose.',
    'Wishes from Tamu Billing System to C.E.O Alvin & Class of 2026!',
  ]);
  const [isRunning, setIsRunning] = useState(false);

  const handleCopy = async (card: 'react' | 'js', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCard(card);
      window.setTimeout(() => setCopiedCard(null), 2000);
    } catch {
      /* ignore clipboard fallback */
    }
  };

  const runSuccessScript = () => {
    if (isRunning) return;
    setIsRunning(true);
    setConsoleLogs([]);

    const output = [
      '> node wordsOfSuccess.js',
      '[01] Every bug debugged became a stepping stone to mastery.',
      '[02] Dream in architecture, ship in React, scale with purpose.',
      '[03] True success is building systems that empower people.',
      '[04] Congratulations Alvin (CEO), Farid (GM), Joel (HR) & Class of 2026!',
      'Offer: Free System Operations All Graduation Week on TamuPOS & Tamu Billing System.',
    ];

    output.forEach((line, idx) => {
      window.setTimeout(() => {
        setConsoleLogs((prev) => [...prev, line]);
        if (idx === output.length - 1) {
          setIsRunning(false);
        }
      }, idx * 220);
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
      {/* LEFT CARD: React Code Language */}
      <div className="flex flex-col rounded-3xl overflow-hidden bg-[#061812] text-emerald-50 border border-emerald-500/25 shadow-xl shadow-emerald-950/10">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#092119] border-b border-emerald-500/20">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-brands fa-react text-emerald-400 text-lg shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-semibold text-emerald-100 truncate">
              CelebrateAlvin.jsx
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-emerald-400/80">
              React
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('react', REACT_PLAIN_CODE)}
            className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-white text-xs font-medium transition-colors shrink-0"
            aria-label="Copy React code"
          >
            <i
              className={copiedCard === 'react' ? 'fa-solid fa-check text-emerald-400' : 'fa-regular fa-copy'}
              aria-hidden="true"
            />
            <span>{copiedCard === 'react' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-x-auto flex-1">
          <CodeLine num={1}>
            <span className="text-emerald-400">import</span>{' '}
            <span className="text-teal-200">React</span>, {'{ '}
            <span className="text-lime-300">useState</span>
            {' } '}
            <span className="text-emerald-400">from</span>{' '}
            <span className="text-amber-300">&apos;react&apos;</span>;
          </CodeLine>
          <CodeLine num={2}> </CodeLine>
          <CodeLine num={3}>
            <span className="text-emerald-400">export default function</span>{' '}
            <span className="text-cyan-300 font-semibold">CelebrateAlvin</span>() {'{'}
          </CodeLine>
          <CodeLine num={4}>
            {'  '}
            <span className="text-emerald-400">const</span> [
            <span className="text-teal-200">cheers</span>,{' '}
            <span className="text-cyan-300">setCheers</span>] ={' '}
            <span className="text-lime-300">useState</span>(
            <span className="text-amber-300 font-bold">{cheers}</span>);
          </CodeLine>
          <CodeLine num={5}> </CodeLine>
          <CodeLine num={6}>
            {'  '}
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">profile</span> = {'{'}
          </CodeLine>
          <CodeLine num={7}>
            {'    '}
            <span className="text-emerald-300">name</span>:{' '}
            <span className="text-amber-300">&quot;Alvin&quot;</span>,
          </CodeLine>
          <CodeLine num={8}>
            {'    '}
            <span className="text-emerald-300">role</span>:{' '}
            <span className="text-amber-300">&quot;Software Engineer &amp; C.E.O&quot;</span>,
          </CodeLine>
          <CodeLine num={9}>
            {'    '}
            <span className="text-emerald-300">company</span>:{' '}
            <span className="text-amber-300">&quot;Tamu Billing System | Tamu Tech&quot;</span>,
          </CodeLine>
          <CodeLine num={10}>
            {'    '}
            <span className="text-emerald-300">stack</span>: [
            <span className="text-amber-300">&quot;React&quot;</span>,{' '}
            <span className="text-amber-300">&quot;JavaScript&quot;</span>,{' '}
            <span className="text-amber-300">&quot;TypeScript&quot;</span>,{' '}
            <span className="text-amber-300">&quot;Node.js&quot;</span>],
          </CodeLine>
          <CodeLine num={11}>
            {'    '}
            <span className="text-emerald-300">systems</span>: [
            <span className="text-amber-300">&quot;Tamu Billing&quot;</span>,{' '}
            <span className="text-amber-300">&quot;TamuPOS&quot;</span>,{' '}
            <span className="text-amber-300">&quot;SNOAMS&quot;</span>],
          </CodeLine>
          <CodeLine num={12}>
            {'    '}
            <span className="text-emerald-300">team</span>: [
            <span className="text-amber-300">&quot;Alvin (CEO)&quot;</span>,{' '}
            <span className="text-amber-300">&quot;Farid (GM)&quot;</span>,{' '}
            <span className="text-amber-300">&quot;Joel (HR)&quot;</span>],
          </CodeLine>
          <CodeLine num={13}>{'  }'};</CodeLine>
          <CodeLine num={14}> </CodeLine>
          <CodeLine num={15}>
            {'  '}
            <span className="text-emerald-400">return</span> (
          </CodeLine>
          <CodeLine num={16}>
            {'    '}&lt;<span className="text-cyan-300 font-semibold">GraduationCelebration</span>
          </CodeLine>
          <CodeLine num={17}>
            {'      '}
            <span className="text-lime-300">graduate</span>={'{'}
            <span className="text-teal-100">profile.name</span>
            {'}'}
          </CodeLine>
          <CodeLine num={18}>
            {'      '}
            <span className="text-lime-300">title</span>={'{'}
            <span className="text-teal-100">profile.role</span>
            {'}'}
          </CodeLine>
          <CodeLine num={19}>
            {'      '}
            <span className="text-lime-300">theme</span>=
            <span className="text-amber-300">&quot;green-gradient&quot;</span>
          </CodeLine>
          <CodeLine num={20}>
            {'      '}
            <span className="text-lime-300">cheers</span>={'{'}
            <span className="text-amber-300 font-bold">{cheers}</span>
            {'}'}
          </CodeLine>
          <CodeLine num={21}>{'    '}/&gt;</CodeLine>
          <CodeLine num={22}>{'  '});</CodeLine>
          <CodeLine num={23}>{'}'}</CodeLine>
        </div>

        <div className="px-5 py-3.5 bg-[#092119] border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs text-emerald-300">
            React State: <strong className="text-white">cheers = {cheers}</strong>
          </span>
          <button
            type="button"
            onClick={() => setCheers((c) => c + 1)}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs transition-all active:scale-95"
          >
            <i className="fa-solid fa-champagne-glasses" aria-hidden="true" />
            <span>setCheers(+1)</span>
          </button>
        </div>
      </div>

      {/* RIGHT CARD: Words of Success in JavaScript */}
      <div className="flex flex-col rounded-3xl overflow-hidden bg-[#061812] text-emerald-50 border border-emerald-500/25 shadow-xl shadow-emerald-950/10">
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#092119] border-b border-emerald-500/20">
          <div className="flex items-center gap-2.5 min-w-0">
            <i className="fa-brands fa-js text-amber-300 text-lg shrink-0" aria-hidden="true" />
            <span className="font-mono text-xs sm:text-sm font-semibold text-amber-100 truncate">
              wordsOfSuccess.js
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-amber-300/80">
              JavaScript
            </span>
          </div>

          <button
            type="button"
            onClick={() => handleCopy('js', JS_SUCCESS_PLAIN_CODE)}
            className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-white text-xs font-medium transition-colors shrink-0"
            aria-label="Copy JavaScript code"
          >
            <i
              className={copiedCard === 'js' ? 'fa-solid fa-check text-emerald-400' : 'fa-regular fa-copy'}
              aria-hidden="true"
            />
            <span>{copiedCard === 'js' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-x-auto flex-1">
          <CodeLine num={1}>
            <span className="text-emerald-500/75 italic">
              {'// Words of Success — JavaScript Edition'}
            </span>
          </CodeLine>
          <CodeLine num={2}>
            <span className="text-emerald-400">const</span>{' '}
            <span className="text-teal-100">wordsOfSuccess</span> = [
          </CodeLine>
          <CodeLine num={3}>
            {'  '}
            <span className="text-amber-300">
              &quot;Every bug debugged became a stepping stone to mastery.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={4}>
            {'  '}
            <span className="text-amber-300">
              &quot;Dream in architecture, ship in React, scale with purpose.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={5}>
            {'  '}
            <span className="text-amber-300">
              &quot;True success is building systems that empower people.&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={6}>
            {'  '}
            <span className="text-amber-300">
              &quot;Congratulations Alvin (CEO), Farid (GM), Joel (HR) &amp; Class of 2026!&quot;
            </span>
            ,
          </CodeLine>
          <CodeLine num={7}>];</CodeLine>
          <CodeLine num={8}> </CodeLine>
          <CodeLine num={9}>
            <span className="text-emerald-400">function</span>{' '}
            <span className="text-cyan-300 font-semibold">celebrateSuccess</span>(
            <span className="text-lime-300">ceo</span>,{' '}
            <span className="text-lime-300">systems</span>) {'{'}
          </CodeLine>
          <CodeLine num={10}>
            {'  '}
            <span className="text-teal-100">wordsOfSuccess</span>.
            <span className="text-cyan-300">forEach</span>((
            <span className="text-lime-300">quote</span>,{' '}
            <span className="text-lime-300">i</span>) =&gt; {'{'}
          </CodeLine>
          <CodeLine num={11}>
            {'    '}
            <span className="text-teal-200">console</span>.
            <span className="text-cyan-300">log</span>(
            <span className="text-amber-300">{'`[0${i + 1}] ${quote}`'}</span>);
          </CodeLine>
          <CodeLine num={12}>{'  }'});</CodeLine>
          <CodeLine num={13}>
            {'  '}
            <span className="text-emerald-400">return</span>{' '}
            <span className="text-amber-300">
              {'`Wishes from Tamu Billing to C.E.O ${ceo} — ${systems.join(" • ")}`'}
            </span>
            ;
          </CodeLine>
          <CodeLine num={14}>{'}'}</CodeLine>
          <CodeLine num={15}> </CodeLine>
          <CodeLine num={16}>
            <span className="text-cyan-300 font-semibold">celebrateSuccess</span>(
            <span className="text-amber-300">&quot;Alvin&quot;</span>, [
            <span className="text-amber-300">&quot;Tamu Billing&quot;</span>,{' '}
            <span className="text-amber-300">&quot;TamuPOS&quot;</span>,{' '}
            <span className="text-amber-300">&quot;SNOAMS&quot;</span>]);
          </CodeLine>
        </div>

        <div className="bg-[#04110c] border-t border-emerald-500/20 px-5 py-4">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 font-semibold">
              <i className="fa-solid fa-terminal" aria-hidden="true" />
              <span>Console Output</span>
            </div>
            <button
              type="button"
              onClick={runSuccessScript}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-green-400 hover:from-emerald-400 hover:to-green-300 disabled:opacity-60 text-slate-950 font-bold text-xs transition-all active:scale-95"
            >
              <i
                className={isRunning ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-play'}
                aria-hidden="true"
              />
              <span>{isRunning ? 'Running' : 'Run Script'}</span>
            </button>
          </div>
          <div className="font-mono text-xs space-y-1 max-h-36 overflow-y-auto text-emerald-100/90">
            {consoleLogs.map((log, i) => (
              <div
                key={i}
                className={
                  log.startsWith('Offer:') || log.startsWith('Wishes')
                    ? 'text-lime-300 font-semibold pt-1'
                    : log.startsWith('>')
                    ? 'text-emerald-400/70'
                    : ''
                }
              >
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
