import CodeCelebrationSection from '../components/CodeCelebrationSection';

export default function CodePage() {
  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Celebrating{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Class of 2026
            </span>{' '}
            in Code
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            A creative graduation tribute from <strong className="text-slate-900">Tamu</strong> to
            every graduate of the <strong className="text-emerald-700">Class of 2026</strong> —
            compiled live to display our warmest wishes.
          </p>
        </div>

        <CodeCelebrationSection />

        <div className="mt-12 pt-8 border-t border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600 inline-flex items-center gap-2">
            <i className="fa-solid fa-graduation-cap text-emerald-600" aria-hidden="true" />
            <span>
              With pride and warmest wishes from <strong className="text-slate-900">Tamu</strong> —
              Congratulations, Class of 2026!
            </span>
          </p>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Class of 2026 Tribute
          </span>
        </div>
      </div>
    </main>
  );
}
