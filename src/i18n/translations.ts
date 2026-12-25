import type {
  CautionLevel,
  EventKind,
  Locale,
  LocalizedText,
  MonthNumber,
  PlaceCategory,
  SeasonWindow,
  StoryCategory,
} from '../types/domain';

/**
 * Dizionario di traduzioni strettamente tipizzato.
 * Usando `satisfies Record<Locale, ...>` TypeScript verifica che
 * `es` e `it` abbiano ESATTAMENTE le stesse chiavi.
 */
const esTranslations = {
  brandName: 'Ccecca Viva',
  brandSubtitle: 'Valle del Sondondo · Lucanas · Ayacucho, Perú',
  navGallery: 'Galería',
  navTerritory: 'Lugares y Agua',
  navQuechua: 'Quechua',
  navStories: 'Memoria',
  navCalendar: 'Calendario',
  navContribute: 'Compartir',

  heroKicker: 'Valle del Sondondo · Quechua · Español · Italiano',
  heroTitle: 'La memoria viva, las aguas y las raíces de Ccecca.',
  heroLead:
    'Un espacio dedicado a conservar las costumbres, la lengua quechua, el patrimonio de piedra y la belleza natural de Ccecca para las familias del pueblo y los paisanos en el mundo.',
  heroPrimaryCta: 'Ver fotografías de Ccecca',
  heroSecondaryCta: 'Compartir un recuerdo',
  statPhotos: 'Fotografías del pueblo',
  statStories: 'Relatos y costumbres',
  statQuechua: 'Voces quechuas',
  statPlaces: 'Lugares emblemáticos',

  galleryTitle: 'Postales reales de Ccecca',
  gallerySubtitle:
    'Recorre la plaza central, el arco de piedra, el campanario y las vistas verdes de nuestro pueblo en el corazón del Valle del Sondondo.',
  galleryPrev: 'Foto anterior',
  galleryNext: 'Foto siguiente',
  galleryPlay: 'Reproducir',
  galleryPause: 'Pausar',

  territoryTitle: 'Cataratas, plaza, campanario y mirador',
  territorySubtitle:
    'Rincones que definen la identidad de Ccecca: cursos de agua cristalina, arquitectura tradicional en piedra y paisajes abiertos hacia el valle.',
  seasonLabel: 'Temporada recomendada',
  cautionLabel: 'Precaución',
  careNoteLabel: 'Cuidado del lugar',

  quechuaTitle: 'Voces en Quechua Chanka',
  quechuaSubtitle:
    'Palabras que sostienen la vida comunitaria en Ayacucho. Selecciona una palabra para descubrir su significado y cómo se vive en Ccecca.',
  quechuaSpotlightHint: 'Palabra destacada · Quechua Chanka',
  pronunciationLabel: 'Pronunciación aprox.',

  storiesTitle: 'Memoria oral y costumbres',
  storiesSubtitle:
    'Relatos sobre el agua, las faenas comunales, la cocina tradicional y las fiestas que unen a generaciones de cceccanos.',
  searchPlaceholder: 'Buscar por palabra, tema o narrador...',
  filterAll: 'Todos',
  noStoriesFound: 'No hay relatos que coincidan con ese filtro.',
  narratorLabel: 'Narrado por',

  calendarTitle: 'Calendario de fiestas y faenas',
  calendarSubtitle:
    'El ritmo del año en Ccecca: celebraciones tradicionales, trabajos comunales (faenas) y el ciclo de la tierra y el agua.',

  contributeTitle: 'Comparte una memoria de Ccecca',
  contributeSubtitle:
    '¿Recuerdas una canción, una receta de familia, el nombre antiguo de un camino o una anécdota de tus abuelos? Escríbela aquí para conservarla y exportarla cuando quieras.',
  contributeCardTitle: 'Tu familia guarda historia que no está en ningún libro',
  contributeCardLead:
    'Una receta, el nombre de una quebrada o una canción en quechua bastan para que las próximas generaciones no pierdan sus raíces.',
  fieldAuthor: 'Tu nombre',
  fieldAuthorPlaceholder: 'Ej. María Quispe o familia de...',
  fieldRelation: 'Vínculo con Ccecca',
  fieldRelationPlaceholder: 'Ej. Nieta en Italia / Paisano en Lima / Comunero',
  fieldCategory: 'Tema',
  fieldTitle: 'Título del recuerdo',
  fieldTitlePlaceholder: 'Ej. Cómo preparábamos la patasca en la fiesta...',
  fieldQuechua: 'Palabra o frase en quechua (opcional)',
  fieldQuechuaPlaceholder: 'Ej. Yaku, Ayni, Sumac...',
  fieldBody: 'Relato o apunte',
  fieldBodyPlaceholder: 'Cuenta los detalles: lugares, personas, época del año...',
  submitButton: 'Guardar recuerdo',
  exportButton: 'Exportar recuerdos (JSON)',
  clearLocalButton: 'Limpiar lista',
  savedSuccess: '¡Recuerdo guardado! Ya aparece en la lista inferior.',
  communityListTitle: 'Recuerdos guardados',
  communityListEmpty: 'Aún no hay recuerdos agregados desde este dispositivo. ¡Escribe el primero!',

  errAuthorShort: 'Escribe tu nombre (al menos 2 caracteres).',
  errRelationShort: 'Indica tu vínculo con Ccecca (al menos 3 caracteres).',
  errTitleShort: 'El título debe tener al menos 5 caracteres.',
  errBodyShort: 'Cuenta un poco más de detalle (al menos 20 caracteres).',

  footerNote:
    'Espacio cultural dedicado a preservar la historia, las fotografías, la lengua quechua y las costumbres vivas de Ccecca.',
  footerBuiltWith: 'Ccecca · Valle del Sondondo · Ayacucho, Perú',
} as const;

