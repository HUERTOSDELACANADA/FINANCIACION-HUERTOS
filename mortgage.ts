import type { FinancialPlan } from './types';

export type MortgageScenario = 80 | 70 | 'balance';

export const formatPercent = (ratio: number) => new Intl.NumberFormat('es-ES', {
  style: 'percent',
  maximumFractionDigits: 2,
}).format(ratio);

export function calculateMortgage(plan: FinancialPlan, scenario: MortgageScenario) {
  const contributedCents = plan.breakdown.reduce((sum, item) => sum + Math.round(item.total * 100), 0);
  const priceCents = Math.round(plan.totalPrice * 100);
  const balanceCents = priceCents - contributedCents;
  const loanCents = scenario === 'balance' ? balanceCents : Math.round(priceCents * scenario / 100);
  const loanAmount = loanCents / 100;

  return {
    totalContributed: contributedCents / 100,
    outstandingShare: balanceCents / priceCents,
    loanAmount,
    loanShare: loanCents / priceCents,
    monthlyPayment: loanAmount / plan.mortgage.loanAmount * plan.mortgage.monthlyPayment30y,
    surplus: Math.max(0, loanCents - balanceCents) / 100,
  };
}
