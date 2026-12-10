// All copy is verbatim from flyhighyoga.com (captured 10 Dec 2026), typos kept.
// Condensing is done only by cutting whole sentences. See docs/source-audit/03-content-inventory.md.
import faqRaw from './faq-raw.json';
import teamData from './team.json';

export const contact = {
  email: 'contact@flyhighyoga.com',
  support: 'support@flyhighyoga.com',
  phone: '+62 813-3939-3257',
  wa: '6281339393257',
  address: 'Ubud, Bali, Indonesia',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/flyhighyoga/' },
    { label: 'Facebook', href: 'https://www.facebook.com/flyhighyoga' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCONhUQ1mx9EC_L2X6abHiDg' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/flyhighyoga/' },
  ],
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'trainings', label: 'Trainings' },
  { id: 'team', label: 'Team' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  title: 'Creative Aerial Yoga',
  lead: 'Learn to Fly High and experience the fun and freedom of aerial yoga wherever your heart desires.',
  slides: [
    { src: '/img/hero-1.webp', posM: '78% 60%', alt: 'Two FlyHighYoga practitioners inverted in their belts above a Bali beach' },
    { src: '/img/hero-2.webp', posM: '24% 50%', alt: 'Two flyers in mirrored poses in FlyHighYoga belts against a blue sky' },
    { src: '/img/hero-3.webp', posM: '16% 50%', alt: 'Two flyers with arms spread wide, hanging in belts over the sea' },
    { src: '/img/hero-4.webp', posM: '12% 60%', alt: 'Two flyers hanging upside down over the ocean at dusk' },
  ],
  facts: ['Ubud, Bali since 2012', 'Yoga Alliance RYS® 200, 300, 500 & YACEP', 'Taught in yoga studios all around the world'],
};

export const about = {
  title: 'About FlyHighYoga',
  paragraphs: [
    'The beauty of aerial yoga is that it invokes a pure sense of joy and childlike abandon. This alignment of the spirit with the physical practice dissolves fear and builds a sense of trust in our own capabilities.',
    'Inspired by Iyengar Yoga traditions the practice and trademarked FlyHighYoga Belt was created and launched by Director, Jose Luis Jimenez in Ubud, Bali in 2012.',
    'FlyHighYoga is more than just aerial acrobatics or anti-gravity fitness it is to be experienced as prop-based yoga for overall optimisation of alignment and spinal health.',
  ],
  accreditation: 'FlyHighYoga has been a registered RYS® 200, RYS® 300, RYS® 500 yoga school with Yoga Alliance since 2013 and is an international yoga brand.',
  quote: {
    text: 'Recently I felt that I lost some excitement on my daily practice so I was looking for a complimentary yoga style. I found it in Ubud. Now I enjoy to do yoga in the air practicing FlyHigh on the FlyHighYoga Belt.',
    by: 'Nathan A',
  },
  video: { id: 'xuj8ucCWVdk', title: 'FlyHighYoga — Creative Aerial Yoga' },
  photos: [
    { src: '/img/about-straps.webp', alt: 'A practitioner holding the belt straps, looking out over the jungle', pos: '58% 50%' },
    { src: '/img/tutorial-poster.webp', alt: 'A flyer inverted in the FlyHighYoga belt against open sky', pos: '50% 40%' },
    { src: '/img/about-backbend.webp', alt: 'A supported backbend in the belt between timber posts by the sea', pos: '52% 50%' },
  ],
};

export const colours = [
  // sampled from the packshots
  { id: 'purple', label: 'Purple', hex: '#4A3A86' },
  { id: 'red', label: 'Red', hex: '#7A2032' },
  { id: 'pink', label: 'Pink', hex: '#B54178' },
  { id: 'green', label: 'Green', hex: '#23493A' },
  { id: 'turquoise', label: 'Turquoise', hex: '#0E6A80' },
];

