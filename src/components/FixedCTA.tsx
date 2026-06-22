interface FixedCTAProps {
  lenisRef: React.MutableRefObject<any>;
}

export default function FixedCTA({ lenisRef }: FixedCTAProps) {
  const handleClick = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#contact', { duration: 1.2 });
    }
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-8 right-8 z-[100] px-6 py-3 text-[13px] font-medium tracking-[0.12em] uppercase transition-all duration-300 hover:shadow-[0_4px_20px_rgba(201,168,76,0.3)]"
      style={{
        backgroundColor: 'var(--accent-gold)',
        color: 'var(--bg-primary)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = '#D4B55A';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
      }}
    >
      Commence a Project
    </button>
  );
}
