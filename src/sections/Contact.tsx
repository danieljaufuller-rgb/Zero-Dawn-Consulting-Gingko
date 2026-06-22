import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const [formState, setFormState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  useEffect(() => {
    if (!sectionRef.current) return;

    const triggers: ScrollTrigger[] = [];

    if (leftRef.current) {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            leftRef.current,
            { x: -40, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }
          );
        },
        once: true,
      });
      triggers.push(st);
    }

    if (rightRef.current) {
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            rightRef.current,
            { x: 40, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, delay: 0.15, ease: 'power3.out' }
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');

    // Create mailto link
    const subject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\n\nMessage:\n${formData.message}`
    );

    setTimeout(() => {
      window.location.href = `mailto:daniel@zerodawnconsulting.com?subject=${subject}&body=${body}`;
      setFormState('sent');
      setTimeout(() => setFormState('idle'), 3000);
    }, 800);
  };

  const inputClass =
    'w-full bg-transparent border-0 border-b text-[var(--text-primary)] font-[Inter] text-[clamp(15px,1.2vw,18px)] py-3 outline-none transition-colors duration-300 focus:border-[var(--accent-gold)] placeholder:text-[var(--text-secondary)] placeholder:opacity-50';

  const borderStyle = { borderBottomWidth: '1px', borderBottomColor: 'var(--border-subtle)' };

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        backgroundColor: 'var(--bg-primary)',
        paddingTop: 'var(--space-3xl)',
        paddingBottom: 'var(--space-3xl)',
      }}
    >
      <div className="container-main">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          {/* Left Column - Info */}
          <div ref={leftRef} className="lg:w-[45%] opacity-0">
            <span className="label-style block mb-5">Let's Build</span>
            <h2
              className="font-['Playfair_Display'] text-[clamp(36px,5vw,72px)] text-[var(--text-primary)] mb-4"
              style={{ lineHeight: 1.1, letterSpacing: '-0.01em' }}
            >
              Something Extraordinary
            </h2>
            <p className="text-[var(--text-secondary)] mb-10" style={{ lineHeight: 1.7 }}>
              A simple conversation is all it takes to start.
            </p>

            {/* Contact Details */}
            <div className="flex flex-col gap-6 mb-10">
              {/* Phone */}
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold-dim)" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <a
                  href="tel:+61422196311"
                  className="text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors duration-300"
                >
                  +61 422 196 311
                </a>
              </div>

              {/* Location */}
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold-dim)" strokeWidth="1.5">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-[var(--text-primary)]">
                  Suite 2 L3 13-15 Wentworth Ave, Sydney, NSW, 2000
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold-dim)" strokeWidth="1.5">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <a
                  href="mailto:daniel@zerodawnconsulting.com"
                  className="text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors duration-300"
                >
                  daniel@zerodawnconsulting.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-6">
              <span className="font-['Inter'] text-xs font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase cursor-pointer hover:text-[var(--accent-gold)] transition-colors duration-300 flex items-center gap-1">
                LinkedIn
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
              <a
                href="https://www.instagram.com/zero_dawn_consulting/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-['Inter'] text-xs font-medium tracking-[0.1em] text-[var(--text-secondary)] uppercase cursor-pointer hover:text-[var(--accent-gold)] transition-colors duration-300 flex items-center gap-1"
              >
                Instagram
                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column - Form */}
          <div ref={rightRef} className="lg:w-[55%] opacity-0">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div>
                <input
                  type="text"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClass}
                  style={borderStyle}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                  style={borderStyle}
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Company (optional)"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className={inputClass}
                  style={borderStyle}
                />
              </div>
              <div>
                <textarea
                  placeholder="Message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClass} resize-none`}
                  style={borderStyle}
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={formState !== 'idle'}
                  className="px-10 py-3.5 text-[13px] font-medium tracking-[0.12em] uppercase transition-all duration-400"
                  style={{
                    background: 'transparent',
                    border: '1px solid var(--accent-gold)',
                    color: 'var(--accent-gold)',
                  }}
                  onMouseEnter={(e) => {
                    if (formState !== 'idle') return;
                    e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
                    e.currentTarget.style.color = 'var(--bg-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--accent-gold)';
                  }}
                >
                  {formState === 'idle' && 'Send Message'}
                  {formState === 'sending' && 'Sending...'}
                  {formState === 'sent' && 'Message Sent'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
