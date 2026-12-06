/*
 * i18n-sk.js — Slovak interface texts for the Spanish course (module
 * "spanish", version 0.10.0).
 *
 * Why a separate file: the rest of the app is shown in the learner's base
 * language (Spanish or English, see i18n.js), but the Spanish course is for
 * people who speak Slovak, so its screens are always in Slovak, whatever the
 * base language is. Slovak is not offered as a base language, so these texts
 * are kept apart from i18n.js on purpose.
 *
 * How to use:
 *   AppTextSk.t("spanish.title")                  -> "Španielčina"
 *   AppTextSk.t("common.question", { n: 2, total: 8 }) -> "Otázka 2 z 8"
 * The shared screens (quiz.js, exercise-marks.js, progress.js) accept this
 * function as their text source, so their buttons appear in Slovak too.
 *
 * A missing key returns the key itself (never a Spanish or English text),
 * so a gap is easy to spot and the tests can find it.
 *
 * The learner is addressed with "vy", as in Slovak textbooks.
 *
 * Depends on: nothing.
 */

(function () {
  "use strict";

  // ===== Texts =====

  const TEXTS = {
    // --- Shared by the quiz, the marks and the "completed" button ---
    "common.listen": "Vypočuť",
    "common.question": "Otázka {n} z {total}",
    "common.correct": "Správne!",
    "common.incorrect": "Nesprávne. Správna odpoveď: {answer}",
    "common.next": "Ďalej",
    "common.finish": "Zobraziť výsledok",
    "common.score": "{correct} z {total} správne",
    "common.pointsEarned": "+{points} bodov",
    "common.back": "Späť",
    "common.retry": "Znova",
    "common.bestScore": "Najlepší výsledok: {correct} z {total}",

    "marks.count": "Pochopené cvičenia: {done} z {total}",
    "marks.short": "{done}/{total} pochopených",
    "marks.hint": "→ Keď cvičeniu rozumiete, posuňte rámček doprava.",
    "marks.hintMarked": "✓ Pochopené. Posunutím doľava značku zrušíte.",
    "marks.boxLabel": "Cvičenie. Posunutím doprava ho označíte ako pochopené, doľava značku zrušíte.",
    "marks.sectionComplete": "Všetkým cvičeniam rozumiete: lekcia je označená ako dokončená.",

    "progress.markCompleted": "Označiť ako dokončené",
    "progress.completed": "✓ Dokončené (ťuknutím zrušíte)",

    // --- Main page of the course ---
    "spanish.title": "Španielčina",
    "spanish.intro": "Kurz španielčiny pre Slovákov, úroveň A1. Učíme neutrálnu latinskoamerickú španielčinu: tú a ustedes, bez vosotros. Ak sa v Španielsku používa iné slovo, je uvedené v zátvorke so skratkou „Šp.“.",
    "spanish.progress": "Váš pokrok",
    "spanish.parts": "Časti kurzu",
    "spanish.lessons": "Lekcie A1",
    "spanish.lessonsSub": "{count} lekcií s frázami, gramatikou a cvičeniami",
    "spanish.vocab": "Slovná zásoba",
    "spanish.vocabSub": "{count} slov v {decks} balíčkoch, s opakovaním",
    "spanish.pron": "Výslovnosť",
    "spanish.pronSub": "{count} tém so zvukmi a počúvaním",
    "spanish.exam": "Skúška A1",
    "spanish.examSub": "Cvičný test s časom",
    "spanish.soon": "čoskoro",
    "spanish.soonTitle": "Pripravujeme",
    "spanish.soonBody": "Túto časť kurzu pripravujeme. Medzitým môžete robiť lekcie A1.",
    "spanish.voiceMissing": "V tomto zariadení chýba španielsky hlas, preto frázy nebudete počuť. Stiahnite si ho v nastaveniach telefónu, v časti o prevode textu na reč.",

    // --- Lessons ---
    "spanish.lessonsHint": "Keď lekciu dokončíte, označte ju ako dokončenú: posunie to váš ukazovateľ pokroku.",
    "spanish.unit": "Lekcia {n}",
    "spanish.phrases": "Frázy (ťuknutím si ich vypočujete)",
    "spanish.tip": "Dobré vedieť",
    "spanish.practice": "Precvičiť lekciu",
    "spanish.whatMeans": "Čo to znamená?",
    "spanish.complete": "Doplňte vetu",
    "spanish.listenChoose": "Vypočujte si a vyberte",

    // --- Vocabulary (0.10.1) ---
    "vocab.title": "Slovná zásoba A1",
    "vocab.intro": "Uvidíte slovo po slovensky. Spomeňte si na španielske, potom si ho ukážte a ohodnoťte, ako ste ho vedeli: aplikácia vám slovo pripomenie práve vtedy, keď ho začnete zabúdať.",
    "vocab.reviewToday": "Opakovať dnes ({count})",
    "vocab.nothingToday": "Dnes nemáte čo opakovať. Otvorte balíček a naučte sa nové slová.",
    "vocab.newLimit": "Nové slová na dnes: {count} (najviac {limit} denne pri spoločnom opakovaní; v balíčku sa môžete naučiť všetky).",
    "vocab.decks": "Balíčky",
    "vocab.stats": "{due} na opakovanie · {fresh} nových · {learned} naučených",
    "vocab.cards": "Slová (ťuknutím si vypočujete španielčinu)",
    "vocab.study": "Učiť sa balíček",
    "vocab.studyAll": "Zopakovať celý balíček",
    "vocab.sessionTitle": "Opakovanie",
    "vocab.left": "Zostáva: {count}",
    "vocab.show": "Ukázať po španielsky",
    "vocab.again": "Nevedel(a) som",
    "vocab.hard": "Ťažké",
    "vocab.known": "Vedel(a) som",
    "vocab.finished": "Hotovo! Zopakovali ste {count} kartičiek.",
    "vocab.deckDone": "Všetky slová balíčka ste už videli: balíček je označený ako dokončený.",

    // --- Pronunciation (0.10.2) ---
    "pron.title": "Výslovnosť",
    "pron.intro": "Ťuknite na slovo a vypočujte si ho. Pod slovom je jeho význam a ako znie, napísané po slovensky. Keď tému zvládnete, označte ju ako dokončenú.",
    "pron.soundsLike": "znie ako: {sounds}",
    "pron.practice": "Precvičiť počúvanie",
    "pron.practiceTitle": "Počúvanie",
    "pron.listenChoose": "Vypočujte si slovo a vyberte, ako sa píše"
  };

  // ===== Functions =====

  /**
   * Returns the Slovak text for a key, with {name} placeholders filled in
   * from `fillIns`. A missing key returns the key itself.
   */
  function t(key, fillIns) {
    const text = TEXTS[key] || key;
    if (!fillIns) return text;
    return text.replace(/\{(\w+)\}/g, function (wholeMatch, name) {
      return name in fillIns ? String(fillIns[name]) : wholeMatch;
    });
  }

  // ===== Public interface =====

  window.AppTextSk = {
    t: t,
    keys: function () { return Object.keys(TEXTS); } // used by the tests
  };
})();
