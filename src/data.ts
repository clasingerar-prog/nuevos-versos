export interface BibleVerse {
  id: number;
  text: string;
  reference: string;
  category: 'Fortaleza' | 'Esperanza' | 'Fe' | 'Amor' | 'Paz' | 'Propósito';
}

export const BIBLE_VERSES: BibleVerse[] = [
  {
    id: 1,
    text: "Todo lo puedo en Cristo que me fortalece.",
    reference: "Filipenses 4:13",
    category: "Fortaleza"
  },
  {
    id: 2,
    text: "Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.",
    reference: "Josué 1:9",
    category: "Fortaleza"
  },
  {
    id: 3,
    text: "Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.",
    reference: "Romanos 8:28",
    category: "Propósito"
  },
  {
    id: 4,
    text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
    reference: "Jeremías 29:11",
    category: "Esperanza"
  },
  {
    id: 5,
    text: "Jehová es mi pastor; nada me faltará.",
    reference: "Salmo 23:1",
    category: "Fe"
  },
  {
    id: 6,
    text: "No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
    reference: "Isaías 41:10",
    category: "Fortaleza"
  },
  {
    id: 7,
    text: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.",
    reference: "Mateo 11:28",
    category: "Paz"
  },
  {
    id: 8,
    text: "Alzaré mis ojos a los montes; ¿de dónde vendrá mi socorro? Mi socorro viene de Jehová, que hizo los cielos y la tierra.",
    reference: "Salmo 121:1-2",
    category: "Fe"
  },
  {
    id: 9,
    text: "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.",
    reference: "2 Timoteo 1:7",
    category: "Fortaleza"
  },
  {
    id: 10,
    text: "Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas.",
    reference: "Proverbios 3:5-6",
    category: "Fe"
  },
  {
    id: 11,
    text: "Y el Dios de esperanza os llene de todo gozo y paz en el creer, para que abundéis en esperanza por el poder del Espíritu Santo.",
    reference: "Romanos 15:13",
    category: "Esperanza"
  },
  {
    id: 12,
    text: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
    reference: "Salmo 46:1",
    category: "Fortaleza"
  },
  {
    id: 13,
    text: "Él da esfuerzo al cansado, y multiplica las fuerzas al que no tiene ningunas.",
    reference: "Isaías 40:29",
    category: "Fortaleza"
  },
  {
    id: 14,
    text: "Pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como las águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.",
    reference: "Isaías 40:31",
    category: "Esperanza"
  },
  {
    id: 15,
    text: "Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?",
    reference: "Salmo 27:1",
    category: "Fortaleza"
  },
  {
    id: 16,
    text: "Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.",
    reference: "Salmo 55:22",
    category: "Paz"
  },
  {
    id: 17,
    text: "Deléitate asimismo en Jehová, y él te concederá las peticiones de tu corazón.",
    reference: "Salmo 37:4",
    category: "Amor"
  },
  {
    id: 18,
    text: "Encomienda a Jehová tu camino, y confía en él; y él hará.",
    reference: "Salmo 37:5",
    category: "Fe"
  },
  {
    id: 19,
    text: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos, porque Jehová tu Dios es el que va contigo; no te dejará, ni te desamparará.",
    reference: "Deuteronomio 31:6",
    category: "Fortaleza"
  },
  {
    id: 20,
    text: "Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.",
    reference: "Hebreos 11:1",
    category: "Fe"
  },
  {
    id: 21,
    text: "Todas vuestras cosas sean hechas con amor.",
    reference: "1 Corintios 16:14",
    category: "Amor"
  },
  {
    id: 22,
    text: "La paz os dejo, mi paz os doy; yo no os la doy como el mundo la da. No se turbe vuestro corazón, ni tenga miedo.",
    reference: "Juan 14:27",
    category: "Paz"
  },
  {
    id: 23,
    text: "Claman los justos, y Jehová oye, y los libra de todas sus angustias.",
    reference: "Salmo 34:17",
    category: "Fe"
  },
  {
    id: 24,
    text: "Cercano está Jehová a los quebrantados de corazón; y salva a los contritos de espíritu.",
    reference: "Salmo 34:18",
    category: "Amor"
  },
  {
    id: 25,
    text: "Echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.",
    reference: "1 Pedro 5:7",
    category: "Paz"
  },
  {
    id: 26,
    text: "¿Qué, pues, diremos a esto? Si Dios es por nosotros, ¿quién contra nosotros?",
    reference: "Romanos 8:31",
    category: "Fortaleza"
  },
  {
    id: 27,
    text: "Por lo cual estoy seguro de que ni la muerte, ni la vida, ni los ángeles... nos podrá separar del amor de Dios, que es en Cristo Jesús Señor nuestro.",
    reference: "Romanos 8:38-39",
    category: "Amor"
  },
  {
    id: 28,
    text: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada.",
    reference: "Santiago 1:5",
    category: "Propósito"
  },
  {
    id: 29,
    text: "Sobre toda cosa guardada, guarda tu corazón; porque de él mana la vida.",
    reference: "Proverbios 4:23",
    category: "Propósito"
  },
  {
    id: 30,
    text: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
    reference: "Mateo 6:33",
    category: "Propósito"
  },
  {
    id: 31,
    text: "Así que, no os afanéis por el día de mañana, porque el día de mañana traerá su afán. Basta a cada día su propio mal.",
    reference: "Mateo 6:34",
    category: "Paz"
  },
  {
    id: 32,
    text: "Lámpara es a mis pies tu palabra, y lumbre a mi camino.",
    reference: "Salmo 119:105",
    category: "Propósito"
  },
  {
    id: 33,
    text: "El que habita al abrigo del Altísimo morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en quien confiaré.",
    reference: "Salmo 91:1-2",
    category: "Fe"
  },
  {
    id: 34,
    text: "Pues a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.",
    reference: "Salmo 91:11",
    category: "Paz"
  },
  {
    id: 35,
    text: "Por la misericordia de Jehová no hemos sido consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",
    reference: "Lamentaciones 3:22-23",
    category: "Esperanza"
  },
  {
    id: 36,
    text: "Este es el día que hizo Jehová; nos gozaremos y alegraremos en él.",
    reference: "Salmo 118:24",
    category: "Esperanza"
  },
  {
    id: 37,
    text: "Estas cosas os he hablado para que en mí tengáis paz. En el mundo tendréis aflicción; pero confiad, yo he vencido al mundo.",
    reference: "Juan 16:33",
    category: "Paz"
  },
  {
    id: 38,
    text: "Te alabaré; porque formidables, maravillosas son tus obras; estoy maravillado, y mi alma lo sabe muy bien.",
    reference: "Salmo 139:14",
    category: "Propósito"
  },
  {
    id: 39,
    text: "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias. Y la paz de Dios, que sobrepasa todo entendimiento, guardará vuestros corazones.",
    reference: "Filipenses 4:6-7",
    category: "Paz"
  },
  {
    id: 40,
    text: "Gustad, y ved que es bueno Jehová; dichoso el hombre que confía en él.",
    reference: "Salmo 34:8",
    category: "Fe"
  },
  {
    id: 41,
    text: "No seas vencido de lo malo, sino vence con el bien el mal.",
    reference: "Romanos 12:21",
    category: "Fortaleza"
  },
  {
    id: 42,
    text: "En el amor no hay temor, sino que el perfecto amor echa fuera el temor.",
    reference: "1 Juan 4:18",
    category: "Amor"
  },
  {
    id: 43,
    text: "Nosotros le amamos a él, porque él nos amó primero.",
    reference: "1 Juan 4:19",
    category: "Amor"
  },
  {
    id: 44,
    text: "No con ejército, ni con fuerza, sino con mi Espíritu, ha dicho Jehová de los ejércitos.",
    reference: "Zacarías 4:6",
    category: "Fortaleza"
  },
  {
    id: 45,
    text: "Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozo; delicias a tu diestra para siempre.",
    reference: "Salmo 16:11",
    category: "Propósito"
  },
  {
    id: 46,
    text: "Y todo lo que hagáis, hacedlo de corazón, como para el Señor y no para los hombres.",
    reference: "Colosenses 3:23",
    category: "Propósito"
  },
  {
    id: 47,
    text: "Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios.",
    reference: "Efesios 2:8",
    category: "Fe"
  },
  {
    id: 48,
    text: "No tendrá temor de malas noticias; su corazón está firme, confiado en Jehová.",
    reference: "Salmo 112:7",
    category: "Fe"
  },
  {
    id: 49,
    text: "Y me ha dicho: Bástate mi gracia; porque mi poder se perfecciona en la debilidad.",
    reference: "2 Corintios 12:9",
    category: "Fortaleza"
  },
  {
    id: 50,
    text: "Corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe.",
    reference: "Hebreos 12:1-2",
    category: "Fe"
  },
  {
    id: 51,
    text: "No nos cansemos, pues, de hacer el bien; porque a su tiempo segaremos, si no desmayamos.",
    reference: "Gálatas 6:9",
    category: "Esperanza"
  },
  {
    id: 52,
    text: "Porque un momento será su furor, pero su favor dura toda la vida. Por la noche durará el lloro, y a la mañana vendrá la alegría.",
    reference: "Salmo 30:5",
    category: "Esperanza"
  },
  {
    id: 53,
    text: "Te haré entender, y te enseñaré el camino en que debes andar; sobre ti fijaré mis ojos.",
    reference: "Salmo 32:8",
    category: "Propósito"
  },
  {
    id: 54,
    text: "Jehová está en medio de ti, poderoso, él salvará; se gozará sobre ti con alegría, callará de amor, se regocijará sobre ti con cánticos.",
    reference: "Sofonías 3:17",
    category: "Amor"
  },
  {
    id: 55,
    text: "Porque nada hay imposible para Dios.",
    reference: "Lucas 1:37",
    category: "Fe"
  },
  {
    id: 56,
    text: "Gozosos en la esperanza; sufridos en la tribulación; constantes en la oración.",
    reference: "Romanos 12:12",
    category: "Esperanza"
  },
  {
    id: 57,
    text: "Así que, hermanos míos amados, estad firmes y constantes, creciendo en la obra del Señor siempre, sabiendo que vuestro trabajo en el Señor no es en vano.",
    reference: "1 Corintios 15:58",
    category: "Propósito"
  },
  {
    id: 58,
    text: "De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.",
    reference: "2 Corintios 5:17",
    category: "Esperanza"
  },
  {
    id: 59,
    text: "Estad siempre gozosos. Orad sin cesar. Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.",
    reference: "1 Tesalonicenses 5:16-18",
    category: "Fe"
  },
  {
    id: 60,
    text: "Mas yo a Jehová miraré, esperaré al Dios de mi salvación; el Dios mío me oirá.",
    reference: "Miqueas 7:7",
    category: "Esperanza"
  },
  {
    id: 61,
    text: "Encomienda a Jehová tus obras, y tus pensamientos serán afirmados.",
    reference: "Proverbios 16:3",
    category: "Propósito"
  },
  {
    id: 62,
    text: "Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, este lleva mucho fruto; porque separados de mí nada podéis hacer.",
    reference: "Juan 15:5",
    category: "Propósito"
  },
  {
    id: 63,
    text: "Porque sol y escudo es Jehová Dios; gracia y gloria dará Jehová. No quitará el bien a los que andan en integridad.",
    reference: "Salmo 84:11",
    category: "Propósito"
  },
  {
    id: 64,
    text: "Acercaos a Dios, y él se acercará a vosotros.",
    reference: "Santiago 4:8",
    category: "Fe"
  },
  {
    id: 65,
    text: "Aguarda a Jehová; esfuérzate, y aliéntese tu corazón; sí, espera a Jehová.",
    reference: "Salmo 27:14",
    category: "Fortaleza"
  },
  {
    id: 66,
    text: "Hijitos míos, no amemos de palabra ni de lengua, sino de hecho y en verdad.",
    reference: "1 Juan 3:18",
    category: "Amor"
  },
  {
    id: 67,
    text: "Mantengamos firme, sin fluctuar, la profesión de nuestra esperanza, porque fiel es el que prometió.",
    reference: "Hebreos 10:23",
    category: "Esperanza"
  },
  {
    id: 68,
    text: "Él sana a los quebrantados de corazón, y venda sus heridas.",
    reference: "Salmo 147:3",
    category: "Amor"
  },
  {
    id: 69,
    text: "Torre fuerte es el nombre de Jehová; a él correrá el justo, y estará levantado.",
    reference: "Proverbios 18:10",
    category: "Fortaleza"
  },
  {
    id: 70,
    text: "En mi corazón he guardado tus dichos, para no pecar contra ti.",
    reference: "Salmo 119:11",
    category: "Fe"
  },
  {
    id: 71,
    text: "Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor.",
    reference: "1 Corintios 13:13",
    category: "Amor"
  },
  {
    id: 72,
    text: "Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.",
    reference: "1 Timoteo 4:12",
    category: "Propósito"
  },
  {
    id: 73,
    text: "Y he aquí yo estoy con vosotros todos los días, hasta el fin del mundo. Amén.",
    reference: "Mateo 28:20",
    category: "Esperanza"
  },
  {
    id: 74,
    text: "Y yo os digo: Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.",
    reference: "Lucas 11:9",
    category: "Fe"
  },
  {
    id: 75,
    text: "Cercano está Jehová a todos los que le invocan, a todos los que le invocan de veras.",
    reference: "Salmo 145:18",
    category: "Fe"
  },
  {
    id: 76,
    text: "Justificados, pues, por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo.",
    reference: "Romanos 5:1",
    category: "Paz"
  },
  {
    id: 77,
    text: "Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo.",
    reference: "Efesios 4:32",
    category: "Amor"
  },
  {
    id: 78,
    text: "Y sobre todas estas cosas vestíos de amor, que es el vínculo perfecto.",
    reference: "Colosenses 3:14",
    category: "Amor"
  },
  {
    id: 79,
    text: "Jehová es mi fortaleza y mi escudo; en él confió mi corazón, y fui ayudado, por lo que se gozó mi corazón, y con mi cántico le alabaré.",
    reference: "Salmo 28:7",
    category: "Fortaleza"
  },
  {
    id: 80,
    text: "No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios.",
    reference: "Romanos 12:2",
    category: "Propósito"
  },
  {
    id: 81,
    text: "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.",
    reference: "2 Timoteo 3:16",
    category: "Propósito"
  },
  {
    id: 82,
    text: "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.",
    reference: "Apocalipsis 3:20",
    category: "Fe"
  },
  {
    id: 83,
    text: "Y Jehová va delante de ti; él estará contigo, no te dejará, ni te desamparará; no temas ni te acobardes.",
    reference: "Deuteronomio 31:8",
    category: "Fortaleza"
  },
  {
    id: 84,
    text: "Pero yo y mi casa serviremos a Jehová.",
    reference: "Josué 24:15",
    category: "Fe"
  },
  {
    id: 85,
    text: "Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos.",
    reference: "Mateo 5:16",
    category: "Propósito"
  },
  {
    id: 86,
    text: "Mi Dios, pues, suplirá todo lo que os falte conforme a sus riquezas en gloria en Cristo Jesús.",
    reference: "Filipenses 4:19",
    category: "Esperanza"
  },
  {
    id: 87,
    text: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.",
    reference: "Gálatas 5:22-23",
    category: "Amor"
  },
  {
    id: 88,
    text: "Jesucristo es el mismo ayer, y hoy, y por los siglos.",
    reference: "Hebreos 13:8",
    category: "Fe"
  },
  {
    id: 89,
    text: "Mucha paz tienen los que aman tu ley, y no hay para ellos tropiezo.",
    reference: "Salmo 119:165",
    category: "Paz"
  },
  {
    id: 90,
    text: "Nunca se aparten de ti la misericordia y la verdad; átalas a tu cuello, escríbelas en la tabla de tu corazón.",
    reference: "Proverbios 3:3",
    category: "Amor"
  },
  {
    id: 91,
    text: "Por Jehová son ordenados los pasos del hombre, y él aprueba su camino. Cuando el hombre cayere, no quedará postrado, porque Jehová sostiene su mano.",
    reference: "Salmo 37:23-24",
    category: "Propósito"
  },
  {
    id: 92,
    text: "Pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos en Jerusalén, en toda Judea, en Samaria, y hasta lo último de la tierra.",
    reference: "Hechos 1:8",
    category: "Propósito"
  },
  {
    id: 93,
    text: "Bendice, alma mía, a Jehová, y no olvides ninguno de sus beneficios. Él es quien perdona todas tus iniquidades, el que sana todas tus dolencias.",
    reference: "Salmo 103:2-3",
    category: "Amor"
  },
  {
    id: 94,
    text: "El ladrón no viene sino para hurtar y matar y destruir; yo he venido para que tengan vida, y para que la tengan en abundancia.",
    reference: "Juan 10:10",
    category: "Esperanza"
  },
  {
    id: 95,
    text: "Tú guardarás en completa paz a aquel cuyo pensamiento en ti persevera; porque en ti ha confiado.",
    reference: "Isaías 26:3",
    category: "Paz"
  },
  {
    id: 96,
    text: "Jehová es bueno, fortaleza en el día de la angustia; y conoce a los que en él confían.",
    reference: "Nahúm 1:7",
    category: "Fortaleza"
  },
  {
    id: 97,
    text: "Jehová cumplirá su propósito en mí; tu misericordia, oh Jehová, es para siempre; no desampares la obra de tus manos.",
    reference: "Salmo 138:8",
    category: "Propósito"
  },
  {
    id: 98,
    text: "Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes de aquel que os llamó...",
    reference: "1 Pedro 2:9",
    category: "Propósito"
  },
  {
    id: 99,
    text: "El corazón del hombre piensa su camino; mas Jehová endereza sus pasos.",
    reference: "Proverbios 16:9",
    category: "Propósito"
  },
  {
    id: 100,
    text: "Antes, en todas estas cosas somos más que vencedores por medio de aquel que nos amó.",
    reference: "Romanos 8:37",
    category: "Amor"
  },
  {
    id: 101,
    text: "Pero fiel es el Señor, que os afirmará y guardará del mal.",
    reference: "2 Tesalonicenses 3:3",
    category: "Fe"
  },
  {
    id: 102,
    text: "El Señor de paz os dé siempre paz en toda manera. El Señor sea con todos vosotros.",
    reference: "2 Tesalonicenses 3:16",
    category: "Paz"
  },
  {
    id: 103,
    text: "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.",
    reference: "Juan 3:16",
    category: "Amor"
  },
  {
    id: 104,
    text: "Clama a mí, y yo te responderé, y te enseñaré cosas grandes y ocultas que tú no conoces.",
    reference: "Jeremías 33:3",
    category: "Fe"
  },
  {
    id: 105,
    text: "Sean vuestras costumbres sin avaricia, contentos con lo que tenéis ahora; porque él dijo: No te dejará, ni te desamparará.",
    reference: "Hebreos 13:5",
    category: "Fortaleza"
  },
  {
    id: 106,
    text: "El amor es sufrido, es benigno; el amor no tiene envidia, el amor no es jactancioso, no se envanece.",
    reference: "1 Corintios 13:4",
    category: "Amor"
  },
  {
    id: 107,
    text: "Por tanto, os digo que todo lo que pidiereis orando, creed que lo recibiréis, y os vendrá.",
    reference: "Marcos 11:24",
    category: "Fe"
  },
  {
    id: 108,
    text: "Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.",
    reference: "Juan 1:12",
    category: "Propósito"
  },
  {
    id: 109,
    text: "La gracia del Señor Jesucristo, el amor de Dios, y la comunión del Espíritu Santo sean con todos vosotros.",
    reference: "2 Corintios 13:14",
    category: "Amor"
  },
  {
    id: 110,
    text: "En Dios alabaré su palabra; en Dios he confiado; no temeré; ¿qué puede hacerme el hombre?",
    reference: "Salmo 56:4",
    category: "Fe"
  },
  {
    id: 111,
    text: "Por la fe cayeron los muros de Jericó después de rodearlos siete días.",
    reference: "Hebreos 11:30",
    category: "Fe"
  },
  {
    id: 112,
    text: "Bienaventurado el hombre que soporta la tentación; porque cuando haya resistido la prueba, recibirá la corona de vida.",
    reference: "Santiago 1:12",
    category: "Fortaleza"
  },
  {
    id: 113,
    text: "Bueno es Jehová para con todos, y sus misericordias sobre todas sus obras.",
    reference: "Salmo 145:9",
    category: "Amor"
  },
  {
    id: 114,
    text: "Acerquémonos, pues, confiadamente al trono de la gracia, para alcanzar misericordia y hallar gracia para el oportuno socorro.",
    reference: "Hebreos 4:16",
    category: "Esperanza"
  },
  {
    id: 115,
    text: "Mirad cuál amor nos ha dado el Padre, para que seamos llamados hijos de Dios.",
    reference: "1 Juan 3:1",
    category: "Amor"
  },
  {
    id: 116,
    text: "No os entristezcáis, porque el gozo de Jehová es vuestra fuerza.",
    reference: "Nehemías 8:10",
    category: "Fortaleza"
  },
  {
    id: 117,
    text: "El que va de camino sembrando con llanto, con regocijo volverá trayendo sus gavillas.",
    reference: "Salmo 126:6",
    category: "Esperanza"
  },
  {
    id: 118,
    text: "Encomienda al Señor tus pasos; confía en él, y él actuará.",
    reference: "Salmo 37:5",
    category: "Fe"
  },
  {
    id: 119,
    text: "Mas gracias sean dadas a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo.",
    reference: "1 Corintios 15:57",
    category: "Fortaleza"
  },
  {
    id: 120,
    text: "Porque el Espíritu de Dios no nos hace cobardes. Al contrario, nos da poder, amor y dominio propio.",
    reference: "2 Timoteo 1:7",
    category: "Fortaleza"
  }
];
