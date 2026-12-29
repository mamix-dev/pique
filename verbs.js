// Pique verb conjugator: regular rules + stem changes + spelling changes + explicit irregular forms.
// Persons: yo, tú, él/ella/usted, nosotros, vosotros, ellos/ellas/ustedes.
(function () {
  const P = ["yo", "tú", "él / ella / usted", "nosotros", "vosotros", "ellos / ustedes"];
  const TENSES = [
    {id: "pres", name: "Present", es: "Presente", lv: 1, use: "What happens now or usually: hablo = I speak."},
    {id: "pret", name: "Preterite", es: "Pretérito", lv: 2, use: "Finished actions in the past: hablé = I spoke."},
    {id: "impf", name: "Imperfect", es: "Imperfecto", lv: 3, use: "Ongoing or habitual past: hablaba = I used to speak / was speaking."},
    {id: "fut", name: "Future", es: "Futuro", lv: 3, use: "Will: hablaré = I will speak."},
    {id: "cond", name: "Conditional", es: "Condicional", lv: 3, use: "Would: hablaría = I would speak."},
    {id: "subj", name: "Present subjunctive", es: "Presente de subjuntivo", lv: 4, use: "After wishes, doubt, emotion: quiero que hable."},
    {id: "impsubj", name: "Past subjunctive", es: "Imperfecto de subjuntivo", lv: 4, use: "Past wishes and if-clauses: si hablara..."}
  ];
  // en: meaning. sc: stem change (ie, ue, i). x: explicit forms. fut: irregular future stem. pp: participle. yoIrr: yo form is irregular (subjunctive built from it for all persons).
  const V = [
    {v: "ser", en: "to be (identity)", lv: 1, pp: "sido", x: {pres: "soy eres es somos sois son", pret: "fui fuiste fue fuimos fuisteis fueron", impf: "era eras era éramos erais eran", subj: "sea seas sea seamos seáis sean"}},
    {v: "estar", en: "to be (state, location)", lv: 1, x: {pres: "estoy estás está estamos estáis están", pret: "estuve estuviste estuvo estuvimos estuvisteis estuvieron", subj: "esté estés esté estemos estéis estén"}},
    {v: "tener", en: "to have", lv: 1, yoIrr: 1, fut: "tendr", x: {pres: "tengo tienes tiene tenemos tenéis tienen", pret: "tuve tuviste tuvo tuvimos tuvisteis tuvieron"}},
    {v: "hablar", en: "to speak", lv: 1},
    {v: "trabajar", en: "to work", lv: 1},
    {v: "estudiar", en: "to study", lv: 1},
    {v: "comer", en: "to eat", lv: 1},
    {v: "beber", en: "to drink", lv: 1},
    {v: "vivir", en: "to live", lv: 1},
    {v: "escribir", en: "to write", lv: 1, pp: "escrito"},
    {v: "aprender", en: "to learn", lv: 1},
    {v: "leer", en: "to read", lv: 1, pp: "leído", x: {pret: "leí leíste leyó leímos leísteis leyeron"}},
    {v: "abrir", en: "to open", lv: 1, pp: "abierto"},
    {v: "ir", en: "to go", lv: 2, pp: "ido", x: {pres: "voy vas va vamos vais van", pret: "fui fuiste fue fuimos fuisteis fueron", impf: "iba ibas iba íbamos ibais iban", subj: "vaya vayas vaya vayamos vayáis vayan"}},
    {v: "querer", en: "to want / to love", lv: 2, sc: "ie", fut: "querr", x: {pret: "quise quisiste quiso quisimos quisisteis quisieron"}},
    {v: "poder", en: "to be able to", lv: 2, sc: "ue", fut: "podr", x: {pret: "pude pudiste pudo pudimos pudisteis pudieron"}},
    {v: "pensar", en: "to think", lv: 2, sc: "ie"},
    {v: "empezar", en: "to begin", lv: 2, sc: "ie"},
    {v: "entender", en: "to understand", lv: 2, sc: "ie"},
    {v: "preferir", en: "to prefer", lv: 2, sc: "ie"},
    {v: "volver", en: "to return", lv: 2, sc: "ue", pp: "vuelto"},
    {v: "dormir", en: "to sleep", lv: 2, sc: "ue"},
    {v: "encontrar", en: "to find", lv: 2, sc: "ue"},
    {v: "jugar", en: "to play (a game)", lv: 2, sc: "ue"},
    {v: "pedir", en: "to ask for / to order", lv: 2, sc: "i"},
    {v: "repetir", en: "to repeat", lv: 2, sc: "i"},
    {v: "sentir", en: "to feel", lv: 2, sc: "ie"},
    {v: "llegar", en: "to arrive", lv: 2},
    {v: "buscar", en: "to look for", lv: 2},
    {v: "hacer", en: "to do / to make", lv: 2, yoIrr: 1, fut: "har", pp: "hecho", x: {pres: "hago haces hace hacemos hacéis hacen", pret: "hice hiciste hizo hicimos hicisteis hicieron"}},
    {v: "decir", en: "to say / to tell", lv: 2, yoIrr: 1, fut: "dir", pp: "dicho", x: {pres: "digo dices dice decimos decís dicen", pret: "dije dijiste dijo dijimos dijisteis dijeron"}},
    {v: "venir", en: "to come", lv: 2, yoIrr: 1, fut: "vendr", x: {pres: "vengo vienes viene venimos venís vienen", pret: "vine viniste vino vinimos vinisteis vinieron"}},
    {v: "poner", en: "to put", lv: 2, yoIrr: 1, fut: "pondr", pp: "puesto", x: {pres: "pongo pones pone ponemos ponéis ponen", pret: "puse pusiste puso pusimos pusisteis pusieron"}},
    {v: "salir", en: "to leave / to go out", lv: 2, yoIrr: 1, fut: "saldr", x: {pres: "salgo sales sale salimos salís salen"}},
    {v: "saber", en: "to know (facts)", lv: 2, fut: "sabr", x: {pres: "sé sabes sabe sabemos sabéis saben", pret: "supe supiste supo supimos supisteis supieron", subj: "sepa sepas sepa sepamos sepáis sepan"}},
    {v: "dar", en: "to give", lv: 2, x: {pres: "doy das da damos dais dan", pret: "di diste dio dimos disteis dieron", subj: "dé des dé demos deis den"}},
    {v: "ver", en: "to see / to watch", lv: 2, yoIrr: 1, pp: "visto", x: {pres: "veo ves ve vemos veis ven", pret: "vi viste vio vimos visteis vieron", impf: "veía veías veía veíamos veíais veían"}},
    {v: "traer", en: "to bring", lv: 3, yoIrr: 1, pp: "traído", x: {pres: "traigo traes trae traemos traéis traen", pret: "traje trajiste trajo trajimos trajisteis trajeron"}},
    {v: "conocer", en: "to know (people, places)", lv: 3, yoIrr: 1, x: {pres: "conozco conoces conoce conocemos conocéis conocen"}},
    {v: "haber", en: "to have (helper verb)", lv: 3, fut: "habr", x: {pres: "he has ha hemos habéis han", pret: "hube hubiste hubo hubimos hubisteis hubieron", subj: "haya hayas haya hayamos hayáis hayan"}},
    {v: "seguir", en: "to follow / to keep on", lv: 3, sc: "i", x: {pres: "sigo sigues sigue seguimos seguís siguen", subj: "siga sigas siga sigamos sigáis sigan"}},
    {v: "recordar", en: "to remember", lv: 3, sc: "ue"},
    {v: "servir", en: "to serve", lv: 3, sc: "i"}
  ];
  const E = {
    pres: {ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"]},
    pret: {ar: ["é", "aste", "ó", "amos", "asteis", "aron"], er: ["í", "iste", "ió", "imos", "isteis", "ieron"], ir: ["í", "iste", "ió", "imos", "isteis", "ieron"]},
    impf: {ar: ["aba", "abas", "aba", "ábamos", "abais", "aban"], er: ["ía", "ías", "ía", "íamos", "íais", "ían"], ir: ["ía", "ías", "ía", "íamos", "íais", "ían"]},
    subj: {ar: ["e", "es", "e", "emos", "éis", "en"], er: ["a", "as", "a", "amos", "áis", "an"], ir: ["a", "as", "a", "amos", "áis", "an"]}
  };
  const FUT = ["é", "ás", "á", "emos", "éis", "án"], COND = ["ía", "ías", "ía", "íamos", "íais", "ían"];
  function changeLast(stem, from, to) { const i = stem.lastIndexOf(from); return i < 0 ? stem : stem.slice(0, i) + to + stem.slice(i + 1); }
  function scStem(v, stem) {
    if (v.sc === "ie") return changeLast(stem, "e", "ie");
    if (v.sc === "i") return changeLast(stem, "e", "i");
    if (v.sc === "ue") return v.v === "jugar" ? changeLast(stem, "u", "ue") : changeLast(stem, "o", "ue");
    return stem;
  }
  function irShift(v, stem) { // -ir stem changers: e>i, o>u in some forms
    if (!v.sc || !v.v.endsWith("ir")) return stem;
    return v.sc === "ue" ? changeLast(stem, "o", "u") : changeLast(stem, "e", "i");
  }
  function spell(stem, inf) { // before e: c>qu, g>gu, z>c
    if (inf.endsWith("car")) return stem.slice(0, -1) + "qu";
    if (inf.endsWith("gar")) return stem + "u";
    if (inf.endsWith("zar")) return stem.slice(0, -1) + "c";
    return stem;
  }
  const ACC = {a: "á", e: "é", i: "í", o: "ó", u: "ú"};
  function conj(v, t) {
    if (v.x && v.x[t]) return v.x[t].split(" ");
    const inf = v.v, type = inf.slice(-2), stem = inf.slice(0, -2);
    if (t === "pres") return E.pres[type].map((e, i) => (i === 3 || i === 4 ? stem : scStem(v, stem)) + e);
    if (t === "pret") return E.pret[type].map((e, i) => {
      if (i === 0 && type === "ar") return spell(stem, inf) + e;
      if ((i === 2 || i === 5) && type === "ir") return irShift(v, stem) + e;
      return stem + e;
    });
    if (t === "impf") return E.impf[type].map(e => stem + e);
    if (t === "fut") return FUT.map(e => (v.fut || inf) + e);
    if (t === "cond") return COND.map(e => (v.fut || inf) + e);
    if (t === "subj") {
      const yo = conj(v, "pres")[0];
      let s = yo.endsWith("o") ? yo.slice(0, -1) : yo;
      let nv = v.yoIrr ? s : (type === "ir" ? irShift(v, stem) : stem);
      if (type === "ar") { s = spell(s, inf); nv = spell(nv, inf); }
      return E.subj[type].map((e, i) => (i === 3 || i === 4 ? nv : s) + e);
    }
    if (t === "impsubj") {
      const base = conj(v, "pret")[5].replace(/ron$/, "");
      const acc = base.replace(/([aeiou])$/, m => ACC[m]);
      return ["ra", "ras", "ra", "ramos", "rais", "ran"].map((e, i) => (i === 3 ? acc : base) + e);
    }
    return [];
  }
  function participle(v) { if (v.pp) return v.pp; return v.v.slice(0, -2) + (v.v.endsWith("ar") ? "ado" : "ido"); }
  // Reverse lookup: conjugated form -> {verb, tense, person}
  let REV = null;
  function lookup(word) {
    if (!REV) { REV = {}; V.forEach(v => TENSES.forEach(t => conj(v, t.id).forEach((f, i) => { (REV[f] = REV[f] || []).push({v, t, p: i}); }))); }
    return REV[word] || [];
  }
  window.PIQUE_VERBS = {list: V, tenses: TENSES, persons: P, conj, participle, lookup};
})();
