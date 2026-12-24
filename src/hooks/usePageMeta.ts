import { useEffect } from 'react';

const SITE_URL = 'https://shmtechnologies.com';
const SITE_NAME = 'SHM Technologies';

export interface PageMeta {
  title: string;
  description: string;
}

/** Titles and descriptions for the fixed routes (product pages set their own). */
export const ROUTE_META: Record<string, PageMeta> = {
  '/': {
    title: 'SHM Technologies | Software Company in Visakhapatnam',
    description:
      'Software company in Visakhapatnam: HRMS, GST billing, school, hospital and restaurant software, AI CCTV attendance, websites, mobile apps, cybersecurity and CCTV installation.',
  },
  '/about': {
    title: 'About Us | SHM Technologies',
    description:
      'Meet SHM Technologies — a software engineering firm specialising in cybersecurity, custom AI and cloud applications, and the team behind it.',
  },
  '/services': {
    title: 'Services | SHM Technologies',
    description:
      'Software & web engineering, AI and automation, security and surveillance, cloud and networks, and turnkey delivery — 24 specialist services across 6 practice areas.',
  },
  '/products': {
    title: 'Business Software Products – HRMS, Billing, School & Hospital | SHM',
    description:
      'Digital products for real operations: AI CCTV video analytics and attendance, HRMS, school, hospital and restaurant management, billing and maintenance software, mobile apps, doc scanner, business, portfolio and 3D websites from SHM Technologies.',
  },
  '/clients': {
    title: 'Our Clients | SHM Technologies',
    description:
      'Trusted across hospitality, banking, finance, retail, industry and technology — explore the organisations SHM Technologies works with.',
  },
  '/gallery': {
    title: 'Gallery | SHM Technologies',
    description:
      'Moments from SHM Technologies campus drives, workshops, technology sessions and team celebrations.',
  },
  '/internships': {
    title: 'Internships | SHM Technologies',
    description:
      'Software, AI and cybersecurity internships at SHM Technologies, listed on the AICTE National Internship Portal. See current openings and apply via AICTE.',
  },
  '/contact': {
    title: 'Contact Us | SHM Technologies',
    description:
      'Talk to SHM Technologies about your software, AI, security or cloud project. Email, call, WhatsApp or visit our Visakhapatnam office.',
  },
};

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/** Applies title, description, social tags and canonical URL for the current page. */
export function applyPageMeta(meta: PageMeta, path: string) {
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  document.title = meta.title;
  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', url);
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

/** Sets page metadata whenever `meta`/`path` change (pass null to skip, e.g. while data loads). */
export function usePageMeta(meta: PageMeta | null, path: string) {
  useEffect(() => {
    if (meta) applyPageMeta(meta, path);
  }, [meta?.title, meta?.description, path]); // eslint-disable-line react-hooks/exhaustive-deps
}
