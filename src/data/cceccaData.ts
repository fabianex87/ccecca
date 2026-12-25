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
      qu: 'Kawsay quq yaku, chakrakuna qarpakuq',
    },
    context: {
      es: 'En la sierra ayacuchana el agua no es solo un recurso: se respeta y se cuida colectivamente en acequias y cataratas.',
      qu: 'Ayakuchu urqukunapiqa yakuqa kawsaymi: llapa ayllum yarqakunata, paqchakunatapas kuyakuywan waqaychan.',
    },
  },
  {
    id: 'ayni',
    word: 'Ayni',
    pronunciation: 'ai-ni',
    meaning: {
      es: 'Reciprocidad: hoy por ti, mañana por mí',
      qu: 'Yanapanakuy: kunan qampaq, paqarin ñuqapaq',
    },
    context: {
      es: 'Principio andino de ayuda mutua entre familias en cosechas, techados y momentos importantes.',
      qu: 'Ayllukuna ukupi yanapanakuy: aymuraypi, wasi qataypi, llapa hatun llamkaykunapipas.',
    },
  },
  {
    id: 'minka',
    word: 'Minka',
    pronunciation: 'min-ka',
    meaning: {
      es: 'Trabajo comunitario en favor del pueblo',
      qu: 'Llaqtapa allinninpaq llapanpa llamkaynin',
    },
    context: {
      es: 'Junto a las faenas, permite mantener caminos, acequias, la plaza y espacios comunes.',
      qu: 'Minkawanmi allichanchik ñankunata, yarqakunata, Hatun Pampatapas llaqtanchik chuya kananpaq.',
    },
  },
  {
    id: 'yarqa-aspiy',
    word: 'Yarqa Aspiy',
    pronunciation: 'yar-qa as-pi',
    meaning: {
      es: 'Limpieza de acequias / Fiesta del Agua',
      qu: 'Yarqa pichay / Yaku Raymi',
    },
    context: {
      es: 'Tradición emblemática de Ayacucho donde la comunidad limpia los canales de agua entre música, flores y agradecimiento.',
      qu: 'Ayakuchupa hatun kawsaynin: takiwan, waytakunawan, arpa violinwan yakuta yupaychaspa yarqakunata pichanku.',
    },
  },
  {
    id: 'apu',
    word: 'Apu',
    pronunciation: 'a-pu',
    meaning: {
      es: 'Montaña protectora / espíritu de los cerros',
      qu: 'Waqaychaq hatun urqu / llaqta michiq',
    },
    context: {
      es: 'Los cerros que rodean el valle guardan las nacientes de agua y orientan la geografía sagrada local.',
      qu: 'Qichwanchikta muyuriq hatun urqukunam yaku pukyu waqaychaqkuna, llaqtanchikta qawariqkuna.',
    },
  },
  {
    id: 'kawsay',
    word: 'Kawsay',
    pronunciation: 'kau-sai',
    meaning: {
      es: 'Vida, vivir en armonía, sustento',
      qu: 'Allin kawsay, ayllu huñunakuy, mikuy',
    },
    context: {
      es: 'Resume el buen vivir andino: comunidad unida, tierra fértil y memoria viva.',
      qu: 'Allin kawsayninchikta rikuchin: huk sunqulla ayllu, ruruq allpa, mana qunqasqa yuyaypas.',
    },
  },
];

