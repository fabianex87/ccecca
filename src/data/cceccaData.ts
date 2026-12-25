import type {
  CalendarEvent,
  GalleryPhoto,
  Place,
  QuechuaTerm,
  Story,
} from '../types/domain';

export const GALLERY_PHOTOS: readonly GalleryPhoto[] = [
  {
    id: 'photo-plaza',
    imageUrl: '/images/ccecca-plaza.jpg',
    location: 'Plaza Central · Ccecca',
    title: {
      es: 'La Plaza Central bajo el cielo andino',
      it: 'La Piazza Centrale sotto il cielo andino',
    },
    caption: {
      es: 'Jardines rodeados de piedra, pinos erguidos al centro y al fondo el campanario histórico con las montañas de Ayacucho.',
      it: 'Giardini bordati in pietra, gli alti alberi al centro e sullo sfondo il campanile storico incorniciato dalle montagne di Ayacucho.',
    },
  },
  {
    id: 'photo-panoramica',
    imageUrl: '/images/ccecca-panoramica.jpg',
    location: 'Vista panorámica · Valle del Sondondo',
    title: {
      es: 'Ccecca abrazada por el verde del valle',
      it: 'Ccecca abbracciata dal verde della valle',
    },
    caption: {
      es: 'Techos de teja, chacras fértiles y árboles que miran hacia las quebradas y horizontes del Valle del Sondondo.',
      it: 'Tetti in tegole, campi fertili e vegetazione che si affacciano sulle valli profonde del Sondondo.',
    },
  },
  {
    id: 'photo-arco',
    imageUrl: '/images/ccecca-arco.jpg',
    location: 'Atrio y portada histórica · Ccecca',
    title: {
      es: 'El arco de piedra y la muralla del templo',
      it: 'L’arco in pietra e le mura storiche della chiesa',
    },
    caption: {
      es: 'Portada tallada en piedra tradicional que marca la entrada al conjunto histórico y al campanario del pueblo.',
      it: 'Portale scolpito in pietra tradizionale che apre l’accesso al complesso storico e al campanile del paese.',
    },
  },
  {
    id: 'photo-campanario',
    imageUrl: '/images/ccecca-campanario.jpg',
    location: 'Campanario histórico · Ccecca',
    title: {
      es: 'El campanario de piedra y su escalinata exterior',
      it: 'Il campanile in pietra con la scalinata esterna',
    },
    caption: {
      es: 'Testigo silencioso de generaciones, fiestas patronales y encuentros comunitarios en lo alto de Lucanas.',
      it: 'Testimone silenzioso di generazioni, feste patronali e incontri comunitari nel cuore di Lucanas.',
    },
  },
];

export const QUECHUA_TERMS: readonly QuechuaTerm[] = [
  {
    id: 'yaku',
    word: 'Yaku',
    pronunciation: 'ya-ku',
    meaning: {
      es: 'Agua (fuente de vida y riego)',
      it: 'Acqua (fonte di vita e irrigazione)',
    },
    context: {
      es: 'En la sierra ayacuchana el agua no es solo un recurso: se respeta y se cuida colectivamente en acequias y cataratas.',
      it: 'Nella sierra di Ayacucho l’acqua non è solo una risorsa: si rispetta e si custodisce insieme tra canali e cascate.',
    },
  },
  {
    id: 'ayni',
    word: 'Ayni',
    pronunciation: 'ai-ni',
    meaning: {
      es: 'Reciprocidad: hoy por ti, mañana por mí',
      it: 'Reciprocità: oggi per te, domani per me',
    },
    context: {
      es: 'Principio andino de ayuda mutua entre familias en cosechas, techados y momentos importantes.',
      it: 'Principio andino di aiuto reciproco tra famiglie nei raccolti, nella costruzione e nei momenti chiave.',
    },
  },
  {
    id: 'minka',
    word: 'Minka',
    pronunciation: 'min-ka',
    meaning: {
      es: 'Trabajo comunitario en favor del pueblo',
      it: 'Lavoro comunitario a beneficio del paese',
    },
    context: {
      es: 'Junto a las faenas, permite mantener caminos, acequias, la plaza y espacios comunes.',
      it: 'Insieme alle faenas, permette di curare sentieri, canali d’acqua, la piazza e gli spazi comuni.',
    },
  },
  {
    id: 'yarqa-aspiy',
    word: 'Yarqa Aspiy',
    pronunciation: 'yar-qa as-pi',
    meaning: {
      es: 'Limpieza de acequias / Fiesta del Agua',
      it: 'Pulizia dei canali / Festa dell’Acqua',
    },
    context: {
      es: 'Tradición emblemática de Ayacucho donde la comunidad limpia los canales de agua entre música, flores y agradecimiento.',
      it: 'Tradizione emblematica di Ayacucho in cui la comunità pulisce i canali irrigui tra musica, fiori e gratitudine.',
    },
  },
  {
    id: 'apu',
    word: 'Apu',
    pronunciation: 'a-pu',
    meaning: {
      es: 'Montaña protectora / espíritu de los cerros',
      it: 'Montagna protettrice / spirito delle vette',
    },
    context: {
      es: 'Los cerros que rodean el valle guardan las nacientes de agua y orientan la geografía sagrada local.',
      it: 'Le montagne che circondano la valle custodiscono le sorgenti d’acqua e orientano la geografia locale.',
    },
  },
  {
    id: 'kawsay',
    word: 'Kawsay',
    pronunciation: 'kau-sai',
    meaning: {
      es: 'Vida, vivir en armonía, sustento',
      it: 'Vita, vivere in armonia, sostentamento',
    },
    context: {
      es: 'Resume el buen vivir andino: comunidad unida, tierra fértil y memoria viva.',
      it: 'Riassume il buon vivere andino: comunità unita, terra fertile e memoria viva.',
    },
  },
];

