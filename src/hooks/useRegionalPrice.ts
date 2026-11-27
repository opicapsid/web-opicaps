import { useEffect, useState } from 'react';
import {
  type RegionalPriceInfo,
  getCountryOverrideFromSearch,
  getPriceForCountry,
  inferCountryFromTimezoneAndLocale,
  normalizeCountryCode,
  parseCloudflareTraceCountry,
} from '../utils/landingLogic';

let cachedIpCountry: string | null | undefined;
let inFlightIpLookup: Promise<string | null> | null = null;

function getFallbackCountryFromBrowser(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  let timeZone: string | undefined;
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    timeZone = undefined;
  }

  const languages =
    typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : [];

  return inferCountryFromTimezoneAndLocale(timeZone, languages);
}

function getInitialCountry(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const override = getCountryOverrideFromSearch(window.location.search);
  if (override) {
    return override;
  }

  if (cachedIpCountry !== undefined) {
    return cachedIpCountry ?? getFallbackCountryFromBrowser();
  }

  return getFallbackCountryFromBrowser();
}

async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal, cache: 'no-store' });
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function detectCountryFromNetwork(): Promise<string | null> {
  if (cachedIpCountry !== undefined) {
    return cachedIpCountry;
  }
  if (inFlightIpLookup) {
    return inFlightIpLookup;
  }

  inFlightIpLookup = (async () => {
    try {
      const cfResponse = await fetchWithTimeout('/cdn-cgi/trace', 1800);
      if (cfResponse.ok) {
        const traceText = await cfResponse.text();
        const cfCountry = parseCloudflareTraceCountry(traceText);
        if (cfCountry) {
          cachedIpCountry = cfCountry;
          return cfCountry;
        }
      }
    } catch {
      // Non-Cloudflare host or offline; proceed to fallback geo endpoint.
    }

    try {
      const geoResponse = await fetchWithTimeout('https://api.country.is/', 2500);
      if (geoResponse.ok) {
        const data = (await geoResponse.json()) as { country?: unknown };
        const geoCountry =
          typeof data?.country === 'string' ? normalizeCountryCode(data.country) : null;
        if (geoCountry) {
          cachedIpCountry = geoCountry;
          return geoCountry;
        }
      }
    } catch {
      // Network geo unavailable; keep browser timezone/locale fallback.
    }

    cachedIpCountry = null;
    return null;
  })().finally(() => {
    inFlightIpLookup = null;
  });

  return inFlightIpLookup;
}

export function useRegionalPrice(): RegionalPriceInfo {
  const [countryCode, setCountryCode] = useState<string | null>(getInitialCountry);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const override = getCountryOverrideFromSearch(window.location.search);
    if (override) {
      setCountryCode(override);
      return;
    }

    let cancelled = false;
    void detectCountryFromNetwork().then((detectedCountry) => {
      if (!cancelled && detectedCountry) {
        setCountryCode(detectedCountry);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return getPriceForCountry(countryCode);
}
