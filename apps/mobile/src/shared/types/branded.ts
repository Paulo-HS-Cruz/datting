declare const brand: unique symbol;

/** Same value at runtime, distinct type at compile time. Only the function that validates the value creates one. */
export type Branded<Value, Name extends string> = Value & { readonly [brand]: Name };
