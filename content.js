// Extra content: stories and dialogues, phrasebook, culture by country, Spain vs Latin America, minimal pairs.
window.PIQUE_STORIES = [
  {id: "st1a", lv: 1, title: "En el café", kind: "dialogue", lines: [
    ["Camarera", "Hola, buenos días. ¿Qué desea?"], ["Cliente", "Buenos días. Un café con leche, por favor."], ["Camarera", "¿Algo más?"],
    ["Cliente", "Sí, un pan con queso. ¿Cuánto es?"], ["Camarera", "Son cuatro dólares."], ["Cliente", "Aquí tiene. Gracias."], ["Camarera", "De nada. ¡Que tenga un buen día!"]],
    q: [["What does the customer order?", "A coffee with milk and bread with cheese", ["A tea and an apple", "Water and chicken"]], ["How much does it cost?", "Four dollars", ["Fourteen dollars", "Two dollars"]], ["What does the server say at the end?", "Have a good day", ["See you tomorrow", "Good night"]]]},
  {id: "st1b", lv: 1, title: "Mi familia", kind: "story", lines: [
    ["", "Me llamo Daniel. Tengo una familia pequeña. Mi madre se llama Rosa y es profesora. Mi padre se llama Luis y trabaja en un banco."],
    ["", "Tengo una hermana, Ana. Ella tiene diez años y es muy simpática. Tenemos un perro negro. Se llama Toro."]],
    q: [["What does Daniel's mother do?", "She's a teacher", ["She works in a bank", "She's a doctor"]], ["How old is Ana?", "Ten", ["Two", "Twelve"]], ["What color is the dog?", "Black", ["White", "Brown"]]]},
  {id: "st2a", lv: 2, title: "¿Qué hiciste el fin de semana?", kind: "dialogue", lines: [
    ["Marta", "¡Hola, Pablo! ¿Qué hiciste el fin de semana?"], ["Pablo", "Fui a la playa con mis primos. Hizo mucho sol."], ["Marta", "¡Qué bien! ¿Nadaste?"],
    ["Pablo", "Sí, y después comimos mariscos en un restaurante. ¿Y tú?"], ["Marta", "Yo me quedé en casa. Estuve enferma, pero vi tres películas."],
    ["Pablo", "¡Pobre! ¿Ya te sientes mejor?"], ["Marta", "Sí, mucho mejor, gracias."]],
    q: [["Where did Pablo go?", "To the beach with his cousins", ["To the mountains with friends", "To work"]], ["Why did Marta stay home?", "She was sick", ["It was raining", "She had to study"]], ["What did Marta do at home?", "She watched three movies", ["She cooked seafood", "She slept all day"]]]},
  {id: "st2b", lv: 2, title: "En el mercado", kind: "story", lines: [
    ["", "Ayer fui al mercado con mi abuela. Ella siempre compra frutas y verduras frescas allí. Primero compramos tomates, cebollas y un kilo de naranjas."],
    ["", "Después mi abuela quiso comprar pescado, pero era muy caro. Al final compramos pollo, que estaba más barato. Volvimos a casa en autobús porque las bolsas pesaban mucho."]],
    q: [["Why didn't they buy fish?", "It was too expensive", ["It wasn't fresh", "They forgot"]], ["What did they buy instead?", "Chicken", ["Beef", "Cheese"]], ["How did they get home?", "By bus", ["On foot", "By taxi"]]]},
  {id: "st3a", lv: 3, title: "El primer trabajo", kind: "story", lines: [
    ["", "Cuando tenía dieciséis años, conseguí mi primer trabajo en una heladería. Todos los días, después de clase, iba en bicicleta y trabajaba hasta las nueve."],
    ["", "Al principio no me gustaba, porque los clientes eran impacientes y siempre había mucho que limpiar. Pero un día entró una señora mayor que me contó que ella había trabajado en la misma heladería cincuenta años antes."],
    ["", "Desde ese día, veía mi trabajo de otra manera. Ahorré dinero todo el verano y, en septiembre, me compré mi primera guitarra."]],
    q: [["Where was the narrator's first job?", "An ice cream shop", ["A bike shop", "A music store"]], ["Why didn't they like it at first?", "Impatient customers and lots of cleaning", ["The pay was low", "It was far away"]], ["What did they buy in September?", "A guitar", ["A bicycle", "A phone"]]]},
  {id: "st3b", lv: 3, title: "En el médico", kind: "dialogue", lines: [
    ["Médica", "Buenas tardes. ¿Qué le pasa?"], ["Paciente", "Desde hace tres días me duele mucho la garganta y tengo fiebre."], ["Médica", "¿Ha tomado algún medicamento?"],
    ["Paciente", "Solo un poco de té con miel."], ["Médica", "A ver, abra la boca... Sí, está muy inflamada. Le voy a recetar unas pastillas. Tómelas dos veces al día durante una semana."],
    ["Paciente", "¿Puedo ir a trabajar?"], ["Médica", "Mejor quédese en casa dos o tres días y beba mucha agua."]],
    q: [["What are the symptoms?", "Sore throat and fever for three days", ["Headache for a week", "Stomach ache since yesterday"]], ["How often should the pills be taken?", "Twice a day for a week", ["Once a day for three days", "Every hour"]], ["What does the doctor advise?", "Stay home and drink lots of water", ["Go to work as usual", "Drink more tea with honey"]]]},
  {id: "st4a", lv: 4, title: "La carta", kind: "story", lines: [
    ["", "Querida Lucía: Ojalá pudieras ver el pueblo ahora. Desde que te fuiste, han abierto una biblioteca nueva y la plaza está llena de flores."],
    ["", "Tu abuelo insiste en que vuelvas para la fiesta de agosto; dice que no es lo mismo sin ti. Sé que tu trabajo en Madrid es importante, pero espero que encuentres unos días para descansar con nosotros."],
    ["", "Si vinieras, te prepararía tu tarta favorita. Avísame cuando sepas algo. Un abrazo muy fuerte, tu madre."]],
    q: [["What has changed in the town?", "A new library and flowers in the square", ["A new hospital", "Nothing at all"]], ["What does the grandfather want?", "For Lucía to come back for the August festival", ["For Lucía to call more", "To move to Madrid"]], ["What would the mother make?", "Lucía's favorite cake", ["Paella", "A big dinner for the town"]]]},
  {id: "st4b", lv: 4, title: "Teletrabajo, ¿sí o no?", kind: "dialogue", lines: [
    ["Andrés", "No entiendo por qué la empresa quiere que volvamos a la oficina cinco días a la semana."], ["Clara", "Dicen que es necesario que el equipo se vea en persona para colaborar mejor."],
    ["Andrés", "Puede ser, pero yo trabajo mucho mejor en casa. Además, tardo una hora en llegar."], ["Clara", "Te entiendo. Aun así, echo de menos tomar café con los compañeros."],
    ["Andrés", "Entonces, ¿por qué no proponemos un modelo híbrido? Tres días en casa y dos en la oficina."], ["Clara", "Me parece buena idea. Si se lo presentamos bien al jefe, quizás acepte."]],
    q: [["What does the company want?", "Everyone in the office five days a week", ["Everyone working from home", "A four-day week"]], ["Why does Andrés prefer home?", "He works better there and the commute is an hour", ["He doesn't like his coworkers", "His office is too cold"]], ["What do they propose?", "Three days at home, two at the office", ["Two days at home, three at the office", "Quitting together"]]]},
  {id: "st5a", lv: 5, title: "El bilingüismo", kind: "story", lines: [
    ["", "Durante décadas se creyó que criar a un niño en dos idiomas a la vez podía confundirlo y retrasar su desarrollo. Hoy, sin embargo, numerosos estudios apuntan en la dirección contraria: los niños bilingües no solo alcanzan los mismos hitos lingüísticos que los monolingües, sino que suelen mostrar una mayor flexibilidad cognitiva."],
    ["", "Cabe matizar que estos beneficios dependen en gran medida del contexto: no es lo mismo crecer en una comunidad donde ambas lenguas tienen prestigio que en una donde una de ellas se percibe como inferior."],
    ["", "En definitiva, el bilingüismo no es una ventaja automática, sino una oportunidad cuyo aprovechamiento depende de cómo la sociedad valore cada lengua."]],
    q: [["What was believed for decades?", "Two languages could confuse children", ["Bilingual kids learn faster", "Only adults can be bilingual"]], ["What do studies now suggest?", "Bilingual kids often show more cognitive flexibility", ["Bilingual kids fall behind", "There is no difference at all"]], ["What do the benefits depend on?", "How society values each language", ["How rich the family is", "Which languages they are"]]]},
  {id: "st5b", lv: 5, title: "Debate: ¿universidad gratuita?", kind: "dialogue", lines: [
    ["Moderadora", "Hoy debatimos si la universidad pública debería ser gratuita. Señora Ruiz, ¿cuál es su postura?"],
    ["Ruiz", "A mi juicio, la educación superior es un derecho, no un privilegio. Si queremos una sociedad más justa, no podemos permitir que el talento se pierda por falta de recursos."],
    ["Herrera", "Comparto el objetivo, pero discrepo en el método. Alguien tiene que pagar, y si lo hacen todos los contribuyentes, incluso quienes nunca irán a la universidad, eso también es una forma de injusticia."],
    ["Ruiz", "Por eso propongo financiarla con impuestos progresivos: quien más gana, más aporta."],
    ["Herrera", "Dicho esto, habría que garantizar también la calidad. De nada sirve una matrícula gratuita si las aulas están saturadas."]],
    q: [["What is Ruiz's position?", "Higher education is a right", ["University should be private", "Only top students should go"]], ["What is Herrera's objection?", "Everyone would pay, even people who never attend", ["Universities are too easy", "Students don't want free tuition"]], ["How does Ruiz propose to fund it?", "With progressive taxes", ["With student loans", "With donations"]]]}
];

