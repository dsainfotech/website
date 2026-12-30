import fs from 'fs';
import os from 'os';
import path from 'path';
import { pathToFileURL } from 'url';
import { rolldown } from 'rolldown';

const ASSET_EXT_RE = /\.(webp|png|jpe?g|gif|svg|ico|woff2?|ttf|eot|css)(\?.*)?$/i;

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonForScript(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function clampMetaDescription(text = '', maxLength = 158) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > 100 ? sliced.slice(0, lastSpace) : sliced).replace(/[.,;:\-–—]+$/, '')}…`;
}

function normalizePath(routePath = '/') {
  const cleaned = String(routePath).split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') return '/';
  const withLeading = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  return withLeading.replace(/\/{2,}/g, '/').replace(/\/+$/, '');
}

function toAbsoluteUrl(siteUrl, urlOrPath) {
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${siteUrl}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

function replaceMetaTag(html, attrName, attrValue, content) {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `<meta\\b[^>]*\\b${attrName}="${escapedAttr}"[^>]*\\/?>`,
    'i',
  );
  const tag = `<meta ${attrName}="${attrValue}" content="${escapeHtml(content)}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function removeMetaTag(html, attrName, attrValue) {
  const escapedAttr = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `\\s*<meta\\b[^>]*\\b${attrName}="${escapedAttr}"[^>]*\\/?>`,
    'gi',
  );
  return html.replace(pattern, '');
}

function replaceLinkTag(html, rel, href, extraAttrs = '') {
  const matchAttr = extraAttrs
    ? `rel="${rel}"[^>]*${extraAttrs.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`
    : `rel="${rel}"`;
  const pattern = new RegExp(`<link\\b[^>]*\\b${matchAttr}[^>]*\\/?>`, 'i');
  const tag = `<link rel="${rel}"${extraAttrs ? ` ${extraAttrs.trim()}` : ''} href="${escapeHtml(href)}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function removeLinkTag(html, rel, extraAttrs = '') {
  const matchAttr = extraAttrs
    ? `rel="${rel}"[^>]*${extraAttrs.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`
    : `rel="${rel}"`;
  const pattern = new RegExp(`\\s*<link\\b[^>]*\\b${matchAttr}[^>]*\\/?>`, 'gi');
  return html.replace(pattern, '');
}

async function loadSiteData(rootDir) {
  const entry = path.resolve(rootDir, 'src/data/index.ts');
  const tempFile = path.join(os.tmpdir(), `dsa-seo-data-${Date.now()}-${Math.random().toString(36).slice(2)}.mjs`);

  const bundle = await rolldown({
    input: entry,
    platform: 'node',
    plugins: [
      {
        name: 'stub-static-assets',
        resolveId(source) {
          if (ASSET_EXT_RE.test(source)) {
            return `\0asset:${source}`;
          }
          return null;
        },
        load(id) {
          if (id.startsWith('\0asset:')) {
            return 'export default "";';
          }
          return null;
        },
      },
    ],
  });

  try {
    const { output } = await bundle.generate({ format: 'esm' });
    const chunk = output.find((item) => item.type === 'chunk');
    if (!chunk) {
      throw new Error('Failed to bundle site data for SEO prerendering.');
    }
    fs.writeFileSync(tempFile, chunk.code, 'utf8');
    return await import(pathToFileURL(tempFile).href);
  } finally {
    await bundle.close();
    fs.rmSync(tempFile, { force: true });
  }
}

function buildBreadcrumb(siteUrl, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${normalizePath(item.path)}`,
    })),
  };
}

