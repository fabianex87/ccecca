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
  brandName: 'Ccecca',
  brandSubtitle: 'Valle del Sondondo · Lucanas · Ayacucho, Perú',
  navTerritory: 'Lugares emblemáticos',
  navQuechua: 'Quechua',
  navStories: 'Costumbres',
  navCalendar: 'Calendario',
  navContribute: 'Compartir',

  heroKicker: 'Valle del Sondondo · Runasimi (Quechua) · Español',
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
    'Las fechas que marcan el año en Ccecca: Bajada de Reyes (6 de enero), Carnavales con Yunza y Pipolo, San Pedro y San Pablo (29 de junio), Fiesta del Agua y San Isidro Labrador (3 de septiembre).',

  contributeTitle: 'Comparte una memoria de Ccecca',
  contributeSubtitle:
    '¿Recuerdas una canción, una anécdota de los Carnavales, un paso de los Pastores o una receta familiar? Escríbela aquí para conservarla y exportarla cuando quieras.',
  contributeCardTitle: 'Tu familia guarda historia que no está en ningún libro',
  contributeCardLead:
    'Una receta, el nombre de una quebrada o una copla de carnaval bastan para que las próximas generaciones no pierdan sus raíces.',
  fieldAuthor: 'Tu nombre',
  fieldAuthorPlaceholder: 'Ej. María Quispe o familia de...',
  fieldRelation: 'Vínculo con Ccecca',
  fieldRelationPlaceholder: 'Ej. Nieta en el exterior / Paisano en Lima / Comunero',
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

/**
 * Traduzione in Quechua Chanka (Runasimi di Ayacucho, codice ISO 639-1 `qu`).
 * Puoi perfezionare liberamente qualsiasi frase locale insieme agli anziani di Ccecca.
 */