window.PIQUE_PHRASES = [
  {id: "sobrevivir", t: "Survival basics", lines: [["No entiendo.", "I don't understand."], ["¿Puede hablar más despacio?", "Can you speak more slowly?"], ["¿Cómo se dice ... en español?", "How do you say ... in Spanish?"], ["¿Qué significa eso?", "What does that mean?"], ["Perdón.", "Sorry. / Excuse me."], ["Con permiso.", "Excuse me (to get past)."], ["¿Habla inglés?", "Do you speak English?"]]},
  {id: "restaurante", t: "Restaurant", lines: [["¿Tiene una mesa para dos?", "Do you have a table for two?"], ["La carta, por favor.", "The menu, please."], ["¿Qué me recomienda?", "What do you recommend?"], ["Soy alérgico a los frutos secos.", "I'm allergic to nuts."], ["Para mí, el pollo.", "The chicken for me."], ["¿Me trae más agua, por favor?", "Could you bring me more water, please?"], ["Estaba riquísimo.", "It was delicious."], ["La cuenta, por favor.", "The check, please."], ["¿Se puede pagar con tarjeta?", "Can I pay by card?"]]},
  {id: "viajes", t: "Airport and travel", lines: [["¿Dónde está la puerta de embarque?", "Where is the boarding gate?"], ["Mi vuelo está retrasado.", "My flight is delayed."], ["Perdí mi maleta.", "I lost my suitcase."], ["Un boleto de ida y vuelta, por favor.", "A round-trip ticket, please."], ["¿A qué hora sale el próximo tren?", "What time does the next train leave?"], ["¿Cuánto cuesta un taxi al centro?", "How much is a taxi downtown?"], ["¿Me puede llevar a esta dirección?", "Can you take me to this address?"]]},
  {id: "hotel", t: "Hotel", lines: [["Tengo una reserva a nombre de García.", "I have a reservation under García."], ["¿A qué hora es el desayuno?", "What time is breakfast?"], ["¿Cuál es la contraseña del wifi?", "What's the wifi password?"], ["El aire acondicionado no funciona.", "The air conditioning doesn't work."], ["¿Puedo dejar mis maletas aquí?", "Can I leave my bags here?"], ["Quisiera salir más tarde.", "I'd like a late checkout."]]},
  {id: "direcciones", t: "Directions", lines: [["¿Cómo llego a la estación?", "How do I get to the station?"], ["¿Está lejos de aquí?", "Is it far from here?"], ["Siga todo recto.", "Go straight ahead."], ["Gire a la izquierda en el semáforo.", "Turn left at the traffic light."], ["Está a dos cuadras.", "It's two blocks away. (In Spain: a dos manzanas.)"], ["Me perdí.", "I'm lost. (In Spain: me he perdido.)"]]},
  {id: "compras", t: "Shopping", lines: [["¿Cuánto cuesta esto?", "How much is this?"], ["¿Tiene esto en otra talla?", "Do you have this in another size?"], ["Solo estoy mirando, gracias.", "I'm just looking, thanks."], ["¿Me lo puedo probar?", "Can I try it on?"], ["¿Me hace un descuento?", "Can you give me a discount?"], ["Me lo llevo.", "I'll take it."]]},
  {id: "medico", t: "Doctor and pharmacy", lines: [["Me siento mal.", "I feel sick."], ["Me duele aquí.", "It hurts here."], ["Necesito un médico.", "I need a doctor."], ["¿Tiene algo para el dolor de cabeza?", "Do you have something for a headache?"], ["Tomo este medicamento.", "I take this medication."], ["¿Dónde está la farmacia más cercana?", "Where's the nearest pharmacy?"]]},
  {id: "emergencias", t: "Emergencies", lines: [["¡Ayuda!", "Help!"], ["Llame a una ambulancia.", "Call an ambulance."], ["Llame a la policía.", "Call the police."], ["Me robaron la cartera.", "My wallet was stolen."], ["Hubo un accidente.", "There was an accident."], ["Es una emergencia.", "It's an emergency."]]},
  {id: "charla", t: "Small talk", lines: [["¿De dónde eres?", "Where are you from?"], ["¿A qué te dedicas?", "What do you do for a living?"], ["¿Qué haces en tu tiempo libre?", "What do you do in your free time?"], ["Encantado de conocerte.", "Nice to meet you. (A woman says encantada.)"], ["¿Desde cuándo vives aquí?", "How long have you lived here?"], ["¡Qué casualidad!", "What a coincidence!"], ["Nos vemos pronto.", "See you soon."]]},
  {id: "romance", t: "Romance", lines: [["Te quiero.", "I love you."], ["Te amo.", "I love you (deeper, more serious)."], ["Te extraño.", "I miss you. (In Spain: te echo de menos.)"], ["¿Cenamos juntos esta noche?", "Shall we have dinner together tonight?"], ["Estás guapísima hoy.", "You look gorgeous today. (To a man: guapísimo.)"], ["Eres lo mejor que me ha pasado.", "You're the best thing that's happened to me."], ["Mi amor.", "My love."], ["Cariño.", "Honey, darling."]]},
  {id: "trabajo", t: "Work", lines: [["Tengo una reunión a las tres.", "I have a meeting at three."], ["¿Podemos hablarlo mañana?", "Can we talk about it tomorrow?"], ["Le envío el informe hoy.", "I'll send you the report today."], ["¿Me puede repetir eso, por favor?", "Could you repeat that, please?"], ["Estoy de acuerdo.", "I agree."], ["Necesito más tiempo.", "I need more time."]]},
  {id: "telefono", t: "On the phone", lines: [["¿Bueno?", "Hello? (Mexico)"], ["¿Diga?", "Hello? (Spain)"], ["¿Aló?", "Hello? (much of South America)"], ["¿De parte de quién?", "Who's calling?"], ["Se cortó la llamada.", "The call dropped."], ["Te llamo más tarde.", "I'll call you later."]]}
];

