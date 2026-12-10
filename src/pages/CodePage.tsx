import CodeCelebrationSection from '../components/CodeCelebrationSection';
import { ALVIN_INFO } from '../data/celebrationData';

export default function CodePage() {
  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-10 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Code &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Words of Success
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Built for Software Engineer &amp; C.E.O <strong className="text-slate-900">Alvin</strong> —
            displaying React component architecture alongside inspiring words of success written in
            JavaScript.
          </p>
        </div>

        <CodeCelebrationSection />

        <div className="mt-12 pt-8 border-t border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-600">
            Celebrate Graduation Week with free system operations across Tamu Billing System and TamuPOS.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={ALVIN_INFO.tamuBillingSignupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
            >
              <i className="fa-solid fa-wifi" aria-hidden="true" />
              <span>Sign Up Tamu Billing</span>
            </a>
            <a
              href={ALVIN_INFO.tamuPosSignupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors"
            >
              <i className="fa-solid fa-cash-register" aria-hidden="true" />
              <span>Sign Up TamuPOS</span>
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
