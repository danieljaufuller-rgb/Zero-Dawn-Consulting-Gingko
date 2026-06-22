import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    num: '01',
    title: 'Clarity',
    body: 'Stripping away complexity to reveal pure intent. Every decision serves a purpose.',
  },
  {
    num: '02',
    title: 'Precision',
    body: 'Craftsmanship where beauty meets function. Pixel-perfect attention to detail.',
  },
  {
    num: '03',
    title: 'Impact',
    body: 'Design and automation that converts visitors into believers. Results that matter.',
  },
];

export default function Philosophy() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const triggers: ScrollTrigger[] = [];

    if (headerRef.current) {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(
            headerRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(st);
    }

    if (gridRef.current) {
      const cols = gridRef.current.querySelectorAll('.pillar-col');
      const st = ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 70%',
        onEnter: () => {
          gsap.fromTo(
            cols,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, stagger: 0.15, duration: 0.9, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(st);
    }

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="philosophy"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-20 opacity-0">
          <span className="label-style block mb-5">Our Philosophy</span>
          <h2
            className="font-['Playfair_Display'] text-[clamp(36px,5vw,72px)] text-[var(--text-primary)] mb-5"
            style={{ lineHeight: 1.1, letterSpacing: '-0.01em' }}
          >
            The Power of Less
          </h2>
          <p
            className="text-[var(--text-secondary)] max-w-[560px] mx-auto"
            style={{ lineHeight: 1.7 }}
          >
            Every pixel, interaction, and automation exists to maximize human impact.
          </p>
        </div>

        {/* Three-Column Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {pillars.map((pillar) => (
            <div key={pillar.num} className="pillar-col opacity-0">
              <span
                className="font-['Playfair_Display'] text-sm block mb-3"
                style={{ color: 'var(--accent-gold-dim)' }}
              >
                {pillar.num}
              </span>
              <h3
                className="font-['Playfair_Display'] text-[clamp(24px,3vw,40px)] text-[var(--text-primary)] mb-4"
                style={{ lineHeight: 1.2 }}
              >
                {pillar.title}
              </h3>
              <div
                className="w-full h-[1px] mb-4"
                style={{ backgroundColor: 'var(--border-subtle)' }}
              />
              <p
                className="text-[13px] text-[var(--text-secondary)]"
                style={{ lineHeight: 1.6 }}
              >
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