window.PIQUE_COUNTRIES = [
  {c: "México", cap: "Ciudad de México", sound: "Clear, steady vowels, and s is always pronounced. Many people answer the phone with ¿Bueno?", slang: [["¡Qué padre!", "how cool"], ["chamba", "job"], ["¿Mande?", "pardon? (polite)"], ["güey", "dude"]], food: "Tacos al pastor, mole, chilaquiles", tip: "Día de Muertos (Nov 1 and 2) honors loved ones with home altars called ofrendas."},
  {c: "España", cap: "Madrid", sound: "Uses vosotros, and in most regions z and ce/ci sound like th. Vale means OK.", slang: [["vale", "OK"], ["tío / tía", "dude, guy / girl"], ["guay", "cool"], ["currar", "to work"]], food: "Tortilla de patatas, paella, jamón", tip: "Meals run late: lunch around 2 or 3 pm and dinner around 9 or 10 pm."},
  {c: "Argentina", cap: "Buenos Aires", sound: "Uses vos instead of tú (vos tenés, vos sos), and ll and y sound like sh.", slang: [["che", "hey, buddy"], ["bárbaro", "great"], ["quilombo", "a mess"], ["boludo", "buddy, or idiot (careful)"]], food: "Asado, empanadas, dulce de leche", tip: "Mate is shared in a circle from one gourd. Say gracias only when you've had enough."},
  {c: "Colombia", cap: "Bogotá", sound: "Bogotá Spanish is famously clear. Some regions use usted even with close friends.", slang: [["parce / parcero", "buddy"], ["chévere", "cool"], ["¿Qué más?", "how's it going?"], ["bacano", "great"]], food: "Arepas, bandeja paisa, ajiaco", tip: "In shops people politely say ¿Me regala...? (literally will you gift me) to ask for something they're buying."},
  {c: "Puerto Rico", cap: "San Juan", sound: "Caribbean Spanish: s at the end of a syllable softens or drops, and r there can sound like l.", slang: [["boricua", "Puerto Rican"], ["¡Wepa!", "woohoo!"], ["janguear", "to hang out"], ["chavos", "money"]], food: "Mofongo, arroz con gandules, pasteles", tip: "Lots of Spanglish: words like janguear come from English."},
  {c: "Cuba", cap: "La Habana", sound: "Fast Caribbean rhythm, with many final s sounds dropped.", slang: [["asere", "buddy"], ["¿Qué bolá?", "what's up?"], ["guagua", "bus"], ["jama", "food"]], food: "Ropa vieja, moros y cristianos, tostones", tip: "Son cubano is one of the roots of salsa music."},
  {c: "Perú", cap: "Lima", sound: "Lima Spanish is calm and clear, with words borrowed from Quechua.", slang: [["pata", "friend"], ["chévere", "cool"], ["jato", "house"], ["¡Habla!", "hey! what's up?"]], food: "Ceviche, lomo saltado, ají de gallina", tip: "Quechua is an official language and is widely spoken in the Andes."},
  {c: "Chile", cap: "Santiago", sound: "Fast, with dropped s sounds and lots of local words. ¿Cachai? means got it?", slang: [["¿Cachai?", "you get it?"], ["al tiro", "right away"], ["bacán", "cool"], ["pololo / polola", "boyfriend / girlfriend"]], food: "Empanadas de pino, completo, pastel de choclo", tip: "Once is an early-evening meal of tea, bread and snacks."}
];

