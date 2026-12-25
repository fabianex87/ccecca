import type {
  CalendarEvent,
  Place,
  QuechuaTerm,
  Story,
} from '../types/domain';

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
    id: 'costumbre-negritos',
    category: 'fiestas',
    title: {
      es: 'Fiesta de Negritos',
      it: 'Fiesta de Negritos',
    },
    narrator: 'Tradición navideña de Ccecca',
    period: 'Diciembre – Enero',
    body: {
      es: 'Una de las celebraciones más queridas del pueblo: comparsas con vestimenta tradicional, zapateo rítmico, música alegre y devoción comunitaria que llenan las calles y la plaza de Ccecca.',
      it: 'Una delle celebrazioni più amate del paese: gruppi in costume tradizionale, zapateo ritmato, musica festosa e devozione comunitaria che animano le strade e la piazza di Ccecca.',
    },
  },
  {
    id: 'costumbre-bajada-reyes',
    category: 'fiestas',
    title: {
      es: 'Bajada de Reyes',
      it: 'Bajada de Reyes',
    },
    narrator: 'Familias y comunidad de Ccecca',
    period: 'Enero',
    body: {
      es: 'Cada inicio de enero el pueblo se reúne para la Bajada de Reyes, despidiendo la Navidad andina con cantos, adoraciones, compartires familiares y el encuentro de vecinos y visitantes en la plaza.',
      it: 'Ogni inizio gennaio il paese si ritrova per la Bajada de Reyes, salutando il Natale andino con canti, momenti di devozione, cibo condiviso e l’incontro delle famiglie in piazza.',
    },
  },
  {
    id: 'costumbre-pastores-hualyas',
    category: 'danzas',
    title: {
      es: 'Pastores y Hualyas (Huaylias)',
      it: 'Pastores e Hualyas (Huaylias)',
    },
    narrator: 'Danzas tradicionales del Valle del Sondondo',
    period: 'Diciembre – Enero',
    quechuaQuote: {
      text: 'Wayliya, takiywan tusuywan.',
      translation: {
        es: 'Huaylia: celebración con canto y danza.',
        it: 'Huaylia: festa di canto e danza.',
      },
    },
    body: {
      es: 'Danzas y cantos llenos de color, pañuelos, sonajas y pasos sincronizados en honor al Niño, donde jóvenes y mayores mantienen viva la identidad musical del sur de Ayacucho.',
      it: 'Danze e canti pieni di colore, fazzoletti, sonagli e passi sincronizzati, in cui giovani e anziani custodiscono viva l’identità musicale del sud di Ayacucho.',
    },
  },
  {
    id: 'costumbre-carnavales-yunza',
    category: 'fiestas',
    title: {
      es: 'Carnavales con Yunza',
      it: 'Carnevale con Yunza',
    },
    narrator: 'Alegría comunitaria de Ccecca',
    period: 'Febrero',
    quechuaQuote: {
      text: 'Pukllay killa, kusikuy killa.',
      translation: {
        es: 'Mes de carnaval, mes de alegría compartida.',
        it: 'Mese del carnevale, mese di gioia condivisa.',
      },
    },
    body: {
      es: 'Alrededor del árbol adornado con frutas, serpentinas y regalos (la Yunza), las parejas bailan en ronda mientras se turnan para dar el corte hasta derribarlo, eligiendo así a los padrinos del próximo año.',
      it: 'Intorno all’albero decorato con frutta, stelle filanti e regali (la Yunza), le coppie ballano in cerchio dandosi il turno con l’ascia fino a farlo cadere, scegliendo così i padrini dell’anno successivo.',
    },
  },
  {
    id: 'costumbre-pipolo',
    category: 'fiestas',
    title: {
      es: 'El Pipolo',
      it: 'Il Pipolo',
    },
    narrator: 'Costumbre propia de Ccecca',
    period: 'Temporada festiva',
    body: {
      es: 'Expresión festiva entrañable de Ccecca que forma parte del calendario alegre del pueblo, reuniendo humor, picardía, música y participación de grandes y chicos.',
      it: 'Espressione festosa tipica di Ccecca che arricchisce il calendario del paese, unendo ironia, musica e partecipazione di grandi e piccoli.',
    },
  },
  {
    id: 'costumbre-danzantes-tijeras',
    category: 'danzas',
    title: {
      es: 'Danzantes de Tijeras (Danzaq)',
      it: 'Danzantes de Tijeras (Danzaq)',
    },
    narrator: 'Patrimonio vivo de Ayacucho',
    period: 'Fiestas patronales y del Agua',
    quechuaQuote: {
      text: 'Arpawan violinwan, apukunapaq tusuy.',
      translation: {
        es: 'Con arpa y violín, danza ofrecida a los Apus.',
        it: 'Con arpa e violino, danza dedicata agli Apus.',
      },
    },
    body: {
      es: 'Al compás del arpa y el violín, los danzantes hacen sonar sus tijeras de metal con acrobacias y destreza asombrosa, honrando a los cerros tutelares y al agua en las grandes fiestas de la comunidad.',
      it: 'Al ritmo di arpa e violino, i danzatori fanno risuonare le loro forbici metalliche con acrobazie e maestria straordinaria, onorando le montagne e l’acqua nelle grandi feste della comunità.',
    },
  },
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
];

