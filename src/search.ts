import { normalizeArabic } from './normalize.js';

/**
 * Match every normalized query term as a substring, in any order.
 */
export function matchesArabic(text: string, query: string): boolean {
  const normalizedQuery = normalizeArabic(query);
  if (normalizedQuery === '') {
    return true;
  }

  const normalizedText = normalizeArabic(text);
  return normalizedQuery.split(' ').every((term) => normalizedText.includes(term));
}
