import { useEffect, useState } from 'react';

const GOLD = '#B69A68';
const LIGHT = '#F3E5AB';

function LotusMandalaSvg() {
  const petals = Array.from({ length: 12 });
  const inner = Array.from({ length: 8 });
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mandalaGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#F3E5AB" />
        </linearGradient>
      </defs>
      <g stroke="url(#mandalaGold)" strokeWidth="0.7">
        <circle cx="200" cy="200" r="40" />
        <circle cx="200" cy="200" r="60" strokeDasharray="3 5" />
        {inner.map((_, i) => {
          const a = (i * 2 * Math.PI) / 8;
          const x = 200 + Math.cos(a) * 60;
          const y = 200 + Math.sin(a) * 60;
          return <line key={i} x1="200" y1="200" x2={x} y2={y} strokeWidth="0.5" />;
        })}
        {petals.map((_, i) => {
          const a = (i * 360) / 12;
          return (
            <g key={i} transform={`rotate(${a} 200 200)`}>
              <path d="M200 140 C185 110 185 80 200 55 C215 80 215 110 200 140 Z" strokeWidth="0.8" />
              <path d="M200 132 C190 108 190 86 200 68 C210 86 210 108 200 132 Z" strokeWidth="0.4" />
            </g>
          );
        })}
        <circle cx="200" cy="200" r="150" strokeWidth="0.5" strokeDasharray="1 6" />
        {petals.map((_, i) => {
          const a = (i * 360) / 12 + 15;
          return (
            <g key={`o${i}`} transform={`rotate(${a} 200 200)`}>
              <path d="M200 40 C192 26 192 14 200 2 C208 14 208 26 200 40 Z" strokeWidth="0.5" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function LotusMandala({ className = '' }: { className?: string }) {
  const [fast, setFast] = useState(false);

  useEffect(() => {
    let idle: ReturnType<typeof setTimeout>;
    const onScroll = () => {
      setFast(true);
      clearTimeout(idle);
      idle = setTimeout(() => setFast(false), 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(idle);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-[560px] w-[560px] opacity-[0.13] ${className}`}
      style={{
        animation: `spin-cw ${fast ? 24 : 60}s linear infinite`,
      }}
    >
      <LotusMandalaSvg />
    </div>
  );
}

interface PetalSpec {
  left: number;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  color: string;
  blur: number;
  opacity: number;
}

const PETAL_COLORS = ['#C77B3A', '#B3541E', '#8E1F2F', '#F3E5AB'];

function buildPetals(): PetalSpec[] {
  return Array.from({ length: 14 }, (_, i) => ({
    left: (i * 7.3 + (i % 5) * 4.2) % 96,
    size: 12 + ((i * 5) % 12),
    delay: -((i * 6.7) % 26),
    duration: 14 + ((i * 3.7) % 12),
    drift: 30 + ((i * 17) % 60),
    color: PETAL_COLORS[i % PETAL_COLORS.length] ?? "#B69A68",
    blur: i % 4 === 0 ? 1.6 : 0,
    opacity: 0.45 + ((i % 3) * 0.15),
  }));
}

function Petal({ p }: { p: PetalSpec }) {
  return (
    <span
      className="petal"
      style={{
        left: `${p.left}%`,
        width: p.size,
        height: p.size * 0.62,
        background: `radial-gradient(ellipse at 30% 30%, ${p.color}, ${p.color}cc)`,
        borderRadius: '80% 0 80% 0',
        opacity: p.opacity,
        filter: p.blur ? `blur(${p.blur}px)` : undefined,
        animationDuration: `${p.duration}s`,
        animationDelay: `${p.delay}s`,
        ['--drift' as string]: `${p.drift}px`,
        ['--spin' as string]: `${p.left % 2 === 0 ? 220 : -260}deg`,
      }}
    />
  );
}

export function FloatingPetals() {
  const [petals] = useState(buildPetals);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <Petal key={i} p={p} />
      ))}
    </div>
  );
}

export { GOLD, LIGHT };
