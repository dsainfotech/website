import { CONTACT_DETAILS, PROJECTS_DATA, SERVICES_DATA, SITE_CONFIG } from '../data';

interface WebMcpTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface ModelContextLike {
  registerTool?: (tool: WebMcpTool) => Promise<void> | void;
}

declare global {
  interface Navigator {
    modelContext?: ModelContextLike;
  }
  interface Document {
    modelContext?: ModelContextLike;
  }
}

let registered = false;

/**
 * Registers strictly read-only, public discovery tools with browsers that
 * expose the experimental WebMCP modelContext API. Never exposes private data,
 * admin routes, or auto-submitting mutations.
 */
export function registerWebMcpTools(): void {
  if (registered || typeof window === 'undefined') return;
  const ctx = document.modelContext ?? navigator.modelContext;
  if (!ctx || typeof ctx.registerTool !== 'function') return;

  registered = true;

  const tools: WebMcpTool[] = [
    {
      name: 'list_services',
      description:
        'List DSA Infotech software engineering, SaaS, mobile, web, cloud, AI, and SEO services with direct URLs.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            description: 'Optional category filter (e.g., Development, Growth & SEO, Cloud & Security).',
          },
        },
        additionalProperties: false,
      },
      execute: (args = {}) => {
        const filter = typeof args.category === 'string' ? args.category.trim().toLowerCase() : '';
        const list = filter
          ? SERVICES_DATA.filter((s) => s.category.toLowerCase().includes(filter))
          : SERVICES_DATA;
        return list.map((s) => ({
          title: s.title,
          category: s.category,
          summary: s.summary,
          url: `${SITE_CONFIG.url}/services/${s.slug}`,
        }));
      },
    },
    {
      name: 'browse_portfolio',
      description:
        'Browse live shipped projects built by DSA Infotech across SaaS, AI, EdTech, delivery, healthcare, news, and legal sectors.',
      inputSchema: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            description: 'Optional portfolio category filter.',
          },
        },
        additionalProperties: false,
      },
      execute: (args = {}) => {
        const filter = typeof args.category === 'string' ? args.category.trim().toLowerCase() : '';
        const list = filter
          ? PROJECTS_DATA.filter((p) => p.category.toLowerCase().includes(filter))
          : PROJECTS_DATA;
        return list.map((p) => ({
          title: p.title,
          category: p.category,
          location: p.location,
          summary: p.shortDescription,
          caseStudyUrl: `${SITE_CONFIG.url}/portfolio/${p.slug}`,
          liveUrl: p.liveUrl,
        }));
      },
    },
    {
      name: 'get_company_contact',
      description:
        'Return official public contact details, headquarters address, Nepal & India service areas, and verified social profiles for DSA Infotech Pvt. Ltd.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      execute: () => ({
        legalName: SITE_CONFIG.legalName,
        email: CONTACT_DETAILS.email,
        headquarters: CONTACT_DETAILS.addressWithAlt,
        nepalServiceAreas: CONTACT_DETAILS.nepalServiceAreas,
        indiaServiceAreas: CONTACT_DETAILS.indiaServiceAreas,
        socials: CONTACT_DETAILS.socials,
        contactUrl: `${SITE_CONFIG.url}/contact`,
        quoteUrl: `${SITE_CONFIG.url}/get-a-quote`,
      }),
    },
  ];

  for (const tool of tools) {
    try {
      const result = ctx.registerTool(tool);
      if (result && typeof (result as Promise<void>).catch === 'function') {
        (result as Promise<void>).catch(() => {
          // Ignore duplicate or unsupported registration rejections silently
        });
      }
    } catch {
      // Feature-detected graceful no-op in unsupported environments
    }
  }
}