export const products = [
  {
    id: 'kit',
    tab: 'Starter Kit',
    name: 'Starter Kit: FlyHighYoga® Belt + Handles',
    price: 154.99,
    colours: ['purple', 'red', 'pink', 'green', 'turquoise'],
    image: (c) => `/img/kit-${c}.webp`,
    text: 'The FlyHighYoga® Belt and Handles bundle is a great addition to any fitness lover and yoga practitioner. It can be used for performing aerial yoga, exercises to decompress the spine, and for working out your core muscles.',
    includes: ['1 x FlyHighYoga® Belt', 'Adjuster Hanging Straps x 2 (each is 1 meter long)', '2 x FHY Wooden Secure Blocks', 'Care & Carry Bag', 'Hanging Instruction Booklet', 'FlyHighYoga® Handles'],
  },
  {
    id: 'belt',
    tab: 'Belt',
    name: 'FlyHighYoga® Belt',
    price: 116.99,
    colours: ['purple', 'green', 'red', 'pink', 'turquoise'],
    image: (c) => `/img/belt-${c}.webp`,
    text: 'The FlyHighYoga® Belt is a fantastic tool that can be used for performing aerial yoga, for exercising, and for decompressing the spine. the FHY Belt is lightweight, easy to carry around, and simple to install.',
    includes: ['1 x FlyHighYoga® Belt', 'Adjuster Hanging Straps x 2 (each is 1 meter long)', '2 x FHY Wooden Secure Blocks', 'Care & carry bag', 'Hanging Instruction Booklet'],
  },
  {
    id: 'handles',
    tab: 'Handles',
    name: 'FlyHighYoga® Handles',
    price: 78.99,
    colours: [],
    image: () => '/img/handles.webp',
    text: 'FlyHighYoga® Handles are the perfect complementary accessory for Aerial Yoga and Fitness lovers. The FlyHighYoga® Handles are designed to be used in combination with the FlyHighYoga® Belt or other hanging belts in order to improve your pectoral, triceps, and biceps workout.',
    includes: ['Non-slip black durable sponge foam grip', 'Product weight: 0.5kg'],
  },
];

export const beltBenefits = [
  { title: 'Relieves back pain', text: 'Inversion therapy is an amazing tool for your back. Improve your back bends: when you practice passive, inverted backbends, you can hold yoga back bend poses much longer without fatigue' },
  { title: 'Health benefits', text: 'Whether using it for inversion therapy for spinal decompression or upper body strength building, the versatile yoga inversion sling is sure to invigorate your health' },
  { title: 'Pro-grade high quality', text: 'this is the same model used in FLYHIGHYOGA teacher trainings worldwide. crafted from high strength parachute material fabric.' },
  { title: 'Quick and easy to install', text: 'It takes just a few mins to install. Our online YouTube videos show you how to setup from an exposed beam, in a tree, wherever you want.' },
  { title: 'Guaranteed for life', text: "We confidently believe in the quality of our yoga swing trapeze. Guarantee for life means we'll replace anything, if there are any mechanical problems." },
];

export const belt = {
  title: 'Make it yours.',
  priceNote: 'PRICE ABOVE IS IN USD',
  details: [
    { src: '/img/detail-block-in-belt.webp', alt: 'A wooden FlyHighYoga block being slotted into the belt' },
    { src: '/img/detail-blocks.webp', alt: 'Two wooden FHY secure blocks' },
    { src: '/img/detail-straps.webp', alt: 'The adjuster hanging straps' },
  ],
  video: { id: 'A026jtBdYJQ', title: 'The FlyHighYoga® Belt' },
  quote: {
    text: 'When I advise a patient to use the FHY belt, it is mainly to reduce the disc pressure, which is very helpful. Not only gives it immediate pain relief, but it helps them to also rehydrate the disc over time.',
    by: 'Pascal Steenbakkers',
    role: 'Senior Physiotherapist Consultant',
  },
};

