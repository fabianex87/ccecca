import { ENABLE_THEME_PANEL_TOOL } from '../devtools/paletteSwapper/config';
import type { AppState, CommunitySubmission, Locale, PaletteColors, StoryCategory } from '../types/domain';
import { parsePageFromHash } from '../utils/router';
import { DEFAULT_PRESET, isPaletteColors, THEME_PRESETS } from '../utils/theme';

const SUBMISSIONS_STORAGE_KEY = 'ccecca_viva_submissions_v1';
const LOCALE_STORAGE_KEY = 'ccecca_viva_locale_v1';
const THEME_STORAGE_KEY = 'ccecca_viva_theme_v1';

/**
 * Type Guard personalizzato:
 * Quando leggiamo JSON da `localStorage`, TypeScript lo tratta come `unknown`.
 * Un type guard (`value is CommunitySubmission`) ci permette di validarlo a runtime
 * senza mai usare cast pericolosi come `as any`.
 */
function isStoryCategory(value: unknown): value is StoryCategory {
  return (
    value === 'fiestas' ||
    value === 'danzas' ||
    value === 'costumbres' ||
    value === 'agua' ||
    value === 'gastronomia'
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
    if (raw === 'es' || raw === 'qu') {
      return raw;
    }
  } catch {
    // Se localStorage non è disponibile, torniamo al default.
  }
  return navigator.language.toLowerCase().startsWith('qu') ? 'qu' : 'es';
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

function loadSavedTheme(): { palette: PaletteColors; activePresetId: string } {
  if (!ENABLE_THEME_PANEL_TOOL) {
    return { palette: DEFAULT_PRESET.colors, activePresetId: DEFAULT_PRESET.id };
  }

  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) {
      return { palette: DEFAULT_PRESET.colors, activePresetId: DEFAULT_PRESET.id };
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed === 'object' && parsed !== null) {
      const obj = parsed as Record<string, unknown>;
      const savedPresetId = obj['activePresetId'];

      if (typeof savedPresetId === 'string') {
        if (savedPresetId === 'custom' && isPaletteColors(obj['palette'])) {
          return {
            palette: obj['palette'],
            activePresetId: savedPresetId,
          };
        }

        const freshPreset = THEME_PRESETS.find((p) => p.id === savedPresetId);
        if (freshPreset) {
          return {
            palette: freshPreset.colors,
            activePresetId: freshPreset.id,
          };
        }
      }
    }
  } catch {
    // Fallback al preset predefinito
  }
  return { palette: DEFAULT_PRESET.colors, activePresetId: DEFAULT_PRESET.id };
}

export function createAppStore(): Store<AppState> {
  const savedTheme = loadSavedTheme();

  const store = new Store<AppState>({
    locale: loadSavedLocale(),
    activePage: parsePageFromHash({ rawHash: window.location.hash }),
    palette: savedTheme.palette,
    activePresetId: savedTheme.activePresetId,
    isThemePanelOpen: false,
    activeGalleryIndex: 0,
    isGalleryAutoPlaying: true,
    selectedStoryCategory: 'all',
    selectedStoryId: 'costumbre-negritos',
    storySearchQuery: '',
    selectedQuechuaId: 'yaku',
    selectedEventKind: 'all',
    communitySubmissions: loadSavedSubmissions(),
  });

  // Persistenza automatica di lingua, palette e memorie locali
  store.subscribe((state) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, state.locale);
      window.localStorage.setItem(
        THEME_STORAGE_KEY,
        JSON.stringify({
          palette: state.palette,
          activePresetId: state.activePresetId,
        })
      );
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
