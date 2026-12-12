import type { Branded } from '@/shared/types/branded';
import type { Result } from '@/shared/types/result';

import type { Money } from './money';

/** Whether the limits are for one person or for the two people together. */
export type BudgetBasis = 'PER_PERSON' | 'TOTAL';

type BudgetLimits = {
  readonly minimum: Money;
  readonly maximum: Money;
  readonly basis: BudgetBasis;
};

/** Someone who did not inform a budget has no `Budget`. That is different from a budget of zero. */
export type Budget = Branded<BudgetLimits, 'Budget'>;

export function createBudget({
  minimum,
  maximum,
  basis,
}: BudgetLimits): Result<Budget, 'CURRENCY_MISMATCH' | 'MINIMUM_ABOVE_MAXIMUM'> {
  if (minimum.currency !== maximum.currency) return { ok: false, error: 'CURRENCY_MISMATCH' };
  if (minimum.amountInMinorUnits > maximum.amountInMinorUnits) {
    return { ok: false, error: 'MINIMUM_ABOVE_MAXIMUM' };
  }

  return { ok: true, value: { minimum, maximum, basis } as Budget };
}
