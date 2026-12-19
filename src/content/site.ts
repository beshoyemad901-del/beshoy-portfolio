/**
 * All page copy and data that is not a design piece.
 *
 * Edit this file to change what the page says. Nothing here is hard-coded into a
 * component, so a new service, job, brand or hook is a few lines, not a code change.
 * Designs live in `designs.ts`.
 */

export const contact = {
  name: 'Beshoy Shalaby',
  title: 'Content Marketer',
  where: 'Cairo, Egypt',
  whatsapp: 'https://wa.me/201200820906',
  whatsappLabel: '+20 120 082 0906',
  linkedin: 'https://www.linkedin.com/in/beshoy-shalaby-b1487b349/',
  email: 'beshoyemad901@gmail.com',
  /** The ATS CV, served from the site root as a plain file download. */
  cv: 'Beshoy-Shalaby-CV.pdf',
};

export const meta = {
  siteTitle: 'Beshoy Shalaby — Content Marketer | Egypt, the US & KSA',
  description:
    'Content strategy, copy, calendars and reels for brands in Egypt, the US and Saudi Arabia. 25+ brands, in Arabic and English.',
};

export const positioning =
  'Most content problems are not design problems. I fix the message first, then the calendar, the copy and the visuals have somewhere to stand.';

/** Hero stats. `value` is the number the counter runs to. */
export const stats: { value: number; suffix: string; label: string; decimals?: number }[] = [
  { value: 25, suffix: '+', label: 'Brands worked with' },
  { value: 4, suffix: 'yrs', label: 'In content marketing' },
  { value: 3, suffix: '', label: 'Markets, Egypt, the US and Saudi Arabia' },
];

export const cycleWords = ['Calendars', 'Strategy', 'Scripts', 'Media production', 'Creative direction', 'Campaign'];

export const facts = [
  { label: 'Based in', value: 'Cairo, Egypt' },
  { label: 'Markets', value: 'Egypt, the US and Saudi Arabia' },
  { label: 'Experience', value: '4 years in content marketing' },
  { label: 'Brands worked with', value: '25+' },
  { label: 'Works in', value: 'Arabic and English' },
];

export const aboutParagraphs = [
  'I write social posts, captions and video scripts. I plan the content that holds them together, and I produce the ads and the media around it.',
  'The work starts before the design. If the brand has not decided what it is saying, every post starts from zero: new angle, new voice, new argument. I settle the voice and the order things get said in. Then the design has something to carry.',
];

export type MethodStep = {
  step: string;
  title: string;
  body: string;
  note: string;
  /** Which of the four little visuals the card draws. */
  visual: 'brief' | 'voice' | 'calendar' | 'post';
};

export const method: MethodStep[] = [
  {
    step: 'Brief',
    title: 'A messy brief lands',
    body: 'What is this for? Who is it talking to, and what should they believe after seeing it? Most briefs arrive half written. The first job is the missing half.',
    note: 'Untangle the ask',
    visual: 'brief',
  },
  {
    step: 'Voice',
    title: 'One voice, written down',
    body: 'The lines that sound like the brand, and the ones that do not. Once it is on paper, five people can write and still sound like one brand.',
    note: 'Say it once, properly',
    visual: 'voice',
  },
  {
    step: 'Calendar',
    title: 'The order it ships in',
    body: 'What goes out this week, what waits, what repeats. A calendar is an argument about sequence, not a grid of empty boxes.',
    note: 'Decide the sequence',
    visual: 'calendar',
  },
  {
    step: 'Post',
    title: 'The finished thing',
    body: 'Hook, caption, design, cut. Everything above exists so this one post does not have to guess what it is.',
    note: 'Ship the post',
    visual: 'post',
  },
];