export const PLACES: readonly Place[] = [
  {
    id: 'place-plaza',
    category: 'plaza',
    location: 'Plaza Central · Ccecca',
    name: {
      es: 'Plaza Central de Ccecca',
      it: 'Piazza Centrale di Ccecca',
    },
    quechuaName: 'Hatun Pampa',
    imageUrl: '/images/ccecca-plaza.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Corazón de la vida social, reuniones y celebraciones del pueblo, rodeada por jardines de piedra, árboles altos y el campanario histórico al fondo.',
      it: 'Cuore della vita sociale, degli incontri e delle feste del paese, circondata da aiuole in pietra, alberi alti e il campanile storico sullo sfondo.',
    },
    careNotes: {
      es: 'Espacio de encuentro para todas las generaciones: cuidar los jardines, bancos y mantener limpia la plaza.',
      it: 'Spazio di ritrovo per tutte le generazioni: prendersi cura dei giardini, delle panchine e mantenere pulita la piazza.',
    },
  },
  {
    id: 'place-panoramica',
    category: 'mirador',
    location: 'Vista panorámica · Valle del Sondondo',
    name: {
      es: 'Ccecca y las vistas al Valle del Sondondo',
      it: 'Ccecca e i panorami sulla Valle del Sondondo',
    },
    quechuaName: 'Qhawana',
    imageUrl: '/images/ccecca-panoramica.jpg',
    bestSeason: 'seco',
    caution: 'bajo',
    description: {
      es: 'Techos de teja, chacras fértiles y laderas verdes que miran hacia las quebradas profundas y los andenes del Valle del Sondondo.',
      it: 'Tetti in tegole, campi fertili e pendii verdi che si affacciano sulle vallate profonde e i terrazzamenti del Sondondo.',
    },
    careNotes: {
      es: 'Ideal al amanecer o al atardecer; llevar abrigo por el viento de altura y agua para la caminata.',
      it: 'Ideale all’alba o al tramonto; portare una giacca per il vento d’alta quota e acqua per la camminata.',
    },
  },
  {
    id: 'place-arco',
    category: 'patrimonio',
    location: 'Portada histórica · Ccecca',
    name: {
      es: 'Arco de piedra y muralla del templo',
      it: 'Arco in pietra e mura storiche della chiesa',
    },
    quechuaName: 'Rumi Punku',
    imageUrl: '/images/ccecca-arco.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Portada tallada en piedra tradicional que marca la entrada al conjunto histórico y conecta la plaza con el antiguo campanario.',
      it: 'Portale scolpito in pietra tradizionale che segna l’ingresso al complesso storico e collega la piazza all’antico campanile.',
    },
    careNotes: {
      es: 'Patrimonio histórico de la comunidad: admirar y fotografiar con respeto sin alterar las piedras antiguas.',
      it: 'Patrimonio storico della comunità: ammirare e fotografare con rispetto senza alterare le pietre antiche.',
    },
  },
  {
    id: 'place-campanario',
    category: 'patrimonio',
    location: 'Campanario histórico · Ccecca',
    name: {
      es: 'Campanario de piedra y escalinata exterior',
      it: 'Campanile in pietra con scalinata esterna',
    },
    quechuaName: 'Rumi Torre',
    imageUrl: '/images/ccecca-campanario.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Testigo silencioso de generaciones, llamadas a faena, fiestas patronales y encuentros comunitarios en lo alto de Lucanas.',
      it: 'Testimone silenzioso di generazioni, richiami alle faenas, feste patronali e incontri comunitari nel cuore di Lucanas.',
    },
    careNotes: {
      es: 'Conservar el entorno limpio y evitar trepar por los muros antiguos de piedra.',
      it: 'Mantenere pulito lo spazio circostante ed evitare di arrampicarsi sugli antichi muri in pietra.',
    },
  },
  {
    id: 'place-cataratas',
    category: 'catarata',
    location: 'Cataratas · Ccecca',
    name: {
      es: 'Cataratas y cursos de agua de Ccecca',
      it: 'Cascate e corsi d’acqua di Ccecca',
    },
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
];

