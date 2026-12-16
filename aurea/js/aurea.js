/* ==========================================================================
   ÁUREA · Oráculo Sistémico de 22 Arcanos
   Orden Creativo · Fernando Matías Acri
   Archivo principal: configuración, datos, autenticación y experiencias.
   ========================================================================== */

/* ========================= CONFIGURACIÓN =========================
   Pegá acá las credenciales de tu proyecto Supabase.
   Usá SOLO la URL y la anon key. Nunca una SERVICE_ROLE KEY.
   ================================================================= */
const SUPABASE_URL = "https://ybuvfshlppmtkkgynijb.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlidXZmc2hscHBtdGtrZ3luaWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTEzOTAyNDAsImV4cCI6MjEwNjk2NjI0MH0.4ZkgUIcVQurDLf7R9PIIwt15Gc5H1BXAAncHrBRmiS4";

/* Recursos de la Biblioteca Áurea (URLs configurables) */
const AUREA_RESOURCES = {
  manual: "assets/AUREA_Manual_Completo_Oraculo_del_Linaje.pdf",
  spreads: "assets/AUREA_Manual_de_Tiradas.pdf",
  atlas: "assets/AUREA_Atlas_de_los_22_Arcanos.pdf",
  diario: "assets/AUREA_Diario_de_Linaje.pdf",
  biblio: "assets/AUREA_Bibliografia_Comentada.pdf",
  printable: "assets/AUREA_Kit_Imprimible_22_Arcanos.pdf",
};

const RESOURCE_GROUPS = [
  { id: "empezar", title: "Para empezar", sub: "Lo esencial para comprender el sistema y tirar las cartas." },
  { id: "profundizar", title: "Para profundizar", sub: "El mapa completo de los arcanos y las lecturas de referencia." },
  { id: "imprimir", title: "Para imprimir", sub: "Cuadernos y mazos listos para llevar al papel." },
];

const RESOURCE_META = [
  {
    key: "manual", icon: "book", group: "empezar", type: "PDF",
    meta: ["Manual completo"], title: "Manual de uso",
    text: "Guía completa para empezar: consulta del día, tirada de tres, los 22 arcanos, biblioteca e historial.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/01-el-origen.webp",
  },
  {
    key: "spreads", icon: "cards", group: "empezar", type: "PDF",
    meta: ["Manual de tiradas"], title: "Guía de tiradas",
    text: "Carta del día, tirada de tres y Lienzo ÁUREA de cinco: posiciones, lectura y ejemplos.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/06-los-amantes.webp",
  },
  {
    key: "atlas", icon: "compass", group: "profundizar", type: "PDF",
    meta: ["22 arcanos", "24 págs"], title: "Atlas de los 22 arcanos",
    text: "Cada arcano, uno por uno: símbolo, mirada sistémica, correspondencia con el tarot y pregunta de integración.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/00-el-errante.webp",
  },
  {
    key: "biblio", icon: "book", group: "profundizar", type: "PDF",
    meta: ["9 libros", "5 págs"], title: "Bibliografía comentada",
    text: "Nueve libros sobre constelaciones, transgeneracional, trauma y símbolo, con orientación de lectura.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/05-el-ancestro.webp",
  },
  {
    key: "diario", icon: "pen", group: "imprimir", type: "PDF",
    meta: ["7 días de escritura", "11 págs"], title: "Diario de linaje",
    text: "Cuaderno imprimible con tres plantillas, siete días de escritura y una revisión semanal.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/14-la-alquimia.webp",
  },
  {
    key: "printable", icon: "printer", group: "imprimir", type: "PDF",
    meta: ["3 pliegos A3"], title: "Kit imprimible",
    text: "El mazo de 22 arcanos listo para imprimir, con instrucciones de armado y medidas.",
    cta: "Descargar PDF", download: true,
    cover: "assets/cards/dorso.webp",
  },
];

