import { ProjectItem } from '../types';

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'proj-toeato',
    slug: 'toeato',
    title: 'Toeato',
    domain: 'toeato.com',
    liveUrl: 'https://toeato.com/',
    category: 'On-Demand & Delivery',
    location: 'Birgunj, Nepal',
    client: 'Toeato Pvt. Ltd.',
    shortDescription:
      'Order meals from nearby restaurants across Nepal on Android, iOS, or web with Toeato. Pay via Cash on Delivery, eSewa, Khalti, or Fonepay.',
    fullOverview:
      'Toeato is a food-tech and online delivery platform originating in Birgunj, Nepal. It connects diners, neighborhood restaurants, cafes, and delivery riders across Android, iOS, and web (app.toeato.com).',
    challenge:
      'Local restaurants and diners needed a fast, dependable ordering platform built around neighborhood menus, local Nepali digital wallets, and coordinated rider handoffs.',
    solution:
      'An end-to-end food ordering ecosystem supporting menu browsing, Cash on Delivery, eSewa, Khalti, and Fonepay payments, restaurant partner workflows, and rider delivery operations.',
    highlights: [
      {
        title: 'Multi-Platform Access',
        detail: 'Available on Android (Google Play), iOS (App Store), and web ordering via app.toeato.com.',
      },
      {
        title: 'Nepali Payment Integrations',
        detail: 'Supports Cash on Delivery alongside eSewa, Khalti, and Fonepay digital checkout.',
      },
      {
        title: 'Three-Sided Ecosystem',
        detail: 'Dedicated experiences connecting diners, local partner kitchens/cafes, and delivery riders.',
      },
    ],
    technologies: ['Android & iOS Apps', 'Web Ordering', 'eSewa / Khalti / Fonepay', 'Partner Portals'],
    image: 'https://toeato.com/og-image.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'electric',
    featured: true,
  },
  {
    id: 'proj-pradeshik-khabar',
    slug: 'pradeshik-khabar',
    title: 'Pradeshik Khabar',
    domain: 'pradeshikkhabar.com',
    liveUrl: 'https://pradeshikkhabar.com/',
    category: 'News & Media',
    location: 'Birgunj, Parsa, Nepal',
    client: 'Pradeshik Khabar Private Limited',
    shortDescription:
      'Nepali digital news portal published from Birgunj, Parsa covering politics, society, economy, provincial, national, international, and video news.',
    fullOverview:
      'Pradeshik Khabar (प्रादेशिक खबर) is an independent Nepali digital news publication headquartered in Birgunj, Parsa, Nepal delivering timely regional, national, and global journalism.',
    challenge:
      'Editorial teams required a structured publishing portal capable of organizing high-frequency breaking stories across multiple news beats and multimedia formats on mobile and desktop.',
    solution:
      'A responsive Nepali digital news platform built around clear category navigation, scannable article layouts, video news integration, and mobile-first readability.',
    highlights: [
      {
        title: 'Multi-Section Newsroom',
        detail: 'Structured coverage across politics, society, economy, provincial news, national, global, sports, and video.',
      },
      {
        title: 'Nepali Editorial UX',
        detail: 'Clean typographic hierarchy optimized for reading Devanagari news comfortably on smartphones.',
      },
      {
        title: 'High-Frequency Publishing',
        detail: 'Built to serve continuous daily journalism with strong SEO structure.',
      },
    ],
    technologies: ['Digital News Portal', 'Responsive UI', 'CMS Architecture', 'SEO Optimization'],
    image: 'https://pradeshikkhabar.com/logo.jpg',
    imageFit: 'contain',
    imageBg: 'bg-white dark:bg-slate-900',
    ogSource: 'fetched',
    visualAccent: 'cyan',
    featured: true,
  },
  {
    id: 'proj-raut-legal',
    slug: 'raut-legal-associates',
    title: 'Raut Legal Associates',
    domain: 'rautlegalassociates.com',
    liveUrl: 'https://rautlegalassociates.com/',
    category: 'Web & Business',
    location: 'Kathmandu & Parsa / Birgunj, Nepal',
    client: 'Raut Legal Associates',
    shortDescription:
      'Trusted advocates in Kathmandu, Nepal offering corporate, civil, land, family, and criminal defense counsel with streamlined consultation scheduling.',
    fullOverview:
      'Raut Legal Associates serves clients across Nepal—with main chambers in Basundhara-5, Tokha, Kathmandu and representation extending to District Courts including Parsa/Birgunj—covering family, corporate, land, civil, and criminal defense law.',
    challenge:
      'Prospective legal clients urgently seek clear, authoritative information on statutory processes such as court marriage registration, divorce, property partition, and counsel availability.',
    solution:
      'An executive, search-friendly law firm website presenting core practice areas clearly and guiding domestic and international clients straight to consultation booking.',
    highlights: [
      {
        title: 'Comprehensive Practice Areas',
        detail: 'Structured coverage across matrimonial, corporate, civil, land, and criminal defense counsel.',
      },
      {
        title: 'Consultation Scheduling',
        detail: 'Direct contact and streamlined consultation booking flows for prospective clients.',
      },
      {
        title: 'Multi-Jurisdiction Presence',
        detail: 'Represents clients across Kathmandu and major regional courts including Parsa/Birgunj.',
      },
    ],
    technologies: ['Corporate Website', 'Technical SEO', 'Responsive Design', 'Booking Pathways'],
    image: 'https://rautlegalassociates.com/og-image.svg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'slate',
  },
  {
    id: 'proj-wearekids',
    slug: 'wearekids',
    title: 'WeAreKids',
    domain: 'wearekids.in',
    liveUrl: 'https://wearekids.in/',
    category: 'Education & EdTech',
    location: 'India',
    client: 'WeAreKids',
    shortDescription:
      'Platform for educational institutions combining school management software with custom website development to streamline operations and build parent trust.',
    fullOverview:
      'WeAreKids empowers schools and educational institutions with integrated management software for daily administration paired with custom public-facing websites that strengthen visibility and parent communication.',
    challenge:
      'Schools often operate fragmented administrative tools alongside outdated public websites that fail to reflect academic quality or communicate clearly with families.',
    solution:
      'A unified offering pairing dependable school operations tooling with bespoke, mobile-responsive institutional websites.',
    highlights: [
      {
        title: 'School Management Software',
        detail: 'Streamlines internal administrative records and day-to-day school workflows.',
      },
      {
        title: 'Custom School Websites',
        detail: 'Builds credible, responsive online presence tailored to educational institutions.',
      },
      {
        title: 'Parent & Community Clarity',
        detail: 'Clear navigation designed to foster trust and direct admission inquiries.',
      },
    ],
    technologies: ['EdTech Platform', 'School Software', 'Custom Websites', 'Responsive UI'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'cyan',
  },
  {
    id: 'proj-stockforge',
    slug: 'stockforge',
    title: 'StockForge',
    domain: 'stockforge.pages.dev',
    liveUrl: 'https://stockforge.pages.dev/',
    category: 'SaaS & AI',
    location: 'Birgunj, Nepal',
    client: 'StockForge',
    shortDescription:
      'Reliable offline-first desktop inventory management and sales tracking system with SQLite, transaction safety, and gross profit analytics.',
    fullOverview:
      'StockForge is an offline-first desktop inventory and sales tracking system engineered for dependable stock control, safe local transactions using SQLite, and real-time gross profit analytics.',
    challenge:
      'Retailers and wholesale teams cannot afford stalled checkout or corrupted inventory counts when internet connections fluctuate.',
    solution:
      'An offline-first architecture combining SQLite transaction safety, clear stock ledger tracking, and fast gross profit reporting inside a clean operational interface.',
    highlights: [
      {
        title: 'Offline-First SQLite Core',
        detail: 'Transaction-safe local database ensuring uninterrupted inventory and sales operations.',
      },
      {
        title: 'Sales & Profit Analytics',
        detail: 'Clear tracking of inventory movement, daily sales, and gross profit visibility.',
      },
      {
        title: 'Edge Showcase Delivery',
        detail: 'Fast public product landing experience hosted via Cloudflare Pages.',
      },
    ],
    technologies: ['Desktop Application', 'SQLite', 'Inventory & Sales', 'Gross Profit Analytics'],
    image: 'https://stockforge.pages.dev/og-image.svg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'violet',
    featured: true,
  },
  {
    id: 'proj-linkwise-ai',
    slug: 'linkwise-ai',
    title: 'LinkWise AI',
    domain: 'linkwiseai.pages.dev',
    liveUrl: 'https://linkwiseai.pages.dev/',
    category: 'SaaS & AI',
    location: 'Nepal / Global',
    client: 'LinkWise AI',
    shortDescription:
      'Professional URL intelligence and strategic outreach platform extracting verified contacts, social metrics, strategic gaps, and market rivalry using AI.',
    fullOverview:
      'LinkWise AI turns any target URL into structured business intelligence—extracting verified contact details, social metrics, strategic gaps, and competitive insights powered by modern AI.',
    challenge:
      'Sales and research teams spend hours manually auditing prospect websites, social profiles, and positioning before sending relevant outreach.',
    solution:
      'An AI-driven intelligence web application that automates URL inspection and synthesizes actionable outreach briefs in seconds.',
    highlights: [
      {
        title: 'URL Business Intelligence',
        detail: 'Automatically extracts verified contacts, social signals, and strategic positioning from any domain.',
      },
      {
        title: 'Competitive Gap Analysis',
        detail: 'Highlights market rivalry and strategic opportunities for targeted outreach teams.',
      },
      {
        title: 'AI-Powered Synthesis',
        detail: 'Uses modern language models to turn raw web content into concise, structured briefs.',
      },
    ],
    technologies: ['Web Application', 'AI Intelligence', 'URL Analysis', 'Cloudflare Pages'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'cyan',
    featured: true,
  },
  {
    id: 'proj-sajhabook',
    slug: 'sajhabook',
    title: 'SajhaBook',
    domain: 'sajhabook.pages.dev',
    liveUrl: 'https://sajhabook.pages.dev/',
    category: 'SaaS & AI',
    location: 'Nepal',
    client: 'SajhaBook',
    shortDescription:
      'Multi-tenant booking, operations, and financial management SaaS for clinics, dental practices, salons, spas, beauty parlours, and service studios in Nepal.',
    fullOverview:
      'SajhaBook is a multi-industry booking and operations SaaS platform purpose-built for service businesses in Nepal—covering clinics, dental practices, salons, spas, beauty parlours, and studios in one workspace.',
    challenge:
      'Service businesses across Nepal often rely on phone calls, paper appointment books, and disconnected ledgers, leading to missed bookings and opaque daily revenue.',
    solution:
      'A multi-tenant cloud SaaS platform combining online appointment scheduling, daily operations workflows, and integrated financial management built for local business realities.',
    highlights: [
      {
        title: 'Multi-Industry Booking Engine',
        detail: 'Supports scheduling workflows tailored for clinics, dental practices, salons, spas, and studios.',
      },
      {
        title: 'Multi-Tenant Operations SaaS',
        detail: 'Isolated workspaces helping businesses manage staff schedules, services, and appointments reliably.',
      },
      {
        title: 'Financial Management',
        detail: 'Tracks daily transactions, service revenue, and operational summaries in one platform.',
      },
    ],
    technologies: ['Multi-Tenant SaaS', 'Booking Engine', 'Financial Tracking', 'Cloudflare Pages'],
    image: 'https://sajhabook.pages.dev/og-image.png',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'electric',
    featured: true,
  },
  
  {
    id: 'proj-psc-nepal',
    slug: 'psc-nepal',
    title: 'PSC Nepal',
    domain: 'pscnepal.pages.dev',
    liveUrl: 'https://pscnepal.pages.dev/',
    category: 'Education & EdTech',
    location: 'Nepal',
    client: 'PSC Nepal',
    shortDescription:
      'Prepare for Nepal Lok Sewa Aayog exams with official syllabi, OMR & written simulations, timed MCQs, bilingual answers, and PDF flipbooks.',
    fullOverview:
      'PSC Nepal is a comprehensive Lok Sewa Aayog preparation hub offering official syllabi, OMR and written exam simulations, timed MCQ drills, bilingual answers, and integrated PDF flipbooks.',
    challenge:
      'Civil-service candidates across Nepal routinely juggle disconnected PDFs, unformatted past papers, and static notes without timed exam practice.',
    solution:
      'A focused, mobile-first web learning platform uniting structured syllabi, realistic OMR/written practice simulations, bilingual explanations, and fast edge delivery.',
    highlights: [
      {
        title: 'OMR & Written Simulations',
        detail: 'Timed mock tests and practice simulations aligned with official Lok Sewa Aayog formats.',
      },
      {
        title: 'Bilingual Study Hub',
        detail: 'Official syllabi, bilingual answers, and readable PDF flipbooks built for smartphones.',
      },
      {
        title: 'Cloudflare Edge Speed',
        detail: 'Fast page delivery supporting students preparing across low-bandwidth connections.',
      },
    ],
    technologies: ['EdTech Platform', 'Timed Simulations', 'PDF Flipbooks', 'Cloudflare Pages'],
    image: 'https://pscnepal.pages.dev/og-psc-nepal.svg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'electric',
    featured: true,
  },
  {
    id: 'proj-nepal-mcq',
    slug: 'nepal-mcq',
    title: 'Nepal MCQ',
    domain: 'nepalmcq.pages.dev',
    liveUrl: 'https://nepalmcq.pages.dev/',
    category: 'Education & EdTech',
    location: 'Nepal',
    client: 'Nepal MCQ',
    shortDescription:
      'Centralized NEB Grade 11 & 12 Science and Management syllabus, chapter mastery tracking, formula cheatsheets, and computer-based examination platform.',
    fullOverview:
      'Nepal MCQ centralizes the NEB Grade 11 and 12 Science and Management curricula into one platform featuring chapter mastery tracking, concise formula cheatsheets, and computer-based examinations.',
    challenge:
      'High-school students preparing for board and entrance exams need structured chapter-by-chapter revision and realistic digital test practice in one place.',
    solution:
      'A fast, distraction-free study and CBT web platform organizing Science and Management chapters alongside quick-reference formulas and progress tracking.',
    highlights: [
      {
        title: 'NEB Grade 11 & 12 Syllabus',
        detail: 'Covers both Science and Management tracks with structured chapter mastery tracking.',
      },
      {
        title: 'Formula Cheatsheets',
        detail: 'Quick-scan reference guides accelerating last-minute revision.',
      },
      {
        title: 'Computer-Based Testing',
        detail: 'Focused examination experience designed for desktop and mobile browsers.',
      },
    ],
    technologies: ['EdTech Web App', 'CBT Examination', 'Mastery Tracking', 'Cloudflare Pages'],
    image: 'https://nepalmcq.pages.dev/images/hero_neb_science_lab_1793528459856.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'violet',
    featured: true,
  },
  {
    id: 'proj-coiffure-meva',
    slug: 'coiffure-meva',
    title: 'Coiffure Méva',
    domain: 'coiffuremeva.pages.dev',
    liveUrl: 'https://coiffuremeva.pages.dev/',
    category: 'Web & Business',
    location: 'Luxembourg',
    client: 'Coiffure Méva',
    shortDescription:
      'Luxury salon website in Luxembourg highlighting bespoke styling, hair care services, and refined editorial brand presentation.',
    fullOverview:
      'Coiffure Méva is a luxury hair salon website hosted on Cloudflare Pages, crafted with calm editorial typography, poised imagery, and clear service presentation for clients in Luxembourg.',
    challenge:
      'Luxury beauty brands require digital experiences that feel as composed and welcoming as their physical salon while staying effortless on mobile.',
    solution:
      'A bespoke, refined web presence designed around airy spacing, graceful typography, and immediate access to styling services and booking contact.',
    highlights: [
      {
        title: 'Luxury Editorial Design',
        detail: 'Understated visual rhythm tailored for a boutique European salon brand.',
      },
      {
        title: 'Clear Service Discovery',
        detail: 'Quick mobile access to styling, coloring, and hair care offerings.',
      },
      {
        title: 'Edge Web Delivery',
        detail: 'Hosted on Cloudflare Pages for rapid global asset loading.',
      },
    ],
    technologies: ['Luxury Brand Site', 'Editorial UI', 'Responsive Design', 'Cloudflare Pages'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'slate',
  },
  {
    id: 'proj-nepal-health-sewa',
    slug: 'nepal-health-sewa',
    title: 'Nepal Health Sewa',
    domain: 'nepalhealthsewa.pages.dev',
    liveUrl: 'https://nepalhealthsewa.pages.dev/',
    category: 'Web & Business',
    location: 'Nepal',
    client: 'Nepal Health Sewa',
    shortDescription:
      'Dedicated voluntary blood donation and transfusion platform connecting donors, emergency hospital wards, and community blood banks across Nepal.',
    fullOverview:
      'Nepal Health Sewa is a responsive voluntary blood donation and transfusion platform hosted on Cloudflare Pages, connecting blood donors, hospital emergency wards, and community blood banks across Nepal.',
    challenge:
      'During urgent medical needs, visitors require fast, uncluttered mobile access to blood donation details, emergency transfusion guidance, and trustworthy contact pathways.',
    solution:
      'A calm, accessible web platform centered on immediate readability, clear blood-donation calls to action, and dependable Cloudflare edge uptime.',
    highlights: [
      {
        title: 'Voluntary Donor Network',
        detail: 'Connects voluntary blood donors, hospital emergency transfusion wards, and community blood banks.',
      },
      {
        title: 'Accessible Mobile UX',
        detail: 'High-contrast typography and straightforward navigation across smartphones in English and Nepali.',
      },
      {
        title: 'Cloudflare Edge Hosting',
        detail: 'Fast, globally distributed delivery ensuring consistent availability during urgent searches.',
      },
    ],
    technologies: ['Healthcare Web App', 'Donor Platform', 'Accessibility', 'Cloudflare Pages'],
    image: 'https://nepalhealthsewa.pages.dev/img/logo.af0d533f.png',
    imageFit: 'contain',
    imageBg: 'bg-white dark:bg-slate-900',
    ogSource: 'fetched',
    visualAccent: 'cyan',
  },
  {
    id: 'proj-fourcoders',
    slug: 'fourcoders',
    title: 'FourCoders',
    domain: 'fourcoders.netlify.app',
    liveUrl: 'https://fourcoders.netlify.app/',
    category: 'Web & Business',
    location: 'Birgunj, Nepal',
    client: 'FourCoders',
    shortDescription:
      'Software engineering collective web showcase ("Your Dream Achiever") highlighting web development craft and direct project inquiry flows.',
    fullOverview:
      'FourCoders is a modern software collective web presentation deployed on Netlify, designed to highlight technical capabilities, collaborative builds, and direct client inquiries.',
    challenge:
      'Developer collectives need a crisp digital showcase that conveys real engineering quality rather than generic agency templates.',
    solution:
      'A sharp, fast-loading responsive website delivered on Netlify with bold visual structure and straightforward contact pathways.',
    highlights: [
      {
        title: 'Engineering Showcase',
        detail: 'Clean presentation of software development focus areas and team capabilities.',
      },
      {
        title: 'Responsive Frontend',
        detail: 'Balanced spacing and crisp readability across desktop and mobile viewports.',
      },
      {
        title: 'CDN Performance',
        detail: 'Rapid global deployment hosted on Netlify.',
      },
    ],
    technologies: ['Web Showcase', 'Modern Frontend', 'Responsive UI', 'Netlify'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'electric',
  },
  {
    id: 'proj-beautiva',
    slug: 'beautiva',
    title: 'Beautiva',
    domain: 'beautivadev.pages.dev',
    liveUrl: 'https://beautivadev.pages.dev/',
    category: 'On-Demand & Delivery',
    location: 'Lucknow & Patna, India',
    client: 'Beautiva',
    shortDescription:
      'Doorstep salon, luxury facial, skincare, hair styling, bridal makeup, and certified beauty school courses across Lucknow, Patna, and beyond.',
    fullOverview:
      'Beautiva is an at-home beauty and wellness platform delivering verified doorstep salon appointments, luxury facials, hair styling, bridal makeup, and certified beauty school courses across Lucknow, Patna, and surrounding cities.',
    challenge:
      'Clients booking at-home beauty services expect salon-grade luxury, clear service menus, and trustworthy specialist verification without back-and-forth messaging.',
    solution:
      'A refined, mobile-first service platform organizing doorstep salon treatments, bridal packages, skincare offerings, and academy courses with fast global edge delivery.',
    highlights: [
      {
        title: 'Doorstep Salon Booking',
        detail: 'Structured discovery across skincare, luxury facials, hair styling, and bridal makeup at home.',
      },
      {
        title: 'Beauty Academy Courses',
        detail: 'Dedicated pathways showcasing certified beauty school training programs alongside consumer services.',
      },
      {
        title: 'Multi-City Coverage',
        detail: 'Built to serve verified appointments across Lucknow, Patna, and expanding regional markets.',
      },
    ],
    technologies: ['Web Platform', 'Service Booking UX', 'Responsive UI', 'Cloudflare Pages'],
    image: 'https://beautivadev.pages.dev/images/beautiva_hero_luxury_1792923326581.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'violet',
  },
  {
    id: 'proj-healing-touch-spa',
    slug: 'healing-touch-spa-saloon',
    title: 'Healing Touch Spa & Saloon',
    domain: 'healingtouchspasaloon.pages.dev',
    liveUrl: 'https://healingtouchspasaloon.pages.dev/',
    category: 'Web & Business',
    location: 'Aadarsh Nagar, Birgunj, Nepal',
    client: 'Healing Touch Spa & Saloon',
    shortDescription:
      'Curated spa rituals, couples hydrotherapy suites, and bespoke unisex hair & beauty artistry in Aadarsh Nagar, Birgunj, Nepal.',
    fullOverview:
      'Healing Touch Spa & Saloon is a luxury wellness and beauty destination in Aadarsh Nagar, Birgunj, Madhesh Province, Nepal offering curated spa rituals, couples hydrotherapy suites, and unisex salon services.',
    challenge:
      'Translating the calm sanctuary atmosphere of a premier local spa into a fast, mobile-friendly digital presence that communicates treatment depth and invites bookings.',
    solution:
      'An atmospheric editorial website highlighting signature spa rituals, hydrotherapy suites, unisex hair and beauty treatments, and direct booking pathways.',
    highlights: [
      {
        title: 'Sanctuary Editorial Design',
        detail: 'Warm, serene visual presentation aligned with a luxury wellness and spa brand.',
      },
      {
        title: 'Curated Rituals & Suites',
        detail: 'Clear breakdowns of massage therapies, couples hydrotherapy suites, and unisex salon services.',
      },
      {
        title: 'Local SEO & Speed',
        detail: 'Structured metadata targeting wellness and salon discovery in Birgunj, Nepal.',
      },
    ],
    technologies: ['Luxury Hospitality Site', 'Editorial UI', 'Local SEO', 'Cloudflare Pages'],
    image: 'https://healingtouchspasaloon.pages.dev/images/hero_sanctuary.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'cyan',
  },
  {
    id: 'proj-the-beard-shop',
    slug: 'the-beard-shop',
    title: 'The Beard Shop',
    domain: 'thebeardshop.pages.dev',
    liveUrl: 'https://thebeardshop.pages.dev/',
    category: 'Web & Business',
    location: 'Birgunj, Parsa, Nepal',
    client: 'The Beard Shop',
    shortDescription:
      'Luxury unisex salon and grooming atelier offering tailored hair styling, precision beard grooming, party glam, and botanical skincare with online booking in NPR.',
    fullOverview:
      'The Beard Shop is a luxury unisex salon and grooming atelier in Birgunj, Parsa, Madhesh Province, Nepal offering precision beard grooming, tailored hair styling, party makeup, skincare rituals, and online booking priced in NPR.',
    challenge:
      'Modern grooming clients expect transparent NPR pricing, effortless mobile appointment scheduling, and a brand presentation that stands apart from generic neighborhood listings.',
    solution:
      'A sleek digital atelier uniting detailed hair, beard, makeup, and skincare menus with streamlined online booking tailored for local patrons.',
    highlights: [
      {
        title: 'Online Booking in NPR',
        detail: 'Straightforward appointment booking flow displaying clear local currency pricing.',
      },
      {
        title: 'Full Grooming & Beauty Menu',
        detail: 'Covers precision beard grooming, unisex hair styling, party glam, and botanical skincare.',
      },
      {
        title: 'Atelier Brand Identity',
        detail: 'Poised, high-contrast layout crafted for strong mobile browsing and quick reservations.',
      },
    ],
    technologies: ['Salon Booking Site', 'Online Scheduling', 'Responsive UI', 'Cloudflare Pages'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'slate',
  },
  {
    id: 'proj-house-of-fashion-nepal',
    slug: 'house-of-fashion-nepal',
    title: 'House of Fashion Nepal',
    domain: 'houseoffashionnepal.pages.dev',
    liveUrl: 'https://houseoffashionnepal.pages.dev/',
    category: 'Web & Business',
    location: 'Nepal',
    client: 'House of Fashion Nepal',
    shortDescription:
      'Independent editorial fashion and commercial modeling & talent agency bridging Nepal’s creative ateliers with international fashion houses.',
    fullOverview:
      'House of Fashion Nepal is an independent editorial fashion and commercial talent agency connecting Nepali models, designers, and creative ateliers with domestic and international fashion houses.',
    challenge:
      'Fashion and talent agencies demand magazine-grade visual poise, crisp editorial pacing, and immediate credibility with international casting directors and brand partners.',
    solution:
      'A gallery-forward web showcase pairing high-resolution editorial campaign photography with disciplined typography and global Cloudflare edge delivery.',
    highlights: [
      {
        title: 'Editorial Campaign Showcase',
        detail: 'Curated visual storytelling highlighting Nepali fashion talent and creative productions.',
      },
      {
        title: 'Global Brand Positioning',
        detail: 'Built to present local talent credibly to international fashion houses and commercial clients.',
      },
      {
        title: 'Fast Media Delivery',
        detail: 'Optimized responsive image presentation deployed on Cloudflare Pages.',
      },
    ],
    technologies: ['Editorial Agency Site', 'Portfolio Showcase', 'Responsive Media', 'Cloudflare Pages'],
    image: 'https://houseoffashionnepal.pages.dev/images/hero_editorial_kathmandu_1794930705709.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'violet',
  },
  {
    id: 'proj-surya-hospital',
    slug: 'surya-hospital-ivf',
    title: 'Surya Hospital & IVF Centre',
    domain: 'suryahospital.pages.dev',
    liveUrl: 'https://suryahospital.pages.dev/',
    category: 'Web & Business',
    location: 'Birgunj, Parsa, Nepal',
    client: 'Surya Hospital & Surya IVF Centre',
    shortDescription:
      'Compassionate healthcare and advanced fertility care in Birgunj, Nepal—covering obstetrics, gynecology, IVF, surgery, and 24/7 emergency services.',
    fullOverview:
      'Surya Hospital & Surya IVF Centre delivers trusted multispecialty medical care and advanced fertility treatment in Birgunj, Parsa, Madhesh Province, Nepal across obstetrics, gynecology, IVF, surgery, and 24/7 emergency response.',
    challenge:
      'Patients and families seeking urgent hospital care or specialized fertility guidance need calm, authoritative, easy-to-navigate information from any mobile device.',
    solution:
      'A clear, dignified healthcare web platform structuring clinical departments, IVF & fertility care pathways, and 24/7 emergency access with strong local visibility.',
    highlights: [
      {
        title: 'Clinical & IVF Clarity',
        detail: 'Well-organized overview of obstetrics, gynecology, IVF fertility care, and surgical services.',
      },
      {
        title: '24/7 Emergency Access',
        detail: 'Prominent, scannable contact pathways tailored for urgent patient visits on mobile.',
      },
      {
        title: 'Local Healthcare SEO',
        detail: 'Metadata structured for patients searching trusted hospital and fertility care in Birgunj.',
      },
    ],
    technologies: ['Healthcare Platform', 'Accessible UI', 'Local SEO', 'Cloudflare Pages'],
    image: '',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'electric',
  },
  {
    id: 'proj-salonline',
    slug: 'salonline',
    title: 'Salonline',
    domain: 'saloondev.pages.dev',
    liveUrl: 'https://saloondev.pages.dev/',
    category: 'On-Demand & Delivery',
    location: 'Lucknow & Patna, India',
    client: 'Salonline',
    shortDescription:
      'Verified doorstep salon, luxury facial, skincare, hair styling, bridal makeup, and certified beauty school courses across Lucknow, Patna, and beyond.',
    fullOverview:
      'Salonline is an on-demand home salon and beauty services platform bringing luxury facials, skincare, hair styling, bridal makeup, and certified beauty school courses directly to clients across Lucknow, Patna, and expanding regional hubs.',
    challenge:
      'Customers scheduling home beauty appointments want transparent service categories, verified beauticians, and a calm luxury feel rather than cluttered directories.',
    solution:
      'A sleek, mobile-first web platform combining doorstep salon booking discovery, bridal treatment showcases, and certified beauty school enrollment hosted on Cloudflare Pages.',
    highlights: [
      {
        title: 'At-Home Salon Services',
        detail: 'Streamlined discovery for doorstep facials, skincare, hair styling, and bridal makeup.',
      },
      {
        title: 'Certified Beauty School',
        detail: 'Integrated pathway highlighting accredited beauty training programs and student onboarding.',
      },
      {
        title: 'Fast Edge Delivery',
        detail: 'Optimized responsive presentation deployed on Cloudflare Pages for rapid mobile access.',
      },
    ],
    technologies: ['Web Platform', 'On-Demand Booking UX', 'Responsive UI', 'Cloudflare Pages'],
    image: 'https://saloondev.pages.dev/images/salonline_hero_luxury_1792923326581.jpg',
    imageFit: 'cover',
    ogSource: 'fetched',
    visualAccent: 'violet',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'On-Demand & Delivery',
  'SaaS & AI',
  'Education & EdTech',
  'News & Media',
  'Web & Business',
] as const;

export const getProjectBySlug = (slug: string): ProjectItem | undefined =>
  PROJECTS_DATA.find((project) => project.slug === slug);

export const getFeaturedProjects = (limit?: number): ProjectItem[] => {
  const featured = PROJECTS_DATA.filter((project) => project.featured);
  return typeof limit === 'number' ? featured.slice(0, limit) : featured;
};

export const getProjectsByCategory = (category?: string): ProjectItem[] =>
  !category || category === 'All'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((project) => project.category === category);

export const getOtherProjects = (excludeSlug: string, limit = 3): ProjectItem[] =>
  PROJECTS_DATA.filter((project) => project.slug !== excludeSlug).slice(0, limit);
