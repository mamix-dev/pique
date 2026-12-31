// Extra B2 and C1 practice, added Dec 2026.
// Everything here is APPENDED to the end of existing lists, so the ids of
// items you have already learned (unit.v0, unit.s0, ...) never change.
(function () {
  const C = window.COURSE; if (!C) return;
  const U = id => { for (const L of C) for (const u of L.units) if (u.id === id) return u; return null; };
  const add = (id, v, s) => { const u = U(id); if (!u) return; u.v.push(...v); u.s.push(...s); };

  add("d1", [["insisto en que", "I insist that"], ["me molesta que", "it bothers me that"]], [
    ["Me molesta que no me ___ caso.", "hagas", ["haces", "hacer"], "It bothers me that you don't pay attention to me."],
    ["Ojalá que ___ buen tiempo el sábado.", "haga", ["hace", "hará"], "I hope the weather is good on Saturday."],
    ["Insisto en que te ___ el abrigo.", "pongas", ["pones", "poner"], "I insist that you put your coat on."]]);
  add("d2", [["no estoy seguro de que", "I'm not sure that"], ["puede que", "it may be that"]], [
    ["Puede que ___ tarde esta noche.", "llegue", ["llego", "llegaré"], "I may arrive late tonight."],
    ["No estoy seguro de que ella ___ venir.", "pueda", ["puede", "podrá"], "I'm not sure she can come."],
    ["Pienso que el examen ___ fácil.", "será", ["sea", "fuera"], "I think the exam will be easy."]]);
  add("d3", [["en caso de que", "in case"], ["siempre que", "as long as / whenever"]], [
    ["Lleva paraguas en caso de que ___.", "llueva", ["llueve", "lloverá"], "Take an umbrella in case it rains."],
    ["Te ayudo siempre que me lo ___.", "pidas", ["pides", "pedirás"], "I'll help you as long as you ask me."],
    ["Aunque ___ cansado, fui al gimnasio.", "estaba", ["esté", "estuviera"], "Although I was tired, I went to the gym."]]);
  add("d4", [["ojalá pudiera", "I wish I could"], ["me gustaría que", "I would like it if"]], [
    ["Me gustaría que me ___ más a menudo.", "llamaras", ["llamas", "llames"], "I'd like you to call me more often."],
    ["Ojalá ___ hablar diez idiomas.", "pudiera", ["puedo", "podría"], "I wish I could speak ten languages."],
    ["El profesor nos pidió que ___ el capítulo.", "leyéramos", ["leemos", "leamos"], "The teacher asked us to read the chapter."]]);
  add("d5", [["si tuviera tiempo", "if I had time"], ["en tu lugar", "in your place"]], [
    ["Si ___ tiempo, aprendería a tocar la guitarra.", "tuviera", ["tengo", "tendría"], "If I had time, I would learn to play the guitar."],
    ["En tu lugar, yo ___ la oferta.", "aceptaría", ["acepto", "aceptara"], "In your place, I would accept the offer."],
    ["Si me ___ antes, habríamos ido juntos.", "hubieras avisado", ["avisaras", "has avisado"], "If you had told me sooner, we would have gone together."]]);
  add("d6", [["ya habrán cenado", "they'll have had dinner already"], ["todavía no había", "had not yet"]], [
    ["A estas horas ya ___ cenado.", "habrán", ["habían", "han"], "By now they'll have had dinner."],
    ["Todavía no ___ terminado cuando sonó el teléfono.", "había", ["habré", "he"], "I hadn't finished yet when the phone rang."],
    ["En junio ya ___ el curso.", "habremos terminado", ["habíamos terminado", "terminamos"], "In June we'll have finished the course."]]);
  add("d7", [["se cree que", "it is believed that"], ["fueron detenidos", "they were arrested"]], [
    ["Se ___ que el castillo tiene mil años.", "cree", ["creen", "crea"], "It is believed the castle is a thousand years old."],
    ["Los ladrones fueron ___ por la policía.", "detenidos", ["detenido", "detienen"], "The thieves were arrested by the police."],
    ["Se me ___ las gafas en el tren.", "quedaron", ["quedó", "quedé"], "I left my glasses on the train."]]);
  add("d8", [["no obstante", "nevertheless"], ["así que", "so"]], [
    ["Era tarde, así ___ nos fuimos.", "que", ["como", "pues"], "It was late, so we left."],
    ["El plan es arriesgado; no ___, vale la pena.", "obstante", ["embargo", "tanto"], "The plan is risky; nevertheless, it's worth it."],
    ["Por un ___ quiero ir, pero por otro estoy cansado.", "lado", ["parte", "modo"], "On one hand I want to go, but on the other I'm tired."]]);
  add("e1", [["habría preferido", "I would have preferred"], ["si no hubiera sido por", "if it hadn't been for"]], [
    ["Si no hubiera sido por ti, me ___ perdido.", "habría", ["había", "hubiera"], "If it hadn't been for you, I would have got lost."],
    ["Habría preferido que me lo ___ antes.", "hubieras dicho", ["dijeras", "has dicho"], "I would have preferred that you told me before."],
    ["Si hubiéramos salido antes, no ___ el tren.", "habríamos perdido", ["perderíamos", "hubimos perdido"], "If we had left earlier, we wouldn't have missed the train."]]);
  add("e2", [["a quien", "whom / to whom"], ["la razón por la que", "the reason why"]], [
    ["Esa es la razón por la ___ me fui.", "que", ["cual", "quien"], "That's the reason why I left."],
    ["El hombre a ___ saludé es mi jefe.", "quien", ["que", "cuyo"], "The man I greeted is my boss."],
    ["El autor, ___ novelas leí, vive en Madrid.", "cuyas", ["cuyos", "cuya"], "The author, whose novels I read, lives in Madrid."]]);
  add("e3", [["estar como pez en el agua", "to be in your element"], ["llover a cántaros", "to rain cats and dogs"]], [
    ["En la fiesta estaba como pez en el ___.", "agua", ["mar", "río"], "At the party she was in her element."],
    ["No salgas, está lloviendo a ___.", "cántaros", ["cubos", "baldes"], "Don't go out, it's pouring."],
    ["No te rindas, no tires la ___.", "toalla", ["sábana", "camisa"], "Don't give up, don't throw in the towel."]]);
  add("e4", [["la muestra", "the sample"], ["los hallazgos", "the findings"]], [
    ["La ___ incluye a mil participantes.", "muestra", ["muestro", "prueba"], "The sample includes a thousand participants."],
    ["Los ___ sugieren una relación clara.", "hallazgos", ["hallados", "encuentros"], "The findings suggest a clear relationship."],
    ["Este trabajo ___ en las causas del problema.", "ahonda", ["ahoga", "anda"], "This paper goes deeper into the causes of the problem."]]);
  add("e5", [["como quieras", "as you like"], ["dondequiera que", "wherever"]], [
    ["Dondequiera que ___, te encontraré.", "vayas", ["vas", "irás"], "Wherever you go, I will find you."],
    ["Hazlo como ___.", "quieras", ["quieres", "querrás"], "Do it however you like."],
    ["No conozco a nadie que ___ tan bien como tú.", "cocine", ["cocina", "cocinará"], "I don't know anyone who cooks as well as you."]]);
  add("e6", [["le ruego que", "I kindly ask you to"], ["sin otro particular", "with nothing further"]], [
    ["Le ___ que confirme su asistencia.", "ruego", ["rogo", "ruega"], "I kindly ask you to confirm your attendance."],
    ["Sin otro ___, le saludo atentamente.", "particular", ["particularmente", "asunto"], "With nothing further, yours sincerely."],
    ["En ___ con su solicitud, le informamos que ha sido aprobada.", "relación", ["relativo", "respecto"], "With regard to your request, we inform you it has been approved."]]);
  add("e7", [["la ropa", "the clothes (not rope)"], ["el pariente", "the relative (not parent)"]], [
    ["Tengo muchos ___ en México: tíos y primos.", "parientes", ["padres", "parentes"], "I have lots of relatives in Mexico: uncles and cousins."],
    ["Estoy ___, tengo la nariz tapada.", "constipado", ["estreñido", "embarazado"], "I have a cold, my nose is blocked."],
    ["Mi hermana es muy ___: llora con cualquier película.", "sensible", ["sensata", "razonable"], "My sister is very sensitive: she cries at any film."]]);
  add("e8", [["en mi opinión", "in my opinion"], ["no comparto", "I don't share"]], [
    ["No ___ tu opinión, pero la respeto.", "comparto", ["comparo", "compartes"], "I don't share your opinion, but I respect it."],
    ["Dicho ___, hay que reconocer sus ventajas.", "esto", ["eso mismo", "así"], "That said, we have to recognize its advantages."],
    ["Es más, ___ que el problema es más grave.", "creo", ["crea", "creyera"], "What's more, I think the problem is more serious."]]);

  const L5 = C.find(L => L.lv === 5);
  if (L5 && !U("e9")) L5.units.push(
    {id: "e9", t: "Ser y estar: matices", e: "Ser and estar: shades of meaning",
      n: "Some adjectives change meaning with ser or estar. Ser listo is to be clever, estar listo is to be ready. Ser aburrido is to be boring, estar aburrido is to be bored. Ser rico is to be rich, estar rico is to taste good. Ser malo is to be bad, estar malo is to be ill. Events use ser for where they take place: la fiesta es en mi casa.",
      v: [["ser listo", "to be clever"], ["estar listo", "to be ready"], ["ser aburrido", "to be boring"], ["estar aburrido", "to be bored"], ["ser rico", "to be rich"], ["estar rico", "to taste good"], ["ser malo", "to be bad"], ["estar malo", "to be ill"], ["ser verde", "to be green (color)"], ["estar verde", "to be unripe / inexperienced"], ["ser orgulloso", "to be arrogant"], ["estar orgulloso", "to be proud"]],
      s: [["Mi hermano ___ muy listo: sacó un diez.", "es", ["está", "ser"], "My brother is very clever: he got top marks."],
        ["¿___ listos? Nos vamos ya.", "Estáis", ["Sois", "Seáis"], "Are you ready? We're leaving now."],
        ["Esta paella ___ riquísima.", "está", ["es", "sea"], "This paella tastes delicious."],
        ["La reunión ___ en la sala dos.", "es", ["está", "estará"], "The meeting is in room two."],
        ["El plátano todavía ___ verde.", "está", ["es", "sea"], "The banana is still unripe."],
        ["Estoy muy ___ de ti.", "orgulloso", ["orgullo", "orgullosamente"], "I'm very proud of you."],
        ["La película ___ tan aburrida que me dormí.", "era", ["estaba", "estuvo"], "The film was so boring I fell asleep."],
        ["No vino a clase porque ___ malo.", "estaba", ["era", "fue"], "He didn't come to class because he was ill."]]},
    {id: "e10", t: "El español coloquial", e: "Everyday colloquial Spanish",
      n: "Real conversations are full of fillers and casual words. Pues, bueno, o sea and es que buy you time. Vale (Spain) and dale (Argentina, Uruguay) mean okay. Qué va means no way. Mola (Spain) and chévere (Caribbean, Colombia) mean it's cool. Learn to recognize them all, and use the ones from the place you're talking to.",
      v: [["pues", "well..."], ["o sea", "I mean / so"], ["es que", "the thing is"], ["vale", "okay (Spain)"], ["dale", "okay / go ahead (Río de la Plata)"], ["qué va", "no way / not at all"], ["mola", "it's cool (Spain)"], ["chévere", "cool (Caribbean, Colombia)"], ["¿en serio?", "really?"], ["ni idea", "no idea"], ["me da igual", "I don't mind"], ["menos mal", "thank goodness"]],
      s: [["¿Vienes al cine? ___, a las ocho.", "Vale", ["Pues", "Qué va"], "Are you coming to the cinema? Okay, at eight."],
        ["¿Estás cansado? ¡Qué ___! Estoy genial.", "va", ["vale", "mola"], "Are you tired? Not at all! I feel great."],
        ["Lo siento, es ___ tengo mucho trabajo.", "que", ["porque", "pues"], "Sorry, the thing is I have a lot of work."],
        ["¿Pizza o pasta? Me da ___.", "igual", ["igualmente", "lo mismo que"], "Pizza or pasta? I don't mind."],
        ["Menos ___ que llegaste a tiempo.", "mal", ["bien", "mejor"], "Thank goodness you arrived on time."],
        ["¿Dónde está Carlos? Ni ___.", "idea", ["sé", "nada"], "Where's Carlos? No idea."],
        ["Esta canción ___ un montón.", "mola", ["vale", "mole"], "This song is really cool."],
        ["O ___, que no vienes mañana.", "sea", ["es", "fue"], "So you're not coming tomorrow, then."]]}
  );
})();