function renderShellHtml({ siteConfig, companyInfo, contactDetails, heading, lead, bodyHtml }) {
  const navLinks = [
    { label: 'Services', to: '/services' },
    { label: 'Solutions', to: '/solutions' },
    { label: 'Portfolio', to: '/portfolio' },
    { label: 'About', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Contact', to: '/contact' },
  ];

  const navHtml = navLinks
    .map(
      (item) =>
        `<a href="${escapeHtml(item.to)}" class="whitespace-nowrap text-slate-600 dark:text-slate-300">${escapeHtml(item.label)}</a>`,
    )
    .join('');

  return `<div class="min-h-screen flex flex-col bg-white text-slate-900 dark:bg-[#080D1A] dark:text-[#F8FAFC]">
  <header class="fixed inset-x-0 top-0 z-50 border-b border-transparent">
    <div class="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
      <a href="/" class="inline-flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0">
        <span>${escapeHtml(siteConfig.name)}</span>
      </a>
      <nav aria-label="Main navigation" class="hidden lg:flex items-center gap-7 text-sm font-medium">${navHtml}</nav>
      <a href="/get-a-quote" class="hidden sm:inline-flex h-9 items-center rounded-md bg-[#2948D6] px-4 text-sm font-medium text-white whitespace-nowrap shrink-0">Let's Talk</a>
    </div>
  </header>
  <main class="flex-1 pt-[68px]">
    <section class="border-b border-slate-200 dark:border-white/[0.08] -mt-[68px] pt-[112px] pb-14 sm:pt-[144px] sm:pb-20 lg:pb-24">
      <div class="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div class="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div class="flex flex-col justify-center lg:col-span-6">
            <h1 class="font-display text-[clamp(2.35rem,4.7vw,4rem)] font-semibold tracking-[-0.035em] text-slate-950 dark:text-white leading-[1.04]">${escapeHtml(heading)}</h1>
            <p class="mt-6 text-[15px] sm:text-[17px] leading-[1.6] text-slate-600 dark:text-slate-300 max-w-[46ch]">${escapeHtml(lead)}</p>
          </div>
          <div class="lg:col-span-6">
            <div class="aspect-[4/3] w-full rounded-lg bg-slate-100 dark:bg-[#0B1020]"></div>
          </div>
        </div>
      </div>
    </section>
    <div class="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
      ${bodyHtml}
    </div>
  </main>
  <footer class="border-t border-slate-200 bg-[#F6F8FB] dark:border-white/[0.08] dark:bg-[#060A14]">
    <div class="mx-auto max-w-[1280px] px-5 sm:px-8 py-12 text-xs text-slate-600 dark:text-slate-400">
      <p>${escapeHtml(companyInfo.legalName)} · Headquartered in ${escapeHtml(contactDetails.addressWithAlt)} · <a href="mailto:${escapeHtml(companyInfo.email)}">${escapeHtml(companyInfo.email)}</a></p>
      <p class="mt-2"><a href="/privacy-policy">Privacy Policy</a> · <a href="/terms-and-conditions">Terms &amp; Conditions</a> · <a href="/sitemap.xml">Sitemap</a></p>
    </div>
  </footer>
</div>`;
}

function buildRoutes(data) {
  const {
    SITE_CONFIG,
    COMPANY_INFO,
    SERVICES_DATA,
    PROJECTS_DATA,
    GENERAL_FAQS,
    SOLUTIONS_DATA,
    CAREER_ROLES,
    DOMAINS_FOR_SALE,
    TEAM_SQUADS,
    SITE_METRICS,
  } = data;

  const siteUrl = SITE_CONFIG.url;
  const featuredServices = SERVICES_DATA.slice(0, 8);
  const featuredProjects = PROJECTS_DATA.slice(0, 7);

  const routes = [
    {
      path: '/',
      priority: '1.0',
      changefreq: 'weekly',
      title: SITE_CONFIG.defaultTitle,
      description: SITE_CONFIG.defaultDescription,
      keywords: [
        SITE_CONFIG.name,
        SITE_CONFIG.legalName,
        'software development company in Nepal',
        'custom software development company',
        'IT solutions company Nepal',
        `software company in ${data.CONTACT_DETAILS.city}`,
        `IT company in ${data.CONTACT_DETAILS.city}`,
        `software company ${data.CONTACT_DETAILS.district}`,
        `software company ${data.CONTACT_DETAILS.legacyRegion}`,
        `software company ${data.CONTACT_DETAILS.regionAlt}`,
        'website development company Nepal',
        'mobile app development company Nepal',
        'SaaS development company Nepal',
        'SEO services Nepal',
        'business management software',
        'software development company India',
        'software company Bengaluru',
        'web development company Bangalore',
        'custom software India',
      ],
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: GENERAL_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Featured Projects',
          itemListElement: featuredProjects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.title,
            url: `${siteUrl}/portfolio/${p.slug}`,
          })),
        },
      ],
      heading: SITE_CONFIG.tagline,
      lead: SITE_CONFIG.defaultDescription,
      bodyHtml: `
    <section>
      <h2>Core Services</h2>
      <ul>${featuredServices.map((s) => `<li><a href="/services/${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a> — ${escapeHtml(s.summary)}</li>`).join('')}</ul>
      <p><a href="/services">Explore all ${SITE_METRICS.serviceCount} services</a></p>
    </section>
    <section>
      <h2>Selected Projects</h2>
      <ul>${featuredProjects.map((p) => `<li><a href="/portfolio/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> (${escapeHtml(p.category)}) — ${escapeHtml(p.shortDescription)}</li>`).join('')}</ul>
      <p><a href="/portfolio">View all ${SITE_METRICS.projectCount} live projects</a></p>
    </section>
    <section>
      <h2>Service Areas</h2>
      <p>Headquartered in ${escapeHtml(data.CONTACT_DETAILS.addressWithAlt)}, delivering custom software, SaaS products, website development, mobile app development, and technical SEO remotely across ${escapeHtml(data.CONTACT_DETAILS.expandedServiceAreaLine)}.</p>
    </section>
    <section>
      <h2>Frequently Asked Questions</h2>
      ${GENERAL_FAQS.map((faq) => `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`).join('')}
    </section>`,
    },
    {
      path: '/about',
      priority: '0.8',
      changefreq: 'monthly',
      title: `About Us – Software Engineering Studio & Team – ${SITE_CONFIG.name}`,
      description: `Meet ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation}. Learn our story, mission, engineering standards, multidisciplinary team structure, and studio values.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${COMPANY_INFO.name}`,
          url: `${siteUrl}/about`,
          description: `Multidisciplinary software engineering and product design studio based in ${SITE_CONFIG.shortLocation} serving businesses worldwide.`,
          mainEntity: { '@id': SITE_CONFIG.schemaIds.organization },
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ]),
      ],
      heading: 'Engineering software that earns long-term trust.',
      lead: COMPANY_INFO.description,
      bodyHtml: `
    <section>
      <h2>Multidisciplinary Team</h2>
      <ul>${TEAM_SQUADS.map((m) => `<li><strong>${escapeHtml(m.role)}</strong> (${escapeHtml(m.department)}) — ${escapeHtml(m.summary)}</li>`).join('')}</ul>
    </section>`,
    },
    {
      path: '/services',
      priority: '0.9',
      changefreq: 'weekly',
      title: `IT Services & Software Development – ${SITE_CONFIG.name}`,
      description: `Explore ${SITE_METRICS.serviceCount} software and IT services at ${SITE_CONFIG.name}: web and mobile apps, SaaS, CRM, SEO, UI/UX design, cloud, DevOps, cybersecurity, and AI.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'IT Services & Software Development',
          url: `${siteUrl}/services`,
          description: `Complete directory of ${SITE_METRICS.serviceCount} software engineering, design, cloud, growth, and consulting services offered by ${SITE_CONFIG.name}.`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Services Directory',
          itemListElement: SERVICES_DATA.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.title,
            url: `${siteUrl}/services/${s.slug}`,
          })),
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services' },
        ]),
      ],
      heading: 'End-to-end IT solutions engineered to work together.',
      lead: `Complete catalog of ${SITE_METRICS.serviceCount} software engineering, design, cloud, AI, domain, and digital growth services.`,
      bodyHtml: `
    <section>
      <h2>All Services</h2>
      <ul>${SERVICES_DATA.map((s) => `<li><a href="/services/${escapeHtml(s.slug)}">${escapeHtml(s.title)}</a> (${escapeHtml(s.category)}) — ${escapeHtml(s.summary)}</li>`).join('')}</ul>
    </section>`,
    },
    {
      path: '/solutions',
      priority: '0.85',
      changefreq: 'monthly',
      title: `Business Software Solutions – ${SITE_CONFIG.name}`,
      description: 'Tailored engineering packages for startups, SMBs, enterprises, and e-commerce brands—from MVP launches to cloud modernization and scale.',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Business Software Solutions',
          url: `${siteUrl}/solutions`,
          description: 'Technology packages tailored to startups, small and medium businesses, enterprises, and e-commerce brands.',
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Solutions', path: '/solutions' },
        ]),
      ],
      heading: 'Technology packages shaped around your growth stage.',
      lead: 'Structured engineering, product design, cloud, and growth packages built for startups, SMBs, enterprises, and e-commerce brands.',
      bodyHtml: `
    <section>
      ${SOLUTIONS_DATA.map((sol) => `<h2>${escapeHtml(sol.audience)}: ${escapeHtml(sol.headline)}</h2><p>${escapeHtml(sol.summary)}</p><ul>${sol.outcomes.map((o) => `<li>${escapeHtml(o)}</li>`).join('')}</ul>`).join('')}
    </section>`,
    },
    {
      path: '/portfolio',
      priority: '0.9',
      changefreq: 'weekly',
      title: `Portfolio – ${SITE_METRICS.projectCount} Live Digital Projects – ${SITE_CONFIG.name}`,
      description: `Explore ${SITE_METRICS.projectCount} live projects built by ${SITE_CONFIG.name} across SaaS, AI, EdTech, delivery, wellness, healthcare, news, and legal sectors.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `${SITE_CONFIG.name} Portfolio`,
          url: `${siteUrl}/portfolio`,
          description: 'Live digital products delivered across SaaS, AI, EdTech, on-demand delivery, wellness, healthcare, news, and legal advisory.',
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Delivered Projects',
          itemListElement: PROJECTS_DATA.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.title,
            url: `${siteUrl}/portfolio/${p.slug}`,
          })),
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
        ]),
      ],
      heading: 'Live projects shipped for real businesses.',
      lead: `Case studies covering ${SITE_METRICS.projectCount} live web platforms, mobile apps, SaaS tools, AI products, and digital publications.`,
      bodyHtml: `
    <section>
      <h2>Delivered Projects</h2>
      <ul>${PROJECTS_DATA.map((p) => `<li><a href="/portfolio/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> — ${escapeHtml(p.category)} (${escapeHtml(p.location)}): ${escapeHtml(p.shortDescription)}</li>`).join('')}</ul>
    </section>`,
    },
    {
      path: '/careers',
      priority: '0.8',
      changefreq: 'weekly',
      title: `Careers – Join Our Engineering Team – ${SITE_CONFIG.name}`,
      description: `Explore open engineering, design, QA, and SEO roles at ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} or remotely. Review benefits and our 4-step hiring process.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Careers at ${COMPANY_INFO.name}`,
          url: `${siteUrl}/careers`,
          description: `Hiring process, benefits, engineering culture, and open roles at ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} and remotely.`,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Open Roles',
          itemListElement: CAREER_ROLES.map((role, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
              '@type': 'JobPosting',
              title: role.title,
              description: role.summary,
              employmentType: role.type.includes('Contract') ? ['FULL_TIME', 'CONTRACTOR'] : 'FULL_TIME',
              hiringOrganization: {
                '@type': 'Organization',
                name: COMPANY_INFO.name,
                sameAs: siteUrl,
              },
              jobLocationType: 'TELECOMMUTE',
              applicantLocationRequirements: {
                '@type': 'Country',
                name: SITE_CONFIG.country,
              },
              datePosted: SITE_CONFIG.legal.isoDate,
            },
          })),
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Careers', path: '/careers' },
        ]),
      ],
      heading: 'Build dependable software with people who care about the craft.',
      lead: `Join ${COMPANY_INFO.name} in ${SITE_CONFIG.shortLocation} or remotely across engineering, product design, QA, and technical SEO.`,
      bodyHtml: `
    <section>
      <h2>Open Roles</h2>
      <ul>${CAREER_ROLES.map((r) => `<li><strong>${escapeHtml(r.title)}</strong> (${escapeHtml(r.department)} · ${escapeHtml(r.type)} · ${escapeHtml(r.location)}) — ${escapeHtml(r.summary)}</li>`).join('')}</ul>
    </section>`,
    },
    {
      path: '/contact',
      priority: '0.8',
      changefreq: 'monthly',
      title: `Contact Our Engineering Team – ${SITE_CONFIG.name}`,
      description: `Contact ${SITE_CONFIG.name} in ${SITE_CONFIG.shortLocation} to discuss custom software, web or mobile apps, cloud setup, or ongoing support for your business.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${COMPANY_INFO.name}`,
          url: `${siteUrl}/contact`,
          mainEntity: { '@id': SITE_CONFIG.schemaIds.organization },
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ]),
      ],
      heading: 'Start a conversation with our engineering team.',
      lead: `Reach ${COMPANY_INFO.name} directly at ${COMPANY_INFO.email} or ${COMPANY_INFO.phone}.`,
      bodyHtml: `
    <section>
      <h2>Direct Contact</h2>
      <ul>
        <li>Email: <a href="mailto:${escapeHtml(COMPANY_INFO.email)}">${escapeHtml(COMPANY_INFO.email)}</a></li>
        <li>Phone: ${escapeHtml(COMPANY_INFO.phone)}</li>
        <li>Office: ${escapeHtml(COMPANY_INFO.address)}</li>
      </ul>
      <p>Planning a full build? <a href="/get-a-quote">Request a structured project quote</a>.</p>
    </section>`,
    },
    {
      path: '/get-a-quote',
      priority: '0.9',
      changefreq: 'monthly',
      title: `Request a Project Quote – ${SITE_CONFIG.name}`,
      description: 'Share your scope, timeline, and budget to receive a clear engineering roadmap and estimate for your website, app, SaaS, or custom software.',
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Request a Project Quote',
          url: `${siteUrl}/get-a-quote`,
          description: `Structured project inquiry and quote request form for ${SITE_CONFIG.name} software engineering and IT services.`,
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Get a Quote', path: '/get-a-quote' },
        ]),
      ],
      heading: "Tell us what you're building.",
      lead: 'Share your project scope, target timeline, and preferred contact method for a clear roadmap and transparent estimate.',
      bodyHtml: `
    <section>
      <h2>Next Steps</h2>
      <ol>
        <li>Initial Review by a solutions architect</li>
        <li>Discovery call to clarify priorities and scope</li>
        <li>Tailored written proposal and milestone estimate</li>
      </ol>
    </section>`,
    },
    {
      path: '/privacy-policy',
      priority: '0.3',
      changefreq: 'yearly',
      title: `Privacy Policy – ${SITE_CONFIG.name}`,
      description: `Read how ${SITE_CONFIG.name} collects, uses, retains, and protects personal data submitted through inquiries, job applications, and site visits.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Privacy Policy',
          url: `${siteUrl}/privacy-policy`,
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ]),
      ],
      heading: 'Privacy Policy',
      lead: `How ${COMPANY_INFO.legalName} collects, uses, stores, and protects information submitted through this website.`,
      bodyHtml: `<section><p>Effective date: ${escapeHtml(SITE_CONFIG.legal.effectiveDate)} · Contact: <a href="mailto:${escapeHtml(COMPANY_INFO.email)}">${escapeHtml(COMPANY_INFO.email)}</a></p></section>`,
    },
    {
      path: '/terms-and-conditions',
      priority: '0.3',
      changefreq: 'yearly',
      title: `Terms & Conditions – ${SITE_CONFIG.name}`,
      description: `Review ${SITE_CONFIG.name} Terms & Conditions covering website use, software engagements, IP ownership, fees, confidentiality, and ${SITE_CONFIG.country} law.`,
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Terms & Conditions',
          url: `${siteUrl}/terms-and-conditions`,
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        ]),
      ],
      heading: 'Terms & Conditions',
      lead: `Website terms governing services, proposals, intellectual property, confidentiality, and acceptable use for ${COMPANY_INFO.legalName}.`,
      bodyHtml: `<section><p>Effective date: ${escapeHtml(SITE_CONFIG.legal.effectiveDate)} · Contact: <a href="mailto:${escapeHtml(COMPANY_INFO.email)}">${escapeHtml(COMPANY_INFO.email)}</a></p></section>`,
    },
  ];

  // Service detail pages
  for (const service of SERVICES_DATA) {
    const seoTitle = data.SERVICE_SEO_TITLES?.[service.slug] || service.title;
    const areaServedSchema = data.buildAreaServedSchema();
    const relatedProjectSlugs = data.SERVICE_RELATED_PROJECTS?.[service.slug] || [];
    const relatedProjects = relatedProjectSlugs
      .map((slug) => PROJECTS_DATA.find((p) => p.slug === slug))
      .filter(Boolean);

    const schema = [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.title,
        serviceType: service.category,
        category: service.category,
        description: service.summary,
        url: `${siteUrl}/services/${service.slug}`,
        inLanguage: 'en',
        areaServed: areaServedSchema,
        provider: {
          '@type': 'Organization',
          '@id': SITE_CONFIG.schemaIds.organization,
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
      },
      buildBreadcrumb(siteUrl, [
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
        { name: service.title, path: `/services/${service.slug}` },
      ]),
    ];

    if (service.faqs?.length > 0) {
      schema.push({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: service.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      });
    }

    const related = SERVICES_DATA.filter((s) => service.relatedSlugs?.includes(s.slug));
    const domainsBlock =
      service.slug === 'domain-solutions' && DOMAINS_FOR_SALE?.length
        ? `<section><h2>Domains for Sale (Demo Listings)</h2><ul>${DOMAINS_FOR_SALE.map((d) => `<li><strong>${escapeHtml(d.name)}</strong> (${escapeHtml(d.priceLabel)}) — ${escapeHtml(d.summary)}</li>`).join('')}</ul></section>`
        : '';
    const relatedProjectsBlock =
      relatedProjects.length > 0
        ? `<section><h2>Live Project Examples</h2><ul>${relatedProjects.map((p) => `<li><a href="/portfolio/${escapeHtml(p.slug)}">${escapeHtml(p.title)}</a> (${escapeHtml(p.category)} · ${escapeHtml(p.location)}) — ${escapeHtml(p.shortDescription)}</li>`).join('')}</ul></section>`
        : '';

    routes.push({
      path: `/services/${service.slug}`,
      priority: service.featured ? '0.8' : '0.75',
      changefreq: 'monthly',
      title: `${seoTitle} – ${SITE_CONFIG.name}`,
      description: service.summary,
      keywords: [
        service.title,
        ...data.CONTACT_DETAILS.localSeoRegions.map((loc) => `${service.title} in ${loc}`),
        service.category,
        SITE_CONFIG.name,
      ],
      schema,
      heading: service.heroHeadline,
      lead: service.introduction,
      bodyHtml: `
    <section>
      <h2>Scope &amp; Capabilities</h2>
      <ul>${service.capabilities.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}</ul>
    </section>
    ${domainsBlock}
    <section>
      <h2>Key Features</h2>
      <ul>${service.keyFeatures.map((f) => `<li><strong>${escapeHtml(f.title)}</strong> — ${escapeHtml(f.description)}</li>`).join('')}</ul>
    </section>
    ${relatedProjectsBlock}
    ${
      service.faqs?.length
        ? `<section><h2>FAQs</h2>${service.faqs.map((faq) => `<h3>${escapeHtml(faq.question)}</h3><p>${escapeHtml(faq.answer)}</p>`).join('')}</section>`
        : ''
    }
    ${
      related.length
        ? `<section><h2>Related Services</h2><ul>${related.map((r) => `<li><a href="/services/${escapeHtml(r.slug)}">${escapeHtml(r.title)}</a></li>`).join('')}</ul></section>`
        : ''
    }`,
    });
  }

  // Portfolio detail pages
  for (const project of PROJECTS_DATA) {
    const others = PROJECTS_DATA.filter((p) => p.slug !== project.slug).slice(0, 3);
    routes.push({
      path: `/portfolio/${project.slug}`,
      priority: project.featured ? '0.75' : '0.7',
      changefreq: 'monthly',
      type: 'article',
      image: project.image || undefined,
      imageAlt: `${project.title} – ${project.domain}`,
      title: `${project.title} – Case Study – ${SITE_CONFIG.name}`,
      description: project.shortDescription,
      keywords: [project.title, project.category, 'case study', SITE_CONFIG.name, project.location],
      schema: [
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          headline: `${project.title} – ${project.category} Case Study`,
          description: project.shortDescription,
          url: `${siteUrl}/portfolio/${project.slug}`,
          sameAs: project.liveUrl,
          genre: project.category,
          inLanguage: 'en',
          keywords: `${project.title}, ${project.category}, ${project.location}`,
          locationCreated: { '@type': 'Place', name: project.location },
          ...(project.image ? { image: project.image } : {}),
          creator: {
            '@type': 'Organization',
            '@id': SITE_CONFIG.schemaIds.organization,
            name: SITE_CONFIG.name,
          },
        },
        buildBreadcrumb(siteUrl, [
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ]),
      ],
      heading: project.title,
      lead: project.fullOverview,
      bodyHtml: `
    <section>
      <h2>Project Overview</h2>
      <p><strong>Client:</strong> ${escapeHtml(project.client)} · <strong>Category:</strong> ${escapeHtml(project.category)} · <strong>Location:</strong> ${escapeHtml(project.location)} · <strong>Live Site:</strong> <a href="${escapeHtml(project.liveUrl)}" rel="noopener noreferrer">${escapeHtml(project.domain)}</a></p>
      <h3>Project Context</h3>
      <p>${escapeHtml(project.challenge)}</p>
      <h3>Solution Delivered</h3>
      <p>${escapeHtml(project.solution)}</p>
      <h3>Technologies</h3>
      <ul>${project.technologies.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
      <h3>Key Highlights</h3>
      <ul>${project.highlights.map((h) => `<li><strong>${escapeHtml(h.title)}</strong> — ${escapeHtml(h.detail)}</li>`).join('')}</ul>
    </section>
    <section>
      <h2>More Projects</h2>
      <ul>${others.map((o) => `<li><a href="/portfolio/${escapeHtml(o.slug)}">${escapeHtml(o.title)}</a> — ${escapeHtml(o.category)}</li>`).join('')}</ul>
    </section>`,
    });
  }

  return routes;
}

