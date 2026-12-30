import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { WebNetworkCanvas } from './components/WebNetworkCanvas';
import { About } from './pages/About/About';
import { Contact } from './pages/Contact/Contact';
import { Education } from './pages/Education/Education';
import { Experience } from './pages/Experience/Experience';
import { Home } from './pages/Home/Home';
import {
  ColdForgePage,
  FinShieldPage,
  ManuscriptLensPage,
} from './pages/ProjectDetail/ProjectDetail';
import { Projects } from './pages/Projects/Projects';
import { Research } from './pages/Research/Research';
import { Resume } from './pages/Resume/Resume';
import { Skills } from './pages/Skills/Skills';

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {isHome && <WebNetworkCanvas />}
      <Navbar />
      <main className="relative z-10 flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          <PageTransition key={location.pathname}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/finshield" element={<FinShieldPage />} />
              <Route path="/projects/manuscriptlens" element={<ManuscriptLensPage />} />
              <Route path="/projects/coldforge" element={<ColdForgePage />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/research" element={<Research />} />
              <Route path="/education" element={<Education />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <CustomCursor />
      <AnimatedRoutes />
    </BrowserRouter>
  );
};

export default App;