// Extra practice for levels 1 to 3 (A1 to B1), appended Dec 2026. Same rule: only added at the end of each list.
(function () {
  const C = window.COURSE; if (!C) return;
  const U = id => { for (const L of C) for (const u of L.units) if (u.id === id) return u; return null; };
  const add = (id, v, s) => { const u = U(id); if (!u || u._x2) return; u._x2 = true; u.v.push(...v); u.s.push(...s); };
  add("a1", [["buenas", "hi (casual)"], ["nos vemos", "see you"]], [
    ["¿Cómo te ___?", "llamas", ["llamo", "llama"], "What's your name?"],
    ["Mucho ___, Pedro.", "gusto", ["gracias", "bien"], "Nice to meet you, Pedro."],
    ["Nos ___ mañana.", "vemos", ["ver", "vamos"], "See you tomorrow."]]);
  add("a2", [["veinte", "twenty"], ["¿cuántos?", "how many?"]], [
    ["Mi hermana tiene ___ años.", "quince", ["quinto", "quinta"], "My sister is fifteen."],
    ["Diez menos tres son ___.", "siete", ["seis", "ocho"], "Ten minus three is seven."],
    ["¿___ hermanos tienes?", "Cuántos", ["Cuánto", "Cuál"], "How many siblings do you have?"]]);
  add("a3", [["de dónde", "where from"], ["simpático", "nice / friendly"]], [
    ["¿De dónde ___ tú?", "eres", ["es", "estás"], "Where are you from?"],
    ["Nosotros ___ de Chicago.", "somos", ["son", "estamos"], "We're from Chicago."],
    ["Ella ___ mi novia.", "es", ["está", "eres"], "She is my girlfriend."]]);
  add("a4", [["el problema", "the problem"], ["la mano", "the hand"]], [
    ["___ problema es serio.", "El", ["La", "Los"], "The problem is serious."],
    ["Tengo ___ mano fría.", "la", ["el", "un"], "My hand is cold."],
    ["Necesito ___ lápiz.", "un", ["una", "unos"], "I need a pencil."]]);
  add("a5", [["el marido", "husband"], ["la esposa", "wife"]], [
    ["Mi ___ se llama Rosa.", "abuela", ["abuelo", "abuelos"], "My grandmother is called Rosa."],
    ["Los padres de mi madre son mis ___.", "abuelos", ["tíos", "primos"], "My mother's parents are my grandparents."],
    ["Mi tía tiene dos ___ pequeños.", "hijos", ["hijo", "hija"], "My aunt has two young children."]]);
  add("a6", [["bonito", "pretty"], ["feo", "ugly"]], [
    ["Las flores son ___.", "amarillas", ["amarillo", "amarillos"], "The flowers are yellow."],
    ["Tengo un coche ___.", "nuevo", ["nueva", "nuevos"], "I have a new car."],
    ["Sus ojos son muy ___.", "bonitos", ["bonita", "bonito"], "His eyes are very pretty."]]);
  add("a7", [["contento", "happy"], ["enfermo", "sick"]], [
    ["Mis padres ___ en casa.", "están", ["son", "es"], "My parents are at home."],
    ["Hoy estoy muy ___.", "contenta", ["contentas", "contentos"], "I'm very happy today."],
    ["La sopa ___ fría.", "está", ["es", "son"], "The soup is cold."]]);
  add("a8", [["cocinar", "to cook"], ["escuchar", "to listen"]], [
    ["Nosotros ___ música por la noche.", "escuchamos", ["escuchan", "escucho"], "We listen to music at night."],
    ["Mi novio ___ muy bien.", "cocina", ["cocinas", "cocino"], "My boyfriend cooks really well."],
    ["¿Tú ___ los fines de semana?", "trabajas", ["trabaja", "trabajo"], "Do you work on weekends?"]]);
  add("a9", [["el almuerzo", "lunch"], ["la cena", "dinner"]], [
    ["Para la ___ comemos pescado.", "cena", ["cine", "cena de"], "For dinner we eat fish."],
    ["Quiero un vaso de ___.", "agua", ["aguas", "agüita de"], "I want a glass of water."],
    ["No como ___: soy vegetariana.", "carne", ["carro", "caro"], "I don't eat meat: I'm a vegetarian."]]);
  add("a10", [["tener hambre", "to be hungry"], ["tener frío", "to be cold"]], [
    ["Tengo mucha ___. ¿Comemos?", "hambre", ["hambres", "hombre"], "I'm really hungry. Shall we eat?"],
    ["¿Tienes ___? Hay una chaqueta aquí.", "frío", ["fría", "fríos"], "Are you cold? There's a jacket here."],
    ["Nosotros ___ un gato.", "tenemos", ["tienen", "tengo"], "We have a cat."]]);
  add("a11", [["mediodía", "noon"], ["el fin de semana", "the weekend"]], [
    ["Son las dos y ___.", "cuarto", ["cuatro", "cuarta"], "It's a quarter past two."],
    ["El lunes ___ clase de español.", "tengo", ["tiene", "tener"], "On Monday I have Spanish class."],
    ["Comemos a ___.", "mediodía", ["mediodías", "medio"], "We eat at noon."]]);
  add("a12", [["beber", "to drink"], ["abrir", "to open"]], [
    ["Ellos ___ café cada mañana.", "beben", ["bebe", "bebemos"], "They drink coffee every morning."],
    ["La tienda ___ a las nueve.", "abre", ["abren", "abro"], "The shop opens at nine."],
    ["¿Vosotros ___ cerca de aquí?", "vivís", ["viven", "vivimos"], "Do you guys live near here?"]]);
  add("b1", [["el fin de semana que viene", "next weekend"], ["esta noche", "tonight"]], [
    ["Esta noche ___ a ver una película.", "vamos", ["van", "voy a"], "Tonight we're going to watch a movie."],
    ["¿Adónde ___ tus padres de vacaciones?", "van", ["va", "vas"], "Where are your parents going on vacation?"],
    ["Voy a ___ a mi abuela el sábado.", "visitar", ["visito", "visita"], "I'm going to visit my grandmother on Saturday."]]);
  add("b2", [["me encanta", "I love (things)"], ["me interesa", "it interests me"]], [
    ["A mi novia le ___ bailar.", "encanta", ["encantan", "encanto"], "My girlfriend loves dancing."],
    ["¿A ti te ___ las películas de terror?", "gustan", ["gusta", "gusto"], "Do you like horror movies?"],
    ["A nosotros nos ___ la historia.", "interesa", ["interesan", "interesamos"], "History interests us."]]);
  add("b3", [["dormir", "to sleep"], ["empezar", "to start"]], [
    ["La clase ___ a las diez.", "empieza", ["empeza", "empiezan"], "The class starts at ten."],
    ["Yo ___ ocho horas cada noche.", "duermo", ["dormo", "duerme"], "I sleep eight hours every night."],
    ["Nosotros no ___ ir hoy.", "podemos", ["puedemos", "pueden"], "We can't go today."]]);
  add("b4", [["acostarse", "to go to bed"], ["vestirse", "to get dressed"]], [
    ["Los domingos me ___ tarde.", "levanto", ["levanta", "levantar"], "On Sundays I get up late."],
    ["¿A qué hora te ___?", "acuestas", ["acostas", "acuesta"], "What time do you go to bed?"],
    ["Mi hermano se ___ muy rápido.", "viste", ["vista", "vestir"], "My brother gets dressed very quickly."]]);
  add("b5", [["mil", "a thousand"], ["la tarjeta", "card"]], [
    ["El sofá cuesta ___ euros.", "quinientos", ["cincocientos", "quinientas"], "The sofa costs five hundred euros."],
    ["¿Puedo pagar con ___?", "tarjeta", ["tarjetas", "tarifa"], "Can I pay by card?"],
    ["Esta camisa es más ___ que esa.", "barata", ["barato", "baratos"], "This shirt is cheaper than that one."]]);
  add("b6", [["el abrigo", "coat"], ["hace viento", "it's windy"]], [
    ["Ponte el ___, hace frío.", "abrigo", ["abrazo", "abierto"], "Put on your coat, it's cold."],
    ["Hoy ___ mucho viento.", "hace", ["hay", "está"], "It's very windy today."],
    ["En verano llevo ___ cortos.", "pantalones", ["pantalón", "pantalla"], "In summer I wear shorts."]]);
  add("b7", [["la semana pasada", "last week"], ["anteayer", "the day before yesterday"]], [
    ["La semana pasada ___ a mis primos.", "visité", ["visito", "visitaba"], "Last week I visited my cousins."],
    ["¿Tú ___ la película?", "viste", ["vistes", "vio"], "Did you see the movie?"],
    ["Ellos ___ en Madrid dos años.", "vivieron", ["vivían a", "viven"], "They lived in Madrid for two years."]]);
  add("b8", [["hacer", "to do / make"], ["poner", "to put"]], [
    ["¿Qué ___ ayer por la noche?", "hiciste", ["haciste", "hizo"], "What did you do last night?"],
    ["Ella ___ las llaves en la mesa.", "puso", ["ponió", "pone a"], "She put the keys on the table."],
    ["Nosotros ___ que salir temprano.", "tuvimos", ["tenimos", "tuvieron"], "We had to leave early."]]);
  add("b9", [["los", "them (masc.)"], ["las", "them (fem.)"]], [
    ["¿Las entradas? Ya ___ compré.", "las", ["los", "les"], "The tickets? I already bought them."],
    ["¿Y tu hermano? No ___ veo.", "lo", ["la", "le"], "And your brother? I don't see him."],
    ["¿Los platos? Voy a lavar___.", "los", ["las", "les"], "The dishes? I'm going to wash them."]]);
  add("b10", [["perdone", "excuse me (formal)"], ["la estación", "station"]], [
    ["Perdone, ¿dónde ___ la estación?", "está", ["es", "hay"], "Excuse me, where is the station?"],
    ["Siga todo ___ y gire a la izquierda.", "recto", ["recta", "derecho a"], "Go straight on and turn left."],
    ["¿Hay un banco ___ aquí?", "cerca de", ["cerca", "lejos"], "Is there a bank near here?"]]);
  add("b11", [["mejor", "better"], ["peor", "worse"]], [
    ["Este café es ___ que el de ayer.", "mejor", ["más bueno de", "bien"], "This coffee is better than yesterday's."],
    ["Mi hermana es la ___ de la familia.", "mayor", ["más grande de", "mayora"], "My sister is the oldest in the family."],
    ["Hoy hace ___ calor que ayer.", "más", ["mucho", "tan"], "It's hotter today than yesterday."]]);
  add("c1", [["de pequeño", "as a child"], ["siempre", "always"]], [
    ["De pequeña, ___ mucho con mis primas.", "jugaba", ["jugué", "juego"], "As a child, I played a lot with my cousins."],
    ["Mi abuelo ___ en una granja.", "trabajaba", ["trabajó a", "trabaja"], "My grandfather worked on a farm."],
    ["Antes ___ más tranquilo aquí.", "era", ["fue", "es a"], "It used to be quieter here."]]);
  add("c2", [["de repente", "suddenly"], ["mientras", "while"]], [
    ["Llovía cuando ___ de casa.", "salí", ["salía a", "salgo"], "It was raining when I left home."],
    ["De repente, el perro ___ a ladrar.", "empezó", ["empezaba", "empieza a"], "Suddenly, the dog started barking."],
    ["Mientras ella ___, yo cocinaba.", "estudiaba", ["estudió", "estudie"], "While she was studying, I was cooking."]]);
  add("c3", [["le", "to him / her"], ["les", "to them"]], [
    ["Les ___ un mensaje a mis padres.", "mandé", ["mando a", "mandaron"], "I sent my parents a message."],
    ["¿Me ___ la sal, por favor?", "pasas", ["paso", "pasa a"], "Can you pass me the salt, please?"],
    ["¿Las fotos? Te ___ mando ahora.", "las", ["los", "les"], "The photos? I'll send them to you now."]]);
  add("c4", [["algún día", "some day"], ["dentro de", "in (time)"]], [
    ["Dentro de un año ___ en Madrid.", "viviremos", ["vivimos a", "vivíamos"], "In a year we'll be living in Madrid."],
    ["¿Qué ___ este fin de semana?", "harás", ["hacerás", "hiciste"], "What will you do this weekend?"],
    ["Algún día ___ hablar español perfectamente.", "podré", ["poderé", "puedo a"], "Some day I'll be able to speak Spanish perfectly."]]);
  add("c5", [["deberías", "you should"], ["me encantaría", "I would love"]], [
    ["___ descansar más.", "Deberías", ["Deberás", "Debías"], "You should rest more."],
    ["Me ___ viajar contigo.", "encantaría", ["encantará", "encanta a"], "I'd love to travel with you."],
    ["¿Qué ___ tú en mi lugar?", "harías", ["hacerías", "harás"], "What would you do in my place?"]]);
  add("c6", [["ya", "already"], ["nunca", "never"]], [
    ["Nunca ___ comido sushi.", "he", ["ha", "hay"], "I've never eaten sushi."],
    ["¿Ya ___ terminado los deberes?", "has", ["ha", "he"], "Have you finished your homework yet?"],
    ["Mis padres ___ viajado mucho.", "han", ["hemos", "ha"], "My parents have traveled a lot."]]);
  add("c7", [["cierra", "close (command)"], ["no te preocupes", "don't worry"]], [
    ["___ la puerta, por favor.", "Cierra", ["Cierras", "Cerrar a"], "Close the door, please."],
    ["No te ___, todo va a salir bien.", "preocupes", ["preocupas", "preocupar"], "Don't worry, everything will be fine."],
    ["___ más despacio, por favor.", "Habla", ["Hablas", "Hable a"], "Speak more slowly, please."]]);
  add("c8", [["por eso", "that's why"], ["para siempre", "forever"]], [
    ["Te quiero ___ siempre.", "para", ["por", "en"], "I'll love you forever."],
    ["Estaba enfermo; ___ eso no fui.", "por", ["para", "con"], "I was sick; that's why I didn't go."],
    ["Caminamos ___ la playa.", "por", ["para", "a"], "We walked along the beach."]]);
  add("c9", [["la tos", "cough"], ["el jarabe", "syrup"]], [
    ["Me ___ las muelas.", "duelen", ["duele", "dolor"], "My molars hurt."],
    ["Tome este ___ tres veces al día.", "jarabe", ["jabón", "jardín"], "Take this syrup three times a day."],
    ["Tengo que pedir ___ con el médico.", "cita", ["cito", "cité"], "I have to make an appointment with the doctor."]]);
})();