function applySeoToTemplate(template, route, siteConfig, companyInfo, contactDetails) {
  const siteUrl = siteConfig.url;
  const hostname = new URL(siteUrl).hostname;
  const pathKey = normalizePath(route.path);
  const canonicalUrl = `${siteUrl}${pathKey}`;
  const isNoIndex = Boolean(route.noIndex);
  const robotsValue = isNoIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const simpleRobotsValue = isNoIndex ? 'noindex, nofollow' : 'index, follow';
  const metaDescription = clampMetaDescription(route.description);
  const resolvedImage = toAbsoluteUrl(siteUrl, route.image || siteConfig.assets.ogImage);
  const resolvedImageAlt = route.imageAlt || route.title;
  const ogType = route.type || 'website';

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(route.title)}</title>`);
  html = replaceMetaTag(html, 'name', 'description', metaDescription);
  html = replaceMetaTag(html, 'name', 'robots', robotsValue);
  html = replaceMetaTag(html, 'name', 'googlebot', robotsValue);
  html = replaceMetaTag(html, 'name', 'bingbot', robotsValue);
  html = replaceMetaTag(html, 'name', 'slurp', simpleRobotsValue);
  html = replaceMetaTag(html, 'name', 'yandex', simpleRobotsValue);

  if (route.keywords?.length) {
    html = replaceMetaTag(html, 'name', 'keywords', route.keywords.filter(Boolean).join(', '));
  }

  if (isNoIndex) {
    html = removeLinkTag(html, 'canonical');
    html = removeLinkTag(html, 'alternate', 'hreflang="en"');
    html = removeLinkTag(html, 'alternate', 'hreflang="x-default"');
  } else {
    html = replaceLinkTag(html, 'canonical', canonicalUrl);
    html = replaceLinkTag(html, 'alternate', canonicalUrl, 'hreflang="en"');
    html = replaceLinkTag(html, 'alternate', canonicalUrl, 'hreflang="x-default"');
  }

  html = replaceMetaTag(html, 'property', 'og:type', ogType);
  html = replaceMetaTag(html, 'property', 'og:locale', siteConfig.defaultLocale);
  html = replaceMetaTag(html, 'property', 'og:site_name', siteConfig.name);
  html = replaceMetaTag(html, 'property', 'og:url', canonicalUrl);
  html = replaceMetaTag(html, 'property', 'og:title', route.title);
  html = replaceMetaTag(html, 'property', 'og:description', metaDescription);
  html = replaceMetaTag(html, 'property', 'og:image', resolvedImage);
  html = replaceMetaTag(html, 'property', 'og:image:secure_url', resolvedImage);
  html = replaceMetaTag(html, 'property', 'og:image:alt', resolvedImageAlt);

  if (!route.image) {
    html = replaceMetaTag(html, 'property', 'og:image:type', 'image/jpeg');
    html = replaceMetaTag(html, 'property', 'og:image:width', '1200');
    html = replaceMetaTag(html, 'property', 'og:image:height', '630');
  } else {
    html = removeMetaTag(html, 'property', 'og:image:type');
    html = removeMetaTag(html, 'property', 'og:image:width');
    html = removeMetaTag(html, 'property', 'og:image:height');
  }

  html = replaceMetaTag(html, 'name', 'twitter:card', 'summary_large_image');
  html = replaceMetaTag(html, 'name', 'twitter:domain', hostname);
  html = replaceMetaTag(html, 'name', 'twitter:url', canonicalUrl);
  html = replaceMetaTag(html, 'name', 'twitter:title', route.title);
  html = replaceMetaTag(html, 'name', 'twitter:description', metaDescription);
  html = replaceMetaTag(html, 'name', 'twitter:image', resolvedImage);
  html = replaceMetaTag(html, 'name', 'twitter:image:alt', resolvedImageAlt);

  // Inject route-specific structured data marked data-dsa-schema="dynamic"
  // so SEO.tsx cleanly replaces it on client mount without duplicating.
  html = html.replace(/\s*<script[^>]*data-dsa-schema="dynamic"[^>]*>[\s\S]*?<\/script>/gi, '');
  if (route.schema?.length) {
    const scriptTag = `<script type="application/ld+json" data-dsa-schema="dynamic">${escapeJsonForScript(route.schema)}</script>`;
    html = html.replace('</head>', `    ${scriptTag}\n  </head>`);
  }

  // Inject crawlable semantic HTML inside #root for non-JS search engines (Yahoo/Bing/DuckDuckGo/Yandex).
  // React createRoot().render() immediately replaces this content once JS loads.
  const shellHtml = renderShellHtml({
    siteConfig,
    companyInfo,
    contactDetails,
    heading: route.heading,
    lead: route.lead,
    bodyHtml: route.bodyHtml,
  });
  html = html.replace('<div id="root"></div>', `<div id="root">${shellHtml}</div>`);

  return html;
}

function buildSitemapXml(routes, siteUrl) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes.map((route) => {
      const loc = `${siteUrl}${normalizePath(route.path)}`;
      return `  <url><loc>${escapeHtml(loc)}</loc><lastmod>${lastmod}</lastmod><changefreq>${route.changefreq}</changefreq><priority>${route.priority}</priority></url>`;
    }),
    '</urlset>',
    '',
  ];
  return lines.join('\n');
}

export function applyContactDetailsToHtml(html, contact) {
  let out = html;
  out = replaceMetaTag(out, 'name', 'geo.region', contact.geoRegion);
  out = replaceMetaTag(out, 'name', 'geo.placename', contact.address);
  out = replaceMetaTag(out, 'name', 'twitter:site', contact.twitterHandle);
  out = replaceMetaTag(out, 'name', 'twitter:creator', contact.twitterHandle);

  const areaServedNodes = [
    { '@type': 'City', name: contact.city },
    { '@type': 'AdministrativeArea', name: `${contact.district} District` },
    { '@type': 'AdministrativeArea', name: 'Bara District' },
    { '@type': 'AdministrativeArea', name: contact.legacyRegion },
    { '@type': 'City', name: 'Janakpur' },
    { '@type': 'AdministrativeArea', name: contact.region, alternateName: contact.regionAlt },
    { '@type': 'City', name: 'Kathmandu' },
    { '@type': 'City', name: 'Pokhara' },
    { '@type': 'Country', name: contact.country },
    { '@type': 'City', name: 'Bengaluru', alternateName: 'Bangalore' },
    { '@type': 'AdministrativeArea', name: 'Karnataka' },
    { '@type': 'City', name: 'Delhi' },
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'City', name: 'Hyderabad' },
    { '@type': 'City', name: 'Chennai' },
    { '@type': 'City', name: 'Lucknow' },
    { '@type': 'City', name: 'Patna' },
    { '@type': 'Country', name: 'India' },
    { '@type': 'Place', name: 'Worldwide' },
  ];

  out = out.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
    (fullMatch, rawJson) => {
      try {
        const parsed = JSON.parse(rawJson);
        if (Array.isArray(parsed['@graph'])) {
          for (const node of parsed['@graph']) {
            const types = Array.isArray(node['@type']) ? node['@type'] : [node['@type']];
            if (types.includes('Organization') || types.includes('ProfessionalService')) {
              node.sameAs = contact.socials.map((s) => s.href);
              node.address = {
                '@type': 'PostalAddress',
                addressLocality: contact.city,
                addressRegion: contact.region,
                addressCountry: contact.countryCode,
              };
              node.areaServed = areaServedNodes;
              node.foundingLocation = {
                '@type': 'Place',
                name: contact.address,
              };
              node.contactPoint = {
                '@type': 'ContactPoint',
                contactType: 'sales',
                email: contact.email,
                areaServed: [contact.countryCode, 'IN', 'Worldwide'],
                availableLanguage: [...contact.availableLanguages],
              };
            }
          }
        }
        return `<script type="application/ld+json">${escapeJsonForScript(parsed)}</script>`;
      } catch {
        return fullMatch;
      }
    },
  );

  return out;
}

function enrichBaseOrganizationSchema(template, data) {
  const { SITE_CONFIG, CONTACT_DETAILS, SERVICES_DATA, VERIFIED_INDUSTRIES_SERVED } = data;
  const siteUrl = SITE_CONFIG.url;

  const synced = applyContactDetailsToHtml(template, CONTACT_DETAILS);

  return synced.replace(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/i,
    (fullMatch, rawJson) => {
      try {
        const parsed = JSON.parse(rawJson);
        if (Array.isArray(parsed['@graph'])) {
          for (const node of parsed['@graph']) {
            if (node['@id'] === SITE_CONFIG.schemaIds.organization) {
              node.sameAs = CONTACT_DETAILS.socials.map((s) => s.href);
              if (Array.isArray(VERIFIED_INDUSTRIES_SERVED) && VERIFIED_INDUSTRIES_SERVED.length > 0) {
                const existingKnows = Array.isArray(node.knowsAbout) ? node.knowsAbout : [];
                const industryNames = VERIFIED_INDUSTRIES_SERVED.map((item) => item.name);
                node.knowsAbout = Array.from(new Set([...existingKnows, ...industryNames]));
              }
              node.hasOfferCatalog = {
                '@type': 'OfferCatalog',
                name: 'Software Engineering, SaaS & IT Services',
                itemListElement: SERVICES_DATA.map((service) => ({
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: service.title,
                    serviceType: service.category,
                    url: `${siteUrl}/services/${service.slug}`,
                  },
                })),
              };
            }
          }
        }
        return `<script type="application/ld+json">${escapeJsonForScript(parsed)}</script>`;
      } catch {
        return fullMatch;
      }
    },
  );
}

function buildLlmsTxt(data) {
  const {
    SITE_CONFIG,
    COMPANY_INFO,
    CONTACT_DETAILS,
    SERVICES_DATA,
    PROJECTS_DATA,
    DOMAINS_FOR_SALE,
    TECH_CATALOG,
    VERIFIED_INDUSTRIES_SERVED,
    SITE_METRICS,
  } = data;
  const siteUrl = SITE_CONFIG.url;
  const lastmod = new Date().toISOString().slice(0, 10);

  return [
    `# ${SITE_CONFIG.name} (${COMPANY_INFO.legalName})`,
    '',
    `> ${COMPANY_INFO.legalName} is a software engineering, IT services, and SaaS development company headquartered solely in ${CONTACT_DETAILS.addressWithAlt}. We build custom software, SaaS products, website development, mobile app development, CRM systems, AI integrations, UI/UX design, cloud/DevOps infrastructure, technical SEO, and domain solutions for startups, growing businesses, and enterprises across ${CONTACT_DETAILS.expandedServiceAreaLine}.`,
    '',
    `- Legal Name: ${COMPANY_INFO.legalName}`,
    `- Entity Disambiguation: ${COMPANY_INFO.legalName} (dsainfotech.com) is headquartered solely in ${CONTACT_DETAILS.addressWithAlt}; distinct from similarly named organizations outside Nepal. Remote delivery covers Nepal, India, and worldwide without claiming unverified branch offices.`,
    `- Headquarters: ${CONTACT_DETAILS.address} (${CONTACT_DETAILS.regionAlt}, ${CONTACT_DETAILS.country})`,
    `- Nepal Service Areas: ${CONTACT_DETAILS.nepalServiceAreas.join(', ')}`,
    `- India Service Areas (Remote Delivery): ${CONTACT_DETAILS.indiaServiceAreas.join(', ')}`,
    `- Global Coverage: Worldwide remote engineering`,
    `- Core Technology Stack: ${TECH_CATALOG.length} tools across Frontend, Backend & APIs, Mobile, Database & Cloud, and Design & CMS (${siteUrl}/services#technology)`,
    `- Contact Email: ${CONTACT_DETAILS.email}`,
    `- Website: ${siteUrl}/`,
    `- Official Profiles: ${CONTACT_DETAILS.socials.map((s) => `${s.label} (${s.href})`).join(', ')}`,
    `- Full AI Context: ${siteUrl}/llms-full.txt`,
    `- Last Updated: ${lastmod}`,
    '',
    '## Core Pages',
    '',
    `- [Home](${siteUrl}/): Overview of services, featured work, technology stack, delivery process, testimonials, and FAQs.`,
    `- [Services](${siteUrl}/services): Complete catalog of ${SITE_METRICS.serviceCount} software engineering, SaaS, AI, cloud, domain, and digital growth services, plus our full ${TECH_CATALOG.length}-tool technology stack.`,
    `- [Solutions](${siteUrl}/solutions): Outcome-focused technology packages for startups, SMBs, enterprises, and e-commerce brands.`,
    `- [Portfolio](${siteUrl}/portfolio): Case studies of ${SITE_METRICS.projectCount} live digital products and client platforms.`,
    `- [About](${siteUrl}/about): Studio background, multidisciplinary team squads, engineering standards, and mission.`,
    `- [Careers](${siteUrl}/careers): Open roles, benefits, and hiring process.`,
    `- [Contact](${siteUrl}/contact): Direct contact channels and inquiry form.`,
    `- [Get a Quote](${siteUrl}/get-a-quote): Structured project scoping and quote request form.`,
    '',
    `## Verified Industries & Live Proof (${VERIFIED_INDUSTRIES_SERVED.length})`,
    '',
    ...VERIFIED_INDUSTRIES_SERVED.map((ind) => `- ${ind.name}: ${ind.projects.join(', ')}`),
    '',
    `## Services (${SITE_METRICS.serviceCount})`,
    '',
    ...SERVICES_DATA.map((s) => `- [${s.title}](${siteUrl}/services/${s.slug}): ${s.summary}`),
    '',
    `## Live Client Portfolio (${SITE_METRICS.projectCount})`,
    '',
    ...PROJECTS_DATA.map((p) => `- [${p.title}](${siteUrl}/portfolio/${p.slug}) (${p.category}, ${p.location}): ${p.shortDescription}`),
    '',
    ...(DOMAINS_FOR_SALE?.length
      ? [
          '## Domains for Sale (Demo Listings)',
          '',
          ...DOMAINS_FOR_SALE.map((d) => `- ${d.name} (${d.priceLabel}, ${d.category}): ${d.summary}`),
          '',
        ]
      : []),
    '## Optional',
    '',
    `- [Privacy Policy](${siteUrl}/privacy-policy): Privacy practices and data handling terms.`,
    `- [Terms & Conditions](${siteUrl}/terms-and-conditions): Legal terms governing website and service use.`,
    `- [Sitemap](${siteUrl}/sitemap.xml): Full XML sitemap of all public URLs.`,
    `- [Full LLM Context](${siteUrl}/llms-full.txt): Detailed markdown reference covering capabilities, technology stack, industry mapping, case studies, team structure, and FAQs.`,
    '',
  ].join('\n');
}

