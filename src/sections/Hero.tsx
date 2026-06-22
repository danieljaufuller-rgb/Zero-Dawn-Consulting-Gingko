import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Logo fade in
    if (logoRef.current) {
      tl.fromTo(
        logoRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        0.3
      );
    }

    // Headline words stagger
    if (headlineRef.current) {
      const words = headlineRef.current.querySelectorAll('.hero-word');
      tl.fromTo(
        words,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.12, duration: 1.2, ease: 'power3.out' },
        0.6
      );
    }

    // Subtitle and rule
    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out' },
        1.4
      );
    }

    // Scroll cue
    if (scrollCueRef.current) {
      tl.fromTo(
        scrollCueRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out' },
        2.0
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-[100dvh] overflow-hidden flex items-center justify-center"
    >
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      >
        <source src="/videos/hero-ginkgo.mp4" type="video/mp4" />
      </video>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.6) 70%, rgba(10,10,10,1) 100%)',
        }}
      />

      {/* Logo (top-left) */}
      <div
        ref={logoRef}
        className="absolute top-8 left-8 opacity-0 flex items-center gap-2"
        style={{ zIndex: 10 }}
      >
        <span
          className="font-['Inter'] text-[18px] font-semibold tracking-[0.12em] text-[var(--text-primary)] uppercase"
        >
          ZERO DAWN
        </span>
        <span
          className="text-[var(--accent-gold)]"
          style={{ fontSize: '14px', lineHeight: 1 }}
        >
          &#10022;
        </span>
      </div>

      {/* Center Content */}
      <div className="relative text-center px-6" style={{ zIndex: 10 }}>
        <h1
          ref={headlineRef}
          className="font-['Playfair_Display'] text-[clamp(48px,8vw,120px)] tracking-[-0.02em] leading-none text-[var(--text-primary)]"
          style={{ textShadow: '0 0 80px rgba(10,10,10,0.5)' }}
        >
          <span className="hero-word inline-block">Artistry</span>{' '}
          <span className="hero-word inline-block">in</span>{' '}
          <span className="hero-word inline-block gold-gradient-text">Motion</span>
        </h1>

        <div ref={subtitleRef} className="mt-8 opacity-0">
          <div className="w-10 h-[1px] bg-[var(--accent-gold)] mx-auto mb-5" />
          <p
            className="font-['Inter'] text-[clamp(15px,1.4vw,20px)] tracking-[0.08em] text-[var(--text-primary)]"
            style={{ lineHeight: 1.5 }}
          >
            Where premium digital experiences take shape.
          </p>
        </div>
      </div>

      {/* Scroll Cue (bottom-right) */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-0"
        style={{ zIndex: 10 }}
      >
        <span className="font-['Inter'] text-xs tracking-[0.1em] text-[var(--text-secondary)]">
          Scroll to discover
        </span>
        <svg
          width="12"
          height="20"
          viewBox="0 0 12 20"
          fill="none"
          className="text-[var(--text-secondary)]"
        >
          <path
            d="M6 0v18m0 0l5-5m-5 5l-5-5"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </section>
  );
}