export const STORIES: readonly Story[] = [
  {
    id: 'costumbre-negritos',
    category: 'fiestas',
    title: {
      es: 'Fiesta de Negritos',
      qu: 'Negritos Raymi',
    },
    narrator: 'Tradición navideña de Ccecca',
    period: 'Diciembre – Enero',
    body: {
      es: 'Una de las celebraciones más queridas del pueblo: comparsas con vestimenta tradicional, zapateo rítmico, música alegre y devoción comunitaria que llenan las calles y la plaza de Ccecca.',
      qu: 'Ccecca llaqtapa ancha kuyasqa rayminmi: sumaq pachawan, kallpasapa tusuyninwan, kusikuy takiwan Hatun Pampata, ñankunatapas huntachinku.',
    },
  },
  {
    id: 'costumbre-bajada-reyes',
    category: 'fiestas',
    title: {
      es: 'Fiesta Patronal: Bajada de Reyes (6 de enero)',
      qu: 'Hatun Raymi: Bajada de Reyes (6 Kamay Killa)',
    },
    narrator: 'En homenaje a la Virgen "Mamacha Concebida"',
    period: '6 de enero',
    body: {
      es: 'Fiesta patronal central de Ccecca en homenaje a la Virgen "Mamacha Concebida". Reúne a los ayllec mayores, arpa y violín de Ccecca, guiadoras, caporales, Negritos y Pastores y Hualyas, celebrada tanto en el pueblo como por los paisanos residentes en Lima.',
      qu: 'Ccecca llaqtanchikpa hatun rayminmi "Mamacha Concebida" yupaychaypi. Kaypim huñunakunku ayllec mayorkuna, Cceccamanta arpa violin waqachiqkuna, guiadorakuna, caporalkuna, Negritos, Wayliyakunapas, llaqtapi hinallataq Limapi tiyaq llaqtamasikunawanpas.',
    },
  },
  {
    id: 'costumbre-san-pedro-san-pablo',
    category: 'fiestas',
    title: {
      es: 'Fiesta de San Pedro y San Pablo (29 de junio)',
      qu: 'San Pedro, San Pablo Raymi (29 Inti Raymi)',
    },
    narrator: 'Comunidad de Ccecca',
    period: '29 de junio',
    body: {
      es: 'Celebración tradicional del 29 de junio en Ccecca, momento de fe, música andina, reencuentro comunitario y agradecimiento tras el tiempo de cosecha en el valle.',
      qu: '29 Inti Raymi killapi Ccecca llaqtapa hatun rayminmi: iñiywan, takikunawan, ayllu huñunakuywan aymuray qipata kusikuspa raymichakunku.',
    },
  },
  {
    id: 'costumbre-san-isidro',
    category: 'fiestas',
    title: {
      es: 'Fiesta de San Isidro Labrador (3 de septiembre)',
      qu: 'San Isidro Labrador Raymi (3 Quya Raymi)',
    },
    narrator: 'Tradición agrícola de Ccecca',
    period: '3 de septiembre',
    body: {
      es: 'Cada 3 de septiembre el pueblo honra a San Isidro Labrador, patrono de los agricultores y las chacras, pidiendo bendición para las próximas siembras, las lluvias y las buenas cosechas.',
      qu: 'Sapa 3 Quya Raymi killam Ccecca llaqtaqa San Isidro Labradorta yupaychan, chakrakunapa waqaychaqninta, allin tarpuy, para, sumaq ruruy kananpaq mañakuspa.',
    },
  },
  {
    id: 'costumbre-pastores-hualyas',
    category: 'danzas',
    title: {
      es: 'Pastores y Hualyas (Huaylias)',
      qu: 'Pastores, Wayliyakunapas (Hualyas)',
    },
    narrator: 'Danzas tradicionales del Valle del Sondondo',
    period: 'Diciembre – Enero',
    quechuaQuote: {
      text: 'Wayliya, takiywan tusuywan.',
      translation: {
        es: 'Huaylia: celebración con canto y danza.',
        qu: 'Wayliyaqa takiwan tusuywan kusikuy raymim.',
      },
    },
    body: {
      es: 'Danzas y cantos llenos de color, pañuelos, sonajas y pasos sincronizados en honor al Niño, donde jóvenes y mayores mantienen viva la identidad musical del sur de Ayacucho.',
      qu: 'Sumaq llimpi pachawan, pañuelokunawan, chilin-chilinwan sipaskuna, waynakuna, machukunapas takispa tususpa Ayakuchupa kawsayninta kawsachinku.',
    },
  },
  {
    id: 'costumbre-carnavales-yunza',
    category: 'fiestas',
    title: {
      es: 'Carnavales con Yunza',
      qu: 'Hatun Pukllay Yunzawan',
    },
    narrator: 'Alegría comunitaria de Ccecca',
    period: 'Febrero',
    quechuaQuote: {
      text: 'Pukllay killa, kusikuy killa.',
      translation: {
        es: 'Mes de carnaval, mes de alegría compartida.',
        qu: 'Pukllay killaqa llapa ayllupa kusikuy killanmi.',
      },
    },
    body: {
      es: 'Alrededor del árbol adornado con frutas, serpentinas y regalos (la Yunza), las parejas bailan en ronda mientras se turnan para dar el corte hasta derribarlo, eligiendo así a los padrinos del próximo año.',
      qu: 'Rurukunawan, waytakunawan, regalokunawan allichasqa sacha (Yunza) muyuriqpi tususpa kuchunku urmachinankama, qatiq watapaq padrinokunata akllanankupaq.',
    },
  },
  {
    id: 'costumbre-pipolo',
    category: 'fiestas',
    title: {
      es: 'El Pipolo',
      qu: 'Pipolo Raymi',
    },
    narrator: 'Costumbre propia de Ccecca',
    period: 'Temporada festiva',
    body: {
      es: 'Expresión festiva entrañable de Ccecca que forma parte del calendario alegre del pueblo, reuniendo humor, picardía, música y participación de grandes y chicos.',
      qu: 'Ccecca llaqtanchikpa kikin kusikuy kawsayninmi: asikuywan, takiwan, warmakunawan, hatun runakunawan llaqtapi kusirichin.',
    },
  },
  {
    id: 'costumbre-danzantes-tijeras',
    category: 'danzas',
    title: {
      es: 'Danzantes de Tijeras (Danzaq)',
      qu: 'Danzaq (Tijeras Tusuqkuna)',
    },
    narrator: 'Patrimonio vivo de Ayacucho',
    period: 'Fiestas patronales y del Agua',
    quechuaQuote: {
      text: 'Arpawan violinwan, apukunapaq tusuy.',
      translation: {
        es: 'Con arpa y violín, danza ofrecida a los Apus.',
        qu: 'Arpa violinpa waqayninwan Apukunapaq tusuymi.',
      },
    },
    body: {
      es: 'Al compás del arpa y el violín, los danzantes hacen sonar sus tijeras de metal con acrobacias y destreza asombrosa, honrando a los cerros tutelares y al agua en las grandes fiestas de la comunidad.',
      qu: 'Arpapa violinpa takiy waqayninwan danzaqkunaqa qillay tijerankuta waqachispa hatun pawariykunawan Apukunata, yakutapas yupaychanku.',
    },
  },
  {
    id: 'story-agua-cataratas',
    category: 'agua',
    title: {
      es: 'El sonido del agua que baja por las cataratas',
      qu: 'Paqchakunamanta uraykamuq yakupa qapariynin',
    },
    narrator: 'Memoria de los mayores',
    period: 'Tradición oral',
    quechuaQuote: {
      text: 'Yakuqa kawsaymi.',
      translation: {
        es: 'El agua es vida.',
        qu: 'Yakuqa llapa kawsaypa mamallanchikmi.',
      },
    },
    body: {
      es: 'Cuando llegan las lluvias, las caídas de agua crecen y se escuchan desde lejos. Los mayores siempre enseñan por dónde cruzar y cómo cuidar el cauce limpio que riega las chacras del pueblo.',
      qu: 'Para pacha chayamuptinmi paqchakunaqa hatunyaspa karumanta uyarikun. Machukunam yachachinku mayninta chimpana, imayna yakuta chuyata waqaychana chakrakuna qarpanapaq.',
    },
  },
  {
    id: 'story-faena-plaza',
    category: 'costumbres',
    title: {
      es: 'Las faenas del pueblo y el trabajo en Ayni',
      qu: 'Llaqtapa minkankuna, Aynipi llamkaypas',
    },
    narrator: 'Comunidad de Ccecca',
    period: 'Costumbre viva',
    quechuaQuote: {
      text: 'Huk umallawan, huk sunqullawan.',
      translation: {
        es: 'Con una sola mente y un solo corazón.',
        qu: 'Huk umallawan, huk sunqullawan llamkasunchik.',
      },
    },
    body: {
      es: 'Antes de cada fiesta o al terminar las lluvias, todos se reúnen con herramientas para arreglar los caminos, limpiar acequias y cuidar la plaza. Al final se comparte comida caliente y chicha.',
      qu: 'Raymi ñawpaqta utaq para tukuptinnam llapa runakuna llamkanankunawan huñunakunku ñankunata, yarqakunata, Hatun Pampatapas allichanankupaq. Tukuypiqa quñi mikuyta, aqatapas aypunakunku.',
    },
  },
  {
    id: 'story-cocina-abuela',
    category: 'gastronomia',
    title: {
      es: 'Fogón de leña: mote, queso fresco y sopas de altura',
      qu: 'Qunchapi mikuy: muti, kisu, quñi lawakunapas',
    },
    narrator: 'Cocina de las abuelas',
    period: 'Sabores del valle',
    body: {
      es: 'El aroma del fogón temprano, el mote recién hervido, los quesos del valle, las papas nativas y las hierbas aromáticas de la sierra son el corazón de cada reunión familiar en Ccecca.',
      qu: 'Tutamanta qunchapa qapaynin, chayraq chayasqa muti, qichwa kisu, allpa papakuna, miski qura-qurakunapas Ccecca ayllukunapa huñunakuyninpa sunqunmi.',
    },
  },
];

