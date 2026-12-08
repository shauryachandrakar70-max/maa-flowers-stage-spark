export type Lang = 'en' | 'hi';

export interface Strings {
  nav: { home: string; services: string; work: string; contact: string };
  languageSwitch: { toHindi: string; toEnglish: string };
  buttons: { callUs: string; callNow: string; whatsapp: string; whatsappUs: string };
  hero: {
    name: string;
    location: string;
    tagline: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    sub: string;
    explore: string;
    getQuote: string;
    close: string;
    callToAsk: string;
  };
  work: {
    eyebrow: string;
    heading: string;
    sub: string;
    photos: string;
    videos: string;
    playHint: string;
    videoFallback: string;
    filterLabel: string;
    viewPhoto: string;
    viewer: string;
    closeViewer: string;
    previousPhoto: string;
    nextPhoto: string;
    emptyCategory: string;
    exploreAll: string;
    categories: {
      all: string;
      weddings: string;
      religious: string;
      birthdays: string;
      corporate: string;
      rooms: string;
      stageSfx: string;
    };
  };
  journey: {
    eyebrow: string;
    heading: string;
    description: string;
    established: string;
    projects: string;
    supporting: string;
  };
  instagram: {
    eyebrow: string;
    heading: string;
    description: string;
    follow: string;
    photoAlt: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    waSub: string;
    quoteCta: string;
  };
  footer: {
    about: string;
    callUs: string;
    visitUs: string;
    messageUs: string;
    messageText: string;
    rights: string;
  };
}

