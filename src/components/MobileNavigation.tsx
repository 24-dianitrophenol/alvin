import { Sparkles, Image } from 'lucide-react';

interface MobileNavigationProps {
  currentPage: 'congratulations' | 'photos';
  setCurrentPage: (page: 'congratulations' | 'photos') => void;
}

export default function MobileNavigation({ currentPage, setCurrentPage }: MobileNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-[9999] bg-gradient-to-r from-orange-500 to-rose-500 md:hidden pb-safe shadow-[0_-4px_20px_rgba(244,63,94,0.3)] touch-none">
      <div className="flex justify-around items-center h-[80px]">
        {/* Navigation Rail Item */}
        <button
          onClick={() => setCurrentPage('congratulations')}
          className="flex flex-col items-center gap-1 group w-full"
        >
          <div className={`
             flex items-center justify-center w-16 h-8 rounded-full transition-all duration-300
             ${currentPage === 'congratulations' ? 'bg-white text-orange-600' : 'bg-transparent text-white/70'}
          `}>
             <Sparkles 
                size={24} 
             />
          </div>
          <span className={`text-xs font-medium transition-colors duration-300 ${currentPage === 'congratulations' ? 'text-white font-bold' : 'text-white/70'}`}>
            Congratulations
          </span>
        </button>

        {/* Navigation Rail Item */}
        <button
          onClick={() => setCurrentPage('photos')}
          className="flex flex-col items-center gap-1 group w-full"
        >
          <div className={`
             flex items-center justify-center w-16 h-8 rounded-full transition-all duration-300
             ${currentPage === 'photos' ? 'bg-white text-rose-600' : 'bg-transparent text-white/70'}
          `}>
             <Image 
                size={24} 
             />
          </div>
          <span className={`text-xs font-medium transition-colors duration-300 ${currentPage === 'photos' ? 'text-white font-bold' : 'text-white/70'}`}>
            Photos
          </span>
        </button>

      </div>
    </div>
  );
}
