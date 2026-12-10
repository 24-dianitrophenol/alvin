import { NAV_LINKS, type PageView } from '../data/celebrationData';

interface NavigationProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export default function Navigation({ currentPage, onNavigate }: NavigationProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-lg border-b border-emerald-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Clean Editorial Wordmark (no icon box) */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="text-left focus:outline-none group"
        >
          <span className="block text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
            Alvin
          </span>
          <span className="block text-[11px] font-medium text-emerald-700/80 tracking-wide -mt-0.5">
            Tamu Billing System
          </span>
        </button>

        {/* Desktop Nav Links — Pure Text, Zero Icons */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-600 text-white shadow-sm'
                    : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-50/80'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Subtle Mobile Brand Note */}
        <span className="md:hidden text-xs font-semibold text-emerald-700 tracking-wide">
          Class of 2026
        </span>
      </div>
    </header>
  );
}