export const trainings = {
  title: 'Trainings and Workshops',
  intro: 'FlyHighYoga is an endorsed practice, plus an accredited Yoga Alliance school set in Asia’s wellness epicentre - Ubud Bali.',
  courses: [
    {
      id: 'workshop',
      name: '12h FlyHighYoga Workshop',
      text: 'In this 2-Day (12h Yoga Alliance Continued Education Unit) course you’ll discover the importance of integrating the use of FlyHighYoga belt into a range of different yoga styles.',
      img: '/img/training-workshop.webp',
      alt: 'A FlyHighYoga workshop group seated in a circle in a timber shala',
      pos: '50% 60%',
    },
    {
      id: 'level1',
      name: '50h Training Course - Level 1 Introduction',
      text: 'This Level 1 Introduction course is the foundation on which you can learn the basis of the FlyHighYoga style, allowing you to immediately practice or teach the Fly High Yoga fundamentals.',
      img: '/img/training-level1.webp',
      alt: 'Trainees practising inversions in FlyHighYoga belts during a June 2024 training',
      pos: '50% 50%',
    },
    {
      id: 'level2',
      name: '50h Training Course - Level 2 Advanced',
      text: 'Continue your FlyHighYoga journey by taking this level two Training Courses like the Art of Adjustment, FlyHighYoga Pilates, FlyHighYoga Thai Massage, FlyHighYoga Suspension Training (similar to TRX) just to mention a few examples. A prerequisite of this training is the Level 1: Introduction to FlyHighYoga.',
      img: '/img/training-level2.webp',
      alt: 'A teacher adjusting trainees in their belts during a FlyHighYoga training',
      pos: '50% 50%',
    },
  ],
  upcoming: 'Upcoming Bali Teacher Training 2027. Dates announced soon.',
  daily: 'Can’t join us on those dates? Check out our daily classes at The Yoga Barn - Ubud, Bali.',
  testimonials: [
    { text: 'Life changing! I did my first and second level of teacher training and a mentorship after; and I have to say it’s been a life changing experience! I recommend to everyone to at least dare to try once!', by: 'Dorothy C.' },
    { text: 'I took both trainings and I had an amazing experience, Jose is a Great Teacher and I enjoyed every second of it. Fly High Yoga is the perfect combination of alignment and flow and it is so much fun, I loved it', by: 'Mariana H.' },
  ],
  online: {
    lead: 'Experience FlyHighYoga in the comfort of your home and from all over the world, with our NEW online classes.',
    need: 'All you need is a FlyHighYoga-Belt to get started.',
    courses: [
      { name: 'Introduction to FlyHighYoga', note: 'Learn the basics of FlyHighYoga with our founder José Luis Jiménez.' },
      { name: 'The Art of Adjustment Workshop', note: 'Reach out to our customer service for available offers on our workshop.' },
    ],
    tutorials: [
      { id: 'uO_52xzm-S4', title: 'Forward Entry', poster: '/img/tutorial-poster.webp', pos: '50% 45%' },
      { id: '4_4kGjj-bmI', title: 'Backward Entry', poster: '/img/tutorial-poster-2.webp', pos: '50% 40%' },
      { id: 'X3s72Tnzilk', title: 'Badha Konasana', poster: '/img/about-backbend.webp', pos: '50% 50%' },
    ],
    img: '/img/online.webp',
    alt: 'A teacher guiding a student through a pose in the belt in a jungle studio',
  },
  studios: {
    lead: 'Being part of the FlyHighYoga family can be the key to do what you love and being successful.',
    requirement: 'In order to open a Certified FlyHighYoga Studio you need to be a Certified FlyHighYoga Teacher that has completed the 200 Hr Teacher Training Programme.',
    features: ['Branding', 'Marketing', '40% discount on FHY belts', '20% commission / Affiliate Programme', 'Featured on Website', 'Apparel Customization', 'FREE subscription for online classes', 'Exclusive founder participation to events'],
    plans: [
      { name: 'Certified Studio Basic Plan', price: '75 $', was: '150 $' },
      { name: 'Certified Studio Premium Plan', price: '150 $', was: '300 $', featured: true },
    ],
    locations: [
      { name: 'Yoga Barn', place: 'Ubud, Bali, Indonesia' },
      { name: 'Ubud Yoga Center', place: 'Ubud, Bali, Indonesia' },
      { name: 'Project AER', place: 'Johor Bahru, Malaysia' },
    ],
    img: '/img/studios.webp',
    alt: 'A bright certified FlyHighYoga studio seen through a round doorway, belts hanging from the ceiling',
  },
};

