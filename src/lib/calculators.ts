export type State = 'NSW' | 'VIC' | 'QLD';

export interface PropertyDetails {
  price: number;
  deposit: number;
  state: State;
  isFirstHomeBuyer: boolean;
  rentPerWeek: number;
  strataPerQuarter: number;
  councilRatesPerYear: number;
  waterRatesPerYear: number;
  maintenancePercentage: number; // e.g. 0.01 for 1%
  managementFeePercentage: number; // e.g. 0.07 for 7%
  vacancyRatePercentage: number; // e.g. 0.04 for 4%
  interestRatePercentage: number; // e.g. 0.06 for 6%
}

export interface UserFinancials {
  salary: number;
}

// Very basic 2026/2025 NSW Stamp Duty Approximation
// Rates change, this is a simplified example based on common tiers.
export function calculateStampDuty(price: number, state: State, isFHB: boolean): number {
  if (isFHB && price <= 800000 && state === 'NSW') {
    return 0; // FHB Concession NSW (up to 800k no duty as an example for 2026 rules)
  }
  if (isFHB && price > 800000 && price < 1000000 && state === 'NSW') {
    // Concessional rate
    return (price - 800000) * 0.04; // Simplified math for example
  }

  if (state === 'NSW') {
    if (price <= 37000) return price * 0.0125;
    if (price <= 99000) return 512 + (price - 37000) * 0.0175;
    if (price <= 364000) return 1597 + (price - 99000) * 0.035;
    if (price <= 1243000) return 10872 + (price - 364000) * 0.045;
    return 50427 + (price - 1243000) * 0.055;
  }
  
  if (state === 'VIC') {
    return price * 0.055; // Highly simplified VIC rate
  }

  if (state === 'QLD') {
    return price * 0.035; // Highly simplified QLD rate
  }

  return 0;
}

export function calculateLMI(price: number, deposit: number): number {
  const lvr = (price - deposit) / price;
  if (lvr <= 0.8) return 0; // No LMI if 20%+ deposit

  // Simplified LMI tiers
  const loanAmount = price - deposit;
  if (lvr <= 0.85) return loanAmount * 0.009;
  if (lvr <= 0.90) return loanAmount * 0.018;
  if (lvr <= 0.95) return loanAmount * 0.028;
  return loanAmount * 0.04;
}

export function calculateTaxRefund(rentalLoss: number, salary: number): number {
  if (rentalLoss >= 0) return 0; // No negative gearing if positive cashflow
  
  const lossToOffset = Math.abs(rentalLoss);
  
  // 2026 Stage 3 Tax Cuts (Simplified)
  // 0 - 18,200: 0%
  // 18,201 - 45,000: 16%
  // 45,001 - 135,000: 30%
  // 135,001 - 190,000: 37%
  // 190,001+: 45%

  // We find the marginal rate to estimate the refund
  let marginalRate = 0.30;
  if (salary > 190000) marginalRate = 0.45;
  else if (salary > 135000) marginalRate = 0.37;
  else if (salary > 45000) marginalRate = 0.30;
  else if (salary > 18200) marginalRate = 0.16;

  // Add Medicare Levy 2%
  const effectiveTaxRate = marginalRate + 0.02;

  return lossToOffset * effectiveTaxRate;
}

export function calculateCashflow(property: PropertyDetails, user: UserFinancials) {
  // Income
  const grossRentYearly = property.rentPerWeek * 52;
  const vacancyLoss = grossRentYearly * property.vacancyRatePercentage;
  const netRentYearly = grossRentYearly - vacancyLoss;

  // Expenses
  const loanAmount = property.price - property.deposit;
  // Simplified Interest Only for cashflow (P&I requires amortization schedule)
  const interestYearly = loanAmount * property.interestRatePercentage;
  
  const strataYearly = property.strataPerQuarter * 4;
  const managementFeeYearly = netRentYearly * property.managementFeePercentage;
  const maintenanceYearly = property.price * property.maintenancePercentage;

  const totalExpensesYearly = interestYearly + strataYearly + property.councilRatesPerYear + property.waterRatesPerYear + managementFeeYearly + maintenanceYearly;

  // Pre-tax Cashflow
  const preTaxCashflowYearly = netRentYearly - totalExpensesYearly;

  // Tax Refund (Negative Gearing)
  // Note: Depreciation is ignored here for simplicity but would normally increase the paper loss
  const taxRefund = calculateTaxRefund(preTaxCashflowYearly, user.salary);

  // Post-tax Cashflow
  const postTaxCashflowYearly = preTaxCashflowYearly + taxRefund;

  return {
    grossRentYearly,
    netRentYearly,
    totalExpensesYearly,
    preTaxCashflowYearly,
    taxRefund,
    postTaxCashflowYearly,
    monthlyPostTax: postTaxCashflowYearly / 12,
    weeklyPostTax: postTaxCashflowYearly / 52,
    breakdown: {
      interest: interestYearly,
      strata: strataYearly,
      council: property.councilRatesPerYear,
      water: property.waterRatesPerYear,
      management: managementFeeYearly,
      maintenance: maintenanceYearly,
      vacancy: vacancyLoss
    }
  };
}