export const CALENDAR_EVENTS: readonly CalendarEvent[] = [
  {
    id: 'evt-bajada-reyes',
    month: 1,
    kind: 'fiesta',
    name: {
      es: 'Bajada de Reyes, Negritos y Pastores y Hualyas',
      it: 'Bajada de Reyes, Negritos e Pastores y Hualyas',
    },
    quechuaName: 'Wayliya',
    description: {
      es: 'El año comienza en Ccecca con la Bajada de Reyes, comparsas de Negritos, cantos de Pastores y Hualyas y el encuentro de las familias en la plaza.',
      it: 'L’anno inizia a Ccecca con la Bajada de Reyes, le danze dei Negritos, i canti di Pastores y Hualyas e il ritrovo delle famiglie in piazza.',
    },
  },
  {
    id: 'evt-carnavales-yunza',
    month: 2,
    kind: 'fiesta',
    name: {
      es: 'Carnavales con Yunza y Pipolo',
      it: 'Carnevale con Yunza e Pipolo',
    },
    quechuaName: 'Pukllay',
    description: {
      es: 'Tiempo de verdor en el valle: bailes alrededor de la Yunza, el tradicional Pipolo, serpentinas, música andina y alegría compartida.',
      it: 'Periodo di verde intenso nella valle: danze attorno alla Yunza, il tradizionale Pipolo, stelle filanti, musica andina e gioia condivisa.',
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
      es: 'Yarqa Aspiy (Fiesta del Agua) y Danzantes de Tijeras',
      it: 'Yarqa Aspiy (Festa dell’Acqua) e Danzantes de Tijeras',
    },
    quechuaName: 'Yarqa Aspiy',
    description: {
      es: 'Faena comunitaria para limpiar las acequias y agradecer al agua, acompañada de arpa, violín y el arte de los Danzantes de Tijeras.',
      it: 'Faena comunitaria per pulire i canali e ringraziare l’acqua, accompagnata da arpa, violino e dall’arte dei Danzantes de Tijeras.',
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
  {
    id: 'evt-navidad-negritos',
    month: 12,
    kind: 'fiesta',
    name: {
      es: 'Fiesta de Negritos, Pastores y Hualyas',
      it: 'Fiesta de Negritos, Pastores e Hualyas',
    },
    quechuaName: 'Hatun Raymi',
    description: {
      es: 'Noches de música, zapateo, trajes tradicionales y villancicos andinos que abren el ciclo festivo hasta enero.',
      it: 'Serate di musica, zapateo, abiti tradizionali e canti andini che aprono il ciclo delle feste fino a gennaio.',
    },
  },
];
