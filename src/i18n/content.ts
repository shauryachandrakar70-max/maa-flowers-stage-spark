export type Lang = 'en' | 'hi';

export interface Strings {
  nav: { home: string; services: string; work: string; contact: string };
  buttons: { callUs: string; callNow: string; whatsapp: string; whatsappUs: string };
  hero: {
    name: string;
    location: string;
    tagline: string;
    subtitle: string;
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
    buttons: {
      callUs: 'Call Us',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      whatsappUs: 'WhatsApp Us',
    },
    hero: {
      name: 'MAA Flowers and Stage SFX',
      location: 'Dhamtari, Chhattisgarh',
      tagline: 'We Decorate Your Moments. You Make Them Memories.',
      subtitle:
        'From beautiful weddings and vibrant festivals to birthdays and special celebrations, we make every occasion more memorable with thoughtful decoration.',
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
      heading: 'A Glimpse Of Our Decorations',
      sub: 'Real moments styled by our team across weddings, festivals and celebrations.',
      photos: 'Photos',
      videos: 'Videos',
      playHint: 'Tap to play',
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
        'Premium wedding and event decoration services across Dhamtari and Chhattisgarh.',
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
    buttons: {
      callUs: 'कॉल करें',
      callNow: 'अभी कॉल करें',
      whatsapp: 'व्हाट्सएप',
      whatsappUs: 'व्हाट्सएप करें',
    },
    hero: {
      name: 'MAA Flowers and Stage SFX',
      location: 'धमतरी, छत्तीसगढ़',
      tagline: 'हम आपके खास पलों को खूबसूरत यादों में बदलते हैं।',
      subtitle:
        'शादी, त्योहार, जन्मदिन और हर खास अवसर के लिए खूबसूरत एवं यादगार सजावट।',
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
      heading: 'हमारी सजावट की झलक',
      sub: 'शादी, त्योहारों और जश्नों में हमारी टीम द्वारा सजाए गए कुछ पल।',
      photos: 'तस्वीरें',
      videos: 'वीडियो',
      playHint: 'चलाने के लिए दबाएँ',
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
