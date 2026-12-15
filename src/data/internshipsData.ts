/**
 * Internships SHM Technologies has posted on the AICTE National Internship Portal.
 * Students apply on AICTE, so every listing links out to its AICTE page.
 *
 * To add one: copy its link from internship.aicte-india.org and fill in the details shown there.
 * Listings past their deadline are shown as "Closed" automatically.
 */

export interface Internship {
  /** Stable id, e.g. the AICTE internship id from the link */
  id: string;
  title: string;
  /** Short track label, e.g. "Cybersecurity", "Data Analytics" */
  domain: string;
  mode: 'Onsite' | 'Remote' | 'Hybrid';
  /** e.g. "Visakhapatnam, Andhra Pradesh" */
  location: string;
  /** e.g. "3 Months" */
  duration: string;
  /** As shown on AICTE, e.g. "₹5,000 / month" or "Unpaid" */
  stipend: string;
  openings?: number;
  /** Last date to apply, YYYY-MM-DD */
  deadline?: string;
  skills: string[];
  /** One or two sentences on what the intern will do */
  summary: string;
  /** The internship's page on internship.aicte-india.org */
  aicteUrl: string;
}

/** AICTE National Internship Portal: where students browse and apply. */
export const AICTE_PORTAL_URL = 'https://internship.aicte-india.org/internships';

export const INTERNSHIPS: Internship[] = [];
