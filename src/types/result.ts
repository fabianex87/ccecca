/**
 * Discriminated Union `Result<T, E>`:
 * invece di lanciare eccezioni invisibili nel sistema di tipi,
 * restituiamo esplicitamente successo (`ok: true`) oppure errore (`ok: false`).
 */
export type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function ok<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function err<E>(error: E): Result<never, E> {
  return { ok: false, error };
}

/**
 * Exhaustiveness check con il tipo `never`:
 * se in futuro aggiungi un valore a una union (es. un nuovo `ProjectStatus`)
 * e dimentichi di gestirlo in uno `switch`, TypeScript segnala subito errore a compile-time!
 */
export function assertNever(value: never): never {
  throw new Error(`Valore imprevisto non gestito: ${String(value)}`);
}
