import { GRADUATING_TEAM, type PageView } from '../data/celebrationData';

interface TeamPageProps {
  onNavigate: (page: PageView) => void;
}

export default function TeamPage({ onNavigate }: TeamPageProps) {
  return (
    <main className="min-h-screen pt-24 sm:pt-28 pb-24 md:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight mb-3">
            Alvin, Farid, Joel &amp;{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
              Class of 2026
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Celebrating our three graduating Tamu leaders — CEO{' '}
            <strong className="text-slate-900">Alvin</strong>, General Manager{' '}
            <strong className="text-slate-900">Farid</strong>, and HR{' '}
            <strong className="text-slate-900">Joel</strong> — and sending warm wishes from Tamu
            Billing System to every fellow graduate in the Class of 2026.
          </p>
        </div>

        {/* Graduating Tamu Leadership Trio: Alvin (CEO), Farid (General Manager), Joel (HR) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-16">
          {GRADUATING_TEAM.map((member) => (
            <article
              key={member.id}
              className="rounded-3xl bg-white border border-emerald-200/80 shadow-lg shadow-emerald-950/5 overflow-hidden flex flex-col hover:-translate-y-1 transition-all duration-300"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-emerald-100">
                <img
                  src={member.avatar}
                  onError={(e) => {
                    if (member.fallbackAvatar && e.currentTarget.src !== member.fallbackAvatar) {
                      e.currentTarget.src = member.fallbackAvatar;
                    }
                  }}
                  alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h2 className="text-2xl font-black text-slate-900">{member.name}</h2>
                <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>

        {/* Tribute to All Other Members of Class of 2026 */}
        <section className="rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-800 text-white shadow-xl shadow-emerald-950/15 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 min-h-[280px] sm:min-h-[360px]">
            <img
              src="/images/optimized/5.jpg"
              onError={(e) => {
                e.currentTarget.src = '/images/5.jpeg';
              }}
              alt="Class of 2026 Graduates"
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-black mb-4">
              To Every Member of the Class of 2026
            </h2>
            <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed mb-7">
              From Tamu Billing System to every friend, classmate, and scholar graduating in the
              Class of 2026 — thank you for every shared memory, late-night study session, and
              milestone. Explore all your graduation photos inside our dedicated Gallery.
            </p>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="px-7 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-900 font-bold text-sm inline-flex items-center gap-2.5 transition-colors"
              >
                <i className="fa-solid fa-images text-emerald-600" aria-hidden="true" />
                <span>Open Class of 2026 Gallery</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
