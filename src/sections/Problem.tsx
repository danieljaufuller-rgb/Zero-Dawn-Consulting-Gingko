import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Problem() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !leftRef.current || !rightRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 75%',
        toggleActions: 'play none none none',
      },
    });

    tl.fromTo(
      leftRef.current,
      { x: -40, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    );
    tl.fromTo(
      rightRef.current,
      { x: 40, opacity: 0 },
      { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
      '-=0.85'
    );

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="problem"
      className="w-full"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column */}
          <div ref={leftRef} className="lg:w-[45%]">
            <span className="label-style block mb-6">The Problem</span>
            <h2
              className="font-['Playfair_Display'] text-[clamp(32px,4vw,56px)] text-[var(--text-primary)]"
              style={{ lineHeight: 1.15, letterSpacing: '-0.01em' }}
            >
              Most digital experiences are forgotten.
            </h2>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="lg:w-[55%] flex items-end">
            <div className="max-w-[480px]">
              <p className="text-[var(--text-secondary)]" style={{ lineHeight: 1.7 }}>
                Cluttered websites, frustrating interfaces, and manual processes drain
                teams and alienate users. Zero Dawn Consulting sees the pain of
                mediocrity — and exists to create the cure.
              </p>
              <div
                className="mt-6 w-[60px] h-[1px]"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