export const strings: Record<Lang, Strings> = {
  en: {
    nav: { home: 'Home', services: 'Services', work: 'Our Work', contact: 'Contact' },
    languageSwitch: { toHindi: 'हिन्दी में बदलें', toEnglish: 'Switch to English' },
    buttons: {
      callUs: 'Call Us',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      whatsappUs: 'WhatsApp Us',
    },
    hero: {
      name: 'MAA Flowers and Stage SFX',
      location: 'Dhamtari, Chhattisgarh',
      tagline: 'We decorate your moments. We make them memories.',
    },
    services: {
      eyebrow: 'What We Do',
      heading: 'Our Service Categories',
      sub: 'Six signature categories — open any category to see every service we offer under it.',
      explore: 'View Details',
      getQuote: 'Get a Custom Quote',
      close: 'Close',
      callToAsk: 'Call to Discuss',
    },
    work: {
      eyebrow: 'Our Work',
      heading: 'Every Celebration Has a Story.',
      sub: "Explore a collection of celebrations we've helped bring to life — from beautiful wedding stages and traditional pandals to unforgettable special occasions.",
      photos: 'Photos',
      videos: 'Videos',
      playHint: 'Tap to play',
      videoFallback: 'Your browser does not support this video.',
      filterLabel: 'Filter projects by category',
      viewPhoto: 'View photograph',
      viewer: 'Project photograph viewer',
      closeViewer: 'Close photograph viewer',
      previousPhoto: 'Previous photograph',
      nextPhoto: 'Next photograph',
      emptyCategory: 'No photographs in this category yet. Explore All Projects to see more.',
      exploreAll: 'Explore All Our Work',
      categories: {
        all: 'All Projects',
        weddings: 'Weddings',
        religious: 'Religious & Festivals',
        birthdays: 'Birthdays & Parties',
        corporate: 'Corporate Events',
        rooms: 'Room Decorations',
        stageSfx: 'Stage SFX',
      },
    },
    journey: {
      eyebrow: 'Our Journey',
      heading: 'Creating Beautiful Celebrations Since 2021.',
      description:
        'From intimate celebrations to grand wedding setups, we bring creativity, thoughtful details and dedication to every occasion. Since 2021, MAA Flowers and Stage SFX has been helping make special moments more beautiful and memorable.',
      established: 'Established',
      projects: 'Successful Projects Delivered',
      supporting:
        'Every project reflects our commitment to thoughtful decoration, creative execution and memorable celebrations.',
    },
    instagram: {
      eyebrow: 'Instagram',
      heading: 'Love What You See? Follow Our Journey.',
      description: 'Explore more of our decoration work and latest celebrations on Instagram.',
      follow: 'Follow Us on Instagram',
      photoAlt: 'Wedding and event decoration from our portfolio',
    },
    contact: {
      eyebrow: 'Get In Touch',
      heading: 'Contact Us',
      intro:
        'Planning an event? Call or message us directly — we reply quickly and offer customised quotations for every budget.',
      waSub: 'Chat with us directly and get a reply within minutes.',
      quoteCta: 'Get a Custom Quote',
    },
    footer: {
      about:
        '\u00a0Wedding and other event decoration services across Dhamtari and Chhattisgarh.',
      callUs: 'Call Us',
      visitUs: 'Visit Us',
      messageUs: 'Message Us',
      messageText:
        'Prefer texting? Send us a WhatsApp message with your event details and we will prepare a customised quotation.',
      rights: 'Dhamtari, Chhattisgarh',
    },
  },
  hi: {
    nav: { home: 'होम', services: 'सेवाएँ', work: 'हमारा काम', contact: 'संपर्क करें' },
    languageSwitch: { toHindi: 'हिन्दी में बदलें', toEnglish: 'Switch to English' },
    buttons: {
      callUs: 'कॉल करें',
      callNow: 'अभी कॉल करें',
      whatsapp: 'व्हाट्सएप',
      whatsappUs: 'व्हाट्सएप करें',
    },
    hero: {
      name: 'MAA Flowers and Stage SFX',
      location: 'धमतरी, छत्तीसगढ़',
      tagline: 'हम आपके पलों को सजाते हैं। हम उन्हें यादों में बदलते हैं।',
    },
    services: {
      eyebrow: 'हमारी सेवाएँ',
      heading: 'सेवाओं की श्रेणियाँ',
      sub: 'छह प्रमुख सेवा श्रेणियाँ — किसी भी श्रेणी पर क्लिक करें और उसकी सभी सेवाएँ देखें।',
      explore: 'सभी सेवाएँ देखें',
      getQuote: 'कस्टम कोटेशन पाएं',
      close: 'बंद करें',
      callToAsk: 'बातचीत के लिए कॉल करें',
    },
    work: {
      eyebrow: 'हमारा काम',
      heading: 'हर जश्न की अपनी एक कहानी होती है।',
      sub: 'खूबसूरत शादी के स्टेज और पारंपरिक पंडालों से लेकर यादगार खास अवसरों तक — हमारे सजाए हुए जश्नों का संग्रह देखें।',
      photos: 'तस्वीरें',
      videos: 'वीडियो',
      playHint: 'चलाने के लिए दबाएँ',
      videoFallback: 'आपका ब्राउज़र इस वीडियो को नहीं चला सकता।',
      filterLabel: 'श्रेणी के अनुसार प्रोजेक्ट देखें',
      viewPhoto: 'तस्वीर बड़ी करके देखें',
      viewer: 'प्रोजेक्ट की तस्वीर देखें',
      closeViewer: 'तस्वीर बंद करें',
      previousPhoto: 'पिछली तस्वीर',
      nextPhoto: 'अगली तस्वीर',
      emptyCategory: 'इस श्रेणी में अभी कोई तस्वीर नहीं है। और तस्वीरें देखने के लिए सभी प्रोजेक्ट चुनें।',
      exploreAll: 'हमारा पूरा काम देखें',
      categories: {
        all: 'सभी प्रोजेक्ट',
        weddings: 'शादियाँ',
        religious: 'धार्मिक एवं त्योहारों की सजावट',
        birthdays: 'जन्मदिन एवं पार्टियाँ',
        corporate: 'कॉर्पोरेट इवेंट्स',
        rooms: 'कमरे की सजावट',
        stageSfx: 'स्टेज SFX',
      },
    },
    journey: {
      eyebrow: 'हमारा सफर',
      heading: '2021 से खूबसूरत जश्न और यादें सजा रहे हैं।',
      description:
        'छोटे पारिवारिक समारोहों से लेकर भव्य शादियों तक, हम हर अवसर को खूबसूरत और यादगार बनाने के लिए रचनात्मकता, बारीकियों और समर्पण के साथ काम करते हैं।',
      established: 'स्थापना',
      projects: 'सफलतापूर्वक पूरे किए गए प्रोजेक्ट',
      supporting:
        'हर प्रोजेक्ट में बारीकी से की गई सजावट, रचनात्मक प्रस्तुति और यादगार जश्न के प्रति हमारी प्रतिबद्धता झलकती है।',
    },
    instagram: {
      eyebrow: 'Instagram',
      heading: 'क्या आपको हमारा काम पसंद आया? हमारे सफर से जुड़ें।',
      description: 'Instagram पर हमारी सजावट के और काम और नवीनतम जश्न देखें।',
      follow: 'Instagram पर हमें फॉलो करें',
      photoAlt: 'हमारे पोर्टफोलियो से शादी और इवेंट की सजावट',
    },
    contact: {
      eyebrow: 'हमसे जुड़ें',
      heading: 'संपर्क करें',
      intro:
        'कोई जश्न की योजना बना रहे हैं? सीधे कॉल करें या व्हाट्सएप पर संदेश भेजें — हम जल्दी जवाब देते हैं और हर बजट के अनुसार कस्टम कोटेशन देते हैं।',
      waSub: 'सीधे हमें व्हाट्सएप करें और मिनटों में जवाब पाएं।',
      quoteCta: 'कस्टम कोटेशन पाएं',
    },
    footer: {
      about:
        'धमतरी और छत्तीसगढ़ में शादी एवं कार्यक्रमों की सजावट की प्रीमियम सेवाएँ।',
      callUs: 'कॉल करें',
      visitUs: 'हमारा पता',
      messageUs: 'संदेश भेजें',
      messageText:
        'संदेश भेजना पसंद है? व्हाट्सएप पर अपने कार्यक्रम की जानकारी भेजें — हम आपके लिए अनुकूलित कोटेशन तैयार करेंगे।',
      rights: 'धमतरी, छत्तीसगढ़',
    },
  },
};