export const STORIES: readonly Story[] = [
  {
    id: 'story-agua-cataratas',
    category: 'agua',
    title: {
      es: 'El sonido del agua que baja por las cataratas',
      it: 'Il suono dell’acqua che scende dalle cascate',
    },
    narrator: 'Memoria de los mayores',
    period: 'Tradición oral',
    quechuaQuote: {
      text: 'Yakuqa kawsaymi.',
      translation: {
        es: 'El agua es vida.',
        it: 'L’acqua è vita.',
      },
    },
    body: {
      es: 'Cuando llegan las lluvias, las caídas de agua crecen y se escuchan desde lejos. Los mayores siempre enseñan por dónde cruzar y cómo cuidar el cauce limpio que riega las chacras del pueblo.',
      it: 'Quando arrivano le piogge, le cascate crescono e si sentono da lontano. Gli anziani insegnano sempre dove attraversare e come mantenere pulito il corso d’acqua che irriga i campi del paese.',
    },
  },
  {
    id: 'story-faena-plaza',
    category: 'costumbres',
    title: {
      es: 'Las faenas del pueblo y el trabajo en Ayni',
      it: 'Le faenas del paese e il lavoro in Ayni',
    },
    narrator: 'Comunidad de Ccecca',
    period: 'Costumbre viva',
    quechuaQuote: {
      text: 'Huk umallawan, huk sunqullawan.',
      translation: {
        es: 'Con una sola mente y un solo corazón.',
        it: 'Con una sola mente e un solo cuore.',
      },
    },
    body: {
      es: 'Antes de cada fiesta o al terminar las lluvias, todos se reúnen con herramientas para arreglar los caminos, limpiar acequias y cuidar la plaza. Al final se comparte comida caliente y chicha.',
      it: 'Prima di ogni festa o al termine delle piogge, tutti si ritrovano con gli attrezzi per sistemare i sentieri, pulire i canali e curare la piazza. Alla fine si condivide cibo caldo e chicha.',
    },
  },
  {
    id: 'story-cocina-abuela',
    category: 'gastronomia',
    title: {
      es: 'Fogón de leña: mote, queso fresco y sopas de altura',
      it: 'Fuoco a legna: mote, formaggio fresco e zuppe d’alta quota',
    },
    narrator: 'Cocina de las abuelas',
    period: 'Sabores del valle',
    body: {
      es: 'El aroma del fogón temprano, el mote recién hervido, los quesos del valle, las papas nativas y las hierbas aromáticas de la sierra son el corazón de cada reunión familiar en Ccecca.',
      it: 'Il profumo della legna al mattino, il mote appena cotto, i formaggi della valle, le patate native e le erbe aromatiche andine sono il cuore di ogni incontro in famiglia a Ccecca.',
    },
  },
  {
    id: 'story-musica-fiesta',
    category: 'fiestas',
    title: {
      es: 'Cantos, arpa, violín y reencuentro de los paisanos',
      it: 'Canti, arpa, violino e ritorno dei compaesani',
    },
    narrator: 'Familias y paisanos',
    period: 'Fiestas anuales',
    body: {
      es: 'Las celebraciones del pueblo son el momento en que quienes viven en Lima o en el extranjero regresan a Ccecca para bailar, cantar y reencontrarse alrededor de la plaza.',
      it: 'Le celebrazioni del paese sono il momento in cui chi vive a Lima o all’estero torna a Ccecca per ballare, cantare e ritrovarsi intorno alla piazza.',
    },
  },
];