export const services = [
  {
    name: 'Content strategy and planning',
    detail: 'The plan behind the posts: who they are for, what they say, and in what order.',
    sample: 'work/stage-saddle.jpg',
  },
  {
    name: 'Social media content',
    detail: 'Posts, captions and the calendar that keeps an account moving.',
    sample: 'work/western-20.jpg',
  },
  {
    name: 'Storytelling for brands',
    detail: 'Finding the story a brand can tell again and again, without repeating itself.',
    sample: 'work/wall-decode.jpg',
  },
  {
    name: 'Copywriting',
    detail: 'Words that sound like the brand, in Arabic or English, not like a template.',
    sample: 'work/wall-acting-1.jpg',
  },
  {
    name: 'Ad and media production',
    detail: 'Ads and media content, from the idea to the final cut.',
    sample: 'work/stage-cimilre.jpg',
  },
  {
    name: 'Community management and trend spotting',
    detail: 'Replies, conversations, and the trends worth joining, and the ones to leave.',
    sample: 'work/stage-yummy.jpg',
  },
];

export type CaseStudy = {
  id: string;
  brand: string;
  kind: string;
  line: string;
  challenge: string;
  did: string[];
  delivered: string[];
  images: { src: string; alt: string }[];
  /** The brand's own mark, shown on the outside of the card. */
  logo: string;
  /** Wash behind the logo plate, taken from the brand's own artwork. */
  tint: string;
  reel?: { label: string; src: string; poster: string; note: string };
  /** Pages of the strategy deck shown inside the sheet, plus the deck itself. */
  strategy?: { label: string; meta: string; file: string; pages: { src: string; alt: string }[] };
  /** Boards against the film they became, shown inside the sheet when a case has one. */
  storyboard?: Storyboard;
};

export type StoryboardPair = { title: string; frame: string; film: string };

export type Storyboard = {
  /** The brand's own mark, shown beside the block title. */
  logo: string;
  body: string;
  meta: string;
  /** The finished film the boards were drawn for. */
  film: string;
  pairs: StoryboardPair[];
};

