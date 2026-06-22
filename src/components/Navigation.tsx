import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface NavigationProps {
  lenisRef: React.MutableRefObject<any>;
}

const navItems = [
  { label: 'Philosophy', target: '#philosophy' },
  { label: 'Services', target: '#services' },
  { label: 'Process', target: '#process' },
  { label: 'Work', target: '#work' },
  { label: 'Contact', target: '#contact' },
];

export default function Navigation({ lenisRef }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    if (!overlayRef.current || !itemsRef.current) return;

    const items = itemsRef.current.querySelectorAll('.nav-item');

    if (isOpen) {
      if (lenisRef.current) lenisRef.current.stop();
      document.body.style.overflow = 'hidden';

      const tl = gsap.timeline();
      tl.to(overlayRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: 'power2.out',
        onStart: () => {
          if (overlayRef.current) overlayRef.current.style.pointerEvents = 'auto';
        },
      });
      tl.fromTo(
        items,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.08, duration: 0.6, ease: 'power3.out' },
        '-=0.2'
      );
      tlRef.current = tl;
    } else {
      if (lenisRef.current) lenisRef.current.start();
      document.body.style.overflow = '';

      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          onComplete: () => {
            if (overlayRef.current) overlayRef.current.style.pointerEvents = 'none';
          },
        });
      }
    }

    return () => {
      if (tlRef.current) tlRef.current.kill();
    };
  }, [isOpen, lenisRef]);

  const handleNavClick = (target: string) => {
    setIsOpen(false);
    setTimeout(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.2 });
      }
    }, 350);
  };

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-8 right-8 z-[200] w-6 h-6 flex flex-col justify-center items-center gap-[5px] group"
        aria-label="Toggle menu"
      >
        <span
          className={`block w-6 h-[1.5px] transition-all duration-300 ${
            isOpen
              ? 'bg-[var(--text-primary)] rotate-45 translate-y-[3.25px]'
              : 'bg-[var(--text-primary)] group-hover:bg-[var(--accent-gold)]'
          }`}
        />
        <span
          className={`block h-[1.5px] transition-all duration-300 ${
            isOpen
              ? 'bg-[var(--text-primary)] -rotate-45 -translate-y-[3.25px] w-6'
              : 'bg-[var(--text-primary)] w-6 group-hover:w-5 group-hover:bg-[var(--accent-gold)]'
          }`}
        />
      </button>

      {/* Full-screen Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[150] opacity-0 pointer-events-none"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        {/* Noise texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Logo */}
        <div className="absolute top-8 left-8 flex items-center gap-2">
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

        {/* Navigation Items */}
        <div
          ref={itemsRef}
          className="flex flex-col justify-center h-full pl-[20%]"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.target)}
              className="nav-item text-left group py-3"
            >
              <span
                className="font-['Playfair_Display'] text-[clamp(36px,5vw,64px)] text-[var(--text-primary)] transition-all duration-400 group-hover:text-[var(--accent-gold)] group-hover:translate-x-3 inline-block"
                style={{ lineHeight: 1.1 }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Social Links */}
        <div className="absolute bottom-8 left-8 flex gap-6">
          <span className="font-['Inter'] text-xs font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase cursor-pointer hover:text-[var(--accent-gold)] transition-colors duration-300">
            LinkedIn
          </span>
          <span className="font-['Inter'] text-xs font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase cursor-pointer hover:text-[var(--accent-gold)] transition-colors duration-300">
            Instagram
          </span>
        </div>
      </div>
    </>
  );
}