const teamPhotos = {
  'Sebastian Valensi': 'sebastian', 'Clemens Wepfer': 'clemens', 'Sheryl Sharaswhaty': 'sheryl', 'Kinu Hashibe': 'kinu',
  'Maite Méndez': 'maite', 'Kinga S Kielar-Coe': 'kinga', 'Raquel Castilla García': 'raquel', 'Egwin Ertl': 'egwin',
  'Caspian Burell': 'caspian', 'Wayan Viqtim': 'wayan', 'Stephanie Malka': 'stephanie', 'Amanda Fuah': 'amanda',
  'Pilu Nebreda': 'pilu', 'Juliya Light': 'juliya',
};
const trainers = ['Sebastian Valensi', 'Clemens Wepfer', 'Sheryl Sharaswhaty', 'Kinu Hashibe', 'Maite Méndez', 'Kinga S Kielar-Coe', 'Raquel Castilla García'];

export const team = {
  title: 'Meet the Team',
  lead: 'The FHY team is dedicated to your self-growth and development as a practitioner and individual.',
  founder: {
    name: 'José Luis Jiménez',
    role: 'FlyHighYoga® Founder and CEO',
    bio: teamData.founder.bio,
    img: '/img/founder.webp',
    img2: '/img/founder-teaching.webp',
  },
  people: teamData.team.map((m) => ({
    ...m,
    group: trainers.includes(m.name) ? 'Trainer' : 'Teacher',
    img: `/img/team-${teamPhotos[m.name]}.webp`,
  })),
};

// FAQ: questions kept verbatim; answers cut at sentence ends (never reworded) so a panel fits one screen.
const fix = (s) => s.replace(/([.!?])(?=[A-Z])/g, '$1 ');
const ans = (i, max = 560) => {
  const text = fix(faqRaw[i]);
  if (text.length <= max) return text;
  const parts = text.match(/[^.!?]+[.!?]+["”»]?\s*/g) || [text];
  let out = '';
  for (const p of parts) { if ((out + p).length > max) break; out += p; }
  return out.trim() || text;
};
const item = (q, a, max) => ({ q: faqRaw[q], a: Array.isArray(a) ? a.map((i) => ans(i, max)).join(' ') : ans(a, max) });

export const faq = {
  title: 'You have questions?',
  lead: 'Have a look at our FAQs or feel free to contact us.',
  groups: [
    {
      id: 'general',
      label: 'General Questions',
      pic: '/img/tutorial-poster-2.webp',
      pos: '50% 35%',
      items: [item(5, 6), item(7, [8, 9]), item(12, 13), item(16, 17), item(18, 19), item(20, 21), item(26, 27), item(28, 29)],
    },
    {
      id: 'shipping',
      label: 'Shipping & Installation',
      pic: '/img/detail-block-in-belt.webp',
      pos: '50% 50%',
      items: [item(31, 32), item(33, 34), item(35, 36), item(37, 38)],
    },
    {
      id: 'benefits',
      label: 'Benefits of FlyHighYoga',
      pic: '/img/hero-2.webp',
      pos: '50% 40%',
      items: [item(49, 50), item(51, 52), item(53, 54), item(55, 56), item(57, 58), item(59, 60)],
    },
  ],
};

export const topics = ['Belt order', 'Training', 'Online course', 'Certified studio', 'Partnership', 'General question'];
