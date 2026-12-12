import { createDatingSessionId, createUserId } from './identifiers';
import type { DatingSessionId, UserId } from './identifiers';

describe.each([
  ['createUserId', createUserId],
  ['createDatingSessionId', createDatingSessionId],
])('%s', (_name, create) => {
  it('keeps the value as it came', () => {
    expect(create('5f1c-A')).toEqual({ ok: true, value: '5f1c-A' });
  });

  it.each(['', '   ', '\n'])('refuses a blank value (%j)', (value) => {
    expect(create(value)).toEqual({ ok: false, error: 'EMPTY_IDENTIFIER' });
  });
});

type IsAssignable<From, To> = From extends To ? true : false;

it('does not let one kind of identifier stand for another', () => {
  // The typecheck fails here if the types become interchangeable.
  const sessionAsUser: IsAssignable<DatingSessionId, UserId> = false;
  const userAsSession: IsAssignable<UserId, DatingSessionId> = false;
  const plainTextAsUser: IsAssignable<string, UserId> = false;

  expect([sessionAsUser, userAsSession, plainTextAsUser]).toEqual([false, false, false]);
});
