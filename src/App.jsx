import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ArcadeProvider } from './context/ArcadeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AchievementToasts, TrophyModal } from './components/AchievementToast';
import Home from './pages/Home';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetail from './pages/ProjectDetail';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <ArcadeProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="paper-grain" aria-hidden="true" />
      <div className="crt-overlay" aria-hidden="true" />
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<ProjectDetail />} />
        </Routes>
      </main>
      <Footer />
      <AchievementToasts />
      <TrophyModal />
    </ArcadeProvider>
  );
}

export default App;
