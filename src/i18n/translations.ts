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

const esTranslations = {
  brandName: 'Ccecca Viva',
  brandSubtitle: 'Valle del Sondondo · Lucanas · Ayacucho, Perú',
  navTerritory: 'Lugares emblemáticos',
  navQuechua: 'Quechua',
  navStories: 'Costumbres',
  navCalendar: 'Calendario',
  navContribute: 'Compartir',

  heroKicker: 'Valle del Sondondo · Quechua · Español · Italiano',
  heroTitle: 'Costumbres, fiestas, aguas y raíces vivas de Ccecca.',
  heroLead:
    'Un hogar digital para celebrar las danzas tradicionales, la lengua quechua, las fiestas del pueblo, las cataratas y los lugares emblemáticos de Ccecca.',
  heroPrimaryCta: 'Descubrir costumbres',
  heroSecondaryCta: 'Ver calendario de fiestas',
  heroCardPlaces: 'Plaza, campanario y cataratas',
  heroCardCustoms: 'Negritos, Yunza, Tijeras y más',
  heroCardCalendar: 'Fiestas y faenas del año',
  heroCardQuechua: 'Voces vivas de Ayacucho',

  galleryPrev: 'Foto anterior',
  galleryNext: 'Foto siguiente',
  galleryPlay: 'Reproducir',
  galleryPause: 'Pausar',

  territoryTitle: 'Lugares emblemáticos de Ccecca',
  territorySubtitle:
    'Recorre en fotografías la plaza central, el arco y campanario de piedra, las vistas del valle y las cataratas, con su temporada ideal y recomendaciones de cuidado.',
  seasonLabel: 'Temporada recomendada',
  cautionLabel: 'Precaución',
  careNoteLabel: 'Cuidado del lugar',

  quechuaTitle: 'Voces en Quechua Chanka',
  quechuaSubtitle:
    'Palabras que sostienen la vida comunitaria en Ayacucho. Selecciona una palabra para descubrir su significado y cómo se vive en Ccecca.',
  quechuaSpotlightHint: 'Palabra destacada · Quechua Chanka',
  pronunciationLabel: 'Pronunciación aprox.',

  storiesTitle: 'Costumbres, danzas y tradiciones de Ccecca',
  storiesSubtitle:
    'Desde la Fiesta de Negritos, Bajada de Reyes y Pastores y Hualyas hasta los Carnavales con Yunza, el Pipolo y los Danzantes de Tijeras.',
  searchPlaceholder: 'Buscar costumbre, danza o fiesta...',
  filterAll: 'Todas',
  noStoriesFound: 'No hay costumbres que coincidan con ese filtro.',
  narratorLabel: 'Tradición',
  customsCountLabel: 'tradiciones',
  customsPrev: 'Anterior',
  customsNext: 'Siguiente',

  calendarTitle: 'Calendario de fiestas y faenas',
  calendarSubtitle:
    'El ritmo del año en Ccecca: Bajada de Reyes, Carnavales con Yunza y Pipolo, cosecha, Fiesta del Agua con Danzantes de Tijeras y Fiesta de Negritos.',

  contributeTitle: 'Comparte una memoria de Ccecca',
  contributeSubtitle:
    '¿Recuerdas una canción, una anécdota de los Carnavales, un paso de los Pastores o una receta familiar? Escríbela aquí para conservarla y exportarla cuando quieras.',
  contributeCardTitle: 'Tu familia guarda historia que no está en ningún libro',
  contributeCardLead:
    'Una receta, el nombre de una quebrada o una copla de carnaval bastan para que las próximas generaciones no pierdan sus raíces.',
  fieldAuthor: 'Tu nombre',
  fieldAuthorPlaceholder: 'Ej. María Quispe o familia de...',
  fieldRelation: 'Vínculo con Ccecca',
  fieldRelationPlaceholder: 'Ej. Nieta en Italia / Paisano en Lima / Comunero',
  fieldCategory: 'Tema',
  fieldTitle: 'Título del recuerdo',
  fieldTitlePlaceholder: 'Ej. Los Carnavales con Yunza en la plaza...',
  fieldQuechua: 'Palabra o frase en quechua (opcional)',
  fieldQuechuaPlaceholder: 'Ej. Yaku, Ayni, Pukllay...',
  fieldBody: 'Relato o apunte',
  fieldBodyPlaceholder: 'Cuenta los detalles: música, lugares, personas, época del año...',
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
    'Espacio cultural dedicado a preservar las costumbres, fiestas tradicionales, fotografías, lengua quechua y memoria viva de Ccecca.',
  footerBuiltWith: 'Ccecca · Valle del Sondondo · Ayacucho, Perú',

  themeButton: 'Colores',
  themeTitle: 'Paleta de 5 colores',
  themeSubtitle: 'Elige una combinación o ajusta los 5 colores en vivo para toda la web.',
  themePresetsLabel: 'Paletas listas',
  themeCustomLabel: 'Personaliza los 5 colores',
  themeBg: 'Fondo',
  themeSurface: 'Tarjetas',
  themeText: 'Texto',
  themePrimary: 'Acento 1',
  themeSecondary: 'Acento 2',
  themeCopyCss: 'Copiar CSS',
  themeCopied: '¡Copiado!',
  themeReset: 'Restablecer',
  themeClose: 'Cerrar panel de colores',
} as const;

export type TranslationKey = keyof typeof esTranslations;