export type TranslationKey = keyof typeof esTranslations;

const itTranslations: Record<TranslationKey, string> = {
  brandName: 'Ccecca Viva',
  brandSubtitle: 'Valle del Sondondo · Lucanas · Ayacucho, Perù',
  navGallery: 'Galleria',
  navTerritory: 'Luoghi e Acqua',
  navQuechua: 'Quechua',
  navStories: 'Memoria',
  navCalendar: 'Calendario',
  navContribute: 'Condividi',

  heroKicker: 'Valle del Sondondo · Quechua · Spagnolo · Italiano',
  heroTitle: 'La memoria viva, le acque e le radici di Ccecca.',
  heroLead:
    'Uno spazio dedicato a custodire le usanze, la lingua quechua, il patrimonio in pietra e la bellezza naturale di Ccecca per le famiglie del paese e i compaesani nel mondo.',
  heroPrimaryCta: 'Guarda le foto di Ccecca',
  heroSecondaryCta: 'Condividi un ricordo',
  statPhotos: 'Fotografie del paese',
  statStories: 'Racconti e usanze',
  statQuechua: 'Voci quechua',
  statPlaces: 'Luoghi simbolo',

  galleryTitle: 'Cartoline reali di Ccecca',
  gallerySubtitle:
    'Esplora la piazza centrale, l’arco in pietra, il campanile storico e la vista verde sul nostro paese nel cuore della Valle del Sondondo.',
  galleryPrev: 'Foto precedente',
  galleryNext: 'Foto successiva',
  galleryPlay: 'Avvia',
  galleryPause: 'Pausa',

  territoryTitle: 'Cascate, piazza, campanile e mirador',
  territorySubtitle:
    'Angoli che raccontano l’identità di Ccecca: corsi d’acqua cristallina, architettura storica in pietra e panorami aperti sulla valle.',
  seasonLabel: 'Stagione consigliata',
  cautionLabel: 'Attenzione',
  careNoteLabel: 'Cura del luogo',

  quechuaTitle: 'Voci in Quechua Chanka',
  quechuaSubtitle:
    'Parole che reggono la vita comunitaria ad Ayacucho. Seleziona una parola per scoprirne il significato e come si vive a Ccecca.',
  quechuaSpotlightHint: 'Parola in evidenza · Quechua Chanka',
  pronunciationLabel: 'Pronuncia indicativa',

  storiesTitle: 'Memoria orale e usanze',
  storiesSubtitle:
    'Racconti sull’acqua, sulle faenas comunitarie, sulla cucina tradizionale e sulle feste che uniscono generazioni di famiglie di Ccecca.',
  searchPlaceholder: 'Cerca per parola, tema o narratore...',
  filterAll: 'Tutti',
  noStoriesFound: 'Nessun racconto corrisponde a questo filtro.',
  narratorLabel: 'Raccontato da',

  calendarTitle: 'Calendario di feste e faenas',
  calendarSubtitle:
    'Il ritmo dell’anno a Ccecca: celebrazioni tradizionali, lavori comunitari (faenas) e il ciclo della terra e dell’acqua.',

  contributeTitle: 'Condividi una memoria di Ccecca',
  contributeSubtitle:
    'Ricordi un canto, una ricetta di famiglia, il nome antico di un sentiero o un aneddoto dei tuoi nonni? Scrivilo qui per conservarlo ed esportarlo quando vuoi.',
  contributeCardTitle: 'La tua famiglia custodisce una storia che non sta sui libri',
  contributeCardLead:
    'Una ricetta, il nome di un sentiero o un canto in quechua bastano perché le prossime generazioni non perdano le proprie radici.',
  fieldAuthor: 'Il tuo nome',
  fieldAuthorPlaceholder: 'Es. Maria Quispe o famiglia di...',
  fieldRelation: 'Legame con Ccecca',
  fieldRelationPlaceholder: 'Es. Nipote in Italia / Compaesano a Lima / Comunero',
  fieldCategory: 'Tema',
  fieldTitle: 'Titolo del ricordo',
  fieldTitlePlaceholder: 'Es. Come preparavamo la patasca per la festa...',
  fieldQuechua: 'Parola o frase in quechua (opzionale)',
  fieldQuechuaPlaceholder: 'Es. Yaku, Ayni, Sumac...',
  fieldBody: 'Racconto o appunto',
  fieldBodyPlaceholder: 'Racconta i dettagli: luoghi, persone, periodo dell’anno...',
  submitButton: 'Salva ricordo',
  exportButton: 'Esporta ricordi (JSON)',
  clearLocalButton: 'Svuota elenco',
  savedSuccess: 'Ricordo salvato! Ora appare nell’elenco qui sotto.',
  communityListTitle: 'Ricordi salvati',
  communityListEmpty: 'Non ci sono ancora ricordi aggiunti da questo dispositivo. Scrivi il primo!',

  errAuthorShort: 'Inserisci il tuo nome (almeno 2 caratteri).',
  errRelationShort: 'Indica il tuo legame con Ccecca (almeno 3 caratteri).',
  errTitleShort: 'Il titolo deve avere almeno 5 caratteri.',
  errBodyShort: 'Aggiungi qualche dettaglio in più (almeno 20 caratteri).',

  footerNote:
    'Spazio culturale dedicato a custodire la storia, le fotografie, la lingua quechua e le usanze vive di Ccecca.',
  footerBuiltWith: 'Ccecca · Valle del Sondondo · Ayacucho, Perù',
};

