/** Outcome of an operation that can be refused. The error is a code: the interface decides what to say. */
export type Result<Value, ErrorCode extends string> =
  { readonly ok: true; readonly value: Value } | { readonly ok: false; readonly error: ErrorCode };
