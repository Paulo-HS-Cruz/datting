import type { Branded } from '@/shared/types/branded';
import type { Result } from '@/shared/types/result';

export type UserId = Branded<string, 'UserId'>;
export type DatingSessionId = Branded<string, 'DatingSessionId'>;

// Identifiers are opaque: the backend creates them and decides their format.
const isBlank = (value: string) => value.trim() === '';

export function createUserId(value: string): Result<UserId, 'EMPTY_IDENTIFIER'> {
  if (isBlank(value)) return { ok: false, error: 'EMPTY_IDENTIFIER' };
  return { ok: true, value: value as UserId };
}

export function createDatingSessionId(value: string): Result<DatingSessionId, 'EMPTY_IDENTIFIER'> {
  if (isBlank(value)) return { ok: false, error: 'EMPTY_IDENTIFIER' };
  return { ok: true, value: value as DatingSessionId };
}
