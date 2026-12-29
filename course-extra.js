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
