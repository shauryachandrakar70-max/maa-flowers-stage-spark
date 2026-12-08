import { useMemo, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import {
  portfolioPhotos,
  type PortfolioCategory,
  type PortfolioPhoto,
} from '@/data/media';
import { useLang } from '@/i18n/LanguageContext';
import { Reveal } from '@/components/Decor';
import { PortfolioLightbox } from '@/components/PortfolioLightbox';

const INITIAL_PHOTO_LIMIT = 16;
const filters = [
  'all',
  'weddings',
  'religious',
  'birthdays',
  'corporate',
  'rooms',
  'stageSfx',
] as const;
type PortfolioFilter = (typeof filters)[number];

interface PortfolioCardProps {
  photo: PortfolioPhoto;
  index: number;
  onOpen: (id: string) => void;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
}

function PortfolioCard({
  photo,
  index,
  onOpen,
  className = '',
  imageClassName = '',
  eager = false,
}: PortfolioCardProps) {
  const { t, lang } = useLang();
  return (
    <button
      type="button"
      onClick={() => onOpen(photo.id)}
      aria-label={`${t.work.viewPhoto}: ${photo.alt[lang]}`}
      className={`portfolio-card group relative block w-full cursor-zoom-in rounded-xl bg-forest/10 text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/50 ${className}`}
    >
      <span className="block overflow-hidden rounded-[inherit]">
        <img
          src={photo.src}
          alt={photo.alt[lang]}
          width={photo.width}
          height={photo.height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          decoding="async"
          className={`block h-auto w-full object-cover ${imageClassName}`}
        />
      </span>
      <span className="sr-only">{String(index + 1).padStart(2, '0')}</span>
    </button>
  );
}

export function PortfolioGallery() {
  const { t } = useLang();
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>('all');
  const [showAll, setShowAll] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const filteredPhotos = useMemo(
    () =>
      activeFilter === 'all'
        ? portfolioPhotos
        : portfolioPhotos.filter((photo) =>
            photo.categories.includes(activeFilter as PortfolioCategory),
          ),
    [activeFilter],
  );
  const visiblePhotos = showAll
    ? filteredPhotos
    : filteredPhotos.slice(0, INITIAL_PHOTO_LIMIT);
  const featuredPhotos = activeFilter === 'all' ? visiblePhotos.slice(0, 3) : [];
  const remainingPhotos = activeFilter === 'all' ? visiblePhotos.slice(3) : visiblePhotos;

  const selectFilter = (filter: PortfolioFilter) => {
    setActiveFilter(filter);
    setShowAll(false);
  };

  return (
    <div className="mt-10">
      <Reveal>
        <div
          role="group"
          aria-label={t.work.filterLabel}
          className="flex flex-wrap justify-center gap-2.5"
        >
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => selectFilter(filter)}
              className={`min-h-11 rounded-full border px-4 py-2.5 font-body text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/35 sm:px-5 ${
                activeFilter === filter
                  ? 'border-forest bg-forest text-ivory shadow-md'
                  : 'border-antiquegold/45 bg-ivory/70 text-forest hover:-translate-y-0.5 hover:border-antiquegold hover:bg-antiquegold/10'
              }`}
            >
              {t.work.categories[filter]}
            </button>
          ))}
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        {filteredPhotos.length} {t.work.photos}
      </p>

      {visiblePhotos.length ? (
        <div key={activeFilter} className="portfolio-grid-enter mt-10">
          {featuredPhotos.length > 0 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-12">
              {featuredPhotos.map((photo, index) => (
                <Reveal
                  key={photo.id}
                  delay={index * 90}
                  className={
                    index === 0
                      ? 'col-span-2 self-start lg:col-span-7 lg:row-span-2'
                      : index === 1
                        ? 'lg:col-span-5 lg:col-start-8 lg:row-start-1'
                        : 'lg:col-span-5 lg:col-start-8 lg:row-start-2'
                  }
                >
                  <PortfolioCard
                    photo={photo}
                    index={index}
                    onOpen={setSelectedId}
                    eager
                    imageClassName="aspect-[4/3]"
                  />
                </Reveal>
              ))}
            </div>
          )}

          {remainingPhotos.length > 0 && (
            <div
              className={`columns-1 gap-3 min-[380px]:columns-2 sm:gap-5 lg:columns-3 xl:columns-4 ${
                featuredPhotos.length ? 'mt-3 sm:mt-5' : ''
              }`}
            >
              {remainingPhotos.map((photo, index) => (
                <Reveal
                  key={photo.id}
                  delay={(index % 4) * 70}
                  className="portfolio-masonry-item mb-3 break-inside-avoid sm:mb-5"
                >
                  <PortfolioCard
                    photo={photo}
                    index={index + featuredPhotos.length}
                    onOpen={setSelectedId}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="portfolio-grid-enter mx-auto mt-10 max-w-xl rounded-2xl border border-antiquegold/30 bg-ivory/70 px-6 py-12 text-center">
          <p className="font-body text-lg text-charcoal/70">{t.work.emptyCategory}</p>
          <button
            type="button"
            onClick={() => selectFilter('all')}
            className="mt-5 rounded-full bg-forest px-6 py-3 font-body font-semibold text-ivory transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/35"
          >
            {t.work.categories.all}
          </button>
        </div>
      )}

      {filteredPhotos.length > visiblePhotos.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-forest px-7 py-3.5 font-body font-semibold text-ivory shadow-lg transition-all hover:-translate-y-1 hover:bg-forest/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-antiquegold/35"
          >
            {t.work.exploreAll}
            <ArrowDown className="h-5 w-5 text-antiquegold transition-transform group-hover:translate-y-1" aria-hidden="true" />
          </button>
        </div>
      )}

      {selectedId && (
        <PortfolioLightbox
          photos={filteredPhotos}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
