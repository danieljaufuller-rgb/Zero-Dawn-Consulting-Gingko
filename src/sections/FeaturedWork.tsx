import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Tribe41 Gym',
    description: 'Community-focused lifestyle brand site',
    image: '/images/project-tribe41-actual.png',
    url: 'https://www.tribe41northmead.com/',
  },
  {
    title: 'Ventara Dark',
    description: 'Premium dark-mode brand experience',
    image: '/images/project-ventara-dark-actual.png',
    url: 'https://ventara-website-black.pages.dev/',
  },
  {
    title: 'Ventara Concept',
    description: 'Experimental layout pushing visual boundaries',
    image: '/images/project-ventara-concept-actual.png',
    url: 'https://ventara-concept3.pages.dev/',
  },
  {
    title: 'Ymax Skills',
    description: 'Educational platform with dynamic content',
    image: '/images/project-ymax-actual.png',
    url: 'https://ymax-skills-site.pages.dev/',
  },
];

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Entrance animation
  useEffect(() => {
    if (!sectionRef.current || !headerRef.current) return;

    gsap.fromTo(
      headerRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setActiveIndex(index);
      setTimeout(() => setIsTransitioning(false), 500);
    },
    [isTransitioning]
  );

  const goNext = useCallback(() => {
    goTo((activeIndex + 1) % projects.length);
  }, [activeIndex, goTo]);

  const goPrev = useCallback(() => {
    goTo((activeIndex - 1 + projects.length) % projects.length);
  }, [activeIndex, goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  const getCardStyle = (index: number): React.CSSProperties => {
    const diff = index - activeIndex;
    const total = projects.length;

    // Handle wrap-around for circular feel
    let normalizedDiff = diff;
    if (diff > total / 2) normalizedDiff = diff - total;
    if (diff < -total / 2) normalizedDiff = diff + total;

    if (normalizedDiff === 0) {
      // Center card
      return {
        transform: 'translateX(-50%) translateZ(0) rotateY(0deg) scale(1)',
        opacity: 1,
        zIndex: 10,
        filter: 'brightness(1)',
      };
    } else if (normalizedDiff === -1 || (normalizedDiff === total - 1)) {
      // Left card
      return {
        transform: 'translateX(-130%) translateZ(-100px) rotateY(35deg) scale(0.82)',
        opacity: 0.35,
        zIndex: 5,
        filter: 'brightness(0.5)',
      };
    } else if (normalizedDiff === 1 || (normalizedDiff === -(total - 1))) {
      // Right card
      return {
        transform: 'translateX(30%) translateZ(-100px) rotateY(-35deg) scale(0.82)',
        opacity: 0.35,
        zIndex: 5,
        filter: 'brightness(0.5)',
      };
    } else {
      // Hidden
      return {
        transform: 'translateX(-50%) translateZ(-300px) rotateY(0deg) scale(0.5)',
        opacity: 0,
        zIndex: 0,
        filter: 'brightness(0.3)',
      };
    }
  };

  const currentProject = projects[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        backgroundColor: 'var(--bg-secondary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      {/* Header */}
      <div ref={headerRef} className="container-main mb-16 opacity-0">
        <span className="label-style block mb-5">Selected Work</span>
        <h2
          className="font-['Playfair_Display'] text-[clamp(36px,5vw,72px)] text-[var(--text-primary)] mb-4"
          style={{ lineHeight: 1.1, letterSpacing: '-0.01em' }}
        >
          Featured Projects
        </h2>
        <p
          className="text-[var(--text-secondary)] max-w-[560px]"
          style={{ lineHeight: 1.7 }}
        >
          A curated showcase of capabilities, transforming business challenges
          into design solutions.
        </p>
      </div>

      {/* 3D Carousel */}
      <div className="relative w-full" style={{ perspective: '1200px' }}>
        {/* Cards Container */}
        <div
          className="relative w-full flex items-center justify-center"
          style={{ height: '55vh', minHeight: '400px' }}
        >
          <div
            className="relative w-full h-full"
            style={{
              transformStyle: 'preserve-3d',
              perspective: '1200px',
            }}
          >
            {projects.map((project, index) => (
              <a
                key={index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-1/2 left-1/2 block transition-all duration-500 ease-out"
                style={{
                  width: '50vw',
                  maxWidth: '700px',
                  transformOrigin: 'center center',
                  marginTop: '-20vh',
                  ...getCardStyle(index),
                }}
              >
                <div
                  className="w-full overflow-hidden rounded-sm"
                  style={{
                    aspectRatio: '16/10',
                    boxShadow:
                      index === activeIndex
                        ? '0 30px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(245,240,232,0.06)'
                        : '0 10px 30px rgba(0,0,0,0.4)',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={goPrev}
            className="absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              backgroundColor: 'rgba(10,10,10,0.6)',
              border: '1px solid var(--border-subtle)',
              backdropFilter: 'blur(10px)',
            }}
            aria-label="Previous project"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="1.5"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              backgroundColor: 'rgba(10,10,10,0.6)',
              border: '1px solid var(--border-subtle)',
              backdropFilter: 'blur(10px)',
            }}
            aria-label="Next project"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--text-primary)"
              strokeWidth="1.5"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Project Info */}
        <div className="container-main mt-12">
          <div className="flex flex-col items-center text-center">
            <h3
              className="font-['Playfair_Display'] text-[clamp(28px,3.5vw,48px)] text-[var(--text-primary)] mb-2 transition-all duration-400"
              style={{ lineHeight: 1.2 }}
              key={`title-${activeIndex}`}
            >
              {currentProject.title}
            </h3>
            <p
              className="text-[var(--text-secondary)] mb-6 transition-all duration-400"
              style={{ lineHeight: 1.6 }}
              key={`desc-${activeIndex}`}
            >
              {currentProject.description}
            </p>
            <a
              href={currentProject.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[13px] font-medium tracking-[0.12em] uppercase transition-colors duration-300 hover:text-[var(--accent-gold)]"
              style={{ color: 'var(--accent-gold)' }}
              key={`link-${activeIndex}`}
            >
              VIEW LIVE SITE
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Dot Indicators + Counter */}
          <div className="flex flex-col items-center mt-10 gap-4">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: index === activeIndex ? '32px' : '8px',
                    height: '8px',
                    backgroundColor:
                      index === activeIndex
                        ? 'var(--accent-gold)'
                        : 'var(--border-subtle)',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>

            {/* Counter */}
            <span
              className="font-['Inter'] text-xs tracking-[0.15em] text-[var(--text-secondary)]"
            >
              {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