const translations = {
  es: esTranslations,
  it: itTranslations,
} satisfies Record<Locale, Record<TranslationKey, string>>;

/** Restituisce una stringa UI tradotta con autocompletamento e controllo chiavi a compile-time. */
export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key];
}

/** Estrae la lingua corretta da un oggetto `LocalizedText`. */
export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const STORY_CATEGORY_LABELS: Readonly<Record<StoryCategory, LocalizedText>> = {
  costumbres: { es: 'Costumbres y Faenas', it: 'Usanze e Faenas' },
  agua: { es: 'Agua y Cataratas', it: 'Acqua e Cascate' },
  gastronomia: { es: 'Gastronomía', it: 'Gastronomia' },
  fiestas: { es: 'Fiestas y Música', it: 'Feste e Musica' },
};

export const PLACE_CATEGORY_LABELS: Readonly<Record<PlaceCategory, LocalizedText>> = {
  catarata: { es: 'Catarata / Agua', it: 'Cascata / Acqua' },
  plaza: { es: 'Plaza Central', it: 'Piazza Centrale' },
  patrimonio: { es: 'Patrimonio en piedra', it: 'Patrimonio in pietra' },
  mirador: { es: 'Mirador del Valle', it: 'Mirador della Valle' },
};

export const SEASON_LABELS: Readonly<Record<SeasonWindow, LocalizedText>> = {
  seco: { es: 'Época seca (May–Oct)', it: 'Stagione secca (Mag–Ott)' },
  lluvias: { es: 'Época de lluvias (Dic–Mar)', it: 'Stagione piogge (Dic–Mar)' },
  'todo-el-anio': { es: 'Todo el año', it: 'Tutto l’anno' },
};

export const CAUTION_LABELS: Readonly<Record<CautionLevel, LocalizedText>> = {
  bajo: { es: 'Bajo', it: 'Basso' },
  medio: { es: 'Medio', it: 'Medio' },
  alto: { es: 'Alto (resbaloso / crecidas)', it: 'Alto (scivoloso / piene)' },
};

export const EVENT_KIND_LABELS: Readonly<Record<EventKind, LocalizedText>> = {
  fiesta: { es: 'Fiesta', it: 'Festa' },
  faena: { es: 'Faena comunal', it: 'Faena comunitaria' },
  cosecha: { es: 'Cosecha', it: 'Raccolto' },
  siembra: { es: 'Siembra', it: 'Semina' },
};

export const MONTH_LABELS: Readonly<Record<MonthNumber, LocalizedText>> = {
  1: { es: 'Enero', it: 'Gennaio' },
  2: { es: 'Febrero', it: 'Febbraio' },
  3: { es: 'Marzo', it: 'Marzo' },
  4: { es: 'Abril', it: 'Aprile' },
  5: { es: 'Mayo', it: 'Maggio' },
  6: { es: 'Junio', it: 'Giugno' },
  7: { es: 'Julio', it: 'Luglio' },
  8: { es: 'Agosto', it: 'Agosto' },
  9: { es: 'Septiembre', it: 'Settembre' },
  10: { es: 'Octubre', it: 'Ottobre' },
  11: { es: 'Noviembre', it: 'Novembre' },
  12: { es: 'Diciembre', it: 'Dicembre' },
};
