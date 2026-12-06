/*
 * screens-spanish-pron.js — Pronunciation of the Spanish course for Slovak
 * speakers (version 0.10.2).
 *
 * Addresses (after #/module/spanish/pron, handed over by screens-spanish.js):
 *   (nothing)   -> every topic: a short rule and example words with audio
 *   practice    -> listening practice (shared quiz): hear a word and choose
 *                  how it is written, plus a few questions about the sounds
 *
 * Each topic is a section "es-pron:<topicId>" that the learner marks as
 * completed with its button; they count in the course's own A1 bar.
 * Every text is Slovak (AppTextSk); words are read with a Spanish voice.
 *
 * Depends on: data/spanish-pronunciation.js (AppData.spanish.PRONUNCIATION…),
 * i18n-sk.js, ui.js, speech.js, screens.js (AppScreens.parts), quiz.js
 * (AppQuiz), progress.js (AppProgress) and screens-spanish.js
 * (AppSpanishCourse.voiceNotice).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const t = AppTextSk.t;
  const BASE_ROUTE = "module/spanish/pron";

  // ===== Topic list =====

  /** One example word: Spanish, its meaning and how it sounds (Slovak spelling); tap to hear it. */
  function wordRow(word) {
    const detail = word.sk + (word.sounds ? " · " + t("pron.soundsLike", { sounds: word.sounds }) : "");
    return el("li", {}, [
      el("button", { className: "phrase-row phrase-row--button", type: "button", onClick: function () { AppSpeech.speakSpanish(word.es); } }, [
        el("span", { className: "phrase-row__text" }, [
          el("span", { className: "phrase-row__sk", lang: "es" }, [word.es]),
          el("span", { className: "muted small" }, [detail])
        ]),
        el("span", { className: "speak-btn", "aria-hidden": "true" }, [AppUI.icon("speaker")])
      ])
    ]);
  }

  function topicsPage(container, context) {
    const parts = AppScreens.parts;
    const blocks = [];

    AppData.spanish.PRONUNCIATION.forEach(function (topic) {
      const key = "es-pron:" + topic.id;
      blocks.push(parts.sectionLabel(topic.title.sk));
      const card = el("div", { className: "card" + AppProgress.doneClass(context.getData(), key), "data-es-pron": topic.id });
      // The outline appears or disappears as soon as the button is tapped.
      const button = AppProgress.completeButton(context, key, function (done) { card.classList.toggle("is-done", done); }, t);
      card.append(
        el("p", { className: "field rule" }, [topic.rule.sk]),
        el("ul", { className: "list list--inset" }, topic.words.map(wordRow)),
        el("div", { className: "field complete-row" }, [button])
      );
      blocks.push(card);
    });

    container.append(
      parts.buildHeader(t("pron.title"), "module/spanish", context),
      el("section", { className: "content", lang: "sk" }, [
        AppSpanishCourse.voiceNotice(),
        el("p", { className: "muted" }, [t("pron.intro")]),
        el("button", { className: "btn btn--block", onClick: function () { context.navigate(BASE_ROUTE + "/practice"); } },
          [AppUI.icon("play"), t("pron.practice")])
      ].concat(blocks)),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Listening practice =====

  /** Turns the exercises into quiz questions (the quiz's "sk…" fields hold the Spanish). */
  function buildQuestions() {
    return AppData.spanish.PRONUNCIATION_EXERCISES.map(function (exercise) {
      if (exercise.type === "listen") {
        return {
          prompt: t("pron.listenChoose"),
          audioText: exercise.es,
          options: exercise.options,
          answerIndex: exercise.answer,
          slovakOptions: true, // options are Spanish words: each can be heard after answering
          afterAnswer: { sk: exercise.es, text: "" }
        };
      }
      return { prompt: exercise.prompt.sk, options: exercise.options, answerIndex: exercise.answer };
    });
  }

  // ===== Router (called by screens-spanish.js) =====

  function route(container, context, subParts) {
    if (subParts[0] === "practice") {
      AppQuiz.start(container, context, {
        title: t("pron.practiceTitle"),
        backRoute: BASE_ROUTE,
        resultKey: "es-pron-practice",
        questions: buildQuestions(),
        text: t,
        speak: AppSpeech.speakSpanish
      });
      return;
    }
    topicsPage(container, context);
  }

  window.AppSpanishPron = { route: route };
})();
