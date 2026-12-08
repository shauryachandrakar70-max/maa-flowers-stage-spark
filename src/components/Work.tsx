import { useState } from 'react';
import { Play } from 'lucide-react';
import { videos } from '@/data/media';
import { pick } from '@/data/services';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal, ToranDivider } from '@/components/Decor';
import { AmbientLayer, FloralSprig, LotusMandala } from '@/components/Animations';
import { PortfolioGallery } from '@/components/PortfolioGallery';

export function Work() {
  const { t, lang } = useLang();
  const [tab, setTab] = useState<'photos' | 'videos'>('photos');

  return (
    <section id="work" className="ivory-section relative overflow-hidden py-24">
      <AmbientLayer tone="ivory" petals={0} particles={10} />
      <LotusMandala className="-right-72 top-20 !opacity-[0.08]" />
      <FloralSprig className="-left-24 top-1/3 opacity-25 md:-left-10" />
      <div className="relative mx-auto max-w-7xl px-5">
        <ToranDivider />
        <Reveal className="mt-6 text-center">
          <p className="font-body text-base font-bold uppercase tracking-[0.3em] text-burgundy">
            {t.work.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-balance text-4xl font-bold text-forest md:text-5xl">
            {t.work.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-3xl font-body text-lg leading-relaxed text-charcoal/70">
            {t.work.sub}
          </p>
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-antiquegold/40 bg-ivory/80 p-1.5 shadow-sm">
            {(['photos', 'videos'] as const).map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={tab === k}
                onClick={() => setTab(k)}
                className={`min-h-11 rounded-full px-7 py-2.5 font-body text-sm font-bold uppercase tracking-[0.2em] transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/35 ${
                  tab === k
                    ? 'bg-forest text-ivory shadow'
                    : 'text-forest/70 hover:text-forest'
                }`}
              >
                {k === 'photos' ? t.work.photos : t.work.videos}
              </button>
            ))}
          </div>
        </Reveal>

        {tab === 'photos' ? (
          <PortfolioGallery />
        ) : (
          <div key="videos" className="animate-fade-up mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2">
            {videos.map((video) => (
              <Reveal key={video.id}>
                <div className="overflow-hidden rounded-2xl bg-charcoal shadow-xl ring-1 ring-antiquegold/25">
                  <video
                    src={video.src}
                    poster={video.poster}
                    title={pick(video.caption, lang)}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-[9/16] w-full bg-charcoal object-contain"
                  >
                    {t.work.videoFallback}
                  </video>
                  <p className="flex items-center gap-2 bg-charcoal px-4 py-3 font-body text-ivory/85">
                    <Play className="h-4 w-4 shrink-0 text-antiquegold" aria-hidden="true" />
                    {pick(video.caption, lang)} · {t.work.playHint}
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
