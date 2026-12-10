import { NAV_LINKS, type PageView } from '../data/celebrationData';

interface MobileNavigationProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export default function MobileNavigation({ currentPage, onNavigate }: MobileNavigationProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed bottom-0 left-0 right-0 z-[999] bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-700 md:hidden pb-safe shadow-[0_-4px_24px_rgba(6,78,59,0.28)]"
    >
      <div className="grid grid-cols-5 h-16 px-1.5 items-center">
        {NAV_LINKS.map((link) => {
          const isActive = currentPage === link.id;
          return (
            <button
              key={link.id}
              type="button"
              onClick={() => onNavigate(link.id)}
              className={`mx-0.5 py-2.5 rounded-full text-xs transition-all duration-200 ${
                isActive
                  ? 'bg-white text-emerald-800 font-bold shadow-sm'
                  : 'text-emerald-50/90 font-medium hover:text-white'
              }`}
            >
              {link.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
