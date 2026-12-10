import { ALVIN_INFO, TAMU_SYSTEMS } from '../data/celebrationData';

export default function SystemsPage() {
  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
              Software Built by{' '}
              <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
                Tamu Tech
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Celebrating the production software systems engineered under C.E.O{' '}
              <strong className="text-slate-900">Alvin</strong> and the Tamu Tech team — Tamu Billing
              System, TamuPOS, and SNOAMS System.
            </p>
          </div>
          <img
            src="/images/systems/tamu-tech-logo.png"
            alt="Tamu Tech"
            className="h-10 sm:h-12 w-auto object-contain self-start md:self-auto"
          />
        </div>

        {/* 3 Flagship Systems */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
          {TAMU_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className={`rounded-3xl bg-white p-7 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
                sys.featured
                  ? 'border-2 border-emerald-500 shadow-xl shadow-emerald-900/10'
                  : 'border border-emerald-200/80 shadow-md shadow-emerald-900/5'
              }`}
            >
              <div className="h-14 mb-6 flex items-center">
                <img
                  src={sys.logo}
                  alt={sys.name}
                  className="h-11 max-w-[175px] object-contain object-left"
                />
              </div>

              <h2 className="text-2xl font-black text-slate-900 mb-1">{sys.name}</h2>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
                {sys.tagline}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                {sys.description}
              </p>

              <ul className="space-y-2.5 mb-6">
                {sys.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <i
                      className="fa-solid fa-check text-emerald-600 text-xs mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="font-mono text-xs text-emerald-700/80 mb-6">
                {sys.techStack.join(' • ')}
              </p>

              <a
                href={sys.signupUrl || sys.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 hover:from-emerald-800 hover:to-teal-700 text-white font-bold text-sm inline-flex items-center justify-center gap-2.5 transition-all"
              >
                <span>{sys.signupLabel || `Explore ${sys.name}`}</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>

        {/* Graduation Week Free Operations Banner */}
        <section className="mt-14 rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-black mb-2">
              Free System Operations — Graduation Week
            </h2>
            <p className="text-emerald-100 text-sm sm:text-base leading-relaxed">
              As we celebrate C.E.O Alvin, enjoy free system operations for the entire graduation
              week. Register early on Tamu Billing System or TamuPOS today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={ALVIN_INFO.tamuBillingSignupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-900 font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <i className="fa-solid fa-wifi text-emerald-600" aria-hidden="true" />
              <span>Sign Up Tamu Billing</span>
            </a>
            <a
              href={ALVIN_INFO.tamuPosSignupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-emerald-950/35 hover:bg-emerald-950/55 border border-emerald-200/40 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <i className="fa-solid fa-cash-register text-emerald-200" aria-hidden="true" />
              <span>Sign Up TamuPOS</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