export const cases: CaseStudy[] = [
  {
    id: 'western',
    brand: 'Western Transport',
    kind: 'Campaign design and copy',
    line: 'A truck fleet selling to contractors who only care about what turns up on site.',
    challenge:
      'A fleet company with six services and no single voice. Contractors do not read brand stories, they compare capacity, speed and price.',
    did: [
      'Built the campaign around numbers a contractor can check: fleet size, response time, what the truck carries.',
      'Wrote and designed each post around one service, one proof, one action.',
      'Kept the ordering app in the same visual language as the fleet work, so the app reads as part of the company.',
    ],
    delivered: ['Six campaign posts', 'One app-ordering post', 'One customer-proof post'],
    images: [
      { src: 'work/western-20.jpg', alt: 'Poster with a giant number 20 over a dump truck at a building site' },
      { src: 'work/western-container.jpg', alt: 'Poster with a phone showing a container-ordering page beside a building site' },
    ],
    logo: 'logos/western.png',
    tint: '#d9a25333',
  },
  {
    id: 'saddle',
    brand: 'SADDLE',
    kind: 'Creative direction',
    line: 'A specialty coffee brand that lives on two things: horses and coffee.',
    challenge:
      'The brand story was strong and the product was getting buried under it. The work had to hold both without letting the horse eat the coffee.',
    did: [
      'Directed one reel and a set of stills where the horse and the cup share the frame instead of competing.',
      'Wrote the brand line that both halves could sit under.',
      'Cut the set down to the frames that show the product first and the world second.',
    ],
    delivered: ['One reel', 'A set of five stills'],
    images: [
      { src: 'work/saddle-horse-eye.jpg', alt: 'A horse eye with a cup of coffee reflected in it' },
      { src: 'work/saddle-cup.jpg', alt: 'A coffee cup on navy cloth with dates on a plate beside it' },
    ],
    logo: 'logos/saddle.png',
    tint: '#c9a24a33',
    storyboard: {
      logo: 'logos/saddle.png',
      body: 'I storyboarded every frame before a second of it was generated. The film came back the way I pictured it. Look how close they are.',
      meta: 'SADDLE · AlUla · 35s',
      film: 'media/brand-reel.mp4',
      pairs: [
        { title: 'The First Impact', frame: 'work/saddle-sb/sb01.jpg', film: 'work/saddle-sb/film01.jpg' },
        { title: 'The Arabian Legend', frame: 'work/saddle-sb/sb02.jpg', film: 'work/saddle-sb/film02.jpg' },
        { title: 'The Eyes of Heritage', frame: 'work/saddle-sb/sb03.jpg', film: 'work/saddle-sb/film03.jpg' },
        { title: 'Arabian Motion', frame: 'work/saddle-sb/sb04.jpg', film: 'work/saddle-sb/film04.jpg' },
        { title: 'The Land of AlUla', frame: 'work/saddle-sb/sb05.jpg', film: 'work/saddle-sb/film05.jpg' },
        { title: 'Unstoppable', frame: 'work/saddle-sb/sb06.jpg', film: 'work/saddle-sb/film06.jpg' },
        { title: 'The Saddle', frame: 'work/saddle-sb/sb07.jpg', film: 'work/saddle-sb/film07.jpg' },
        { title: 'The Saudi Identity', frame: 'work/saddle-sb/sb08.jpg', film: 'work/saddle-sb/film08.jpg' },
        { title: 'The Transformation', frame: 'work/saddle-sb/sb09.jpg', film: 'work/saddle-sb/film09.jpg' },
        { title: 'The Art of Coffee', frame: 'work/saddle-sb/sb10.jpg', film: 'work/saddle-sb/film10.jpg' },
        { title: 'The Perfect Pour', frame: 'work/saddle-sb/sb11.jpg', film: 'work/saddle-sb/film11.jpg' },
        { title: 'The Art of Serving', frame: 'work/saddle-sb/sb12.jpg', film: 'work/saddle-sb/film12.jpg' },
        { title: 'The Hospitality Reveal', frame: 'work/saddle-sb/sb13.jpg', film: 'work/saddle-sb/film13.jpg' },
        { title: 'The Saddle Experience', frame: 'work/saddle-sb/sb14.jpg', film: 'work/saddle-sb/film14.jpg' },
        { title: 'The Final Signature', frame: 'work/saddle-sb/sb15.jpg', film: 'work/saddle-sb/film15.jpg' },
      ],
    },
  },
  {
    id: 'celune',
    brand: 'Cèlune',
    kind: 'Brand and social strategy',
    line: 'A womenswear label that needed a voice before it needed posts.',
    challenge:
      'A new Egyptian label launching with nine pieces, no name recognition and no reviews. The category competes on the same two words, quality and elegance, so a fabric promise with nothing behind it reads as one more claim. Trust, not price, is the first thing a new shopper tests.',
    did: [
      'Wrote the strategy from the market out: online womenswear in Egypt growing 15-20% into 2025-26, cash on delivery still the default, and the competitors audited by name (JAIDA now, Ellora and Cazameeza next).',
      'Built the positioning on fabric transparency, so every piece is sold by its fabric name and how it feels, which is the one proof the category only claims.',
      'Split the buyer in two: the student and first-job woman, 18-25, finding the brand on TikTok and buying on the store, and the young professional, 24-30, paying for fabric and tailoring that last.',
      'Set the voice, the visual identity direction, the channel plan and the launch roadmap: teaser and waitlist, a limited drop, then reviews and UGC in months two and three.',
      'Produced AI model visuals for the e-store in place of a photoshoot.',
    ],
    delivered: [
      'Brand strategy',
      'Positioning and messaging',
      'Two buyer personas',
      'Visual identity direction',
      'Channel and content plan',
      'Launch roadmap and KPIs',
      'AI model visuals for the e-store',
    ],
    images: [],
    logo: 'logos/celune.png',
    tint: '#c3cfe333',
    strategy: {
      label: 'The strategy deck',
      meta: '23 pages · English',
      file: 'strategy/celune-brand-strategy.pdf',
      pages: [
        { src: 'work/celune-strategy-01.jpg', alt: 'Cover of the Cèlune pre-launch brand strategy deck' },
        { src: 'work/celune-strategy-02.jpg', alt: 'Key insights page: trust before price, different not loud, the heat decides' },
        { src: 'work/celune-strategy-03.jpg', alt: 'Positioning page: the Egyptian brand that starts with the fabric' },
        { src: 'work/celune-strategy-04.jpg', alt: 'Mood board of fabrics, pattern paper and a sewing machine' },
        { src: 'work/celune-strategy-05.jpg', alt: 'Launch roadmap: teaser, launch and growth phase' },
      ],
    },
  },
  {
    id: 'lots',
    brand: 'LOTS',
    kind: 'Strategy and campaign',
    line: 'A loyalty card app that needed people to understand it in one look.',
    challenge:
      'A digital stamp card is easy to use and hard to explain. The strategy had to start from who actually collects stamps, not from the product features.',
    did: [
      'Built the strategy from buyer personas: who collects, why, and what makes them come back.',
      'Turned the personas into the campaign message and the sign-up flow.',
      'Wrote and designed the sign-up post around one action: scan the code.',
    ],
    delivered: ['Marketing strategy deck', 'Buyer personas', 'Campaign message', 'Sign-up post'],
    images: [
      { src: 'work/stage-lots.jpg', alt: 'Red poster with a phone scanning a QR code on a stand' },
      {
        src: 'work/d02.jpg',
        alt: 'Red poster reading بس كذا. لا تطبق، لا ربط كاشير، لا تعقيد over the line THAT’S IT. NO APP. NO POS. NO HASSLE',
      },
      { src: 'work/d07.jpg', alt: 'Red poster with a phone collecting stamps beside a wrapped gift' },
    ],
    logo: 'logos/lots.png',
    tint: '#d8362f33',
    strategy: {
      label: 'The strategy deck',
      meta: '13 pages · Strategy 2026',
      file: 'strategy/lots-marketing-strategy.pdf',
      pages: [
        { src: 'work/lots-strategy-01.jpg', alt: 'Cover of the LOTS marketing strategy, 2026, for KSA, UAE, Lebanon and the GCC' },
        { src: 'work/lots-strategy-02.jpg', alt: 'Our unique selling point: six claims, from wallet-based loyalty to push and multi-location' },
        { src: 'work/lots-strategy-03.jpg', alt: 'Buyer personas: four business owners across KSA and the UAE, with what each one wants' },
        { src: 'work/lots-strategy-04.jpg', alt: 'Brand positioning: supporting messages, positioning statement and tone of voice' },
        { src: 'work/lots-strategy-05.jpg', alt: 'Content pillars: awareness, offers and conversion, product demo and engagement' },
      ],
    },
  },
  {
    id: 'cimilre',
    brand: 'Cimilre KSA',
    kind: 'Marketing strategy and content',
    line: 'The exclusive Cimilre agent in Saudi Arabia, selling breast pumps to mothers who read the reviews before they read a spec.',
    challenge:
      'The store\u2019s one real advantage was being the official agent, and nothing on the site proved it. The blog had been quiet since 2023, the models were never compared side by side, and unofficial sellers undercut the price on the marketplaces. Medela and Philips Avent bring medical credibility and shelf space, Momcozy brings the wearable device and the ad budget. The decision is emotional before it is technical, so trust had to be the strategy, not a line on a banner.',
    did: [
      'Built the strategy around the thing competitors cannot copy: the exclusive registered agency, the two-year warranty and the reviews already sitting on the store.',
      'Researched the buyer and split her into personas: the first-time mother who needs the device explained, the working mother who needs it to fit her day, and the family member buying it as a gift.',
      'Set the content pillars from that research (education, trust and identity, social proof, care after the sale) and gave each one a format, a platform and a job in the journey.',
      'Set the numbers the work is judged on: 50% more reach inside 90 days, 3x conversion on the purchase path, 35% repeat purchase, with the KPI map and the budget split across content, paid, tools, design and reporting.',
      'Wrote the tone of voice: warm, from mother to mother, feelings before specifications, and a fast human reply.',
    ],
    delivered: ['Marketing strategy', 'Buyer personas', 'Content pillars', 'KPI map and action plan', 'Product and offer posts', 'One reel'],
    images: [
      { src: 'work/d16.jpg', alt: 'Pink flatlay of the pump, the cups and the milk bags' },
      { src: 'work/d17.jpg', alt: 'Pink poster built out of customer chat bubbles' },
      { src: 'work/d18.jpg', alt: 'A mother working at a desk with the pump beside her' },
      { src: 'work/d19.jpg', alt: 'The pump between two prices on pink' },
      { src: 'work/d20.jpg', alt: 'The pump sitting on a pink gift set' },
    ],
    logo: 'logos/cimilre.png',
    tint: '#e39aa833',
    strategy: {
      label: 'The strategy deck',
      meta: '18 pages · Arabic',
      file: 'strategy/cimilre-marketing-strategy.pdf',
      pages: [
        { src: 'work/cimilre-strategy-01.jpg', alt: 'Cover of the Cimilre KSA marketing strategy' },
        { src: 'work/cimilre-strategy-02.jpg', alt: 'SMART goals: reach, conversion and repeat purchase inside 90 days' },
        { src: 'work/cimilre-strategy-03.jpg', alt: 'Buyer personas, starting with the new mother, her age, her day and what she wants' },
        { src: 'work/cimilre-strategy-04.jpg', alt: 'Channel recommendations and the proposed budget split' },
        { src: 'work/cimilre-strategy-05.jpg', alt: 'Content pillars: education, brand and trust, retention and social proof' },
      ],
    },
    reel: {
      label: 'The reel',
      src: 'media/product-launch.mp4',
      poster: 'work/video-03.jpg',
      note: 'A 37-second reel for the new-mother audience, set in the nursery she is actually preparing, so the pump arrives as part of the room instead of as a product shot.',
    },
  },
];

