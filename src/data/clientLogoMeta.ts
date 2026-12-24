import type { CSSProperties } from 'react';

/**
 * Client logo geometry, measured from the files in public/assets/clients after their blank margins were
 * trimmed: [width / height, opaque background]. Regenerate when a logo file is added or replaced.
 */
const LOGO_META: Record<string, [aspect: number, opaque: boolean]> = {
  '/assets/clients/adani-wilmar.webp': [1.728, false],
  '/assets/clients/ahuja.webp': [2.757, false],
  '/assets/clients/andhra-paper-limited.webp': [4.628, false],
  '/assets/clients/animos-kitchen.webp': [0.983, false],
  '/assets/clients/anrshoppingmall.webp': [1.667, true],
  '/assets/clients/aurora.webp': [1.557, false],
  '/assets/clients/bajajfinserv.webp': [3.783, false],
  '/assets/clients/blackberry.webp': [5.714, false],
  '/assets/clients/camattendance.webp': [2.813, false],
  '/assets/clients/canara-bank.webp': [5.079, false],
  '/assets/clients/cisco.webp': [1.896, false],
  '/assets/clients/commscope.webp': [7.328, false],
  '/assets/clients/courtyard.webp': [6.4, false],
  '/assets/clients/cp-plus.webp': [6.316, false],
  '/assets/clients/dahua-technology.webp': [3.221, false],
  '/assets/clients/delhivery.webp': [5.963, false],
  '/assets/clients/dell.webp': [1, false],
  '/assets/clients/edelweiss.webp': [4.568, false],
  '/assets/clients/fairfield-by-marriott.webp': [3.317, false],
  '/assets/clients/federal-bank.webp': [3.317, false],
  '/assets/clients/flipkart.webp': [3.398, false],
  '/assets/clients/ford-mondeo.webp': [8.649, false],
  '/assets/clients/four-points-by-sheraton.webp': [1.432, false],
  '/assets/clients/gef.webp': [0.794, false],
  '/assets/clients/gmfc.webp': [2.008, false],
  '/assets/clients/greentech.webp': [2.788, false],
  '/assets/clients/hdfc-ergo-general-insurance-company.webp': [0.954, false],
  '/assets/clients/hdfc.webp': [5.783, false],
  '/assets/clients/hikvision.webp': [7.5, false],
  '/assets/clients/hiltonhotelslogo.webp': [1.313, false],
  '/assets/clients/hobel-bellows.webp': [2.044, false],
  '/assets/clients/honeywell.webp': [5.647, false],
  '/assets/clients/hp.webp': [1, false],
  '/assets/clients/hsbc.webp': [3.712, false],
  '/assets/clients/hyatt.webp': [4.12, false],
  '/assets/clients/iifl-finance.webp': [4.551, true],
  '/assets/clients/indusind-bank.webp': [9.231, false],
  '/assets/clients/kotak.webp': [3.346, false],
  '/assets/clients/lenskart.webp': [1.498, false],
  '/assets/clients/lifestyle.webp': [2.229, false],
  '/assets/clients/mahathi-software.webp': [4.206, false],
  '/assets/clients/mahindra-finance.webp': [12.355, false],
  '/assets/clients/max.webp': [3.929, false],
  '/assets/clients/muthoot-finance.webp': [2.592, false],
  '/assets/clients/novotel.webp': [2.546, false],
  '/assets/clients/pilkington.webp': [4.852, true],
  '/assets/clients/reliance-fresh.webp': [3.348, false],
  '/assets/clients/rslogo.webp': [1.055, false],
  '/assets/clients/rtechh.webp': [0.978, true],
  '/assets/clients/ruckus.webp': [2.89, false],
  '/assets/clients/sabsn.webp': [1, false],
  '/assets/clients/sail.webp': [0.954, false],
  '/assets/clients/samsung-galaxy.webp': [6.531, false],
  '/assets/clients/sbi.webp': [2.867, false],
  '/assets/clients/seagate.webp': [3.958, false],
  '/assets/clients/shriram-transport-finance.webp': [3.188, false],
  '/assets/clients/sony.webp': [5.68, false],
  '/assets/clients/south-indian-bank.webp': [2.726, false],
  '/assets/clients/southern-spice.webp': [2.788, false],
  '/assets/clients/spencers-retail.webp': [3.087, false],
  '/assets/clients/splash-festival.webp': [1.6, false],
  '/assets/clients/sri-sadguru-traders.webp': [0.962, false],
  '/assets/clients/srv-associates.webp': [1.148, false],
  '/assets/clients/ss-infotech-co.webp': [2.26, true],
  '/assets/clients/swiggy.webp': [3.354, false],
  '/assets/clients/taj-hotels.webp': [1.137, false],
  '/assets/clients/toshiba.webp': [6.575, false],
  '/assets/clients/uniview.webp': [1.814, false],
  '/assets/clients/varunmoters.webp': [3.938, false],
  '/assets/clients/vasanth-chemicals.webp': [5.211, false],
  '/assets/clients/vijaya-bank.webp': [1.95, true],
};

/** Bump when logo files are replaced: the server caches images for 7 days under the same name. */
const LOGO_VERSION = 3;

/** Logo URL with a cache-busting version, so visitors get the trimmed files. */
export function logoSrc(src: string): string {
  return `${src}?v=${LOGO_VERSION}`;
}

/**
 * Near-equal-area sizing: height = var(--logo-unit) × aspect^-0.45, so wide wordmarks come out shorter and
 * compact badges taller, and they read as about the same size (a true equal-area exponent, 0.5, shrinks
 * wordmarks a little too much).
 * The parent sets --logo-unit (per breakpoint); max-width keeps very wide logos inside their tile.
 */
export function logoStyle(src: string): CSSProperties {
  const aspect = LOGO_META[src]?.[0] ?? 2;
  const factor = Math.min(1.1, Math.max(0.3, Math.pow(aspect, -0.45)));
  return { height: `calc(var(--logo-unit) * ${factor.toFixed(3)})`, width: 'auto', maxWidth: '100%' };
}

/** Logos on a white (non-transparent) background: multiply them in light mode so the white box disappears. */
export function logoBlend(src: string): string {
  return LOGO_META[src]?.[1] ? 'mix-blend-multiply dark:mix-blend-normal' : '';
}
