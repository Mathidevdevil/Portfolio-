import React, { Suspense, lazy, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import LoadingIntro from './components/LoadingIntro';

const Projects = lazy(() => import('./components/Projects'));
const Products = lazy(() => import('./components/Products'));
const Learning = lazy(() => import('./components/Learning'));
const Skills = lazy(() => import('./components/Skills'));
const Certifications = lazy(() => import('./components/Certifications'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const INTRO_STORAGE_KEY = 'portfolio-intro-viewed';

function hasSeenIntro() {
  try {
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
  } catch {
    // ignore storage failures
  }
}

function App() {
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    return !hasSeenIntro();
  });
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!isLoading) return undefined;

    markIntroSeen();

    let finishTimer;
    const startExit = () => {
      setIsExiting(true);
      finishTimer = window.setTimeout(() => {
        setIsLoading(false);
      }, 450);
    };

    const exitTimer = window.setTimeout(startExit, 1050);

    return () => {
      window.clearTimeout(exitTimer);
      if (finishTimer) {
        window.clearTimeout(finishTimer);
      }
    };
  }, [isLoading]);

  const handleDismissIntro = () => {
    if (!isExiting) {
      markIntroSeen();
      setIsExiting(true);
      window.setTimeout(() => {
        setIsLoading(false);
      }, 450);
    }
  };

  return (
    <>
      {isLoading && (
        <LoadingIntro
          isExiting={isExiting}
          onDismiss={handleDismissIntro}
        />
      )}
      <div
        className={`portfolio-app${isLoading ? ' is-loading' : ''}`}
      >
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Navbar />
        <main id="main-content" tabIndex="-1">
          <Hero />
          <About />
          <Experience />
          <Suspense fallback={null}>
            <Projects />
            <Products />
            <Learning />
            <Skills />
            <Certifications />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}

export default App;
