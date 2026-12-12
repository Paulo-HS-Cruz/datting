import type { Branded } from '@/shared/types/branded';
import type { Result } from '@/shared/types/result';

/**
 * A non-negative amount in the smallest unit of its currency: R$ 12,50 is 1250 of `BRL`.
 * Integers avoid rounding errors. There is no conversion between currencies.
 */
export type Money = Branded<
  {
    readonly amountInMinorUnits: number;
    /** ISO 4217 code. Only its format is checked: accepting BRL alone is not a limit of `Money` (BR-MONEY-003). */
    readonly currency: string;
  },
  'Money'
>;

export function createMoney(
  amountInMinorUnits: number,
  currency: string,
): Result<Money, 'INVALID_AMOUNT' | 'INVALID_CURRENCY'> {
  if (!Number.isSafeInteger(amountInMinorUnits) || amountInMinorUnits < 0) {
    return { ok: false, error: 'INVALID_AMOUNT' };
  }
  if (!/^[A-Z]{3}$/.test(currency)) return { ok: false, error: 'INVALID_CURRENCY' };

  return { ok: true, value: { amountInMinorUnits, currency } as Money };
}