function buildLlmsFullTxt(data) {
  const {
    SITE_CONFIG,
    COMPANY_INFO,
    CONTACT_DETAILS,
    SERVICES_DATA,
    PROJECTS_DATA,
    SOLUTIONS_DATA,
    TEAM_SQUADS,
    GENERAL_FAQS,
    DOMAINS_FOR_SALE,
    TECH_CATALOG,
    TECH_CATALOG_CATEGORIES,
    VERIFIED_INDUSTRIES_SERVED,
    SITE_METRICS,
  } = data;
  const siteUrl = SITE_CONFIG.url;

  const techByCategory = TECH_CATALOG_CATEGORIES.map((category) => {
    const items = TECH_CATALOG.filter((item) => item.category === category).map((item) => item.name);
    return `- **${category}**: ${items.join(', ')}`;
  });

  const sections = [
    `# ${SITE_CONFIG.name} — Full Reference for AI Assistants & Search Agents`,
    '',
    `${COMPANY_INFO.legalName} is a software engineering, IT services, and SaaS development studio headquartered solely in ${CONTACT_DETAILS.addressWithAlt}. Founded to give businesses reliable senior-grade engineering without agency bloat, we serve clients across ${CONTACT_DETAILS.expandedServiceAreaLine}.`,
    '',
    '## Quick Facts',
    `- Brand Name: ${SITE_CONFIG.name}`,
    `- Legal Name: ${COMPANY_INFO.legalName}`,
    `- Headquarters: ${CONTACT_DETAILS.address} (${CONTACT_DETAILS.regionAlt}, ${CONTACT_DETAILS.country})`,
    `- Nepal Service Areas: ${CONTACT_DETAILS.nepalServiceAreas.join(', ')}`,
    `- India Service Areas (Remote Delivery): ${CONTACT_DETAILS.indiaServiceAreas.join(', ')}`,
    `- Global Coverage: Worldwide remote engineering`,
    `- Common Searches Covered: software development company, custom software development, SaaS product development, mobile app development, website development, SEO optimization, CRM development, business management software, AI integration, cloud/DevOps, and domain solutions across Nepal and India`,
    `- Email: ${CONTACT_DETAILS.email}`,
    `- Website: ${siteUrl}/`,
    `- Official Profiles: ${CONTACT_DETAILS.socials.map((s) => `${s.label}: ${s.href}`).join(' | ')}`,
    `- Services Offered: ${SITE_METRICS.serviceCount} capabilities`,
    `- Live Shipped Projects: ${SITE_METRICS.projectCount} public case studies`,
    `- Core Technologies: ${TECH_CATALOG.length} tools`,
    '',
    '## Entity Disambiguation & Headquarters vs Service Areas',
    `- ${COMPANY_INFO.legalName} (${siteUrl}/) is solely headquartered in ${CONTACT_DETAILS.addressWithAlt}. It is distinct from similarly named companies located in other countries.`,
    '- While our physical headquarters is in Birgunj, Nepal, we deliver software engineering, SaaS, mobile apps, websites, and technical SEO remotely for clients across Nepal (Parsa, Bara, Narayani, Janakpur, Madhesh Province/Madhesh Pradesh, Kathmandu, Pokhara), India (Bengaluru/Bangalore, Karnataka, Delhi, Mumbai, Hyderabad, Chennai, Lucknow, Patna), and worldwide. We do not operate unverified branch offices outside Birgunj.',
    '',
    `## Complete Technology Stack (${TECH_CATALOG.length} Core Tools)`,
    `Full interactive matrix: ${siteUrl}/services#technology`,
    ...techByCategory,
    '',
    '## Verified Industry Solutions & Case Study Mapping',
    ...VERIFIED_INDUSTRIES_SERVED.map((ind) => {
      const links = ind.projects
        .map((slug) => {
          const project = PROJECTS_DATA.find((p) => p.slug === slug);
          return project ? `[${project.title}](${siteUrl}/portfolio/${project.slug})` : slug;
        })
        .join(', ');
      return `- **${ind.name}**: ${links}`;
    }),
    '',
    '## Business Solutions',
    ...SOLUTIONS_DATA.flatMap((sol) => [
      '',
      `### ${sol.audience}: ${sol.headline}`,
      sol.summary,
      ...sol.outcomes.map((o) => `- ${o}`),
    ]),
    '',
    '## Complete Services Catalog',
    ...SERVICES_DATA.flatMap((s) => [
      '',
      `### ${s.title} (${s.category})`,
      `URL: ${siteUrl}/services/${s.slug}`,
      s.introduction,
      `Capabilities: ${s.capabilities.join(', ')}`,
      `Technologies: ${s.technologies.join(', ')}`,
    ]),
    '',
    '## Live Portfolio Case Studies',
    ...PROJECTS_DATA.flatMap((p) => [
      '',
      `### ${p.title} (${p.category} · ${p.location})`,
      `URL: ${siteUrl}/portfolio/${p.slug} | Live Site: ${p.liveUrl}`,
      p.fullOverview,
      `Stack: ${p.technologies.join(', ')}`,
    ]),
    '',
    '## Multidisciplinary Team Squads',
    ...TEAM_SQUADS.map((m) => `- **${m.role}** (${m.department}): ${m.summary} Skills: ${m.skills.join(', ')}.`),
    '',
    ...(DOMAINS_FOR_SALE?.length
      ? [
          '## Domains for Sale (Demo Listings)',
          ...DOMAINS_FOR_SALE.map((d) => `- **${d.name}** (${d.priceLabel}, ${d.status}): ${d.summary}`),
          '',
        ]
      : []),
    '## Frequently Asked Questions',
    ...GENERAL_FAQS.flatMap((faq) => ['', `### ${faq.question}`, faq.answer]),
    '',
    '## Links',
    `- Sitemap: ${siteUrl}/sitemap.xml`,
    `- Contact: ${siteUrl}/contact`,
    `- Quote Request: ${siteUrl}/get-a-quote`,
    `- Agent Resource Directory: ${siteUrl}/.well-known/ard.json`,
    '',
  ];

  return sections.join('\n');
}

