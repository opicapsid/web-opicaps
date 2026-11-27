export function toggleFaqItem(openIds: string[], id: string): string[] {
  if (openIds.includes(id)) {
    return openIds.filter((item) => item !== id);
  }
  return [...openIds, id];
}

export function isFaqItemOpen(openIds: string[], id: string): boolean {
  return openIds.includes(id);
}

export function buildWhatsAppLink(phoneDigits: string): string {
  const sanitized = phoneDigits.replace(/[^0-9]/g, '');
  return `https://wa.me/${sanitized}`;
}

export function scrollToAnchor(anchorId: string): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  const target = document.getElementById(anchorId);
  if (!target) {
    return false;
  }
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}

export interface MetaPixelWindow {
  fbq?: (command: string, eventName: string) => void;
}

export function trackMetaPixelEvent(
  eventName: string,
  win: MetaPixelWindow | undefined = typeof window !== 'undefined'
    ? (window as unknown as MetaPixelWindow)
    : undefined,
): boolean {
  if (!win || typeof win.fbq !== 'function') {
    return false;
  }
  win.fbq('track', eventName);
  return true;
}

export function getVisibleCountForWidth(width: number): number {
  if (width >= 1024) {
    return 3;
  }
  if (width >= 640) {
    return 2;
  }
  return 1;
}

export function getCarouselMaxIndex(totalItems: number, visibleCount: number): number {
  return Math.max(0, totalItems - Math.max(1, visibleCount));
}

export function clampCarouselIndex(
  currentIndex: number,
  totalItems: number,
  visibleCount: number,
): number {
  const maxIndex = getCarouselMaxIndex(totalItems, visibleCount);
  return Math.min(Math.max(0, currentIndex), maxIndex);
}

export function nextCarouselIndex(
  currentIndex: number,
  totalItems: number,
  visibleCount: number,
): number {
  const maxIndex = getCarouselMaxIndex(totalItems, visibleCount);
  if (maxIndex === 0) {
    return 0;
  }
  return currentIndex >= maxIndex ? 0 : currentIndex + 1;
}

export function prevCarouselIndex(
  currentIndex: number,
  totalItems: number,
  visibleCount: number,
): number {
  const maxIndex = getCarouselMaxIndex(totalItems, visibleCount);
  if (maxIndex === 0) {
    return 0;
  }
  return currentIndex <= 0 ? maxIndex : currentIndex - 1;
}

export const IDR_COUNTRY_CODES = new Set(['ID', 'MY', 'SG']);
export const PRICE_IDR = 'IDR 150.000,- / cap';
export const PRICE_USD = 'USD 14,- / cap';

export type RegionalCurrency = 'IDR' | 'USD';

export interface RegionalPriceInfo {
  currency: RegionalCurrency;
  label: string;
  countryCode: string | null;
}

const IDR_TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'Asia/Jakarta': 'ID',
  'Asia/Pontianak': 'ID',
  'Asia/Makassar': 'ID',
  'Asia/Jayapura': 'ID',
  'Asia/Ujung_Pandang': 'ID',
  'Asia/Kuala_Lumpur': 'MY',
  'Asia/Kuching': 'MY',
  'Asia/Singapore': 'SG',
  Singapore: 'SG',
};

export function normalizeCountryCode(code: string | null | undefined): string | null {
  if (!code) {
    return null;
  }
  const normalized = code.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized) || normalized === 'XX' || normalized === 'T1') {
    return null;
  }
  return normalized;
}

export function isIdrRegionCountry(countryCode: string | null | undefined): boolean {
  const normalized = normalizeCountryCode(countryCode);
  return normalized !== null && IDR_COUNTRY_CODES.has(normalized);
}

export function getPriceForCountry(countryCode: string | null | undefined): RegionalPriceInfo {
  const normalized = normalizeCountryCode(countryCode);
  if (isIdrRegionCountry(normalized)) {
    return {
      currency: 'IDR',
      label: PRICE_IDR,
      countryCode: normalized,
    };
  }
  return {
    currency: 'USD',
    label: PRICE_USD,
    countryCode: normalized,
  };
}

export function parseCloudflareTraceCountry(traceText: string): string | null {
  if (!traceText) {
    return null;
  }
  const match = traceText.match(/^loc=([A-Za-z]{2})\r?$/m);
  return match ? normalizeCountryCode(match[1]) : null;
}

export function getCountryOverrideFromSearch(search: string): string | null {
  if (!search) {
    return null;
  }
  const params = new URLSearchParams(search);
  return normalizeCountryCode(params.get('country'));
}

export function inferCountryFromTimezoneAndLocale(
  timeZone?: string,
  languages?: readonly string[],
): string | null {
  if (timeZone && timeZone in IDR_TIMEZONE_TO_COUNTRY) {
    return IDR_TIMEZONE_TO_COUNTRY[timeZone];
  }

  if (languages && languages.length > 0) {
    for (const tag of languages) {
      const regionMatch = tag.match(/[-_](ID|MY|SG)(?:$|[-_])/i);
      if (regionMatch) {
        return regionMatch[1].toUpperCase();
      }
      if (/^id(?:$|[-_])/i.test(tag)) {
        return 'ID';
      }
      if (/^ms(?:$|[-_])/i.test(tag)) {
        return 'MY';
      }
    }
  }

  return null;
}

