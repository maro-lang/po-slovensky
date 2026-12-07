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
 *   "{count:kartičku|kartičky|kartičiek}" -> the noun form that goes with the
 *   number in `count` (Slovak: 1 / 2-4 / 0 and 5+), since 0.10.4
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
    "common.pointsEarned": "+{points} {points:bod|body|bodov}",
    "common.back": "Späť",
    "common.retry": "Znova",
    "common.bestScore": "Najlepší výsledok: {correct} z {total}",

    "marks.count": "Pochopené cvičenia: {done} z {total}",
    "marks.short": "{done}/{total} pochopených",
    "marks.hint": "→ Správnou odpoveďou sa cvičenie označí ako pochopené. Označiť ho môžete aj posunutím rámčeka doprava.",
    "marks.hintMarked": "✓ Pochopené. Posunutím doľava značku zrušíte.",
    "marks.boxLabel": "Cvičenie. Posunutím doprava ho označíte ako pochopené, doľava značku zrušíte.",
    "marks.sectionComplete": "Všetkým cvičeniam rozumiete: lekcia je označená ako dokončená.",

    "progress.markCompleted": "Označiť ako dokončené",
    "progress.completed": "✓ Dokončené (ťuknutím zrušíte)",

    // --- Main page of the course ---
    "spanish.title": "Španielčina",
    "spanish.intro": "Kurz španielčiny pre Slovákov, úrovne A1, A2 a B1. Učíme neutrálnu latinskoamerickú španielčinu: tú a ustedes, bez vosotros. Ak sa v Španielsku používa iné slovo, je uvedené v zátvorke so skratkou „Šp.“.",
    "spanish.progress": "Váš pokrok",
    "spanish.lessons": "Lekcie A1",
    "spanish.lessonsSub": "{count} lekcií s frázami, gramatikou a cvičeniami",
    "spanish.vocab": "Slovná zásoba A1",
    "spanish.vocabSub": "{count} slov v {decks} balíčkoch, s opakovaním",
    "spanish.pron": "Výslovnosť",
    "spanish.pronSub": "{count} tém so zvukmi a počúvaním",
    "spanish.exam": "Skúška A1",
    "spanish.examSub": "Tri cvičné testy podľa DELE A1, s časom",
    "spanish.soon": "čoskoro",
    "spanish.soonTitle": "Pripravujeme",
    "spanish.soonBody": "Túto časť kurzu pripravujeme. Medzitým môžete robiť lekcie.",
    // Level A2 (0.12.0)
    "spanish.level": "Úroveň {level}",
    "spanish.lessonsA2": "Lekcie A2",
    "spanish.lessonsA2Sub": "{count} lekcií: minulé časy, porovnávanie, rozkazovací spôsob a budúci čas",
    "spanish.vocabA2": "Slovná zásoba A2",
    "spanish.vocabA2Sub": "{count} slov v {decks} balíčkoch, s opakovaním",
    "spanish.examA2": "Skúška A2",
    "spanish.examA2Sub": "Tri cvičné testy podľa DELE A2, s časom",
    "spanish.lessonsB1": "Lekcie B1",
    "spanish.lessonsB1Sub": "{count} lekcií: konjunktív, podmieňovací spôsob, predminulý čas a nepriama reč",
    "spanish.vocabB1": "Slovná zásoba B1",
    "spanish.vocabB1Sub": "{count} slov v {decks} balíčkoch, s opakovaním",
    "spanish.examB1": "Skúška B1",
    "spanish.examB1Sub": "Tri cvičné testy podľa DELE B1, s časom",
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
    "vocab.titleA2": "Slovná zásoba A2",
    "vocab.titleB1": "Slovná zásoba B1",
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
    "vocab.finished": "Hotovo! Zopakovali ste {count} {count:kartičku|kartičky|kartičiek}.",
    "vocab.deckDone": "Všetky slová balíčka ste už videli: balíček je označený ako dokončený.",

    // --- Pronunciation (0.10.2) ---
    "pron.title": "Výslovnosť",
    "pron.intro": "Ťuknite na slovo a vypočujte si ho. Pod slovom je jeho význam a ako znie, napísané po slovensky. Keď tému zvládnete, označte ju ako dokončenú.",
    "pron.soundsLike": "znie ako: {sounds}",
    "pron.practice": "Precvičiť počúvanie",
    "pron.practiceTitle": "Počúvanie",
    "pron.listenChoose": "Vypočujte si slovo a vyberte, ako sa píše",

    // --- A1 mock test (0.10.3), shown by the shared exam screens (screens-exam.js) ---
    "exam.title": "Skúška A1",
    "exam.realTitle": "Ako vyzerá skutočná skúška DELE A1",
    "exam.realBody": "Diplom DELE A1 udeľuje Inštitút Cervantes. Skúška má štyri časti: čítanie s porozumením (45 minút, 4 úlohy, 25 otázok), počúvanie s porozumením (25 minút, 4 úlohy, 25 otázok), písanie (25 minút, 2 úlohy: formulár a krátka správa) a ústnu časť (10 minút a 10 minút na prípravu: predstavenie sa, krátky prejav a rozhovor so skúšajúcim). Tento cvičný test má rovnaké časti, úlohy a časy.",
    "exam.passNote": "Na DELE A1 treba získať aspoň 30 z 50 bodov v každej skupine (čítanie s písaním a počúvanie s hovorením). Aplikácia preto počíta ako úspech {percent} % v každej časti.",
    "exam.tests": "Cvičné testy",
    "exam.testTitle": "Cvičný test {level} · {n}",
    "exam.levelTitle": "Úroveň {level}",
    "exam.title.A2": "Skúška A2",
    "exam.realTitle.A2": "Ako vyzerá skutočná skúška DELE A2",
    "exam.realBody.A2": "Diplom DELE A2 udeľuje Inštitút Cervantes. Skúška má štyri časti: čítanie s porozumením (60 minút, 4 úlohy, 25 otázok), počúvanie s porozumením (40 minút, 4 úlohy, 25 otázok), písanie (45 minút, 2 úlohy: odpoveď na správu, 60 – 70 slov, a krátky text, 70 – 80 slov) a ústnu časť (12 minút a 12 minút na prípravu: krátka prezentácia, opis fotografie a rozhovor so skúšajúcim). Tieto cvičné testy majú rovnaké časti, úlohy a časy. Kde sú na skutočnej skúške obrázky alebo fotografia, tu sú krátke texty alebo opis po slovensky.",
    "exam.passNote.A2": "Na DELE A2 treba získať aspoň 30 z 50 bodov v každej skupine (čítanie s písaním a počúvanie s hovorením). Aplikácia preto počíta ako úspech {percent} % v každej časti.",
    "exam.format.A2": "Formát podľa skúšky DELE A2 Inštitútu Cervantes (Especificaciones a Guía del examen DELE A2, verzia 2020).",
    "exam.title.B1": "Skúška B1",
    "exam.realTitle.B1": "Ako vyzerá skutočná skúška DELE B1",
    "exam.realBody.B1": "Diplom DELE B1 udeľuje Inštitút Cervantes. Skúška má štyri časti: čítanie s porozumením (70 minút, 5 úloh, 30 otázok), počúvanie s porozumením (40 minút, 5 úloh, 30 otázok), písanie (60 minút, 2 úlohy: odpoveď na správu, 100 – 120 slov, a text s názorom na jednu z dvoch krátkych správ, 130 – 150 slov) a ústnu časť (15 minút a 15 minút na prípravu: krátka prezentácia, rozhovor o nej, opis fotografie a rozhovor v bežnej situácii). Tieto cvičné testy majú rovnaké časti, úlohy a časy. Fotografia je tu opísaná po slovensky a v ústnej časti je jedna téma a jedna fotografia (na skutočnej skúške si vyberáte z dvoch).",
    "exam.passNote.B1": "Na DELE B1 treba získať aspoň 30 z 50 bodov v každej skupine (čítanie s písaním a počúvanie s hovorením). Aplikácia preto počíta ako úspech {percent} % v každej časti.",
    "exam.format.B1": "Formát podľa skúšky DELE B1 Inštitútu Cervantes (Cuadro de especificaciones DELE B1, 2018).",
    "exam.format.A1": "Formát podľa skúšky DELE A1 Inštitútu Cervantes (Guía del examen DELE A1, vydanie 2019, platí od apríla 2020).",
    "exam.notStarted": "Nezačatý",
    "exam.partsDone": "Hotové časti: {done} z {total}",
    "exam.moreSoon": "Ďalšie cvičné testy pribudnú neskôr.",
    "exam.testIntro": "Časti môžete robiť v ľubovoľnom poradí. Každá má svoj čas ako na skutočnej skúške.",
    "exam.parts": "Časti",
    "exam.part.reading": "Čítanie s porozumením",
    "exam.part.listening": "Počúvanie s porozumením",
    "exam.part.writing": "Písanie",
    "exam.part.speaking": "Ústna časť",
    "exam.part.grammar": "Gramatika a slovná zásoba",
    "exam.minutes": "{minutes} min",
    "exam.autoScored": "vyhodnotí sa samo",
    "exam.selfScored": "hodnotíte sa sami",
    "exam.average": "Priemer hotových častí ({done} z {total})",
    "exam.goodSign": "Ste na dobrej ceste k tejto úrovni.",
    "exam.keepGoing": "Zatiaľ to nestačí na hranicu úspechu. Zopakujte si lekcie a skúste to znova.",
    "exam.true": "Verdadero (pravda)",
    "exam.false": "Falso (nepravda)",
    "exam.listenLeft": "Vypočuť (zostáva {count}×)",
    "exam.handIn": "Odovzdať",
    "exam.timeUp": "Čas vypršal.",
    "exam.reviewReading": "Správne odpovede sú označené nazeleno.",
    "exam.reviewListening": "Správne odpovede sú nazeleno a nahrávky si teraz môžete prečítať a vypočuť bez obmedzenia.",
    "exam.backToTest": "Späť na test",
    "exam.yourText": "Váš text",
    "exam.wordCount": "{words} {words:slovo|slová|slov} (od {min} do {max})",
    "exam.model": "Vzorová odpoveď",
    "exam.selfCheckTitle": "Sebahodnotenie",
    "exam.selfCheckHint": "Porovnajte svoj text so vzorovou odpoveďou a označte, čo ste urobili dobre. Buďte k sebe úprimní: je to vaše cvičenie.",
    "exam.saveSelfCheck": "Uložiť sebahodnotenie",
    "exam.showModel": "Ukázať vzorovú odpoveď",
    "exam.startTalking": "Začať hovoriť ({time})",
    "exam.timeDone": "Čas uplynul",
    "exam.showText": "Ukázať text",
    "exam.examinerLine": "Skúšajúci, otázka {n}"
  };

  // ===== Functions =====

  /**
   * Returns the Slovak text for a key, with {name} placeholders filled in
   * from `fillIns`. A missing key returns the key itself.
   */
  function t(key, fillIns) {
    const text = TEXTS[key] || key;
    if (!fillIns) return text;
    return text
      // {name:one|few|many} -> the noun form for the number in fillIns[name]
      .replace(/\{(\w+):([^|}]+)\|([^|}]+)\|([^}]+)\}/g, function (wholeMatch, name, one, few, many) {
        return name in fillIns ? pluralForm(Number(fillIns[name]), one, few, many) : wholeMatch;
      })
      // {name} -> the value itself
      .replace(/\{(\w+)\}/g, function (wholeMatch, name) {
        return name in fillIns ? String(fillIns[name]) : wholeMatch;
      });
  }

  /**
   * Slovak nouns after a number: 1 -> "kartičku", 2 to 4 -> "kartičky",
   * 0 and 5 or more -> "kartičiek". Only the number itself counts (21 takes
   * the "many" form in Slovak: "21 kartičiek").
   */
  function pluralForm(number, one, few, many) {
    if (number === 1) return one;
    if (number >= 2 && number <= 4) return few;
    return many;
  }

  // ===== Public interface =====

  window.AppTextSk = {
    t: t,
    keys: function () { return Object.keys(TEXTS); } // used by the tests
  };
})();
