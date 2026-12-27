import type { GalleryCategory, GalleryItem, WildlifeCategory, WildlifeSpecies } from '../data/wildlifeData';

/**
 * Deterministic terrain elevation function for the Udawalawe 3D diorama.
 * Water basin lies around (-18, -14) to (-4, 8) at y <= 0.05.
 * Savannah plains rise gently eastward and northward toward mountain ridges.
 */
export function groundHeightAt(x: number, z: number): number {
  const distToReservoir = Math.hypot((x + 14) * 0.85, (z + 6) * 0.72);
  let basinDip = 0;
  if (distToReservoir < 16) {
    const t = 1 - distToReservoir / 16;
    basinDip = -1.65 * (t * t * (3 - 2 * t));
  }

  const gentleRolling =
    Math.sin(x * 0.085) * Math.cos(z * 0.075) * 0.55 +
    Math.sin((x + z) * 0.045) * 0.35;

  const ridgeMask = Math.max(0, (z + 24) * -0.065) + Math.max(0, (x - 24) * 0.05);
  const mountainRidges =
    ridgeMask > 0
      ? Math.pow(ridgeMask, 1.35) * (2.6 + Math.sin(x * 0.16) * 0.9 + Math.cos(z * 0.14) * 0.6)
      : 0;

  return basinDip + gentleRolling + mountainRidges + 0.35;
}

export function filterWildlifeByCategory(
  species: WildlifeSpecies[],
  category: 'all' | WildlifeCategory
): WildlifeSpecies[] {
  if (category === 'all') {
    return species;
  }
  return species.filter((item) => item.category === category);
}

export function filterGalleryByCategory(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'ALL') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getNextLightboxIndex(
  currentIndex: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

export function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function collectLeafKeys(obj: unknown, prefix = ''): string[] {
  if (obj === null || obj === undefined) return [];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectLeafKeys(item, `${prefix}[${idx}]`));
  }
  if (typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(([key, val]) =>
      collectLeafKeys(val, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [prefix];
}
