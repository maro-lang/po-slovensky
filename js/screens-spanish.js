/*
 * screens-spanish.js — Spanish course for Slovak speakers (module "spanish",
 * version 0.10.0).
 *
 * Every text of these screens is Slovak (AppTextSk), whatever the app's base
 * language is: the course is for people who speak Slovak. The header and the
 * bottom bar are shared with the rest of the app and stay in the base language.
 * Spanish phrases are read aloud with a Spanish voice (AppSpeech.speakSpanish).
 *
 * Addresses (after #/module/spanish):
 *   (nothing)                   -> main page: progress bar and the course parts
 *   lessons                     -> list of the A1 lessons
 *   lessons-a2                  -> list of the A2 lessons (0.12.0)
 *   lesson/<unitId>             -> one lesson: phrases, grammar, tip
 *   lesson/<unitId>/practice    -> the lesson's exercises (shared quiz)
 *   vocab/…                     -> vocabulary A1 (0.10.1, screens-spanish-vocab.js)
 *   vocab-a2/…                  -> vocabulary A2 (0.12.1, same screens, level A2)
 *   exam-a2/…                   -> A2 mock tests (0.12.3), EXAM_PROFILE_A2
 *   lessons-b1                  -> list of the B1 lessons (0.14.0)
 *   vocab-b1/…                  -> vocabulary B1 (0.14.1, same screens, level B1)
 *   exam-b1/…                   -> B1 mock tests (0.14.2), EXAM_PROFILE_B1
 *   pron/…                      -> pronunciation (0.10.2, screens-spanish-pron.js)
 *   exam/…                      -> A1 mock test (0.10.3), drawn by the shared
 *                                  exam screens (screens-exam.js) with EXAM_PROFILE
 *
 * Levels (0.12.0): the course has A1 and A2, and B1 since 0.14.0. The main
 * page shows one bar and one list of parts per level. A2 vocabulary since
 * 0.12.1; the three A2 mock tests since 0.12.3 (exam-a2/…, the same exam
 * screens with EXAM_PROFILE_A2). B1 lessons since 0.14.0, B1 vocabulary
 * since 0.14.1, the three B1 mock tests since 0.14.2 (EXAM_PROFILE_B1).
 *
 * Progress: each lesson is a section "es-lesson:<unitId>" (and, since 0.10.1,
 * each vocabulary deck a section "es-deck:<deckId>", and since 0.10.2 each
 * pronunciation topic a section "es-pron:<topicId>") in
 * progress.completed (marked with the button or by swiping every exercise as
 * understood). The course has its own A1 bar; the Slovak A1/A2/B1 bars on the
 * home screen do not count these sections (see progress.js).
 *
 * Depends on: data/spanish-lessons-a1.js (AppData.spanish), i18n-sk.js
 * (AppTextSk), ui.js, speech.js, screens.js (AppScreens.parts), quiz.js,
 * exercise-marks.js (AppMarks), progress.js (AppProgress) and, for the mock
 * test, data/spanish-exam-a1.js and screens-exam.js (AppExamEngine).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppTextSk.t;

  // ===== Configuration =====

  // The levels of the course, in the order of the main page (A2 since 0.12.0,
  // B1 since 0.14.0).
  const LEVELS = ["A1", "A2", "B1"];

  // The parts of the course on the main page, grouped by level. `ready` parts
  // open their own page; the others show "Pripravujeme" (coming soon) until
  // their stage is built. The A1 ids stay as they were (addresses and tests).
  const PARTS = [
    // Pronunciation first: it is the most basic thing to learn (0.13.0, as in the Slovak course).
    { id: "pron", level: "A1", symbol: "ñ", titleKey: "spanish.pron", subtitleKey: "spanish.pronSub", ready: true },
    { id: "lessons", level: "A1", symbol: "A1", titleKey: "spanish.lessons", subtitleKey: "spanish.lessonsSub", ready: true },
    { id: "vocab", level: "A1", symbol: "abc", titleKey: "spanish.vocab", subtitleKey: "spanish.vocabSub", ready: true },
    { id: "exam", level: "A1", symbol: "✓", titleKey: "spanish.exam", subtitleKey: "spanish.examSub", ready: true },
    { id: "lessons-a2", level: "A2", symbol: "A2", titleKey: "spanish.lessonsA2", subtitleKey: "spanish.lessonsA2Sub", ready: true },
    { id: "vocab-a2", level: "A2", symbol: "abc", titleKey: "spanish.vocabA2", subtitleKey: "spanish.vocabA2Sub", ready: true },
    { id: "exam-a2", level: "A2", symbol: "✓", titleKey: "spanish.examA2", subtitleKey: "spanish.examA2Sub", ready: true },
    // B1: lessons (0.14.0), vocabulary (0.14.1) and mock tests (0.14.2).
    { id: "lessons-b1", level: "B1", symbol: "B1", titleKey: "spanish.lessonsB1", subtitleKey: "spanish.lessonsB1Sub", ready: true },
    { id: "vocab-b1", level: "B1", symbol: "abc", titleKey: "spanish.vocabB1", subtitleKey: "spanish.vocabB1Sub", ready: true },
    { id: "exam-b1", level: "B1", symbol: "✓", titleKey: "spanish.examB1", subtitleKey: "spanish.examB1Sub", ready: true }
  ];

  // Address of the lesson list of each level.
  const LESSON_LIST_ROUTE = { A1: "module/spanish/lessons", A2: "module/spanish/lessons-a2", B1: "module/spanish/lessons-b1" };

  // Title of the lesson list of each level (used by the list page and the
  // "coming soon" page).
  const LESSON_LIST_TITLE = { A1: "spanish.lessons", A2: "spanish.lessonsA2", B1: "spanish.lessonsB1" };

  // How the shared exam screens (screens-exam.js) draw the Spanish mock test:
  // Slovak texts, Spanish voice, its own addresses and its own results, kept
  // apart from the Slovak exams (progress.esExams, no progress.lastExam).
  const EXAM_PROFILE = {
    text: t,
    lang: function () { return "sk"; },                       // instructions and checklists are { sk }
    tests: function () { return examTests("A1"); },
    passPercent: function () { return 60; },                    // DELE A1: 30 of 50 points per group
    levels: ["A1"],
    base: "module/spanish/exam",
    homeRoute: "module/spanish",
    speak: function (text) { AppSpeech.speakSpanish(text); },
    speakLines: function (lines) { AppSpeech.speakLinesSpanish(lines); },
    resultsKey: "esExams",
    updatesLastExam: false,
    writingLang: "es",
    notice: function () { return voiceNotice(); },              // warning when the phone has no Spanish voice
    moreSoon: false                                             // the course has all its tests (0.12.4)
  };

  // The A2 mock tests (0.12.3): the same as A1, with their own tests, address
  // and level texts. Keys listed in A2_TEXT_KEYS are read as "<key>.A2"
  // ("exam.title" -> "exam.title.A2"), so the start page speaks of DELE A2.
  const A2_TEXT_KEYS = ["exam.title", "exam.realTitle", "exam.realBody", "exam.passNote"];
  const EXAM_PROFILE_A2 = Object.assign({}, EXAM_PROFILE, {
    text: function (key, fillIns) { return t(A2_TEXT_KEYS.indexOf(key) >= 0 ? key + ".A2" : key, fillIns); },
    tests: function () { return examTests("A2"); },
    levels: ["A2"],
    base: "module/spanish/exam-a2"
  });

  // The B1 mock tests (0.14.2): the same again, with the B1 tests, address and
  // level texts ("exam.title" -> "exam.title.B1", and so on).
  const EXAM_PROFILE_B1 = Object.assign({}, EXAM_PROFILE, {
    text: function (key, fillIns) { return t(A2_TEXT_KEYS.indexOf(key) >= 0 ? key + ".B1" : key, fillIns); },
    tests: function () { return examTests("B1"); },
    levels: ["B1"],
    base: "module/spanish/exam-b1"
  });

  /** The mock tests of one level (data/spanish-exam-a1.js, -a2.js and -b1.js). */
  function examTests(level) {
    const all = (window.AppData.spanish && AppData.spanish.EXAM_TESTS) || [];
    return all.filter(function (test) { return test.level === level; });
  }

  // ===== Helpers =====

  /** The lessons of one level, or of every level when `level` is not given. */
  function units(level) {
    const all = AppData.spanish.UNITS;
    return level ? all.filter(function (unit) { return unit.level === level; }) : all;
  }

  function findUnit(unitId) {
    return units().find(function (unit) { return unit.id === unitId; });
  }

  function sectionKey(unit) {
    return "es-lesson:" + unit.id;
  }

  /**
   * The sections of one level of the course. A1: its lessons, its vocabulary
   * decks (0.10.1) and the pronunciation topics (0.10.2). A2: its lessons
   * (0.12.0) and its vocabulary decks (0.12.1). B1: its lessons (0.14.0) and
   * its vocabulary decks (0.14.1).
   */
  function courseSections(level) {
    const lessonKeys = units(level).map(sectionKey);
    const deckKeys = levelDecks(level).map(function (deck) { return "es-deck:" + deck.id; });
    if (level !== "A1") return lessonKeys.concat(deckKeys);
    const sounds = AppData.spanish.PRONUNCIATION || [];
    return lessonKeys.concat(deckKeys).concat(sounds.map(function (topic) { return "es-pron:" + topic.id; }));
  }

  /** The vocabulary decks of one level. */
  function levelDecks(level) {
    return (AppData.spanish.DECKS || []).filter(function (deck) { return deck.level === level; });
  }

  /**
   * { done, total, percent } of one level (A1 when not given, as the
   * friends' table and the tests have always read it).
   */
  function courseStats(data, level) {
    const sections = courseSections(level || "A1");
    const done = sections.filter(function (key) { return AppProgress.isCompleted(data, key); }).length;
    return { done: done, total: sections.length, percent: sections.length ? Math.round((done / sections.length) * 100) : null };
  }

  /** A row in a list of phrases: Spanish on top, Slovak below; tapping it reads the Spanish. */
  function phraseRow(phrase) {
    return el("li", {}, [
      el("button", { className: "phrase-row phrase-row--button", type: "button", onClick: function () { AppSpeech.speakSpanish(phrase.es); } }, [
        el("span", { className: "phrase-row__text" }, [
          el("span", { className: "phrase-row__sk", lang: "es" }, [phrase.es]),
          el("span", { className: "muted small", lang: "sk" }, [phrase.sk])
        ]),
        el("span", { className: "speak-btn", "aria-hidden": "true" }, [icon("speaker")])
      ])
    ]);
  }

  /**
   * Place for the warning shown when the phone has no Spanish voice (the
   * phrases would be silent). The voice list can load a moment after the
   * screen is drawn, so the place is filled now and again when it loads
   * (see the listener at the end of this file).
   */
  function voiceNotice() {
    const slot = el("div", { "data-es-voice-slot": "" });
    fillVoiceSlot(slot);
    return slot;
  }

  /** Shows or hides the warning inside one place made by voiceNotice(). */
  function fillVoiceSlot(slot) {
    const status = AppSpeech.getSpanishStatus();
    const missing = status === "no-voice" || status === "unsupported";
    slot.replaceChildren(missing
      ? el("p", { className: "notice", lang: "sk", "data-es-voice": status }, [t("spanish.voiceMissing")])
      : "");
  }

  // ===== Main page =====

  function mainPage(container, context) {
    const parts = AppScreens.parts;
    const data = context.getData();
    /** One row of the list of parts. */
    function partRow(part) {
      const decks = levelDecks(part.level);
      const fillIns = part.id === "lessons" || part.id === "lessons-a2" || part.id === "lessons-b1" ? { count: units(part.level).length }
        : part.id === "vocab" || part.id === "vocab-a2" || part.id === "vocab-b1" ? { count: decks.reduce(function (sum, deck) { return sum + deck.cards.length; }, 0), decks: decks.length }
        : part.id === "pron" ? { count: (AppData.spanish.PRONUNCIATION || []).length }
        : null;
      const subtitle = t(part.subtitleKey, fillIns);
      return el("li", {}, [
        el("button", { className: "list-row", "data-es-part": part.id, onClick: function () { context.navigate("module/spanish/" + part.id); } }, [
          el("span", { className: "chip", "aria-hidden": "true" }, [part.symbol]),
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [t(part.titleKey)]),
            el("span", { className: "list-row__subtitle" }, [subtitle])
          ]),
          part.ready ? null : el("span", { className: "pill" }, [t("spanish.soon")]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    }

    // One bar per level, then the parts of each level under its own label.
    const bars = LEVELS.map(function (level) {
      const stats = courseStats(data, level);
      return AppProgress.bar(level, stats.percent, stats.percent + " % (" + stats.done + "/" + stats.total + ")");
    });
    const partLists = [];
    LEVELS.forEach(function (level) {
      partLists.push(
        parts.sectionLabel(t("spanish.level", { level: level })),
        el("ul", { className: "card list", "data-es-level": level }, PARTS.filter(function (part) { return part.level === level; }).map(partRow))
      );
    });
    container.append(
      // When this page is the home screen (Spanish course chosen), it has no back arrow.
      parts.buildHeader(t("spanish.title"), AppText.getLanguage() === "sk" ? null : "home", context),
      el("section", { className: "content", lang: "sk" }, [
        el("p", { className: "muted" }, [t("spanish.intro")]),
        voiceNotice(),
        parts.sectionLabel(t("spanish.progress")),
        el("div", { className: "card field", "data-es-progress": String(courseStats(data, "A1").done) }, [
          el("div", { className: "level-bars" }, bars)
        ])
      ].concat(partLists)),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== "Coming soon" page for the parts still to build =====

  function soonPage(container, context, part) {
    const parts = AppScreens.parts;
    container.append(
      parts.buildHeader(t(part.titleKey), "module/spanish", context),
      el("section", { className: "content module-page", lang: "sk" }, [
        el("div", { className: "chip chip--large", "aria-hidden": "true" }, [part.symbol]),
        el("h2", {}, [t("spanish.soonTitle")]),
        el("p", {}, [t("spanish.soonBody")]),
        // Meanwhile, the lessons of the same level.
        el("button", { className: "btn btn--block", onClick: function () { context.navigate(LESSON_LIST_ROUTE[part.level]); } },
          [icon("play"), t(LESSON_LIST_TITLE[part.level])])
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Lesson list =====

  function lessonListPage(container, context, level) {
    const parts = AppScreens.parts;
    const data = context.getData();

    const rows = units(level).map(function (unit) {
      const best = context.getBestResult("es-lesson-" + unit.id);
      const understood = AppMarks.shortCount(data, sectionKey(unit), t);
      const subtitle = unit.title.sk
        + (best ? " · " + t("common.bestScore", { correct: best.correct, total: best.total }) : "")
        + (understood ? " · " + understood : "");
      return el("li", {}, [
        el("button", {
          className: "list-row" + AppProgress.doneClass(data, sectionKey(unit)),
          "data-es-unit": unit.id,
          onClick: function () { context.navigate("module/spanish/lesson/" + unit.id); }
        }, [
          el("span", { className: "chip" + (best ? " chip--done" : "") }, [String(unit.number)]),
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title", lang: "es" }, [unit.title.es]),
            el("span", { className: "list-row__subtitle" }, [subtitle])
          ]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    });

    container.append(
      parts.buildHeader(t(LESSON_LIST_TITLE[level]), "module/spanish", context),
      el("section", { className: "content", lang: "sk" }, [
        voiceNotice(),
        el("ul", { className: "card list", "data-es-lessons": level }, rows),
        el("p", { className: "muted small note" }, [t("spanish.lessonsHint")])
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== One lesson =====

  function lessonPage(container, context, unit) {
    const parts = AppScreens.parts;

    const content = [
      el("p", { className: "muted" }, [unit.intro.sk]),
      parts.sectionLabel(t("spanish.phrases")),
      el("ul", { className: "card list" }, unit.phrases.map(phraseRow))
    ];

    if (unit.grammar) {
      content.push(
        parts.sectionLabel(unit.grammar.title.sk),
        el("div", { className: "card" }, [el("table", { className: "table" }, [
          el("tbody", {}, unit.grammar.rows.map(function (row) {
            return el("tr", { onClick: function () { AppSpeech.speakSpanish(row.es); } }, [
              el("td", { className: "sk-cell", lang: "es" }, [row.es]),
              el("td", { className: "muted" }, [row.sk])
            ]);
          }))
        ])])
      );
    }

    if (unit.note) {
      content.push(parts.sectionLabel(t("spanish.tip")), el("div", { className: "card field" }, [el("p", {}, [unit.note.sk])]));
    }

    content.push(el("button", {
      className: "btn btn--block",
      onClick: function () { context.navigate("module/spanish/lesson/" + unit.id + "/practice"); }
    }, [icon("play"), t("spanish.practice")]));
    content.push(AppMarks.countLine(context.getData(), sectionKey(unit), t));
    content.push(AppProgress.completeButton(context, sectionKey(unit), null, t));

    container.append(
      parts.buildHeader((unit.level === "A1" ? "" : unit.level + " · ") + t("spanish.unit", { n: unit.number }) + " · " + unit.title.es,
        LESSON_LIST_ROUTE[unit.level] || LESSON_LIST_ROUTE.A1, context),
      el("section", { className: "content", lang: "sk" }, [voiceNotice()].concat(content)),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Practice =====

  /**
   * Turns a lesson's exercises into quiz questions. The quiz's fields named
   * "sk…" hold the language being learned, here Spanish (see quiz.js).
   */
  function buildQuestions(unit) {
    return unit.exercises.map(function (exercise, index) {
      const question = { answerIndex: exercise.answer, markKey: AppMarks.exerciseKey(sectionKey(unit), index) };

      if (exercise.type === "meaning") {
        question.prompt = t("spanish.whatMeans");
        question.skText = exercise.es;
        question.options = exercise.options;
        question.afterAnswer = { sk: exercise.es, text: exercise.options[exercise.answer] };
      } else if (exercise.type === "listen") {
        question.prompt = t("spanish.listenChoose");
        question.audioText = exercise.es;
        question.options = exercise.options;
        question.afterAnswer = { sk: exercise.es, text: exercise.options[exercise.answer] };
      } else if (exercise.type === "fill") {
        question.prompt = t("spanish.complete");
        question.skText = exercise.es;
        question.options = exercise.options;
        question.slovakOptions = true; // the options are in the language being learned
        question.afterAnswer = { sk: exercise.es.replace("___", exercise.options[exercise.answer]), text: "" };
      } else {
        // "say": a Slovak prompt, Spanish options.
        question.prompt = exercise.prompt.sk;
        question.options = exercise.options;
        question.slovakOptions = true;
        question.afterAnswer = { sk: exercise.options[exercise.answer], text: "" };
      }
      return question;
    });
  }

  // ===== Router for this module =====

  function route(container, context, subParts) {
    const page = subParts[0];

    if (page === "lessons") { lessonListPage(container, context, "A1"); return; }
    if (page === "lessons-a2") { lessonListPage(container, context, "A2"); return; }
    if (page === "lessons-b1") { lessonListPage(container, context, "B1"); return; }
    if (page === "vocab" && window.AppSpanishVocab) { AppSpanishVocab.route(container, context, subParts.slice(1), "A1"); return; }
    if (page === "vocab-a2" && window.AppSpanishVocab) { AppSpanishVocab.route(container, context, subParts.slice(1), "A2"); return; }
    if (page === "vocab-b1" && window.AppSpanishVocab) { AppSpanishVocab.route(container, context, subParts.slice(1), "B1"); return; }
    if (page === "pron" && window.AppSpanishPron) { AppSpanishPron.route(container, context, subParts.slice(1)); return; }
    if (page === "exam" && window.AppExamEngine) { AppExamEngine.route(container, context, subParts.slice(1), EXAM_PROFILE); return; }
    if (page === "exam-a2" && window.AppExamEngine) { AppExamEngine.route(container, context, subParts.slice(1), EXAM_PROFILE_A2); return; }
    if (page === "exam-b1" && window.AppExamEngine) { AppExamEngine.route(container, context, subParts.slice(1), EXAM_PROFILE_B1); return; }

    if (page === "lesson") {
      const unit = findUnit(subParts[1]);
      if (unit && subParts[2] === "practice") {
        AppQuiz.start(container, context, {
          title: unit.title.es,
          backRoute: "module/spanish/lesson/" + unit.id,
          resultKey: "es-lesson-" + unit.id,
          sectionKey: sectionKey(unit),
          questions: buildQuestions(unit),
          text: t,
          speak: AppSpeech.speakSpanish
        });
        return;
      }
      if (unit) { lessonPage(container, context, unit); return; }
    }

    const part = PARTS.find(function (item) { return item.id === page; });
    if (part && !part.ready) { soonPage(container, context, part); return; }

    mainPage(container, context);
  }

  window.AppModuleScreens = window.AppModuleScreens || {};
  window.AppModuleScreens.spanish = route;

  // When the voice list finishes loading, update the warning on the screen shown now.
  AppSpeech.onStatusChange(function () {
    document.querySelectorAll("[data-es-voice-slot]").forEach(fillVoiceSlot);
  });

  // Shared with the tests.
  // voiceNotice is shared since 0.10.4: vocabulary, pronunciation and the mock
  // test show the same "no Spanish voice" warning as the lessons.
  window.AppSpanishCourse = { courseStats: courseStats, buildQuestions: buildQuestions, voiceNotice: voiceNotice };
})();
