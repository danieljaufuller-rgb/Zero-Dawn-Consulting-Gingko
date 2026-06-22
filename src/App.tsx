import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/Navigation';
import FixedCTA from './components/FixedCTA';
import Hero from './sections/Hero';
import Problem from './sections/Problem';
import Philosophy from './sections/Philosophy';
import Services from './sections/Services';
import Process from './sections/Process';
import Results from './sections/Results';
import FeaturedWork from './sections/FeaturedWork';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove((time) => {
        lenis.raf(time * 1000);
      });
    };
  }, []);

  return (
    <div className="relative">
      <Navigation lenisRef={lenisRef as React.MutableRefObject<any>} />
      <FixedCTA lenisRef={lenisRef as React.MutableRefObject<any>} />

      <main>
        <Hero />
        <Problem />
        <Philosophy />
        <Services />
        <Process />
        <Results />
        <FeaturedWork />
        <Contact />
      </main>

      <Footer lenisRef={lenisRef as React.MutableRefObject<any>} />
    </div>
  );
}