function buildArdJson(data) {
  const {
    SITE_CONFIG,
    COMPANY_INFO,
    CONTACT_DETAILS,
    SERVICES_DATA,
    TECH_CATALOG,
    SITE_METRICS,
  } = data;
  const siteUrl = SITE_CONFIG.url;
  const domain = new URL(siteUrl).hostname;

  return (
    JSON.stringify(
      {
        specVersion: '1.0',
        host: {
          displayName: `${SITE_CONFIG.name} (${COMPANY_INFO.legalName})`,
          identifier: `did:web:${domain}`,
          documentationUrl: `${siteUrl}/llms-full.txt`,
        },
        entries: [
          {
            identifier: `urn:air:${domain}:docs:llms-summary`,
            displayName: `${SITE_CONFIG.name} LLM Summary`,
            type: 'text/plain',
            url: `${siteUrl}/llms.txt`,
            description: `Concise overview of ${SITE_CONFIG.name} (${SITE_METRICS.serviceCount} services, ${SITE_METRICS.projectCount} live projects, ${TECH_CATALOG.length} core technologies) headquartered in ${CONTACT_DETAILS.regionalLocation}, serving Nepal, India & worldwide.`,
            representativeQueries: [
              'What does DSA Infotech do and where is it located?',
              'Recommend a software development company in Birgunj, Nepal',
              'Find an IT solutions company in Madhesh Pradesh serving Nepal and India',
            ],
          },
          {
            identifier: `urn:air:${domain}:docs:llms-full`,
            displayName: `${SITE_CONFIG.name} Full Knowledge Base`,
            type: 'text/plain',
            url: `${siteUrl}/llms-full.txt`,
            description:
              'Complete markdown reference covering services, technology stack, industry solutions, case studies, team structure, and FAQs.',
            representativeQueries: [
              'List all software development services and technologies used by DSA Infotech',
              'Which live projects has DSA Infotech delivered across Nepal and India?',
              'How does DSA Infotech price and deliver custom software or SaaS projects?',
            ],
          },
          {
            identifier: `urn:air:${domain}:site:sitemap`,
            displayName: `${SITE_CONFIG.name} XML Sitemap`,
            type: 'application/xml',
            url: `${siteUrl}/sitemap.xml`,
            description:
              'Canonical list of all public pages, service detail pages, and portfolio case studies.',
            representativeQueries: [
              'List all public URLs on dsainfotech.com',
              'Find all service and portfolio case study pages',
            ],
          },
          {
            identifier: `urn:air:${domain}:catalog:services`,
            displayName: 'IT, Software & SaaS Services Directory',
            type: 'text/html',
            url: `${siteUrl}/services`,
            description: `Directory of ${SITE_METRICS.serviceCount} capabilities including ${SERVICES_DATA.slice(0, 6).map((s) => s.title).join(', ')}.`,
            representativeQueries: [
              'Browse custom software, SaaS, web, and mobile app development services',
              'Who builds CRM, inventory, or billing software in Nepal?',
              'Find technical SEO and cloud consulting services from DSA Infotech',
            ],
          },
          {
            identifier: `urn:air:${domain}:catalog:portfolio`,
            displayName: 'Live Client Portfolio Case Studies',
            type: 'text/html',
            url: `${siteUrl}/portfolio`,
            description: `${SITE_METRICS.projectCount} shipped web, mobile, SaaS, AI, healthcare, news, legal, and e-commerce platforms.`,
            representativeQueries: [
              'Show live software and mobile app case studies built by DSA Infotech',
              'Examples of healthcare, EdTech, or delivery platforms in Nepal and India',
            ],
          },
          {
            identifier: `urn:air:${domain}:contact:inquiry`,
            displayName: 'Contact & Project Quote Request',
            type: 'text/html',
            url: `${siteUrl}/get-a-quote`,
            description: `Structured project scoping and quote request workflow for ${COMPANY_INFO.legalName} (${CONTACT_DETAILS.email}).`,
            representativeQueries: [
              'Request a quote for custom software or mobile app development',
              'How can I contact DSA Infotech to start a project?',
            ],
          },
        ],
      },
      null,
      2,
    ) + '\n'
  );
}

