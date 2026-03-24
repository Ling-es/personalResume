import React, { useEffect } from 'react';
import BentoGrid from './components/BentoGrid.jsx';
import LandingPage from './components/LandingPage.jsx';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const App = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  const isResume = window.location.hash === '#resume';

  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-8 md:px-8 md:py-12">
      {isResume ? <BentoGrid /> : <LandingPage />}
    </div>
  );
};

export default App;
