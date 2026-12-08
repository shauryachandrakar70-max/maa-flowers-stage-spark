import type { Lang } from '@/i18n/content';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface ServiceGroup {
  title?: BilingualText;
  items: BilingualText[];
}

export interface ServiceCategory {
  id: string;
  index: string;
  image: string;
  featured?: boolean;
  title: BilingualText;
  desc: BilingualText;
  groups: ServiceGroup[];
}

const b = (en: string, hi: string): BilingualText => ({ en, hi });

export const categories: ServiceCategory[] = [
  {
    id: 'wedding',
    index: '01',
    featured: true,
    image:
      'https://images.pexels.com/photos/12432503/pexels-photo-12432503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Wedding Decorations', 'शादी एवं विवाह सजावट'),
    desc: b(
      'Complete wedding décor — from grand stages and mandaps to floral entrances.',
      'भव्य स्टेज और मंडप से लेकर फूलों के प्रवेश द्वार तक — पूरी शादी की सजावट।'
    ),
    groups: [
      {
        items: [
          b('Wedding Stage Decoration', 'शादी के स्टेज की सजावट'),
          b('Wedding Mandap Decoration', 'विवाह मंडप की सजावट'),
          b('Floral Entry Gate', 'फूलों का प्रवेश द्वार'),
          b('Bride and Groom Seating Decoration', 'दूल्हा-दुल्हन के बैठने की जगह की सजावट'),
          b('Wedding Aisle Decoration', 'शादी के गलियारे की सजावट'),
          b('Wedding Entrance Decoration', 'शादी के प्रवेश द्वार की सजावट'),
          b('Wedding Car Decoration', 'शादी की कार की सजावट'),
          b('Wedding Varmala Stage', 'वरमाला स्टेज की सजावट'),
          b('Reception Stage Decoration', 'रिसेप्शन स्टेज की सजावट'),
          b('Haldi and Mehendi Decoration', 'हल्दी और मेहंदी की सजावट'),
        ],
      },
    ],
  },
  {
    id: 'religious',
    index: '02',
    image:
      'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Religious & Festival Decorations', 'धार्मिक एवं त्योहारों की सजावट'),
    desc: b(
      'Devotionally inspired pandals, puja and festival décor for every occasion.',
      'हर पर्व के लिए पंडाल, पूजा और त्योहारों की भक्तिपूर्ण सजावट।'
    ),
    groups: [
      {
        title: b('Pandal Decorations', 'पंडाल सजावट'),
        items: [
          b('Ganesh Chaturthi Pandal Decoration', 'गणेश चतुर्थी पंडाल सजावट'),
          b('Durga Puja Pandal Decoration', 'दुर्गा पूजा पंडाल सजावट'),
          b('Navratri Pandal Decoration', 'नवरात्रि पंडाल सजावट'),
          b('Other Religious & Festival Pandal Decorations', 'अन्य धार्मिक एवं त्योहारों की पंडाल सजावट'),
        ],
      },
      {
        title: b('Other Religious & Festival Decorations', 'अन्य धार्मिक एवं त्योहारों की सजावट'),
        items: [
          b('Puja Decoration', 'पूजा की सजावट'),
          b('Mandir Decoration', 'मंदिर की सजावट'),
          b('Home Mandir Decoration', 'घर के मंदिर की सजावट'),
          b('Bhagwat Katha Decoration', 'श्रीमद्भागवत कथा की सजावट'),
          b('Ganesh Chaturthi Decoration', 'गणेश चतुर्थी की सजावट'),
          b('Durga Puja Decoration', 'दुर्गा पूजा की सजावट'),
          b('Diwali Decoration', 'दीपावली की सजावट'),
          b('Navratri Decoration', 'नवरात्रि की सजावट'),
          b('Janmashtami Decoration', 'जन्माष्टमी की सजावट'),
          b('Festival Entrance Decoration', 'त्योहारों के प्रवेश द्वार की सजावट'),
          b('Home Festival Decoration', 'घर के त्योहारों की सजावट'),
          b('Traditional Flower and Toran Decoration', 'पारंपरिक फूल और तोरण सजावट'),
        ],
      },
    ],
  },
  {
    id: 'birthday',
    index: '03',
    image:
      'https://images.pexels.com/photos/34278805/pexels-photo-34278805.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Birthday & Party Decorations', 'जन्मदिन एवं पार्टी की सजावट'),
    desc: b(
      'Joyful themes, balloons and backdrops for birthdays and anniversaries.',
      'जन्मदिन और वर्षगांठ के लिए गुब्बारों, थीम और बैकड्रॉप की खुशनुमा सजावट।'
    ),
    groups: [
      {
        items: [
          b('Birthday Stage Decoration', 'जन्मदिन स्टेज की सजावट'),
          b('Balloon Decoration', 'गुब्बारों की सजावट'),
          b('Flower Backdrop', 'फूलों का बैकड्रॉप'),
          b("Kids' Birthday Themes", 'बच्चों के जन्मदिन की थीम'),
          b('First Birthday Decoration', 'पहले जन्मदिन की सजावट'),
          b('Anniversary Decoration', 'वर्षगांठ की सजावट'),
          b('Surprise Party Decoration', 'सरप्राइज़ पार्टी की सजावट'),
          b('Cake Table Decoration', 'केक टेबल की सजावट'),
          b('Welcome Baby Decoration', 'बच्चे के स्वागत की सजावट'),
        ],
      },
    ],
  },
  {
    id: 'corporate',
    index: '04',
    image:
      'https://images.pexels.com/photos/37975405/pexels-photo-37975405.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Corporate & Commercial Decorations', 'कॉर्पोरेट एवं व्यावसायिक सजावट'),
    desc: b(
      'Elegant décor for hotels, offices, launches and corporate events.',
      'होटल, कार्यालय, लॉन्च और कॉर्पोरेट कार्यक्रमों के लिए शानदार सजावट।'
    ),
    groups: [
      {
        items: [
          b('Hotel Decorations', 'होटल की सजावट'),
          b('Restaurant Decorations', 'रेस्टोरेंट की सजावट'),
          b('Office Inauguration', 'कार्यालय उद्घाटन की सजावट'),
          b('Shop Opening Ceremony', 'दुकान के उद्घाटन की सजावट'),
          b('Corporate Events', 'कॉर्पोरेट कार्यक्रमों की सजावट'),
          b('Business Launch Events', 'व्यावसायिक लॉन्च कार्यक्रम'),
          b('Conference Stage Decoration', 'सम्मेलन स्टेज की सजावट'),
          b('Exhibition Decoration', 'प्रदर्शनी की सजावट'),
          b('Home Inauguration', 'गृह प्रवेश की सजावट'),
        ],
      },
    ],
  },
  {
    id: 'room',
    index: '05',
    image:
      'https://images.pexels.com/photos/33852487/pexels-photo-33852487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Room Decorations', 'कमरे की सजावट'),
    desc: b(
      'Intimate room styling with flowers, petals, candles and ceiling décor.',
      'फूलों, पंखुड़ियों, मोमबत्तियों और छत की सजावट से कमरे की सुंदर सज्जा।'
    ),
    groups: [
      {
        items: [
          b('Romantic Bedroom Decoration', 'रोमांटिक बेडरूम की सजावट'),
          b('Honeymoon Room Decoration', 'हनीमून रूम की सजावट'),
          b('Anniversary Room Decoration', 'वर्षगांठ रूम की सजावट'),
          b('Birthday Room Decoration', 'जन्मदिन रूम की सजावट'),
          b('Hotel Room Decoration', 'होटल रूम की सजावट'),
          b('Rose Petal Decoration', 'गुलाब की पंखुड़ियों की सजावट'),
          b('Flower Ceiling Decoration', 'छत की फूल सजावट'),
          b('Bed Decoration', 'बेड की सजावट'),
          b('Candle and Flower Arrangements', 'मोमबत्ती और फूलों की सजावट'),
        ],
      },
    ],
  },
  {
    id: 'floral-gifting',
    index: '06',
    image:
      'https://images.pexels.com/photos/931177/pexels-photo-931177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    title: b('Floral Arrangements & Gifting', 'फूलों की सजावट एवं उपहार'),
    desc: b(
      'Fresh bouquets, elegant floral arrangements and thoughtful custom gifts.',
      'ताज़े फूलों के गुलदस्ते, सुंदर पुष्प सज्जा और खास कस्टम उपहार।'
    ),
    groups: [
      {
        items: [
          b('Fresh Flower Bouquets', 'ताज़े फूलों के गुलदस्ते'),
          b('Premium Flower Bouquets', 'प्रीमियम फूलों के गुलदस्ते'),
          b('Rose Bouquets', 'गुलाब के गुलदस्ते'),
          b('Flower Baskets', 'फूलों की टोकरियाँ'),
          b('Flower Boxes', 'फूलों के बॉक्स'),
          b('Table Floral Arrangements', 'मेज़ की पुष्प सज्जा'),
          b('Car Flower Decoration', 'कार की फूल सजावट'),
          b('Custom Floral Gifts', 'कस्टम पुष्प उपहार'),
        ],
      },
    ],
  },
];

export const pick = (t: BilingualText, lang: Lang) => (lang === 'hi' ? t.hi : t.en);