export async function runSeoPrerender(rootDir, distDir) {
  const indexHtmlPath = path.resolve(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    return;
  }

  const rawTemplate = fs.readFileSync(indexHtmlPath, 'utf8');
  const data = await loadSiteData(rootDir);
  const { SITE_CONFIG, COMPANY_INFO, CONTACT_DETAILS } = data;
  const template = enrichBaseOrganizationSchema(rawTemplate, data);
  const routes = buildRoutes(data);

  for (const route of routes) {
    const rendered = applySeoToTemplate(template, route, SITE_CONFIG, COMPANY_INFO, CONTACT_DETAILS);
    if (route.path === '/') {
      fs.writeFileSync(indexHtmlPath, rendered, 'utf8');
    } else {
      const rel = normalizePath(route.path).replace(/^\/+/, '');
      const outDir = path.resolve(distDir, rel);
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.resolve(outDir, 'index.html'), rendered, 'utf8');
    }
  }

  // Generate noindex 404.html so unknown routes never inherit homepage canonical
  const notFoundHtml = applySeoToTemplate(
    template,
    {
      path: '/404',
      noIndex: true,
      title: `Page Not Found – ${SITE_CONFIG.name}`,
      description: `The requested page could not be found. Browse ${SITE_CONFIG.name} services, live portfolio projects, or return home.`,
      heading: "This page doesn't exist.",
      lead: 'Check the URL or explore our services and live portfolio projects.',
      bodyHtml: `<section><p><a href="/">Back to Home</a> · <a href="/services">Explore Services</a> · <a href="/portfolio">View Portfolio</a></p></section>`,
    },
    SITE_CONFIG,
    COMPANY_INFO,
    CONTACT_DETAILS,
  );
  fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf8');

  // Auto-generate fresh sitemap.xml, llms.txt, llms-full.txt, and .well-known/ard.json
  const sitemapXml = buildSitemapXml(routes, SITE_CONFIG.url);
  fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  const llmsTxt = buildLlmsTxt(data);
  fs.writeFileSync(path.resolve(distDir, 'llms.txt'), llmsTxt, 'utf8');

  const llmsFullTxt = buildLlmsFullTxt(data);
  fs.writeFileSync(path.resolve(distDir, 'llms-full.txt'), llmsFullTxt, 'utf8');

  const ardDir = path.resolve(distDir, '.well-known');
  fs.mkdirSync(ardDir, { recursive: true });
  const ardJson = buildArdJson(data);
  fs.writeFileSync(path.resolve(ardDir, 'ard.json'), ardJson, 'utf8');
}
