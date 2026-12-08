const WHATSAPP_MESSAGE =
  'Hello MAA Flowers and Stage SFX, I am interested in your decoration services. I would like to discuss my event requirements and get a customised quotation.';

const waLink = (digits: string) => `https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const site = {
  name: 'MAA Flowers and Stage SFX',
  tagline: 'Wedding & Event Decoration',
  address: 'Maratha Para, Near Sai Mandir, Dhamtari, Chhattisgarh, India',
  addressHi: 'मराठा पारा, साईं मंदिर के पास, धमतरी, छत्तीसगढ़, भारत।',
  phones: [
    { display: '+91 70001 31325', tel: '+917000131325' },
    { display: '+91 88394 13609', tel: '+918839413609' },
  ],
  whatsapp: {
    number: '+91 7000131325',
    link: waLink('917000131325'),
    secondaryLink: waLink('918839413609'),
  },
  instagram: {
    username: '@maa_flowers_stage_sfx_firework',
    url: 'https://www.instagram.com/maa_flowers_stage_sfx_firework/',
  },
};

export const WHATSAPP_LINK = site.whatsapp.link;
