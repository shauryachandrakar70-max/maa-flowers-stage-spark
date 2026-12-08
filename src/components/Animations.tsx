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
          <stop offset="0%" stopColor="#A9874A" />
          <stop offset="100%" stopColor="#C5A66D" />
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
    duration: 8 + ((i * 2.3) % 5),
    drift: 30 + ((i * 17) % 60),
    color: PETAL_COLORS[i % PETAL_COLORS.length] ?? "#B69A68",
    blur: i % 4 === 0 ? 1.6 : 0,
    opacity: 0.5 + ((i % 3) * 0.12),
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
    <div aria-hidden="true" className="petal-stage pointer-events-none absolute inset-0 overflow-hidden">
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

type Tone = 'ivory' | 'cream' | 'forest';

const TONE_PETALS: Record<Tone, string[]> = {
  ivory: ['#8E1F2F', '#B3541E', '#C77B3A', '#632F3B'],
  cream: ['#8E1F2F', '#C77B3A', '#B3541E', '#632F3B'],
  forest: ['#C5A66D', '#F3E5AB', '#C77B3A', '#F8F5EF'],
};

/**
 * Layered, continuously moving background: corner botanicals, drifting petals and
 * shimmering gold particles. Always behind content and never clickable.
 */
export function AmbientLayer({ tone = 'ivory', petals = 7, particles = 10 }: { tone?: Tone; petals?: number; particles?: number }) {
  const colors = TONE_PETALS[tone];
  const gold = tone === 'forest' ? '#E5CF94' : '#B08D4F';
  return (
    <div aria-hidden="true" className={`ambient-layer petal-stage ambient-${tone} pointer-events-none absolute inset-0 z-0 overflow-hidden`}>
      <div className="ambient-corner ambient-corner-tl" style={{ color: gold }}><CornerOrnament /></div>
      <div className="ambient-corner ambient-corner-br" style={{ color: gold }}><CornerOrnament /></div>
      {Array.from({ length: petals }, (_, i) => {
        const c = colors[i % colors.length] ?? '#8E1F2F';
        const size = 12 + ((i * 7) % 10);
        return (
          <span
            key={`p${i}`}
            className={`petal ambient-petal ${i >= 4 ? 'ambient-desktop-only' : ''}`}
            style={{
              left: `${(i * 13.7 + 5) % 94}%`,
              width: size,
              height: size * 0.62,
              background: `radial-gradient(ellipse at 30% 30%, ${c}, ${c}cc)`,
              borderRadius: '80% 0 80% 0',
              opacity: 0.55 + (i % 3) * 0.1,
              animationDuration: `${7 + ((i * 2.3) % 6)}s`,
              animationDelay: `${-((i * 3.1) % 10)}s`,
              ['--drift' as string]: `${30 + ((i * 19) % 50)}px`,
              ['--spin' as string]: `${i % 2 ? -240 : 220}deg`,
            }}
          />
        );
      })}
      {Array.from({ length: particles }, (_, i) => (
        <span
          key={`g${i}`}
          className={`gold-particle ${i >= 6 ? 'ambient-desktop-only' : ''}`}
          style={{
            left: `${(i * 9.3 + 3) % 97}%`,
            top: `${(i * 23.7 + 8) % 92}%`,
            width: 3 + (i % 3) * 2,
            height: 3 + (i % 3) * 2,
            background: gold,
            animationDuration: `${3 + (i % 5)}s, ${4 + (i % 4) * 0.7}s`,
            animationDelay: `${-(i * 0.9)}s, ${-(i * 0.6)}s`,
          }}
        />
      ))}
    </div>
  );
}

function CornerOrnament() {
  return (
    <svg viewBox="0 0 200 200" fill="none" className="h-full w-full" stroke="currentColor" strokeLinecap="round">
      <path d="M4 196 C10 120 60 60 196 4" strokeWidth="1.4" />
      <path d="M4 150 C30 110 70 80 150 4" strokeWidth="0.9" strokeDasharray="2 5" />
      {[0.2, 0.42, 0.64].map((t, i) => {
        const x = 4 + t * 150;
        const y = 196 - t * 165;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${-40 + i * 8})`} className="floral-bloom" style={{ animationDelay: `${-i}s` }}>
            <path d="M0 0 C-10 -8 -10 -22 0 -34 C10 -22 10 -8 0 0 Z" strokeWidth="1.1" />
            <path d="M0 0 C-16 -2 -26 -12 -26 -26 C-12 -22 -4 -12 0 0 Z" strokeWidth="0.9" />
            <path d="M0 0 C16 -2 26 -12 26 -26 C12 -22 4 -12 0 0 Z" strokeWidth="0.9" />
          </g>
        );
      })}
      <circle cx="170" cy="30" r="10" strokeWidth="1" />
      <circle cx="170" cy="30" r="4" strokeWidth="0.8" />
    </svg>
  );
}
