import { Phone, MessageCircle } from 'lucide-react';
import { site, WHATSAPP_LINK } from '@/config/site';
import { useLang } from '@/i18n/LanguageContext';

type Variant = 'light' | 'dark';

interface Props {
  variant?: Variant;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold tracking-wide shadow-lg transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4';

export function CallButtons({ variant = 'light' }: Props) {
  const { t } = useLang();
  const light = base + ' bg-burgundy text-white hover:bg-burgundy/90 focus-visible:ring-burgundy/30';
  const dark = base + ' bg-antiquegold text-charcoal hover:bg-antiquegold/90 focus-visible:ring-antiquegold/40';

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      {site.phones.map((p) => (
        <a key={p.tel} href={`tel:${p.tel}`} className={variant === 'light' ? light : dark}>
          <Phone className="h-5 w-5 transition-transform group-hover:rotate-12" />
          <span>
            {t.buttons.callUs} <span className="opacity-70">·</span> {p.display}
          </span>
        </a>
      ))}
    </div>
  );
}

export function WhatsAppButton({ variant = 'light', className = '' }: Props) {
  const { t } = useLang();
  const style =
    base +
    ' bg-[#25D366] text-white hover:bg-[#1fbf5b] focus-visible:ring-[#25D366]/50';

  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`${style} ${className}`}
    >
      <MessageCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
      <span>{t.buttons.whatsappUs}</span>
    </a>
  );
}
