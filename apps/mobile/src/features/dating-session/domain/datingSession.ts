// Rules: docs/product/business-rules.md. States: docs/architecture/session-lifecycle.md.
// The backend is the authority. This model lets the app refuse early what the backend would refuse.
import type { Result } from '@/shared/types/result';

import type { DatingSessionId, UserId } from './identifiers';

export type Participant = {
  readonly userId: UserId;
  /** Only whether they confirmed. What they confirmed is private and stays out of the session. */
  readonly hasConfirmedPreferences: boolean;
};

type Identity = {
  readonly id: DatingSessionId;
  readonly creator: Participant;
};

/** One creator and at most one guest, by construction (BR-SESSION-001 and BR-SESSION-002). */
export type DatingSession =
  | (Identity & {
      readonly status: 'DRAFT' | 'AWAITING_PARTICIPANT';
      readonly guest: null;
    })
  | (Identity & {
      readonly status: 'COLLECTING_PREFERENCES' | 'READY_FOR_MATCHING' | 'MATCHED' | 'COMPLETED';
      readonly guest: Participant;
    })
  | (Identity & {
      readonly status: 'CANCELLED' | 'EXPIRED';
      readonly guest: Participant | null;
    });

export type DatingSessionStatus = DatingSession['status'];

// A closed session refuses every operation (BR-SESSION-007), so nothing reopens it (BR-SESSION-010).
// No operation leads to MATCHED, COMPLETED or EXPIRED: those depend on the matching, on the chosen
// experience and on the deadlines, which are not modeled yet.

export function createDatingSession(id: DatingSessionId, creatorId: UserId): DatingSession {
  return { id, status: 'DRAFT', creator: newParticipant(creatorId), guest: null };
}

/** Can be repeated while nobody joined. The new invitation replaces the last one (BR-INVITE-002). */
export function inviteParticipant(
  session: DatingSession,
): Result<DatingSession, 'NOT_ALLOWED_IN_STATUS'> {
  if (session.status !== 'DRAFT' && session.status !== 'AWAITING_PARTICIPANT') {
    return { ok: false, error: 'NOT_ALLOWED_IN_STATUS' };
  }

  return { ok: true, value: { ...session, status: 'AWAITING_PARTICIPANT' } };
}

/** Only the backend can tell whether the invitation is valid (BR-SESSION-004). */
export function joinSession(
  session: DatingSession,
  userId: UserId,
): Result<DatingSession, 'NOT_ALLOWED_IN_STATUS' | 'ALREADY_PARTICIPANT'> {
  if (session.status !== 'AWAITING_PARTICIPANT') {
    return { ok: false, error: 'NOT_ALLOWED_IN_STATUS' };
  }
  // BR-SESSION-003
  if (session.creator.userId === userId) return { ok: false, error: 'ALREADY_PARTICIPANT' };

  return {
    ok: true,
    value: { ...session, status: 'COLLECTING_PREFERENCES', guest: newParticipant(userId) },
  };
}

/**
 * Participants confirm only their own preferences (BR-SESSION-005). The creator does not need to
 * wait for the guest (BR-SESSION-011).
 */
export function confirmPreferences(
  session: DatingSession,
  userId: UserId,
): Result<
  DatingSession,
  'NOT_ALLOWED_IN_STATUS' | 'NOT_A_PARTICIPANT' | 'PREFERENCES_ALREADY_CONFIRMED'
> {
  if (
    session.status !== 'DRAFT' &&
    session.status !== 'AWAITING_PARTICIPANT' &&
    session.status !== 'COLLECTING_PREFERENCES'
  ) {
    return { ok: false, error: 'NOT_ALLOWED_IN_STATUS' };
  }

  const participant = findParticipant(session, userId);
  if (!participant) return { ok: false, error: 'NOT_A_PARTICIPANT' };
  if (participant.hasConfirmedPreferences) {
    return { ok: false, error: 'PREFERENCES_ALREADY_CONFIRMED' };
  }

  const creator = withConfirmation(session.creator, userId, true);
  if (session.guest === null) return { ok: true, value: { ...session, creator } };

  const guest = withConfirmation(session.guest, userId, true);
  // BR-SESSION-006
  const isReady = creator.hasConfirmedPreferences && guest.hasConfirmedPreferences;
  const status = isReady ? 'READY_FOR_MATCHING' : 'COLLECTING_PREFERENCES';

  return { ok: true, value: { ...session, status, creator, guest } };
}

/**
 * Undoes the confirmation of who wants to change their preferences and keeps the other person's.
 * A session that was ready or matched goes back, and its result is no longer valid (BR-SESSION-012).
 */
export function reopenPreferences(
  session: DatingSession,
  userId: UserId,
): Result<
  DatingSession,
  'NOT_ALLOWED_IN_STATUS' | 'NOT_A_PARTICIPANT' | 'PREFERENCES_NOT_CONFIRMED'
> {
  if (isClosed(session)) return { ok: false, error: 'NOT_ALLOWED_IN_STATUS' };

  const participant = findParticipant(session, userId);
  if (!participant) return { ok: false, error: 'NOT_A_PARTICIPANT' };
  if (!participant.hasConfirmedPreferences) {
    return { ok: false, error: 'PREFERENCES_NOT_CONFIRMED' };
  }

  const creator = withConfirmation(session.creator, userId, false);
  if (session.guest === null) return { ok: true, value: { ...session, creator } };

  const guest = withConfirmation(session.guest, userId, false);
  return { ok: true, value: { ...session, status: 'COLLECTING_PREFERENCES', creator, guest } };
}

/** Leaving is the same as cancelling: either one ends the session for both (BR-SESSION-009). */
export function cancelSession(
  session: DatingSession,
  userId: UserId,
): Result<DatingSession, 'NOT_ALLOWED_IN_STATUS' | 'NOT_A_PARTICIPANT'> {
  if (isClosed(session)) return { ok: false, error: 'NOT_ALLOWED_IN_STATUS' };
  if (!findParticipant(session, userId)) return { ok: false, error: 'NOT_A_PARTICIPANT' };

  return { ok: true, value: { ...session, status: 'CANCELLED' } };
}

function newParticipant(userId: UserId): Participant {
  return { userId, hasConfirmedPreferences: false };
}

function findParticipant({ creator, guest }: DatingSession, userId: UserId): Participant | null {
  if (creator.userId === userId) return creator;
  if (guest?.userId === userId) return guest;
  return null;
}

/** Changes the participant only if they are the one identified by `userId`. */
function withConfirmation(
  participant: Participant,
  userId: UserId,
  hasConfirmedPreferences: boolean,
): Participant {
  return participant.userId === userId ? { ...participant, hasConfirmedPreferences } : participant;
}

function isClosed({ status }: DatingSession): boolean {
  return status === 'COMPLETED' || status === 'CANCELLED' || status === 'EXPIRED';
}
