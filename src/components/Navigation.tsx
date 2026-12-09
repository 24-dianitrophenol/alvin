import { Sparkles, Image } from 'lucide-react';

interface NavigationProps {
  currentPage: 'congratulations' | 'photos';
  setCurrentPage: (page: 'congratulations' | 'photos') => void;
}

export default function Navigation({ currentPage, setCurrentPage }: NavigationProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 via-rose-600 to-amber-600 bg-clip-text text-transparent">
            Celebrating Engineer Watmon
          </h1>
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => setCurrentPage('congratulations')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentPage === 'congratulations'
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Sparkles size={20} />
              Congratulations
            </button>
            <button
              onClick={() => setCurrentPage('photos')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                currentPage === 'photos'
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Image size={20} />
              Photos
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
