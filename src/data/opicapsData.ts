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

export interface CapExample {
  id: string;
  title: string;
  src: string;
  alt: string;
}

export const BRAND_NAME = 'OPICAPS';
export const CTA_ANCHOR_ID = 'order-cta';
export const WHATSAPP_NUMBER = '+6285645745345';
export const WHATSAPP_URL = 'https://wa.me/6285645745345';

export const HERO_IMAGE_SRC = '/src/assets/images/hero_japanese_rider_cream_1795586143077.jpg';
export const CRAFT_IMAGE_SRC = '/assets/aistudio/A_iklan_custom_plugo_landing_page_gambar_topi_554b4474.jpg';

export const CAP_EXAMPLES: CapExample[] = [
  {
    id: 'latar-susu',
    title: 'Latar Susu',
    src: '/assets/aistudio/Latar_Susu_1_c6b2a16a.jpg',
    alt: 'Custom cycling cap with cow-spot print, navy stripes, and Latar Susu branding',
  },
  {
    id: 'arista-food',
    title: 'Arista Botanical & Bites',
    src: '/assets/aistudio/ARISTA_2_3e148f9f.jpg',
    alt: 'Olive green custom cycling cap with illustrated food, coffee, and leaf doodles',
  },
  {
    id: 'vamos-padel',
    title: 'Vamos Padel',
    src: '/assets/aistudio/vamos_blue_00012003.jpg',
    alt: 'Royal blue custom cycling cap with hot pink center stripe and Vamos Padel text',
  },
  {
    id: 'pedal-to-padel',
    title: 'From Pedal to Padel',
    src: '/assets/aistudio/from_pedal_to_padel_de5d7440.jpg',
    alt: 'Black custom cycling cap patterned with padel rackets and neon balls',
  },
  {
    id: 'birong',
    title: 'Birong Series',
    src: '/assets/aistudio/birong_55b50c8d.jpg',
    alt: 'Custom cycling caps in geometric stained-glass and red squiggle patterns for Birong',
  },
  {
    id: 'paint-splash-names',
    title: 'Splash Name Editions',
    src: '/assets/aistudio/DSC01434_c664724d.JPG',
    alt: 'Colorful paint-splash custom cycling caps with individual names printed under each brim',
  },
  {
    id: 'labs-go',
    title: 'LABS GO',
    src: '/assets/aistudio/LABS_GO_BARU_3722caf0.jpg',
    alt: 'Blue, yellow, and dark navy custom cycling cap featuring the LABS GO logo',
  },
  {
    id: 'never-stop',
    title: 'Never Stop Yellow',
    src: '/assets/aistudio/Sinergia_6_92ed3d9c.jpg',
    alt: 'Bright yellow custom cycling caps with Never Stop printed under black brims',
  },
  {
    id: 'bapak-tiga-anak',
    title: 'Bapak Tiga Anak',
    src: '/assets/aistudio/bapak_tiga_anak_2_013ffe7e.jpg',
    alt: 'Custom cycling cap with red, white, and blue racing stripe and Bapak Tiga Anak crest',
  },
  {
    id: 'brotherhood',
    title: 'Brotherhood Batch',
    src: '/assets/aistudio/DSC01492_5502fa26.JPG',
    alt: 'Community batch of orange and blue patterned Brotherhood cycling caps with custom boxes',
  },
  {
    id: 'camo-pink-purple',
    title: 'Neon Camo',
    src: '/assets/aistudio/camo_pink_ungu_AFC_2_a851ca45.png',
    alt: 'Custom cycling cap in vibrant purple, yellow, light blue, and pink camouflage print',
  },
  {
    id: 'johor',
    title: 'Johor Heritage',
    src: '/assets/aistudio/johor_9e981c91.jpg',
    alt: 'Red, white, and blue custom cycling cap with Johor lettering and calligraphy on the brim',
  },
  {
    id: 'custom-names-batch',
    title: 'Personalized Rider Caps',
    src: '/assets/aistudio/DSC01292_6c86a2dc.jpg',
    alt: 'Batch of red, yellow, and blue cycling caps customized with individual rider names',
  },
  {
    id: 'sterling-heights',
    title: 'Sterling Heights Club',
    src: '/assets/aistudio/Sterling_Heights_2b31bf9d.jpg',
    alt: 'Blue and black custom club cycling caps with matching boxes, stickers, and keychains',
  },
];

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