/* ========================= DATOS · 22 ARCANOS ========================= */
const CARDS = [
  {
    n: 0, roman: "0", name: "El Errante", keyword: "La Exclusión", symbol: "El que quedó fuera",
    tarot: "El Loco", stage: "I. La Raíz",
    description: "Representa a quien quedó fuera del sistema: el olvidado, el rechazado, el desaparecido, el secreto familiar o aquella persona cuya historia dejó de ser nombrada.\n\nPuede señalar una sensación de no pertenecer, de estar siempre «afuera» o de caminar sin encontrar un lugar propio. También puede invitarte a mirar aquello que tu familia dejó de nombrar.",
    question: "¿A quién o a qué historia estoy dejando afuera?",
    systemic: "«Ahora te veo. Pertenecés a nuestra historia. Yo tomo mi lugar.»",
    theory: "El cero es vacío y potencial a la vez. El Errante no es el que falla: es el umbral, el que queda fuera de la puerta y, por eso mismo, porta lo que el sistema no quiso mirar. Su bastón dice que aun sin lugar hay camino; su haz de flores, que lo excluido también es vida.",
    vsTarot: "En el tarot, El Loco pisa el borde sin mirar atrás; el riesgo es el salto. En ÁureA el riesgo no es el paso: es la exclusión. El Errante no camina por descuido: camina porque alguien dejó de nombrarlo, y su destino busca un lugar donde ser visto.",
    hellinger: "Habla del derecho de pertenencia. Quien es excluido del sistema —aborto, muerto, desheredado, desaparecido— es representado casi siempre por alguien que viene después y repite su destino sin saberlo. El orden sanador es simple y duro a la vez: devolverle el lugar y asumir el propio. Pertenecer no es estar cerca: es dejar de ser negado.",
    healing: "Te doy un lugar en mi corazón y tomo mi propio lugar en la vida.",
  },
  {
    n: 1, roman: "I", name: "El Origen", keyword: "La Raíz", symbol: "La raíz que sostiene",
    tarot: "El Mago", stage: "I. La Raíz",
    description: "El comienzo del linaje. La raíz de la cual provenimos y todo aquello que recibimos antes de poder elegir.\n\nInvita a volver al origen. A recordar que antes de ser individuo fuimos parte de una historia. Puede aparecer cuando necesitás comprender de dónde vienen determinados valores o formas de vivir.",
    question: "¿Qué recibí de quienes estuvieron antes de mí?",
    systemic: "«De ustedes recibí la vida. Tomo lo que puedo. Lo demás queda con ustedes.»",
    theory: "La raíz no se ve, pero sostiene el árbol. Este arcano nombra lo anterior a la biografía: la herencia que llega antes de la elección. No es un pasado muerto: es el suelo. Sin suelo no hay crecimiento; con suelo no hay destino escrito.",
    vsTarot: "El Mago levanta la mano y crea desde el cielo; su poder es individual. El Origen apunta hacia abajo: su fuerza viene de lo recibido. Donde el tarot celebra la capacidad del sujeto, ÁureA recuerda que toda capacidad se apoya en una historia que no elegimos.",
    hellinger: "Hellinger sostiene que la vida es una cadena de dones: los mayores dan, los menores reciben. El desorden aparece cuando un hijo quiere ser igual a sus padres, darles o salvarlos. Este arcano invita a la humildad del receptor: recibir la vida sin cobrar deuda y sin querer devolverla.",
    healing: "Tomo la vida que llegó hasta mí y la llevo hacia adelante.",
  },
  {
    n: 2, roman: "II", name: "La Guardiana", keyword: "El Secreto", symbol: "El umbral callado",
    tarot: "La Sacerdotisa", stage: "I. La Raíz",
    description: "Aquello que fue silenciado, protegido u ocultado: secretos, pérdidas, adopciones, historias no contadas.\n\nPuede señalar que existe algo que todavía no está listo para ser comprendido. No siempre significa que debas descubrir un secreto: a veces significa reconocer simplemente que existe algo que no conocés.",
    question: "¿Qué necesita ser respetado aunque todavía no pueda ser revelado?",
    systemic: "«Respeto lo que fue ocultado. No necesito saberlo todo para honrar mi historia.»",
    theory: "El umbral callado protege y encierra a la vez. La Sacerdotisa guarda llaves; aquí el misterio no es oracular: es familiar. Hay silencios que sostuvieron la continuidad del sistema. Honrarlos no es perpetuarlos: es no arrancarlos a la fuerza antes de tiempo.",
    vsTarot: "La Sacerdotisa se sienta entre dos columnas, dueña del misterio sagrado. La Guardiana custodia un secreto humano: lo no contado, lo que no debe contarse todavía. Su velo no es iluminación: es límite ético hacia lo que el sistema aún no puede mostrar.",
    hellinger: "Hay secretos que pertenecen a los mayores y que un hijo no tiene por qué cargar como misión. Hellinger diferencia el respeto por lo oculto de la curiosidad que invade. El buen orden dice: yo honro lo que no me fue confiado; si algo vuelve a mí, lo recibo con seriedad, no como chisme.",
    healing: "Puedo vivir en paz incluso con aquello que todavía desconozco.",
  },
  {
    n: 3, roman: "III", name: "La Matriarca", keyword: "La Vida", symbol: "El seno que nutre",
    tarot: "La Emperatriz", stage: "I. La Raíz",
    description: "La fuerza femenina que transmite vida, cuidado, nutrición, memoria y continuidad.\n\nHabla de la relación con la madre y con las mujeres del linaje. Puede señalar la necesidad de recibir, cuidar, nutrir o permitirte vivir con mayor plenitud.",
    question: "¿Puedo recibir la vida sin tener que pagarla con sacrificio?",
    systemic: "«Mamá, recibo la vida de vos. Honro a las mujeres que estuvieron antes.»",
    theory: "El seno que nutre no es solo maternidad biológica: es la línea de la vida que continúa. Simbólicamente une tierra, cuerpo y memoria. Cuando se distorsiona, la nutrición se vuelve control o sacrificio; cuando está en orden, la vida fluye y el disfrute deja de ser culpa.",
    vsTarot: "La Emperatriz es naturaleza, sensualidad y abundancia. La Matriarca suma la memoria del linaje femenino: no solo da vida, la transmite. Su símbolo no celebra solo la fertilidad: honra a las madres, abuelas y bisabuelas que hicieron posible este aliento.",
    hellinger: "En el orden de Hellinger, la madre es el puente de la vida, no su dueña. El hijo que se convierte en salvador o en pareja sustituta rompe el orden. Este arcano devuelve a cada quien su rol: la madre da lo que puede; el hijo recibe y crea algo propio sin cargar con el destino de la madre.",
    healing: "Recibo la vida y me permito disfrutarla.",
  },
  {
    n: 4, roman: "IV", name: "El Patriarca", keyword: "La Autoridad", symbol: "La piedra angular",
    tarot: "El Emperador", stage: "I. La Raíz",
    description: "El masculino ancestral: estructura, protección, autoridad, límites, dirección y también las rigideces heredadas.\n\nInvita a revisar cómo te relacionás con autoridad, límites, responsabilidad y poder.",
    question: "¿Qué autoridad heredé y cuál quiero construir?",
    systemic: "«Honro la fuerza que recibí. Tomo lo que protege. Suelto lo que limita.»",
    theory: "La piedra angular ordena la construcción. Este arcano nombra el padre simbólico: quien pone forma, límite y dirección. Su sombra es la rigidez —el imperativo de ser fuerte a cualquier costo—; su don, la estructura que permite que la vida tenga suelo y techo.",
    vsTarot: "El Emperador se sienta en su trono y gobierna. El Patriarca también sostiene el sistema, pero en ÁureA se le pregunta si su autoridad es vida o control. Donde el tarot enfatiza el poder, este arcano examina el linaje de los hombres y el costo de la dureza heredada.",
    hellinger: "Hellinger habla del buen lugar del padre: proteger el espacio de la madre y del hijo, sin fundirse con ellos. Cuando un hijo asume la autoridad del padre o la excesiva responsabilidad, el orden se invierte. Este arcano devuelve la jerarquía: los mayores protegen; el pequeño crece.",
    healing: "Puedo ser fuerte sin repetir la dureza de quienes vinieron antes.",
  },
  {
    n: 5, roman: "V", name: "El Ancestro", keyword: "El Legado", symbol: "El cofre heredado",
    tarot: "El Hierofante", stage: "I. La Raíz",
    description: "Lo recibido de quienes estuvieron antes: valores, historias, talentos, recursos, heridas, conocimientos y posibilidades.\n\nInvita a preguntarte qué heredaste además de las dificultades. El linaje no transmite solamente cargas.",
    question: "¿Qué tesoro de mi historia todavía no estoy reconociendo?",
    systemic: "«Reconozco lo valioso que llegó hasta mí. Lo recibo. Lo transformo en algo nuevo.»",
    theory: "El cofre heredado es el arquetipo del legado dual: adentro hay dolor y también dones. El Ancestro enseña que la herencia no es un veredicto. Se puede abrir el cofre, elegir lo que sirve y honrar lo que no puede llevarse adelante sin negar el origen.",
    vsTarot: "El Hierofante transmite doctrina, fe e institución. El Ancestro transmite linaje: no una religión, sino una historia concreta con nombres y silencios. Su autoridad no viene de la jerarquía sagrada, sino de la cadena de quienes sostuvieron la vida antes que nosotros.",
    hellinger: "Los ancestros no son idealizados: son humanos, con culpa y dignidad. Hellinger invita a mirarlos sin condena ni romanticismo. El cofre es el lugar simbólico donde lo recibido puede ser agradecido y, a la vez, diferenciado: yo no tengo que cargar lo que era de ellos.",
    healing: "Honro mi legado y lo convierto en creación.",
  },
  {
    n: 6, roman: "VI", name: "Los Amantes", keyword: "El Vínculo", symbol: "El nudo del vínculo",
    tarot: "Los Amantes", stage: "II. El Vínculo",
    description: "El vínculo de pareja y la capacidad de elegir desde el amor consciente sin repetir destinos familiares.\n\nHabla de vínculos, elección, deseo y lealtades invisibles.",
    question: "¿Estoy eligiendo a esta persona o estoy intentando reparar una historia anterior?",
    systemic: "«Tu historia es tuya. La mía es mía. Podemos encontrarnos sin cargar con lo de antes.»",
    theory: "El nudo no es solo unión: es también enredo simbólico. La carta pregunta desde dónde se elige. El amor puede ser encuentro de dos libertades o repetición de un guion heredado. El símbolo invita a diferenciar el nudo que une del nudo que ata.",
    vsTarot: "Los Amantes del tarot celebran la elección amorosa y a veces la dualidad moral. En ÁureA la elección se examina bajo la mirada del sistema: no basta con elegir; hay que saber qué historia se está repitiendo en cada deseo de unión.",
    hellinger: "Hellinger observa que muchas parejas actúan lealtades invisibles: uno repite el destino de un excluido del otro sistema, o la unión compensa una pérdida ancestral. El amor sano respeta la pertenencia de cada uno a su familia de origen. Elegir es, también, soltar la fantasía de reparar el pasado del otro.",
    healing: "Te elijo desde quien soy hoy, no desde lo que mi historia necesita reparar.",
  },
  {
    n: 7, roman: "VII", name: "El Heredero", keyword: "La Continuidad", symbol: "La rama que continúa",
    tarot: "El Carro", stage: "II. El Vínculo",
    description: "La generación que recibe algo del sistema y debe decidir qué continúa y qué transforma.\n\nEs una carta de movimiento y decisión. Te pregunta qué estás llevando hacia el futuro y qué necesitás dejar atrás.",
    question: "¿Qué quiero continuar y qué elijo transformar?",
    systemic: "«Honro lo recibido. Elijo con conciencia qué continúa a través de mí.»",
    theory: "La rama que continúa es el símbolo de la transmisión consciente. El heredero no es un duplicado del tronco: es un nuevo crecimiento que recibe savia y, al mismo tiempo, abre dirección propia. La herencia se completa cuando se transforma.",
    vsTarot: "El Carro del tarot es victoria, control y avance triunfal. El Heredero es más íntimo: no se trata de ganar, sino de decidir qué se transmite. El movimiento no es hacia la conquista exterior, sino hacia la continuidad de la vida con elección.",
    hellinger: "En el orden de Hellinger, los hijos no continúan el destino de los padres: reciben la vida y la llevan a su propia dirección. El heredero enredado repite; el heredero en orden agradece y sigue. La lealtad verdadera es honrar el don sin sacrificar la propia biografía.",
    healing: "Honro lo que recibí y elijo conscientemente qué continúa a través de mí.",
  },
  {
    n: 8, roman: "VIII", name: "El Orden", keyword: "La Justicia", symbol: "La balanza del linaje",
    tarot: "La Justicia", stage: "II. El Vínculo",
    description: "Cada persona ocupa un lugar. Representa equilibrio, jerarquía, reconocimiento y pertenencia.\n\nInvita a observar dónde existe desorden: alguien ocupando un lugar que no corresponde, alguien olvidado o responsabilidades asumidas por otra generación.",
    question: "¿Estoy ocupando mi lugar o estoy viviendo una vida que pertenece a alguien más?",
    systemic: "«Ustedes son los grandes. Yo soy el pequeño. Cada uno en su lugar.»",
    theory: "La balanza del linaje pesa pertenencia y jerarquía. El orden no es frialdad: es la forma en que el sistema respira. Cuando alguien asume un lugar ajeno —un hijo que cuida al padre, un hermano que reemplaza a otro—, la balanza se descarga y el sistema busca un correctivo.",
    vsTarot: "La Justicia del tarot pesa actos y castiga o recompensa. El Orden de ÁureA no juzga culpas: reordena lugares. Su escala mide jerarquía y pertenencia, no mérito moral. No se trata de merecer un sitio, sino de no usurpar el de otro.",
    hellinger: "Aquí viven los órdenes del amor de Hellinger: jerarquía (los mayores antes), cronología (cada quien en su tiempo) y equilibrio entre dar y recibir. El «buen orden» devuelve a cada uno su lugar. Sanar no es compensar el destino ajeno: es asumir el propio con gratitud.",
    healing: "Cuando cada uno ocupa su lugar, yo puedo ocupar el mío.",
  },
  {
    n: 9, roman: "IX", name: "El Buscador", keyword: "La Ausencia", symbol: "La ausencia iluminada",
    tarot: "El Ermitaño", stage: "II. El Vínculo",
    description: "La ausencia de alguien importante: un padre que no estuvo, un hijo perdido, un familiar desaparecido o un vacío dentro del árbol.\n\nPuede señalar un vacío que sigue teniendo presencia. La ausencia también pertenece al sistema.",
    question: "¿Qué ausencia sigue ocupando un lugar en mi vida?",
    systemic: "«Reconozco tu ausencia. No lleno tu lugar. Yo tomo el mío.»",
    theory: "La ausencia iluminada es el vacío que aún proyecta luz. El Ermitaño busca solo; el Buscador busca lo que falta. Simbólicamente, el espacio vacío no es nada: es un punto de atracción del sistema, tan vivo como un recuerdo.",
    vsTarot: "El Ermitaño se retira con su linterna hacia la sabiduría interior. El Buscador no se retira: indaga el hueco del árbol genealógico. La soledad del tarot se transforma aquí en duelo incompleto o en búsqueda de alguien que el sistema dejó de nombrar.",
    hellinger: "Hellinger insiste: lo excluido o el muerto sin duelo sigue presente en el sistema, y alguien lo carga. La ausencia no se llena con identificación ni con fantasías de rescate. El movimiento sanador es nombrar, honrar y devolver el destino a quien pertenece.",
    healing: "Puedo honrar tu ausencia sin convertirla en mi destino.",
  },
  {
    n: 10, roman: "X", name: "La Repetición", keyword: "Los Patrones", symbol: "La rueda de los retratos",
    tarot: "La Rueda de la Fortuna", stage: "III. El Patrón",
    description: "Patrones que se repiten generación tras generación: vínculos, pérdidas, conflictos, nombres, destinos.\n\nEs una invitación a detener el piloto automático. La repetición se convierte en conciencia cuando logramos verla.",
    question: "¿Qué historia parece repetirse a través de mí?",
    systemic: "«Reconozco el patrón. No tengo que continuarlo. Puedo elegir otro camino.»",
    theory: "La rueda de los retratos es el mandala del destino heredado. Lo que no se elabora tiende a repetirse en forma, no en contenido exacto. La carta no condena el ciclo: lo vuelve visible, y lo visible deja de ser destino ciego.",
    vsTarot: "La Rueda de la Fortuna gira por azar y fortuna. La Repetición gira por lealtad y memoria. No es suerte: es un guion que el sistema escribe de nuevo hasta que alguien dice «basta con verlo».",
    hellinger: "El entrelazamiento hellingeriano: un descendiente carga sentimientos o destinos que no le corresponden —culpa, lealtad al sufrimiento de un excluido— y repite. La salida no es romper el vínculo, sino honrar al otro y devolverle su historia. La repetición cesa cuando se ve con amor y verdad.",
    healing: "Puedo reconocir la repetición sin tener que continuarla.",
  },
  {
    n: 11, roman: "XI", name: "La Fuerza", keyword: "La Resiliencia", symbol: "El león amansado",
    tarot: "La Fuerza", stage: "III. El Patrón",
    description: "La capacidad de sobrevivir, resistir y transformar aquello que fue recibido.\n\nNo se trata de romantizar el sufrimiento, sino de reconocer que sobrevivir no tiene por qué convertirse en la única forma de vivir.",
    question: "¿Qué fuerza desarrollé para sobrevivir y cómo puedo usarla ahora para vivir?",
    systemic: "«Reconozco mi fuerza. La uso para crear, no solo para resistir.»",
    theory: "El león amansado es la potencia domada sin violencia: instinto que se vuelve presencia. La fuerza aquí no es dureza exterior: es la capacidad interior de sostener lo vivido sin quedar atrapada en el modo superviviente.",
    vsTarot: "La Fuerza del tarot domestica al león con suavidad: virtud que gobierna los instintos. En ÁureA el león también es el trauma y la respuesta de sobrevivencia. La victoria no es controlar: es dejar de vivir en alerta permanente.",
    hellinger: "Quienes atravesaron situaciones extremas desarrollan lealtad al sufrimiento: si yo me libero, traiciono a quienes no pudieron. Hellinger diferencia compasión de identificación. Honrar lo vivido incluye el permiso de vivir mejor que quien estuvo antes.",
    healing: "Ya no necesito sobrevivir aquello que hoy puedo transformar.",
  },
  {
    n: 12, roman: "XII", name: "El Sacrificio", keyword: "La Lealtad Invisible", symbol: "El nudo invisible",
    tarot: "El Colgado", stage: "III. El Patrón",
    description: "El sacrificio inconsciente, la identificación con alguien del sistema y la sensación de quedar suspendido en una historia que no comenzó con uno mismo.\n\nPuede mostrar una vida detenida por una lealtad invisible.",
    question: "¿Por quién estoy sacrificando mi propia vida?",
    systemic: "«Te veo. Honro tu destino. Tu destino no tiene que continuar a través de mí.»",
    theory: "El nudo invisible ata sin cuerda. El Colgado del tarot elige la suspensión; el Sacrificio de ÁureA muchas veces no elige: hereda la inmovilidad. El símbolo muestra una vida puesta entre paréntesis por amor mal entendido.",
    vsTarot: "El Colgado suspende la mirada y ve al revés: iniciación, entrega voluntaria. El Sacrificio puede ser entrega consciente o redención inconsciente. La diferencia está en la libertad: no todo sacrificio es santo; muchos son deudas que el sistema cobra sin factura.",
    hellinger: "Lealtad invisible: amar al otro repitiendo su sufrimiento. Hellinger propone el movimiento de soltar con respeto —«te llevo en el corazón, pero vivo mi vida»—. El amor que es verdad no necesita mártires; necesita a los vivos presentes en su propia biografía.",
    healing: "Puedo amarte sin repetir tu sufrimiento.",
  },
  {
    n: 13, roman: "XIII", name: "El Cambio", keyword: "La Transformación", symbol: "La semilla que rompe",
    tarot: "La Muerte", stage: "IV. La Transformación",
    description: "El cierre de un ciclo y la posibilidad de dejar morir una forma antigua de pertenecer.\n\nNo habla de muerte literal. Habla de aquello que terminó y necesita dejar de ser sostenido para permitir el nacimiento de algo nuevo.",
    question: "¿Qué forma antigua de mí necesita terminar?",
    systemic: "«Honro lo que fue. Permito que esta etapa termine. Doy lugar a lo nuevo.»",
    theory: "La semilla que rompe contiene la muerte de la forma y el nacimiento del ser. Transformar no es mejorar: es cambiar de estado. El símbolo recuerda que sin disolución no hay continuidad: el abono del ciclo viejo alimenta la siguiente siembra.",
    vsTarot: "La Muerte del tarot es corte, final y crisis. El Cambio de ÁureA insiste en la semilla: no solo lo que muere, sino lo que se prepara a nacer. El énfasis no es el fin en sí, sino la forma que puede venir después.",
    hellinger: "Aceptar la realidad —lo que fue, es y no puede deshacerse— es uno de los movimientos más profundos de Hellinger. El duelo es el arte de dejar ir sin negar. Cuando un ciclo familiar termina con verdad, el sistema recupera energía para la vida.",
    healing: "Dejo morir lo que ya cumplió su propósito y doy lugar a lo nuevo.",
  },
  {
    n: 14, roman: "XIV", name: "La Alquimia", keyword: "La Reconciliación", symbol: "Los opuestos que se encuentran",
    tarot: "La Templanza", stage: "IV. La Transformación",
    description: "La integración de opuestos: masculino y femenino, pasado y presente, dolor y amor, pertenencia y libertad.\n\nNo significa aprobar aquello que ocurrió; significa poder integrarlo sin quedar definido por ello.",
    question: "¿Qué partes de mi historia estoy intentando mantener separadas?",
    systemic: "«Reconozco ambas partes. Integro lo aprendido y continúo mi camino.»",
    theory: "La alquimia une lo que la mente separó. Los opuestos no se anulan: se tensan en una tercera posición. El símbolo de los dos vasos comunica que la reconciliación es un flujo, no una fusión. La paz nace de la totalidad, no del triunfo de un polo.",
    vsTarot: "La Templanza mezcla agua y vino en equilibrio angelical. La Alquimia hereda ese gesto y lo aplica a la historia personal: no se trata de mezclarlo todo, sino de permitir que lo negado vuelva al mismo recipiente que la vida.",
    hellinger: "Hellinger habla del amor que es verdad: ver lo real sin adornos y, aun así, permanecer en contacto. La reconciliación sistémica no borra culpas; devuelve la realidad a cada quien. Integrar es dejar de dividir el mundo en buenos y malos, para poder amar completo.",
    healing: "Integro mi historia sin quedar atrapado en ella.",
  },
  {
    n: 15, roman: "XV", name: "La Sombra", keyword: "Lo Oculto", symbol: "El rostro no mirado",
    tarot: "El Diablo", stage: "IV. La Transformación",
    description: "Aquello que el sistema no quiso mirar: secretos, culpas, exclusiones, traumas y aspectos negados.\n\nLa sombra no es necesariamente algo malo. Es aquello que todavía no ha sido integrado a la conciencia.",
    question: "¿Qué parte de mí o de mi historia estoy intentando no mirar?",
    systemic: "«También esto forma parte de mí. Puedo mirarlo sin juzgarlo.»",
    theory: "El rostro no mirado no es monstruo: es lo que quedó fuera del foco. La sombra contiene miedo y también vitalidad reprimida. Iluminarla no es exhibirla: es asumirla como parte de la totalidad para que deje de manejar el destino desde atrás del telón.",
    vsTarot: "El Diablo del tarot marca atadura, tentación y materialismo. La Sombra de ÁureA no es pecado: es lo negado por el sistema —el secreto, el excluido, la culpa colectiva—. El poder de la carta no está en la tentación, sino en la ceguera que el ocultamiento produce.",
    hellinger: "Lo que no se mira en la familia —abortos, violencias, locura, pobreza, crimen— carga a la generación siguiente. Hellinger no pide confesión pública: pide reconocimiento interior y, cuando corresponde, duelo. Mirar la sombra con respeto es el primer acto de libertad.",
    healing: "Lo que puedo mirar con conciencia deja de gobernarme desde la oscuridad.",
  },
  {
    n: 16, roman: "XVI", name: "La Torre", keyword: "La Ruptura", symbol: "El rayo que parte la torre",
    tarot: "La Torre", stage: "IV. La Transformación",
    description: "El acontecimiento que rompe el equilibrio del sistema: separación, migración, guerra, pérdida, exilio, crisis o verdad revelada.\n\nRepresenta esos momentos en los que la estructura conocida ya no puede sostenerse.",
    question: "¿Qué estructura de mi vida ya no puede continuar como antes?",
    systemic: "«Cuando lo conocido cae, busco lo que permanece.»",
    theory: "El rayo no es castigo: es claridad abrupta. La torre es la construcción de mentiras útiles o de roles rígidos que se derrumban para liberar. Aunque duela, el derrumbe revela cimientos: a veces solo al caer se ve sobre qué se estaba parado.",
    vsTarot: "La Torre del tarot es catástrofe y revelación divina. En ÁureA el rayo también puede ser una verdad familiar que por fin se nombra: migración, exilio, separación. El énfasis está en la estructura que ya no podía seguir fingiendo solidez.",
    hellinger: "Muchas crisis sistémicas son el costo de un orden mentiroso: secretos que estallan, lealtades rotas. Hellinger invita a sostener la realidad cuando la estructura cae, sin buscar culpables rápidos. Lo que se derrumba era, a veces, el obstáculo para el amor verdadero.",
    healing: "Cuando una estructura cae, puedo construir desde un lugar más verdadero.",
  },
  {
    n: 17, roman: "XVII", name: "La Estrella", keyword: "La Esperanza", symbol: "La semilla bajo el cielo",
    tarot: "La Estrella", stage: "V. La Conciencia",
    description: "La posibilidad de que una nueva generación transforme el destino sin negar de dónde viene.\n\nNo propone olvidar el pasado. Propone permitir que el futuro sea diferente.",
    question: "¿Qué nueva posibilidad quiero ofrecerle a mi historia?",
    systemic: "«Recibo la vida de antes. Yo agrego algo nuevo. Que nazca con más libertad.»",
    theory: "La semilla bajo el cielo es la promesa contenida. La Estrella no niega la oscuridad previa: la convierte en suelo. Simbólicamente une profundidad (semilla) y horizonte (cielo): el futuro se siembra desde lo heredado, no contra lo heredado.",
    vsTarot: "La Estrella del tarot vierte agua y regenera tras la Torre. La Estrella de ÁureA subraya la transmisión: la esperanza es generacional. No es solo consuelo personal: es permiso para que venga una vida distinta a través de quien se atreve a imaginarla.",
    hellinger: "El movimiento de Hellinger hacia adelante se llama vivir. Los hijos pueden honrar a los mayores viviendo plenamente. La esperanza sistémica no borra la historia: la agradece y deja de usarla como cadena. Lo nuevo nace cuando el pasado es reconocido, no cuando es negado.",
    healing: "Mi historia me precede, pero no determina todo lo que puedo crear.",
  },
  {
    n: 18, roman: "XVIII", name: "La Luna", keyword: "La Memoria Inconsciente", symbol: "El agua que refleja",
    tarot: "La Luna", stage: "V. La Conciencia",
    description: "Los contenidos emocionales heredados que viven debajo de la conciencia: miedos, sueños, recuerdos y patrones invisibles.\n\nNo todo lo que sentimos comenzó en el presente, pero sentir algo no demuestra por sí solo su origen ancestral.",
    question: "¿Qué emoción aparece en mí y qué necesita ser escuchado?",
    systemic: "«Nombro lo que siento sin convertirlo en sentencia.»",
    theory: "El agua que refleja distorsiona y revela a la vez. La Luna gobierna lo no racional: el cuerpo, el sueño, la intuición y el miedo. El símbolo pide humildad epistémica: no toda emoción es verdad última, pero toda emoción merece ser escuchada.",
    vsTarot: "La Luna del tarot induce ilusión, viaje nocturno y miedo animal. La Luna de ÁureA es memoria inconsciente y clima emocional heredado. Su pregunta no es «qué me engaña», sino «qué eco suena en mí que quizás no empezó conmigo».",
    hellinger: "Hellinger observa que los sentimientos del presente a menudo son amplificados por destinos del pasado —culpa excesiva, miedo de pertenecer, alegría prohibida—. La solución no es diagnosticar el origen con certeza, sino devolver proporción: sentir sin cargar al sistema desde el cuerpo de uno.",
    healing: "Escucho lo profundo de mí sin convertir cada emoción en una sentencia.",
  },
  {
    n: 19, roman: "XIX", name: "El Sol", keyword: "La Vida Plena", symbol: "El mediodía de la vida",
    tarot: "El Sol", stage: "V. La Conciencia",
    description: "Vitalidad, alegría, presencia y permiso para vivir plenamente más allá de las cargas heredadas.\n\nHabla de recuperar el derecho a disfrutar, crear, amar, expresarte y ocupar espacio.",
    question: "¿Dónde necesito permitirme vivir más plenamente?",
    systemic: "«Gracias por la vida. La recibo. Y ahora me permito vivirla.»",
    theory: "El mediodía es el momento en que la sombra es más corta: la vida se ve entera. El Sol no es éxito exterior: es presencia sin exilio interior. Simbólicamente, el cuerpo, el juego y la luz cotidiana se liberan de la urgencia de justificar el derecho a existir.",
    vsTarot: "El Sol del tarot es claridad, infancia y victoria sobre la niebla. El Sol de ÁureA es especialmente un acto de pertenencia: vivir con plenitud puede ser el mejor homenaje a quienes no pudieron hacerlo. La alegría deja de ser lujo y se vuelve reconocimiento.",
    hellinger: "Los niños llevan la vida de los mayores hacia adelante. Vivir plena y alegremente no es olvido: es la forma en que el sistema continúa. Hellinger diría que la gratitud por la vida es el movimiento que cierra el duelo y abre el futuro.",
    healing: "Honro a quienes vinieron antes viviendo plenamente mi propia vida.",
  },
  {
    n: 20, roman: "XX", name: "El Llamado", keyword: "La Conciencia", symbol: "La trompeta del despertar",
    tarot: "El Juicio", stage: "VI. El Despertar",
    description: "El momento en que una persona comprende que está repitiendo algo del sistema y decide mirar su historia de otra manera.\n\nEs el despertar. Algo que antes parecía inevitable comienza a ser visto como una posibilidad de elección.",
    question: "¿Qué estoy viendo ahora que antes no podía ver?",
    systemic: "«Ahora puedo verlo. Gracias por haber llegado hasta mí. Puedo elegir otra manera.»",
    theory: "La trompeta no ordena: llama. El despertar no es un castigo divino sino una invitación a la conciencia. El umbral entre destino y elección es fino: una sola mirada nueva sobre lo viejo cambia el peso de la herencia.",
    vsTarot: "El Juicio del tarot evoca resurrección y llamado final. El Llamado de ÁureA es secular y cotidiano: el instante en que el patrón se hace visible. No hay tribunal: hay responsabilidad. Ver es el primer acto de libertad.",
    hellinger: "El insight hellingeriano no es solo insight cognitivo: es movimiento del alma. Cuando alguien ve con verdad su lealtad y devuelve lo ajeno, el sistema entero respira distinto. El llamado es hacia la responsabilidad adulta: amar sin enredo y pertenecer sin sumisión.",
    healing: "Cuando puedo ver mi historia, puedo comenzar a elegir mi respuesta.",
  },
  {
    n: 21, roman: "XXI", name: "El Mundo", keyword: "La Integración", symbol: "El círculo que se cierra",
    tarot: "El Mundo", stage: "VI. El Despertar",
    description: "El cierre del recorrido: reconocer el sistema, tomar la vida recibida y ocupar el propio lugar.\n\nNo significa que todo esté resuelto. Significa que ya no necesitás negar ninguna parte de tu recorrido para seguir avanzando.",
    question: "¿Qué puedo integrar para sentirme completo y avanzar?",
    systemic: "«Honro lo que fue. Reconozco mi lugar. Camino hacia mi propia vida.»",
    theory: "El círculo que se cierra no es círculo vicioso: es totalidad. Los cuatro extremos del símbolo sugieren los polos de la existencia integrados. El Mundo es pertenencia sin fusionarse, memoria sin peso muerto y destino sin negar el origen.",
    vsTarot: "El Mundo del tarot es culminación, éxito y danza cósmica. El Mundo de ÁureA es integración sistémica: no el final del viaje, sino el momento en que el viajero ya no discute con su mapa. La victoria es la paz con la historia.",
    hellinger: "Hellinger habla del alma en paz con la realidad. El movimiento final es agradecer la vida tal como vino —con pérdidas y dones— y seguir caminando. Quien se separa con amor del pasado sin negarlo deja de cargar el destino del sistema y empieza a caminar el propio.",
    healing: "Tomo la vida que recibí, honro mi historia y avanzo hacia mi propio destino.",
  },
];

