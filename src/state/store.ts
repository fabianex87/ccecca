import type { AppState, CommunitySubmission, Locale, StoryCategory } from '../types/domain';

const SUBMISSIONS_STORAGE_KEY = 'ccecca_viva_submissions_v1';
const LOCALE_STORAGE_KEY = 'ccecca_viva_locale_v1';

/**
 * Type Guard personalizzato:
 * Quando leggiamo JSON da `localStorage`, TypeScript lo tratta come `unknown`.
 * Un type guard (`value is CommunitySubmission`) ci permette di validarlo a runtime
 * senza mai usare cast pericolosi come `as any`.
 */
function isStoryCategory(value: unknown): value is StoryCategory {
  return (
    value === 'costumbres' ||
    value === 'agua' ||
    value === 'gastronomia' ||
    value === 'fiestas'
  );
}

function isCommunitySubmission(value: unknown): value is CommunitySubmission {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const candidate = value as Record<string, unknown>;
  const validQuechua =
    candidate['quechuaWord'] === undefined || typeof candidate['quechuaWord'] === 'string';

  return (
    typeof candidate['id'] === 'string' &&
    typeof candidate['authorName'] === 'string' &&
    typeof candidate['relation'] === 'string' &&
    isStoryCategory(candidate['category']) &&
    typeof candidate['title'] === 'string' &&
    validQuechua &&
    typeof candidate['body'] === 'string' &&
    typeof candidate['createdAtIso'] === 'string'
  );
}

function loadSavedLocale(): Locale {
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (raw === 'es' || raw === 'it') {
      return raw;
    }
  } catch {
    // Se localStorage non è disponibile, torniamo al default.
  }
  // Rileva lingua del browser: se inizia con "it" parte in italiano, altrimenti spagnolo.
  return navigator.language.toLowerCase().startsWith('it') ? 'it' : 'es';
}

function loadSavedSubmissions(): readonly CommunitySubmission[] {
  try {
    const raw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(isCommunitySubmission);
  } catch {
    return [];
  }
}

export type Listener<S> = (state: S) => void;

/**
 * Mini Store reattivo con Generics `<S>` scritto in TypeScript puro.
 * Dimostra come gestire stato centralizzato senza bisogno di framework esterni.
 */
export class Store<S> {
  private state: S;
  private readonly listeners = new Set<Listener<S>>();

  constructor(initialState: S) {
    this.state = initialState;
  }

  public getState(): S {
    return this.state;
  }

  public setState(updater: (prev: S) => S): void {
    this.state = updater(this.state);
    this.listeners.forEach((listener) => listener(this.state));
  }

  public subscribe(listener: Listener<S>): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export function createAppStore(): Store<AppState> {
  const store = new Store<AppState>({
    locale: loadSavedLocale(),
    activeGalleryIndex: 0,
    isGalleryAutoPlaying: true,
    selectedStoryCategory: 'all',
    storySearchQuery: '',
    selectedQuechuaId: 'yaku',
    selectedEventKind: 'all',
    communitySubmissions: loadSavedSubmissions(),
  });

  // Persistenza automatica di lingua e memorie locali
  store.subscribe((state) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, state.locale);
      window.localStorage.setItem(
        SUBMISSIONS_STORAGE_KEY,
        JSON.stringify(state.communitySubmissions)
      );
    } catch {
      // Ignora errori di quota o modalità privata restrittiva
    }
  });

  return store;
}
