export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconKey: 'single' | 'free-design' | 'no-min' | 'fast' | 'consult';
}

export interface OrderStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_NAME = 'OPICAPS';
export const CTA_ANCHOR_ID = 'order-cta';
export const WHATSAPP_NUMBER = '+6285645745345';
export const WHATSAPP_URL = 'https://wa.me/6285645745345';

export const HERO_IMAGE_SRC = '/src/assets/images/hero_japanese_rider_cream_1795586143077.jpg';
export const CRAFT_IMAGE_SRC = '/assets/aistudio/A_iklan_custom_plugo_landing_page_gambar_topi_554b4474.jpg';

export const BENEFITS: BenefitItem[] = [
  {
    id: 'one-piece',
    title: 'Order just one piece',
    description: 'Want a single custom cap made just for your daily rides? We happily make one-offs.',
    iconKey: 'single',
  },
  {
    id: 'free-design',
    title: 'Totally free design',
    description: 'Zero extra design fee. You only pay for the cap itself.',
    iconKey: 'free-design',
  },
  {
    id: 'no-minimum',
    title: 'No minimum order',
    description: 'Solo rider or a full peloton—order 1 cap or 20 caps with no minimum quantity.',
    iconKey: 'no-min',
  },
  {
    id: 'fast-process',
    title: 'Fast process',
    description: 'Orders under 10 pieces wrap up production in just 7 working days.',
    iconKey: 'fast',
  },
  {
    id: 'free-design-help',
    title: 'Free design help',
    description: 'Not a designer? Chat with us and we will help bring your rough idea to life.',
    iconKey: 'consult',
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    number: '01',
    title: 'Chat and share your idea',
    description:
      "Just tell us what kind of cap you're dreaming of. It can be a base color or a rough sketch on paper. Send it over first, the important thing is that we get your idea.",
  },
  {
    number: '02',
    title: 'Talk through the details together',
    description:
      "We'll check the cap shape, the colors, and where the logo or text goes. If something doesn't feel right, just say so before production starts.",
  },
  {
    number: '03',
    title: 'Your cap gets made just like we talked',
    description:
      'Once everything is good to go, your cap goes straight into production exactly as ordered. What you see while we chat is what you get.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ery-a',
    name: 'Ery A',
    role: 'Brompton Enthusiast',
    quote: 'OPICAPS always looks so cool on every ride. Thanks! ❤️❤️',
  },
  {
    id: 'kodrat',
    name: 'Kodrat',
    role: 'Brompton Lover',
    quote: 'Our community got way cooler with custom OPICAPS caps.',
  },
  {
    id: 'chandra',
    name: 'Chandra',
    role: 'Roadbiker and Runner',
    quote: 'No other words for it except GREAT and AWESOME.',
  },
  {
    id: 'nongkiws',
    name: 'Nongkiws',
    role: 'Professional and Runner',
    quote: 'Eye-catching, colorful design, and it lasts a long time.',
  },
  {
    id: 'pram',
    name: 'Pram',
    role: 'Brompton Lover',
    quote:
      "Love the service, and the results are always satisfying. I've ordered several times. Wishing you success!",
  },
  {
    id: 'ervin',
    name: 'Ervin',
    role: 'Money Collector',
    quote: 'Looks awesome, thanks a lot, bro! The whole family is super happy.',
  },
  {
    id: 'iwan',
    name: 'Iwan',
    role: 'Bike-to-Work, Jakarta',
    quote: 'Easy to consult with, and the result is really satisfying.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'single-cap',
    question: 'Can I order just one cap?',
    answer: "Yes, you can order a single cap. There's no minimum order.",
  },
  {
    id: 'custom-design',
    question: 'Can the design be made the way I want?',
    answer: 'Yes! You can customize colors, patterns, names, text, and logos.',
  },
  {
    id: 'design-help',
    question: 'Do you help with the design?',
    answer: 'Yes, design consultation is free. (Only for serious buyers.)',
  },
  {
    id: 'production-time',
    question: 'How long does production take?',
    answer: 'For orders under 10 pcs, production takes 7 working days.',
  },
  {
    id: 'community-order',
    question: 'Can I order for my community?',
    answer:
      "Absolutely. For group orders of several caps, just message us on WhatsApp with how many you need and we'll send you a quote.",
  },
  {
    id: 'how-to-order',
    question: 'How do I order?',
    answer:
      "Click the WhatsApp button, send us your design idea, then confirm the price and we'll start processing your order.",
  },
];