export const PLACES: readonly Place[] = [
  {
    id: 'place-plaza',
    category: 'plaza',
    location: 'Hatun Pampa · Ccecca',
    name: {
      es: 'Plaza Central de Ccecca',
      qu: 'Cceccapa Hatun Pampan',
    },
    quechuaName: 'Hatun Pampa',
    imageUrl: '/images/ccecca-plaza.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Corazón de la vida social, reuniones y celebraciones del pueblo, rodeada por jardines de piedra, árboles altos y el campanario histórico al fondo.',
      qu: 'Llaqtanchikpa sunqunmi: kaypim ayllukuna huñunakunku, raymichakunku; rumi muyurisqa waytakunawan, hatun sachakunawan, ñawpaq kampanaryuwan.',
    },
    careNotes: {
      es: 'Espacio de encuentro para todas las generaciones: cuidar los jardines, bancos y mantener limpia la plaza.',
      qu: 'Llapa miraykunapa huñunakunan chiqanmi: waytakunata, tiyanakunata kuyay, Hatun Pampatapas chuyata waqaychay.',
    },
  },
  {
    id: 'place-panoramica',
    category: 'mirador',
    location: 'Sondondo Qichwa · Ccecca',
    name: {
      es: 'Ccecca y las vistas al Valle del Sondondo',
      qu: 'Cceccamanta Sondondo Qichwa qawana',
    },
    quechuaName: 'Qhawana',
    imageUrl: '/images/ccecca-panoramica.jpg',
    bestSeason: 'seco',
    caution: 'bajo',
    description: {
      es: 'Techos de teja, chacras fértiles y laderas verdes que miran hacia las quebradas profundas y los andenes del Valle del Sondondo.',
      qu: 'Tiha wasikuna, ruruq chakrakuna, qumir qichwakuna; kaymanta qawakun Sondondo Qichwapa pata-patankuna, wayqunkunapas.',
    },
    careNotes: {
      es: 'Ideal al amanecer o al atardecer; llevar abrigo por el viento de altura y agua para la caminata.',
      qu: 'Achikyaypi utaq inti yaykuypi ancha sumaqmi; wayrapaq quñi pachata, purinapaq yakutapas apay.',
    },
  },
  {
    id: 'place-arco',
    category: 'patrimonio',
    location: 'Rumi Punku · Ccecca',
    name: {
      es: 'Arco de piedra y muralla del templo',
      qu: 'Rumi Punku, ñawpaq pirqapas',
    },
    quechuaName: 'Rumi Punku',
    imageUrl: '/images/ccecca-arco.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Portada tallada en piedra tradicional que marca la entrada al conjunto histórico y conecta la plaza con el antiguo campanario.',
      qu: 'Ñawpaq taytakunapa chiqusqan rumi punkum, Hatun Pampata ñawpaq kampanaryuwan tinkuchiq.',
    },
    careNotes: {
      es: 'Patrimonio histórico de la comunidad: admirar y fotografiar con respeto sin alterar las piedras antiguas.',
      qu: 'Ayllunchikpa ñawpaq chaskinmi: kuyakuywan qaway, ama ñawpaq rumikunata waqllichiychu.',
    },
  },
  {
    id: 'place-campanario',
    category: 'patrimonio',
    location: 'Kampanaryu · Ccecca',
    name: {
      es: 'Campanario de piedra y escalinata exterior',
      qu: 'Rumi Kampanaryu, qispinanpas',
    },
    quechuaName: 'Rumi Torre',
    imageUrl: '/images/ccecca-campanario.jpg',
    bestSeason: 'todo-el-anio',
    caution: 'bajo',
    description: {
      es: 'Testigo silencioso de generaciones, llamadas a faena, fiestas patronales y encuentros comunitarios en lo alto de Lucanas.',
      qu: 'Ñawpaq pachakunamanta qawaq rumi torrem; kaymantam minkapaq, raymikunapaq, ayllu huñunakuypaqpas waqyakun.',
    },
    careNotes: {
      es: 'Conservar el entorno limpio y evitar trepar por los muros antiguos de piedra.',
      qu: 'Muyuriqninta chuyata waqaychay, ama ñawpaq rumi pirqakunaman siqaychu.',
    },
  },
  {
    id: 'place-cataratas',
    category: 'catarata',
    location: 'Paqchakuna · Ccecca',
    name: {
      es: 'Cataratas y cursos de agua de Ccecca',
      qu: 'Cceccapa Paqchankuna, yakunpas',
    },
    quechuaName: 'Paqcha / Yaku',
    imageUrl: '/images/catarata-ccecca.jpg',
    bestSeason: 'seco',
    caution: 'alto',
    description: {
      es: 'Caídas de agua naturales que alimentan el paisaje y la vida agrícola del pueblo. En época de lluvias aumentan notablemente su caudal.',
      qu: 'Urqumanta uraykamuq chuya paqchakunam chakrakunata kawsachin. Para pachapiqa yakuqa anchata miran.',
    },
    careNotes: {
      es: 'Respetar siempre la limpieza del agua, caminar con calzado firme y extremar cuidado en los tramos húmedos o resbalosos.',
      qu: 'Yakuta ama qachachaychu, allin sapatuwan puriy, lluchka rumikunapiqa allin yuyaywan taktakuspa puriy.',
    },
  },
];

