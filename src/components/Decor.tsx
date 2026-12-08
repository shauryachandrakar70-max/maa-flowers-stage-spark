import { useEffect, useRef, useState, type ReactNode } from 'react';

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-shell transition-all duration-700 ease-out ${
        inView ? 'reveal-visible translate-y-0 opacity-100' : 'reveal-hidden translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Mandala({ className = '' }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`flex justify-center ${className}`}>
      <svg
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
        aria-hidden="true"
        className={`text-antiquegold transition-all duration-1000 ease-out ${
          inView ? 'rotate-0 opacity-100' : 'rotate-45 opacity-0'
        }`}
      >
        <circle cx="36" cy="36" r="15" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="36" cy="36" r="24" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (i * Math.PI) / 4;
          const x1 = 36 + Math.cos(a) * 15;
          const y1 = 36 + Math.sin(a) * 15;
          const x2 = 36 + Math.cos(a) * 24;
          const y2 = 36 + Math.sin(a) * 24;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="1" />;
        })}
        <circle cx="36" cy="36" r="4" fill="currentColor" opacity="0.5" />
      </svg>
    </div>
  );
}

export function ToranDivider({ className = '' }: { className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className={`flex justify-center ${className}`} aria-hidden="true">
      <svg
        width="220"
        height="34"
        viewBox="0 0 220 34"
        fill="none"
        className={`text-antiquegold transition-all duration-1000 ${
          inView ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
        }`}
      >
        <line x1="0" y1="8" x2="220" y2="8" stroke="currentColor" strokeWidth="1" />
        {Array.from({ length: 9 }).map((_, i) => {
          const cx = 18 + i * 23;
          return (
            <g key={i}>
              <path d={`M${cx - 6} 8 Q${cx} 24 ${cx + 6} 8`} stroke="currentColor" strokeWidth="1" fill="none" />
              <circle cx={cx} cy="28" r="2.6" fill="currentColor" opacity="0.7" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function ArchFrame({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref} className="relative mx-auto w-full max-w-5xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-2 -inset-y-4 z-0 rounded-t-[48%] rounded-b-[2rem] border border-antiquegold/30 sm:-inset-x-5 md:-inset-7"
        style={{
          clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
          opacity: inView ? 1 : 0,
          transition: 'opacity 0.5s',
        }}
      >
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
          <path
            d="M4 100 V42 Q4 10 50 10 Q96 10 96 42 V100"
            stroke="currentColor"
            strokeWidth="0.6"
            className="text-antiquegold"
            style={{
              strokeDasharray: 260,
              strokeDashoffset: inView ? 0 : 260,
              transition: 'stroke-dashoffset 2.2s ease-out 0.2s',
            }}
          />
          <path
            d="M10 100 V44 Q10 16 50 16 Q90 16 90 44 V100"
            stroke="currentColor"
            strokeWidth="0.4"
            className="text-antiquegold/70"
            style={{
              strokeDasharray: 250,
              strokeDashoffset: inView ? 0 : 250,
              transition: 'stroke-dashoffset 2.6s ease-out 0.5s',
            }}
          />
          <path
            d="M4 100 V42 Q4 10 50 10 Q96 10 96 42 V100"
            pathLength={100}
            stroke="url(#archShimmer)"
            strokeWidth="1.1"
            strokeLinecap="round"
            style={{
              strokeDasharray: '12 88',
              animation: 'arch-shimmer 7s linear infinite',
              animationPlayState: inView ? 'running' : 'paused',
            }}
          />
          <defs>
            <linearGradient id="archShimmer" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
              <stop offset="50%" stopColor="#F3E5AB" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
