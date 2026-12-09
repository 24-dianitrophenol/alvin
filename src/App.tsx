import { useState } from 'react';
import CongratulationsPage from './pages/CongratulationsPage';
import PhotosPage from './pages/PhotosPage';
import Navigation from './components/Navigation';
import IntroTerminal from './components/IntroTerminal';
import MobileNavigation from './components/MobileNavigation';

function App() {
  const [currentPage, setCurrentPage] = useState<'congratulations' | 'photos'>('congratulations');
  const [showIntro, setShowIntro] = useState(true);

  if (showIntro) {
    return <IntroTerminal onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-orange-50 pb-20 md:pb-0">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <MobileNavigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 'congratulations' ? (
        <CongratulationsPage setCurrentPage={setCurrentPage} />
      ) : (
        <PhotosPage />
      )}
    </div>
  );
}

export default App;
