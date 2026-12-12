import { createMoney } from './money';

describe('createMoney (BR-MONEY-001)', () => {
  it.each([0, 1, 1250, Number.MAX_SAFE_INTEGER])('accepts %d in minor units', (amount) => {
    expect(createMoney(amount, 'BRL')).toEqual({
      ok: true,
      value: { amountInMinorUnits: amount, currency: 'BRL' },
    });
  });

  it.each([-1, 12.5, 0.1 + 0.2, NaN, Infinity, -Infinity, Number.MAX_SAFE_INTEGER + 1])(
    'refuses %d as an amount',
    (amount) => {
      expect(createMoney(amount, 'BRL')).toEqual({ ok: false, error: 'INVALID_AMOUNT' });
    },
  );

  it.each(['', 'brl', 'R$', 'BR', 'REAL', ' BRL', 'BRL\n'])('refuses %j as a currency', (code) => {
    expect(createMoney(100, code)).toEqual({ ok: false, error: 'INVALID_CURRENCY' });
  });
});