// Beginner basics, added Dec 31 2026: 11 extra A1 units so beginners get more before each new step.
// They are inserted into level 1 with new ids (ab1...ab11). Units you have already passed keep their ids,
// and a basics unit never locks anything: if you're already past it, it's simply open as extra practice.
(function () {
  const C = window.COURSE; if (!C) return;
  const L1 = C.find(L => L.lv === 1); if (!L1 || L1.units.some(u => u.id === "ab1")) return;
  const B = {
    ab11: {t: "Frases para aprender", e: "Classroom survival phrases", n: "These phrases keep a conversation going when you get lost. ¿Cómo se dice...? asks how to say something; ¿Qué significa...? asks what a word means. Más despacio, por favor is your best friend.",
      v: [["no entiendo", "I don't understand"], ["¿cómo se dice...?", "how do you say...?"], ["¿qué significa...?", "what does ... mean?"], ["más despacio, por favor", "slower, please"], ["otra vez, por favor", "again, please"], ["no sé", "I don't know"], ["sí", "yes"], ["no", "no"], ["perdón", "excuse me / sorry"], ["claro", "of course"], ["¿hablas inglés?", "do you speak English?"], ["un poco", "a little"]],
      s: [["No ___, más despacio, por favor.", "entiendo", ["entiendes", "entender"], "I don't understand, slower please."], ["¿Cómo se ___ \"apple\" en español?", "dice", ["dices", "decir"], "How do you say \"apple\" in Spanish?"], ["¿Qué ___ \"gato\"?", "significa", ["significan", "signo"], "What does \"gato\" mean?"], ["Hablo un ___ de español.", "poco", ["poca", "pocos"], "I speak a little Spanish."], ["Otra ___, por favor.", "vez", ["veces", "voz"], "Again, please."], ["¿___ inglés?", "Hablas", ["Hablo", "Habla de"], "Do you speak English?"]]},
    ab1: {t: "Números 21-100", e: "Numbers 21 to 100", n: "21 to 29 are one word: veintiuno, veintidós, veintitrés. From 31 on, use y: treinta y uno, cuarenta y cinco. Cien is exactly 100; ciento is used for 101 to 199.",
      v: [["veintiuno", "twenty-one"], ["veinticinco", "twenty-five"], ["treinta", "thirty"], ["treinta y uno", "thirty-one"], ["cuarenta", "forty"], ["cincuenta", "fifty"], ["sesenta", "sixty"], ["setenta", "seventy"], ["ochenta", "eighty"], ["noventa", "ninety"], ["cien", "one hundred"], ["¿cuántos?", "how many?"]],
      s: [["Tengo ___ y dos años.", "treinta", ["trece", "tres"], "I'm thirty-two years old."], ["Hay ___ minutos en una hora.", "sesenta", ["seis", "setenta"], "There are sixty minutes in an hour."], ["Mi abuela tiene ___ años.", "noventa", ["nueve", "nueva"], "My grandmother is ninety."], ["¿___ estudiantes hay en la clase?", "Cuántos", ["Cuánto", "Cuál"], "How many students are in the class?"], ["Un dólar tiene ___ centavos.", "cien", ["ciento", "cinco"], "A dollar has one hundred cents."], ["Veinte más cinco son ___.", "veinticinco", ["veinte y cinco", "quince"], "Twenty plus five is twenty-five."]]},
    ab2: {t: "Los días de la semana", e: "Days of the week", n: "Days are not capitalized in Spanish. Use el for one day (el lunes = on Monday) and los for every week (los lunes = on Mondays). The week starts on Monday.",
      v: [["lunes", "Monday"], ["martes", "Tuesday"], ["miércoles", "Wednesday"], ["jueves", "Thursday"], ["viernes", "Friday"], ["sábado", "Saturday"], ["domingo", "Sunday"], ["la semana", "the week"], ["el fin de semana", "the weekend"], ["hoy", "today"], ["mañana", "tomorrow"], ["ayer", "yesterday"]],
      s: [["Hoy es ___, mañana es martes.", "lunes", ["jueves", "luna"], "Today is Monday, tomorrow is Tuesday."], ["No trabajo los ___.", "domingos", ["domingo de", "dominós"], "I don't work on Sundays."], ["El ___ voy al cine.", "sábado", ["sabor", "saber"], "On Saturday I'm going to the movies."], ["Una ___ tiene siete días.", "semana", ["semanas", "mañana"], "A week has seven days."], ["___ fue viernes.", "Ayer", ["Mañana", "Hoy de"], "Yesterday was Friday."], ["Me gusta el fin de ___.", "semana", ["semanal", "mes"], "I like the weekend."]]},
    ab3: {t: "Los meses y las fechas", e: "Months and dates", n: "Months are not capitalized. Dates go day, then month: el cinco de mayo (May 5). For the first of the month many countries say el primero de, Spain usually says el uno de.",
      v: [["enero", "January"], ["febrero", "February"], ["marzo", "March"], ["abril", "April"], ["mayo", "May"], ["junio", "June"], ["julio", "July"], ["agosto", "August"], ["septiembre", "September"], ["octubre", "October"], ["noviembre", "November"], ["diciembre", "December"], ["el mes", "the month"], ["el año", "the year"], ["el cumpleaños", "the birthday"]],
      s: [["Mi cumpleaños es el diez de ___.", "marzo", ["martes", "mayor"], "My birthday is March 10th."], ["Navidad es en ___.", "diciembre", ["domingo", "diez"], "Christmas is in December."], ["¿Qué ___ es hoy? Es el tres de mayo.", "fecha", ["hora", "feria"], "What's the date today? It's May 3rd."], ["Un año tiene doce ___.", "meses", ["mesas", "mes"], "A year has twelve months."], ["En ___ hace mucho calor aquí.", "agosto", ["gusto", "agua"], "It's very hot here in August."], ["El primer mes del año es ___.", "enero", ["entero", "febrero"], "The first month of the year is January."]]},
    ab4: {t: "En casa", e: "Things at home", n: "Most nouns ending in -a are feminine (la mesa, la cama) and most ending in -o are masculine (el baño). Some are just learned: la llave, el sofá, la televisión.",
      v: [["la casa", "the house"], ["la puerta", "the door"], ["la ventana", "the window"], ["la mesa", "the table"], ["la silla", "the chair"], ["la cama", "the bed"], ["el sofá", "the couch"], ["la cocina", "the kitchen"], ["el baño", "the bathroom"], ["el dormitorio", "the bedroom"], ["la llave", "the key"], ["la televisión", "the TV"]],
      s: [["Abre la ___, por favor. Hace calor.", "ventana", ["venta", "ventanas de"], "Open the window, please. It's hot."], ["El gato duerme en la ___.", "cama", ["calma", "casa de"], "The cat sleeps on the bed."], ["¿Dónde está el ___?", "baño", ["baña", "banco"], "Where is the bathroom?"], ["Hay cuatro ___ en la cocina.", "sillas", ["silla", "sillón de"], "There are four chairs in the kitchen."], ["No encuentro la ___ de la casa.", "llave", ["lleva", "llaves de"], "I can't find the house key."], ["Vemos la ___ en el sofá.", "televisión", ["televisor de", "telefonía"], "We watch TV on the couch."]]},
    ab5: {t: "El cuerpo", e: "The body", n: "Spanish uses the article, not my or your, with body parts: me duele la cabeza (my head hurts), tengo los ojos verdes (I have green eyes).",
      v: [["la cabeza", "the head"], ["la cara", "the face"], ["los ojos", "the eyes"], ["la nariz", "the nose"], ["la boca", "the mouth"], ["el pelo", "the hair"], ["la mano", "the hand"], ["el brazo", "the arm"], ["la pierna", "the leg"], ["el pie", "the foot"], ["la espalda", "the back"], ["me duele", "it hurts me"]],
      s: [["Me duele la ___.", "cabeza", ["cabello", "cabezas de"], "My head hurts."], ["Tengo los ___ azules.", "ojos", ["ojo de", "hojas"], "I have blue eyes."], ["Escribo con la ___ derecha.", "mano", ["mono", "manos de"], "I write with my right hand."], ["Ella tiene el ___ largo.", "pelo", ["pelos de", "perro"], "She has long hair."], ["Me ___ los pies después de correr.", "duelen", ["duele", "dolor"], "My feet hurt after running."], ["Abre la ___ y di \"a\".", "boca", ["bota", "bocas"], "Open your mouth and say \"ah\"."]]},
    ab6: {t: "Los animales", e: "Animals", n: "Many animals have a masculine and a feminine form: el perro, la perra; el gato, la gata. Others use one word for both: el pájaro, la tortuga.",
      v: [["el perro", "the dog"], ["el gato", "the cat"], ["el pájaro", "the bird"], ["el pez", "the fish (alive)"], ["el caballo", "the horse"], ["la vaca", "the cow"], ["el cerdo", "the pig"], ["el ratón", "the mouse"], ["el conejo", "the rabbit"], ["el oso", "the bear"], ["el león", "the lion"], ["la mascota", "the pet"]],
      s: [["Mi ___ se llama Max. Es un perro.", "mascota", ["máscara", "mascotas"], "My pet is called Max. He's a dog."], ["El ___ come queso.", "ratón", ["ratones", "rato"], "The mouse eats cheese."], ["La ___ da leche.", "vaca", ["vaga", "boca"], "The cow gives milk."], ["Tengo dos ___ en casa.", "gatos", ["gato", "gatas de"], "I have two cats at home."], ["El ___ vive en el agua.", "pez", ["paz", "peces de"], "The fish lives in the water."], ["El ___ es el rey de la selva.", "león", ["leona de", "leche"], "The lion is the king of the jungle."]]},
    ab7: {t: "Palabras para preguntar", e: "Question words", n: "Question words always carry an accent: qué, quién, dónde, cuándo, cómo, cuánto, cuál, por qué. Questions open with ¿ and close with ?.",
      v: [["¿qué?", "what?"], ["¿quién?", "who?"], ["¿dónde?", "where?"], ["¿cuándo?", "when?"], ["¿cómo?", "how?"], ["¿cuánto?", "how much?"], ["¿cuál?", "which?"], ["¿por qué?", "why?"], ["porque", "because"], ["¿de dónde?", "from where?"], ["¿a qué hora?", "at what time?"], ["¿cuánto cuesta?", "how much does it cost?"]],
      s: [["¿___ te llamas?", "Cómo", ["Qué", "Cuál de"], "What's your name?"], ["¿___ está el baño?", "Dónde", ["Cuándo", "Quién"], "Where is the bathroom?"], ["¿___ es tu cumpleaños?", "Cuándo", ["Cuánto", "Dónde"], "When is your birthday?"], ["¿___ cuesta el café?", "Cuánto", ["Cuántos", "Cómo"], "How much is the coffee?"], ["¿Por qué estudias español? ___ me gusta.", "Porque", ["Por qué", "Para"], "Why do you study Spanish? Because I like it."], ["¿___ es tu color favorito?", "Cuál", ["Qué de", "Quién"], "What's your favorite color?"]]},
    ab8: {t: "Frutas y verduras", e: "Fruit and vegetables", n: "Fruit names often differ by country: la fresa is also la frutilla in Argentina and Chile; la papa (Latin America) is la patata in Spain. Both are correct.",
      v: [["la manzana", "the apple"], ["la naranja", "the orange"], ["el plátano", "the banana"], ["la fresa", "the strawberry"], ["las uvas", "the grapes"], ["el limón", "the lemon"], ["el tomate", "the tomato"], ["la papa", "the potato"], ["la cebolla", "the onion"], ["la zanahoria", "the carrot"], ["la lechuga", "the lettuce"], ["la fruta", "the fruit"]],
      s: [["Como una ___ cada día.", "manzana", ["mañana", "manzanas de"], "I eat an apple every day."], ["El jugo de ___ es mi favorito.", "naranja", ["naranjo de", "nadar"], "Orange juice is my favorite."], ["La ensalada tiene ___ y tomate.", "lechuga", ["leche", "lechugas de"], "The salad has lettuce and tomato."], ["Los monos comen ___.", "plátanos", ["plátano de", "platos"], "Monkeys eat bananas."], ["No me gusta la ___.", "cebolla", ["cebada", "cebollas de"], "I don't like onion."], ["Las ___ son verdes o moradas.", "uvas", ["uñas", "uva de"], "Grapes are green or purple."]]},
    ab9: {t: "El tiempo y las estaciones", e: "Weather and seasons", n: "Weather uses hacer: hace calor (it's hot), hace frío (it's cold), hace sol. Rain and snow have their own verbs: llueve, nieva. Está nublado means it's cloudy.",
      v: [["hace calor", "it's hot"], ["hace frío", "it's cold"], ["hace sol", "it's sunny"], ["hace viento", "it's windy"], ["llueve", "it's raining"], ["nieva", "it's snowing"], ["está nublado", "it's cloudy"], ["la primavera", "spring"], ["el verano", "summer"], ["el otoño", "fall"], ["el invierno", "winter"], ["¿qué tiempo hace?", "what's the weather like?"]],
      s: [["En verano ___ mucho calor.", "hace", ["es", "está"], "In summer it's very hot."], ["Lleva paraguas, ___ mucho.", "llueve", ["llave", "llueva de"], "Take an umbrella, it's raining a lot."], ["En ___ nieva en las montañas.", "invierno", ["infierno", "verano de"], "In winter it snows in the mountains."], ["Hoy está ___, no hay sol.", "nublado", ["nubes de", "nadado"], "Today it's cloudy, there's no sun."], ["¿Qué ___ hace hoy?", "tiempo", ["temprano", "tiempos"], "What's the weather like today?"], ["Las flores salen en ___.", "primavera", ["primera", "primo"], "Flowers come out in spring."]]},
    ab10: {t: "En la ciudad", e: "Around town", n: "Hay means there is or there are. Use está for where one specific place is: hay un banco aquí (there's a bank here), el banco está a la derecha (the bank is on the right).",
      v: [["la calle", "the street"], ["la tienda", "the store"], ["el banco", "the bank"], ["el parque", "the park"], ["el hospital", "the hospital"], ["la escuela", "the school"], ["el restaurante", "the restaurant"], ["la farmacia", "the pharmacy"], ["el supermercado", "the supermarket"], ["la iglesia", "the church"], ["a la derecha", "on the right"], ["a la izquierda", "on the left"]],
      s: [["¿___ una farmacia cerca?", "Hay", ["Es", "Ay"], "Is there a pharmacy nearby?"], ["El banco ___ a la izquierda.", "está", ["es", "hay"], "The bank is on the left."], ["Los niños juegan en el ___.", "parque", ["parte", "parques de"], "The children play in the park."], ["Compro leche en el ___.", "supermercado", ["mercado de", "súper de"], "I buy milk at the supermarket."], ["Gira a la ___ en esa calle.", "derecha", ["derecho de", "decena"], "Turn right on that street."], ["Mi hijo va a la ___ a las ocho.", "escuela", ["escalera", "escuelas de"], "My son goes to school at eight."]]}
  };
  const after = {a1: ["ab11"], a2: ["ab1", "ab2", "ab3"], a4: ["ab4"], a5: ["ab5"], a6: ["ab6"], a7: ["ab7"], a9: ["ab8", "ab9"], a11: ["ab10"]};
  const out = [];
  for (const u of L1.units) { out.push(u); (after[u.id] || []).forEach(id => out.push(Object.assign({id, basic: true}, B[id]))); }
  L1.units = out;
})();