export const PLACES: readonly Place[] = [
  {
    id: 'place-cataratas',
    category: 'catarata',
    name: 'Cataratas y cursos de agua de Ccecca',
    quechuaName: 'Paqcha / Yaku',
    imageUrl: '/images/catarata-ccecca.jpg',
    bestSeason: 'seco',
    caution: 'alto',
    description: {
      es: 'Caídas de agua naturales que alimentan el paisaje y la vida agrícola del pueblo. En época de lluvias aumentan notablemente su caudal.',
      it: 'Cascate naturali che alimentano il paesaggio e la vita agricola del paese. Nella stagione delle piogge la portata aumenta sensibilmente.',
    },
    careNotes: {
      es: 'Respetar siempre la limpieza del agua, caminar con calzado firme y extremar cuidado en los tramos húmedos o resbalosos.',
      it: 'Rispettare sempre la pulizia dell’acqua, camminare con scarpe adatte e prestare massima attenzione nei tratti umidi o scivolosi.',
    },
  },
  {
    id: 'place-plaza',
    category: 'plaza',
    name: 'Plaza Central de Ccecca',
    quechuaName: 'Hatun Pampa',
    imageUrl: '/images/ccecca-plaza.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Corazón de la vida social, reuniones y celebraciones del pueblo, rodeada por jardines de piedra, árboles altos y las montañas del valle.',
      it: 'Cuore della vita sociale, degli incontri e delle feste del paese, circondata da aiuole in pietra, alberi alti e le montagne della valle.',
    },
    careNotes: {
      es: 'Espacio de encuentro para todas las generaciones: cuidar los jardines, bancos y mantener limpia la plaza.',
      it: 'Spazio di ritrovo per tutte le generazioni: prendersi cura dei giardini, delle panchine e mantenere pulita la piazza.',
    },
  },
  {
    id: 'place-campanario',
    category: 'patrimonio',
    name: 'Arco de piedra y Campanario histórico',
    quechuaName: 'Rumi Punku',
    imageUrl: '/images/ccecca-arco.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Conjunto arquitectónico emblemático de piedra labrada con su arco principal, muralla y campanario con escalinata exterior.',
      it: 'Complesso architettonico simbolico in pietra lavorata con il suo arco principale, le mura e il campanile con scalinata esterna.',
    },
    careNotes: {
      es: 'Patrimonio histórico de la comunidad: admirar y fotografiar con respeto sin alterar las piedras antiguas.',
      it: 'Patrimonio storico della comunità: ammirare e fotografare con rispetto senza alterare le pietre antiche.',
    },
  },
  {
    id: 'place-mirador',
    category: 'mirador',
    name: 'Vistas al Valle del Sondondo',
    quechuaName: 'Qhawana',
    imageUrl: '/images/mirador-valle.jpg',
    bestSeason: 'seco',
    caution: 'medio',
    description: {
      es: 'Puntos altos desde donde se contemplan los andenes, el verdor del pueblo y el recorrido de las quebradas ayacuchanas.',
      it: 'Punti panoramici da cui ammirare i terrazzamenti, il verde del paese e il profilo delle vallate di Ayacucho.',
    },
    careNotes: {
      es: 'Ideal al amanecer o al atardecer; llevar abrigo por el viento de altura y agua para la caminata.',
      it: 'Ideale all’alba o al tramonto; portare una giacca per il vento d’alta quota e acqua per la camminata.',
    },
  },
];

export const CALENDAR_EVENTS: readonly CalendarEvent[] = [
  {
    id: 'evt-lluvias-carnaval',
    month: 2,
    kind: 'fiesta',
    name: {
      es: 'Carnavales andinos y cantos de lluvia',
      it: 'Carnevale andino e canti della stagione delle piogge',
    },
    quechuaName: 'Pukllay',
    description: {
      es: 'Tiempo de verdor en el valle, música tradicional, serpentinas y encuentro familiar alrededor de la plaza.',
      it: 'Periodo di verde intenso nella valle, musica tradizionale, colori e incontri familiari intorno alla piazza.',
    },
  },
  {
    id: 'evt-cosecha',
    month: 5,
    kind: 'cosecha',
    name: {
      es: 'Cosecha de maíz, papa y granos andinos',
      it: 'Raccolto di mais, patate e cereali andini',
    },
    quechuaName: 'Aymuray',
    description: {
      es: 'Meses de cosecha colectiva en ayni y preparación de alimentos conservados para el resto del año.',
      it: 'Mesi di raccolto collettivo in ayni e preparazione delle scorte alimentari per il resto dell’anno.',
    },
  },
  {
    id: 'evt-fiesta-agua',
    month: 8,
    kind: 'faena',
    name: {
      es: 'Limpieza de acequias y Fiesta del Agua',
      it: 'Pulizia dei canali e Festa dell’Acqua',
    },
    quechuaName: 'Yarqa Aspiy',
    description: {
      es: 'Faena comunitaria esencial antes de la siembra para cuidar los canales de riego y honrar el agua.',
      it: 'Faena comunitaria essenziale prima della semina per curare i canali di irrigazione e onorare l’acqua.',
    },
  },
  {
    id: 'evt-siembra',
    month: 10,
    kind: 'siembra',
    name: {
      es: 'Inicio de la siembra y preparación de chacras',
      it: 'Inizio della semina e preparazione dei campi',
    },
    quechuaName: 'Tarpuy',
    description: {
      es: 'La tierra se prepara con trabajo compartido esperando las primeras lluvias que renuevan el valle.',
      it: 'La terra si prepara con il lavoro condiviso in attesa delle prime piogge che rinnovano la valle.',
    },
  },
];
