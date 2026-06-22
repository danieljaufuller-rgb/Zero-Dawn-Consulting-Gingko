import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Results() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);
  const rafRef = useRef<number>(0);

  // Animated canvas - flowing golden geometry
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;

    let w = 0;
    let h = 0;
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      life: number;
      maxLife: number;
    }> = [];

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * Math.min(window.devicePixelRatio, 2);
      canvas.height = h * Math.min(window.devicePixelRatio, 2);
      ctx.scale(Math.min(window.devicePixelRatio, 2), Math.min(window.devicePixelRatio, 2));
    };
    resize();
    window.addEventListener('resize', resize);

    const createParticle = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.6 + 0.2,
      life: 0,
      maxLife: Math.random() * 400 + 200,
    });

    for (let i = 0; i < 60; i++) {
      particles.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(201, 168, 76, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.life > p.maxLife || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          particles[i] = createParticle();
          continue;
        }

        const lifeAlpha = Math.sin((p.life / p.maxLife) * Math.PI) * p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${lifeAlpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Entrance animation
  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return;

    const items = contentRef.current.querySelectorAll('.animate-item');

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 70%',
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: 'power3.out' }
        );
      },
      once: true,
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craft"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Left - Animated Canvas */}
          <div className="lg:w-1/2 relative" style={{ height: '400px' }}>
            <canvas
              ref={canvasRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
              }}
            />
            {/* Center badge */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="animate-item w-24 h-24 rounded-full flex items-center justify-center opacity-0"
                style={{
                  border: '1px solid var(--accent-gold)',
                  backgroundColor: 'rgba(201, 168, 76, 0.05)',
                }}
              >
                <span
                  className="font-['Playfair_Display'] text-2xl gold-gradient-text"
                  style={{ letterSpacing: '-0.02em' }}
                >
                  ZD
                </span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="lg:w-1/2">
            <span className="animate-item label-style block mb-5 opacity-0">
              Our Craft
            </span>
            <h2
              className="animate-item font-['Playfair_Display'] text-[clamp(32px,4vw,56px)] text-[var(--text-primary)] mb-5 opacity-0"
              style={{ lineHeight: 1.15, letterSpacing: '-0.01em' }}
            >
              Design Scripted With Impact
            </h2>
            <p
              className="animate-item text-[var(--text-secondary)] mb-8 opacity-0"
              style={{ lineHeight: 1.7 }}
            >
              Every line of code is a design decision. We architect digital
              experiences where precision engineering meets visual storytelling —
              creating systems that don&apos;t just function, they resonate.
            </p>

            {/* Feature blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="animate-item opacity-0">
                <div
                  className="w-8 h-[1px] mb-3"
                  style={{ backgroundColor: 'var(--accent-gold)' }}
                />
                <h4 className="font-['Inter'] text-sm font-medium tracking-[0.1em] uppercase text-[var(--text-primary)] mb-2">
                  Bespoke Architecture
                </h4>
                <p className="text-[13px] text-[var(--text-secondary)]" style={{ lineHeight: 1.6 }}>
                  Custom-built frameworks tailored to each brand&apos;s DNA, not templates.
                </p>
              </div>
              <div className="animate-item opacity-0">
                <div
                  className="w-8 h-[1px] mb-3"
                  style={{ backgroundColor: 'var(--accent-gold)' }}
                />
                <h4 className="font-['Inter'] text-sm font-medium tracking-[0.1em] uppercase text-[var(--text-primary)] mb-2">
                  Motion Systems
                </h4>
                <p className="text-[13px] text-[var(--text-secondary)]" style={{ lineHeight: 1.6 }}>
                  Deliberate animation that guides attention and creates emotional connection.
                </p>
              </div>
              <div className="animate-item opacity-0">
                <div
                  className="w-8 h-[1px] mb-3"
                  style={{ backgroundColor: 'var(--accent-gold)' }}
                />
                <h4 className="font-['Inter'] text-sm font-medium tracking-[0.1em] uppercase text-[var(--text-primary)] mb-2">
                  Visual Engineering
                </h4>
                <p className="text-[13px] text-[var(--text-secondary)]" style={{ lineHeight: 1.6 }}>
                  Shader effects, generative art, and interactive surfaces that captivate.
                </p>
              </div>
              <div className="animate-item opacity-0">
                <div
                  className="w-8 h-[1px] mb-3"
                  style={{ backgroundColor: 'var(--accent-gold)' }}
                />
                <h4 className="font-['Inter'] text-sm font-medium tracking-[0.1em] uppercase text-[var(--text-primary)] mb-2">
                  Impact Metrics
                </h4>
                <p className="text-[13px] text-[var(--text-secondary)]" style={{ lineHeight: 1.6 }}>
                  Performance-optimized delivery that converts visitors into believers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