window.PIQUE_REGIONS = [
  ["you all", "vosotros", "ustedes"], ["you (informal)", "tú", "tú, or vos in Argentina, Uruguay and much of Central America"],
  ["car", "coche", "carro, or auto in the Southern Cone"], ["computer", "ordenador", "computadora"], ["cell phone", "móvil", "celular"],
  ["juice", "zumo", "jugo"], ["potato", "patata", "papa"], ["beans", "judías", "frijoles, or porotos in the Southern Cone"],
  ["apartment", "piso", "departamento, apartamento"], ["to drive", "conducir", "manejar"], ["glasses", "gafas", "lentes, anteojos"],
  ["jacket", "chaqueta", "chamarra (Mexico), campera (Argentina)"], ["bus", "autobús", "camión (Mexico), colectivo (Argentina), guagua (Caribbean)"],
  ["swimsuit", "bañador", "traje de baño"], ["OK", "vale", "ok, dale (Southern Cone), órale (Mexico)"], ["cool", "guay", "padre (Mexico), chévere (Caribbean, Colombia), bacán (Chile, Peru)"],
  ["money (slang)", "pasta", "lana (Mexico), plata (much of South America)"], ["to take, grab", "coger (normal)", "tomar, agarrar (coger is vulgar in much of Latin America)"],
  ["the z and ce/ci sound", "th, as in think (most of Spain)", "s"], ["something that happened today", "he comido (I have eaten)", "comí (I ate)"]
];

window.PIQUE_PAIRS = [
  [["pero", "but"], ["perro", "dog"]], [["caro", "expensive"], ["carro", "car"]], [["para", "for"], ["parra", "grapevine"]], [["cero", "zero"], ["cerro", "hill"]],
  [["pelo", "hair"], ["pero", "but"]], [["ahora", "now"], ["ahorra", "saves"]], [["papa", "potato"], ["papá", "dad"]], [["esta", "this"], ["está", "is"]],
  [["hablo", "I speak"], ["habló", "he spoke"]], [["camino", "I walk"], ["caminó", "she walked"]], [["practico", "I practice"], ["practicó", "he practiced"]],
  [["termino", "I finish"], ["terminó", "she finished"]], [["sabana", "savanna"], ["sábana", "bedsheet"]], [["publico", "I publish"], ["público", "public"]]
];
