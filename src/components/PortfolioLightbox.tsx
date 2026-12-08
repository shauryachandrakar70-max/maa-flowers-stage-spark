import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioPhoto } from '@/data/media';
import { useLang } from '@/i18n/LanguageContext';

interface PortfolioLightboxProps {
  photos: PortfolioPhoto[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function PortfolioLightbox({
  photos,
  selectedId,
  onSelect,
  onClose,
}: PortfolioLightboxProps) {
  const { t, lang } = useLang();
  const [closing, setClosing] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const selectedIndex = Math.max(0, photos.findIndex((photo) => photo.id === selectedId));
  const photo = photos[selectedIndex];

  const requestClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    closeTimerRef.current = setTimeout(onClose, 180);
  }, [closing, onClose]);

  const showPrevious = useCallback(() => {
    if (closing || photos.length < 2) return;
    const previousIndex = (selectedIndex - 1 + photos.length) % photos.length;
    const previous = photos[previousIndex];
    if (previous) onSelect(previous.id);
  }, [closing, onSelect, photos, selectedIndex]);

  const showNext = useCallback(() => {
    if (closing || photos.length < 2) return;
    const nextIndex = (selectedIndex + 1) % photos.length;
    const next = photos[nextIndex];
    if (next) onSelect(next.id);
  }, [closing, onSelect, photos, selectedIndex]);

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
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
    closeButtonRef.current?.focus();

    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      document.body.style.overflow = previous.overflow;
      document.body.style.position = previous.position;
      document.body.style.top = previous.top;
      document.body.style.width = previous.width;
      const root = document.documentElement;
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, scrollY);
      root.style.scrollBehavior = previousScrollBehavior;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') requestClose();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
      if (event.key !== 'Tab') return;

      const dialog = closeButtonRef.current?.closest('[role="dialog"]');
      const controls = dialog?.querySelectorAll<HTMLElement>('button:not([disabled])');
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [requestClose, showNext, showPrevious]);

  if (!photo) return null;

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
    if (deltaX < 0) showNext();
    else showPrevious();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.work.viewer}
      className={`lightbox-backdrop fixed inset-0 z-[120] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm sm:p-8 ${
        closing ? 'lightbox-closing' : ''
      }`}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <button
        ref={closeButtonRef}
        type="button"
        onClick={requestClose}
        aria-label={t.work.closeViewer}
        className="absolute right-4 top-4 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border border-ivory/30 bg-ivory/10 text-ivory transition-colors hover:bg-ivory/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-antiquegold sm:right-6 sm:top-6"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={showPrevious}
        aria-label={t.work.previousPhoto}
        className="absolute left-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/70 text-ivory transition-colors hover:bg-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-antiquegold sm:left-6"
      >
        <ChevronLeft className="h-7 w-7" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={showNext}
        aria-label={t.work.nextPhoto}
        className="absolute right-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 bg-charcoal/70 text-ivory transition-colors hover:bg-forest focus:outline-none focus-visible:ring-2 focus-visible:ring-antiquegold sm:right-6"
      >
        <ChevronRight className="h-7 w-7" aria-hidden="true" />
      </button>

      <div
        className={`lightbox-panel flex max-h-full w-full flex-col items-center justify-center ${
          closing ? 'lightbox-panel-closing' : ''
        }`}
        onTouchStart={(event) => {
          const touch = event.touches[0];
          if (touch) touchStartRef.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={handleTouchEnd}
      >
        <img
          key={photo.id}
          src={photo.src}
          alt={photo.alt[lang]}
          width={photo.width}
          height={photo.height}
          className="lightbox-image max-h-[80svh] max-w-[calc(100vw-2rem)] rounded-lg object-contain shadow-2xl sm:max-w-[calc(100vw-8rem)]"
          draggable={false}
        />
        <p className="mt-4 rounded-full border border-ivory/20 bg-charcoal/70 px-4 py-1.5 font-body text-sm font-semibold tracking-[0.2em] text-ivory" aria-live="polite">
          {String(selectedIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </p>
      </div>
    </div>
  );
}
