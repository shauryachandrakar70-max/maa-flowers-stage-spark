import { useLang } from '@/i18n/LanguageContext';
import { Reveal, ToranDivider } from '@/components/Decor';
import { AmbientLayer, FloralSprig } from '@/components/Animations';

export function Journey() {
  const { t } = useLang();
  const stats = [
    { value: '2021', label: t.journey.established },
    { value: '500+', label: t.journey.projects },
  ];

  return (
    <section id="journey" aria-labelledby="journey-heading" className="cream-section relative overflow-hidden py-24">
      <AmbientLayer tone="cream" petals={5} particles={8} />
      <FloralSprig className="-left-20 top-24 opacity-40 md:-left-6" />
      <FloralSprig mirror delay={-2} className="-right-20 bottom-16 opacity-40 md:-right-6" />

      <div className="relative mx-auto max-w-6xl px-5">
        <ToranDivider />
        <div className="mt-9 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="font-body text-base font-bold uppercase tracking-[0.3em] text-burgundy">
              {t.journey.eyebrow}
            </p>
            <h2
              id="journey-heading"
              className="font-display mt-4 text-balance text-4xl font-bold leading-tight text-forest md:text-5xl"
            >
              {t.journey.heading}
            </h2>
            <p className="font-body mt-6 max-w-xl text-lg leading-relaxed text-charcoal/75">
              {t.journey.description}
            </p>
          </Reveal>

          <Reveal delay={140}>
            <div className="relative overflow-hidden rounded-[2rem] border border-antiquegold/40 bg-ivory/90 p-4 shadow-xl ring-1 ring-antiquegold/15 sm:p-7">
              <div aria-hidden="true" className="absolute inset-x-10 top-0 h-px bg-antiquegold/70" />
              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                {stats.map((stat) => (
                  <div
                    key={stat.value}
                    className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-antiquegold/25 bg-ivory px-3 py-7 text-center sm:min-h-56 sm:px-5"
                  >
                    <p className="font-display text-5xl font-bold leading-none text-antiquegold sm:text-7xl">
                      {stat.value}
                    </p>
                    <p className="font-body mt-4 text-xs font-bold uppercase tracking-[0.16em] text-forest sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="font-body mt-6 border-t border-antiquegold/25 px-2 pt-6 text-center text-base leading-relaxed text-charcoal/70 sm:px-5">
                {t.journey.supporting}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
