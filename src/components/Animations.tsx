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
      className={`pointer-events-none absolute h-[560px] w-[560px] opacity-[0.18] ${className}`}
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
  return Array.from({ length: 8 }, (_, i) => ({
    left: (i * 7.3 + (i % 5) * 4.2) % 96,
    size: 12 + ((i * 5) % 12),
    delay: -((i * 6.7) % 26),
    duration: 14 + ((i * 3.7) % 12),
    drift: 30 + ((i * 17) % 60),
    color: PETAL_COLORS[i % PETAL_COLORS.length] ?? "#B69A68",
    blur: i % 4 === 0 ? 1.6 : 0,
    opacity: 0.22 + ((i % 3) * 0.08),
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

export function FloralSprig({
  className = '',
  mirror = false,
  delay = 0,
}: {
  className?: string;
  mirror?: boolean;
  delay?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute h-72 w-52 text-antiquegold ${
        mirror ? '-scale-x-100' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 220 320"
        fill="none"
        className="floral-sway h-full w-full"
        style={{ animationDelay: `${delay}s` }}
      >
        <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M110 318 C104 263 123 221 111 177 C101 139 109 102 110 68"
            strokeWidth="1.5"
          />
          <path d="M111 238 C84 221 68 197 57 169" strokeWidth="1.1" />
          <path d="M113 208 C143 188 158 163 166 133" strokeWidth="1.1" />
          <path d="M109 154 C84 137 72 116 67 91" strokeWidth="1" />
          <path d="M93 224 C72 225 59 214 50 195 C72 192 87 201 93 224 Z" strokeWidth="1" />
          <path d="M133 194 C153 193 169 181 176 162 C154 160 140 171 133 194 Z" strokeWidth="1" />
          <path d="M93 143 C75 141 62 130 55 113 C74 111 88 121 93 143 Z" strokeWidth="1" />
          <path d="M118 264 C139 260 153 248 159 229 C138 229 124 241 118 264 Z" strokeWidth="1" />

          <g className="floral-bloom" strokeWidth="1.2">
            <path d="M110 74 C91 62 88 40 110 17 C132 40 129 62 110 74 Z" />
            <path d="M110 74 C86 75 70 58 72 35 C94 40 106 53 110 74 Z" />
            <path d="M110 74 C134 75 150 58 148 35 C126 40 114 53 110 74 Z" />
            <path d="M110 73 C101 57 101 42 110 28 C119 42 119 57 110 73 Z" />
            <path d="M82 78 Q110 66 138 78" />
          </g>

          <g className="floral-bloom floral-bloom-late" strokeWidth="1">
            <circle cx="55" cy="164" r="13" />
            <circle cx="55" cy="164" r="7" strokeDasharray="2 3" />
            <path d="M55 146 V182 M37 164 H73 M42 151 L68 177 M68 151 L42 177" />
          </g>

          <g className="floral-bloom" strokeWidth="1">
            <circle cx="168" cy="128" r="12" />
            <circle cx="168" cy="128" r="6" strokeDasharray="2 3" />
            <path d="M168 111 V145 M151 128 H185 M156 116 L180 140 M180 116 L156 140" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export { GOLD, LIGHT };
