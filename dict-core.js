// Pique dictionary engine: finds the dictionary entry behind any Spanish word form
// (plurals, feminine forms, verb tenses, attached pronouns like dímelo) and says which tense it is.
// Data lives in dict.js (PIQUE_DICT_DATA). Course and side-unit words are added with addSeed().
(function () {
  const VB = () => window.PIQUE_VERBS;
  const W = {}, VERBS = {}, NAMES = {};
  let VF = null, ready = false;
  const lower = s => s.toLowerCase();
  const deacc = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/n\u0303/g, "ñ");
  const fold = s => lower(s).replace(/ñ/g, "\u0001").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\u0001/g, "ñ");
  const PERS = ["yo", "tú", "él, ella, usted", "nosotros", "vosotros", "ellos, ellas, ustedes"];
  const TN = {pres: "present", pret: "preterite", impf: "imperfect", fut: "future", cond: "conditional", subj: "present subjunctive", impsubj: "past subjunctive"};
  function addWord(lemma, gloss, over) { lemma = lower(lemma.trim()); if (!lemma || !gloss) return; if (!W[lemma] || over) W[lemma] = gloss; }
  function addVerb(inf, gloss, opt, over) { inf = lower(inf.trim()); if (!/^[a-záéíóúüñ]+(ar|er|ir|ír)$/.test(inf)) return; const key = inf.replace(/ír$/, "ir"); if (VERBS[key] && !over) return; VERBS[key] = Object.assign({v: key, disp: inf, en: gloss}, opt || {}); VF = null; }
  // Seed from course items: "el perro" / "dog", "hablar" / "to speak", "la computadora / el ordenador" ...
  function addSeed(es, en) {
    String(es).split(" / ").forEach(part => {
      let w = part.trim().replace(/^(el|la|los|las|un|una|unos|unas)\s+/i, "").replace(/[¿?¡!.,]/g, "");
      if (!w || w.includes(" ")) return;
      if (/^to /.test(en) && /(ar|er|ir)$/.test(w)) addVerb(w, en.replace(/\s*\(.*?\)\s*$/, ""));
      else addWord(w, en);
    });
  }
  function loadData() {
    if (ready) return; ready = true;
    const D = window.PIQUE_DICT_DATA || {};
    (VB() && VB().list || []).forEach(v => { VERBS[v.v] = Object.assign({}, v); });
    (D.verbs || []).forEach(r => addVerb(r[0], r[1], r[2], true));
    Object.entries(D.words || {}).forEach(([k, g]) => addWord(k, g, true));
    Object.entries(D.names || {}).forEach(([k, g]) => { NAMES[lower(k)] = g; });
    const SD = window.PIQUE_DICT_SIDE || {};
    (SD.verbs || []).forEach(r => addVerb(r[0], r[1]));
    Object.entries(SD.words || {}).forEach(([k, g]) => addWord(k, g));
    Object.values(VERBS).forEach(expand);
  }
  const IMP = {decir: "di", hacer: "haz", ir: "ve", poner: "pon", salir: "sal", ser: "sé", tener: "ten", venir: "ven"};
  const accLast = (stem, chars) => { const i = Math.max(...chars.map(ch => stem.lastIndexOf(ch))); return i < 0 ? stem : stem.slice(0, i) + ACC[stem[i]] + stem.slice(i + 1); };
  function expand(v) {
    if (v._exp) return; v._exp = 1;
    const C = VB(); if (!C) return;
    const inf = v.v, type = inf.slice(-2), stem = inf.slice(0, -2);
    v.x = Object.assign({}, v.x || {});
    if (v.like) {
      const base = VERBS[v.like]; if (!base) return; expand(base);
      const pre = inf.slice(0, inf.length - base.v.length);
      C.tenses.forEach(t => { if (!v.x[t.id]) v.x[t.id] = C.conj(base, t.id).map(f => pre + f).join(" "); });
      if (!v.pp) v.pp = pre + C.participle(base);
      if (!v.ger) v.ger = pre + gerund(base);
      if (IMP[base.v] && !v.imp) v.imp = pre + IMP[base.v];
      return;
    }
    const reg = t => C.conj(Object.assign({}, v, {x: {}}), t);
    if (v.zc && !v.x.pres) { const p = reg("pres"); p[0] = stem.slice(0, -1) + "zco"; v.x.pres = p.join(" "); v.yoIrr = 1; }
    if (v.jg && !v.x.pres) { const p = reg("pres"); p[0] = p[0].replace(/go$/, "jo"); v.x.pres = p.join(" "); v.yoIrr = 1; }
    if (v.uir) { v.x.pres = v.x.pres || [stem + "yo", stem + "yes", stem + "ye", stem + "imos", stem + "ís", stem + "yen"].join(" "); v.x.pret = v.x.pret || [stem + "í", stem + "iste", stem + "yó", stem + "imos", stem + "isteis", stem + "yeron"].join(" "); v.yoIrr = 1; }
    if (v.eer) { v.x.pret = v.x.pret || [stem + "í", stem + "íste", stem + "yó", stem + "ímos", stem + "ísteis", stem + "yeron"].join(" "); v.pp = v.pp || stem + "ído"; }
    if (v.acc) {
      const s2 = accLast(stem, ["i", "u"]);
      const pe = {ar: ["o", "as", "a", "amos", "áis", "an"], er: ["o", "es", "e", "emos", "éis", "en"], ir: ["o", "es", "e", "imos", "ís", "en"]}[type];
      const se = type === "ar" ? ["e", "es", "e", "emos", "éis", "en"] : ["a", "as", "a", "amos", "áis", "an"];
      v.x.pres = v.x.pres || pe.map((e, i) => (i === 3 || i === 4 ? stem : s2) + e).join(" ");
      v.x.subj = v.x.subj || se.map((e, i) => (i === 3 || i === 4 ? stem : s2) + e).join(" ");
    }
    if (IMP[inf] && !v.imp) v.imp = IMP[inf];
    const GER = {ir: "yendo", decir: "diciendo", venir: "viniendo", poder: "pudiendo"};
    if (GER[inf] && !v.ger) v.ger = GER[inf];
  }
  // --- verb forms ---
  const ACC = {a: "á", e: "é", i: "í", o: "ó", u: "ú"};
  function gerund(v) {
    if (v.ger) return v.ger;
    const inf = v.v, type = inf.slice(-2), stem = inf.slice(0, -2);
    if (type === "ar") return stem + "ando";
    let s = stem;
    if (type === "ir" && v.sc) s = v.sc === "ue" ? s.replace(/o([^o]*)$/, "u$1") : s.replace(/e([^e]*)$/, "i$1");
    if (/[aeiou]$/.test(s)) return s + "yendo";
    return s + "iendo";
  }
  function impTu(v) {
    if (v.imp) return v.imp;
    const p = VB().conj(v, "pres"); return p[2];
  }
  function buildVF() {
    VF = {};
    const add = (f, r) => { if (!f) return; f = lower(f); (VF[f] = VF[f] || []).push(r); };
    const C = VB();
    Object.values(VERBS).forEach(v => {
      let ok = true;
      C.tenses.forEach(t => { let fs; try { fs = C.conj(v, t.id); } catch (e) { ok = false; return; } fs.forEach((f, i) => add(f, {lemma: v.v, kind: "v", tense: t.id, p: i})); });
      if (!ok) return;
      add(v.v, {lemma: v.v, kind: "inf"});
      add(gerund(v), {lemma: v.v, kind: "ger"});
      const pp = C.participle(v); ["", "a", "os", "as"].forEach(e => add(pp.replace(/o$/, "") + (e ? e : "o"), {lemma: v.v, kind: "pp"}));
      add(impTu(v), {lemma: v.v, kind: "imp", p: 1});
      add(v.v.slice(0, -1) + "d", {lemma: v.v, kind: "imp", p: 4});
      if (v.extra) v.extra.split(" ").forEach(f => add(f, {lemma: v.v, kind: "form"}));
    });
  }
  // --- describing a reading ---
  function verbGloss(l) { const v = VERBS[l]; return v ? v.en : ""; }
  function describe(r) {
    if (r.kind === "v") return TN[r.tense] + ", " + PERS[r.p];
    if (r.kind === "inf") return "infinitive";
    if (r.kind === "ger") return "gerund (-ing form)";
    if (r.kind === "pp") return "past participle";
    if (r.kind === "imp") return "command, " + PERS[r.p];
    return "form";
  }
  function verbReadings(f) { if (!VF) buildVF(); return VF[f] || []; }
  const CLIT = ["melo", "mela", "melos", "melas", "telo", "tela", "telos", "telas", "selo", "sela", "selos", "selas", "noslo", "nosla", "noslos", "noslas", "me", "te", "se", "nos", "os", "lo", "la", "los", "las", "le", "les"];
  function nominal(t) {
    const out = [];
    const c = s => { if (s && s !== t) out.push(s); };
    if (/es$/.test(t)) { const s = t.slice(0, -2); c(s); if (/c$/.test(s)) c(s.slice(0, -1) + "z"); c(accentLast(s)); }
    if (/s$/.test(t)) c(t.slice(0, -1));
    if (/es$/.test(t)) c(stripOneAccent(t.slice(0, -2)));
    [["as", "o"], ["as", "os"], ["as", "a"], ["a", "o"], ["os", "o"], ["oras", "or"], ["ora", "or"], ["onas", "ón"], ["ona", "ón"], ["esas", "és"], ["esa", "és"], ["ísimo", "o"], ["ísima", "o"], ["ísimos", "o"], ["ísimas", "o"], ["ito", "o"], ["ita", "a"], ["itos", "o"], ["itas", "a"], ["cito", ""], ["cita", ""]].forEach(([a, b]) => { if (t.endsWith(a) && t.length >= a.length + 2) { const s = t.slice(0, -a.length) + b; c(s); c(s + "o"); c(s + "e"); } });
    if (/as?$/.test(t)) { const s = t.replace(/as?$/, ""); c(s); c(accentLast(s)); }
    if (/mente$/.test(t)) { const s = t.slice(0, -5); c(s); c(s.replace(/a$/, "o")); }
    return out;
  }
  function accentLast(s) { const m = /^(.*)([aeiou])([nsr]?)$/.exec(s); return m ? m[1] + ACC[m[2]] + m[3] : s; }
  function stripOneAccent(s) { return s.replace(/[áéíóú]/, ch => deacc(ch)); }
  // Main entry: returns [{lemma, gloss, info}] for a token
  function analyze(word) {
    loadData();
    const t = lower(String(word).replace(/^[^a-záéíóúüñàèç]+|[^a-záéíóúüñàèç]+$/gi, ""));
    if (!t) return [];
    const res = [], seen = new Set();
    const push = (lemma, gloss, info) => { const k = lemma + "|" + info; if (seen.has(k) || !gloss) return; seen.add(k); res.push({lemma, gloss, info}); };
    const tryWord = (w, info) => { if (W[w]) push(w, W[w], info || ""); };
    const disp = l => (VERBS[l] && VERBS[l].disp) || l;
    const tryVerb = (f, extra) => verbReadings(f).forEach(r => push(disp(r.lemma), verbGloss(r.lemma), describe(r) + (extra || "")));
    tryWord(t); tryVerb(t);
    if (NAMES[t]) push(word, NAMES[t], "name");
    if (!res.length) {
      for (const cl of CLIT) {
        if (t.length > cl.length + 1 && t.endsWith(cl)) {
          const base = t.slice(0, -cl.length), plain = stripOneAccent(base);
          const extra = " + " + cl.replace(/^(me|te|se|nos)(lo|la|los|las)$/, "$1 + $2");
          [base, plain].concat(cl === "nos" ? [plain + "s"] : []).forEach(b => verbReadings(b).filter(r => r.kind === "inf" || r.kind === "ger" || r.kind === "imp" || (r.kind === "v" && r.tense === "subj")).forEach(r => push(disp(r.lemma), verbGloss(r.lemma), describe(r) + extra)));
          if (res.length) break;
        }
      }
    }
    if (!res.length) nominal(t).forEach(c => tryWord(c, c === t.slice(0, -1) || c === t.slice(0, -2) ? "plural or form of " + c : "form of " + c));
    if (!res.length) { const f = fold(t); Object.keys(W).some(k => { if (fold(k) === f) { push(k, W[k], ""); return true; } return false; }); if (!res.length) { if (!VF) buildVF(); Object.keys(VF).some(k => { if (fold(k) === f) { tryVerb(k); return true; } return false; }); } }
    if (!res.length && t.includes("-")) t.split("-").filter(Boolean).forEach(p => analyze(p).forEach(r => push(r.lemma, r.gloss, r.info)));
    return res;
  }
  function verbOf(lemma) { loadData(); lemma = lower(lemma).replace(/ír$/, "ir"); return VERBS[lemma] || null; }
  function forms(lemma) {
    const v = verbOf(lemma); if (!v) return null; const C = VB();
    const out = {lemma: v.disp || v.v, en: v.en, tenses: {}, ger: gerund(v), pp: C.participle(v), imp: impTu(v), impVos: v.v.slice(0, -1) + "d"};
    C.tenses.forEach(t => { out.tenses[t.id] = C.conj(v, t.id); });
    return out;
  }
  function stats() { loadData(); if (!VF) buildVF(); return {words: Object.keys(W).length, verbs: Object.keys(VERBS).length, forms: Object.keys(VF).length, names: Object.keys(NAMES).length}; }
  window.PIQUE_DICT_CORE = {analyze, addSeed, addWord, addVerb, verbOf, forms, stats, describe, persons: PERS, tenseNames: TN, reset() { ready = false; VF = null; }};
})();
