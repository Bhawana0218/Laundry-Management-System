/**
 * Supported garment types for validation and filtering.
 */

export const GARMENT_TYPES = [
  "Shirt",
  "Pants",
  "Saree",
  "Suit",
  "Jacket",
  "Dress",
  "Kurta",
  "Bedsheet",
  "Blanket",
  "Other",
] as const;

export type GarmentType = (typeof GARMENT_TYPES)[number];
