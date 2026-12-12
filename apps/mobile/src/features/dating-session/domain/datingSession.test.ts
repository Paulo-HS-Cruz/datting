import {
  cancelSession,
  confirmPreferences,
  createDatingSession,
  inviteParticipant,
  joinSession,
  reopenPreferences,
} from './datingSession';
import type { DatingSession, DatingSessionStatus } from './datingSession';
import { createDatingSessionId, createUserId } from './identifiers';

import type { Result } from '@/shared/types/result';

function unwrap<Value>(result: Result<Value, string>): Value {
  if (!result.ok) throw new Error(`Expected a value, got ${result.error}`);
  return result.value;
}

const sessionId = unwrap(createDatingSessionId('session-1'));
const ana = unwrap(createUserId('ana'));
const bia = unwrap(createUserId('bia'));
const caio = unwrap(createUserId('caio'));

const draft = createDatingSession(sessionId, ana);
const awaiting = unwrap(inviteParticipant(draft));
const collecting = unwrap(joinSession(awaiting, bia));
const confirmedByAna = unwrap(confirmPreferences(collecting, ana));
const ready = unwrap(confirmPreferences(confirmedByAna, bia));

const pending = (userId: typeof ana) => ({ userId, hasConfirmedPreferences: false });
const confirmed = (userId: typeof ana) => ({ userId, hasConfirmedPreferences: true });

// No operation leads to MATCHED, COMPLETED or EXPIRED, but the app can receive them from the backend.
const sessions: Record<DatingSessionStatus, DatingSession> = {
  DRAFT: draft,
  AWAITING_PARTICIPANT: awaiting,
  COLLECTING_PREFERENCES: collecting,
  READY_FOR_MATCHING: ready,
  MATCHED: { id: sessionId, status: 'MATCHED', creator: confirmed(ana), guest: confirmed(bia) },
  COMPLETED: { id: sessionId, status: 'COMPLETED', creator: confirmed(ana), guest: confirmed(bia) },
  CANCELLED: { id: sessionId, status: 'CANCELLED', creator: pending(ana), guest: null },
  EXPIRED: { id: sessionId, status: 'EXPIRED', creator: pending(ana), guest: pending(bia) },
};

describe('a new session', () => {
  it('belongs to its creator, who is the only participant (BR-SESSION-001)', () => {
    expect(draft).toEqual({ id: sessionId, status: 'DRAFT', creator: pending(ana), guest: null });
  });
});

describe('inviting', () => {
  it('opens the session to a second participant', () => {
    expect(awaiting).toEqual({ ...draft, status: 'AWAITING_PARTICIPANT' });
  });

  it('can be repeated while nobody joined (BR-INVITE-002)', () => {
    expect(unwrap(inviteParticipant(awaiting))).toEqual(awaiting);
  });
});

describe('joining', () => {
  it('adds the guest and starts collecting preferences', () => {
    expect(collecting).toEqual({
      id: sessionId,
      status: 'COLLECTING_PREFERENCES',
      creator: pending(ana),
      guest: pending(bia),
    });
  });

  it('refuses the creator as their own guest (BR-SESSION-003)', () => {
    expect(joinSession(awaiting, ana)).toEqual({ ok: false, error: 'ALREADY_PARTICIPANT' });
  });

  it('refuses a third person, even to replace someone (BR-SESSION-002, BR-SESSION-008)', () => {
    expect(joinSession(collecting, caio)).toEqual({ ok: false, error: 'NOT_ALLOWED_IN_STATUS' });
  });
});

describe('confirming preferences', () => {
  it('changes only the participant who confirmed (BR-SESSION-005)', () => {
    expect(confirmedByAna).toEqual({ ...collecting, creator: confirmed(ana) });
  });

  it.each([
    ['creator first', [ana, bia]],
    ['guest first', [bia, ana]],
  ])('makes the session ready only after both, %s (BR-SESSION-006)', (_order, [first, second]) => {
    const afterFirst = unwrap(confirmPreferences(collecting, first));
    const afterBoth = unwrap(confirmPreferences(afterFirst, second));

    expect(afterFirst.status).toBe('COLLECTING_PREFERENCES');
    expect(afterBoth).toEqual({
      id: sessionId,
      status: 'READY_FOR_MATCHING',
      creator: confirmed(ana),
      guest: confirmed(bia),
    });
  });

  it.each([
    ['before inviting', draft],
    ['while waiting for the guest', awaiting],
  ])('lets the creator confirm %s (BR-SESSION-011)', (_moment, session) => {
    expect(unwrap(confirmPreferences(session, ana))).toEqual({
      ...session,
      creator: confirmed(ana),
    });
  });

  it('keeps what the creator confirmed early when the guest joins (BR-SESSION-011)', () => {
    const invited = unwrap(inviteParticipant(unwrap(confirmPreferences(draft, ana))));
    const joined = unwrap(joinSession(invited, bia));

    expect(joined).toEqual(confirmedByAna);
    expect(unwrap(confirmPreferences(joined, bia))).toEqual(ready);
  });

  it.each([
    ['before the guest joins', awaiting],
    ['after the guest joins', collecting],
  ])('refuses someone outside the session, %s', (_moment, session) => {
    expect(confirmPreferences(session, caio)).toEqual({ ok: false, error: 'NOT_A_PARTICIPANT' });
  });

  it('refuses a second confirmation by the same person', () => {
    expect(confirmPreferences(confirmedByAna, ana)).toEqual({
      ok: false,
      error: 'PREFERENCES_ALREADY_CONFIRMED',
    });
  });
});

