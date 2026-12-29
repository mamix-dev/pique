// Extra stories, phrasebook situations and idioms. Loaded the first time you open Stories, Phrasebook or Idioms.
// New entries have new ids, so saved story scores keep working.
(function () {
const S = window.PIQUE_STORIES = window.PIQUE_STORIES || [];
const add = (arr, items) => items.forEach(x => { if (!arr.some(y => y.id === x.id)) arr.push(x); });
add(S, [
{id: "st1c", lv: 1, title: "Mi nuevo piso", kind: "story", lines: [
 ["", "Me llamo Carla y tengo veinticinco años. Vivo en un piso nuevo en el centro de la ciudad."],
 ["", "El piso es pequeño pero muy bonito. Tiene una cocina, un baño, un salón y un dormitorio con una ventana grande."],
 ["", "Mi novio vive cerca, en la misma calle. Los domingos comemos juntos en mi casa o en la suya."]],
 q: [["How old is Carla?", "Twenty-five", ["Fifteen", "Thirty-five"]], ["What is her apartment like?", "Small but very pretty", ["Big and old", "Dark and noisy"]], ["Where does her boyfriend live?", "On the same street", ["In another city", "With her"]]]},
{id: "st1d", lv: 1, title: "En la cafetería", kind: "dialogue", lines: [
 ["Camarero", "Hola, buenos días. ¿Qué desea?"],
 ["Ana", "Buenos días. Un café con leche y un cruasán, por favor."],
 ["Camarero", "¿Algo más?"],
 ["Ana", "Sí, un zumo de naranja también. ¿Cuánto es?"],
 ["Camarero", "Son cinco euros con cincuenta."],
 ["Ana", "Aquí tiene. Gracias."]],
 q: [["What does Ana order to eat?", "A croissant", ["A sandwich", "A salad"]], ["What else does she order?", "Orange juice", ["Water", "Tea"]], ["How much is it?", "5.50 euros", ["15 euros", "5 euros"]]]},
{id: "st1e", lv: 1, title: "Mi familia", kind: "story", lines: [
 ["", "Mi familia es grande. Tengo dos hermanos y una hermana. Mi hermano mayor se llama Diego y es médico."],
 ["", "Mi hermana pequeña tiene diez años y le encantan los perros. Tenemos un perro que se llama Toby."],
 ["", "Mis abuelos viven con nosotros. Mi abuela cocina muy bien y mi abuelo cuenta historias divertidas."]],
 q: [["What does Diego do?", "He's a doctor", ["He's a teacher", "He's a student"]], ["What does the younger sister love?", "Dogs", ["Cats", "Books"]], ["What is the grandmother good at?", "Cooking", ["Singing", "Driving"]]]},
{id: "st2c", lv: 2, title: "Un fin de semana en Valencia", kind: "story", lines: [
 ["", "El fin de semana pasado fui a Valencia con mi novia. Llegamos el viernes por la noche en tren."],
 ["", "El sábado visitamos la Ciudad de las Artes y las Ciencias y por la tarde fuimos a la playa. Para cenar comimos paella, ¡la de verdad!"],
 ["", "El domingo alquilamos bicicletas y paseamos por el antiguo cauce del río, que ahora es un parque enorme. Volvimos cansados pero muy contentos."]],
 q: [["How did they get to Valencia?", "By train", ["By plane", "By car"]], ["What did they eat for dinner on Saturday?", "Paella", ["Tacos", "Pizza"]], ["What is the old riverbed now?", "A huge park", ["A highway", "A lake"]]]},
{id: "st2d", lv: 2, title: "En el médico", kind: "dialogue", lines: [
 ["Médica", "Buenas tardes. ¿Qué le pasa?"],
 ["Luis", "Desde ayer me duele mucho la garganta y tengo un poco de fiebre."],
 ["Médica", "Vamos a ver. Abra la boca, por favor. Sí, tiene la garganta muy roja."],
 ["Luis", "¿Es grave?"],
 ["Médica", "No, es una infección leve. Tome este medicamento cada ocho horas, beba mucha agua y descanse dos o tres días."]],
 q: [["What is wrong with Luis?", "Sore throat and a slight fever", ["A broken arm", "A headache only"]], ["Is it serious?", "No, it's a mild infection", ["Yes, he needs surgery", "The doctor doesn't know"]], ["How often should he take the medicine?", "Every eight hours", ["Once a week", "Every hour"]]]},
{id: "st2e", lv: 2, title: "La primera cita", kind: "story", lines: [
 ["", "Martín estaba muy nervioso. Era su primera cita con Lucía y no sabía qué ponerse. Al final eligió una camisa azul."],
 ["", "Quedaron en un restaurante pequeño. Hablaron de sus viajes, de música y de sus familias. Lucía se rió mucho con sus historias."],
 ["", "Al salir, empezó a llover. Martín no tenía paraguas, así que corrieron juntos hasta el metro. Fue el principio de algo bonito."]],
 q: [["How did Martín feel?", "Very nervous", ["Bored", "Angry"]], ["What did they talk about?", "Travel, music and families", ["Work only", "Politics"]], ["What happened when they left?", "It started raining and they ran to the metro", ["They took a taxi", "They went dancing"]]]},
{id: "st3c", lv: 3, title: "El viaje que salió mal", kind: "story", lines: [
 ["", "Hace dos años, Sergio y yo decidimos ir a la montaña. Hacía un día precioso cuando salimos, pero no miramos el pronóstico del tiempo."],
 ["", "Mientras subíamos, el cielo se puso gris y empezó a nevar. Perdimos el sendero y durante una hora no sabíamos dónde estábamos."],
 ["", "Por suerte, encontramos un refugio. Allí había otros excursionistas que nos dieron chocolate caliente. Desde ese día, siempre miro el pronóstico antes de salir."]],
 q: [["What mistake did they make?", "They didn't check the forecast", ["They forgot water", "They left too late"]], ["What happened while they were climbing?", "It started snowing and they lost the trail", ["They saw a bear", "Sergio got hurt"]], ["What has the narrator done since then?", "Always checks the forecast", ["Never goes to the mountains", "Hikes alone"]]]},
{id: "st3d", lv: 3, title: "Buscando piso", kind: "dialogue", lines: [
 ["Inquilina", "Hola, llamo por el anuncio del piso en la calle Mayor. ¿Sigue disponible?"],
 ["Propietario", "Sí, todavía está libre. Tiene dos habitaciones y está amueblado."],
 ["Inquilina", "¿Cuánto es el alquiler? ¿Están incluidos los gastos?"],
 ["Propietario", "Son ochocientos euros al mes, sin gastos. Además, pido un mes de fianza."],
 ["Inquilina", "Vale. ¿Podría verlo mañana por la tarde?"],
 ["Propietario", "Claro, ¿le va bien a las seis?"]],
 q: [["Is the apartment furnished?", "Yes", ["No", "Only the kitchen"]], ["Are bills included in the rent?", "No", ["Yes", "Only water"]], ["When will she see it?", "Tomorrow at six", ["Today at noon", "Next week"]]]},
{id: "st3e", lv: 3, title: "La abuela y el móvil", kind: "story", lines: [
 ["", "Mi abuela siempre decía que no necesitaba un móvil. «En mis tiempos escribíamos cartas», repetía."],
 ["", "Pero el año pasado mi prima se fue a vivir a Canadá, y la abuela quería verla. Así que le regalamos un móvil y le enseñamos a hacer videollamadas."],
 ["", "Ahora llama a mi prima todos los días, manda fotos de sus plantas y hasta usa emojis. El otro día me escribió: «¿Por qué no me has llamado hoy?»."]],
 q: [["What did the grandmother used to say?", "She didn't need a phone", ["She loved technology", "She wanted a computer"]], ["Why did she change her mind?", "She wanted to see her granddaughter in Canada", ["Her friends had phones", "She won one"]], ["What does she do now?", "Calls every day, sends photos and uses emojis", ["Still writes letters only", "Never uses the phone"]]]},
{id: "st4c", lv: 4, title: "La entrevista", kind: "story", lines: [
 ["", "Cuando Irene entró en la sala, tres personas la esperaban detrás de una mesa. Le pidieron que se presentara y que explicara por qué quería el puesto."],
 ["", "Aunque estaba nerviosa, había preparado bien sus respuestas. Les habló de su experiencia en otros países y de un proyecto que había dirigido el año anterior."],
 ["", "Al final, la directora le dijo: «Si fuera por mí, empezaría mañana, pero tenemos que entrevistar a otros candidatos». Dos días después, la llamaron para ofrecerle el trabajo."]],
 q: [["What did they ask Irene to do first?", "Introduce herself and explain why she wanted the job", ["Take a written test", "Show her passport"]], ["What did she talk about?", "Her experience abroad and a project she led", ["Her hobbies", "Her salary demands"]], ["What happened two days later?", "They offered her the job", ["They rejected her", "She withdrew"]]]},
{id: "st4d", lv: 4, title: "Una queja educada", kind: "dialogue", lines: [
 ["Cliente", "Buenas tardes. Le llamo porque el sofá que pedimos llegó con una pata rota."],
 ["Atención al cliente", "Lo siento mucho. ¿Podría enviarnos una foto del daño?"],
 ["Cliente", "Ya la envié ayer por correo, pero nadie me ha contestado. Quisiera que me lo cambiaran lo antes posible."],
 ["Atención al cliente", "Tiene razón, disculpe la espera. Le enviaremos un sofá nuevo esta semana y recogeremos el otro sin coste."],
 ["Cliente", "Se lo agradezco. Espero que esta vez llegue en buen estado."]],
 q: [["What was wrong with the sofa?", "It arrived with a broken leg", ["It was the wrong color", "It never arrived"]], ["What had the customer already done?", "Emailed a photo yesterday", ["Returned it", "Fixed it"]], ["What will the company do?", "Send a new sofa this week and collect the old one for free", ["Give a 10% discount", "Nothing"]]]},
{id: "st4e", lv: 4, title: "Volver al pueblo", kind: "story", lines: [
 ["", "Después de quince años en la ciudad, Alberto decidió volver al pueblo donde había crecido. Muchos de sus amigos pensaban que estaba loco."],
 ["", "Sin embargo, gracias al teletrabajo, podía seguir con su empleo desde casa. Arregló la vieja casa de sus abuelos y plantó un huerto."],
 ["", "Echa de menos los cines y los restaurantes, pero dice que nunca había dormido tan bien. «Ojalá lo hubiera hecho antes», confiesa."]],
 q: [["How long had Alberto lived in the city?", "Fifteen years", ["Five years", "His whole life"]], ["What made the move possible?", "Remote work", ["Winning the lottery", "Retirement"]], ["What does he regret?", "Not doing it sooner", ["Leaving the city", "Selling the house"]]]},
{id: "st5c", lv: 5, title: "El último tren", kind: "story", lines: [
 ["", "De haber sabido que aquel sería el último tren de la noche, no se habría entretenido despidiéndose en el andén. Pero así fue: las puertas se cerraron delante de sus narices."],
 ["", "Sin cobertura y con el móvil casi sin batería, Clara se resignó a esperar en la estación desierta. Fue entonces cuando un anciano, cuya presencia no había notado, le ofreció un termo de café."],
 ["", "Hablaron hasta el amanecer de libros, de pérdidas y de segundas oportunidades. Cuando por fin llegó el primer tren, Clara tuvo la extraña sensación de que no había perdido nada, sino todo lo contrario."]],
 q: [["Why did Clara miss the train?", "She lingered saying goodbye on the platform", ["She overslept", "The train was cancelled"]], ["Who did she meet?", "An old man with a thermos of coffee", ["A ticket inspector", "An old friend"]], ["How did she feel in the end?", "That she had gained rather than lost something", ["Furious", "Exhausted and sorry"]]]},
{id: "st5d", lv: 5, title: "Debate en la radio", kind: "dialogue", lines: [
 ["Moderadora", "Hoy debatimos si las ciudades deberían prohibir los coches en el centro. ¿Cuál es su postura?"],
 ["Urbanista", "A mi juicio, es imprescindible. No cabe duda de que reduciría la contaminación y el ruido."],
 ["Comerciante", "Discrepo. Si se prohíben los coches, muchos clientes dejarán de venir y los pequeños comercios saldrán perjudicados."],
 ["Urbanista", "Entiendo su preocupación; sin embargo, en ciudades que lo han hecho, el comercio a pie de calle ha aumentado."],
 ["Comerciante", "Puede ser, pero habría que garantizar un transporte público eficaz antes de tomar una medida así."]],
 q: [["What is the debate about?", "Banning cars from city centers", ["Building a new airport", "Raising taxes"]], ["What is the shop owner's concern?", "Customers would stop coming and small shops would suffer", ["Noise from bikes", "Too many tourists"]], ["What condition does the shop owner set?", "Effective public transport first", ["Free parking", "Lower rents"]]]},
{id: "st5e", lv: 5, title: "Carta a mi yo de hace diez años", kind: "story", lines: [
 ["", "Querido yo: sé que ahora mismo crees que tienes todo resuelto, pero permíteme llevarte la contraria. Por mucho que planees, la vida tiene la costumbre de cambiar de rumbo sin pedir permiso."],
 ["", "No te arrepentirás de los riesgos que tomes, sino de las conversaciones que evites. Llama más a mamá, aprende ese idioma del que tanto hablas y no dejes que el miedo al ridículo decida por ti."],
 ["", "Ah, y cuando conozcas a alguien que se ría de tus chistes malos, no lo dejes escapar. Créeme: vale la pena."]],
 q: [["What will you regret, according to the letter?", "The conversations you avoid", ["The risks you take", "Your choice of job"]], ["What advice is given about a language?", "Learn the one you keep talking about", ["Forget it", "Learn three at once"]], ["What should you do with someone who laughs at your bad jokes?", "Not let them get away", ["Tell better jokes", "Avoid them"]]]}
]);

const P = window.PIQUE_PHRASES = window.PIQUE_PHRASES || [];
add(P, [
{id: "banco", t: "Bank and money", lines: [["Quisiera abrir una cuenta.", "I'd like to open an account."], ["¿Dónde hay un cajero automático?", "Where is there an ATM?"], ["Quiero cambiar dólares a euros.", "I want to change dollars into euros."], ["¿Cuál es la comisión?", "What's the fee?"], ["Mi tarjeta no funciona.", "My card isn't working."], ["Necesito hacer una transferencia.", "I need to make a transfer."], ["¿Me puede dar billetes más pequeños?", "Can you give me smaller bills?"]]},
{id: "piso", t: "Renting a place", lines: [["¿Está disponible el piso todavía?", "Is the apartment still available?"], ["¿Cuánto es el alquiler al mes?", "How much is the rent per month?"], ["¿Los gastos están incluidos?", "Are bills included?"], ["¿Cuánto es la fianza?", "How much is the deposit?"], ["¿Se admiten mascotas?", "Are pets allowed?"], ["¿Cuándo podría verlo?", "When could I see it?"], ["El grifo de la cocina gotea.", "The kitchen tap is dripping."]]},
{id: "correos", t: "Post office and packages", lines: [["Quiero enviar este paquete a Estados Unidos.", "I want to send this package to the US."], ["¿Cuánto tarda en llegar?", "How long does it take to arrive?"], ["¿Tiene sellos?", "Do you have stamps?"], ["Vengo a recoger un paquete.", "I'm here to pick up a package."], ["Aquí tiene el número de seguimiento.", "Here's the tracking number."], ["Es frágil, tenga cuidado.", "It's fragile, be careful."]]},
{id: "quejas", t: "Complaints and problems", lines: [["Disculpe, creo que hay un error en la cuenta.", "Excuse me, I think there's a mistake on the bill."], ["Esto no es lo que pedí.", "This isn't what I ordered."], ["La habitación está sucia.", "The room is dirty."], ["Quisiera hablar con el encargado.", "I'd like to speak to the manager."], ["¿Me pueden devolver el dinero?", "Can you give me a refund?"], ["El aire acondicionado no funciona.", "The air conditioning doesn't work."], ["No es culpa suya, pero necesito una solución.", "It's not your fault, but I need a solution."]]},
{id: "cumplidos", t: "Compliments and kind words", lines: [["¡Qué guapa estás hoy!", "You look so beautiful today!"], ["Cocinas de maravilla.", "You cook wonderfully."], ["Me encanta tu forma de ser.", "I love the way you are."], ["Eres muy buena persona.", "You're a very good person."], ["Gracias por estar siempre ahí.", "Thanks for always being there."], ["¡Qué bien hablas español!", "You speak Spanish so well!"], ["Estoy muy orgulloso de ti.", "I'm very proud of you."]]},
{id: "mensajes", t: "Texting and chat slang", lines: [["q tal?", "how's it going? (que tal)"], ["xq", "why / because (por qué / porque)"], ["tqm", "love you lots (te quiero mucho)"], ["jajaja", "hahaha"], ["bss", "kisses (besos)"], ["ntp", "don't worry (no te preocupes)"], ["dnd stas?", "where are you? (dónde estás)"], ["xfa", "please (por favor)"]]},
{id: "gimnasio", t: "At the gym", lines: [["¿Cuánto cuesta la cuota mensual?", "How much is the monthly fee?"], ["¿Está libre esta máquina?", "Is this machine free?"], ["¿Cuántas series me quedan?", "How many sets do I have left?"], ["¿Me ayudas con esta pesa?", "Can you spot me with this weight?"], ["Hoy toca pierna.", "Today is leg day."], ["¿A qué hora es la clase de spinning?", "What time is the spinning class?"]]},
{id: "coche", t: "Renting a car and driving", lines: [["Quisiera alquilar un coche para tres días.", "I'd like to rent a car for three days."], ["¿El seguro está incluido?", "Is insurance included?"], ["¿Es manual o automático?", "Is it manual or automatic?"], ["¿Dónde hay una gasolinera?", "Where is there a gas station?"], ["Lleno, por favor.", "Fill it up, please."], ["¿Dónde puedo aparcar?", "Where can I park?"], ["Tengo una rueda pinchada.", "I have a flat tire."]]},
{id: "colegio", t: "School and parents", lines: [["¿A qué hora salen los niños?", "What time do the kids get out?"], ["Mi hijo está enfermo y no irá hoy.", "My son is sick and won't come today."], ["¿Cómo va en clase?", "How is he doing in class?"], ["¿Hay deberes para mañana?", "Is there homework for tomorrow?"], ["¿Cuándo es la reunión de padres?", "When is the parents' meeting?"], ["Gracias por su paciencia.", "Thank you for your patience."]]},
{id: "disculpas", t: "Apologies and making up", lines: [["Lo siento mucho.", "I'm really sorry."], ["Perdóname, no era mi intención.", "Forgive me, I didn't mean to."], ["Tienes razón, me equivoqué.", "You're right, I was wrong."], ["No volverá a pasar.", "It won't happen again."], ["¿Podemos hablar?", "Can we talk?"], ["No pasa nada.", "It's okay / no worries."], ["Te debo una.", "I owe you one."]]}
]);

const I = window.PIQUE_IDIOMS = window.PIQUE_IDIOMS || [];
const idi = [
["Estar en las nubes", null], // already present; skipped by the duplicate check
["Ser un pez gordo", "to be a big shot", "to be a fat fish", "Su padre es un pez gordo de la empresa."],
["Estar como una cabra", "to be crazy", "to be like a goat", "Mi tío está como una cabra, siempre hace locuras."],
["Pedir peras al olmo", "to ask for the impossible", "to ask the elm tree for pears", "Esperar que llegue puntual es pedir peras al olmo."],
["Tirar la casa por la ventana", "to spare no expense", "to throw the house out the window", "Para la boda tiraron la casa por la ventana."],
["Matar dos pájaros de un tiro", "to kill two birds with one stone", "to kill two birds with one shot", "Fui al centro y maté dos pájaros de un tiro."],
["Ser pan de cada día", "to be an everyday thing", "to be everyday bread", "Los atascos aquí son pan de cada día."],
["Tener la sartén por el mango", "to be in control", "to hold the frying pan by the handle", "En esta negociación, ellos tienen la sartén por el mango."],
["Ponerse las botas", "to stuff yourself", "to put your boots on", "En la cena de Navidad me puse las botas."],
["Estar hasta las narices", "to be fed up", "to be up to the nose", "Estoy hasta las narices de este ruido."],
["No dar pie con bola", "to get everything wrong", "to not hit the ball with your foot", "Hoy no doy pie con bola, estoy muy cansado."],
["Coser y cantar", "to be very easy", "to sew and sing", "Arreglar la bici fue coser y cantar."],
["Echar una mano", "to lend a hand", "to throw a hand", "¿Me echas una mano con la mudanza?"],
["Hacer la vista gorda", "to turn a blind eye", "to make the fat sight", "El profesor hizo la vista gorda."],
["Írsele la olla a alguien", "to lose it / go crazy", "the pot goes away on someone", "Se le fue la olla y gritó a todos."],
["Tener ojo", "to have a good eye / be careful", "to have eye", "Tiene muy buen ojo para la moda."],
["Ser la oveja negra", "to be the black sheep", "to be the black sheep", "Soy la oveja negra de la familia."],
["Estar en el séptimo cielo", "to be on cloud nine", "to be in seventh heaven", "Desde que la conoció, está en el séptimo cielo."],
["Buscarle tres pies al gato", "to overcomplicate things", "to look for three feet on the cat", "No le busques tres pies al gato, es sencillo."],
["Dar gato por liebre", "to rip someone off", "to give cat instead of hare", "Cuidado, en ese mercado te dan gato por liebre."],
["Quedarse de piedra", "to be stunned", "to be left as stone", "Cuando me lo dijo, me quedé de piedra."],
["Ser un cero a la izquierda", "to be a nobody / count for nothing", "to be a zero on the left", "En esa reunión me sentí un cero a la izquierda."],
["Estar al pie del cañón", "to be ready and on duty", "to be at the foot of the cannon", "Lleva treinta años al pie del cañón."],
["No hay mal que por bien no venga", "every cloud has a silver lining", "there's no bad that doesn't come for good", "Perdí el tren, pero conocí a mi novia: no hay mal que por bien no venga."],
["Cría fama y échate a dormir", "once you get a reputation, it sticks", "raise fame and lie down to sleep", "Llegó tarde una vez y ya sabes: cría fama y échate a dormir."],
["En boca cerrada no entran moscas", "silence is golden", "flies don't enter a closed mouth", "No digas nada: en boca cerrada no entran moscas."],
["Ojos que no ven, corazón que no siente", "what you don't know can't hurt you", "eyes that don't see, heart that doesn't feel", "Mejor no mires el precio: ojos que no ven, corazón que no siente."],
["Dime con quién andas y te diré quién eres", "you are the company you keep", "tell me who you walk with and I'll tell you who you are", "Ten cuidado con esos amigos: dime con quién andas y te diré quién eres."],
["A buen entendedor, pocas palabras bastan", "a word to the wise is enough", "for a good understander, few words suffice", "No te digo más: a buen entendedor, pocas palabras bastan."],
["Camarón que se duerme, se lo lleva la corriente", "you snooze, you lose", "the shrimp that falls asleep is carried away by the current", "Compra las entradas ya: camarón que se duerme, se lo lleva la corriente."],
["Más vale pájaro en mano que ciento volando", "a bird in the hand is worth two in the bush", "a bird in hand is worth more than a hundred flying", "Acepta la oferta: más vale pájaro en mano que ciento volando."],
["Al que madruga, Dios lo ayuda", "the early bird catches the worm", "God helps whoever gets up early", "Salgo a las seis: al que madruga, Dios lo ayuda."]
];
idi.forEach(r => { if (r[1] && !I.some(x => x[0] === r[0])) I.push(r); });
window.PIQUE_MORE_LOADED = true;
})();
