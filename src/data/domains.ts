export interface DomainForSale {
  id: string;
  name: string;
  category: string;
  priceLabel: string;
  summary: string;
  tags: string[];
  status: 'Available' | 'Make Offer';
}

// Replace these sample entries with your live domain inventory anytime.
export const DOMAINS_FOR_SALE: DomainForSale[] = [
  {
    id: 'dom-nepaltechhub',
    name: 'nepaltechhub.com',
    category: 'Technology & Media',
    priceLabel: 'USD $850',
    summary: 'Memorable brandable .com ideal for a tech portal, software collective, developer community, or digital directory.',
    tags: ['Short & memorable', 'Clean DNS', 'Ready to transfer'],
    status: 'Available',
  },
  {
    id: 'dom-quicksewa',
    name: 'quicksewa.com',
    category: 'On-Demand & Services',
    priceLabel: 'USD $1,200',
    summary: 'Clear, action-oriented domain suited for delivery, booking, home services, or local marketplace startups.',
    tags: ['High recall', 'Regional fit', 'Fast transfer'],
    status: 'Make Offer',
  },
  {
    id: 'dom-bizledger',
    name: 'bizledger.io',
    category: 'SaaS & FinTech',
    priceLabel: 'USD $650',
    summary: 'Crisp .io domain built for invoicing, bookkeeping, ERP, or B2B financial software products.',
    tags: ['SaaS-ready', 'Modern TLD', 'Escrow supported'],
    status: 'Available',
  },
  {
    id: 'dom-cloudkoshi',
    name: 'cloudkoshi.dev',
    category: 'Cloud & Developer Tools',
    priceLabel: 'Make an offer',
    summary: 'Clean developer-focused .dev name great for hosting, DevOps tooling, APIs, or cloud infrastructure brands.',
    tags: ['HTTPS-enforced TLD', 'Clean history', 'DNS setup included'],
    status: 'Make Offer',
  },
];
