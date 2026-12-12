import { createBudget } from './budget';
import type { BudgetBasis } from './budget';
import { createMoney } from './money';

function money(amount: number, currency = 'BRL') {
  const result = createMoney(amount, currency);
  if (!result.ok) throw new Error(result.error);
  return result.value;
}

describe('createBudget', () => {
  it.each<BudgetBasis>(['PER_PERSON', 'TOTAL'])('keeps its basis, %s (BR-BUDGET-002)', (basis) => {
    const limits = { minimum: money(5000), maximum: money(20000), basis };

    expect(createBudget(limits)).toEqual({ ok: true, value: limits });
  });

  it('accepts equal limits', () => {
    const limits = { minimum: money(0), maximum: money(0), basis: 'TOTAL' } as const;

    expect(createBudget(limits).ok).toBe(true);
  });

  it('refuses a minimum above the maximum (BR-BUDGET-001)', () => {
    const limits = { minimum: money(20001), maximum: money(20000), basis: 'TOTAL' } as const;

    expect(createBudget(limits)).toEqual({ ok: false, error: 'MINIMUM_ABOVE_MAXIMUM' });
  });

  it('refuses limits in different currencies (BR-MONEY-002)', () => {
    const limits = {
      minimum: money(100, 'BRL'),
      maximum: money(200, 'USD'),
      basis: 'TOTAL',
    } as const;

    expect(createBudget(limits)).toEqual({ ok: false, error: 'CURRENCY_MISMATCH' });
  });
});