const CARD_IMAGES = {
  0: "assets/cards/00-el-errante.webp",
  1: "assets/cards/01-el-origen.webp",
  2: "assets/cards/02-la-guardiana.webp",
  3: "assets/cards/03-la-matriarca.webp",
  4: "assets/cards/04-el-patriarca.webp",
  5: "assets/cards/05-el-ancestro.webp",
  6: "assets/cards/06-los-amantes.webp",
  7: "assets/cards/07-el-heredero.webp",
  8: "assets/cards/08-el-orden.webp",
  9: "assets/cards/09-el-buscador.webp",
  10: "assets/cards/10-la-repeticion.webp",
  11: "assets/cards/11-la-fuerza.webp",
  12: "assets/cards/12-el-sacrificio.webp",
  13: "assets/cards/13-el-cambio.webp",
  14: "assets/cards/14-la-alquimia.webp",
  15: "assets/cards/15-la-sombra.webp",
  16: "assets/cards/16-la-torre.webp",
  17: "assets/cards/17-la-estrella.webp",
  18: "assets/cards/18-la-luna.webp",
  19: "assets/cards/19-el-sol.webp",
  20: "assets/cards/20-el-llamado.webp",
  21: "assets/cards/21-el-mundo.webp",
};

const POSITIONS = [
  { key: "origen", label: "El origen / La raíz" },
  { key: "presente", label: "Lo presente / La tensión" },
  { key: "movimiento", label: "El movimiento / La integración" },
];

/* ========================= UTILIDADES ========================= */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const pad2 = (n) => String(n).padStart(2, "0");

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ========================= ICONOS SVG ========================= */
const ICON_PATHS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  arrowLeft: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/>',
  cards: '<rect x="3" y="6" width="11" height="15" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v13"/>',
  canvas: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
  printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 17h10v4H7z"/>',
  bookmark: '<path d="M6 3h12v18l-6-4-6 4z"/>',
  infinity: '<path d="M18.18 8c5.1 0 5.1 8 0 8-5.1 0-7.13-8-12.74-8-4.58 0-4.58 8 0 8 5.6 0 7.64-8 12.74-8z"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 2.5-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 15c2.5 0 4 1.5 4 4"/>',
  pen: '<path d="M4 20l4-1L19 8l-3-3L5 16z"/><path d="M13 6l3 3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.5M8.2 13.2l7.6 4.5"/>',
  copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  download: '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/>',
  external: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  present: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M10 8l5 3-5 3z"/><path d="M8 21h8"/>',
  trash: '<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/>',
  orbit: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
};

function iconSvg(name) {
  const body = ICON_PATHS[name] || ICON_PATHS.sparkle;
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + "</svg>"
  );
}

function paintIcons(root = document) {
  $$("[data-icon]", root).forEach((el) => {
    if (el.dataset.iconPainted === "1") return;
    el.innerHTML = iconSvg(el.dataset.icon);
    el.dataset.iconPainted = "1";
  });
}

function cardByNumber(n) {
  return CARDS.find((c) => c.n === Number(n));
}

/** Devuelve la imagen real del arcano; null si todavía no existe. */
function getCardImage(number) {
  const path = CARD_IMAGES[Number(number)];
  return path || null;
}

function setMsg(el, text, kind) {
  if (!el) return;
  el.textContent = text || "";
  el.classList.remove("is-ok", "is-error", "is-info");
  if (kind) el.classList.add("is-" + kind);
}

let toastTimer = null;
function toast(text) {
  const el = $("#toast");
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
}

async function copyText(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (e) { /* sigue con el fallback */ }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  } catch (e) {
    return false;
  }
}

async function shareContent(title, text) {
  const coarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  const mobileUA = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (navigator.share && (coarse || mobileUA)) {
    try {
      await navigator.share({ title: title, text: text });
      return "shared";
    } catch (e) {
      if (e && e.name === "AbortError") return "cancelled";
    }
  }
  const ok = await copyText(text);
  if (ok) toast("Texto copiado para compartir.");
  else toast("No se pudo compartir. Copiá el texto manualmente.");
  return ok ? "copied" : "error";
}

function dayKey(date) {
  const d = date instanceof Date ? date : new Date(date);
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
    }).format(new Date(iso));
  } catch (e) {
    return new Date(iso).toLocaleString();
  }
}

function isConfiguredUrl(url) {
  return typeof url === "string" && url.trim() !== "" && !/PEGAR_AQUI/i.test(url);
}

const SUPABASE_READY =
  /^https:\/\/.+/i.test(SUPABASE_URL || "") &&
  typeof SUPABASE_ANON_KEY === "string" &&
  SUPABASE_ANON_KEY.length > 40 &&
  !/PEGAR_AQUI/i.test(SUPABASE_ANON_KEY);

/* ========================= FONDO ESTRELLADO ========================= */
function initStarfield() {
  const canvas = $("#starfield");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const palette = ["255,247,230", "217,178,100", "186,170,255", "255,255,255"];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(220, Math.round((width * height) / 9000));
    stars = new Array(count).fill(0).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random() * 0.6 + 0.2,
      tw: Math.random() * 0.02 + 0.004,
      vx: (Math.random() - 0.5) * 0.05,
      vy: (Math.random() - 0.5) * 0.05,
      c: palette[Math.floor(Math.random() * palette.length)],
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const s of stars) {
      s.a += s.tw;
      const alpha = 0.28 + Math.abs(Math.sin(s.a)) * 0.6;
      if (!reduce) {
        s.x += s.vx; s.y += s.vy;
        if (s.x < 0) s.x = width; if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height; if (s.y > height) s.y = 0;
      }
      ctx.beginPath();
      ctx.fillStyle = "rgba(" + s.c + "," + alpha.toFixed(3) + ")";
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduce) requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", () => { dpr = Math.min(window.devicePixelRatio || 1, 2); resize(); if (reduce) draw(); });
}

/* ========================= APARICIÓN PROGRESIVA ========================= */
function initReveal() {
  const items = $$(".reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

/* ========================= ESTADO ========================= */
const state = {
  user: null,
  profile: null,
  daily: null,
  spread: null,
  workSpread: null,
  workSize: 3,
  pendingReset: false,
  arcanQuery: "",
  arcanStage: "all",
  present: null,
};

let sbClient = null;

function initSupabase() {
  if (!SUPABASE_READY) {
    const banner = $("#config-banner");
    if (banner) banner.hidden = false;
    return;
  }
  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    const banner = $("#config-banner");
    if (banner) {
      banner.hidden = false;
      banner.innerHTML = "<strong>CONFIGURACIÓN:</strong> No se pudo cargar la librería de Supabase. Verificá tu conexión a internet y recargá la página.";
    }
    return;
  }
  sbClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

function requireConfig(target) {
  if (SUPABASE_READY && sbClient) return true;
  toast("Supabase todavía no está configurado.");
  if (target) setMsg(target, "Supabase todavía no está configurado.", "error");
  return false;
}

/* ========================= CAPTCHA · CLOUDFLARE TURNSTILE =========================
   Dejá TURNSTILE_SITE_KEY vacío para desactivar el captcha por completo: no se
   muestra ningún widget ni se bloquea el registro. Para activarlo:
     1. Crear el widget en https://dash.cloudflare.com/?to=/:account/turnstile
     2. Pegar acá la Site Key.
     3. En Supabase → Authentication → Attack Protection, pegar la Secret Key.
   ================================================================================ */
const TURNSTILE_SITE_KEY = "";

const turnstileWidgets = {};
let turnstilePolling = false;

function turnstileEnabled() {
  return !!TURNSTILE_SITE_KEY;
}

function whenTurnstileReady(callback) {
  if (!turnstileEnabled()) return;
  if (window.turnstile) { callback(); return; }
  if (turnstilePolling) return;
  turnstilePolling = true;
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    if (window.turnstile) {
      clearInterval(timer);
      turnstilePolling = false;
      callback();
    } else if (tries > 60) {
      // El script no cargó (bloqueador, sin red): se libera el estado
      // para que un próximo intento vuelva a probar.
      clearInterval(timer);
      turnstilePolling = false;
    }
  }, 200);
}

function initTurnstile() {
  if (!turnstileEnabled()) return;
  whenTurnstileReady(() => {
    $$("[data-turnstile]").forEach((slot) => renderTurnstile(slot));
  });
}

function renderTurnstile(slot) {
  if (!turnstileEnabled() || !window.turnstile || !slot) return;
  const key = slot.dataset.turnstile;
  slot.hidden = false;
  if (turnstileWidgets[key]) return;
  try {
    turnstileWidgets[key] = window.turnstile.render(slot, {
      sitekey: TURNSTILE_SITE_KEY,
      theme: "dark",
      language: "es",
      callback: (token) => { turnstileWidgets[key + ":token"] = token; },
      "expired-callback": () => { turnstileWidgets[key + ":token"] = ""; },
      "error-callback": () => { turnstileWidgets[key + ":token"] = ""; },
    });
  } catch (e) {
    slot.hidden = true;
  }
}

function turnstileToken(key) {
  if (!turnstileEnabled()) return undefined;
  return turnstileWidgets[key + ":token"] || "";
}

function requireTurnstile(key, msgEl) {
  if (!turnstileEnabled()) return true;
  if (turnstileToken(key)) return true;
  setMsg(msgEl, "Completá la verificación de seguridad para continuar.", "error");
  return false;
}

function resetTurnstile(key) {
  if (!turnstileEnabled()) return;
  const widgetId = turnstileWidgets[key];
  if (widgetId && window.turnstile) {
    try { window.turnstile.reset(widgetId); } catch (e) { /* widget no disponible */ }
  }
  turnstileWidgets[key + ":token"] = "";
}

/* ========================= MODAL ========================= */
let lastFocused = null;

function openModal(html) {
  const modal = $("#modal");
  if (!modal) return;
  lastFocused = document.activeElement;
  $("#modal-body").innerHTML = html;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  bindCardImages($("#modal-body"));
  const closeBtn = $(".modal-close", modal);
  if (closeBtn) closeBtn.focus();
}

function closeModal() {
  const modal = $("#modal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  $("#modal-body").innerHTML = "";
  document.body.style.overflow = "";
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

function bindCardImages(root = document) {
  $$("img.card-art", root).forEach((img) => {
    if (img.dataset.bound === "1") return;
    img.dataset.bound = "1";
    img.addEventListener("error", () => {
      const holder = img.closest(".face-front-inner, .card-media, .modal-card, .home-daily-media") || img.parentElement;
      const card = cardByNumber(img.dataset.card);
      if (!holder || !card) { img.style.visibility = "hidden"; return; }
      holder.innerHTML =
        '<div class="card-fallback">' +
        '<span class="fb-num">' + escapeHtml(card.roman) + "</span>" +
        '<span class="fb-name">' + escapeHtml(card.name) + "</span>" +
        '<span class="fb-symbol">' + escapeHtml(card.symbol) + "</span>" +
        "</div>";
    });
  });
}

function openArcano(n) {
  const card = cardByNumber(n);
  if (!card) return;
  openSlide(arcanoSlideHTML(card), card.name);
}

/* ========================= BOTTOM SHEET · PROFUNDIZAR ========================= */
let slideLastFocused = null;
let slideDrag = null;

function openSlide(html, title) {
  const slide = $("#slide");
  if (!slide) return;
  slideLastFocused = document.activeElement;
  const body = $("#slide-body");
  body.innerHTML = html;
  body.scrollTop = 0;
  const barTitle = $("#slide-bar-title");
  if (barTitle) barTitle.textContent = title || "Profundizar en el arcano";
  slide.hidden = false;
  document.body.style.overflow = "hidden";
  bindCardImages(body);
  requestAnimationFrame(() => {
    slide.classList.add("is-open");
    const closeBtn = $(".slide-close", slide);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function closeSlide() {
  const slide = $("#slide");
  if (!slide || slide.hidden) return;
  slide.classList.remove("is-open");
  document.body.style.overflow = "";
  window.setTimeout(() => {
    if (!slide.classList.contains("is-open")) {
      slide.hidden = true;
      $("#slide-body").innerHTML = "";
    }
  }, 480);
  if (slideLastFocused && typeof slideLastFocused.focus === "function") slideLastFocused.focus();
}

/* Barra del sheet: arrastrar hacia abajo o tocar para cerrar */
function initSlideDrag() {
  const bar = $(".slide-bar");
  const panel = $(".slide-panel");
  if (!bar || !panel || bar.dataset.dragBound) return;
  bar.dataset.dragBound = "1";

  let lastDragAt = 0;

  bar.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("[data-slide-close]")) return;
    lastDragAt = 0;
    slideDrag = {
      id: event.pointerId,
      startY: event.clientY,
      dy: 0,
      time: Date.now(),
    };
    panel.style.transition = "none";
    bar.classList.add("is-dragging");
    try { bar.setPointerCapture(event.pointerId); } catch (e) { /* sin captura */ }
  });

  bar.addEventListener("pointermove", (event) => {
    if (!slideDrag || event.pointerId !== slideDrag.id) return;
    const dy = Math.max(0, event.clientY - slideDrag.startY);
    slideDrag.dy = dy;
    if (dy > 8) lastDragAt = Date.now();
    panel.style.transform = "translateY(" + dy + "px)";
  });

  function endDrag(event) {
    if (!slideDrag || event.pointerId !== slideDrag.id) return;
    const dy = slideDrag.dy;
    const elapsed = Math.max(1, Date.now() - slideDrag.time);
    const fast = dy / elapsed > 0.55;
    slideDrag = null;
    bar.classList.remove("is-dragging");
    panel.style.transition = "";
    panel.style.transform = "";
    if (dy > 120 || (fast && dy > 40)) closeSlide();
  }

  bar.addEventListener("pointerup", endDrag);
  bar.addEventListener("pointercancel", endDrag);

  // Un toque simple en la barra (sin arrastre) también cierra el panel.
  bar.addEventListener("click", (event) => {
    if (event.target.closest("[data-slide-close]")) return;
    if (Date.now() - lastDragAt < 500) return;
    closeSlide();
  });
}

/* ========================= CARTA AMPLIADA (LIGHTBOX) ========================= */
let zoomCardNumber = null;
let zoomLastFocused = null;

function renderZoomCard() {
  const card = cardByNumber(zoomCardNumber);
  if (!card) return;
  const img = $("#zoom-img");
  const fallback = $("#zoom-fallback");
  const src = getCardImage(card.n);

  if (img && fallback) {
    if (src) {
      img.src = src;
      img.alt = card.name;
      img.hidden = false;
      fallback.hidden = true;
      img.style.animation = "none";
      void img.offsetWidth;
      img.style.animation = "presentIn 0.28s ease both";
    } else {
      img.hidden = true;
      img.removeAttribute("src");
      fallback.hidden = false;
      fallback.innerHTML =
        '<span class="fb-num">' + escapeHtml(card.roman) + "</span>" +
        '<span class="fb-name">' + escapeHtml(card.name) + "</span>" +
        '<span class="fb-symbol">' + escapeHtml(card.symbol) + "</span>";
    }
  }

  const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
  set("#zoom-label", "Arcano " + card.roman);
  set("#zoom-name", card.name);
  set("#zoom-keyword", card.keyword);
  const index = CARDS.findIndex((c) => c.n === card.n);
  set("#zoom-counter", (index + 1) + " / " + CARDS.length);
}

function openCardZoom(n) {
  const card = cardByNumber(n);
  const zoom = $("#zoom");
  if (!card || !zoom) return;
  zoomCardNumber = card.n;
  zoomLastFocused = document.activeElement;
  renderZoomCard();

  zoom.hidden = false;
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    zoom.classList.add("is-open");
    const closeBtn = $(".zoom-close", zoom);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  });
}

function zoomStep(delta) {
  if (zoomCardNumber === null) return;
  const index = CARDS.findIndex((c) => c.n === Number(zoomCardNumber));
  if (index < 0) return;
  const next = (index + delta + CARDS.length) % CARDS.length;
  zoomCardNumber = CARDS[next].n;
  renderZoomCard();
}

