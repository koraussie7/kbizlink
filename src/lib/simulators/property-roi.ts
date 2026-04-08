import type { CitySlug } from "@/lib/constants/cities";

export type PropertyType = "apartment" | "villa" | "townhouse";

export interface PropertyROIInput {
  city: CitySlug;
  type: PropertyType;
  purchasePrice: number;
  monthlyRent: number;
}

export interface PropertyROIResult {
  annualYield: number;
  fiveYearAppreciation: number;
  totalROI: number;
  foreignOwnership: boolean;
}

const CITY_GROWTH_RATE: Record<CitySlug, number> = {
  hochiminh: 0.071,
  hanoi: 0.038,
  danang: 0.042,
  nhatrang: 0.025,
  phuquoc: 0.051,
};

export function calculatePropertyROI(
  input: PropertyROIInput,
): PropertyROIResult {
  const annualRent = input.monthlyRent * 12;
  const annualYield = (annualRent / input.purchasePrice) * 100;
  const fiveYearAppreciation =
    input.purchasePrice * (Math.pow(1 + CITY_GROWTH_RATE[input.city], 5) - 1);
  const totalROI =
    ((annualRent * 5 + fiveYearAppreciation) / input.purchasePrice) * 100;

  return {
    annualYield,
    fiveYearAppreciation: Math.round(fiveYearAppreciation),
    totalROI,
    foreignOwnership: input.type === "apartment",
  };
}
