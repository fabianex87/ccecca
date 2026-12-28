/**
 * Modello di dominio di "Ccecca".
 *
 * Concetti TypeScript utilizzati:
 * - Union types letterali (es. 'es' | 'qu') per evitare stringhe libere soggette a errori
 * - Utility types come `Readonly<...>` e `Record<K, V>`
 * - Interfacce immutabili con `readonly` per proteggere i dati da mutazioni accidentali
 */

export type Locale = 'es' | 'qu';

/** Identificativi delle viste principali del sito multi-pagina (SPA). */
export type PageId =
  | 'inicio'
  | 'lugares'
  | 'costumbres'
  | 'calendario'
  | 'quechua'
  | 'compartir';

/** Testo tradotto obbligatoriamente sia in spagnolo (`es`) sia in quechua (`qu`). */
export type LocalizedText = Readonly<Record<Locale, string>>;

export type StoryCategory = 'fiestas' | 'danzas' | 'costumbres' | 'agua' | 'gastronomia';

export interface QuechuaQuote {
  readonly text: string;
  readonly translation: LocalizedText;
}

export interface QuechuaTerm {
  readonly id: string;
  readonly word: string;
  readonly pronunciation: string;
  readonly meaning: LocalizedText;
  readonly context: LocalizedText;
}

export interface Story {
  readonly id: string;
  readonly category: StoryCategory;
  readonly title: LocalizedText;
  readonly narrator: string;
  readonly period?: string;
  readonly quechuaQuote?: QuechuaQuote;
  readonly body: LocalizedText;
}

export type PlaceCategory = 'catarata' | 'plaza' | 'patrimonio' | 'mirador';
export type SeasonWindow = 'seco' | 'lluvias' | 'todo-el-anio';
export type CautionLevel = 'bajo' | 'medio' | 'alto';

export interface Place {
  readonly id: string;
  readonly category: PlaceCategory;
  readonly name: LocalizedText;
  readonly location: string;
  readonly quechuaName?: string;
  readonly imageUrl: string;
  readonly bestSeason: SeasonWindow;
  readonly caution: CautionLevel;
  readonly description: LocalizedText;
  readonly careNotes: LocalizedText;
}

export type MonthNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type EventKind = 'fiesta' | 'faena' | 'cosecha' | 'siembra';

export interface CalendarEvent {
  readonly id: string;
  readonly month: MonthNumber;
  readonly day?: number;
  readonly kind: EventKind;
  readonly name: LocalizedText;
  readonly quechuaName?: string;
  readonly description: LocalizedText;
}

/** Memoria condivisa dal visitatore tramite il form. */
export interface CommunitySubmission {
  readonly id: string;
  readonly authorName: string;
  readonly relation: string;
  readonly category: StoryCategory;
  readonly title: string;
  readonly quechuaWord?: string;
  readonly body: string;
  readonly createdAtIso: string;
}

export interface PaletteColors {
  readonly background: string;
  readonly surface: string;
  readonly text: string;
  readonly primary: string;
  readonly secondary: string;
}

export interface ThemePreset {
  readonly id: string;
  readonly name: LocalizedText;
  readonly colors: PaletteColors;
}

/** Stato globale dell'applicazione gestito dal nostro store tipizzato. */
export interface AppState {
  readonly locale: Locale;
  readonly activePage: PageId;
  readonly palette: PaletteColors;
  readonly activePresetId: string;
  readonly isThemePanelOpen: boolean;
  readonly activeGalleryIndex: number;
  readonly isGalleryAutoPlaying: boolean;
  readonly selectedStoryCategory: StoryCategory | 'all';
  readonly selectedStoryId: string;
  readonly storySearchQuery: string;
  readonly selectedQuechuaId: string;
  readonly selectedEventKind: EventKind | 'all';
  readonly communitySubmissions: readonly CommunitySubmission[];
}
