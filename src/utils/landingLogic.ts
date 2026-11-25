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
