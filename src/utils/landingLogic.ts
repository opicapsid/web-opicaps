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

