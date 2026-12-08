import weddingStageArches from '@/assets/portfolio/wedding-stage-arches.jpg.asset.json';
import weddingStageLotus from '@/assets/portfolio/wedding-stage-lotus.jpg.asset.json';
import weddingStageRedFlorals from '@/assets/portfolio/wedding-stage-red-florals.jpg.asset.json';
import haldiMarigoldBackdrop from '@/assets/portfolio/haldi-marigold-backdrop.jpg.asset.json';
import firstBirthdayButterflyStage from '@/assets/portfolio/first-birthday-butterfly-stage.jpg.asset.json';
import firstBirthdayLotusDecor from '@/assets/portfolio/first-birthday-lotus-decor.jpg.asset.json';
import celebrationEntranceBalloons from '@/assets/portfolio/celebration-entrance-balloons.jpg.asset.json';
import religiousFlowerPanelSfx from '@/assets/portfolio/religious-flower-panel-sfx.png.asset.json';
import religiousFestivalEntrance from '@/assets/portfolio/religious-festival-entrance.png.asset.json';
import stageFoamVideo from '@/assets/portfolio/stage-foam-effects.mp4.asset.json';
import stageFoamPoster from '@/assets/portfolio/stage-foam-effects-poster.jpg.asset.json';
import weddingStageGoldWhite from '@/assets/portfolio/wedding-stage-gold-white.jpg.asset.json';
import ganeshPandalFloralThrone from '@/assets/portfolio/ganesh-pandal-floral-throne.png.asset.json';
import ganeshPandalIlluminated from '@/assets/portfolio/ganesh-pandal-illuminated.png.asset.json';
import diwaliFloralArchWelcome from '@/assets/portfolio/diwali-floral-arch-welcome.jpg.asset.json';
import birthdayBalloonArch from '@/assets/portfolio/birthday-balloon-arch.jpg.asset.json';
import weddingStageRevealVideo from '@/assets/portfolio/wedding-stage-reveal.mp4.asset.json';

export type PortfolioCategory =
  | 'weddings'
  | 'religious'
  | 'birthdays'
  | 'corporate'
  | 'stageSfx';

export interface PortfolioPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: { en: string; hi: string };
  /** An empty list intentionally keeps an unclear project in All Projects only. */
  categories: PortfolioCategory[];
}

/**
 * Genuine, unmodified project photographs supplied by the business. Do not add
 * stock or generated imagery here. The duplicate WA0034-2 upload is omitted.
 */
export const portfolioPhotos: PortfolioPhoto[] = [
  {
    id: 'wedding-stage-arches',
    src: weddingStageArches.url,
    width: 1920,
    height: 1440,
    alt: {
      en: 'White floral stage with sculpted arches and seating',
      hi: 'सफेद फूलों, मेहराबों और बैठने की व्यवस्था वाला स्टेज',
    },
    categories: ['weddings'],
  },
  {
    id: 'wedding-stage-lotus',
    src: weddingStageLotus.url,
    width: 1920,
    height: 1440,
    alt: {
      en: 'Illuminated lotus-inspired wedding stage with white flowers',
      hi: 'सफेद फूलों से सजा रोशन कमल-आकार का शादी का स्टेज',
    },
    categories: ['weddings'],
  },
  {
    id: 'wedding-stage-red-florals',
    src: weddingStageRedFlorals.url,
    width: 1920,
    height: 1440,
    alt: {
      en: 'Wedding stage decorated with red and white floral arrangements',
      hi: 'लाल और सफेद फूलों से सजा शादी का स्टेज',
    },
    categories: ['weddings'],
  },
  {
    id: 'haldi-marigold-backdrop',
    src: haldiMarigoldBackdrop.url,
    width: 1920,
    height: 1440,
    alt: {
      en: 'Haldi ceremony backdrop with marigold garlands and green leaf panels',
      hi: 'गेंदे की मालाओं और हरे पत्तों वाली हल्दी समारोह की सजावट',
    },
    categories: ['weddings'],
  },
  {
    id: 'first-birthday-butterfly-stage',
    src: firstBirthdayButterflyStage.url,
    width: 1920,
    height: 1440,
    alt: {
      en: 'First birthday stage with pastel balloons and butterfly decorations',
      hi: 'पेस्टल गुब्बारों और तितलियों से सजा पहले जन्मदिन का स्टेज',
    },
    categories: ['birthdays'],
  },
  {
    id: 'first-birthday-lotus-decor',
    src: firstBirthdayLotusDecor.url,
    width: 1440,
    height: 1920,
    alt: {
      en: 'First birthday decoration with balloons, lights and lotus details',
      hi: 'गुब्बारों, रोशनी और कमल की सजावट वाला पहला जन्मदिन',
    },
    categories: ['birthdays'],
  },
  {
    id: 'celebration-entrance-balloons',
    src: celebrationEntranceBalloons.url,
    width: 1440,
    height: 1920,
    alt: {
      en: 'Outdoor celebration entrance with pastel balloons and a floral walkway',
      hi: 'पेस्टल गुब्बारों और फूलों वाले रास्ते से सजा बाहरी प्रवेश मार्ग',
    },
    categories: [],
  },
  {
    id: 'religious-flower-panel-sfx',
    src: religiousFlowerPanelSfx.url,
    width: 849,
    height: 1211,
    alt: {
      en: 'Flower-framed religious display with upright flame effects',
      hi: 'फूलों से सजा धार्मिक प्रदर्शन और सीधे जलते स्पेशल इफेक्ट्स',
    },
    categories: ['religious', 'stageSfx'],
  },
  {
    id: 'religious-festival-entrance',
    src: religiousFestivalEntrance.url,
    width: 1224,
    height: 891,
    alt: {
      en: 'Red and marigold floral entrance for a religious celebration',
      hi: 'धार्मिक समारोह के लिए लाल फूलों और गेंदे से सजा प्रवेश द्वार',
    },
    categories: ['religious'],
  },
];

// Shared with the Instagram editorial panel so it also uses genuine project work.
export const photos: string[] = portfolioPhotos.map((photo) => photo.src);

export const videos = [
  {
    id: 'wedding-stage-reveal',
    src: weddingStageRevealVideo.url,
    poster: weddingStageLotus.url,
    caption: { en: 'Wedding stage reveal', hi: 'वेडिंग स्टेज की प्रस्तुति' },
  },
  {
    id: 'pandal-foam-work',
    src: stageFoamVideo.url,
    poster: stageFoamPoster.url,
    caption: { en: 'Pandal decoration and foam work', hi: 'पंडाल सजावट और फोम वर्क' },
  },
];
