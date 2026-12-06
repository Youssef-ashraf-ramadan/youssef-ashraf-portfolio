export const profile = {
  name: 'Youssef Ashraf',
  first: 'Youssef',
  location: 'Giza, Egypt',
  availability: 'Open to remote roles',
  email: 'youssefashraframadan4@gmail.com',
  github: 'https://github.com/Youssef-ashraf-ramadan',
  linkedin: 'https://www.linkedin.com/in/youssef-ashraf-946148265',
  avatar: '/avatar.webp',
  intro:
    'Front-end developer building ERP, accounting and admin interfaces that work in Arabic and English — five years of Vue, Nuxt and React, right to left from the first component.',
  roles: [
    'Front-end developer',
    'ERP & accounting UIs',
    'POS & multi-role dashboards',
    'Vue · Nuxt · React · TypeScript',
    'Arabic / English — RTL native',
  ],
  stats: [
    { k: 'Experience', v: 5, suffix: '+ years' },
    { k: 'Stack', text: 'Vue · Nuxt · React · Next' },
    { k: 'Languages', text: 'Arabic / English', small: 'RTL' },
  ],
}

export const nav = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const featured = [
  {
    slug: 'moi-ly',
    host: 'moi-ly.info',
    url: 'https://moi-ly.info/',
    meta: 'Government portal · Arabic RTL · Live site',
    title: 'موقع وزارة الداخلية الليبية',
    rtlTitle: true,
    text: "Website for the Libyan Interior Ministry's media office. Arabic-first and RTL, with a breaking-news ticker, a latest-news slider, services, ministry and media sections, and sign-in.",
    tags: ['Front-end development'],
    cta: 'Visit moi-ly.info',
    accent: '#3b82f6',
  },
  {
    slug: 'elbarqawy',
    host: 'elbarqawy-vercel.vercel.app',
    url: 'https://elbarqawy-vercel.vercel.app/',
    meta: 'ERP · Accounting · Arabic RTL',
    title: 'Albrqawy ERP & Accounting',
    text: 'ERP and accounting system for a consulting engineering office: Arabic-first, full RTL interface, English through i18next. The public demo opens on the sign-in screen; everything past it needs an account.',
    tags: ['React', 'Redux Toolkit', 'i18next', 'Chart.js', 'REST APIs'],
    cta: 'Live demo',
    accent: '#ef4444',
  },
  {
    slug: 'arqam',
    host: 'arqam.sa',
    url: 'https://arqam.sa/',
    meta: 'Accounting · Arabic / English · Live product',
    title: 'Arqam Accounting',
    text: 'The live site for Arqam, a Saudi cloud accounting system: e-invoicing, sales, purchases, inventory, point of sale and financial reports in one place, Arabic-first with an English switch. Public pages are the marketing site; the accounting app itself sits behind sign-in.',
    tags: ['Front-end development', 'UI/UX'],
    cta: 'Visit arqam.sa',
    accent: '#38bdf8',
  },
  {
    slug: 'ruqaya',
    host: 'ruqayya.org',
    url: 'https://ruqayya.org/login',
    meta: 'Perfume retail · Arabic RTL · Live product',
    title: 'Ruqaya',
    text: "Sign-in for a perfume house's back office, set on a perfume bottle photograph. Inside, retail and manufacturing run from one system, so the people selling and the people making work from the same records. Arabic-first and RTL.",
    tags: ['Front-end development', 'UI/UX'],
    cta: 'Sign-in page',
    accent: '#d4a59a',
  },
  {
    slug: 'khadamat',
    host: 'main-branches-dashboard.khadmatmantakty.com',
    url: 'https://main-branches-dashboard.khadmatmantakty.com/login',
    meta: 'Stores · Clinics · Arabic RTL · Live product',
    title: 'Khadamat Mantekty',
    text: 'Operator dashboard for a regional services platform: stores and pharmacies, medical clinics and doctors each sign in to their own side, with products, orders, sales stats, branches and reports. Arabic-first and RTL; the sign-in screen is public and the workspace sits behind it.',
    tags: ['Front-end development', 'UI/UX'],
    cta: 'Sign-in page',
    accent: '#6366f1',
  },
]

export const more = [
  {
    slug: 'aryam-one',
    host: 'one.aryam.sa',
    url: 'https://one.aryam.sa/aryam-one',
    meta: 'Facilities & licences · Arabic / English · Client platform',
    title: 'Aryam One',
    text: "Platform for Aryam Al-Jazeera in Riyadh: facilities, licences and the operations around projects, documents and reports. Arabic-first with an English switch and a dark mode. The sign-in screen is public; the workspace behind it is the client's.",
    tags: ['Front-end development', 'UI/UX'],
    cta: 'Sign-in page',
  },
  {
    slug: '3almny',
    host: '3almny-dashboard-front.vercel.app',
    url: 'https://3almny-dashboard-front.vercel.app/',
    meta: 'Dashboard · Arabic RTL',
    title: '3almny Academy',
    text: 'Admin dashboard for an Arabic e-learning academy: students, teachers, parents, courses, question bank and notifications.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    cta: 'Live demo',
  },
  {
    slug: 'point',
    host: 'pointmarketing-agency.vercel.app',
    url: 'https://pointmarketing-agency.vercel.app/',
    meta: 'Marketing site · Arabic / English',
    title: 'Point Marketing Agency',
    text: 'Bilingual agency site, pre-rendered at build time so every page ships as static HTML with its own meta tags and sitemap.',
    tags: ['Vue 3', 'Vite', 'vite-ssg'],
    cta: 'Live demo',
  },
]

export const about = {
  paragraphs: [
    "I'm Youssef, a front-end developer in Giza, Egypt. Five years in, most of what I've built is the half of the software people actually touch: the screens they sit in front of all day, where a slow table or a misaligned column costs someone real time.",
    'At Websoft in Riyadh, remotely, I build with Vue.js and Nuxt.js. Before that I was a front-end developer and then UI/UX team lead at Brmja Tech, which meant designing a screen and shipping it rather than handing it over.',
    'A lot of that work is bilingual. Arabic and English in the same product means RTL layout, mirrored components, Arabic type and numbers that still line up in a table, and it has to survive the moment a user flips the language mid-session.',
  ],
  facts: [
    { k: 'Based in', v: 'Giza, Egypt' },
    { k: 'Experience', v: '5 years' },
    { k: 'Now', v: 'Websoft, Riyadh — remote' },
    { k: 'Before', v: 'Brmja Tech — front-end developer, then UI/UX team lead' },
    { k: 'Focus', v: 'ERP, accounting, POS, admin dashboards' },
  ],
}

export const skills = [
  { group: 'Frameworks', icon: '◆', items: ['Vue.js', 'Nuxt.js', 'React', 'Next.js'] },
  { group: 'Language', icon: '{ }', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'State & data', icon: '⇄', items: ['Redux', 'REST APIs', 'Component state'] },
  { group: 'Interface', icon: '▦', items: ['Tailwind CSS', 'RTL & i18n', 'Responsive layout', 'UI/UX design'] },
]

export const marquee = [
  'Vue.js', 'Nuxt.js', 'React', 'Next.js', 'TypeScript', 'Redux',
  'Tailwind CSS', 'ERP systems', 'POS', 'Admin dashboards', 'Arabic RTL', 'i18n',
]
