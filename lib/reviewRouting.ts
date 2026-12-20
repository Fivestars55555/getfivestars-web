export interface ReviewPlatform {
  key: 'google' | 'trustpilot' | 'doctoralia' | 'tripadvisor' | 'booking' | 'other';
  label: string;
  url: string;
  weight: number;
  active: boolean;
}

export type RoutingMode = 'single' | 'split' | 'choice' | 'smart_target';

export function pickReviewPlatform(
  platforms: ReviewPlatform[],
  mode: RoutingMode
): ReviewPlatform | null {
  const active = platforms.filter((p) => p.active && p.url);
  if (active.length === 0) return null;
  if (mode === 'single' || active.length === 1) return active[0];

  if (mode === 'split') {
    const totalWeight = active.reduce((sum, p) => sum + (p.weight || 0), 0);
    if (totalWeight <= 0) return active[0];

    let random = Math.random() * totalWeight;
    for (const p of active) {
      random -= p.weight || 0;
      if (random <= 0) return p;
    }
    return active[0];
  }

  return active[0];
}
