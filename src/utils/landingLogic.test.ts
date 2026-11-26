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
  buildWhatsAppLink,
  clampCarouselIndex,
  getCarouselMaxIndex,
  getVisibleCountForWidth,
  isFaqItemOpen,
  nextCarouselIndex,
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