export type Hook = {
  id: string;
  lang: 'ar' | 'en';
  line: string;
  meta: string;
  campaign?: string;
  src?: string;
  alt?: string;
  design?: string;
  /** Back-face image fit. `contain` shows the whole artwork instead of cropping it. */
  fit?: 'cover' | 'contain';
  /** Letterbox colour behind a `contain` artwork; defaults to the cream mount. */
  mount?: string;
};

/**
 * His own lines, exactly as he wrote them on WhatsApp on 12 Dec 2026, typos and
 * punctuation kept. The sixth is the headline printed on his Celebrate poster.
 */
export const hooks: Hook[] = [
  { id: 'teenager', lang: 'ar', line: 'في بيتنا مراهق !!!!', meta: 'Arabic' },
  {
    id: 'nivea',
    lang: 'ar',
    line: 'في عز الليل.. نيفيا تنورك',
    meta: 'Arabic',
    campaign: 'Nivea headline challenge',
    src: 'work/nivea-night.jpg',
    alt: 'Nivea Night tin open on a deep navy field, the lid resting against the jar',
    design: 'Nivea, night cream',
    fit: 'contain',
    mount: '#030d37',
  },
  { id: 'strategy', lang: 'ar', line: 'إن غابت الاستراتيجي اضرب يا سوق', meta: 'Arabic' },
  { id: 'car-engine', lang: 'ar', line: '٥ غلطات بتعملهم عشان تدمر موتور عربيتك !!', meta: 'Arabic' },
  {
    id: 'horse-coffee',
    lang: 'ar',
    line: '"من أصالة الخيل… تُسكب القهوة. 🐎☕',
    meta: 'Arabic',
    campaign: 'Coffee campaign',
    src: 'work/stage-saddle.jpg',
    alt: 'Saddle coffee poster: a horse eye with a cup of coffee reflected in it',
    design: 'SADDLE, brand line',
  },
  {
    id: 'decode',
    lang: 'en',
    line: 'DECODE THE BRAND',
    meta: 'English',
    campaign: 'Celebrate',
    src: 'work/wall-decode.jpg',
    alt: 'Dark poster of a man in a suit with a puzzle cube for a head',
    design: 'Celebrate, brand reveal',
  },
  {
    id: 'forma-atf',
    lang: 'ar',
    line: 'نقلتك أنعم\nمع فورمة',
    meta: 'Arabic',
    campaign: 'FORMA',
    src: 'work/d98.jpg',
    alt: 'FORMA ATF DIII bottle beside a gear stick wearing a gold crown',
    design: 'FORMA, transmission fluid',
  },
  {
    id: 'celune-hoodie',
    lang: 'en',
    line: 'One Hoodie. Seven Moods.',
    meta: 'English',
    campaign: 'Cèlune',
    src: 'work/celune-hoodie.jpg',
    alt: 'Cèlune poster: one zip hoodie shown in seven colourways under the Cèlune crescent logo',
    design: 'Cèlune, product range',
    fit: 'contain',
  },
];