function closeCardZoom(restoreFocus = true) {
  const zoom = $("#zoom");
  if (!zoom || zoom.hidden) return;
  zoom.classList.remove("is-open");
  const slide = $("#slide");
  const slideOpen = slide && !slide.hidden;
  if (!slideOpen) document.body.style.overflow = "";
  window.setTimeout(() => {
    if (!zoom.classList.contains("is-open")) {
      zoom.hidden = true;
    }
  }, 260);
  if (restoreFocus && zoomLastFocused && typeof zoomLastFocused.focus === "function") {
    zoomLastFocused.focus({ preventScroll: true });
  }
  zoomLastFocused = null;
}

function zoomToDeep() {
  const n = zoomCardNumber;
  closeCardZoom(false);
  if (typeof n === "number") {
    document.body.style.overflow = "hidden";
    openArcano(n);
  }
}

function arcanoSlideHTML(card) {
  return (
    '<div class="slide-hero">' +
      '<button class="modal-card" type="button" data-zoom-card="' + card.n + '" aria-label="Ver la carta en grande">' +
        (getCardImage(card.n)
          ? '<img class="card-art" data-card="' + card.n + '" src="' + getCardImage(card.n) + '" alt="' + escapeHtml(card.name) + '">'
          : '<div class="card-fallback"><span class="fb-num">' + escapeHtml(card.roman) + '</span><span class="fb-name">' + escapeHtml(card.name) + "</span></div>") +
      "</button>" +
      "<div>" +
        '<p class="modal-label" id="slide-title">Arcano ' + escapeHtml(card.roman) + "</p>" +
        '<h3 class="modal-title">' + escapeHtml(card.name) + "</h3>" +
        '<p class="modal-keyword">' + escapeHtml(card.keyword) + "</p>" +
        '<div class="modal-block"><h4>Símbolo</h4><p>' + escapeHtml(card.symbol) + "</p></div>" +
      "</div>" +
    "</div>" +
    '<div class="modal-block"><h4>Significado</h4><p>' + escapeHtml(card.description) + "</p></div>" +
    '<div class="slide-healing">' +
      '<p class="slide-healing-label"><span aria-hidden="true">✦</span> Frase sistémica</p>' +
      "<p>" + escapeHtml(card.systemic) + "</p>" +
    "</div>" +
    '<div class="modal-block"><h4>Pregunta de integración</h4><p>' + escapeHtml(card.question) + "</p></div>" +
    '<div class="slide-healing">' +
      '<p class="slide-healing-label"><span aria-hidden="true">✦</span> Frase sanadora</p>' +
      "<p>«" + escapeHtml(card.healing) + "»</p>" +
    "</div>" +
    '<div class="slide-deep">' +
      '<div class="slide-deep-block">' +
        '<p class="slide-deep-label"><span class="chip-icon" aria-hidden="true">' + iconSvg("book") + '</span> Lectura simbólica</p>' +
        "<p>" + escapeHtml(card.theory) + "</p>" +
      "</div>" +
      '<div class="slide-deep-block">' +
        '<p class="slide-deep-label"><span class="chip-icon" aria-hidden="true">' + iconSvg("cards") + '</span> En el tarot: ' + escapeHtml(card.tarot) + "</p>" +
        "<p>" + escapeHtml(card.vsTarot) + "</p>" +
      "</div>" +
      '<div class="slide-deep-block slide-deep-hellinger">' +
        '<p class="slide-deep-label"><span class="chip-icon" aria-hidden="true">' + iconSvg("orbit") + '</span> Mirada sistémica · Bert Hellinger</p>' +
        "<p>" + escapeHtml(card.hellinger) + "</p>" +
      "</div>" +
    "</div>" +
    '<div class="modal-tags">' +
      '<span class="modal-tag">Arcano de referencia: ' + escapeHtml(card.tarot) + "</span>" +
      '<span class="modal-tag">' + escapeHtml(card.stage) + "</span>" +
      '<span class="modal-tag">Mirar · Mover · Elegir</span>' +
    "</div>"
  );
}

/* ========================= RUTAS ========================= */
const AUTH_ROUTES = {
  "#/registro": "registro",
  "#/ingreso": "ingreso",
  "#/recuperar": "recuperar",
  "#/activar": "activar",
};

const PANELS = ["inicio", "carta", "tirada", "trabajo", "comunidad", "arcanos", "biblioteca", "kit", "lecturas", "diario", "sobre"];

const PANEL_LABELS = {
  inicio: "Inicio",
  carta: "Carta del día",
  tirada: "Tirada de 3 cartas",
  trabajo: "Lienzo Áurea",
  comunidad: "Comunidad Áurea",
  arcanos: "Los 22 Arcanos",
  biblioteca: "Biblioteca Áurea",
  kit: "Kit imprimible",
  lecturas: "Mis lecturas",
  diario: "Mi diario",
  sobre: "Sobre Áurea",
};

function showView(name) {
  $$(".view").forEach((v) => { v.hidden = v.dataset.view !== name; });
  const isLanding = name === "landing";
  const publicNav = $("#public-nav");
  if (publicNav) publicNav.style.display = isLanding ? "" : "none";
  const loginBtn = $("#btn-login");
  const logoutBtn = $("#btn-logout");
  if (loginBtn) loginBtn.hidden = !!state.user || !isLanding;
  if (logoutBtn) logoutBtn.hidden = !state.user;
  document.body.classList.toggle("is-app", name === "app");
  if (name === "app") {
    updateGreeting();
    initDailyCard();
    initOnboarding();
    renderMoreMenu();
    paintIcons();
  } else {
    closePresentation();
    closeMoreMenu();
  }
}

function showAuthForm(key) {
  $$(".auth-tab").forEach((t) => t.classList.toggle("is-active", t.dataset.auth === key));
  $$("[data-auth-form]").forEach((f) => { f.hidden = f.dataset.authForm !== key; });
  if (key === "recuperar" && state.pendingReset) $("#reset-block").hidden = false;
  initTurnstile();
}

function showPanel(key, opts) {
  const panel = PANELS.includes(key) ? key : "inicio";
  const target = $('[data-panel-view="' + panel + '"]');
  const contextbar = $("#app-contextbar");
  $$(".menu-chip").forEach((c) => {
    const active = c.dataset.panel === panel;
    c.classList.toggle("is-active", active);
    if (active) c.setAttribute("aria-current", "page");
    else c.removeAttribute("aria-current");
  });
  $$(".tabbar-btn[data-panel]").forEach((b) => {
    const active = b.dataset.panel === panel;
    b.classList.toggle("is-active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  $$(".more-item").forEach((b) => {
    const active = b.dataset.panel === panel;
    b.classList.toggle("is-active", active);
    if (active) b.setAttribute("aria-current", "page");
    else b.removeAttribute("aria-current");
  });
  $$("[data-panel-view]").forEach((p) => { p.hidden = p.dataset.panelView !== panel; });

  if (contextbar) {
    contextbar.hidden = panel === "inicio";
    const ctxTitle = $("#context-title");
    if (ctxTitle) ctxTitle.textContent = panel === "inicio" ? "" : (PANEL_LABELS[panel] || "");
  }

  if (target) {
    target.classList.remove("is-entering");
    void target.offsetWidth;
    target.classList.add("is-entering");
  }

  if (panel === "inicio") renderHomeDaily();
  if (panel === "lecturas") loadReadings();
  if (panel === "biblioteca") renderLibrary();
  if (panel === "arcanos") renderArcans();
  if (panel === "diario") renderDiary();
  if (panel === "trabajo") initWork();
  if (panel === "comunidad") initComunidad();

  const announcer = $("#panel-announcer");
  if (announcer) announcer.textContent = PANEL_LABELS[panel] || panel;

  if (opts && opts.scroll) {
    const anchor = (panel !== "inicio" && contextbar && !contextbar.hidden) ? contextbar : target;
    if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function go(hash) {
  if (location.hash === hash) renderRoute();
  else location.hash = hash;
}

function canEnterApp() {
  return !!(sbClient && state.user && state.profile && state.profile.has_access);
}

function renderRoute() {
  const raw = location.hash || "";

  if (raw && raw.startsWith("#/") === false) {
    showView("landing");
    const el = document.getElementById(raw.slice(1));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  const path = raw || "#/";

  if (path.startsWith("#/app")) {
    if (!sbClient) { go("#/ingreso"); return; }
    if (!state.user) { go("#/ingreso"); return; }
    if (!state.profile || !state.profile.has_access) { go("#/activar"); return; }
    const panel = path.split("/")[2] || "inicio";
    showView("app");
    showPanel(panel);
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  if (AUTH_ROUTES[path]) {
    showView("auth");
    showAuthForm(AUTH_ROUTES[path]);
    window.scrollTo({ top: 0, behavior: "auto" });
    return;
  }

  showView("landing");
  if (path === "#/") window.scrollTo({ top: 0, behavior: "auto" });
}

/* ========================= AUTENTICACIÓN ========================= */
function mapAuthError(error) {
  const msg = (error && error.message) || "";
  const low = msg.toLowerCase();
  if (low.includes("invalid login")) return "Email o contraseña incorrectos.";
  if (low.includes("already registered")) return "Ya existe una cuenta con ese email.";
  if (low.includes("at least 6")) return "La contraseña debe tener al menos 8 caracteres.";
  if (low.includes("email not confirmed")) return "Revisá tu correo para confirmar tu cuenta.";
  if (low.includes("invalid format") || low.includes("invalid email")) return "El email no es válido.";
  if (low.includes("password")) return "La contraseña no cumple los requisitos.";
  if (low.includes("rate limit") || low.includes("too many")) return "Demasiados intentos. Esperá unos minutos y volvé a intentar.";
  if (low.includes("captcha")) return "No pudimos verificar que sos una persona. Completá la verificación y volvé a intentar.";
  if (low.includes("failed to fetch") || low.includes("network")) return "No se pudo conectar con el servidor. Verificá tu conexión.";
  return msg || "No se pudo completar la operación.";
}

async function loadProfile() {
  if (!sbClient || !state.user) { state.profile = null; return null; }
  const fullSelect = "id, full_name, email, phone, has_access, is_admin, created_at";
  const baseSelect = "id, full_name, email, phone, has_access, created_at";
  let data = null;
  let error = null;
  ({ data, error } = await sbClient.from("profiles").select(fullSelect).eq("id", state.user.id).maybeSingle());
  if (error) {
    // Columna is_admin puede no existir aún (migración no aplicada): reintentar sin ella.
    ({ data, error } = await sbClient.from("profiles").select(baseSelect).eq("id", state.user.id).maybeSingle());
  }
  if (error) { state.profile = null; return null; }
  if (data && data.is_admin === undefined) data.is_admin = false;
  state.profile = data;
  updateGreeting();
  return data;
}

function updateGreeting() {
  const el = $("#app-greeting");
  if (!el) return;
  const meta = (state.user && state.user.user_metadata) || {};
  const candidates = [
    state.profile && state.profile.full_name,
    meta.full_name,
    meta.name,
    state.user && state.user.email,
  ];
  let name = "";
  for (let i = 0; i < candidates.length; i++) {
    const raw = String(candidates[i] || "").trim();
    if (raw) { name = raw; break; }
  }
  const first = name.split(/\s+/)[0] || "";
  el.textContent = first ? "Bienvenido/a, " + first : "Bienvenido/a";
}

async function redeemCode(code, msgEl) {
  const { data, error } = await sbClient.rpc("redeem_activation_code", { p_code: code });
  if (error) {
    setMsg(msgEl, "No se pudo validar el código. Intentá nuevamente.", "error");
    return false;
  }
  const result = Array.isArray(data) ? data[0] : data;
  if (!result || !result.success) {
    setMsg(msgEl, (result && result.message) || "El código de activación no es válido.", "error");
    return false;
  }
  await loadProfile();
  if (state.profile) state.profile.has_access = true;
  else state.profile = { id: state.user.id, has_access: true };
  setMsg(msgEl, result.message || "Acceso activado.", "ok");
  return true;
}

async function handleRegister(event) {
  event.preventDefault();
  const msgEl = $("#reg-msg");
  if (!requireConfig(msgEl)) return;

  const name = $("#reg-name").value.trim();
  const email = $("#reg-email").value.trim();
  const pass = $("#reg-pass").value;
  const pass2 = $("#reg-pass2").value;
  const code = $("#reg-code").value.trim();

  if (!name) return setMsg(msgEl, "Ingresá tu nombre completo.", "error");
  if (!email) return setMsg(msgEl, "Ingresá tu email.", "error");
  if (pass.length < 8) return setMsg(msgEl, "La contraseña debe tener al menos 8 caracteres.", "error");
  if (pass !== pass2) return setMsg(msgEl, "Las contraseñas no coinciden.", "error");
  if (!code) return setMsg(msgEl, "Ingresá tu código de activación.", "error");
  if (!requireTurnstile("registro", msgEl)) return;

  const captchaToken = turnstileToken("registro");
  setMsg(msgEl, "Creando tu cuenta…", "info");
  const { data, error } = await sbClient.auth.signUp({
    email,
    password: pass,
    options: { data: { full_name: name }, captchaToken },
  });
  resetTurnstile("registro");

  if (error) return setMsg(msgEl, mapAuthError(error), "error");

  if (!data.session) {
    // Con captcha activo no se reintenta el login en silencio: el token de
    // Turnstile ya fue consumido por el signUp.
    if (!turnstileEnabled()) {
      // Si la confirmación por email está desactivada en Supabase pero el signUp
      // no devolvió sesión, probamos iniciar sesión directamente.
      const retry = await sbClient.auth.signInWithPassword({ email, password: pass });
      if (retry && !retry.error && retry.data && retry.data.session) {
        state.user = retry.data.user;
        await loadProfile();
        const okRetry = await redeemCode(code, msgEl);
        if (okRetry) {
          toast("Tu acceso a Áurea está activo.");
          go("#/app/inicio");
          return;
        }
        setMsg(msgEl, (($("#reg-msg").textContent || "") + " Tu cuenta fue creada: usá el código desde «Activar acceso»."), "info");
        setTimeout(() => go("#/activar"), 2200);
        return;
      }
    }

    setMsg(msgEl, "Cuenta creada. Revisá tu correo para confirmar tu cuenta y después ingresá.", "ok");
    $("#login-email").value = email;
    setTimeout(() => go("#/ingreso"), 1600);
    return;
  }

  state.user = data.user;
  await loadProfile();

  const ok = await redeemCode(code, msgEl);
  if (ok) {
    toast("Tu acceso a Áurea está activo.");
    go("#/app/inicio");
  } else {
    setMsg(msgEl, (($("#reg-msg").textContent || "") + " Tu cuenta fue creada: usá el código desde «Activar acceso»."), "info");
    setTimeout(() => go("#/activar"), 2200);
  }
}

async function handleLogin(event) {
  event.preventDefault();
  const msgEl = $("#login-msg");
  if (!requireConfig(msgEl)) return;

  const email = $("#login-email").value.trim();
  const pass = $("#login-pass").value;
  if (!email || !pass) return setMsg(msgEl, "Ingresá email y contraseña.", "error");
  if (!requireTurnstile("ingreso", msgEl)) return;

  const captchaToken = turnstileToken("ingreso");
  setMsg(msgEl, "Ingresando…", "info");
  const { data, error } = await sbClient.auth.signInWithPassword({
    email,
    password: pass,
    options: { captchaToken },
  });
  resetTurnstile("ingreso");
  if (error) return setMsg(msgEl, mapAuthError(error), "error");

  state.user = data.user;
  await loadProfile();

  if (state.profile && state.profile.has_access) {
    setMsg(msgEl, "", null);
    go("#/app/inicio");
  } else {
    setMsg(msgEl, "Tu cuenta existe pero todavía no tiene acceso activado.", "info");
    go("#/activar");
  }
}

async function handleForgot(event) {
  event.preventDefault();
  const msgEl = $("#forgot-msg");
  if (!requireConfig(msgEl)) return;
  const email = $("#forgot-email").value.trim();
  if (!email) return setMsg(msgEl, "Ingresá tu email.", "error");
  if (!requireTurnstile("recuperar", msgEl)) return;

  const captchaToken = turnstileToken("recuperar");
  const { error } = await sbClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin + window.location.pathname + "#/recuperar",
    captchaToken,
  });
  resetTurnstile("recuperar");
  if (error) return setMsg(msgEl, mapAuthError(error), "error");
  setMsg(msgEl, "Si el email existe, te enviamos un enlace para recuperar tu contraseña.", "ok");
}

async function handleReset() {
  const msgEl = $("#reset-msg");
  if (!requireConfig(msgEl)) return;
  const pass = $("#reset-pass").value;
  const pass2 = $("#reset-pass2").value;
  if (pass.length < 8) return setMsg(msgEl, "La contraseña debe tener al menos 8 caracteres.", "error");
  if (pass !== pass2) return setMsg(msgEl, "Las contraseñas no coinciden.", "error");

  const { error } = await sbClient.auth.updateUser({ password: pass });
  if (error) return setMsg(msgEl, mapAuthError(error), "error");
  setMsg(msgEl, "Contraseña actualizada.", "ok");
  state.pendingReset = false;
  await loadProfile();
  setTimeout(() => {
    if (state.profile && state.profile.has_access) go("#/app/inicio");
    else go("#/ingreso");
  }, 1200);
}

async function handleActivate(event) {
  event.preventDefault();
  const msgEl = $("#act-msg");
  if (!requireConfig(msgEl)) return;
  if (!state.user) { go("#/ingreso"); return; }

  const code = $("#act-code").value.trim();
  if (!code) return setMsg(msgEl, "Ingresá tu código de activación.", "error");

  setMsg(msgEl, "Verificando tu código…", "info");
  const ok = await redeemCode(code, msgEl);
  if (ok) {
    toast("Acceso activado. Bienvenido/a a Áurea.");
    go("#/app/inicio");
  }
}

async function handleLogout() {
  if (sbClient) {
    try { await sbClient.auth.signOut(); } catch (e) { /* sesión local limpiada igual */ }
  }
  state.user = null;
  state.profile = null;
  state.spread = null;
  toast("Sesión cerrada.");
  go("#/");
}

async function initAuth() {
  if (!sbClient) return;

  sbClient.auth.onAuthStateChange(async (event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      state.pendingReset = true;
      go("#/recuperar");
      const block = $("#reset-block");
      if (block) block.hidden = false;
      return;
    }
    if (event === "SIGNED_OUT") {
      state.user = null;
      state.profile = null;
      showView("landing");
      return;
    }
    state.user = session ? session.user : null;
    if (state.user) {
      await loadProfile();
      updateGreeting();
    }
    renderRoute();
  });

  try {
    const { data } = await sbClient.auth.getSession();
    state.user = data && data.session ? data.session.user : null;
    if (state.user) await loadProfile();
  } catch (e) { /* sin sesión */ }

  const hash = window.location.hash;
  if (hash === "#/recuperar") {
    const { data } = await sbClient.auth.getSession();
    if (data && data.session) {
      state.pendingReset = true;
      const block = $("#reset-block");
      if (block) block.hidden = false;
    }
  }
}

/* ========================= CARTA DEL DÍA ========================= */
function dailySeed() {
  return (state.user && state.user.id) || "";
}

function dailyIndexFor(date, seed) {
  const key =
    date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate()) +
    "|" + (seed || "");
  let hash = 2166136261;
  for (let i = 0; i < key.length; i++) {
    hash ^= key.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash) % CARDS.length;
}

function cardFaceHTML(card, altPrefix) {
  const img = getCardImage(card.n);
  if (!img) {
    return (
      '<div class="card-fallback">' +
      '<span class="fb-num">' + escapeHtml(card.roman) + "</span>" +
      '<span class="fb-name">' + escapeHtml(card.name) + "</span>" +
      '<span class="fb-symbol">' + escapeHtml(card.symbol) + "</span>" +
      "</div>"
    );
  }
  return (
    '<img class="card-art" data-card="' + card.n + '" src="' + img + '" alt="' +
    escapeHtml((altPrefix || "") + " " + card.name) + '" width="720" height="1246" loading="lazy" decoding="async">'
  );
}

function renderHomeDaily(cardArg) {
  const card = cardArg || state.daily || CARDS[dailyIndexFor(new Date(), dailySeed())];
  if (!card) return;
  const media = $("#home-daily-media");
  if (media && media.dataset.card !== String(card.n)) {
    media.innerHTML = cardFaceHTML(card, "Arcano del día:");
    media.dataset.card = String(card.n);
    bindCardImages(media);
  }
  const kicker = $("#home-daily-kicker");
  if (kicker) kicker.textContent = "Arcano " + card.roman + " · " + card.stage;
  const name = $("#home-daily-name");
  if (name) name.textContent = card.name;
  const keyword = $("#home-daily-keyword");
  if (keyword) keyword.textContent = card.keyword;
}

function initDailyCard() {
  const now = new Date();
  const card = CARDS[dailyIndexFor(now, dailySeed())];
  const previous = state.daily;
  const changed = !previous || previous.n !== card.n;
  state.daily = card;
  renderHomeDaily(card);

  const dateEl = $("#daily-date");
  if (dateEl) {
    try {
      dateEl.textContent = new Intl.DateTimeFormat("es-AR", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      }).format(now);
    } catch (e) { dateEl.textContent = now.toLocaleDateString(); }
  }

  const front = $("#daily-front");
  if (front && (changed || !front.innerHTML.trim())) {
    front.innerHTML = cardFaceHTML(card, "Arcano del día:");
  }

  // Si cambió el usuario o el día, se oculta la carta revelada anterior.
  const flip = $("#daily-flip");
  const info = $("#daily-info");
  if (changed) {
    if (flip) flip.classList.remove("is-flipped");
    if (info) info.hidden = true;
  } else if (flip && flip.classList.contains("is-flipped")) {
    fillDailyInfo(card);
  }

  const inner = $("#daily-inner");
  if (inner && !inner.dataset.bound) {
    inner.dataset.bound = "1";
    inner.setAttribute("aria-expanded", "false");
    inner.addEventListener("click", () => {
      if (!state.daily) return;
      const revealed = flip.classList.toggle("is-flipped");
      inner.setAttribute("aria-expanded", String(revealed));
      const infoEl = $("#daily-info");
      if (revealed) {
        fillDailyInfo(state.daily);
        if (infoEl) infoEl.hidden = false;
        bindCardImages($("#daily-front"));
      } else if (infoEl) {
        infoEl.hidden = true;
      }
    });
  }

  const deep = $("#btn-daily-deep");
  if (deep && !deep.dataset.bound) {
    deep.dataset.bound = "1";
    deep.addEventListener("click", () => {
      if (state.daily) openArcano(state.daily.n);
    });
  }

  const zoomBtn = $("#btn-daily-zoom");
  if (zoomBtn && !zoomBtn.dataset.bound) {
    zoomBtn.dataset.bound = "1";
    zoomBtn.addEventListener("click", () => {
      if (state.daily) openCardZoom(state.daily.n);
    });
  }

  const saveBtn = $("#btn-daily-save");
  if (saveBtn && !saveBtn.dataset.bound) {
    saveBtn.dataset.bound = "1";
    saveBtn.addEventListener("click", saveDailyToDiary);
  }

  const shareBtn = $("#btn-daily-share");
  if (shareBtn && !shareBtn.dataset.bound) {
    shareBtn.dataset.bound = "1";
    shareBtn.addEventListener("click", shareDailyCard);
  }
}

