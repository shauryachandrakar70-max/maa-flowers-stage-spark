import { ArrowUpRight, Instagram } from 'lucide-react';
import { site } from '@/config/site';
import { photos } from '@/data/media';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal, ToranDivider } from '@/components/Decor';
import { AmbientLayer, FloralSprig } from '@/components/Animations';

const instagramPhotos = [photos[0], photos[3], photos[6]].filter(
  (photo): photo is string => Boolean(photo),
);

export function InstagramFollow() {
  const { t } = useLang();

  return (
    <section id="instagram" aria-labelledby="instagram-heading" className="ivory-section relative overflow-hidden py-24">
      <AmbientLayer tone="ivory" petals={4} particles={8} />
      <FloralSprig mirror delay={-1.5} className="-right-20 top-20 opacity-40 md:-right-6" />

      <div className="relative mx-auto max-w-6xl px-5">
        <ToranDivider />
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-antiquegold/35"
              />
              <div className="relative grid grid-cols-2 grid-rows-2 gap-3">
                {instagramPhotos.map((src, index) => (
                  <Reveal
                    key={src}
                    delay={index * 100}
                    className={index === 0 ? 'row-span-2 h-full' : ''}
                  >
                    <div
                      className={`image-reveal group overflow-hidden rounded-2xl ring-1 ring-antiquegold/30 ${
                        index === 0 ? 'h-full min-h-[22rem]' : 'h-40 sm:h-48'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${t.instagram.photoAlt} ${index + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-1 text-center lg:order-2 lg:text-left">
            <div className="inline-flex items-center gap-3 rounded-full border border-antiquegold/40 bg-ivory/80 px-4 py-2 text-forest shadow-sm">
              <Instagram className="h-5 w-5 text-burgundy" aria-hidden="true" />
              <span className="font-body text-sm font-bold uppercase tracking-[0.18em] text-antiquegold">
                {t.instagram.eyebrow}
              </span>
            </div>
            <h2 id="instagram-heading" className="font-display mt-6 text-balance text-4xl font-bold text-forest md:text-5xl">
              {t.instagram.heading}
            </h2>
            <p className="font-body mx-auto mt-5 max-w-xl text-lg leading-relaxed text-charcoal/75 lg:mx-0">
              {t.instagram.description}
            </p>
            <p className="font-body mt-5 break-words text-sm font-semibold tracking-wide text-burgundy sm:text-base">
              {site.instagram.username}
            </p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-forest px-7 py-3.5 font-body text-base font-semibold text-ivory shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-forest/90 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/40"
            >
              <Instagram className="h-5 w-5 text-antiquegold transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
              <span>{t.instagram.follow}</span>
              <ArrowUpRight className="h-5 w-5 text-antiquegold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