export const calendarPreview = [
  { day: 'Sun', slots: ['Carousel', 'Story', ''] },
  { day: 'Mon', slots: ['Reel', 'Story', 'Post'] },
  { day: 'Tue', slots: ['', 'Story', 'Post'] },
  { day: 'Wed', slots: ['Reel', 'Story', ''] },
  { day: 'Thu', slots: ['Post', 'Story', 'Reel'] },
  { day: 'Fri', slots: ['', 'Story', ''] },
  { day: 'Sat', slots: ['Carousel', 'Story', 'Post'] },
];

export type Video = {
  id: string;
  label: string;
  kind: string;
  cover: string;
  driveId: string;
  clip: string;
  wide?: boolean;
};

export const videos: Video[] = [
  { id: 'reel', label: 'Coffee brand reel', kind: 'Brand reel', cover: 'work/reel-featured.jpg', driveId: '1AZBbC06EIu8rhCFcZz5jFgu0YMVKeWv-', clip: 'media/brand-reel.mp4', wide: true },
  { id: 'food', label: 'Food reel', kind: 'Food reel', cover: 'work/video-01.jpg', driveId: '1S4LLJZJyCSytbd7kefBV0el0qxoyW_kE', clip: 'media/food-reel.mp4' },
  { id: 'explainer', label: 'Explainer', kind: 'Explainer', cover: 'work/video-02.jpg', driveId: '1RN3S37iuH6JqPwPRZp0KFkn1ebu6ikxX', clip: 'media/explainer.mp4' },
  { id: 'product', label: 'Product launch', kind: 'Product launch', cover: 'work/video-03.jpg', driveId: '1tiJ02LC9PON0orKD3t441EZUUn_GNe44', clip: 'media/product-launch.mp4' },
  { id: 'story', label: 'Brand story', kind: 'Brand story', cover: 'work/video-04.jpg', driveId: '1JR_L77-5CZ9TYwyLoQ_20ZQr-QIArXxR', clip: 'media/brand-story.mp4' },
  { id: 'street', label: 'Street campaign', kind: 'Street campaign', cover: 'work/video-05.jpg', driveId: '18FpM3jr07KuQsKlfaF2Bpqe1RPp29con', clip: 'media/street-campaign.mp4' },
  { id: 'menu', label: 'Menu launch', kind: 'Menu launch', cover: 'work/video-06.jpg', driveId: '1uDJRnCyHowqc3LV6CM1W_84BhhfAeSJA', clip: 'media/menu-launch.mp4' },
  { id: 'mascot', label: 'Mascot spot', kind: 'Mascot spot', cover: 'work/video-07.jpg', driveId: '11o8H9EA5gUO8eZx8UOA7DCVJ2aEc0iAW', clip: 'media/mascot.mp4' },
  { id: 'retail', label: 'Retail spot', kind: 'Retail spot', cover: 'work/video-08.jpg', driveId: '1KyhuYqBwIRciA0uL8JfSbXE1dgPlNbc5', clip: 'media/retail.mp4' },
  { id: 'lots', label: 'Loyalty app reel', kind: 'LOTS', cover: 'work/video-09.jpg', driveId: '', clip: 'media/lots-reel.mp4' },
];