function saveDailyToDiary() {
  const card = state.daily || (state.user ? CARDS[dailyIndexFor(new Date(), dailySeed())] : null);
  if (!card) return;
  const today = dayKey(new Date());
  const existing = readDiary().find((e) => e.dayKey === today && e.type === "Carta del día" && e.cardN === card.n);
  if (existing) {
    toast("Ya guardaste la carta de hoy en tu diario.");
    return;
  }
  saveDiaryEntry({
    type: "Carta del día",
    title: card.name + " · " + card.keyword,
    question: card.question,
    cardN: card.n,
    cards: [{ n: card.n, name: card.name, keyword: card.keyword }],
  });
}

function shareDailyCard() {
  const card = state.daily;
  if (!card) return;
  const url = location.href.split("#")[0];
  const text =
    "ÁUREA · Carta del día\n" +
    card.name + " — " + card.keyword + "\n\n" +
    card.systemic + "\n\n" +
    "Pregunta de integración: " + card.question + "\n\n" +
    card.healing + "\n\n" + url;
  shareContent("ÁUREA · " + card.name, text);
}

function fillDailyInfo(card) {
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set("#daily-label", "Arcano " + card.roman + " · " + card.stage);
  set("#daily-name", card.name);
  set("#daily-keyword", card.keyword);
  set("#daily-symbol", card.symbol);
  set("#daily-description", card.description);
  set("#daily-systemic", card.systemic);
  set("#daily-question", card.question);
}

/* ========================= TIRADA DE 3 CARTAS ========================= */
function pickThree() {
  const pool = CARDS.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 3);
}

function buildSynthesis(question, picked) {
  const [a, b, c] = picked;
  const lines = [];
  lines.push(
    "En el origen, " + a.name + " (" + a.keyword + ") sostiene la raíz de esta mirada: " + a.healing
  );
  lines.push(
    "En lo presente, " + b.name + " nombra lo que se está pidiendo atención: " + b.question
  );
  lines.push(
    "El movimiento llega con " + c.name + " —" + c.keyword + "— y propone un paso concreto: " + c.healing
  );
  const close = question
    ? "Sobre «" + question + "», Áurea no predice: ordena la mirada. Llevate la pregunta y observá qué se mueve en los próximos días."
    : "Áurea no predice: ordena la mirada. Llevate la pregunta y observá qué se mueve en los próximos días.";
  lines.push(close);
  return lines.join("\n\n");
}

function slotInfoHTML(card) {
  return (
    "<h4>" + escapeHtml(card.name) + "</h4>" +
    '<p class="si-keyword">' + escapeHtml(card.keyword) + "</p>" +
    '<p class="si-question">' + escapeHtml(card.question) + "</p>" +
    '<details class="slot-details">' +
      "<summary>Leer significado</summary>" +
      "<dl>" +
        "<div><dt>Significado</dt><dd>" + escapeHtml(card.description) + "</dd></div>" +
        "<div><dt>Correspondencia al tarot: " + escapeHtml(card.tarot) + "</dt><dd>" + escapeHtml(card.vsTarot) + "</dd></div>" +
        "<div><dt>Mirada de Hellinger</dt><dd>" + escapeHtml(card.hellinger) + "</dd></div>" +
      "</dl>" +
    "</details>" +
    '<div class="slot-actions"><button class="btn btn-ghost btn-sm" type="button" data-open-card="' + card.n + '">Ver arcano completo</button></div>'
  );
}

function renderSpread(picked) {
  const stage = $("#spread-stage");
  if (!stage) return;
  stage.hidden = false;

  $$(".spread-slot", stage).forEach((slot, i) => {
    const card = picked[i];
    const position = POSITIONS[i];
    const flip = $(".flip", slot);
    const face = $("[data-slot-face]", slot);
    const info = $("[data-slot-info]", slot);

    flip.classList.remove("is-flipped");
    face.innerHTML =
      '<div class="face face-back"><img class="card-art" src="assets/cards/dorso.webp" alt="Reverso de la carta"><span class="face-hint">' +
      escapeHtml(position.label) +
      "</span></div>" +
      '<div class="face face-front">' + cardFaceHTML(card, position.label + ":") + "</div>";

    info.hidden = true;
    info.innerHTML = slotInfoHTML(card);

    setTimeout(() => {
      flip.classList.add("is-flipped");
      setTimeout(() => { info.hidden = false; }, 500);
    }, 300 + i * 750);
  });

  setTimeout(() => { bindCardImages(stage); }, 1800);
}

async function handleDraw(event) {
  event.preventDefault();
  const questionInput = $("#spread-question");
  const question = questionInput ? questionInput.value.trim() : "";
  const picked = pickThree();

  state.spread = { question: question, cards: picked };
  renderSpread(picked);

  const synthesis = $("#synthesis");
  const text = $("#synthesis-text");
  const status = $("#spread-status");
  if (status) setMsg(status, "", null);

  setTimeout(() => {
    if (synthesis) synthesis.hidden = false;
    if (text) text.textContent = buildSynthesis(question, picked);
    saveCurrentReading(status);
  }, 2400);
}

async function saveCurrentReading(statusEl) {
  const spread = state.spread;
  if (!spread) return;

  if (!SUPABASE_READY || !sbClient || !state.user) {
    setMsg(statusEl, "Conectá tu cuenta para guardar esta lectura en tu historial.", "info");
    return;
  }

  const payload = {
    user_id: state.user.id,
    question: spread.question || "—",
    cards: spread.cards.map((c, i) => ({
      position: POSITIONS[i].label,
      number: c.n,
      name: c.name,
      keyword: c.keyword,
      question: c.question,
    })),
  };

  const { error } = await sbClient.from("readings").insert(payload);
  if (error) setMsg(statusEl, "No se pudo guardar la lectura. Intentá nuevamente.", "error");
  else setMsg(statusEl, "Lectura guardada en tu historial.", "ok");
}

function resetSpread() {
  state.spread = null;
  const stage = $("#spread-stage");
  if (stage) { stage.hidden = true; stage.innerHTML = stageHTML; }
  const synthesis = $("#synthesis");
  if (synthesis) synthesis.hidden = true;
  const input = $("#spread-question");
  if (input) input.value = "";
  const status = $("#spread-status");
  if (status) setMsg(status, "", null);
}

const stageHTML = `
  <article class="spread-slot" data-position="0">
    <p class="slot-label"><span>1</span> El origen / La raíz</p>
    <div class="flip slot-flip"><div class="flip-inner" data-slot-face></div></div>
    <div class="slot-info" data-slot-info hidden></div>
  </article>
  <article class="spread-slot" data-position="1">
    <p class="slot-label"><span>2</span> Lo presente / La tensión</p>
    <div class="flip slot-flip"><div class="flip-inner" data-slot-face></div></div>
    <div class="slot-info" data-slot-info hidden></div>
  </article>
  <article class="spread-slot" data-position="2">
    <p class="slot-label"><span>3</span> El movimiento / La integración</p>
    <div class="flip slot-flip"><div class="flip-inner" data-slot-face></div></div>
    <div class="slot-info" data-slot-info hidden></div>
  </article>`;

function buildSpreadSummaryText() {
  const sp = state.spread;
  if (!sp) return "";
  const lines = ["ÁUREA · Tirada de 3 cartas"];
  if (sp.question) lines.push("Pregunta: " + sp.question);
  sp.cards.forEach((c, i) => {
    lines.push((i + 1) + ". " + POSITIONS[i].label + ": " + c.name + " (" + c.keyword + ")");
  });
  lines.push("", "Síntesis sistémica:", buildSynthesis(sp.question, sp.cards));
  return lines.join("\n");
}

async function copySpreadSynthesis() {
  const text = buildSpreadSummaryText();
  if (!text) return;
  const status = $("#spread-status");
  const ok = await copyText(text);
  if (status) setMsg(status, ok ? "Síntesis copiada al portapapeles." : "No se pudo copiar.", ok ? "ok" : "error");
  if (status) setTimeout(() => setMsg(status, "", null), 3500);
}

function saveSpreadToDiary() {
  const sp = state.spread;
  if (!sp) return;
  saveDiaryEntry({
    type: "Tirada de 3",
    title: sp.cards.map((c) => c.name).join(" · "),
    question: sp.question || "Sin pregunta",
    synthesis: buildSynthesis(sp.question, sp.cards),
    cardN: sp.cards[0].n,
    cards: sp.cards.map((c) => ({ n: c.n, name: c.name, keyword: c.keyword })),
  });
}

/* ========================= LIENZO ÁUREA ========================= */
const WORK_LABELS = {
  1: ["La carta"],
  3: ["El origen / La raíz", "Lo presente / La tensión", "El movimiento / La integración"],
  5: ["La situación", "El desafío", "El recurso", "El movimiento", "El resultado"],
};

function pickWork(n) {
  const pool = CARDS.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, n);
}

function workSlotHTML(card, label, index) {
  return (
    '<article class="spread-slot work-slot" data-position="' + index + '">' +
      '<p class="slot-label"><span>' + (index + 1) + "</span> " + escapeHtml(label) + "</p>" +
      '<div class="flip slot-flip"><div class="flip-inner" data-slot-face></div></div>' +
      '<div class="slot-info" data-slot-info hidden></div>' +
    "</article>"
  );
}

function workStageHTML(count) {
  const labels = WORK_LABELS[count] || WORK_LABELS[3];
  return labels.map((l, i) => workSlotHTML(null, l, i)).join("");
}

function renderWorkSpread(picked, count) {
  const stage = $("#work-stage");
  if (!stage) return;
  stage.hidden = false;
  stage.className = "work-stage work-count-" + count;
  stage.innerHTML = workStageHTML(count);

  $$(".spread-slot", stage).forEach((slot, i) => {
    const card = picked[i];
    const label = (WORK_LABELS[count] || WORK_LABELS[3])[i];
    const flip = $(".flip", slot);
    const face = $("[data-slot-face]", slot);
    const info = $("[data-slot-info]", slot);

    flip.classList.remove("is-flipped");
    face.innerHTML =
      '<div class="face face-back"><img class="card-art" src="assets/cards/dorso.webp" alt="Reverso de la carta"><span class="face-hint">' +
      escapeHtml(label) +
      "</span></div>" +
      '<div class="face face-front">' + cardFaceHTML(card, label + ":") + "</div>";

    info.hidden = true;
    info.innerHTML = slotInfoHTML(card);

    setTimeout(() => {
      flip.classList.add("is-flipped");
      setTimeout(() => { info.hidden = false; }, 500);
    }, 300 + i * 700);
  });

  setTimeout(() => { bindCardImages(stage); }, 300 + count * 700);
}

function buildWorkSynthesis(question, picked) {
  const names = picked.map((c) => c.name + " (" + c.keyword + ")");
  const lines = [];
  if (picked.length === 1) {
    const c = picked[0];
    lines.push(c.name + " —" + c.keyword + "— sostiene esta mirada: " + c.healing);
    lines.push("Pregunta de integración: " + c.question);
  } else {
    picked.forEach((c, i) => {
      const label = (WORK_LABELS[picked.length] || [])[i] || ("Carta " + (i + 1));
      lines.push(label + ": " + c.name + " (" + c.keyword + "). " + c.healing);
    });
  }
  const close = question
    ? "Sobre «" + question + "», Áurea no predice: ordena la mirada. Llevate la pregunta y observá qué se mueve en los próximos días."
    : "Áurea no predice: ordena la mirada. Llevate la pregunta y observá qué se mueve en los próximos días.";
  lines.push(close);
  return lines.join("\n\n");
}

function shuffleWorkDeck() {
  const deck = $("#work-deck");
  if (!deck) return;
  deck.classList.remove("is-shuffling");
  void deck.offsetWidth;
  deck.classList.add("is-shuffling");
  setTimeout(() => deck.classList.remove("is-shuffling"), 900);
}

async function handleWorkDraw(event) {
  event.preventDefault();
  const client = ($("#work-client") ? $("#work-client").value.trim() : "");
  const question = ($("#work-question") ? $("#work-question").value.trim() : "");
  const count = state.workSize || 3;
  const picked = pickWork(count);

  state.workSpread = { client: client, question: question, cards: picked, count: count };

  shuffleWorkDeck();
  setTimeout(() => {
    renderWorkSpread(picked, count);
    const synthesis = $("#work-synthesis");
    const text = $("#work-synthesis-text");
    setTimeout(() => {
      if (synthesis) synthesis.hidden = false;
      if (text) text.textContent = buildWorkSynthesis(question, picked);
      const status = $("#work-status");
      if (status) setMsg(status, client ? "Tirada para " + client + "." : "Tirada registrada.", "ok");
    }, 300 + count * 700);
  }, 950);
}

