import type { CitySlug } from "@/lib/constants/cities";

export type HousingStyle = "central" | "suburban" | "serviced";

export interface LivingCostInput {
  city: CitySlug;
  householdSize: number;
  housingStyle: HousingStyle;
}

export interface LivingCostResult {
  rent: number;
  food: number;
  transport: number;
  healthcare: number;
  leisure: number;
  total: number;
}

const BASE_COST: Record<CitySlug, Omit<LivingCostResult, "total">> = {
  hochiminh: {
    rent: 1050,
    food: 520,
    transport: 120,
    healthcare: 140,
    leisure: 180,
  },
  hanoi: {
    rent: 920,
    food: 500,
    transport: 115,
    healthcare: 135,
    leisure: 160,
  },
  danang: {
    rent: 720,
    food: 430,
    transport: 95,
    healthcare: 120,
    leisure: 145,
  },
  nhatrang: {
    rent: 680,
    food: 410,
    transport: 90,
    healthcare: 125,
    leisure: 140,
  },
  phuquoc: {
    rent: 860,
    food: 470,
    transport: 105,
    healthcare: 145,
    leisure: 170,
  },
};

const HOUSING_MULTIPLIER: Record<HousingStyle, number> = {
  central: 1,
  suburban: 0.82,
  serviced: 1.35,
};

export function calculateLivingCost(
  input: LivingCostInput,
): LivingCostResult {
  const base = BASE_COST[input.city];
  const householdFactor = 1 + (input.householdSize - 1) * 0.28;
  const housingFactor = HOUSING_MULTIPLIER[input.housingStyle];

  const rent = Math.round(base.rent * housingFactor);
  const food = Math.round(base.food * householdFactor);
  const transport = Math.round(base.transport * householdFactor);
  const healthcare = Math.round(base.healthcare * householdFactor);
  const leisure = Math.round(base.leisure * householdFactor);
  const total = rent + food + transport + healthcare + leisure;

  return {
    rent,
    food,
    transport,
    healthcare,
    leisure,
    total,
  };
}