const quTranslations: Record<TranslationKey, string> = {
  brandName: 'Kawsachkaq Ccecca',
  brandSubtitle: 'Sondondo Qichwa · Lucanas · Ayakuchu, Piruw',
  navTerritory: 'Llaqta Chiqankuna',
  navQuechua: 'Runasimi',
  navStories: 'Kawsayninchik',
  navCalendar: 'Wata Raymikuna',
  navContribute: 'Willariy',

  heroKicker: 'Sondondo Qichwa · Runasimi (Quechua) · Kastillanu',
  heroTitle: 'Ccecca llaqtanchikpa kawsaynin, rayminkuna, yakunpas.',
  heroLead:
    'Kaypi waqaychanchik Ccecca llaqtapa tusuykunata, runasimita, raymikunata, paqchakunata hinallataq ñawpaq rumi wasikunata llapa ayllukunapaq.',
  heroPrimaryCta: 'Kawsayninchikta qaway',
  heroSecondaryCta: 'Wata raymikunata qaway',
  heroCardPlaces: 'Hatun Pampa, kampanaryu, paqchakunapas',
  heroCardCustoms: 'Negritos, Yunza, Danzaq, hukkunapas',
  heroCardCalendar: 'Wata raymikuna, minkakunapas',
  heroCardQuechua: 'Ayakuchu runasimipa rimaynin',

  galleryPrev: 'Ñawpaq rikchay',
  galleryNext: 'Qatiq rikchay',
  galleryPlay: 'Purichiy',
  galleryPause: 'Sayachiy',

  territoryTitle: 'Ccecca llaqtapa sumaq chiqankuna',
  territorySubtitle:
    'Rikchaykunapi qaway Hatun Pampata, rumi punkuta, kampanaryuta, qichwa qawanata hinallataq paqchakunata, allin pachanwan kuyayninwan.',
  seasonLabel: 'Allin pacha',
  cautionLabel: 'Taktakuy / Yuyaywan',
  careNoteLabel: 'Llaqtata kuyay',

  quechuaTitle: 'Chanka Runasimipa Rimayninkuna',
  quechuaSubtitle:
    'Ayakuchu ayllukunapa kawsayninta kallpachaq simikuna. Huk simita akllay imayna kasqanta yachanaykipaq.',
  quechuaSpotlightHint: 'Akllasqa simi · Chanka Runasimi',
  pronunciationLabel: 'Rimarinapaq',

  storiesTitle: 'Ccecca llaqtapa kawsaynin, tusuynin, rayminkunapas',
  storiesSubtitle:
    'Fiesta de Negritos, Bajada de Reyes, Pastores y Hualyas, Carnavales con Yunza, Pipolo hinallataq Danzantes de Tijeras (Danzaq).',
  searchPlaceholder: 'Raymita, tusuyta utaq kawsayta maskay...',
  filterAll: 'Llapan',
  noStoriesFound: 'Manam kanchu chay maskasqayki kawsay.',
  narratorLabel: 'Kawsay / Ayllu',
  customsCountLabel: 'kawsaykuna',
  customsPrev: 'Ñawpaq',
  customsNext: 'Qatiq',

  calendarTitle: 'Wata raymikuna, minkakunapas',
  calendarSubtitle:
    'Ccecca llaqtapa hatun p’unchawninkuna: Bajada de Reyes (6 Kamay Killa), Pukllay Yunzawan Pipolowan, San Pedro y San Pablo (29 Inti Raymi), Yarqa Aspiy, hinallataq San Isidro Labrador (3 Quya Raymi).',

  contributeTitle: 'Ccecca llaqtamanta yuyayniykita willariy',
  contributeSubtitle:
    '¿Yuyankichu huk takita, pukllay willakuyta, awiluykikunapa mikuy ruwayninta utaq ñawpaq ñanpa sutinta? Kaypi qillqay waqaychanaykipaq.',
  contributeCardTitle: 'Aylluykiqa mana qillqasqa hatun yuyaytam waqaychan',
  contributeCardLead:
    'Huk miski mikuy, huk wayqupa sutin utaq pukllay takiqa qatiq miraykuna mana qunqanankupaqmi kawsachin.',
  fieldAuthor: 'Sutiyki',
  fieldAuthorPlaceholder: 'Qillqay: María Quispe utaq aylluyki...',
  fieldRelation: 'Cceccawan tupayniyki',
  fieldRelationPlaceholder: 'Qillqay: Willkan / Limapi llaqtamasi / Ayllumasi',
  fieldCategory: 'Imamanta',
  fieldTitle: 'Yuyaypa sutin',
  fieldTitlePlaceholder: 'Qillqay: Hatun Pampapi Pukllay Yunzawan...',
  fieldQuechua: 'Runasimi simi utaq rimay (munaspaqa)',
  fieldQuechuaPlaceholder: 'Qillqay: Yaku, Ayni, Pukllay...',
  fieldBody: 'Willakuy',
  fieldBodyPlaceholder: 'Allinta willariy: taki, chiqan, runakuna, ima killapi...',
  submitButton: 'Yuyayta waqaychay',
  exportButton: 'Yuyaykunata urquy (JSON)',
  clearLocalButton: 'Pichay',
  savedSuccess: '¡Yuyayniyki waqaychasqañam! Uraypi rikukunñam.',
  communityListTitle: 'Waqaychasqa yuyaykuna',
  communityListEmpty: 'Manaraqmi kanchu qillqasqa yuyaykuna. ¡Ñawpaqta qillqariy!',

  errAuthorShort: 'Sutiykita qillqay (2 qillqamanta aswanta).',
  errRelationShort: 'Cceccawan tupayniykita willay (3 qillqamanta aswanta).',
  errTitleShort: 'Yuyaypa sutinqa 5 qillqamanta aswan kanan.',
  errBodyShort: 'Aswanta willariy (20 qillqamanta aswanta).',

  footerNote:
    'Ccecca llaqtapa kawsayninta, rayminkunata, rikchayninkunata hinallataq runasiminta waqaychanapaq wasi.',
  footerBuiltWith: 'Ccecca · Sondondo Qichwa · Ayakuchu, Piruw',

  themeButton: 'Llimpikuna',
  themeTitle: 'Pichqa llimpi akllana',
  themeSubtitle: 'Huk llimpi huñuta akllay utaq pichqa llimpikunata munayniykiman tikray.',
  themePresetsLabel: 'Allichasqa llimpikuna',
  themeCustomLabel: 'Pichqa llimpikunata tikray',
  themeBg: 'Pampa',
  themeSurface: 'Rapikuna',
  themeText: 'Qillqa',
  themePrimary: 'Llimpi 1',
  themeSecondary: 'Llimpi 2',
  themeCopyCss: 'CSS qillqata apay',
  themeCopied: '¡Apasqañam!',
  themeReset: 'Ñawpaqman kutichiy',
  themeClose: 'Llimpi qawanata wichqay',
};

