import { useEffect, useState, type MouseEvent } from 'react';
import { Phone, MessageCircle, MapPin, ArrowRight, Languages } from 'lucide-react';
import { site } from '@/config/site';
import { useLang } from '@/i18n/LanguageContext';
import { CallButtons, WhatsAppButton } from '@/components/ContactButtons';
import { Reveal, ArchFrame, Mandala } from '@/components/Decor';
import { AmbientLayer, FloatingPetals, FloralSprig } from '@/components/Animations';
import { Services } from '@/components/Services';
import { Journey } from '@/components/Journey';
import { Work } from '@/components/Work';
import { InstagramFollow } from '@/components/InstagramFollow';

function LanguageToggle({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const { lang, t, setLang } = useLang();
  const label = lang === 'en' ? t.languageSwitch.toHindi : t.languageSwitch.toEnglish;
  return (
    <button
      type="button"
      onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-antiquegold/60 ${
        compact ? 'border-white/30 text-white hover:bg-white/10' : 'border-antiquegold/50 text-forest hover:bg-antiquegold/10'
      } ${className}`}
      aria-label={label}
    >
      <Languages className="h-4 w-4 text-antiquegold" />
      {label}
    </button>
  );
}

function MobileMenu({
  open,
  onClose,
  links,
}: {
  open: boolean;
  onClose: () => void;
  links: { href: string; label: string }[];
}) {
  const { t } = useLang();

  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const previous = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
    };
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    return () => {
      document.body.style.overflow = previous.overflow;
      document.body.style.position = previous.position;
      document.body.style.top = previous.top;
      document.body.style.width = previous.width;

      // CSS smooth scrolling must not animate this restoration from the body's
      // temporary fixed position; otherwise closing the menu visibly jumps.
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previousScrollBehavior;
    };
  }, [open]);

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onClose();
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] md:hidden">
      <div className="animate-fade-up absolute inset-0 bg-charcoal/50" onClick={onClose} />
      <div
        className="animate-fade-up absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overscroll-contain overflow-y-auto bg-ivory px-7 pb-8 pt-6 shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-xl font-bold leading-tight text-forest">
              MAA Flowers <span className="text-antiquegold">and</span> Stage SFX
            </p>
            <p className="font-body mt-1 text-xs font-bold uppercase tracking-[0.3em] text-antiquegold">
              {t.hero.location}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="shrink-0 rounded-full border border-antiquegold/50 p-2.5 text-forest transition-all hover:rotate-90 hover:bg-antiquegold hover:text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M6 18L18 6" />
            </svg>
          </button>
        </div>

        <div className="my-6 h-px bg-gradient-to-r from-transparent via-antiquegold/50 to-transparent" />

        <nav className="flex flex-col gap-1">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(event) => handleNavigation(event, l.href)}
              style={{ transitionDelay: `${120 + i * 70}ms` }}
              className={`animate-fade-up rounded-xl px-4 py-4 font-display text-xl font-semibold text-forest transition-colors hover:bg-antiquegold/10 ${
                'opacity-0 [animation-fill-mode:forwards]'
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="my-6 h-px bg-gradient-to-r from-transparent via-antiquegold/50 to-transparent" />

        <div className="mt-auto flex flex-col gap-3">
          <LanguageToggle />
          <a
            href={`tel:${site.phones[0]?.tel}`}
            onClick={onClose}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-4 font-semibold text-white shadow-md"
          >
            <Phone className="h-5 w-5" /> {t.buttons.callNow}
          </a>
          <a
            href={site.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-4 font-semibold text-white shadow-md"
          >
            <MessageCircle className="h-5 w-5" /> {t.buttons.whatsappUs}
          </a>
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#home', label: t.nav.home },
    { href: '#services', label: t.nav.services },
    { href: '#work', label: t.nav.work },
    { href: '#contact', label: t.nav.contact },
  ];

  const linkCls = scrolled ? 'text-charcoal/80 hover:text-burgundy' : 'text-white/90 hover:text-antiquegold';
  const brandCls = scrolled ? 'text-forest' : 'text-ivory';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-ivory/95 shadow-md backdrop-blur' : 'bg-gradient-to-b from-charcoal/70 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3">
        <a href="#home" className={`font-display text-lg font-bold tracking-wide md:text-xl ${brandCls}`}>
          MAA Flowers <span className="text-antiquegold">and</span> Stage SFX
        </a>

        <nav className={`hidden items-center gap-7 text-sm font-semibold uppercase tracking-widest md:flex ${linkCls}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageToggle compact={!scrolled} />
          <a
            href={`tel:${site.phones[0]?.tel}`}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold shadow transition-all hover:-translate-y-0.5 ${
              scrolled ? 'bg-burgundy text-white hover:bg-burgundy/90' : 'bg-white/15 text-white ring-1 ring-white/40 backdrop-blur hover:bg-white/25'
            }`}
          >
            <Phone className="h-4 w-4" /> {t.buttons.callNow}
          </a>
          <a
            href={site.whatsapp.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-sm font-bold text-white shadow transition-all hover:-translate-y-0.5 hover:bg-[#1fbf5b]"
          >
            <MessageCircle className="h-4 w-4" /> {t.buttons.whatsapp}
          </a>
        </div>

        <button
          className={`md:hidden ${brandCls}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <MobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          links={links}
        />
      )}
    </header>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section
      id="home"
      className="hero-backdrop relative isolate flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal/90" />
      <AmbientLayer tone="forest" petals={6} particles={12} />
      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-6xl items-center justify-center px-5 py-28">
        <ArchFrame>
          <div className="relative flex min-h-[34rem] items-center justify-center px-3 py-16 text-center sm:px-10 md:min-h-[40rem] md:px-16 md:py-20">
            <FloatingPetals />
            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
              <h1 className="hero-title animate-fade-up font-display text-[clamp(3.4rem,9vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-ivory">
                <span className="block text-antiquegold">MAA Flowers</span>
                <span className="mt-3 block text-[0.53em] tracking-[-0.02em]">and Stage SFX</span>
              </h1>
              <p className="hero-location animate-fade-up delay-150 mt-7 inline-flex items-center gap-2 rounded-full border border-antiquegold/45 bg-charcoal/60 px-4 py-2 font-body text-xs font-semibold uppercase tracking-[0.2em] text-ivory sm:text-sm md:text-base">
                <MapPin className="h-4 w-4 shrink-0 text-antiquegold" />
                <span>{t.hero.location}</span>
              </p>
              <p className="animate-fade-up delay-300 mx-auto mt-7 max-w-2xl font-display text-2xl italic leading-snug text-ivory md:text-3xl">
                {t.hero.tagline}
              </p>
              <div className="animate-fade-up delay-450 mt-10 flex flex-col items-center gap-4">
                <CallButtons variant="dark" />
                <WhatsAppButton />
              </div>
            </div>
          </div>
        </ArchFrame>
      </div>
    </section>
  );
}

function Contact() {
  const { t, lang } = useLang();
  return (
    <section id="contact" className="cream-section relative overflow-hidden py-24">
      <AmbientLayer tone="cream" />
      <FloralSprig className="-left-16 top-16 opacity-60 md:-left-4" />
      <FloralSprig mirror delay={-2.5} className="-right-16 bottom-16 opacity-60 md:-right-4" />
      <div className="relative mx-auto max-w-4xl px-5">
        <div className="rounded-3xl border border-antiquegold/30 bg-white p-8 shadow-[0_30px_80px_-30px_rgba(36,61,50,0.45)] ring-1 ring-antiquegold/20 md:p-14">
          <div className="text-center">
            <p className="font-body text-base font-bold uppercase tracking-[0.3em] text-burgundy">
              {t.contact.eyebrow}
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold text-forest md:text-5xl">
              {t.contact.heading}
            </h2>
            <p className="mx-auto mt-4 max-w-xl font-body text-lg leading-relaxed text-charcoal/70">
              {t.contact.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="relative overflow-hidden rounded-2xl bg-ivory p-7 text-center ring-1 ring-antiquegold/30">
              <FloralSprig className="-bottom-24 -right-16 opacity-20" />
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-burgundy text-white shadow-lg">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="font-display relative mt-4 text-2xl font-bold text-forest">{t.footer.callUs}</h3>
              <div className="relative mt-4 flex flex-col gap-2.5">
                {site.phones.map((p) => (
                  <a
                    key={p.tel}
                    href={`tel:${p.tel}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-semibold text-white shadow transition-all hover:-translate-y-0.5 hover:bg-burgundy/90"
                  >
                    <Phone className="h-4 w-4" /> {p.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-ivory p-7 text-center ring-1 ring-antiquegold/30">
              <FloralSprig mirror delay={-1.5} className="-bottom-24 -left-16 opacity-20" />
              <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg">
                <MessageCircle className="h-6 w-6" />
              </div>
              <h3 className="font-display relative mt-4 text-2xl font-bold text-forest">{t.footer.messageUs}</h3>
              <p className="font-body relative mt-2 text-charcoal/70">{t.contact.waSub}</p>
              <WhatsAppButton className="relative mt-4 w-full" />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 rounded-2xl bg-forest p-7 text-center">
            <div className="flex items-start justify-center gap-2 text-ivory">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-antiquegold" />
              <p className="font-body text-lg">{lang === 'hi' ? site.addressHi : site.address}</p>
            </div>
            <a
              href={site.whatsapp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-antiquegold px-8 py-3.5 text-lg font-bold text-charcoal shadow-lg transition-all hover:-translate-y-0.5 hover:bg-antiquegold/90"
            >
              {t.contact.quoteCta}
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t, lang, setLang } = useLang();
  const address = lang === 'hi' ? site.addressHi : site.address;
  return (
    <footer className="footer-shell bg-charcoal pb-10 pt-16 text-ivory">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl font-bold">
            MAA Flowers <span className="text-antiquegold">and</span> Stage SFX
          </h3>
          <p className="font-body mt-3 leading-relaxed text-ivory/70">{t.footer.about}</p>
        </div>
        <div>
          <h4 className="font-body text-sm font-bold uppercase tracking-[0.25em] text-antiquegold">
            {t.footer.callUs}
          </h4>
          <div className="mt-4 flex flex-col gap-2.5">
            {site.phones.map((p) => (
              <a
                key={p.tel}
                href={`tel:${p.tel}`}
                className="inline-flex w-fit items-center gap-2 font-body text-lg text-ivory/85 transition-colors hover:text-antiquegold"
              >
                <Phone className="h-4 w-4" /> {p.display}
              </a>
            ))}
          </div>
          <h4 className="font-body mt-6 text-sm font-bold uppercase tracking-[0.25em] text-antiquegold">
            {t.footer.visitUs}
          </h4>
          <p className="font-body mt-3 leading-relaxed text-ivory/70">{address}</p>
        </div>
        <div>
          <h4 className="font-body text-sm font-bold uppercase tracking-[0.25em] text-antiquegold">
            {t.footer.messageUs}
          </h4>
          <p className="font-body mt-4 leading-relaxed text-ivory/70">{t.footer.messageText}</p>
          <WhatsAppButton className="mt-5" />
          <div className="mt-6">
            <button
              onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
              className="inline-flex items-center gap-2 rounded-full border border-antiquegold/50 px-4 py-2 text-sm font-semibold text-ivory/85 transition-all hover:-translate-y-0.5 hover:text-antiquegold"
            >
              <Languages className="h-4 w-4 text-antiquegold" />
              {lang === 'en' ? t.languageSwitch.toHindi : t.languageSwitch.toEnglish}
            </button>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-6 text-center font-body text-ivory/50">
        © {new Date().getFullYear()} MAA Flowers and Stage SFX · {t.footer.rights}
      </div>
    </footer>
  );
}

export function HomePage() {
  const { lang } = useLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return (
    <div className="min-h-screen bg-ivory">
      <Nav />
      <div id="mobile-language-switch" className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 md:hidden">
        <LanguageToggle className="bg-ivory/95 shadow-lg backdrop-blur" />
      </div>
      <Hero />
      <Services />
      <Mandala className="my-4" />
      <Journey />
      <Work />
      <InstagramFollow />
      <Contact />
      <Footer />
    </div>
  );
}
