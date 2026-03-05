/**
 * narratives.js — La Tesis Infinita
 * ==========================================
 * Todas las narrativas del juego, con voz doctoral y humor agudo.
 *
 * Estructura:
 *   - intro:          Pantalla de bienvenida
 *   - l1…l10:        Narrativa de apertura de cada nivel
 *   - t12…t910:      Transiciones entre niveles (formato "tAB" = transición A→B)
 *   - victory:        Texto final al completar el juego
 *
 * Tono: Segunda persona, humor inteligente, referencias latinoamericanas,
 *       metanarración académica, ternura disfrazada de cinismo.
 */

/** @type {Record<string, string>} */
export const NARRATIVES = {
    // ── Pantalla de inicio ────────────────────────────────────────
    intro: `Estás a punto de cometer el error más hermoso de tu vida académica. Firmar aquí implica que aceptás que los próximos tres a siete años de tu existencia van a girar alrededor de una pregunta que todavía no sabés formular. Bienvenido/a a La Tesis Infinita. Esto es más un escape room que un doctorado. La diferencia es que en el escape room tenés una hora.`,

    // ── Narrativas de apertura por nivel ─────────────────────────
    l1: `Tu primer día. El formulario de matrícula tiene más campos que el formulario de impuestos. Nombre, apellido, "¿cuántos años cree que le va a tomar?", "¿su mamá sabe que está estudiando esto?". En la letra chica hay una pregunta que nadie lee. Léela.`,

    l2: `Tu primer seminario doctoral. El profesor lleva media hora diciendo "LLM, CLARION, Mamba, SeRA, PICCOLO, 4E" y vos llevás media hora asintiendo con cara de "claro, obvio, sigo". Es hora de dejar de fingir.`,

    l3: `Tu director te dijo "buscá todo lo que haya sobre el tema". Todo. Lo. Que. Haya. Hay 20 abstracts en esta base de datos. Solo 5 son relevantes. Los otros 15 incluyen uno sobre cocina molecular cuántica y otro sobre astrología computacional con machine learning. No es broma. Bueno, sí es broma. Pero solo un poco.`,

    l4: `Ocho fragmentos de argumento. Un orden correcto. Vygotsky, la IA, los sesgos, el diseño. Todo conectado. Como el Señor de los Anillos, pero sin elfos. Bueno, con algunos elfos académicos.`,

    l5: `La Dra. Constructa quiere saber qué sentiste. El Dr. Número quiere un p-value para tus intuiciones. El Dr. Escéptico pregunta si estás seguro de que la realidad existe. Los tres tienen preguntas sobre los 4 tipos de conocimiento de Vervaeke. Nueve preguntas en total. Respirá.`,

    l6: `Tu diseño metodológico es un laberinto. No hay Waze. No hay director disponible —está en un congreso en Estambul, como siempre. Hay bifurcaciones que parecen iguales pero no lo son. Las decisiones que tomaste en los niveles anteriores te dan ventaja. Usala.`,

    l7: `Tu universidad te asignó un presupuesto que alcanza para tres medialunas y un pasaje de colectivo. Con eso tenés que hacer ciencia de clase mundial. Bienvenido/a a la ciencia latinoamericana.`,

    l8: `Son las 3 AM. Tu deadline es a las 8. Tu taza de café está vacía. Tu gato está dormido encima del teclado. Netflix te sugiere "solo un episodio más". Tu mamá te escribe "¿ya comiste?". En algún momento de esta noche tenés que escribir algo coherente.`,

    l9: `Te llegó un paper para revisar. El autor dice que la IA puede reemplazar a los psicólogos, que los sesgos culturales son "un detalle menor", y que Vygotsky probablemente hubiera usado ChatGPT. Tu trabajo es evitar que esto se publique sin destruir el alma del autor. Es un arte.`,

    l10: `El comité te espera. Son los mismos del Nivel 5, pero ahora te conocen. Y vos los conocés a ellos. Tres preguntas abiertas. Sin opciones múltiples. Sin pistas. Solo lo que sabés.`,

    // ── Transiciones entre niveles (V2 Expandida) ────────────────
    t12: `Salís del edificio de admisiones con un carnet que dice 'Estudiante Doctoral'. Lo mirás como quien mira un pasaporte a un país del que no habla el idioma. Esa noche le contás a tu mamá. '¿Y eso cuánto dura?', te pregunta. 'Tres años', mentís. Ella suspira. Vos también.`,

    t23: `Tu primer seminario terminó. Entendiste el 40% de lo que se dijo. Lo cual, te enterarás después, es un porcentaje excelente para un primer seminario. En el café de la facultad, una compañera te dice: 'En el segundo año se entiende. En el tercero te das cuenta de que nadie entiende. En el cuarto, eso ya no te molesta.'`,

    t34: `Llevas 847 papers descargados. Has leído 53. Has entendido 12. Has citado 7. Has soñado con uno. Era sobre ratas y aprendizaje, pero en el sueño las ratas hablaban español y una de ellas era tu director de tesis. No le contaste a nadie.`,

    t45: `Tu marco teórico tiene 68 páginas. Tu director te dijo que lo reduzcas a 30. Tu compañera te dijo que el suyo tiene 120. Tu terapeuta te dijo que dejes de compararte. Mientras tanto, empezaste a aplicar la Cognición 4E a tu propia vida: te diste cuenta de que tu mente está extendida en la montaña de libros sobre tu escritorio, y que el conocimiento que buscás no está solo en tu cerebro, sino enactuado en la forma en que tipeás a las 3 AM. Tu marco teórico sigue teniendo 68 páginas.`,

    t56: `Hasta acá, las preguntas tenían respuesta 'propositional'. El comité te empujó al límite de lo que podés explicar con palabras. A partir de acá, las preguntas te tienen a vos. Esto requiere 'participatory knowing': tenés que vivir la metodología, no solo describirla. Lo que viene no es más difícil porque sea más complicado. Es más difícil porque es más real y el código no se compila con buenas intenciones.`,

    t67: `Saliste del laberinto. Pero el laberinto no salió de vos. Ahora sabés que el diseño metodológico es un mapa que se dibuja mientras se camina. Y que el que te diga que tenía todo claro desde el principio o miente o tiene amnesia.`,

    t78: `Conseguiste los recursos. Diseñaste el estudio. Ahora solo falta... hacerlo. Y resulta que 'hacerlo' es una palabra de seis letras que contiene catorce meses, tres crisis presupuestarias y un viaje en bus de 18 horas a un pueblo donde el wifi llega los martes.`,

    t89: `Sobreviviste al deadline. Tenés ojeras que parecen maletas de viaje. Tu café ya no es una bebida, es un grupo sanguíneo. Pero lo lograste. Ahora viene lo divertido: dejar que alguien más opine sobre tu trabajo. 'Divertido' es un decir.`,

    t910: `Revisaste un paper. Te revisaron a vos. Corregiste. Te corrigieron. En algún momento dejaste de distinguir entre tu trabajo y vos mismo. Un error en la tabla 3 se sentía como un insulto personal. Una sugerencia constructiva se sentía como un abrazo. Estás listo para la defensa. O al menos, estás lo más listo que vas a estar. Que, en un doctorado, es suficiente.`,

    // ── Side Quest Rewards ───────────────────────────────────────
    sq_01: `Seis meses llevabas leyendo papers sin cuestionar ni un número. Hasta hoy. Hoy descubriste que detrás de cada tabla hay un humano, y que los humanos a veces mienten. O se equivocan. O tienen un deadline a las 8 AM y el café se les acabó hace horas. La ciencia no se hace sola. Se hace entre gente cansada que intenta no mentirse demasiado.`,

    sq_02: `Pasaron seis meses desde que empezaste el doctorado. Seis meses haciéndote el loco en reuniones de familia cuando preguntaban qué estudiabas. Hoy tu abuela te hizo la pregunta más difícil que te han hecho en la academia: la tradujo a lenguaje humano. Le intentaste explicar el Frame Problem de la IA, cómo la máquina no sabe qué cambia y qué se mantiene cuando saca un pan del horno, algo que ella hace con los ojos cerrados. Ella te sirvió más sopa. Resolver este diseño ético no fue para el comité; fue para asegurarte de que lo que construís le haría sentido a ella.`,

    sq_03: `Tres meses antes de tu primera recolección de datos, un amigo programador te dijo: 'los datos nunca llegan limpios, llegan como tu cuarto de adolescente'. Tenía razón. La ciencia empieza donde termina el Excel: en la mugre. Y limpiar datos es el trabajo menos glamoroso y más importante de todo tu doctorado. Nadie va a aplaudirte por eso. Pero sin eso, todo lo demás es humo.`,

    sq_04: `Un día, revisando los outputs de tu modelo, algo te molestó. No era un error numérico. Era algo peor: era un supuesto cultural que habías naturalizado. El modelo no inventó el sesgo; lo regurgitó como el loro estocástico que es. Descubriste de golpe la carencia absoluta de 'participatory knowing' en los LLMs: la máquina no sufre las consecuencias de equivocar el contexto. Y entendiste que la neutralidad algorítmica no existe. Lo más honesto que podés hacer es declarar desde dónde diseñás.`,

    sq_05: `Seis meses. Seis meses haciéndote el loco. Seis meses diciendo 'ya casi' cuando te preguntaban. Seis meses esquivando la pregunta en las cenas familiares. Seis meses fingiendo que entendías todo en los seminarios. Seis meses tomando café como si fuera un grupo sanguíneo. Seis meses buscando en Google Scholar a las 3 AM cosas que no le podés explicar a nadie. Y sin embargo. Sin embargo, algo cambió. No sabés exactamente cuándo. No fue un momento eureka. Fue más bien como cuando dejás de buscar las llaves y las encontrás. En algún momento entre la crisis del mes 6 y la duda productiva del mes 24, dejaste de estudiar un tema y empezaste a vivir una pregunta. Eso no te lo enseñaron en ningún seminario. Eso te lo enseñó el tiempo. Y el café. Y la soledad. Y la gente que se quedó aunque no entendiera de qué hablabas. Eso es un doctorado. No es lo que sabés al final. Es quién sos al final.`,

    sq_06: `Hay preguntas que no se resuelven con un p-value. Ni con un modelo bayesiano. Ni con todo el poder computacional del mundo. Hay preguntas que se resuelven mirando a alguien a los ojos y eligiendo. Y las dos opciones duelen. Eso también es ciencia.`,

    // ── Logros (Achievements) ────────────────────────────────────
    ach_coffee: `Tu viaje comienza con cafeína y esperanza. La esperanza se acaba primero.`,
    ach_library: `Encontraste la aguja en el pajar. Sin guantes.`,
    ach_philosopher: `Citás a Vervaeke en la cola del supermercado.`,
    ach_cyborg: `Mitad humano, mitad GPT. Cien por ciento doctorando.`,
    ach_cartographer: `La geografía es destino. También es presupuesto.`,
    ach_deadline: `Escribiste a las 3 AM y tenía sentido. Milagro.`,
    ach_ethical: `Las preguntas difíciles no tienen deadline.`,
    ach_chronicler: `Te atreviste a mirar hacia atrás. Y seguir caminando.`,
    ach_completionist: `Tu director dice 'concentrate en la tesis'. Vos: no.`,
    ach_cumlaude: `Lograste lo imposible. Ahora explicáselo a tu familia.`,

    // ── Pantalla final ────────────────────────────────────────────
    victory: `Doctor/a. Esa palabra que tardaste tanto en poder decir sin que te pareciera mentira. El título es tuyo. Los papers, las noches, el café, las crisis, el director en Estambul: todo valió. No porque te haya llevado a la respuesta perfecta, sino porque te enseñó a hacerle mejores preguntas a las preguntas. Bienvenido/a al otro lado del laberinto.`,
};