function resetWork() {
  state.workSpread = null;
  const stage = $("#work-stage");
  if (stage) { stage.hidden = true; stage.innerHTML = ""; stage.className = "work-stage"; }
  const synthesis = $("#work-synthesis");
  if (synthesis) synthesis.hidden = true;
  const client = $("#work-client");
  if (client) client.value = "";
  const question = $("#work-question");
  if (question) question.value = "";
  const status = $("#work-status");
  if (status) setMsg(status, "", null);
}

async function copyWorkSummary() {
  const spread = state.workSpread;
  if (!spread) return;
  const lines = [];
  if (spread.client) lines.push("Cliente: " + spread.client);
  if (spread.question) lines.push("Pregunta: " + spread.question);
  lines.push("Tirada de " + spread.count + " carta(s):");
  spread.cards.forEach((c, i) => {
    const label = (WORK_LABELS[spread.count] || [])[i] || ("Carta " + (i + 1));
    lines.push((i + 1) + ". " + label + " — " + c.name + " (" + c.keyword + ")");
  });
  lines.push("");
  lines.push(buildWorkSynthesis(spread.question, spread.cards));
  const text = lines.join("\n");
  const msg = $("#work-status");
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(text);
    else { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    if (msg) { msg.textContent = "Resumen copiado al portapapeles."; msg.dataset.kind = "ok"; }
  } catch (e) {
    if (msg) { msg.textContent = "No se pudo copiar."; msg.dataset.kind = "error"; }
  }
  if (msg) setTimeout(() => { msg.textContent = ""; }, 3500);
}

function initWork() {
  const form = $("#work-form");
  if (form && !form.dataset.bound) {
    form.dataset.bound = "1";
    form.addEventListener("submit", handleWorkDraw);
  }
  const sizeBtns = $$(".work-size-btn");
  sizeBtns.forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      state.workSize = Number(btn.dataset.size) || 3;
      sizeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });
  const shuffle = $("#btn-work-shuffle");
  if (shuffle && !shuffle.dataset.bound) {
    shuffle.dataset.bound = "1";
    shuffle.addEventListener("click", shuffleWorkDeck);
  }
  const reset = $("#btn-work-new");
  if (reset && !reset.dataset.bound) {
    reset.dataset.bound = "1";
    reset.addEventListener("click", resetWork);
  }
  const copy = $("#btn-work-copy");
  if (copy && !copy.dataset.bound) {
    copy.dataset.bound = "1";
    copy.addEventListener("click", copyWorkSummary);
  }
  const present = $("#btn-work-present");
  if (present && !present.dataset.bound) {
    present.dataset.bound = "1";
    present.addEventListener("click", presentFromWork);
  }
  const save = $("#btn-work-save");
  if (save && !save.dataset.bound) {
    save.dataset.bound = "1";
    save.addEventListener("click", saveWorkToDiary);
  }
}

function saveWorkToDiary() {
  const sp = state.workSpread;
  if (!sp) return;
  const labels = WORK_LABELS[sp.count] || WORK_LABELS[3];
  saveDiaryEntry({
    type: sp.count === 1 ? "Lienzo · 1 carta" : "Lienzo · " + sp.count + " cartas",
    title: (sp.client ? sp.client + " · " : "") + sp.cards.map((c) => c.name).join(" · "),
    question: sp.question || "Sin pregunta",
    synthesis: buildWorkSynthesis(sp.question, sp.cards),
    cardN: sp.cards[0].n,
    cards: sp.cards.map((c, i) => ({ n: c.n, name: c.name, keyword: c.keyword, label: labels[i] })),
  });
}

/* ========================= MODO PRESENTACIÓN ========================= */
function openPresentation(source) {
  if (!source || !Array.isArray(source.cards) || !source.cards.length) return;
  const cards = source.cards.map((c) => cardByNumber(c.n)).filter(Boolean);
  if (!cards.length) return;
  state.present = {
    kind: source.kind || "Lienzo Áurea",
    title: source.title || "",
    cards: cards,
    labels: source.labels || [],
    index: 0,
  };
  const present = $("#present");
  if (!present) return;
  present.hidden = false;
  document.body.style.overflow = "hidden";
  renderPresentation();
  requestAnimationFrame(() => {
    const btn = $(".present-bar [data-present-close]", present);
    if (btn) btn.focus({ preventScroll: true });
  });
}

function closePresentation() {
  const present = $("#present");
  if (!present || present.hidden) return;
  present.hidden = true;
  state.present = null;
  const slideOpen = $("#slide") && !$("#slide").hidden;
  const zoomOpen = $("#zoom") && !$("#zoom").hidden;
  const modalOpen = $("#modal") && !$("#modal").hidden;
  if (!slideOpen && !zoomOpen && !modalOpen) document.body.style.overflow = "";
}

function renderPresentation() {
  const p = state.present;
  if (!p) return;
  const card = p.cards[p.index];
  if (!card) return;
  const set = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
  set("#present-eyebrow", p.kind);
  set("#present-title", p.title || "Recorrido de cartas");
  set("#present-label", p.labels[p.index] || ("Carta " + (p.index + 1)));
  set("#present-name", card.name);
  set("#present-keyword", card.keyword);
  set("#present-question", card.question);
  set("#present-counter", (p.index + 1) + " / " + p.cards.length);

  const img = $("#present-img");
  const fallback = $("#present-fallback");
  const src = getCardImage(card.n);
  if (img && fallback) {
    if (src) {
      img.src = src;
      img.alt = card.name;
      img.hidden = false;
      fallback.hidden = true;
      img.style.animation = "none";
      void img.offsetWidth;
      img.style.animation = "";
    } else {
      img.hidden = true;
      img.removeAttribute("src");
      fallback.hidden = false;
      fallback.innerHTML =
        '<span class="fb-num">' + escapeHtml(card.roman) + "</span>" +
        '<span class="fb-name">' + escapeHtml(card.name) + "</span>" +
        '<span class="fb-symbol">' + escapeHtml(card.symbol) + "</span>";
    }
  }

  const prev = $("#present-prev");
  const next = $("#present-next");
  const single = p.cards.length <= 1;
  if (prev) { prev.disabled = p.index === 0; prev.hidden = single; }
  if (next) { next.disabled = p.index === p.cards.length - 1; next.hidden = single; }

  const dots = $("#present-dots");
  if (dots) {
    dots.innerHTML = single ? "" : p.cards.map((_, i) =>
      '<span class="present-dot' + (i === p.index ? " is-active" : "") + '"></span>'
    ).join("");
  }
}

function presentStep(delta) {
  const p = state.present;
  if (!p) return;
  const next = p.index + delta;
  if (next < 0 || next >= p.cards.length) return;
  p.index = next;
  renderPresentation();
}

function presentFromSpread() {
  if (!state.spread) return;
  openPresentation({
    kind: "Tirada de 3 cartas",
    title: state.spread.question || "Origen · Presente · Movimiento",
    cards: state.spread.cards,
    labels: POSITIONS.map((p) => p.label),
  });
}

function presentFromWork() {
  const sp = state.workSpread;
  if (!sp) return;
  const labels = WORK_LABELS[sp.count] || WORK_LABELS[3];
  openPresentation({
    kind: "Lienzo Áurea · " + sp.count + (sp.count === 1 ? " carta" : " cartas"),
    title: [sp.client, sp.question].filter(Boolean).join(" · ") || "Tirada para consultante",
    cards: sp.cards,
    labels: labels,
  });
}

let presentSwipeX = null;
function initPresentSwipe() {
  const fig = $("#present .present-stage");
  if (!fig || fig.dataset.swipeBound) return;
  fig.dataset.swipeBound = "1";
  fig.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest("button")) return;
    presentSwipeX = e.clientX;
  });
  fig.addEventListener("pointerup", (e) => {
    if (presentSwipeX === null) return;
    const dx = e.clientX - presentSwipeX;
    presentSwipeX = null;
    if (Math.abs(dx) > 45) presentStep(dx < 0 ? 1 : -1);
  });
  fig.addEventListener("pointercancel", () => { presentSwipeX = null; });
}

let zoomSwipeX = null;
function initZoomSwipe() {
  const fig = $("#zoom-figure");
  if (!fig || fig.dataset.swipeBound) return;
  fig.dataset.swipeBound = "1";
  fig.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    zoomSwipeX = e.clientX;
  });
  fig.addEventListener("pointerup", (e) => {
    if (zoomSwipeX === null) return;
    const dx = e.clientX - zoomSwipeX;
    zoomSwipeX = null;
    if (Math.abs(dx) > 40) zoomStep(dx < 0 ? 1 : -1);
  });
  fig.addEventListener("pointercancel", () => { zoomSwipeX = null; });
}

const COMUNIDAD_WA_URL = "https://chat.whatsapp.com/ECg4FQINjZr4Z4tNKkcO37";
state.community = { status: null, is_founder: false, requested_at: null, approved_at: null, inviteUrl: null, formacion: {} };
state.communityFilter = "all";
state.isAdmin = false;

async function loadCommunityStatus() {
  if (!sbClient || !state.user || !state.profile || !state.profile.has_access) {
    renderCommunityState("noaccess");
    return;
  }
  const loading = $("#com-state-loading");
  const none = $("#com-state-none");
  const pending = $("#com-state-pending");
  const approved = $("#com-state-approved");
  const rejected = $("#com-state-rejected");
  [loading, none, pending, approved, rejected].forEach((el) => { if (el) el.hidden = true; });
  if (loading) loading.hidden = false;

  try {
    const { data, error } = await sbClient.rpc("get_community_status");
    const row = Array.isArray(data) ? data[0] : data;
    if (error) throw error;
    state.community.status = row ? row.status : null;
    state.community.is_founder = !!(row && row.is_founder);
    state.community.requested_at = row ? row.requested_at : null;
    state.community.approved_at = row ? row.approved_at : null;

    // insignia
    const badge = $("#com-badge");
    if (badge) badge.hidden = !(state.community.status === "approved" && state.community.is_founder);

    // invite url (solo si aprobado)
    if (state.community.status === "approved") {
      const { data: url } = await sbClient.rpc("get_community_invite_url");
      state.community.inviteUrl = (typeof url === "string" && url) ? url : COMUNIDAD_WA_URL;
    } else {
      state.community.inviteUrl = COMUNIDAD_WA_URL;
    }

    // formación config
    const { data: cfg } = await sbClient.rpc("get_formacion_config");
    const formacion = {};
    (cfg || []).forEach((r) => { formacion[r.key] = r.value; });
    state.community.formacion = formacion;
    renderFormacion(formacion);

    renderCommunityState(state.community.status || "none");
  } catch (e) {
    if (loading) loading.hidden = true;
    if (none) none.hidden = false;
    const msg = $("#com-msg");
    if (msg) setMsg(msg, "No se pudo cargar el estado de la comunidad.", "error");
  }
}

function renderCommunityState(status) {
  const loading = $("#com-state-loading");
  const none = $("#com-state-none");
  const pending = $("#com-state-pending");
  const approved = $("#com-state-approved");
  const rejected = $("#com-state-rejected");
  [loading, none, pending, approved, rejected].forEach((el) => { if (el) el.hidden = true; });

  if (status === "noaccess") {
    if (none) { none.hidden = false; }
    const btn = $("#btn-com-request");
    if (btn) { btn.disabled = true; btn.textContent = "Activá tu acceso para participar"; }
    return;
  }
  if (status === "pending") { if (pending) pending.hidden = false; return; }
  if (status === "approved") { if (approved) approved.hidden = false; return; }
  if (status === "rejected") { if (rejected) rejected.hidden = false; return; }
  if (none) none.hidden = false;
}

function renderFormacion(cfg) {
  const launch = $("#com-price-general");
  const founder = $("#com-price-founder");
  const notes = $("#com-formacion-notes");
  if (launch && cfg && cfg.formacion_general_price) launch.textContent = cfg.formacion_general_price;
  if (founder && cfg && cfg.formacion_founder_price) founder.textContent = cfg.formacion_founder_price;
  if (notes) {
    const parts = [];
    if (cfg && cfg.formacion_launch_date) parts.push("Lanzamiento: " + cfg.formacion_launch_date + ".");
    if (cfg && cfg.formacion_notes) parts.push(cfg.formacion_notes);
    notes.textContent = parts.join(" ");
  }
}

async function requestCommunity() {
  const msg = $("#com-msg");
  if (!sbClient || !state.user) return setMsg(msg, "Iniciá sesión para solicitar acceso.", "error");
  if (!state.profile || !state.profile.has_access) return setMsg(msg, "Necesitás acceso activo a ÁUREA.", "error");
  if (msg) setMsg(msg, "Enviando solicitud…", "info");
  try {
    const { data, error } = await sbClient.rpc("request_community_membership");
    if (error) throw error;
    const row = Array.isArray(data) ? data[0] : data;
    state.community.status = row ? row.status : "pending";
    renderCommunityState(state.community.status);
    if (msg) setMsg(msg, "Solicitud enviada. Te avisamos cuando esté revisada.", "ok");
  } catch (e) {
    if (msg) setMsg(msg, (e && e.message) ? e.message : "No se pudo enviar la solicitud.", "error");
  }
}

async function enterCommunity() {
  const msg = $("#com-msg");
  if (state.community.status !== "approved") return;
  if (!state.community.inviteUrl) {
    state.community.inviteUrl = COMUNIDAD_WA_URL;
  }
  const url = state.community.inviteUrl || COMUNIDAD_WA_URL;
  const ok = window.confirm("Vas a abrir WhatsApp para ingresar a Comunidad Áurea. Otros participantes podrán ver tu número. ¿Continuás?");
  if (!ok) return;
  window.open(url, "_blank", "noopener");
}

/* ---------- Admin ---------- */
async function loadAdminCommunity() {
  const adminBlock = $("#com-admin");
  if (!adminBlock) return;
  state.isAdmin = !!(state.profile && state.profile.is_admin);
  adminBlock.hidden = !state.isAdmin;
  if (!state.isAdmin) return;

  await loadAdminInvite();
  await loadAdminRequests(state.communityFilter || "all");
}

async function loadAdminInvite() {
  // no RPC to read; reuse get_community_invite_url (admin is also approved? not necessarily).
  // Admins read via direct? RLS blocks direct. Use a placeholder; admin sets it.
  const input = $("#com-admin-invite");
  if (input) input.value = "";
}

async function loadAdminRequests(filter) {
  const list = $("#com-admin-list");
  const msg = $("#com-admin-list-msg");
  if (!list) return;
  if (msg) setMsg(msg, "Cargando…", "info");
  try {
    const { data, error } = await sbClient.rpc("admin_list_community_memberships");
    if (error) throw error;
    const rows = (data || []).filter((r) => filter === "all" || r.status === filter);
    if (!rows.length) {
      list.innerHTML = '<p class="empty-state">Sin solicitudes.</p>';
      if (msg) setMsg(msg, "", null);
      return;
    }
    list.innerHTML = rows.map((r) => {
      const statusLabel = r.status === "approved" ? "Aprobada" : r.status === "rejected" ? "Rechazada" : "Pendiente";
      return (
        '<article class="com-admin-item">' +
          '<div class="com-admin-item-head">' +
            '<strong>' + escapeHtml(r.full_name || r.email || "—") + '</strong>' +
            '<span class="com-admin-status com-admin-status--' + r.status + '">' + statusLabel + '</span>' +
          '</div>' +
          '<p class="com-admin-meta">' + escapeHtml(r.email || "") + ' · solicitó ' + escapeHtml(String(r.requested_at || "").slice(0, 10)) + '</p>' +
          '<div class="com-admin-actions">' +
            '<label><input type="checkbox" data-founder="' + r.user_id + '"' + (r.is_founder ? " checked" : "") + '> Fundador</label>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="approved" data-uid="' + r.user_id + '">Aprobar</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="rejected" data-uid="' + r.user_id + '">Rechazar</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-act="pending" data-uid="' + r.user_id + '">Pendiente</button>' +
          '</div>' +
        '</article>'
      );
    }).join("");

    list.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const uid = btn.dataset.uid;
        const status = btn.dataset.act;
        const cb = list.querySelector('[data-founder="' + uid + '"]');
        const isFounder = cb ? cb.checked : false;
        try {
          const { error } = await sbClient.rpc("admin_set_community_membership", {
            p_user_id: uid, p_status: status, p_is_founder: isFounder,
          });
          if (error) throw error;
          if (msg) setMsg(msg, "Estado actualizado.", "ok");
          await loadAdminRequests(state.communityFilter);
        } catch (e) {
          if (msg) setMsg(msg, (e && e.message) ? e.message : "No se pudo actualizar.", "error");
        }
      });
    });
    if (msg) setMsg(msg, "", null);
  } catch (e) {
    if (msg) setMsg(msg, (e && e.message) ? e.message : "No se pudieron cargar las solicitudes.", "error");
  }
}

async function adminSaveInvite() {
  const input = $("#com-admin-invite");
  const msg = $("#com-admin-invite-msg");
  if (!input) return;
  try {
    const { error } = await sbClient.rpc("admin_set_community_invite_url", { p_url: input.value.trim() });
    if (error) throw error;
    if (msg) setMsg(msg, "Enlace guardado.", "ok");
  } catch (e) {
    if (msg) setMsg(msg, (e && e.message) ? e.message : "No se pudo guardar.", "error");
  }
}

