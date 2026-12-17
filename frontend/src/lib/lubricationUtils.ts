import {
  LUBRICATION_CATALOG,
  LubricationItem,
  slugify,
  getLubricationSlug,
  getLubricationBySlug,
} from '../data/lubricationCatalog';

import lubricationImg from '@/assets/lubrication-system.png';
import radialLubricatorImg from '@/assets/lubrications/11_multiline_radial_lubricator.jpg';
import airOilMistImg from '@/assets/lubrications/air and oil mist lubrication system.png';
import pneumaticGreasePumpImg from '@/assets/lubrications/air_operated_pneumatic_grease_pump.jpg';

export type LubricationProduct = LubricationItem;
export { slugify, getLubricationSlug, getLubricationBySlug };

export const lubricationImageMap: Record<string, string> = {
  airOilMist: airOilMistImg,
  radialLubricator: radialLubricatorImg,
  pneumaticGreasePump: pneumaticGreasePumpImg,
  default: lubricationImg,
};

export const productsWithLubricationImages = [
  'Air & Oil Mist Lubrication Systems',
  'Multiline Radial Lubricators',
  'Pneumatic Grease Pumps',
];

/**
 * Check if the lubrication product has a specific real image asset.
 */
export function hasSpecificLubricationImage(item: LubricationProduct): boolean {
  return !!(
    productsWithLubricationImages.includes(item.name) &&
    item.imageKey &&
    lubricationImageMap[item.imageKey]
  );
}

/**
 * Resolve lubrication product image by its imageKey.
 */
export function getLubricationImage(item: LubricationProduct): string {
  if (item.imageKey && lubricationImageMap[item.imageKey]) {
    return lubricationImageMap[item.imageKey];
  }
  return lubricationImageMap.default;
}

/**
 * Return all lubrication products enriched with slug and resolved image.
 */
export function getAllLubricationProductsWithImages(): (LubricationProduct & { slug: string; image: string })[] {
  return LUBRICATION_CATALOG.map((item) => ({
    ...item,
    slug: getLubricationSlug(item),
    image: getLubricationImage(item),
  }));
}

/**
 * Get related lubrication products.
 */
export function getRelatedLubricationProducts(
  currentIdOrSlug: string,
  limit: number = 3
): (LubricationProduct & { slug: string; image: string })[] {
  const all = getAllLubricationProductsWithImages();
  const current = getLubricationBySlug(currentIdOrSlug);

  return all
    .filter((p) => p.id !== current?.id && p.slug !== currentIdOrSlug)
    .slice(0, limit);
}
