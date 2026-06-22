import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  lenisRef: React.MutableRefObject<any>;
}

export default function Footer({ lenisRef }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!footerRef.current) return;

    gsap.fromTo(
      footerRef.current,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.6,
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const handleTopClick = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="w-full opacity-0"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        height: '80px',
      }}
    >
      <div className="container-main h-full flex items-center justify-between">
        {/* Logo */}
        <span
          className="font-['Inter'] text-xs font-medium tracking-[0.15em] text-[var(--text-secondary)] uppercase"
        >
          ZERO DAWN
        </span>

        {/* Copyright */}
        <span className="font-['Inter'] text-xs text-[var(--text-secondary)]">
          &copy; 2025 Zero Dawn Consulting. All rights reserved.
        </span>

        {/* Back to Top */}
        <button
          onClick={handleTopClick}
          className="flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition-colors duration-300"
        >
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 15l-6-6-6 6" />
          </svg>
          <span className="font-['Inter'] text-xs">Top</span>
        </button>
      </div>
    </footer>
  );
}
