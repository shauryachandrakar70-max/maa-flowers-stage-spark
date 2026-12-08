import { useState } from 'react';
import { Play } from 'lucide-react';
import { photos, videos, veedEmbed } from '@/data/media';
import { pick } from '@/data/services';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal, ToranDivider } from '@/components/Decor';
import { AmbientLayer, LotusMandala } from '@/components/Animations';

export function Work() {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<'photos' | 'videos'>('photos');

  return (
    <section id="work" className="forest-section relative overflow-hidden py-24">
      <AmbientLayer tone="forest" petals={0} particles={10} />
      <LotusMandala className="-right-72 top-20 !opacity-[0.16]" />
      <div className="relative mx-auto max-w-7xl px-5">
        <ToranDivider />
        <Reveal className="mt-6 text-center">
          <p className="font-body text-base font-bold uppercase tracking-[0.3em] text-antiquegold">
            {t.work.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-ivory md:text-5xl">
            {t.work.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-ivory/70">
            {t.work.sub}
          </p>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-antiquegold/40 bg-charcoal/30 p-1.5">
            {(['photos', 'videos'] as const).map((k) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-full px-7 py-2.5 font-body text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                  tab === k
                    ? 'bg-antiquegold text-charcoal shadow'
                    : 'text-ivory/70 hover:text-ivory'
                }`}
              >
                {k === 'photos' ? t.work.photos : t.work.videos}
              </button>
            ))}
          </div>
        </Reveal>

        {tab === 'photos' ? (
          <div key="photos" className="animate-fade-up mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 90}>
                <div className="image-reveal group overflow-hidden rounded-xl ring-1 ring-antiquegold/25">
                  <img
                    src={src}
                    alt={lang === 'hi' ? `सजावट ${i + 1}` : `Decoration ${i + 1}`}
                    loading="lazy"
                    className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <div key="videos" className="animate-fade-up mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 90}>
                <div className="overflow-hidden rounded-xl ring-1 ring-antiquegold/25">
                  <div className="relative aspect-video bg-charcoal">
                    <iframe
                      src={veedEmbed(v.id)}
                      title={pick(v.caption, lang)}
                      loading="lazy"
                      allow="autoplay; fullscreen; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                  <p className="flex items-center gap-2 bg-charcoal/60 px-4 py-3 font-body text-ivory/80">
                    <Play className="h-4 w-4 text-antiquegold" /> {pick(v.caption, lang)} · {t.work.playHint}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