export const experience = [
  { role: 'Content Creator', place: 'Digicraft, Cairo', when: '2026 to now', now: true },
  { role: 'Content Creator', place: 'Nia_Agency, Giza', when: '2025', now: false },
  { role: 'Social Media Content Creator', place: 'Irons Agency, Giza', when: '2023 to 2024', now: false },
];

export const logos: { name: string; src: string }[] = [
  { name: 'Bendix', src: 'logos/bendix.png' },
  { name: 'CB Business Completion', src: 'logos/cb.png' },
  { name: 'FORMA', src: 'logos/forma.png' },
  { name: 'MOHABA', src: 'logos/mohaba.png' },
  { name: 'LOTS', src: 'logos/lots.png' },
  { name: 'Al Manar Group', src: 'logos/al-manar.png' },
  { name: 'Printroidery', src: 'logos/printroidery.png' },
  { name: 'Riyada', src: 'logos/riyada.png' },
  { name: 'SADDLE', src: 'logos/saddle.png' },
  { name: 'Sukun Spa', src: 'logos/sukun-spa.png' },
  { name: 'SX', src: 'logos/sx.png' },
  { name: 'Yummy Diet', src: 'logos/yummy-diet.png' },
  { name: 'Handasa', src: 'logos/handasa.png' },
  { name: 'Doaa Diaa', src: 'logos/doaa.png' },
  { name: 'Lord Alsbtyia', src: 'logos/lord.png' },
  { name: 'Gear', src: 'logos/gear.png' },
  { name: 'Celune', src: 'logos/celune.png' },
  { name: 'Glamilea', src: 'logos/glamilea.png' },
];