const itTranslations: Record<TranslationKey, string> = {
  brandName: 'Ccecca Viva',
  brandSubtitle: 'Valle del Sondondo · Lucanas · Ayacucho, Perù',
  navTerritory: 'Luoghi emblematici',
  navQuechua: 'Quechua',
  navStories: 'Usanze',
  navCalendar: 'Calendario',
  navContribute: 'Condividi',

  heroKicker: 'Valle del Sondondo · Quechua · Spagnolo · Italiano',
  heroTitle: 'Usanze, feste, acque e radici vive di Ccecca.',
  heroLead:
    'Una casa digitale per celebrare le danze tradizionali, la lingua quechua, le feste del paese, le cascate e i luoghi emblematici di Ccecca.',
  heroPrimaryCta: 'Scopri le usanze',
  heroSecondaryCta: 'Vedi calendario feste',
  heroCardPlaces: 'Piazza, campanile e cascate',
  heroCardCustoms: 'Negritos, Yunza, Tijeras e altro',
  heroCardCalendar: 'Feste e faenas dell’anno',
  heroCardQuechua: 'Voci vive di Ayacucho',

  galleryPrev: 'Foto precedente',
  galleryNext: 'Foto successiva',
  galleryPlay: 'Avvia',
  galleryPause: 'Pausa',

  territoryTitle: 'Luoghi emblematici di Ccecca',
  territorySubtitle:
    'Esplora in fotografia la piazza centrale, l’arco e il campanile in pietra, i panorami sulla valle e le cascate, con la stagione consigliata e le note di cura.',
  seasonLabel: 'Stagione consigliata',
  cautionLabel: 'Attenzione',
  careNoteLabel: 'Cura del luogo',

  quechuaTitle: 'Voci in Quechua Chanka',
  quechuaSubtitle:
    'Parole che reggono la vita comunitaria ad Ayacucho. Seleziona una parola per scoprirne il significato e come si vive a Ccecca.',
  quechuaSpotlightHint: 'Parola in evidenza · Quechua Chanka',
  pronunciationLabel: 'Pronuncia indicativa',

  storiesTitle: 'Usanze, danze e tradizioni di Ccecca',
  storiesSubtitle:
    'Dalla Fiesta de Negritos, Bajada de Reyes e Pastores y Hualyas fino ai Carnavales con Yunza, il Pipolo e i Danzantes de Tijeras.',
  searchPlaceholder: 'Cerca usanza, danza o festa...',
  filterAll: 'Tutte',
  noStoriesFound: 'Nessuna usanza corrisponde a questo filtro.',
  narratorLabel: 'Tradizione',
  customsCountLabel: 'tradizioni',
  customsPrev: 'Precedente',
  customsNext: 'Successiva',

  calendarTitle: 'Calendario di feste e faenas',
  calendarSubtitle:
    'Il ritmo dell’anno a Ccecca: Bajada de Reyes, Carnavales con Yunza e Pipolo, raccolto, Festa dell’Acqua con Danzantes de Tijeras e Fiesta de Negritos.',

  contributeTitle: 'Condividi una memoria di Ccecca',
  contributeSubtitle:
    'Ricordi un canto, un aneddoto dei Carnavales, una danza dei Pastores o una ricetta di famiglia? Scrivilo qui per conservarlo ed esportarlo quando vuoi.',
  contributeCardTitle: 'La tua famiglia custodisce una storia che non sta sui libri',
  contributeCardLead:
    'Una ricetta, il nome di un sentiero o un canto di carnevale bastano perché le prossime generazioni non perdano le proprie radici.',
  fieldAuthor: 'Il tuo nome',
  fieldAuthorPlaceholder: 'Es. Maria Quispe o famiglia di...',
  fieldRelation: 'Legame con Ccecca',
  fieldRelationPlaceholder: 'Es. Nipote in Italia / Compaesano a Lima / Comunero',
  fieldCategory: 'Tema',
  fieldTitle: 'Titolo del ricordo',
  fieldTitlePlaceholder: 'Es. I Carnavales con Yunza in piazza...',
  fieldQuechua: 'Parola o frase in quechua (opzionale)',
  fieldQuechuaPlaceholder: 'Es. Yaku, Ayni, Pukllay...',
  fieldBody: 'Racconto o appunto',
  fieldBodyPlaceholder: 'Racconta i dettagli: musica, luoghi, persone, periodo dell’anno...',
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
    'Spazio culturale dedicato a custodire le usanze, le feste tradizionali, le fotografie, la lingua quechua e la memoria viva di Ccecca.',
  footerBuiltWith: 'Ccecca · Valle del Sondondo · Ayacucho, Perù',

  themeButton: 'Colori',
  themeTitle: 'Palette a 5 colori',
  themeSubtitle: 'Scegli una palette pronta o modifica i 5 colori dal vivo su tutto il sito.',
  themePresetsLabel: 'Palette pronte',
  themeCustomLabel: 'Personalizza i 5 colori',
  themeBg: 'Sfondo',
  themeSurface: 'Card',
  themeText: 'Testo',
  themePrimary: 'Accento 1',
  themeSecondary: 'Accento 2',
  themeCopyCss: 'Copia CSS',
  themeCopied: 'Copiato!',
  themeReset: 'Ripristina',
  themeClose: 'Chiudi pannello colori',
};

const translations = {
  es: esTranslations,
  it: itTranslations,
} satisfies Record<Locale, Record<TranslationKey, string>>;

export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key];
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const STORY_CATEGORY_LABELS: Readonly<Record<StoryCategory, LocalizedText>> = {
  fiestas: { es: 'Fiestas tradicionales', it: 'Feste tradizionali' },
  danzas: { es: 'Danzas y Música', it: 'Danze e Musica' },
  costumbres: { es: 'Faenas y Ayni', it: 'Faenas e Ayni' },
  agua: { es: 'Agua y Cataratas', it: 'Acqua e Cascate' },
  gastronomia: { es: 'Gastronomía', it: 'Gastronomia' },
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
