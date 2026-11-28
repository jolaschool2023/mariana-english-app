/* ============================================================
   DATOS DEL JUEGO — "Mariana XD Cool: Aventura del Inglés"
   Preguntas de inglés adaptadas a personajes de películas,
   series, libros y obras de teatro.

   Tipos de pregunta:
     mc  -> Ves una frase en INGLÉS y eliges su significado en ESPAÑOL
     inv -> Ves una frase en ESPAÑOL y eliges la traducción en INGLÉS
     lis -> Escuchas en INGLÉS (voz) y eliges el significado en ESPAÑOL
     ord -> Ves el español y ordenas las palabras para formar el inglés
     who -> Descripción del personaje en español y eliges quién es

   d = dificultad: 1 = fácil, 2 = media, 3 = difícil
   ============================================================ */

const mc  = (d, p, a, o, n = "") => ({ d, t: "mc",  p, a, o, n });
const inv = (d, p, a, o, n = "") => ({ d, t: "inv", p, a, o, n });
const lis = (d, p, a, o, n = "") => ({ d, t: "lis", p, a, o, n });
const ord = (d, p, a, n = "")    => ({ d, t: "ord", p, a, o: [], n });
const who = (d, p, a, o, n = "") => ({ d, t: "who", p, a, o, n });

const DATOS = [
/* ============================ 1. DESCENDANTS ============================ */
{
  id: "descendants", nombre: "Descendants", tipo: "Películas 1, 2, 3, 4 y 5",
  emoji: "👑", c1: "#7b2ff7", c2: "#f107a3",
  intro: "Los hijos de los villanos y los héroes de Auradon te enseñan inglés con magia.",
  chars: [
    { n: "Mal",     e: "🟣", r: "Hija de Maléfica" },
    { n: "Ben",     e: "👑", r: "Príncipe de Auradon" },
    { n: "Evie",    e: "💄", r: "Hija de la Reina de Corazones" },
    { n: "Carlos",  e: "🐕", r: "Hijo de Cruella" },
    { n: "Jay",     e: "⚡", r: "Hijo de Jafar" },
    { n: "Uma",     e: "🐙", r: "Hija de Ursula" },
    { n: "Red",     e: "🔴", r: "Descendants: The Rise of Red" },
    { n: "Chloe",   e: "🔵", r: "Descendants: The Rise of Red" }
  ],
  misiones: [
    { n: "La Isla de los Perdidos", c: 0, h: "Aprende las palabras de la isla antes de que llegue el ferry.",
      qs: [
        mc(1, "villain", "el villano", ["el héroe", "la magia", "la corona"], "villain = villano. Su contrario: hero = héroe."),
        lis(1, "island", "la isla", ["la montaña", "el castillo", "el lago"], "La s de island es muda: se dice /ÁI-lund/."),
        inv(1, "la escuela", "the school", ["the queen", "the kingdom", "the spell"]),
        who(1, "Soy la hija de Maléfica y mi color favorito es el morado.", "Mal", ["Evie", "Uma"]),
        ord(1, "Ella es una villana.", "She is a villain"),
        mc(1, "the crown", "la corona", ["el cetro", "la isla", "el hechizo"], "crown = corona, queen = reina.")
      ]},
    { n: "Hechizos y amistad", c: 1, h: "Ben te ayuda a hablar de magia y de amigos.",
      qs: [
        mc(2, "I can do magic.", "Puedo hacer magia.", ["Puedo ver la magia.", "Hice magia ayer.", "Quiero más magia."], "can + verbo = puedo + verbo."),
        inv(2, "Quiero ser tu amigo.", "I want to be your friend.", ["I am your friend now.", "I want to be your teacher.", "I was your friend before."], "want to + verbo = quiero + verbo."),
        lis(2, "She is wearing a crown.", "Ella lleva una corona.", ["Ella lleva un vestido.", "Ella tiene una varita.", "Ella lleva gafas."]),
        ord(2, "Ben es el príncipe.", "Ben is the prince"),
        mc(2, "The spell is broken.", "El hechizo está roto.", ["El hechizo está listo.", "La corona está rota.", "La isla está rota."], "spell = hechizo (también significa: deletrear)."),
        who(2, "Soy el príncipe de Auradon y creo en las segundas oportunidades.", "Ben", ["Jay", "Carlos"])
      ]},
    { n: "Auradon se une", c: 5, h: "Uma pone el último reto: frases largas y valientes.",
      qs: [
        mc(3, "We are not villains, we are friends.", "No somos villanos, somos amigos.", ["No somos héroes, somos reyes.", "Somos villanos, no amigos.", "No son villanos, son amigos."]),
        inv(3, "Ella puede ser valiente.", "She can be brave.", ["She will be brave.", "She was brave.", "She is being brave."]),
        lis(3, "Mal and Ben are best friends.", "Mal y Ben son mejores amigos.", ["Mal y Ben son hermanos.", "Mal y Ben son compañeros.", "Mal y Ben son rivales."]),
        ord(3, "Ellos llegaron a Auradon.", "They arrived in Auradon"),
        mc(2, "Courage means facing your fear.", "El valor significa enfrentar tu miedo.", ["El miedo significa ganar valor.", "El valor es huir rápido.", "La magia enfrenta el miedo."], "courage = valor, fear = miedo."),
        inv(3, "Los villanos pueden cambiar.", "Villains can change.", ["Villains are changing now.", "Villains changed yesterday.", "Villains must change today."])
      ]}
  ]
},

/* ============================= 2. ZOMBIES ============================== */
{
  id: "zombies", nombre: "Zombies", tipo: "Películas 1, 2, 3 y 4",
  emoji: "🧟", c1: "#11998e", c2: "#38ef7d",
  intro: "En Seabrook High, zombis y humanos aprenden juntos: ¡shake your bones!",
  chars: [
    { n: "Zed",     e: "🧟", r: "Zombi y jugador de fútbol" },
    { n: "Eliza",   e: "🧪", r: "Zombi genia" },
    { n: "Addison", e: "📣", r: "Animadora de Seabrook" },
    { n: "Bucky",   e: "🏆", r: "Capitán de porristas" },
    { n: "Levi",    e: "🧑‍🏫", r: "Entrenador" },
    { n: "Willa",   e: "🐺", r: "Líder de los lobos" }
  ],
  misiones: [
    { n: "Seabrook High", c: 0, h: "Zed te presenta las palabras de su escuela.",
      qs: [
        mc(1, "cheerleader", "porrista", ["estudiante", "profesora", "zombi"], "cheerleader = porrista (anima al equipo)."),
        inv(1, "la escuela", "the school", ["the rule", "the game", "the team"]),
        lis(1, "He is a zombie.", "Él es un zombi.", ["Él es un lobo.", "Él es humano.", "Él es el entrenador."]),
        who(1, "Soy zombi, juego al fútbol y quiero que todos se lleven bien.", "Zed", ["Bucky", "Addison"]),
        ord(1, "Ella es una porrista.", "She is a cheerleader"),
        mc(1, "human", "humano", ["monstruo", "zombi", "lobo"], "human = humano, monster = monstruo.")
      ]},
    { n: "Diferencias que unen", c: 1, h: "Eliza usa ciencia para que todos se entiendan.",
      qs: [
        mc(2, "We are different, but we are friends.", "Somos diferentes, pero somos amigos.", ["Somos iguales, pero son amigos.", "Somos diferentes y no amigos.", "Son diferentes, pero somos amigos."], "different = diferente, but = pero."),
        inv(2, "Todos pueden jugar juntos.", "Everyone can play together.", ["Everyone plays alone.", "Everyone must play now.", "Everyone is playing here."], "together = juntos, alone = solo."),
        lis(2, "The zombies are dancing.", "Los zombis están bailando.", ["Los zombis están corriendo.", "Los zombis están comiendo.", "Los zombis están cantando."]),
        ord(2, "Los humanos y los monstruos son amigos.", "Humans and monsters are friends"),
        who(2, "Soy una chica zombi genia y me encanta la ciencia.", "Eliza", ["Addison", "Willa"]),
        mc(3, "team", "equipo", ["jugador", "partido", "gol"], "team = equipo, player = jugador.")
      ]},
    { n: "El baile de graduación", c: 2, h: "Addison quiere que vayas al baile... en inglés.",
      qs: [
        mc(3, "If we work together, we can win.", "Si trabajamos juntos, podemos ganar.", ["Si trabajamos solos, podemos ganar.", "Si trabajamos juntos, perdemos.", "Si corremos juntos, ya ganamos."], "If... = Si... (condicional)."),
        inv(3, "No tienes que tener miedo.", "You do not have to be afraid.", ["You do not have to be late.", "You have to be afraid.", "You are not afraid now."], "do not have to = no tienes que."),
        lis(2, "They are going to the prom.", "Ellos van al baile de graduación.", ["Ellos van al partido.", "Ellos van a la escuela.", "Ellos van al ensayo."], "prom = baile de graduación."),
        ord(3, "Yo quiero que todos sean amigos.", "I want everyone to be friends"),
        mc(2, "election", "elección", ["invitación", "reunión", "celebración"], "election = elección (votar un representante)."),
        who(3, "Soy capitán de porristas y amo las reglas de Seabrook.", "Bucky", ["Levi", "Zed"])
      ]}
  ]
},

/* ======================= 3. HIGH SCHOOL MUSICAL ======================== */
{
  id: "hsm", nombre: "High School Musical", tipo: "Películas 1, 2 y 3",
  emoji: "🎤", c1: "#f7971e", c2: "#ffd200",
  intro: "East High te reta: música, amistad y vocabulario para cantar en inglés.",
  chars: [
    { n: "Troy",     e: "🏀", r: "Del equipo de baloncesto" },
    { n: "Gabriella",e: "📖", r: "Nueva estudiante" },
    { n: "Sharpay",  e: "🌟", r: "La estrella del escenario" },
    { n: "Ryan",     e: "💃", r: "Su hermano y compañero" },
    { n: "Chad",     e: "⛹️", r: "Mejor amigo de Troy" },
    { n: "Taylor",   e: "🎓", r: "La mejor del curso" }
  ],
  misiones: [
    { n: "La audición", c: 1, h: "Gabriella te guía en las palabras del casting.",
      qs: [
        mc(1, "audition", "audición", ["actuación", "grabación", "repetición"], "audition = audición (prueba para un papel)."),
        inv(1, "cantar", "to sing", ["to speak", "to dance", "to act"]),
        lis(1, "She sings at the audition.", "Ella canta en la audición.", ["Ella habla en la audición.", "Ella baila en la audición.", "Ella estudia en la audición."]),
        who(1, "Canto en secreto y juego al baloncesto en East High.", "Troy", ["Chad", "Ryan"]),
        ord(1, "Ella quiere participar.", "She wants to try out"),
        mc(1, "the stage", "el escenario", ["el camerino", "el aula", "el gimnasio"], "stage = escenario.")
      ]},
    { n: "Amigos y rivales", c: 2, h: "Sharpay lo quiere todo... pero tú aprendes primero.",
      qs: [
        mc(2, "My friends are more important than the prize.", "Mis amigos son más importantes que el premio.", ["Mi premio es más importante que mis amigos.", "Mis amigos son menos importantes.", "Mis amigos y yo somos el premio."]),
        inv(2, "No seas celoso.", "Do not be jealous.", ["Do not be careful.", "Do not be happy.", "Do not be late."], "jealous = celoso."),
        lis(2, "Her brother helps her every day.", "Su hermano la ayuda todos los días.", ["Su hermano la ayuda en la fiesta.", "Su hermano juega todos los días.", "Su hermana la ayuda siempre."]),
        ord(2, "Nosotros somos compañeros de equipo.", "We are teammates"),
        who(2, "Siempre quiero ganar y el escenario es mío.", "Sharpay", ["Gabriella", "Taylor"]),
        mc(2, "scholarship", "beca", ["diploma", "premio", "tarea"], "scholarship = beca (dinero para estudiar).")
      ]},
    { n: "La graduación", c: 5, h: "Taylor cierra el año con preguntas de nivel 3.",
      qs: [
        mc(3, "After the final game, we will graduate.", "Después del último partido, nos graduaremos.", ["Antes del último partido, nos graduamos.", "Durante el partido, nos graduamos.", "Después del partido, repasamos."], "graduate = graduarse."),
        inv(3, "Elige lo que te hace feliz.", "Choose what makes you happy.", ["Choose what makes you sad.", "Choose who makes you angry.", "Choose where you study."]),
        lis(3, "They are rehearsing for the school play.", "Están ensayando la obra del colegio.", ["Están ensayando el partido.", "Están estudiando para el examen.", "Están preparando la graduación."], "rehearse = ensayar."),
        ord(2, "Troy y Gabriella son amigos.", "Troy and Gabriella are friends"),
        mc(2, "jealous", "celoso", ["orgulloso", "triste", "contento"], "jealous = celoso; proud = orgulloso."),
        who(3, "Estudio primero y dirijo el coro del colegio.", "Taylor", ["Chad", "Ryan"])
      ]}
  ]
},

/* =========================== 4. HARRY POTTER =========================== */
{
  id: "harrypotter", nombre: "Harry Potter", tipo: "Libros y películas 1 al 8",
  emoji: "⚡", c1: "#6a11cb", c2: "#f9d423",
  intro: "Hogwarts abre sus puertas: magia, amistad y palabras que no se olvidan.",
  chars: [
    { n: "Harry",     e: "⚡", r: "El niño que sobrevivió" },
    { n: "Hermione",  e: "📚", r: "La más brillante" },
    { n: "Ron",       e: "🧙", r: "Su mejor amigo" },
    { n: "Dumbledore",e: "🧔", r: "Director de Hogwarts" },
    { n: "Snape",     e: "🐍", r: "Profesor de pociones" },
    { n: "Hagrid",    e: "🪓", r: "Guardián del castillo" },
    { n: "Luna",      e: "🌙", r: "Soñadora de Ravenclaw" },
    { n: "Dobby",     e: "🧦", r: "El elfo libre" },
    { n: "Voldemort", e: "☠️", r: "El señor tenebroso" }
  ],
  misiones: [
    { n: "Primer día en Hogwarts", c: 5, h: "Hagrid te enseña las cosas del castillo.",
      qs: [
        mc(1, "wand", "varita", ["sombrero", "poción", "escoba"], "wand = varita, broom = escoba."),
        inv(1, "el mago", "the wizard", ["the witch", "the spell", "the wish"]),
        lis(1, "This is a magic castle.", "Este es un castillo mágico.", ["Este es un bosque mágico.", "Esta es una escuela mágica.", "Este es un pueblo mágico."]),
        who(1, "Soy un niño mago y tengo una cicatriz en la frente.", "Harry", ["Ron", "Voldemort"]),
        ord(1, "Hermione es muy lista.", "Hermione is very clever"),
        mc(1, "the spell", "el hechizo", ["la poción", "la varita", "el fantasma"], "spell = hechizo, potion = poción.")
      ]},
    { n: "Amistad y valentía", c: 2, h: "Ron demuestra que el miedo se enfrenta en equipo.",
      qs: [
        mc(2, "I am not afraid of Voldemort.", "No le tengo miedo a Voldemort.", ["Le tengo miedo a Voldemort.", "No conozco a Voldemort.", "No soy amigo de Voldemort."], "afraid = con miedo."),
        inv(2, "Los amigos son importantes.", "Friends are important.", ["Friends are dangerous.", "Friends are funny.", "Friends are quiet."]),
        lis(2, "The potion is green and hot.", "La poción está verde y caliente.", ["La poción está fría y azul.", "La poción es verde y dulce.", "La varita está verde y caliente."]),
        ord(2, "Nosotros creemos en la magia.", "We believe in magic"),
        who(2, "Enseño pociones y soy el profesor más serio de Hogwarts.", "Snape", ["Dumbledore", "Hagrid"]),
        mc(3, "Knowledge is more powerful than fear.", "El conocimiento es más poderoso que el miedo.", ["El miedo es más poderoso que el conocimiento.", "La magia es más fuerte que la amistad.", "El conocimiento es más débil que la varita."], "knowledge = conocimiento, powerful = poderoso.")
      ]},
    { n: "El camino del héroe", c: 1, h: "Hermione pide frases largas: ¡a leer!",
      qs: [
        mc(3, "It does not do to dwell on dreams and forget to live.", "No está bien vivir en los sueños y olvidar vivir.", ["Está bien vivir en los sueños y olvidar vivir.", "No está bien soñar y vivir siempre.", "Hay que recordar los sueños para vivir."], "Frase famosa de Dumbledore: no te quedes solo en los sueños."),
        inv(3, "Tú puedes hacerlo.", "You can do it.", ["You must do it.", "You did it already.", "You will do it tomorrow."]),
        lis(3, "Harry and Ron are best friends.", "Harry y Ron son mejores amigos.", ["Harry y Ron son hermanos.", "Harry y Ron son enemigos.", "Harry y Ron son primos."]),
        ord(3, "Yo elijo hacer lo correcto.", "I choose to do the right thing"),
        mc(2, "dragon", "dragón", ["fénix", "hipogrifo", "duende"], "dragon = dragón."),
        who(3, "Soy un elfo doméstico y ahora soy libre.", "Dobby", ["Voldemort", "Snape"])
      ]}
  ]
},

/* ========================= 5. BIG CITY GREENS ========================== */
{
  id: "bigcitygreens", nombre: "Big City Greens", tipo: "Serie de TV",
  emoji: "🦗", c1: "#f7b733", c2: "#4cd137",
  intro: "La familia Green viene del campo a la ciudad: ¡palabras para toda la vida!",
  chars: [
    { n: "Cricket", e: "🦗", r: "El aventurero" },
    { n: "Tilly",   e: "🐑", r: "Su hermana rara y simpática" },
    { n: "Bill",    e: "👨‍🌾", r: "El papá" },
    { n: "Alice",   e: "👵", r: "La abuela" },
    { n: "Remy",    e: "🧢", r: "El amigo de la ciudad" },
    { n: "Gloria",  e: "🍦", r: "Emprendedora" }
  ],
  misiones: [
    { n: "Del campo a la ciudad", c: 0, h: "Cricket no para ni un segundo: ¡siguele la pista!",
      qs: [
        mc(1, "farm", "granja", ["ciudad", "casa", "tienda"], "farm = granja, city = ciudad."),
        inv(1, "la familia", "the family", ["the farm", "the city", "the market"]),
        lis(1, "I love my grandma.", "Amo a mi abuela.", ["Amo a mi hermano.", "Amo a mi escuela.", "Amo a mi pueblo."], "grandma = abuela, grandpa = abuelo."),
        who(1, "Soy la abuela y sé hacer galletas increíbles.", "Alice", ["Bill", "Tilly"]),
        ord(1, "Vivimos en la ciudad.", "We live in the city"),
        mc(1, "the market", "el mercado", ["la granja", "la escuela", "el bosque"], "market = mercado.")
      ]},
    { n: "Aventuras y desastres", c: 4, h: "Remy te avisa: cuidado con esos planes.",
      qs: [
        mc(2, "My plan went wrong.", "Mi plan salió mal.", ["Mi plan salió bien.", "Mi plan ya empezó.", "Mi plan es muy largo."], "go wrong = salir mal."),
        inv(2, "Ten cuidado con el tráfico.", "Be careful with the traffic.", ["Be careful with the fire.", "Be quiet in the traffic.", "Be fast in the traffic."]),
        lis(2, "Cricket is running through the park.", "Cricket está corriendo por el parque.", ["Cricket está nadando en el parque.", "Cricket está comiendo en el parque.", "Cricket está durmiendo en el parque."]),
        ord(2, "Tilly es rara pero simpática.", "Tilly is weird but nice"),
        who(2, "Tengo un negocio de helados y quiero ser la mejor.", "Gloria", ["Remy", "Alice"]),
        mc(3, "a mistake", "un error", ["un dibujo", "una broma", "una prueba"], "mistake = error; test = prueba.")
      ]},
    { n: "Aprender de los errores", c: 2, h: "Bill enseña que fallar también enseña algo.",
      qs: [
        mc(3, "Even if we fail, we can try again.", "Aunque fallemos, podemos intentarlo de nuevo.", ["Aunque ganemos, no podemos repetir.", "Si fallamos, ya no intentamos.", "Podemos fallar si no queremos intentar."], "even if = aunque; fail = fallar."),
        inv(3, "Siempre hay una solución.", "There is always a solution.", ["There is never a solution.", "There is a solution tomorrow.", "There was a solution here."]),
        lis(3, "Grandma is cooking dinner for everyone.", "La abuela está preparando la cena para todos.", ["La abuela está preparando el almuerzo.", "La abuela está comprando la cena.", "La abuela está sirviendo el desayuno."]),
        ord(3, "La familia está unida.", "The family is together"),
        mc(2, "sibling", "hermano o hermana", ["primo", "vecino", "amigo"], "sibling = hermano/a (sin importar el género)."),
        who(3, "Soy de la ciudad y soy el mejor amigo de Cricket.", "Remy", ["Bill", "Cricket"])
      ]}
  ]
},

/* ========================= 6. PHINEAS Y FERB ========================== */
{
  id: "phineasferb", nombre: "Phineas y Ferb", tipo: "Serie de TV",
  emoji: "🔺", c1: "#2193b0", c2: "#6dd5ed",
  intro: "¿Qué vamos a hacer hoy? ¡Inventar vocabulario infinito!",
  chars: [
    { n: "Phineas",     e: "🔺", r: "El líder de los planes" },
    { n: "Ferb",        e: "🟩", r: "Pocas palabras, grandes ideas" },
    { n: "Candace",     e: "☎️", r: "Su hermana" },
    { n: "Perry",       e: "🎩", r: "Ornitorrinco agente secreto" },
    { n: "Doofenshmirtz", e: "🧪", r: "Científico malvado" },
    { n: "Isabella",    e: "💛", r: "Mejor amiga de Phineas" },
    { n: "Buford",      e: "👊", r: "El de los golpes" },
    { n: "Baljeet",     e: "📐", r: "El de las matemáticas" }
  ],
  misiones: [
    { n: "¿Qué vamos a hacer hoy?", c: 0, h: "Phineas tiene un plan: 104 días de verano y palabras.",
      qs: [
        mc(1, "invention", "invención", ["inversión", "instrucción", "invitación"], "invention = invención; invitation = invitación."),
        inv(1, "el patio trasero", "the backyard", ["the front yard", "the kitchen", "the garage"]),
        lis(1, "Today we are building a roller coaster.", "Hoy estamos construyendo una montaña rusa.", ["Hoy estamos construyendo una casa.", "Hoy estamos pintando la montaña.", "Hoy estamos montando en coche."]),
        who(1, "Soy un ornitorrinco agente secreto y uso sombrero.", "Perry", ["Phineas", "Ferb"]),
        ord(1, "Ferb no habla mucho.", "Ferb does not talk much"),
        mc(1, "summer", "verano", ["invierno", "otoño", "primavera"], "summer = verano, winter = invierno.")
      ]},
    { n: "Agentes y planes", c: 3, h: "Perry y Candace: secretos y reportes en inglés.",
      qs: [
        mc(2, "My sister always wants to tell Mom.", "Mi hermana siempre quiere contarle a mamá.", ["Mi hermana nunca quiere ver a mamá.", "Mi hermano le cuenta a mamá.", "Mi hermana ya le contó a mamá."]),
        inv(2, "Es hora de empezar.", "It is time to start.", ["It is time to finish.", "It is time to sleep.", "It is time to go home."], "It is time to... = Es hora de..."),
        lis(2, "Isabella asks what they are doing.", "Isabella pregunta qué están haciendo.", ["Isabella pregunta dónde están ellos.", "Isabella pregunta quién es ella.", "Isabella pregunta a qué hora es."]),
        ord(2, "Nosotros podemos construirlo.", "We can build it"),
        who(2, "Soy un científico malvado y tengo un inadorator.", "Doofenshmirtz", ["Buford", "Baljeet"]),
        mc(3, "an example", "un ejemplo", ["una excusa", "una respuesta", "una imagen"], "example = ejemplo; excuse = excusa.")
      ]},
    { n: "Verano infinito", c: 5, h: "Isabella pide frases con condicional. ¡Tú puedes!",
      qs: [
        mc(3, "If we had one more day, we would build another machine.", "Si tuviéramos un día más, construiríamos otra máquina.", ["Si tuviéramos un día más, no haríamos nada.", "Tendremos un día más y ya no construiremos.", "Construimos otro día y no una máquina."], "If we had... we would... = Si tuviéramos... haríamos..."),
        inv(3, "No te rindas.", "Do not give up.", ["Do not give in.", "Do not look up.", "Do not hurry up."], "give up = rendirse."),
        lis(3, "Candace never catches them.", "Candace nunca los atrapa.", ["Candace siempre los atrapa.", "Candace nunca los ayuda.", "Candace a veces los ve."]),
        ord(3, "¿Qué vamos a hacer hoy?", "What are we going to do today"),
        mc(2, "a project", "un proyecto", ["un producto", "una parte", "un problema"], "project = proyecto; product = producto."),
        who(3, "Siempre pregunto qué están haciendo y soy la mejor amiga de Phineas.", "Isabella", ["Candace", "Buford"])
      ]}
  ]
},

/* ==================== 7. EL FANTASMA Y MOLLY McGEE ==================== */
{
  id: "mollymcgee", nombre: "El Fantasma y Molly McGee", tipo: "Serie de TV",
  emoji: "👻", c1: "#ff512f", c2: "#dd2476",
  intro: "Una maldición, una amistad y muchas palabras para decir en voz alta.",
  chars: [
    { n: "Molly",   e: "😊", r: "La chica más alegre" },
    { n: "Scratch", e: "👻", r: "El fantasma gruñón" },
    { n: "Darryl",  e: "🧒", r: "El hermano pequeño" },
    { n: "Pete",    e: "👨", r: "El papá" },
    { n: "Sharon",  e: "👩", r: "La mamá" },
    { n: "Andrea",  e: "💅", r: "La vecina" }
  ],
  misiones: [
    { n: "Molly y Scratch", c: 0, h: "Molly empieza con palabras de todos los días.",
      qs: [
        mc(1, "ghost", "fantasma", ["monstruo", "ángel", "genio"], "ghost = fantasma."),
        inv(1, "mejor amiga", "best friend", ["worst friend", "old friend", "new friend"]),
        lis(1, "I am not scary.", "No soy espeluznante.", ["No soy amable.", "No soy rápido.", "No soy grande."], "scary = espeluznante, scary movie = película de terror."),
        who(1, "Soy un fantasma gruñón y vivo con Molly.", "Scratch", ["Pete", "Darryl"]),
        ord(1, "Molly es muy alegre.", "Molly is very cheerful"),
        mc(1, "happy", "feliz", ["enojado", "cansado", "triste"], "happy = feliz; angry = enojado.")
      ]},
    { n: "Una maldición y una amistad", c: 5, h: "Scratch dice cosas gruñonas... pero útiles.",
      qs: [
        mc(2, "We are stuck together.", "Estamos atrapados juntos.", ["Estamos libres juntos.", "Estamos juntos pero callados.", "Nos vemos pronto."], "stuck = atrapado."),
        inv(2, "Te odio un poquito.", "I hate you a little.", ["I love you a little.", "I know you a little.", "I help you a little."]),
        lis(2, "Molly always sees the good in people.", "Molly siempre ve lo bueno en las personas.", ["Molly siempre ve lo malo en las personas.", "Molly nunca ve a las personas.", "Molly ve a las personas de noche."]),
        ord(2, "Scratch y Molly son amigos.", "Scratch and Molly are friends"),
        who(2, "Soy el hermano pequeño y siempre tengo un plan.", "Darryl", ["Sharon", "Andrea"]),
        mc(2, "a curse", "una maldición", ["una bendición", "una receta", "una tarea"], "curse = maldición; blessing = bendición.")
      ]},
    { n: "La ciudad de Brighton", c: 1, h: "El reto final pide conectores: although, always, because.",
      qs: [
        mc(3, "Although Scratch is grumpy, he helps his friends.", "Aunque Scratch está gruñón, ayuda a sus amigos.", ["Aunque Scratch está gruñón, no ayuda a nadie.", "Scratch ayuda a sus amigos porque es feliz.", "Scratch está triste y ayuda a sus amigos."], "although = aunque (conector)."),
        inv(3, "Siempre puedes intentar ser amable.", "You can always try to be kind.", ["You can never try to be kind.", "You must always be quiet.", "You can always be sad."]),
        lis(3, "Molly and her family moved to a new town.", "Molly y su familia se mudaron a un pueblo nuevo.", ["Molly y su familia compraron una casa vieja.", "Molly y su familia visitan un pueblo.", "Molly y su familia se fueron al mercado."], "move = mudarse."),
        ord(3, "Ellos viven en Brighton.", "They live in Brighton"),
        mc(2, "neighbor", "vecino", ["invitado", "visitante", "primo"], "neighbor = vecino."),
        who(3, "Soy la mamá de Molly y me preocupo por mi familia.", "Sharon", ["Andrea", "Pete"])
      ]}
  ]
},

/* ========================== 8. SHAKESPEARE ============================ */
{
  id: "shakespeare", nombre: "Shakespeare", tipo: "Obras de William Shakespeare",
  emoji: "🎭", c1: "#355c7d", c2: "#6c5b7b",
  intro: "Romeo y Julieta, Macbeth, Hamlet, La Tempestad, Otelo y El Mercader de Venecia en inglés.",
  chars: [
    { n: "Romeo",        e: "💘", r: "Romeo y Julieta" },
    { n: "Julieta",      e: "🌹", r: "Romeo y Julieta" },
    { n: "Hamlet",       e: "💀", r: "El príncipe de Dinamarca" },
    { n: "Macbeth",      e: "🗡️", r: "La ambición y la corona" },
    { n: "Lady Macbeth", e: "🕯️", r: "La ambición" },
    { n: "Otelo",        e: "💚", r: "El general" },
    { n: "Yago",         e: "🕷️", r: "El que siembra dudas" },
    { n: "Shylock",      e: "💰", r: "El Mercader de Venecia" },
    { n: "Prospero",     e: "🌀", r: "El mago de La Tempestad" },
    { n: "Ariel",        e: "🧚", r: "El espíritu de la isla" },
    { n: "Ofelia",       e: "🌸", r: "Hamlet" }
  ],
  misiones: [
    { n: "Las obras de Shakespeare", c: 4, h: "Yago (solo esta vez) te hace preguntas fáciles.",
      qs: [
        mc(1, "a play", "una obra", ["una película", "una canción", "una novela"], "play = obra de teatro (también: jugar)."),
        inv(1, "Romeo y Julieta", "Romeo and Juliet", ["Romeo and Julia", "The Romeo and Juliet", "Romeo with Juliet"]),
        lis(1, "The story takes place in Verona.", "La historia transcurre en Verona.", ["La historia empieza en Londres.", "La historia es de un rey.", "La historia termina en Roma."]),
        who(1, "Soy una joven de Verona y me enamoré de Romeo.", "Julieta", ["Ofelia", "Lady Macbeth"]),
        ord(1, "Esta es una tragedia.", "This is a tragedy"),
        mc(1, "the ghost", "el fantasma", ["el rey", "la espada", "la luna"], "ghost = fantasma; play = obra.")
      ]},
    { n: "Amor, celos y ambición", c: 7, h: "Otelo y Shylock suben el nivel.",
      qs: [
        mc(2, "What is in a name?", "¿Qué importa un nombre?", ["¿Quién es tu nombre?", "¿Cómo se llama tu nombre?", "¿Dónde está el nombre?"], "Frase de Julieta: el nombre no cambia quién eres."),
        inv(2, "Los celos son destructivos.", "Jealousy is destructive.", ["Jealousy is helpful.", "Jealousy is funny.", "Jealousy is easy."], "jealousy = celos."),
        lis(2, "Othello trusts the wrong person.", "Otelo confía en la persona equivocada.", ["Otelo ayuda a la persona equivocada.", "Otelo encuentra a su esposa.", "Otelo perdona a todos."]),
        ord(2, "El rey está muerto.", "The king is dead"),
        who(2, "Soy un general poderoso y me destruyen los celos.", "Otelo", ["Hamlet", "Macbeth"]),
        mc(3, "ambition", "ambición", ["admiración", "atención", "aplicación"], "ambition = ambición.")
      ]},
    { n: "Tempestad y decisiones", c: 9, h: "Prospero controla el viento... y las frases difíciles.",
      qs: [
        mc(3, "To be, or not to be: that is the question.", "Ser o no ser: esa es la cuestión.", ["Ser o no ser: esa no es la pregunta.", "Vivir o morir: esa es la cuestión.", "Esa es la cuestión: ser o no ser."], "Frase célebre de Hamlet."),
        inv(3, "La isla es mía.", "The island is mine.", ["The island is yours.", "The island is ours.", "The island is hers."], "mine = mío, yours = tuyo."),
        lis(3, "Prospero creates a big storm with magic.", "Prospero crea una gran tempestad con magia.", ["Prospero crea una gran tormenta con su espada.", "Prospero escapa de la isla en barco.", "Prospero pierde su magia."]),
        ord(3, "Yo puedo controlar los vientos.", "I can control the winds"),
        mc(2, "a pound of flesh", "una libra de carne", ["un kilo de pan", "una pizca de sal", "un poco de sangre"], "Expresión de Shylock en El Mercader de Venecia."),
        who(3, "Soy un espíritu libre y ayudo a Prospero con la magia.", "Ariel", ["Yago", "Shylock"])
      ]}
  ]
},

/* ======================= 9. MARIANA XD COOL =========================== */
{
  id: "mariana", nombre: "Mariana XD Cool", tipo: "Canal de YouTube · tú y Nina 🐶",
  emoji: "🎬", c1: "#ee0979", c2: "#ff6a00",
  intro: "El canal Mariana XD Cool: yo, Mariana (muy parecida a Hermione), y mi perrita Nina, una schnauzer blanca y plomo. Hacemos de todo y tú aprendes inglés con nosotras.",
  chars: [
    { n: "Mariana",          e: "🎬", r: "La creadora, parecida a Hermione" },
    { n: "Nina",             e: "🐶", r: "Schnauzer blanca y plomo · co-estrella" },
    { n: "La Cámara",        e: "📷", r: "Filma todo" },
    { n: "Los Suscriptores", e: "👥", r: "La comunidad" },
    { n: "El Chat",          e: "💬", r: "Los comentarios en vivo" },
    { n: "El Editor",        e: "✂️", r: "Arma los videos" },
    { n: "El Algoritmo",     e: "🤖", r: "Decide quién ve el video" }
  ],
  misiones: [
    { n: "Bienvenidos al canal", c: 0, h: "¡Hola! Yo soy Mariana y esta es Nina, mi schnauzer. ¡Aprende inglés con nosotras!",
      qs: [
        mc(1, "subscribe", "suscribirse", ["compartir", "comentar", "descargar"], "subscribe = suscribirse; download = descargar."),
        inv(1, "el video", "the video", ["the channel", "the comment", "the playlist"]),
        lis(1, "This is Nina, my dog.", "Esta es Nina, mi perra.", ["Esta es Nina, mi gata.", "Este es Nina, mi pez.", "Esta es Nina, mi mamá."], "dog = perro; cat = gato."),
        who(1, "Soy la creadora del canal y me parezco harto a Hermione Granger.", "Mariana", ["Nina", "El Editor"]),
        ord(1, "Hago de todo.", "I do everything", "everything = todo o de todo. ¡Como tú de todo!"),
        mc(1, "a like", "un me gusta", ["un comentario", "un suscriptor", "un video"], "like = me gusta; comment = comentario.")
      ]},
    { n: "Hablando con la comunidad", c: 1, h: "¡Guau! Yo soy Nina y supervisio cada video. ¡Y pido snacks!",
      qs: [
        mc(2, "Write a comment and tell me your favorite movie.", "Escribe un comentario y dime tu película favorita.", ["Escribe un comentario y borra mi película.", "Suscríbete a mi canal y mira mi película.", "Dime tu comentario y escribe la película."]),
        inv(2, "No olvides activar la campanita.", "Do not forget to turn on the notification bell.", ["Do not forget to turn off the bell.", "Remember to turn on the bell now.", "Do not forget to ring the camera."], "notification bell = campanita de notificaciones."),
        lis(2, "Thank you for watching my video.", "Gracias por ver mi video.", ["Gracias por ver mi clase.", "Gracias por mi cámara.", "Gracias por compartir mi video."]),
        ord(2, "Escribe en los comentarios.", "Write in the comments"),
        who(2, "Soy tu perrita schnauzer blanca y plomo.", "Nina", ["Mariana", "La Cámara"]),
        mc(2, "everything", "todo", ["nada", "algo", "porque"], "everything = todo. ¡Mariana hace de todo!")
      ]},
    { n: "Producción y creatividad", c: 4, h: "El Editor pide el nivel más alto: ¡mucha producción para Mariana y Nina!",
      qs: [
        mc(3, "If you practice every day, your English will improve.", "Si practicas todos los días, tu inglés mejorará.", ["Si practicas todos los días, tu inglés empeorará.", "Si practicas un día, tu inglés ya estará perfecto.", "Tu inglés mejorará si dejas de practicar."], "practice = practicar, improve = mejorar."),
        inv(3, "Hoy vamos a grabar un tutorial.", "Today we are going to film a tutorial.", ["Today we are going to watch a tutorial.", "Today we filmed a tutorial yesterday.", "Today we are going to read a tutorial."]),
        lis(3, "The new video will be online this Friday.", "El nuevo video estará en línea este viernes.", ["El nuevo video estará en línea el viernes pasado.", "El video viejo estará en línea este viernes.", "El nuevo video estará en la escuela este viernes."]),
        ord(3, "Nos vemos en el próximo video.", "See you in the next video"),
        mc(2, "behind the scenes", "entre bastidores", ["en el escenario", "detrás de la casa", "en el cine"], "behind the scenes = entre bastidores (cómo se hace un video)."),
        who(3, "Hago videos de gaming, retos, tutoriales, cosas con Nina y de todo un poco.", "Mariana", ["El Editor", "El Algoritmo"])
      ]}
  ]
}
];

