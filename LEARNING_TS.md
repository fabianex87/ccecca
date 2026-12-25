# Allenarsi con TypeScript su "Ccecca Viva"

Questo progetto usa **Vite + TypeScript puro** (`strict: true`, zero framework) così puoi vedere e toccare con mano TypeScript applicato a un progetto reale.

## Mappa dei concetti TypeScript nel codice

1. **Union Types, `Record`, `Readonly` e Interfacce di dominio** → `src/types/domain.ts`
   - `Locale = 'es' | 'it'` impedisce typo sulle lingue.
   - `LocalizedText = Readonly<Record<Locale, string>>` obbliga ogni testo a essere tradotto in entrambe le lingue.
2. **Discriminated Unions & `never` (Exhaustiveness Checking)** → `src/types/result.ts` e `src/utils/format.ts`
   - `Result<T, E>` modella successo ed errore nel sistema di tipi (`validateSubmission`).
   - `assertNever(status)` garantisce che ogni valore di `ProjectStatus` o `CautionLevel` sia gestito nello `switch`.
3. **`satisfies` e `keyof typeof`** → `src/i18n/translations.ts`
   - `TranslationKey` nasce automaticamente dalle chiavi di `esTranslations`, e `itTranslations` è obbligato ad avere esattamente le stesse chiavi.
4. **Generics vincolati sul DOM** → `src/utils/dom.ts`
   - `el<K extends keyof HTMLElementTagNameMap>(tag: K, ...)` restituisce il tipo DOM esatto (`HTMLButtonElement`, `HTMLInputElement`, ecc.).
5. **Generics + Type Guards (`value is T`)** → `src/state/store.ts`
   - `Store<S>` gestisce lo stato reattivo in modo riutilizzabile.
   - `isCommunitySubmission(value: unknown)` valida i dati letti da `localStorage` senza usare `any`.

## 5 piccoli esercizi per fare pratica subito

1. **Aggiungi una storia vera di tua nonna** in `src/data/cceccaData.ts` (togli `isSample: true`). Prova a dimenticare la traduzione `it` e guarda l'errore di TypeScript!
2. **Aggiungi una nuova categoria** (es. `'musica'` o `'toponimos'`) in `StoryCategory` dentro `src/types/domain.ts` e segui gli errori del compilatore (`npm run typecheck`): ti guiderà in tutti i file da aggiornare!
3. **Aggiungi un campo opzionale `audioUrl?: string`** sull'interfaccia `Story` e mostra un tag `<audio controls>` dentro `src/components/StoriesSection.ts` quando è presente.
4. **Aggiungi il pulsante "Elimina" su ogni singolo ricordo locale** in `src/components/ContributeSection.ts`, aggiornando lo stato nello `Store`.
5. **Crea un filtro per stagione** nella sezione `TerritorySection.ts` (`'all' | SeasonWindow`) riutilizzando lo stesso pattern di `CalendarSection.ts`.
