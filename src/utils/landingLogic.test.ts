import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BENEFITS,
  CAP_EXAMPLES,
  CTA_ANCHOR_ID,
  FAQ_ITEMS,
  ORDER_STEPS,
  TESTIMONIALS,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
} from '../data/opicapsData';
import {
  PRICE_IDR,
  PRICE_USD,
  buildWhatsAppLink,
  clampCarouselIndex,
  getCarouselMaxIndex,
  getCountryOverrideFromSearch,
  getPriceForCountry,
  getVisibleCountForWidth,
  inferCountryFromTimezoneAndLocale,
  isFaqItemOpen,
  nextCarouselIndex,
  normalizeCountryCode,
  parseCloudflareTraceCountry,
  prevCarouselIndex,
  toggleFaqItem,
  trackMetaPixelEvent,
} from './landingLogic';

test('toggleFaqItem opens a closed item and closes an open item', () => {
  const afterOpen = toggleFaqItem([], 'single-cap');
  assert.deepEqual(afterOpen, ['single-cap']);
  assert.equal(isFaqItemOpen(afterOpen, 'single-cap'), true);

  const afterSecondOpen = toggleFaqItem(afterOpen, 'custom-design');
  assert.deepEqual(afterSecondOpen, ['single-cap', 'custom-design']);

  const afterClose = toggleFaqItem(afterSecondOpen, 'single-cap');
  assert.deepEqual(afterClose, ['custom-design']);
  assert.equal(isFaqItemOpen(afterClose, 'single-cap'), false);
});

test('buildWhatsAppLink matches required WhatsApp target URL', () => {
  assert.equal(buildWhatsAppLink(WHATSAPP_NUMBER), WHATSAPP_URL);
  assert.equal(WHATSAPP_URL, 'https://wa.me/6285645745345');
});

test('OPICAPS content arrays match required counts and anchor ID', () => {
  assert.equal(BENEFITS.length, 5);
  assert.equal(CAP_EXAMPLES.length, 14);
  assert.equal(ORDER_STEPS.length, 3);
  assert.equal(TESTIMONIALS.length, 7);
  assert.equal(FAQ_ITEMS.length, 6);
  assert.equal(CTA_ANCHOR_ID, 'order-cta');
});

test('trackMetaPixelEvent invokes fbq track when available and no-ops otherwise', () => {
  const calls: Array<[string, string]> = [];
  const sent = trackMetaPixelEvent('Contact', {
    fbq: (command, eventName) => calls.push([command, eventName]),
  });
  assert.equal(sent, true);
  assert.deepEqual(calls, [['track', 'Contact']]);

  assert.equal(trackMetaPixelEvent('Contact', undefined), false);
  assert.equal(trackMetaPixelEvent('Contact', {}), false);
});

test('carousel index helpers wrap and clamp cleanly across viewport sizes', () => {
  assert.equal(getVisibleCountForWidth(1440), 3);
  assert.equal(getVisibleCountForWidth(768), 2);
  assert.equal(getVisibleCountForWidth(390), 1);

  assert.equal(getCarouselMaxIndex(14, 3), 11);
  assert.equal(nextCarouselIndex(10, 14, 3), 11);
  assert.equal(nextCarouselIndex(11, 14, 3), 0);
  assert.equal(prevCarouselIndex(0, 14, 3), 11);
  assert.equal(prevCarouselIndex(5, 14, 3), 4);
  assert.equal(clampCarouselIndex(13, 14, 3), 11);
});

test('getPriceForCountry returns IDR for ID/MY/SG and USD for all other countries', () => {
  for (const code of ['ID', 'MY', 'SG', ' id ', 'my', 'sg']) {
    const info = getPriceForCountry(code);
    assert.equal(info.currency, 'IDR');
    assert.equal(info.label, PRICE_IDR);
    assert.equal(info.label, 'IDR 150.000,- / cap');
  }

  for (const code of ['US', 'JP', 'GB', 'AU', 'DE', null, undefined, '', 'XX']) {
    const info = getPriceForCountry(code);
    assert.equal(info.currency, 'USD');
    assert.equal(info.label, PRICE_USD);
    assert.equal(info.label, 'USD 14,- / cap');
  }
});

test('Cloudflare trace, query override, and timezone/locale helpers parse accurately', () => {
  assert.equal(normalizeCountryCode(' id '), 'ID');
  assert.equal(normalizeCountryCode('XX'), null);
  assert.equal(normalizeCountryCode('USA'), null);

  assert.equal(
    parseCloudflareTraceCountry('fl=123\nh=example.com\nloc=ID\ntls=TLSv1.3\n'),
    'ID',
  );
  assert.equal(parseCloudflareTraceCountry('loc=SG\n'), 'SG');
  assert.equal(parseCloudflareTraceCountry('loc=XX\n'), null);
  assert.equal(parseCloudflareTraceCountry('<html>404 Not Found</html>'), null);

  assert.equal(getCountryOverrideFromSearch('?country=my'), 'MY');
  assert.equal(getCountryOverrideFromSearch('?foo=bar&country=US'), 'US');
  assert.equal(getCountryOverrideFromSearch(''), null);

  assert.equal(inferCountryFromTimezoneAndLocale('Asia/Jakarta', ['en-US']), 'ID');
  assert.equal(inferCountryFromTimezoneAndLocale('Asia/Makassar', ['en-US']), 'ID');
  assert.equal(inferCountryFromTimezoneAndLocale('Asia/Kuala_Lumpur', ['en-US']), 'MY');
  assert.equal(inferCountryFromTimezoneAndLocale('Asia/Singapore', ['en-US']), 'SG');
  assert.equal(inferCountryFromTimezoneAndLocale('UTC', ['id-ID']), 'ID');
  assert.equal(inferCountryFromTimezoneAndLocale('UTC', ['en-SG']), 'SG');
  assert.equal(inferCountryFromTimezoneAndLocale('UTC', ['ms-MY']), 'MY');
  assert.equal(inferCountryFromTimezoneAndLocale('America/Los_Angeles', ['en-US']), null);
});