export const CALENDAR_EVENTS: readonly CalendarEvent[] = [
  {
    id: 'evt-bajada-reyes',
    month: 1,
    day: 6,
    kind: 'fiesta',
    name: {
      es: 'Fiesta Patronal: Bajada de Reyes de Ccecca',
      qu: 'Hatun Raymi: Cceccapa Bajada de Reyesnin',
    },
    quechuaName: 'Mamacha Concebida · Wayliya',
    description: {
      es: 'Celebración del 6 de enero en homenaje a la Virgen "Mamacha Concebida", con arpa y violín de Ccecca, guiadoras, caporales, Negritos y Pastores y Hualyas en el pueblo y con los paisanos.',
      qu: '6 Kamay Killapi "Mamacha Concebida" hatun rayminmi: Cceccamanta arpa violinwan, guiadorakunawan, caporalkunawan, Negritoswan, Pastores y Hualyaswan Hatun Pampapi.',
    },
  },
  {
    id: 'evt-carnavales-yunza',
    month: 2,
    kind: 'fiesta',
    name: {
      es: 'Carnavales con Yunza y Pipolo',
      qu: 'Hatun Pukllay: Yunza, Pipolopas',
    },
    quechuaName: 'Pukllay',
    description: {
      es: 'Tiempo de verdor en el valle: bailes alrededor de la Yunza, el tradicional Pipolo, serpentinas, música andina y alegría compartida.',
      qu: 'Qichwa qumiryaptinmi Yunza muyuriqpi tusunku, Pipolo pukllaywan, waytakunawan, kusikuy takiwan.',
    },
  },
  {
    id: 'evt-cosecha',
    month: 5,
    kind: 'cosecha',
    name: {
      es: 'Cosecha de maíz, papa y granos andinos',
      qu: 'Aymuray: sara, papa, kawsaykuna huñuy',
    },
    quechuaName: 'Aymuray',
    description: {
      es: 'Meses de cosecha colectiva en ayni y preparación de alimentos conservados para el resto del año.',
      qu: 'Aynipi sara, papa huñuy killakunam, tukuy watapaq mikuykunata waqaychanapaq.',
    },
  },
  {
    id: 'evt-san-pedro-san-pablo',
    month: 6,
    day: 29,
    kind: 'fiesta',
    name: {
      es: 'Fiesta de San Pedro y San Pablo',
      qu: 'San Pedro, San Pablo Raymi',
    },
    quechuaName: 'Inti Raymi Killa',
    description: {
      es: 'Festividad tradicional del 29 de junio que reúne a las familias del pueblo entre misa, música andina y celebración comunitaria.',
      qu: '29 Inti Raymi killapi llaqta raymim: ayllukuna huñunakuspa takiwan, tusuywan, kusikuywan raymichakunku.',
    },
  },
  {
    id: 'evt-fiesta-agua',
    month: 8,
    kind: 'faena',
    name: {
      es: 'Yarqa Aspiy (Fiesta del Agua) y Danzantes de Tijeras',
      qu: 'Yarqa Aspiy (Yaku Raymi), Danzaqkunapas',
    },
    quechuaName: 'Yarqa Aspiy',
    description: {
      es: 'Faena comunitaria para limpiar las acequias y agradecer al agua, acompañada de arpa, violín y el arte de los Danzantes de Tijeras.',
      qu: 'Yarqakunata pichaspa yakuta yupaychanku minka llamkaypi, arpa violinwan, Danzaqkunapa hatun tusuyninwan.',
    },
  },
  {
    id: 'evt-san-isidro',
    month: 9,
    day: 3,
    kind: 'fiesta',
    name: {
      es: 'Fiesta de San Isidro Labrador',
      qu: 'San Isidro Labrador Raymi',
    },
    quechuaName: 'Chakra Waqaychaq',
    description: {
      es: 'El 3 de septiembre Ccecca celebra a San Isidro Labrador, patrono de las chacras y los agricultores, bendiciendo la tierra antes de la siembra.',
      qu: '3 Quya Raymi killapi chakrakunapa waqaychaqnin San Isidro Labradorta yupaychanku, tarpuy ñawpaqta allpata samichaspa.',
    },
  },
  {
    id: 'evt-siembra',
    month: 10,
    kind: 'siembra',
    name: {
      es: 'Inicio de la siembra y preparación de chacras',
      qu: 'Tarpuy qallariy, chakrakuna allichay',
    },
    quechuaName: 'Tarpuy',
    description: {
      es: 'La tierra se prepara con trabajo compartido esperando las primeras lluvias que renuevan el valle.',
      qu: 'Ayllukuna yanapanakuspa allpata allichanku ñawpaq parakunata suyaspa musuq kawsay tarpunankupaq.',
    },
  },
  {
    id: 'evt-navidad-negritos',
    month: 12,
    kind: 'fiesta',
    name: {
      es: 'Fiesta de Negritos, Pastores y Hualyas',
      qu: 'Negritos Raymi, Pastores, Wayliyakunapas',
    },
    quechuaName: 'Qhapaq Raymi',
    description: {
      es: 'Noches de música, zapateo, trajes tradicionales y villancicos andinos que abren el ciclo festivo hasta la Bajada de Reyes.',
      qu: 'Tuta takiwan, kallpasapa tusuywan, sumaq pachawan raymikuna qallarin Bajada de Reyeskama.',
    },
  },
];
