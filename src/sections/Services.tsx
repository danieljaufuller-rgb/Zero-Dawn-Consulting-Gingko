import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    num: '01',
    title: 'Web Design',
    body: "Creating digital sites that are architectural stories: beautifully crafted, converting visitors into believers. Every site is a bespoke digital experience tailored to each brand's DNA.",
    bullets: [
      'Strategic Structure',
      'Architectural Storytelling',
      'Responsive Craftsmanship',
      'Performance-Optimized Code',
      'SEO-Conscious Architecture',
    ],
    image: '/images/service-web-design.jpg',
    reverse: false,
  },
  {
    num: '02',
    title: 'UX/UI Design',
    body: 'The intersection of empathy and engineering. We craft intuitive interfaces by mapping user journeys and validating decisions through research.',
    bullets: [
      'Human-Centered Methodology',
      'Intuitive First Touch',
      'Research-Validated Decisions',
      'Seamless Interaction',
    ],
    image: '/images/service-ux-ui.jpg',
    reverse: true,
    roiNote: 'Every $1 invested in UX returns $100.',
  },
  {
    num: '03',
    title: 'Workflow Automations',
    body: 'Invisible systems that eliminate repetitive work, connecting tools to give teams time back. Automated lead nurturing, onboarding, and reporting feel like magic because complexity is hidden.',
    bullets: ['Lead Nurturing', 'Client Onboarding', 'Project Handoffs'],
    image: '/images/service-automation.jpg',
    reverse: false,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const triggers: ScrollTrigger[] = [];

    if (headerRef.current) {
      const st = ScrollTrigger.create({
        trigger: headerRef.current,
        start: 'top 75%',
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

    blocksRef.current.forEach((block) => {
      if (!block) return;
      const textCol = block.querySelector('.service-text');
      const imgCol = block.querySelector('.service-image');

      const st = ScrollTrigger.create({
        trigger: block,
        start: 'top 75%',
        onEnter: () => {
          if (textCol) {
            gsap.fromTo(
              textCol,
              { x: block.classList.contains('service-reverse') ? 50 : -50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
            );
          }
          if (imgCol) {
            gsap.fromTo(
              imgCol,
              { x: block.classList.contains('service-reverse') ? -50 : 50, opacity: 0 },
              { x: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.15 }
            );
          }
        },
        once: true,
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-24 opacity-0">
          <span className="label-style block mb-5">What We Do</span>
          <h2
            className="font-['Playfair_Display'] text-[clamp(36px,5vw,72px)] text-[var(--text-primary)]"
            style={{ lineHeight: 1.1, letterSpacing: '-0.01em' }}
          >
            Services Crafted With Intent
          </h2>
        </div>

        {/* Service Blocks */}
        <div className="flex flex-col" style={{ gap: 'var(--space-2xl)' }}>
          {services.map((service, index) => (
            <div
              key={service.num}
              ref={(el) => { blocksRef.current[index] = el; }}
              className={`flex flex-col ${service.reverse ? 'lg:flex-row-reverse service-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}
            >
              {/* Image */}
              <div className="service-image lg:w-1/2 opacity-0 overflow-hidden" style={{ border: '1px solid var(--border-subtle)' }}>
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full aspect-[16/10] object-cover transition-all duration-[600ms] hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              {/* Text */}
              <div className="service-text lg:w-1/2 opacity-0">
                <span
                  className="font-['Playfair_Display'] text-sm block mb-3"
                  style={{ color: 'var(--accent-gold-dim)' }}
                >
                  {service.num}
                </span>
                <h3
                  className="font-['Playfair_Display'] text-[clamp(24px,3vw,40px)] text-[var(--text-primary)] mb-5"
                  style={{ lineHeight: 1.2 }}
                >
                  {service.title}
                </h3>
                <p
                  className="text-[var(--text-secondary)] mb-5"
                  style={{ lineHeight: 1.7 }}
                >
                  {service.body}
                </p>
                <div className="flex flex-wrap gap-x-2 gap-y-1">
                  {service.bullets.map((bullet, i) => (
                    <span key={i} className="text-[13px] text-[var(--text-secondary)]">
                      {bullet}
                      {i < service.bullets.length - 1 && (
                        <span className="mx-2 text-[var(--text-secondary)] opacity-40">·</span>
                      )}
                    </span>
                  ))}
                </div>
                {service.roiNote && (
                  <p
                    className="mt-4 italic text-[13px]"
                    style={{ color: 'var(--accent-gold-dim)' }}
                  >
                    {service.roiNote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