/* Insignias desbloqueables */
const INSIGNIAS = [
  { id: "primera", e: "🥉", n: "Primer reto",           d: "Completa tu primer reto" },
  { id: "racha5",  e: "⚡", n: "Racha x5",              d: "5 respuestas correctas seguidas" },
  { id: "perfecto",e: "🌟", n: "Misión perfecta",       d: "Consigue 3 estrellas en una misión" },
  { id: "pal25",   e: "📚", n: "25 palabras",           d: "Aprende 25 palabras en tu diccionario" },
  { id: "pal75",   e: "🎓", n: "75 palabras",           d: "Aprende 75 palabras en tu diccionario" },
  { id: "mun1",    e: "👑", n: "Auradon",               d: "Termina Descendants" },
  { id: "mun2",    e: "🧟", n: "Seabrook",              d: "Termina Zombies" },
  { id: "mun3",    e: "🎤", n: "East High",             d: "Termina High School Musical" },
  { id: "mun4",    e: "⚡", n: "Hogwarts",               d: "Termina Harry Potter" },
  { id: "mun5",    e: "🦗", n: "Big City",              d: "Termina Big City Greens" },
  { id: "mun6",    e: "🔺", n: "Verano",                d: "Termina Phineas y Ferb" },
  { id: "mun7",    e: "👻", n: "Brighton",              d: "Termina El Fantasma y Molly McGee" },
  { id: "mun8",    e: "🎭", n: "El Bardo",              d: "Termina Shakespeare" },
  { id: "mun9",    e: "🎬", n: "Creador",               d: "Termina Mariana XD Cool" },
  { id: "todos",   e: "🏆", n: "Maestro del inglés",    d: "Termina los 9 mundos" }
];
