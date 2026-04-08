import type { CitySlug } from "@/lib/constants/cities";

export type BusinessIndustry = "trade" | "manufacturing" | "fnb" | "it";
export type BusinessCity = Extract<CitySlug, "hochiminh" | "hanoi" | "danang">;

export interface BusinessCostInput {
  industry: BusinessIndustry;
  city: BusinessCity;
  capital: number;
  employees: number;
}

export interface BusinessCostRange {
  min: number;
  max: number;
}

export interface BusinessCostResult {
  registration: BusinessCostRange;
  officeRent: BusinessCostRange;
  staffCost: BusinessCostRange;
  accounting: BusinessCostRange;
  totalInitial: BusinessCostRange;
}

const REGISTRATION_COST: Record<BusinessCity, BusinessCostRange> = {
  hochiminh: { min: 3000, max: 4500 },
  hanoi: { min: 2800, max: 4000 },
  danang: { min: 2000, max: 3500 },
};

const OFFICE_RENT: Record<BusinessCity, BusinessCostRange> = {
  hochiminh: { min: 1000, max: 2000 },
  hanoi: { min: 800, max: 1500 },
  danang: { min: 500, max: 1000 },
};

const SALARY_PER_PERSON: Record<BusinessIndustry, BusinessCostRange> = {
  trade: { min: 400, max: 600 },
  manufacturing: { min: 300, max: 500 },
  fnb: { min: 250, max: 400 },
  it: { min: 500, max: 800 },
};

const ACCOUNTING: BusinessCostRange = { min: 200, max: 400 };

function scaleRange(range: BusinessCostRange, factor: number): BusinessCostRange {
  return {
    min: Math.round(range.min * factor),
    max: Math.round(range.max * factor),
  };
}

function addRanges(...ranges: BusinessCostRange[]): BusinessCostRange {
  return ranges.reduce(
    (acc, range) => ({
      min: acc.min + range.min,
      max: acc.max + range.max,
    }),
    { min: 0, max: 0 },
  );
}

export function calculateBusinessCost(input: BusinessCostInput): BusinessCostResult {
  const registrationMultiplier =
    input.capital >= 150000 ? 1.18 : input.capital >= 75000 ? 1.08 : 1;

  const registration = scaleRange(
    REGISTRATION_COST[input.city],
    registrationMultiplier,
  );
  const officeRent = OFFICE_RENT[input.city];
  const staffCost = scaleRange(SALARY_PER_PERSON[input.industry], input.employees);
  const accounting = ACCOUNTING;

  const totalInitial = addRanges(
    registration,
    scaleRange(officeRent, 3),
    scaleRange(staffCost, 2),
    scaleRange(accounting, 3),
  );

  return {
    registration,
    officeRent,
    staffCost,
    accounting,
    totalInitial,
  };
}
