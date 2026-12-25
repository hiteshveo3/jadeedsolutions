/**
 * One pricing formula, used by the calculator and by the worked examples in
 * /blog/how-to-set-prices-for-a-service-business. Per worker, per year; materials are priced separately.
 * UK rates are for 2026-27 and need checking every April.
 */
export type Country = "UK" | "US";
export type Trade = "cleaning" | "joinery" | "moving";

export type PricingInput = {
  wage: number;
  hoursPerWeek: number;
  daysOff: number;
  miles: number;
  mileRate: number;
  overhead: number;
  /** Percentages, 0 to 100. */
  soldShare: number;
  margin: number;
  leadFee: number;
  /** US only: employer taxes as a percentage of wages. */
  employerRate: number;
};

/** UK employer rates, 2026-27. */
export const UK = { niRate: 0.15, niFrom: 5000, pensionRate: 0.03, pensionFrom: 6240, pensionTo: 50270, vat: 0.2 };

const uk = { daysOff: 32.4, mileRate: 0.55, leadFee: 0, employerRate: 0 };
const us = { hoursPerWeek: 40, daysOff: 10, mileRate: 0.76, leadFee: 0 };

/** Wages, UK hours and employer rates are official figures; miles, overhead, sold share and margin are our assumptions. */
export const PRESETS: Record<Country, Record<Trade, PricingInput>> = {
  UK: {
    cleaning: { ...uk, wage: 13.44, hoursPerWeek: 37.5, miles: 4000, overhead: 6000, soldShare: 75, margin: 15 },
    joinery: { ...uk, wage: 17.27, hoursPerWeek: 40, miles: 8000, overhead: 14000, soldShare: 65, margin: 20 },
    moving: { ...uk, wage: 14.29, hoursPerWeek: 40, miles: 4000, overhead: 9000, soldShare: 60, margin: 15 },
  },
  US: {
    cleaning: { ...us, wage: 17.07, miles: 5000, overhead: 8000, soldShare: 75, margin: 15, employerRate: 11.32 },
    joinery: { ...us, wage: 29.12, miles: 10000, overhead: 18000, soldShare: 65, margin: 20, employerRate: 13.08 },
    moving: { ...us, wage: 19.35, miles: 5000, overhead: 12000, soldShare: 60, margin: 15, employerRate: 12 },
  },
};

/** Returns null when no hours are sold, or when margin and lead fee leave nothing for costs. */
export function priceService(i: PricingInput, country: Country, niCovered = false) {
  const wages = i.wage * i.hoursPerWeek * 52;
  const tax = country === "US" ? (wages * i.employerRate) / 100 : niCovered ? 0 : Math.max(0, wages - UK.niFrom) * UK.niRate;
  const pension = country === "US" ? 0 : Math.max(0, Math.min(wages, UK.pensionTo) - UK.pensionFrom) * UK.pensionRate;
  const yearCost = wages + tax + pension + i.miles * i.mileRate + i.overhead;
  const paid = i.hoursPerWeek * 52;
  const attended = paid - (i.daysOff * i.hoursPerWeek) / 5;
  const sold = (attended * i.soldShare) / 100;
  const share = 1 - (i.margin + i.leadFee) / 100;
  if (sold <= 0 || share <= 0) return null;
  const breakEven = yearCost / sold;
  return { wages, tax, pension, yearCost, paid, attended, sold, breakEven, price: breakEven / share };
}
