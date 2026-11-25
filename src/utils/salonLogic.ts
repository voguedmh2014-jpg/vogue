export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export function nextIndex(current: number, length: number): number {
  return wrapIndex(current + 1, length);
}

export function prevIndex(current: number, length: number): number {
  return wrapIndex(current - 1, length);
}

export function formatStatValue(value: number, decimals: number): string {
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return String(Math.round(value));
}

export function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * Computes scroll-driven fill progress [0..1] for the About narrative block:
 * starts when block top enters 85% of viewport height and reaches 1 when
 * block bottom reaches 45% of viewport height.
 */
export function computeWordFillProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number,
): number {
  const startTop = viewportHeight * 0.85;
  const endTop = viewportHeight * 0.45 - rectHeight;
  const span = startTop - endTop;
  if (span <= 0) return 1;
  return clamp01((startTop - rectTop) / span);
}

/**
 * Computes individual word opacity [0.22..1] with a ~3-word soft leading edge.
 */
export function computeWordAlpha(
  wordIndex: number,
  totalWords: number,
  overallProgress: number,
): number {
  if (totalWords <= 0) return 1;
  const softEdge = 3 / totalWords;
  const threshold = wordIndex / totalWords;
  const local = clamp01((overallProgress * (1 + softEdge) - threshold) / softEdge);
  return 0.22 + 0.78 * local;
}

export interface SectionAnchor {
  id: string;
  top: number;
}

export function resolveActiveSection(
  anchors: readonly SectionAnchor[],
  scrollY: number,
  offset = 180,
): string {
  if (anchors.length === 0) return '';
  const probe = scrollY + offset;
  let active = '';
  for (const anchor of anchors) {
    if (probe >= anchor.top) {
      active = anchor.id;
    }
  }
  return active;
}

export function isRecordModeSearch(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('rec') === '1';
}
