import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const phases = [
  {
    num: '01',
    name: 'Discover',
    desc: 'Deep immersion, user research, understanding the landscape',
  },
  {
    num: '02',
    name: 'Design',
    desc: 'Iterative creation, continuous feedback, refining the vision',
  },
  {
    num: '03',
    name: 'Build',
    desc: 'Flawless execution, pixel-perfect attention to every detail',
  },
  {
    num: '04',
    name: 'Launch',
    desc: 'Deployment \u0026 testing, ongoing optimization for lasting impact',
  },
];

export default function Process() {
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
      const items = gridRef.current.querySelectorAll('.process-item');
      const st = ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 70%',
        onEnter: () => {
          items.forEach((item, i) => {
            const num = item.querySelector('.process-num');
            const content = item.querySelector('.process-content');
            if (num) {
              gsap.fromTo(
                num,
                { opacity: 0 },
                { opacity: 0.2, duration: 0.6, delay: i * 0.12, ease: 'power2.out' }
              );
            }
            if (content) {
              gsap.fromTo(
                content,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, delay: i * 0.12 + 0.15, ease: 'power3.out' }
              );
            }
          });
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
      id="process"
      style={{
        backgroundColor: 'var(--bg-tertiary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="mb-20 opacity-0">
          <span className="label-style block mb-5">Our Process</span>
          <h2
            className="font-['Playfair_Display'] text-[clamp(36px,5vw,72px)] text-[var(--text-primary)]"
            style={{ lineHeight: 1.1, letterSpacing: '-0.01em' }}
          >
            From Discovery to Launch
          </h2>
        </div>

        {/* Process Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {phases.map((phase, index) => (
            <div key={phase.num} className="process-item relative">
              {/* Large background number */}
              <span
                className="process-num font-['Playfair_Display'] block mb-4 opacity-0"
                style={{
                  fontSize: 'clamp(60px, 10vw, 140px)',
                  lineHeight: 1,
                  color: 'var(--accent-gold-dim)',
                  letterSpacing: '-0.03em',
                }}
              >
                {phase.num}
              </span>

              {/* Content */}
              <div className="process-content opacity-0">
                <h3
                  className="font-['Playfair_Display'] text-[clamp(24px,3vw,40px)] text-[var(--text-primary)] mb-3"
                  style={{ lineHeight: 1.2 }}
                >
                  {phase.name}
                </h3>
                <p
                  className="text-[13px] text-[var(--text-secondary)]"
                  style={{ lineHeight: 1.6 }}
                >
                  {phase.desc}
                </p>
              </div>

              {/* Connecting line (not on last item) */}
              {index < phases.length - 1 && (
                <div
                  className="hidden lg:block absolute top-[20%] right-0 w-8 h-[1px]"
                  style={{
                    backgroundColor: 'var(--border-subtle)',
                    transform: 'translateX(50%)',
                  }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