async function adminSaveCfg(key, inputId, msgId) {
  const input = $(inputId);
  const msg = $(msgId);
  if (!input) return;
  try {
    const { error } = await sbClient.rpc("admin_set_formacion_config", { p_key: key, p_value: input.value.trim() });
    if (error) throw error;
    if (msg) setMsg(msg, "Guardado.", "ok");
    // refrescar config
    const { data } = await sbClient.rpc("get_formacion_config");
    const formacion = {};
    (data || []).forEach((r) => { formacion[r.key] = r.value; });
    state.community.formacion = formacion;
    renderFormacion(formacion);
  } catch (e) {
    if (msg) setMsg(msg, (e && e.message) ? e.message : "No se pudo guardar.", "error");
  }
}

function initComunidad() {
  if (state.profile) state.isAdmin = !!state.profile.is_admin;
  const adminBlock = $("#com-admin");
  if (adminBlock) adminBlock.hidden = !state.isAdmin;
  const saveInvite = $("#btn-com-save-invite");
  if (saveInvite && !saveInvite.dataset.bound) {
    saveInvite.dataset.bound = "1";
    saveInvite.addEventListener("click", adminSaveInvite);
  }
  $$("#com-admin [data-cfg]").forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      const key = btn.dataset.cfg;
      const row = btn.closest(".com-admin-row");
      const input = row ? row.querySelector("input") : null;
      adminSaveCfg(key, "#" + (input ? input.id : ""), "#com-admin-cfg-msg");
    });
  });
  $$(".com-admin-filters [data-filter]").forEach((btn) => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", () => {
      state.communityFilter = btn.dataset.filter;
      loadAdminRequests(state.communityFilter);
    });
  });

  if (state.isAdmin) loadAdminCommunity();
}


/* ========================= MI DIARIO (LOCAL) ========================= */
const DIARY_KEY = "aurea:diary";
const DIARY_MAX = 80;

function readDiary() {
  try {
    const raw = localStorage.getItem(DIARY_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data.filter((e) => e && typeof e === "object" && e.id) : [];
  } catch (e) {
    return [];
  }
}

function writeDiary(list) {
  try {
    localStorage.setItem(DIARY_KEY, JSON.stringify(list.slice(0, DIARY_MAX)));
  } catch (e) { /* modo privado o cuota llena */ }
}

function saveDiaryEntry(entry) {
  const list = readDiary();
  const item = Object.assign({
    id: "d" + Date.now() + "-" + Math.random().toString(36).slice(2, 7),
    created_at: new Date().toISOString(),
    dayKey: dayKey(new Date()),
    note: "",
  }, entry);
  list.unshift(item);
  writeDiary(list);
  toast("Guardado en tu diario.");
  renderDiary();
  return item;
}

function diaryDateLabel(iso) {
  try {
    return new Intl.DateTimeFormat("es-AR", {
      day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit",
    }).format(new Date(iso));
  } catch (e) {
    return String(iso || "");
  }
}

function renderDiary() {
  const listEl = $("#diary-list");
  const empty = $("#diary-empty");
  const count = $("#diary-count");
  if (!listEl) return;
  const entries = readDiary();

  if (count) {
    count.textContent = entries.length
      ? entries.length + (entries.length === 1 ? " entrada guardada" : " entradas guardadas")
      : "";
  }
  if (!entries.length) {
    listEl.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }
  if (empty) empty.hidden = true;

  listEl.innerHTML = entries.map((e, idx) => {
    let cards = Array.isArray(e.cards) ? e.cards.slice() : [];
    if (!cards.length && e.cardN != null) {
      const c = cardByNumber(e.cardN);
      if (c) cards = [{ n: c.n, name: c.name, keyword: c.keyword }];
    }
    const thumbs = cards.map((c) => {
      const img = getCardImage(c.n);
      if (!img) {
        return (
          '<button class="diary-thumb diary-thumb--text" type="button" data-open-card="' + escapeHtml(c.n) + '">' +
            escapeHtml(c.name || "Ver arcano") +
          "</button>"
        );
      }
      return (
        '<button class="diary-thumb" type="button" data-open-card="' + escapeHtml(c.n) + '" aria-label="Abrir ' + escapeHtml(c.name || "arcano") + '">' +
          '<img src="' + img + '" alt="" width="720" height="1246" loading="lazy" decoding="async">' +
        "</button>"
      );
    }).join("");
    return (
      '<article class="diary-entry" data-diary-id="' + escapeHtml(e.id) + '">' +
        '<div class="diary-entry-head">' +
          '<p class="diary-date">' + escapeHtml(diaryDateLabel(e.created_at)) + "</p>" +
          '<span class="diary-type">' + escapeHtml(e.type || "Entrada") + "</span>" +
        "</div>" +
        (thumbs ? '<div class="diary-thumbs">' + thumbs + "</div>" : "") +
        "<h3>" + escapeHtml(e.title || "Sin título") + "</h3>" +
        (e.question ? '<p class="diary-entry-q">' + escapeHtml(e.question) + "</p>" : "") +
        (e.synthesis
          ? '<details class="diary-details"><summary>Ver síntesis</summary><p class="diary-synthesis">' + escapeHtml(e.synthesis) + "</p></details>"
          : "") +
        '<label class="sr-only" for="diary-note-' + idx + '">Tu nota</label>' +
        '<textarea class="diary-note" id="diary-note-' + idx + '" data-note-id="' + escapeHtml(e.id) + '" placeholder="Escribí lo que resuena en vos…">' +
          escapeHtml(e.note || "") +
        "</textarea>" +
        '<div class="diary-entry-actions">' +
          '<button class="btn btn-ghost btn-sm btn-danger" type="button" data-diary-delete="' + escapeHtml(e.id) + '">Borrar</button>' +
        "</div>" +
      "</article>"
    );
  }).join("");

  $$(".diary-note", listEl).forEach((ta) => {
    ta.addEventListener("input", () => {
      const arr = readDiary();
      const item = arr.find((x) => x.id === ta.dataset.noteId);
      if (item) { item.note = ta.value; writeDiary(arr); }
    });
  });

  $$("[data-diary-delete]", listEl).forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!window.confirm("¿Borrar esta entrada del diario?")) return;
      writeDiary(readDiary().filter((x) => x.id !== btn.dataset.diaryDelete));
      renderDiary();
      toast("Entrada eliminada.");
    });
  });
}

function buildDiaryText() {
  const entries = readDiary();
  return entries.map((e) => {
    const lines = [
      "[" + diaryDateLabel(e.created_at) + "] " + (e.type || "Entrada"),
      e.title || "",
    ];
    if (e.question) lines.push("Pregunta: " + e.question);
    if (e.synthesis) lines.push("", e.synthesis);
    if (e.note) lines.push("", "Nota: " + e.note);
    return lines.join("\n");
  }).join("\n\n---\n\n");
}

async function exportDiary() {
  const entries = readDiary();
  if (!entries.length) { toast("Tu diario todavía está vacío."); return; }
  const ok = await copyText(buildDiaryText());
  toast(ok ? "Diario copiado al portapapeles." : "No se pudo copiar. Probá desde otro navegador.");
}

function clearDiary() {
  const entries = readDiary();
  if (!entries.length) { toast("Tu diario ya está vacío."); return; }
  if (!window.confirm("¿Vaciar todo tu diario? Esta acción no se puede deshacer.")) return;
  writeDiary([]);
  renderDiary();
  toast("Diario vaciado.");
}

/* ========================= MIS LECTURAS ========================= */
async function loadReadings() {
  const list = $("#readings-list");
  const empty = $("#readings-empty");
  if (!list) return;

  const emptyText = $("#readings-empty-text");
  if (!SUPABASE_READY || !sbClient || !state.user) {
    list.innerHTML = "";
    if (empty) {
      empty.hidden = false;
      if (emptyText) emptyText.textContent = "Supabase todavía no está configurado: tu historial no está disponible.";
    }
    return;
  }

  const { data, error } = await sbClient
    .from("readings")
    .select("id, question, cards, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    list.innerHTML = "";
    if (empty) { empty.hidden = false; if (emptyText) emptyText.textContent = "No se pudo cargar tu historial."; }
    return;
  }

  const rows = data || [];
  if (!rows.length) {
    list.innerHTML = "";
    if (empty) {
      empty.hidden = false;
      if (emptyText) emptyText.textContent = "Todavía no guardaste ninguna lectura. Hacé una tirada de tres cartas y va a aparecer acá.";
    }
    return;
  }
  if (empty) empty.hidden = true;

  list.innerHTML = rows
    .map((row) => {
      const cards = Array.isArray(row.cards) ? row.cards : [];
      const names = cards.map((c) => c.name).join(" · ");
      return (
        '<article class="reading-item" data-reading="' + escapeHtml(row.id) + '">' +
          '<div class="reading-main">' +
            '<p class="reading-date">' + escapeHtml(formatDate(row.created_at)) + "</p>" +
            '<p class="reading-question">' + escapeHtml(row.question || "Sin pregunta") + "</p>" +
            '<p class="reading-cards">' + escapeHtml(names) + "</p>" +
          "</div>" +
          '<div class="reading-actions">' +
            '<button class="btn btn-ghost" type="button" data-view-reading="' + escapeHtml(row.id) + '">Ver lectura</button>' +
            '<button class="btn btn-ghost btn-danger" type="button" data-delete-reading="' + escapeHtml(row.id) + '">Eliminar</button>' +
          "</div>" +
        "</article>"
      );
    })
    .join("");

  list.querySelectorAll("[data-view-reading]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const row = rows.find((r) => String(r.id) === btn.dataset.viewReading);
      if (row) openReadingModal(row);
    });
  });

  list.querySelectorAll("[data-delete-reading]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.deleteReading;
      const { error } = await sbClient.from("readings").delete().eq("id", id);
      if (error) { toast("No se pudo eliminar la lectura."); return; }
      toast("Lectura eliminada.");
      loadReadings();
    });
  });
}

function openReadingModal(row) {
  const cards = Array.isArray(row.cards) ? row.cards : [];
  const html =
    '<div class="modal-reading-head">' +
      '<p class="modal-label" id="modal-title">Lectura guardada</p>' +
      '<h3 class="modal-title">' + escapeHtml(row.question || "Sin pregunta") + "</h3>" +
      '<p class="modal-keyword">' + escapeHtml(formatDate(row.created_at)) + "</p>" +
    "</div>" +
    '<div class="modal-reading-cards">' +
      cards
        .map((c) => {
          const full = cardByNumber(c.number);
          return (
            '<article class="modal-reading-card">' +
              '<p class="mrc-position">' + escapeHtml(c.position || "") + "</p>" +
              "<h4>" + escapeHtml(c.name || "") + "</h4>" +
              '<p class="mrc-kw">' + escapeHtml(c.keyword || "") + "</p>" +
              "<p>" + escapeHtml(full ? full.question : c.question || "") + "</p>" +
            "</article>"
          );
        })
        .join("") +
    "</div>";
  openModal(html);
}

/* ========================= ARCANOS Y BIBLIOTECA ========================= */
function arcanStages() {
  const seen = [];
  CARDS.forEach((c) => { if (!seen.includes(c.stage)) seen.push(c.stage); });
  return seen;
}

function shortStage(stage) {
  return String(stage || "").replace(/^[IVX]+\.\s*/, "");
}

function initArcansToolbar() {
  const filters = $("#arcans-filters");
  if (filters && !filters.dataset.bound) {
    filters.dataset.bound = "1";
    filters.innerHTML =
      '<button class="filter-chip is-active" type="button" data-stage="all" aria-pressed="true">Todos</button>' +
      arcanStages().map((s) =>
        '<button class="filter-chip" type="button" data-stage="' + escapeHtml(s) + '" aria-pressed="false">' +
        escapeHtml(shortStage(s)) + "</button>"
      ).join("");
    filters.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-stage]");
      if (!btn) return;
      state.arcanStage = btn.dataset.stage;
      $$(".filter-chip", filters).forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      applyArcanFilter();
    });
  }

  const search = $("#arcans-search");
  if (search && !search.dataset.bound) {
    search.dataset.bound = "1";
    search.addEventListener("input", () => {
      state.arcanQuery = search.value.trim().toLowerCase();
      applyArcanFilter();
    });
  }
}

function cardMatchesArcan(card, query) {
  if (!query) return true;
  const hay = [card.name, card.keyword, card.symbol, card.tarot, card.stage, card.roman]
    .join(" ").toLowerCase();
  return query.split(/\s+/).every((token) => hay.includes(token));
}

function applyArcanFilter() {
  const grid = $("#arcans-grid");
  if (!grid) return;
  const q = state.arcanQuery || "";
  const stage = state.arcanStage || "all";
  const list = CARDS.filter((card) =>
    (stage === "all" || card.stage === stage) && cardMatchesArcan(card, q)
  );

  grid.innerHTML = list.map((card) => {
    const img = getCardImage(card.n);
    const media = img
      ? '<img class="card-art" data-card="' + card.n + '" src="' + img + '" alt="' + escapeHtml(card.name) + '" loading="lazy" decoding="async" width="720" height="1246">'
      : '<div class="card-fallback"><span class="fb-num">' + escapeHtml(card.roman) + '</span><span class="fb-name">' + escapeHtml(card.name) + "</span></div>";
    return (
      '<button class="arcano-card" type="button" data-arcano="' + card.n + '">' +
        '<span class="card-media">' + media + "</span>" +
        '<span class="card-caption">' +
          '<span class="cc-num">Arcano ' + escapeHtml(card.roman) + "</span>" +
          '<span class="cc-name">' + escapeHtml(card.name) + "</span>" +
          '<span class="cc-keyword">' + escapeHtml(card.keyword) + "</span>" +
        "</span>" +
      "</button>"
    );
  }).join("");

  grid.querySelectorAll("[data-arcano]").forEach((btn) => {
    btn.addEventListener("click", () => openCardZoom(btn.dataset.arcano));
  });
  bindCardImages(grid);

  const empty = $("#arcans-empty");
  if (empty) empty.hidden = list.length > 0;
  const count = $("#arcans-count");
  if (count) count.textContent = list.length === CARDS.length ? "22 arcanos" : list.length + " de 22 arcanos";
}

function renderArcans() {
  initArcansToolbar();
  applyArcanFilter();
}

async function copySpecsText() {
  const text =
    "ESPECIFICACIONES DE IMPRESIÓN – ÁUREA\n" +
    "---------------------------------------\n" +
    "· Impresión láser color.\n" +
    "· Papel ilustración mate, del mayor gramaje posible.\n" +
    "· Impresión doble faz, respetando la correspondencia entre frente y dorso.\n" +
    "· Corte individual de cada carta, siguiendo las marcas del pliego.\n" +
    "· Medida final de cada carta: 70 × 121 mm.\n\n" +
    "Solicito mantener la calidad y definición de las imágenes, especialmente los detalles dorados y los tonos oscuros.";
  const msg = $("#kit-copy-msg");
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); ta.remove();
    }
    if (msg) { msg.textContent = "Especificaciones copiadas al portapapeles."; msg.dataset.kind = "ok"; }
  } catch (e) {
    if (msg) { msg.textContent = "No se pudo copiar. Seleccioná el texto manualmente."; msg.dataset.kind = "error"; }
  }
  if (msg) setTimeout(() => { msg.textContent = ""; }, 3500);
}

function resourceActionsHTML(r, url) {
  const ready = isConfiguredUrl(url);
  if (!ready) {
    return '<button class="btn btn-ghost btn-sm" type="button" data-unconfigured="' + r.key + '">' + escapeHtml(r.cta) + "</button>";
  }
  return (
    '<a class="btn btn-gold btn-sm" href="' + escapeHtml(url) + '" download>' +
    '<span class="chip-icon" aria-hidden="true">' + iconSvg("download") + "</span> " + escapeHtml(r.cta) + "</a>"
  );
}

function renderLibrary() {
  const grid = $("#library-grid");
  if (!grid) return;

  grid.className = "library-groups";
  grid.innerHTML = RESOURCE_GROUPS.map((group) => {
    const items = RESOURCE_META.filter((r) => r.group === group.id);
    if (!items.length) return "";
    const cards = items.map((r) => {
      const url = AUREA_RESOURCES[r.key];
      const badges =
        '<span class="resource-badge' + (r.type === "Web" ? " resource-badge--web" : "") + '">' + escapeHtml(r.type) + "</span>" +
        (r.meta || []).map((m) => '<span class="resource-badge">' + escapeHtml(m) + "</span>").join("");
      const coverMedia = r.cover
        ? '<img class="resource-cover-img" src="' + escapeHtml(r.cover) + '" alt="" width="720" height="1246" loading="lazy" decoding="async">'
        : "";
      return (
        '<article class="resource-card">' +
          '<div class="resource-cover" aria-hidden="true">' +
            coverMedia +
            '<span class="resource-cover-top">' +
              '<span class="resource-cover-icon">' + iconSvg(r.icon) + "</span>" +
              '<span class="resource-cover-type">' + escapeHtml(r.type) + "</span>" +
            "</span>" +
          "</div>" +
          '<div class="resource-main">' +
            '<div class="resource-meta">' + badges + "</div>" +
            "<h3>" + escapeHtml(r.title) + "</h3>" +
            "<p>" + escapeHtml(r.text) + "</p>" +
            '<div class="resource-actions">' + resourceActionsHTML(r, url) + "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
    return (
      '<section class="library-group" aria-labelledby="lib-group-' + group.id + '">' +
        '<header class="library-group-head">' +
          '<h3 class="library-group-title" id="lib-group-' + group.id + '">' + escapeHtml(group.title) + "</h3>" +
          '<p class="library-group-sub">' + escapeHtml(group.sub) + "</p>" +
        "</header>" +
        '<div class="library-grid">' + cards + "</div>" +
      "</section>"
    );
  }).join("");

  grid.querySelectorAll("[data-unconfigured]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toast("Este recurso todavía no está configurado: pegá la URL en AUREA_RESOURCES (js/aurea.js).");
    });
  });
}