const translations = {
  es: esTranslations,
  qu: quTranslations,
} satisfies Record<Locale, Record<TranslationKey, string>>;

export function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key];
}

export function pickText(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export const STORY_CATEGORY_LABELS: Readonly<Record<StoryCategory, LocalizedText>> = {
  fiestas: { es: 'Fiestas tradicionales', qu: 'Llaqta Raymikuna' },
  danzas: { es: 'Danzas y Música', qu: 'Tusuykuna, Takikunapas' },
  costumbres: { es: 'Faenas y Ayni', qu: 'Minka, Aynipas' },
  agua: { es: 'Agua y Cataratas', qu: 'Yaku, Paqchakunapas' },
  gastronomia: { es: 'Gastronomía', qu: 'Miski Mikuykuna' },
};

export const PLACE_CATEGORY_LABELS: Readonly<Record<PlaceCategory, LocalizedText>> = {
  catarata: { es: 'Catarata / Agua', qu: 'Paqcha / Yaku' },
  plaza: { es: 'Plaza Central', qu: 'Hatun Pampa' },
  patrimonio: { es: 'Patrimonio en piedra', qu: 'Ñawpaq Rumi Wasi' },
  mirador: { es: 'Mirador del Valle', qu: 'Qichwa Qhawana' },
};

export const SEASON_LABELS: Readonly<Record<SeasonWindow, LocalizedText>> = {
  seco: { es: 'Época seca (May–Oct)', qu: 'Chaki pacha (May–Ukt)' },
  lluvias: { es: 'Época de lluvias (Dic–Mar)', qu: 'Para pacha (Tis–Mar)' },
  'todo-el-anio': { es: 'Todo el año', qu: 'Tukuy wata' },
};

export const CAUTION_LABELS: Readonly<Record<CautionLevel, LocalizedText>> = {
  bajo: { es: 'Bajo', qu: 'Allillanmi' },
  medio: { es: 'Medio', qu: 'Yuyaywan' },
  alto: { es: 'Alto (resbaloso / crecidas)', qu: 'Hatun (lluchka / mayu huntay)' },
};

export const EVENT_KIND_LABELS: Readonly<Record<EventKind, LocalizedText>> = {
  fiesta: { es: 'Fiesta', qu: 'Raymi' },
  faena: { es: 'Faena comunal', qu: 'Minka / Faena' },
  cosecha: { es: 'Cosecha', qu: 'Aymuray' },
  siembra: { es: 'Siembra', qu: 'Tarpuy' },
};

export const MONTH_LABELS: Readonly<Record<MonthNumber, LocalizedText>> = {
  1: { es: 'Enero', qu: 'Kamay Killa' },
  2: { es: 'Febrero', qu: 'Hatun Pukllay' },
  3: { es: 'Marzo', qu: 'Pawqar Waray' },
  4: { es: 'Abril', qu: 'Ayriway' },
  5: { es: 'Mayo', qu: 'Aymuray' },
  6: { es: 'Junio', qu: 'Inti Raymi' },
  7: { es: 'Julio', qu: 'Anta Sitwa' },
  8: { es: 'Agosto', qu: 'Yarqa Aspiy' },
  9: { es: 'Septiembre', qu: 'Quya Raymi' },
  10: { es: 'Octubre', qu: 'Tarpuy Killa' },
  11: { es: 'Noviembre', qu: 'Aya Marqay' },
  12: { es: 'Diciembre', qu: 'Qhapaq Raymi' },
};
