export const photos: string[] = [
  'https://images.pexels.com/photos/12432503/pexels-photo-12432503.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/16120233/pexels-photo-16120233.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/36652869/pexels-photo-36652869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/13156145/pexels-photo-13156145.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/35872915/pexels-photo-35872915.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/33417234/pexels-photo-33417234.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/33469001/pexels-photo-33469001.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/33852487/pexels-photo-33852487.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/34278805/pexels-photo-34278805.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

const VEED_BASE = 'https://www.veed.io/view/embed?v=';
export const veedEmbed = (id: string) => `${VEED_BASE}${id}`;

// Placeholder video URLs — swap these for the business's real video links.
export const videos: { id: string; caption: { en: string; hi: string } }[] = [
  {
    id: 'b259e76c-6ba2-4b4a-8a3a-PLACEHOLDER1',
    caption: { en: 'Wedding stage reveal', hi: 'वेडिंग स्टेज की प्रस्तुति' },
  },
  {
    id: 'd1c4f2e8-91b7-4c2a-9d5e-PLACEHOLDER2',
    caption: { en: 'Floral entry gate', hi: 'फूलों का प्रवेश द्वार' },
  },
  {
    id: 'e7a3b5c9-28d4-4f61-b8c2-PLACEHOLDER3',
    caption: { en: 'Reception lighting & SFX', hi: 'रिसेप्शन लाइटिंग और SFX' },
  },
];