export type Certification = {
  name: string;
  issuer: string;
  issued: string;
  expired?: string;
  url?: string;
  lang?: 'ar';
};

/** Exactly as listed in his LinkedIn Licenses & certifications section, in LinkedIn's order. */
export const certifications: Certification[] = [
  {
    name: 'Marketing: Copywriting for Social Media',
    issuer: 'LinkedIn',
    issued: 'Nov 2026',
    url: 'https://www.linkedin.com/learning/certificates/f6153780432ce50651106c387b919a4208150d2f38fc36c0899a12750bf29117/',
  },
  {
    name: 'Editing and Proofreading Made Simple',
    issuer: 'LinkedIn',
    issued: 'Nov 2026',
    url: 'https://www.linkedin.com/learning/certificates/2a54c0f85e675d1e5979f4af5a0de46ae387677aa625a39b72dd7ab0398254e0/',
  },
  { name: 'ورشة بناء الشخصيات وكتابة السيناريو', issuer: 'مدرسة هوس للفنون', issued: 'Mar 2022', lang: 'ar' },
  {
    name: 'low budget content creation',
    issuer: 'Yanfaa.com - ينفع.كوم',
    issued: 'May 2025',
    url: 'https://cdn.yanfaa.com/certificates/652e0fd6-bdef-4737-9a0d-b20e7ab12ac0.pdf',
  },
  {
    name: 'Comedy writing',
    issuer: 'Yanfaa.com - ينفع.كوم',
    issued: 'May 2025',
    url: 'https://cdn.yanfaa.com/certificates/09e4c172-a73a-46df-93ab-3c5286b3f49c.pdf',
  },
  {
    name: 'التفكير الأبداعي لأعلانات',
    issuer: 'Yanfaa.com - ينفع.كوم',
    issued: 'Sep 2025',
    url: 'https://cdn.yanfaa.com/certificates/f057f138-c1bf-4f91-9139-484c5a00d073.pdf',
    lang: 'ar',
  },
  {
    name: 'basics copy writig',
    issuer: 'Yanfaa.com - ينفع.كوم',
    issued: 'Jun 2024',
    expired: 'Expired Jun 2024',
    url: 'https://cdn.yanfaa.com/certificates/f94561e7-26a5-4cc4-87d4-0a3348dc24c7.pdf',
  },
  {
    name: 'Seen Forum',
    issuer: 'Science Land',
    issued: 'Oct 2026',
    url: 'https://certificates.science-land.com/certificates/check/3af5271a-7cc8-4597-8c16-ab2df1c34bae',
  },
];

/** The drifting collage behind the hero. */
export const sections = [
  { id: 'about', num: '02', label: 'About' },
  { id: 'method', num: '03', label: 'How I think' },
  { id: 'services', num: '04', label: 'Services' },
  { id: 'cases', num: '05', label: 'Case studies' },
  { id: 'writing', num: '06', label: 'Writing samples' },
  { id: 'work', num: '07', label: 'Visuals' },
  { id: 'videos', num: '08', label: 'Reels' },
  { id: 'experience', num: '09', label: 'Experience' },
  { id: 'brands', num: '10', label: 'Brands' },
  { id: 'certifications', num: '11', label: 'Certifications' },
  { id: 'contact', num: '12', label: 'Contact' },
];
