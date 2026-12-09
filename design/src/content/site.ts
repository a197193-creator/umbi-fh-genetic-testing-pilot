import { en } from './en';
import { ms } from './ms';

export const locales = { en, ms };
export type Language = keyof typeof locales;
export type SiteCopy = typeof en;

export const contact = {
  email: 'umbipdl@gmail.com',
  phoneDisplay: '+60 3-9145 6321',
  phoneHref: 'tel:+60391456321',
  websiteUrl: 'https://www.ukm.my/umbi',
  addressLines: ['Jalan Yaacob Latiff,', 'Bandar Tun Razak,', '56000 Cheras,', 'Kuala Lumpur, Malaysia.'],
};

export const proposedFee = { currency: 'RM', amount: '1,990' };

export const references = {
  malaysia: 'https://doi.org/10.5551/jat.57026',
  inheritance: 'https://www.ncbi.nlm.nih.gov/sites/books/NBK174884/',
  family: 'https://pubmed.ncbi.nlm.nih.gov/30071997/',
  wes: 'https://medlineplus.gov/genetics/understanding/testing/sequencing/',
  variants: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4544753/',
};

export const mainNavigation = ['who', 'test', 'expect', 'enquire'] as const;
export const additionalNavigation = ['family', 'faq', 'glossary'] as const;
