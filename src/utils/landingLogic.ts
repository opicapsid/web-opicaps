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