/* ========================= CONSULTA GRATUITA (LANDING) ========================= */
const FREE_DRAW_KEY = "aurea:free_draw";

function readFreeDraw() {
  try {
    const raw = localStorage.getItem(FREE_DRAW_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (data && typeof data.n === "number" && cardByNumber(data.n)) return data;
  } catch (e) { /* dato corrupto: se descarta */ }
  return null;
}

function writeFreeDraw(data) {
  try { localStorage.setItem(FREE_DRAW_KEY, JSON.stringify(data)); } catch (e) { /* modo privado */ }
}

/** Índice aleatorio entre los 22 arcanos (0–21). */
function randomArcanoIndex() {
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return buf[0] % CARDS.length;
  }
  return Math.floor(Math.random() * CARDS.length);
}

function fillFreeInfo(card) {
  const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
  set("#free-label", "Arcano " + card.roman + " · " + card.stage);
  set("#free-name", card.name);
  set("#free-keyword", card.keyword);
  set("#free-symbol", card.symbol);
  set("#free-description", card.description);
  set("#free-systemic", card.systemic);
  set("#free-question-meaning", card.question);
  set("#free-healing", card.healing);
}

function renderFreeResult(data, opts) {
  const card = cardByNumber(data.n);
  if (!card) return;
  const options = opts || {};

  const formWrap = $("#free-form-wrap");
  const result = $("#free-result");
  const qLabel = $("#free-q-label");
  const front = $("#free-front");
  const flip = $("#free-flip");
  const inner = $("#free-inner");
  const info = $("#free-info");
  const cta = $("#free-cta");

  if (formWrap) formWrap.hidden = true;
  if (result) result.hidden = false;
  if (qLabel) qLabel.textContent = data.q || "";
  if (front) front.innerHTML = cardFaceHTML(card, "Carta para:");
  fillFreeInfo(card);

  if (inner && flip && !inner.dataset.bound) {
    inner.dataset.bound = "1";
    inner.setAttribute("aria-expanded", "false");
    inner.addEventListener("click", () => {
      const revealed = flip.classList.toggle("is-flipped");
      inner.setAttribute("aria-expanded", String(revealed));
      if (info) info.hidden = !revealed;
      if (revealed) {
        bindCardImages($("#free-front"));
      }
    });
  }

  if (options.autoFlip) {
    if (flip) flip.classList.add("is-flipped");
    if (info) info.hidden = false;
    if (inner) inner.setAttribute("aria-expanded", "true");
    bindCardImages($("#free-front"));
  } else {
    if (flip) flip.classList.remove("is-flipped");
    if (info) info.hidden = true;
    if (inner) inner.setAttribute("aria-expanded", "false");
    if (options.animate) {
      setTimeout(() => {
        if (flip) flip.classList.add("is-flipped");
        if (info) info.hidden = false;
        if (inner) inner.setAttribute("aria-expanded", "true");
        bindCardImages($("#free-front"));
      }, 700);
    }
  }

  if (cta) cta.hidden = false;
}

function handleFreeDraw(event) {
  event.preventDefault();
  const msgEl = $("#free-msg");
  const input = $("#free-question");
  const question = input ? input.value.trim() : "";

  if (question.length < 4) {
    return setMsg(msgEl, "Escribí tu pregunta para consultar a ÁureA.", "error");
  }

  const existing = readFreeDraw();
  if (existing) {
    renderFreeResult(existing, { autoFlip: true });
    return;
  }

  const data = {
    q: question,
    n: randomArcanoIndex(),
    at: Date.now(),
  };
  writeFreeDraw(data);
  setMsg(msgEl, "", null);
  renderFreeResult(data, { animate: true });
}

function initFreeDraw() {
  const form = $("#free-form");
  if (form) form.addEventListener("submit", handleFreeDraw);

  const existing = readFreeDraw();
  if (existing) renderFreeResult(existing, { autoFlip: true });
}

/* ========================= ONBOARDING ========================= */
const ONBOARDING_KEY = "aurea:onboarding_done";

function onboardingDone() {
  try { return localStorage.getItem(ONBOARDING_KEY) === "1"; } catch (e) { return false; }
}

function initOnboarding() {
  const el = $("#app-onboarding");
  if (!el) return;
  el.hidden = onboardingDone();
}

function dismissOnboarding() {
  try { localStorage.setItem(ONBOARDING_KEY, "1"); } catch (e) { /* modo privado */ }
  const el = $("#app-onboarding");
  if (el) el.hidden = true;
}

function showOnboardingAgain() {
  try { localStorage.removeItem(ONBOARDING_KEY); } catch (e) { /* modo privado */ }
  showPanel("inicio");
  history.replaceState(null, "", "#/app/inicio");
  const el = $("#app-onboarding");
  if (!el) return;
  el.hidden = false;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  const first = $(".onboarding-step", el);
  if (first) first.focus({ preventScroll: true });
}

/* ========================= MENÚ "MÁS" ========================= */
const MORE_ITEMS = [
  ["inicio", "home", "Inicio"],
  ["carta", "sun", "Carta del día"],
  ["tirada", "cards", "Tirada de 3"],
  ["trabajo", "canvas", "Lienzo Áurea"],
  ["arcanos", "compass", "Los 22 Arcanos"],
  ["biblioteca", "book", "Biblioteca"],
  ["kit", "printer", "Kit imprimible"],
  ["lecturas", "bookmark", "Mis lecturas"],
  ["diario", "pen", "Mi diario"],
  ["sobre", "infinity", "Sobre Áurea"],
  ["comunidad", "users", "Comunidad"],
];

function renderMoreMenu() {
  const list = $("#more-list");
  if (!list) return;
  const activeChip = $(".menu-chip.is-active");
  const active = activeChip ? activeChip.dataset.panel : "inicio";
  list.innerHTML = MORE_ITEMS.map(([panel, icon, label]) =>
    '<button class="more-item' + (panel === active ? " is-active" : "") + '" type="button" data-panel="' + panel + '">' +
      '<span class="chip-icon" aria-hidden="true">' + iconSvg(icon) + "</span>" +
      "<span>" + escapeHtml(label) + "</span>" +
    "</button>"
  ).join("");
}

function openMoreMenu() {
  const menu = $("#more-menu");
  const btn = $("#btn-more-menu");
  if (!menu) return;
  renderMoreMenu();
  menu.hidden = false;
  if (btn) btn.setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => {
    const first = $(".more-item", menu);
    if (first) first.focus({ preventScroll: true });
  });
}

function closeMoreMenu() {
  const menu = $("#more-menu");
  const btn = $("#btn-more-menu");
  if (!menu || menu.hidden) return;
  menu.hidden = true;
  if (btn) {
    btn.setAttribute("aria-expanded", "false");
    if (document.body.classList.contains("is-app")) btn.focus({ preventScroll: true });
  }
}

/* ========================= CARRUSEL DE LA LANDING ========================= */
function initArteCarousel() {
  const rail = $("#arte-carousel");
  if (!rail || rail.dataset.bound) return;
  rail.dataset.bound = "1";

  rail.innerHTML = CARDS.map((card) => {
    const img = getCardImage(card.n);
    const media = img
      ? '<img class="card-art" data-card="' + card.n + '" src="' + img + '" alt="" loading="lazy" decoding="async" width="720" height="1246">'
      : '<div class="card-fallback"><span class="fb-num">' + escapeHtml(card.roman) + '</span><span class="fb-name">' + escapeHtml(card.name) + "</span></div>";
    return (
      '<button class="rail-card" type="button" data-rail-card="' + card.n + '" aria-label="Arcano ' + escapeHtml(card.roman) + ": " + escapeHtml(card.name) + '">' +
        '<span class="rail-media">' + media + "</span>" +
        '<span class="rail-caption"><span>' + escapeHtml(card.name) + "</span><em>" + escapeHtml(card.keyword) + "</em></span>" +
      "</button>"
    );
  }).join("");

  rail.querySelectorAll("[data-rail-card]").forEach((btn) => {
    btn.addEventListener("click", () => openCardZoom(Number(btn.dataset.railCard)));
  });
  bindCardImages(rail);

  const prev = $("#rail-prev");
  const next = $("#rail-next");
  function railStep() {
    const first = $(".rail-card", rail);
    if (!first) return 220;
    const styles = window.getComputedStyle(rail);
    const gap = parseFloat(styles.columnGap || styles.gap || "14") || 14;
    return first.getBoundingClientRect().width + gap;
  }
  function updateRailButtons() {
    if (!prev || !next) return;
    const max = rail.scrollWidth - rail.clientWidth - 2;
    prev.disabled = rail.scrollLeft <= 2;
    next.disabled = rail.scrollLeft >= max;
  }
  if (prev) prev.addEventListener("click", () => rail.scrollBy({ left: -railStep() * 2, behavior: "smooth" }));
  if (next) next.addEventListener("click", () => rail.scrollBy({ left: railStep() * 2, behavior: "smooth" }));
  rail.addEventListener("scroll", updateRailButtons, { passive: true });
  window.addEventListener("resize", updateRailButtons);
  updateRailButtons();
}

function initScrollSpy() {
  const links = $$("#public-nav a").filter((a) => {
    const href = a.getAttribute("href") || "";
    return href.startsWith("#") && !href.startsWith("#/");
  });
  if (!links.length) return;
  const map = new Map();
  links.forEach((a) => {
    const id = (a.getAttribute("href") || "").slice(1);
    const sec = id ? document.getElementById(id) : null;
    if (sec) map.set(sec, a);
  });
  if (!map.size) return;
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
      const a = map.get(entry.target);
      if (a) { a.classList.add("is-active"); a.setAttribute("aria-current", "location"); }
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  map.forEach((a, sec) => io.observe(sec));
}

/* ========================= FOCO EN OVERLAYS ========================= */
function getFocusable(container) {
  return $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container)
    .filter((el) => !el.hidden && el.getAttribute("aria-hidden") !== "true" && (el.offsetWidth > 0 || el.offsetHeight > 0));
}

function activeOverlay() {
  const present = $("#present");
  if (present && !present.hidden) return $(".present-dialog", present);
  const zoom = $("#zoom");
  if (zoom && !zoom.hidden) return $(".zoom-dialog", zoom);
  const slide = $("#slide");
  if (slide && !slide.hidden) return $(".slide-panel", slide);
  const modal = $("#modal");
  if (modal && !modal.hidden) return $(".modal-dialog", modal);
  const more = $("#more-menu");
  if (more && !more.hidden) return $(".more-panel", more);
  return null;
}

function trapFocus(event) {
  const overlay = activeOverlay();
  if (!overlay) return;
  const items = getFocusable(overlay);
  if (!items.length) { event.preventDefault(); return; }
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (event.shiftKey) {
    if (active === first || !overlay.contains(active)) {
      event.preventDefault();
      last.focus();
    }
  } else if (active === last || !overlay.contains(active)) {
    event.preventDefault();
    first.focus();
  }
}

/* ========================= EVENTOS GLOBALES ========================= */
function bindGlobalEvents() {
  window.addEventListener("hashchange", renderRoute);

  document.addEventListener("click", (event) => {
    const zoomCloser = event.target.closest("[data-zoom-close]");
    if (zoomCloser) { closeCardZoom(); return; }

    const zoomPrev = event.target.closest("#zoom-prev");
    if (zoomPrev) { zoomStep(-1); return; }

    const zoomNext = event.target.closest("#zoom-next");
    if (zoomNext) { zoomStep(1); return; }

    const zoomTrigger = event.target.closest("[data-zoom-card]");
    if (zoomTrigger) { openCardZoom(zoomTrigger.dataset.zoomCard); return; }

    const zoomDeep = event.target.closest("#zoom-deep");
    if (zoomDeep) { zoomToDeep(); return; }

    const closer = event.target.closest("[data-modal-close]");
    if (closer) { closeModal(); return; }

    const slideCloser = event.target.closest("[data-slide-close]");
    if (slideCloser) { closeSlide(); return; }

    const cardOpener = event.target.closest("[data-open-card]");
    if (cardOpener) { openArcano(cardOpener.dataset.openCard); return; }

    const presentCloser = event.target.closest("[data-present-close]");
    if (presentCloser) { closePresentation(); return; }

    const presentPrev = event.target.closest("#present-prev");
    if (presentPrev) { presentStep(-1); return; }

    const presentNext = event.target.closest("#present-next");
    if (presentNext) { presentStep(1); return; }

    const moreCloser = event.target.closest("[data-more-close]");
    if (moreCloser) { closeMoreMenu(); return; }

    const moreBtn = event.target.closest("#btn-more-menu");
    if (moreBtn) {
      const menu = $("#more-menu");
      if (menu && !menu.hidden) closeMoreMenu();
      else openMoreMenu();
      return;
    }

    const onboardingDismiss = event.target.closest("[data-onboarding-dismiss]");
    if (onboardingDismiss) { dismissOnboarding(); return; }

    const showOnboarding = event.target.closest("#btn-show-onboarding");
    if (showOnboarding) { showOnboardingAgain(); return; }

    if (event.target.closest("#btn-spread-copy")) { copySpreadSynthesis(); return; }
    if (event.target.closest("#btn-spread-save")) { saveSpreadToDiary(); return; }
    if (event.target.closest("#btn-spread-present")) { presentFromSpread(); return; }
    if (event.target.closest("#btn-diary-export")) { exportDiary(); return; }
    if (event.target.closest("#btn-diary-clear")) { clearDiary(); return; }

    const authTrigger = event.target.closest("[data-auth]");
    if (authTrigger) {
      const key = authTrigger.dataset.auth;
      go("#/" + (key === "registro" ? "registro" : key === "ingreso" ? "ingreso" : key === "recuperar" ? "recuperar" : "activar"));
      return;
    }

    const panelTrigger = event.target.closest("[data-panel]");
    if (panelTrigger) {
      if (panelTrigger.closest("#app-onboarding")) dismissOnboarding();
      closeMoreMenu();
      showPanel(panelTrigger.dataset.panel, { scroll: true });
      if (state.user || document.body.classList.contains("is-app")) {
        history.replaceState(null, "", "#/app/" + panelTrigger.dataset.panel);
      }
      return;
    }

    const home = event.target.closest("[data-nav-home]");
    if (home) { event.preventDefault(); go("#/"); }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab") { trapFocus(event); return; }

    const present = $("#present");
    const presentOpen = present && !present.hidden;
    const zoom = $("#zoom");
    const zoomOpen = zoom && !zoom.hidden;
    const more = $("#more-menu");
    const moreOpen = more && !more.hidden;

    if (event.key === "Escape") {
      if (presentOpen) { closePresentation(); return; }
      if (moreOpen) { closeMoreMenu(); return; }
      if (zoomOpen) { closeCardZoom(); return; }
      closeModal();
      closeSlide();
      return;
    }

    if (presentOpen && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      presentStep(event.key === "ArrowLeft" ? -1 : 1);
      return;
    }
    if (zoomOpen && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
      event.preventDefault();
      zoomStep(event.key === "ArrowLeft" ? -1 : 1);
    }
  });

  const menuBtn = $("#btn-menu");
  const nav = $("#public-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  const logoutBtn = $("#btn-logout");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

  const copySpecs = $("#btn-copy-specs");
  if (copySpecs) copySpecs.addEventListener("click", copySpecsText);

  const register = $("#form-register");
  if (register) register.addEventListener("submit", handleRegister);
  const login = $("#form-login");
  if (login) login.addEventListener("submit", handleLogin);
  const forgot = $("#form-forgot");
  if (forgot) forgot.addEventListener("submit", handleForgot);
  const resetSave = $("#btn-reset-save");
  if (resetSave) resetSave.addEventListener("click", handleReset);
  const activate = $("#form-activate");
  if (activate) activate.addEventListener("submit", handleActivate);

  const spreadForm = $("#spread-form");
  if (spreadForm) spreadForm.addEventListener("submit", handleDraw);
  const newSpread = $("#btn-new-spread");
  if (newSpread) newSpread.addEventListener("click", resetSpread);

  const loginLink = $("#btn-login");
  if (loginLink) loginLink.addEventListener("click", (e) => { e.preventDefault(); go("#/ingreso"); });

  initFreeDraw();
}

/* ========================= PROMOCIÓN DE LANZAMIENTO ========================= */
/*
 * La promo del Kit (primeras 13 personas, $45.000 ARS) vence el 8/12/2026.
 * Pasada esa fecha no se muestra una oferta vencida: se ocultan los textos
 * promocionales y se deja visible únicamente el valor general.
 */
const LAUNCH_PROMO_END = new Date("2026-12-09T02:59:59Z"); // 8/12/2026 23:59 en Argentina

function applyLaunchAvailability() {
  const expired = Date.now() > LAUNCH_PROMO_END.getTime();
  document.querySelectorAll("[data-promo-only]").forEach((el) => {
    el.hidden = expired;
  });
  document.querySelectorAll("[data-general-only]").forEach((el) => {
    el.hidden = !expired;
  });
  if (expired) {
    const offerBtn = document.querySelector(".offer-btn");
    if (offerBtn) {
      offerBtn.textContent = "Consultar disponibilidad";
      offerBtn.href = "https://wa.me/5491131404044?text=Hola%20Fernando%2C%20quiero%20consultar%20por%20el%20Kit%20%C3%81urea.";
    }
    const title = document.querySelector(".launch-title");
    if (title) title.textContent = "Kit Áurea";
  }
}

/* ========================= INICIO ========================= */
document.addEventListener("DOMContentLoaded", () => {
  applyLaunchAvailability();
  paintIcons();
  initSupabase();
  initStarfield();
  initReveal();
  initDailyCard();
  initSlideDrag();
  initArteCarousel();
  initScrollSpy();
  initZoomSwipe();
  initPresentSwipe();
  bindGlobalEvents();
  initAuth().then(() => {
    updateGreeting();
    renderRoute();
  });
});
