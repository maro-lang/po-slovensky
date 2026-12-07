/*
 * screens-lessons.js — Guided lessons (module "lessons").
 *
 * Addresses (after #/module/lessons):
 *   (nothing)              -> list of units by level
 *   level/<A1|A2|B1>       -> the units of one level (0.13.0, from the home screen)
 *   <unitId>               -> one unit: phrases with audio, grammar, tip
 *   <unitId>/practice      -> the unit's exercises (quiz)
 *
 * Exercise types (see data/lessons-a1.js): "meaning", "say", "fill", "listen".
 * Each exercise can be swiped in the practice to mark it as understood
 * (exercise-marks.js); the unit page and the list show how many are marked.
 *
 * Depends on: data/lessons-a1.js and data/lessons-a2.js (AppData.lessons), ui.js, i18n.js,
 * speech.js, screens.js (AppScreens.parts), quiz.js (AppQuiz) and exercise-marks.js (AppMarks).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppText.t;

  function lang() { return AppText.getLanguage(); }

  function findUnit(unitId) {
    return AppData.lessons.UNITS.find(function (unit) { return unit.id === unitId; });
  }

  // ===== Unit list =====

  /**
   * List of units. With a level (0.13.0, from the home screen's entry
   * "Lessons A1"…) only that level's units, under the title "Lessons A1";
   * without one, every level under its own label (the older address).
   */
  function listPage(container, context, onlyLevel) {
    const parts = AppScreens.parts;

    /** One row of the list: number, Slovak title, meaning and best score. */
    function unitRow(unit) {
      const best = context.getBestResult("lesson-" + unit.id);
      const understood = AppMarks.shortCount(context.getData(), "lesson:" + unit.id);
      const subtitle = unit.title[lang()]
        + (best ? " · " + t("common.bestScore", { correct: best.correct, total: best.total }) : "")
        + (understood ? " · " + understood : "");
      return el("li", {}, [
        el("button", { className: "list-row" + AppProgress.doneClass(context.getData(), "lesson:" + unit.id), "data-unit": unit.id, onClick: function () { context.navigate("module/lessons/" + unit.id); } }, [
          el("span", { className: "chip" + (best ? " chip--done" : "") }, [String(unit.number)]),
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [unit.title.sk]),
            el("span", { className: "list-row__subtitle" }, [subtitle])
          ]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    }

    // One group of units per level (A1, A2…), in the order they appear in the data.
    const levels = [];
    AppData.lessons.UNITS.forEach(function (unit) { if (levels.indexOf(unit.level) === -1) levels.push(unit.level); });
    const groups = [];
    levels.filter(function (level) { return !onlyLevel || level === onlyLevel; }).forEach(function (level) {
      const units = AppData.lessons.UNITS.filter(function (unit) { return unit.level === level; });
      if (!onlyLevel) groups.push(parts.sectionLabel(t("lessons.level", { level: level })));
      groups.push(el("ul", { className: "card list", "data-lesson-level": level }, units.map(unitRow)));
    });

    container.append(
      parts.buildHeader(onlyLevel ? t("lessons.levelTitle", { level: onlyLevel }) : t("lessons.title"), "home", context),
      el("section", { className: "content" }, groups.concat([
        el("p", { className: "muted small note" }, [t("lessons.comingLevels")])
      ])),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== One unit =====

  function unitPage(container, context, unit) {
    const parts = AppScreens.parts;

    const phraseRows = unit.phrases.map(function (phrase) {
      return el("li", {}, [
        el("button", { className: "phrase-row phrase-row--button", type: "button", onClick: function () { AppSpeech.speak(phrase.sk); } }, [
          el("span", { className: "phrase-row__text" }, [
            el("span", { className: "phrase-row__sk" }, [phrase.sk]),
            el("span", { className: "muted small" }, [phrase[lang()]])
          ]),
          el("span", { className: "speak-btn", "aria-hidden": "true" }, [icon("speaker")])
        ])
      ]);
    });

    const content = [
      el("p", { className: "muted" }, [unit.intro[lang()]]),
      parts.sectionLabel(t("lessons.phrases")),
      el("ul", { className: "card list" }, phraseRows)
    ];

    if (unit.grammar) {
      content.push(
        parts.sectionLabel(unit.grammar.title[lang()]),
        el("div", { className: "card" }, [el("table", { className: "table" }, [
          el("tbody", {}, unit.grammar.rows.map(function (row) {
            return el("tr", {}, [
              el("td", { className: "sk-cell" }, [row.sk]),
              el("td", { className: "muted" }, [row[lang()]])
            ]);
          }))
        ])])
      );
    }

    if (unit.note) {
      content.push(parts.sectionLabel(t("lessons.tip")), el("div", { className: "card field" }, [el("p", {}, [unit.note[lang()]])]));
    }

    content.push(el("button", {
      className: "btn btn--block",
      onClick: function () { context.navigate("module/lessons/" + unit.id + "/practice"); }
    }, [icon("play"), t("lessons.practice")]));
    content.push(AppMarks.countLine(context.getData(), "lesson:" + unit.id));
    content.push(AppProgress.completeButton(context, "lesson:" + unit.id));

    container.append(
      // Back to the list of the unit's level, where the home screen leads.
      parts.buildHeader(unit.level + " · " + t("lessons.unit", { n: unit.number }) + " · " + unit.title.sk, "module/lessons/level/" + unit.level, context),
      el("section", { className: "content" }, content),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Practice =====

  /**
   * Converts the unit's exercises into quiz questions. With `sectionKey`
   * ("lesson:a1-1", "real:obed"…) each question gets the key of its mark
   * (section + "#" + its number), so it can be swiped as understood.
   */
  function buildQuestions(unit, sectionKey) {
    const questions = unit.exercises.map(function (exercise) {
      if (exercise.type === "meaning") {
        return {
          prompt: t("lessons.whatMeans"),
          skText: exercise.sk,
          options: exercise.options[lang()],
          answerIndex: exercise.answer
        };
      }
      if (exercise.type === "listen") {
        // Options are either a plain list (digits) or one list per language.
        const options = Array.isArray(exercise.options) ? exercise.options : exercise.options[lang()];
        return {
          prompt: t("lessons.listenChoose"),
          audioText: exercise.sk,
          options: options,
          answerIndex: exercise.answer,
          afterAnswer: { sk: exercise.sk, text: options[exercise.answer] }
        };
      }
      if (exercise.type === "fill") {
        const solved = exercise.sk.replace("___", exercise.options[exercise.answer]);
        return {
          prompt: t("lessons.complete"),
          skText: exercise.sk,
          options: exercise.options,
          answerIndex: exercise.answer,
          slovakOptions: true,
          afterAnswer: { sk: solved, text: "" }
        };
      }
      // "say": a prompt in the base language, Slovak options.
      return {
        prompt: exercise.prompt[lang()],
        options: exercise.options,
        answerIndex: exercise.answer,
        slovakOptions: true,
        afterAnswer: { sk: exercise.options[exercise.answer], text: "" }
      };
    });
    if (sectionKey) {
      questions.forEach(function (question, index) { question.markKey = AppMarks.exerciseKey(sectionKey, index); });
    }
    return questions;
  }

  // ===== Router for this module =====

  function route(container, context, subParts) {
    if (subParts[0] === "level" && AppProgress.LEVELS.indexOf(subParts[1]) >= 0) { listPage(container, context, subParts[1]); return; }
    const unit = findUnit(subParts[0]);
    if (!unit) { listPage(container, context); return; }

    if (subParts[1] === "practice") {
      AppQuiz.start(container, context, {
        title: unit.title.sk,
        backRoute: "module/lessons/" + unit.id,
        resultKey: "lesson-" + unit.id,
        sectionKey: "lesson:" + unit.id,
        questions: buildQuestions(unit, "lesson:" + unit.id)
      });
    } else {
      unitPage(container, context, unit);
    }
  }

  window.AppModuleScreens = window.AppModuleScreens || {};
  window.AppModuleScreens.lessons = route;

  // Shared with screens-real.js, whose exercises use the same four types.
  window.AppLessonQuestions = buildQuestions;
})();
