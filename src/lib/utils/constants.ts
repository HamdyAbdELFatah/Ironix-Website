/**
 * Single source of truth for brand URLs, contact email and store links.
 *
 * Every value is overridable per deployment through NEXT_PUBLIC_* env vars
 * (inlined at build time), so moving to a custom domain or publishing the
 * store listings is a config change, not a code change.
 */

export type StorePlatform = 'ios' | 'android';

function envOr(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

const SITE_URL = envOr(process.env.NEXT_PUBLIC_SITE_URL, 'https://ironix-website.vercel.app').replace(/\/+$/, '');
const SUPPORT_EMAIL = envOr(process.env.NEXT_PUBLIC_SUPPORT_EMAIL, 'hamdy.abdelfattah.mohamed@gmail.com');

// Pre-launch default: leave store URLs empty so GetTheApp renders the WaitlistForm
// instead of dead 404/loop links (STO-01). Set NEXT_PUBLIC_APP_STORE_URL and
// NEXT_PUBLIC_GOOGLE_PLAY_URL in Vercel env vars as soon as store listings go live.
function storeUrl(value: string | undefined, fallback: string): string {
  return value === undefined ? fallback : value.trim();
}

const STORE_URLS: Record<StorePlatform, string> = {
  ios: storeUrl(process.env.NEXT_PUBLIC_APP_STORE_URL, ''),
  android: storeUrl(process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL, ''),
};

export const APP_CONFIG = {
  name: 'Ironix',
  tagline: 'Train with purpose. Progress with proof.',
  description:
    'Offline-first workout tracker with a muscle recovery map, a digital gym pass and full Arabic support.',
  url: SITE_URL,
  support: { email: SUPPORT_EMAIL },
  hasAnyStoreListing(): boolean {
    return Object.values(STORE_URLS).some((url) => url.length > 0);
  },
  /** Store URL tagged with UTM parameters, or null when a platform is disabled. */
  storeUrl(platform: StorePlatform, section: string): string | null {
    const base = STORE_URLS[platform];
    if (!base) return null;
    const separator = base.includes('?') ? '&' : '?';
    return `${base}${separator}utm_source=landing&utm_medium=${platform}&utm_campaign=download&utm_content=${encodeURIComponent(section)}`;
  },
};