describe('reopening preferences', () => {
  it.each([ready, sessions.MATCHED])(
    'takes the session back from $status and keeps the other confirmation (BR-SESSION-012)',
    (session) => {
      expect(unwrap(reopenPreferences(session, ana))).toEqual({
        ...collecting,
        guest: confirmed(bia),
      });
      expect(unwrap(reopenPreferences(session, bia))).toEqual(confirmedByAna);
    },
  );

  it.each([draft, awaiting, collecting])('undoes the confirmation in $status', (session) => {
    const confirmedSession = unwrap(confirmPreferences(session, ana));

    expect(unwrap(reopenPreferences(confirmedSession, ana))).toEqual(session);
  });

  it('refuses who has nothing to undo, even if the other person confirmed (BR-SESSION-005)', () => {
    expect(reopenPreferences(confirmedByAna, bia)).toEqual({
      ok: false,
      error: 'PREFERENCES_NOT_CONFIRMED',
    });
  });

  it('refuses someone outside the session', () => {
    expect(reopenPreferences(ready, caio)).toEqual({ ok: false, error: 'NOT_A_PARTICIPANT' });
  });
});

describe('cancelling', () => {
  it.each([
    ['creator', ana],
    ['guest', bia],
  ])('can be done by the %s and keeps who took part (BR-SESSION-009)', (_role, userId) => {
    expect(unwrap(cancelSession(ready, userId))).toEqual({ ...ready, status: 'CANCELLED' });
  });

  it('refuses someone outside the session', () => {
    expect(cancelSession(awaiting, bia)).toEqual({ ok: false, error: 'NOT_A_PARTICIPANT' });
  });
});

type Operation = {
  name: string;
  allowedIn: DatingSessionStatus[];
  run: (session: DatingSession) => Result<DatingSession, string>;
};

const operations: Operation[] = [
  { name: 'inviting', allowedIn: ['DRAFT', 'AWAITING_PARTICIPANT'], run: inviteParticipant },
  {
    name: 'joining',
    allowedIn: ['AWAITING_PARTICIPANT'],
    run: (session) => joinSession(session, caio),
  },
  {
    name: 'confirming preferences',
    allowedIn: ['DRAFT', 'AWAITING_PARTICIPANT', 'COLLECTING_PREFERENCES'],
    run: (session) => confirmPreferences(session, ana),
  },
  {
    name: 'reopening preferences',
    allowedIn: [
      'DRAFT',
      'AWAITING_PARTICIPANT',
      'COLLECTING_PREFERENCES',
      'READY_FOR_MATCHING',
      'MATCHED',
    ],
    run: (session) => reopenPreferences({ ...session, creator: confirmed(ana) }, ana),
  },
  {
    name: 'cancelling',
    allowedIn: [
      'DRAFT',
      'AWAITING_PARTICIPANT',
      'COLLECTING_PREFERENCES',
      'READY_FOR_MATCHING',
      'MATCHED',
    ],
    run: (session) => cancelSession(session, ana),
  },
];

describe.each(operations)('$name', ({ allowedIn, run }) => {
  const isAllowed = ({ status }: DatingSession) => allowedIn.includes(status);
  const all = Object.values(sessions);

  it.each(all.filter((session) => !isAllowed(session)))(
    'is refused in $status (BR-SESSION-007, BR-SESSION-010)',
    (session) => {
      expect(run(session)).toEqual({ ok: false, error: 'NOT_ALLOWED_IN_STATUS' });
    },
  );

  it.each(all.filter(isAllowed))(
    'is allowed in $status and leaves the original session unchanged',
    (session) => {
      const before = structuredClone(session);

      expect(run(session).ok).toBe(true);
      expect(session).toEqual(before);
    },
  );
});
