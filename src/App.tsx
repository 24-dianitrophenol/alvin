import { useState, useEffect, useCallback } from 'react';
import CongratulationsPage from './pages/CongratulationsPage';
import CodePage from './pages/CodePage';
import SystemsPage from './pages/SystemsPage';
import TeamPage from './pages/TeamPage';
import PhotosPage from './pages/PhotosPage';
import Navigation from './components/Navigation';
import MobileNavigation from './components/MobileNavigation';
import IntroTerminal from './components/IntroTerminal';
import { NAV_LINKS, type PageView } from './data/celebrationData';

function getPageFromPath(pathname: string): PageView {
  const clean = pathname.replace(/\/+$/, '').toLowerCase() || '/';
  const match = NAV_LINKS.find((l) => l.path === clean);
  return match ? match.id : 'home';
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [showIntro, setShowIntro] = useState(() => window.location.pathname === '/');

  const handleNavigate = useCallback((page: PageView) => {
    setCurrentPage(page);
    const target = NAV_LINKS.find((l) => l.id === page)?.path ?? '/';
    if (window.location.pathname !== target) {
      window.history.pushState({ page }, '', target);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (showIntro) {
    return <IntroTerminal onComplete={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70">
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      <MobileNavigation currentPage={currentPage} onNavigate={handleNavigate} />

      {currentPage === 'home' && <CongratulationsPage onNavigate={handleNavigate} />}
      {currentPage === 'code' && <CodePage />}
      {currentPage === 'systems' && <SystemsPage />}
      {currentPage === 'team' && <TeamPage onNavigate={handleNavigate} />}
      {currentPage === 'gallery' && <PhotosPage />}
    </div>
  );
}

export default App;
