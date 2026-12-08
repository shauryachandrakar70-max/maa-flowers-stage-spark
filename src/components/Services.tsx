import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Languages, Phone, X } from 'lucide-react';
import { categories, pick, type ServiceCategory } from '@/data/services';
import { site } from '@/config/site';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal, ToranDivider, Mandala } from '@/components/Decor';
import { AmbientLayer, FloralSprig, LotusMandala } from '@/components/Animations';

function ServiceRow({
  item,
  index,
  open,
}: {
  item: { en: string; hi: string };
  index: number;
  open: boolean;
}) {
  const { lang } = useLang();
  return (
    <li
      style={{ transitionDelay: `${Math.min(index * 45, 500)}ms` }}
      className={`flex items-center gap-3 transition-all duration-500 ease-out ${
        open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <span className="text-antiquegold" aria-hidden="true">✦</span>
      <span className="font-body text-lg text-charcoal/90">{pick(item, lang)}</span>
    </li>
  );
}

function CategoryModal({ category, onClose }: { category: ServiceCategory; onClose: () => void }) {
  const { lang, t, setLang } = useLang();
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const returnFocus = useRef<HTMLElement | null>(document.activeElement as HTMLElement | null);

  const close = useCallback(() => {
    setVisible(false);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(onClose, 240);
  }, [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    const frame = requestAnimationFrame(() => setVisible(true));
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      returnFocus.current?.focus();
    };
  }, [close]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={pick(category.title, lang)}
    >
      <div
        className={`absolute inset-0 bg-charcoal/70 backdrop-blur-sm transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={close}
      />
      <div
        className={`relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-antiquegold/50 bg-ivory shadow-2xl transition-all duration-300 ease-out ${
          visible ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-[0.985] opacity-0'
        }`}
      >
        <div className="relative flex items-start gap-5 overflow-hidden bg-forest p-6 md:items-center md:p-8">
          <LotusMandala className="-right-40 -top-40 !opacity-[0.08]" />
          <img
            src={category.image}
            alt=""
            className="hidden h-24 w-24 rounded-2xl object-cover ring-2 ring-antiquegold/60 md:block"
          />
          <div className="relative flex-1">
            <p className="font-body text-sm font-bold uppercase tracking-[0.3em] text-antiquegold">
              {category.index}
            </p>
            <h3 className="font-display mt-1 text-2xl font-bold text-ivory md:text-3xl">
              {pick(category.title, lang)}
            </h3>
            <p className="font-body mt-1 text-ivory/75">{pick(category.desc, lang)}</p>
          </div>
          <button
            onClick={close}
            aria-label={t.services.close}
            autoFocus
            className="rounded-full border border-antiquegold/50 p-2.5 text-ivory transition-all hover:rotate-90 hover:bg-antiquegold hover:text-charcoal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="modal-texture overflow-y-auto p-6 md:p-8">
          {category.groups.length === 0 ? (
            <p className="font-body py-6 text-center text-lg text-charcoal/70">
              {pick(category.desc, lang)}
            </p>
          ) : (
            category.groups.map((g, gi) => (
              <div
                key={gi}
                className={`first:mt-0 ${
                  category.id === 'religious' && gi === 0
                    ? 'rounded-2xl border border-antiquegold/45 bg-antiquegold/10 p-5'
                    : ''
                }`}
              >
                {g.title && (
                  <h4 className="font-display mt-6 text-xl font-semibold text-burgundy first:mt-0">
                    {pick(g.title, lang)}
                  </h4>
                )}
                <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {g.items.map((item, i) => (
                    <ServiceRow key={i} item={item} index={i} open={visible} />
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-antiquegold/30 bg-white px-6 py-4 md:px-8">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="inline-flex items-center gap-2 rounded-full border border-antiquegold/50 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-antiquegold/10"
          >
            <Languages className="h-4 w-4 text-antiquegold" />
            {lang === 'en' ? t.languageSwitch.toHindi : t.languageSwitch.toEnglish}
          </button>
          <a
            href={site.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-antiquegold px-6 py-3 font-semibold text-charcoal shadow-md transition-all hover:-translate-y-0.5 hover:bg-antiquegold/90"
          >
            {t.services.getQuote}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={`tel:${site.phones[0]?.tel}`}
            className="inline-flex items-center gap-2 rounded-full border border-forest/30 px-6 py-3 font-semibold text-forest transition-colors hover:bg-forest/5"
          >
            <Phone className="h-4 w-4" /> {t.services.callToAsk}
          </a>
        </div>
      </div>
    </div>
  );
}

function CategoryCard({
  category,
  onOpen,
}: {
  category: ServiceCategory;
  onOpen: () => void;
}) {
  const { lang, t } = useLang();
  const featured = !!category.featured;
  return (
    <button
      onClick={onOpen}
      className={`group relative w-full overflow-hidden rounded-3xl text-left shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/50 ${
        featured ? 'ring-2 ring-antiquegold/60' : 'ring-1 ring-antiquegold/25'
      }`}
    >
      <div className="image-reveal relative h-80 w-full overflow-hidden sm:h-96">
        <img
          src={category.image}
          alt={pick(category.title, lang)}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 ${category.id === 'stage-sfx' ? 'object-right' : ''}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent" />
        <span
          aria-hidden="true"
          className="absolute right-5 top-5 font-display text-4xl font-bold text-antiquegold/80"
        >
          {category.index}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-3xl border border-antiquegold/0 transition-all duration-500 group-hover:border-antiquegold/60"
        />
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="flex min-h-[2lh] items-end text-balance font-display text-2xl leading-tight font-bold text-ivory lg:text-3xl">
            {pick(category.title, lang)}
          </h3>
          <p className="font-body mt-2 min-h-[3lh] text-base leading-snug text-ivory/85 sm:min-h-[2lh]">{pick(category.desc, lang)}</p>
          <span className="mt-4 inline-flex items-center gap-2 font-body text-sm font-bold uppercase tracking-[0.2em] text-antiquegold">
            {t.services.explore}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </span>
        </div>
      </div>
    </button>
  );
}

export function Services() {
  const { t } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = categories.find((c) => c.id === openId) ?? null;
  const closeModal = useCallback(() => setOpenId(null), []);

  return (
    <section id="services" className="ivory-section relative overflow-hidden py-24">
      <AmbientLayer tone="ivory" />
      <LotusMandala className="-left-72 top-24 !opacity-30" />
      <LotusMandala className="-right-72 bottom-0 !opacity-30" />
      <FloralSprig className="-left-14 top-24 opacity-60 sm:-left-4 md:left-6" />
      <FloralSprig mirror delay={-2.5} className="-right-14 bottom-28 opacity-60 sm:-right-4 md:right-6" />
      <div className="relative mx-auto max-w-7xl px-5">
        <ToranDivider />
        <Reveal className="mt-6 text-center">
          <p className="font-body text-base font-bold uppercase tracking-[0.3em] text-burgundy">
            {t.services.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold text-forest md:text-5xl">
            {t.services.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-charcoal/70">
            {t.services.sub}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 90} className={c.featured ? 'sm:col-span-2 lg:col-span-2' : ''}>
              <CategoryCard category={c} onOpen={() => setOpenId(c.id)} />
            </Reveal>
          ))}
        </div>

        <Mandala className="mt-16" />
      </div>

      {open && <CategoryModal category={open} onClose={closeModal} />}
    </section>
  );
}
