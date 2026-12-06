/*
 * quiz.js — Shared multiple-choice exercise screen (used by the case
 * workshop and by the lessons).
 *
 * How to use:
 *   AppQuiz.start(container, context, {
 *     title: "Práctica",            // shown in the header
 *     backRoute: "module/cases",    // where the back arrow and "Back" go
 *     resultKey: "cases-all",       // name under which the best score is saved
 *     questions: [ {
 *       prompt: "Elige la forma…",  // instruction in the base language
 *       skText: "Idem do ___.",     // Slovak text shown big (optional)
 *       audioText: "sedem",         // if set, a big "Listen" button plays it
 *       options: ["mesta", "meste"],
 *       answerIndex: 0,             // which option is right (before shuffling)
 *       slovakOptions: true,        // options are Slovak: tap-to-hear after answering
 *       afterAnswer: { sk: "Idem do mesta.", text: "Voy a la ciudad." }, // optional
 *       markKey: "case:gen#4"       // optional: the exercise can be swiped to mark it "understood"
 *     } ],
 *     sectionKey: "case:gen",       // optional: show "Exercises understood: x of y" at the end
 *     text: AppTextSk.t,            // optional: where the quiz's own texts come from
 *                                   //   (default AppText.t, the base language)
 *     speak: AppSpeech.speakSpanish // optional: how texts are read aloud
 *                                   //   (default AppSpeech.speak, Slovak)
 *   })
 * `text` and `speak` were added in 0.10.0 for the Spanish course, whose
 * screens are in Slovak and whose phrases are Spanish. The field names
 * skText / slovakOptions / afterAnswer.sk then hold Spanish text: they mean
 * "the text being learned".
 *
 * Every right answer is worth POINTS_PER_ANSWER points, given at the end.
 *
 * Swiping (version 0.8.0): the box with the question can be swiped right to
 * mark the exercise as understood (it moves a little to the right and gets a
 * thin outline) and left to un-mark it. Arrow keys do the same when the box
 * has the keyboard focus. The marks are kept by exercise-marks.js (AppMarks).
 * Since 0.12.2 a right answer also marks the exercise as understood (a wrong
 * one leaves the mark as it was); swiping left still un-marks it.
 *
 * Depends on: ui.js (AppUI), i18n.js (AppText), speech.js (AppSpeech),
 * screens.js (AppScreens.parts for the header and navigation bar),
 * exercise-marks.js (AppMarks).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppText.t;

  // ===== Configuration =====

  const POINTS_PER_ANSWER = 10;

  // A horizontal drag of at least this many pixels marks / un-marks the exercise.
  const SWIPE_DISTANCE = 60;
  // Pixels the finger must move before we decide if the drag is sideways or a scroll.
  const SWIPE_DECIDE_AFTER = 10;
  // The box follows the finger at this fraction of the distance, up to SWIPE_MAX_SHIFT pixels.
  const SWIPE_FOLLOW = 0.6;
  const SWIPE_MAX_SHIFT = 60;

  // ===== Helpers =====

  /** Returns a shuffled copy of an array (Fisher–Yates shuffle). */
  function shuffled(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temporary = copy[i];
      copy[i] = copy[j];
      copy[j] = temporary;
    }
    return copy;
  }

  /**
   * A round button that reads a text aloud: Slovak by default, or with
   * `speakFn` (for example AppSpeech.speakSpanish) and its label `labelText`.
   */
  function speakButton(skText, extraClass, speakFn, labelText) {
    const say = speakFn || AppSpeech.speak;
    return el("button", {
      className: "speak-btn" + (extraClass ? " " + extraClass : ""),
      type: "button",
      "aria-label": labelText || t("common.listen"),
      onClick: function (event) {
        event.stopPropagation(); // do not trigger the row or option behind it
        say(skText);
      }
    }, [icon("speaker")]);
  }

  // ===== Swipe to mark as understood =====

  /**
   * Makes a box swipeable. `isMarked()` says the current state; `setMarked(bool)`
   * saves a new one and returns nothing. The look comes from the class
   * "is-understood" (see styles.css, section "Swipe to mark").
   *
   * Pointer events cover finger and mouse alike. The box has
   * "touch-action: pan-y", so the browser still scrolls the page up and down
   * while we handle sideways drags ourselves.
   */
  function makeSwipeable(box, isMarked, setMarked) {
    let startX = 0;
    let startY = 0;
    let pointerId = null;
    let direction = null; // null = not decided yet, "x" = sideways drag, "y" = page scroll

    /** Puts the box in its resting place and look for the current state. */
    function settle() {
      box.classList.remove("is-dragging");
      box.style.transform = "";
      box.classList.toggle("is-understood", isMarked());
      box.setAttribute("aria-pressed", isMarked() ? "true" : "false");
    }

    function change(marked) {
      if (marked !== isMarked()) setMarked(marked);
      settle();
    }

    box.addEventListener("pointerdown", function (event) {
      if (event.button !== undefined && event.button !== 0) return; // left button / finger only
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      direction = null;
    });

    box.addEventListener("pointermove", function (event) {
      if (event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;

      if (direction === null) {
        if (Math.abs(dx) < SWIPE_DECIDE_AFTER && Math.abs(dy) < SWIPE_DECIDE_AFTER) return;
        direction = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (direction === "x") {
          box.classList.add("is-dragging");
          box.setPointerCapture(pointerId); // keep getting the moves even outside the box
        }
      }
      if (direction !== "x") return;

      // Follow the finger (slower than it, and not too far).
      const shift = Math.max(-SWIPE_MAX_SHIFT, Math.min(SWIPE_MAX_SHIFT, dx * SWIPE_FOLLOW));
      const base = isMarked() ? 10 : 0; // a marked box rests 10 px to the right
      box.style.transform = "translateX(" + (base + shift) + "px)";
    });

    function finish(event) {
      if (event.pointerId !== pointerId) return;
      const dx = event.clientX - startX;
      const wasSideways = direction === "x";
      pointerId = null;
      direction = null;
      if (!wasSideways) return;
      if (event.type === "pointerup" && dx >= SWIPE_DISTANCE) change(true);
      else if (event.type === "pointerup" && dx <= -SWIPE_DISTANCE) change(false);
      else settle(); // too short, or cancelled: back to where it was
    }
    box.addEventListener("pointerup", finish);
    box.addEventListener("pointercancel", finish);

    // Keyboard: arrow right marks, arrow left un-marks.
    box.tabIndex = 0;
    box.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") { event.preventDefault(); change(true); }
      if (event.key === "ArrowLeft") { event.preventDefault(); change(false); }
    });

    box.classList.add("swipe-card");
    settle();

    // Lets the quiz redraw the box when the mark changes for another reason
    // (a right answer marks the exercise, since 0.12.2).
    return { refresh: settle };
  }

  // ===== Quiz flow =====

  /** Starts a quiz: shows the questions one by one, then the result. */
  function start(container, context, settings) {
    const parts = AppScreens.parts;
    const tx = settings.text || t;                  // texts of the quiz itself
    const say = settings.speak || AppSpeech.speak;  // reads the learned language aloud

    // Shuffle the question order, and the options inside each question,
    // remembering where the right answer ends up.
    const questions = shuffled(settings.questions).map(function (question) {
      const order = shuffled(question.options.map(function (_, index) { return index; }));
      return Object.assign({}, question, {
        options: order.map(function (index) { return question.options[index]; }),
        answerIndex: order.indexOf(question.answerIndex)
      });
    });

    let currentIndex = 0;
    let correctCount = 0;

    // The header and bottom bar stay; only the body changes between questions.
    const body = el("section", { className: "content quiz" });
    container.append(
      parts.buildHeader(settings.title, settings.backRoute, context),
      body,
      parts.buildBottomNav("home", context)
    );

    /** Draws the current question. */
    function showQuestion() {
      const question = questions[currentIndex];
      body.replaceChildren();

      // Progress bar: how far through the quiz we are.
      const percent = Math.round((currentIndex / questions.length) * 100);
      body.append(
        el("div", { className: "quiz__progress", role: "progressbar", "aria-valuenow": String(percent), "aria-valuemin": "0", "aria-valuemax": "100" }, [
          el("div", { className: "quiz__progress-fill", style: "width:" + percent + "%" })
        ]),
        el("p", { className: "muted small" }, [tx("common.question", { n: currentIndex + 1, total: questions.length })])
      );

      // Filled in below when the exercise can be marked as understood.
      let swipeBox = null;
      let redrawMark = null;

      // The prompt: instruction, Slovak text and/or a listen button.
      const promptCard = el("div", { className: "card quiz__prompt" }, [
        el("p", { className: "muted" }, [question.prompt])
      ]);
      if (question.audioText) {
        promptCard.append(el("button", {
          className: "btn quiz__listen",
          type: "button",
          onClick: function () { say(question.audioText); }
        }, [icon("play"), tx("common.listen")]));
      }
      if (question.skText) {
        promptCard.append(el("p", { className: "sk-text" }, [question.skText]));
      }
      body.append(promptCard);

      // Exercises with a fixed place in the data can be marked as understood.
      if (question.markKey) {
        const hint = el("p", { className: "muted small swipe-hint", "aria-live": "polite" });
        const drawHint = function () {
          hint.textContent = AppMarks.isMarked(context.getData(), question.markKey) ? tx("marks.hintMarked") : tx("marks.hint");
        };
        swipeBox = makeSwipeable(promptCard,
          function () { return AppMarks.isMarked(context.getData(), question.markKey); },
          function (marked) { AppMarks.setMarked(context, question.markKey, marked); drawHint(); });
        promptCard.setAttribute("aria-label", tx("marks.boxLabel"));
        promptCard.dataset.markKey = question.markKey; // lets tests (and debugging) find the exercise
        drawHint();
        body.append(hint);
        redrawMark = function () { swipeBox.refresh(); drawHint(); };
      }

      // The options. After one is chosen, all are locked and coloured.
      const feedbackArea = el("div", { className: "quiz__feedback" });
      const optionButtons = question.options.map(function (optionText, optionIndex) {
        return el("button", {
          className: "option" + (question.slovakOptions ? " option--sk" : ""),
          type: "button",
          onClick: function () { answer(optionIndex); }
        }, [optionText]);
      });
      body.append(el("div", { className: "quiz__options" }, optionButtons), feedbackArea);

      if (question.audioText) say(question.audioText); // play once on arrival

      /** Marks the chosen option, shows the explanation and the "Next" button. */
      function answer(chosenIndex) {
        const isRight = chosenIndex === question.answerIndex;
        if (isRight) correctCount++;

        // A right answer counts as "understood" (0.12.2): before, only a swipe
        // did, and learners who answered well saw "0 of 8 understood".
        if (isRight && question.markKey && !AppMarks.isMarked(context.getData(), question.markKey)) {
          AppMarks.setMarked(context, question.markKey, true);
          redrawMark();
        }

        optionButtons.forEach(function (button, index) {
          button.disabled = true;
          if (index === question.answerIndex) button.classList.add("option--correct");
          else if (index === chosenIndex) button.classList.add("option--wrong");
        });

        const rightText = question.options[question.answerIndex];
        const verdict = isRight
          ? tx("common.correct")
          : tx("common.incorrect", { answer: rightText });

        const feedback = el("div", { className: "card quiz__explanation " + (isRight ? "is-right" : "is-wrong") }, [
          el("p", { className: "quiz__verdict" }, [verdict])
        ]);
        if (question.afterAnswer) {
          feedback.append(el("div", { className: "phrase-row" }, [
            el("div", { className: "phrase-row__text" }, [
              el("span", { className: "phrase-row__sk" }, [question.afterAnswer.sk]),
              el("span", { className: "muted small" }, [question.afterAnswer.text])
            ]),
            speakButton(question.afterAnswer.sk, null, say, tx("common.listen"))
          ]));
          say(question.afterAnswer.sk);
        }

        const isLast = currentIndex === questions.length - 1;
        feedback.append(el("button", {
          className: "btn quiz__next",
          type: "button",
          onClick: function () {
            if (isLast) {
              showResult();
            } else {
              currentIndex++;
              showQuestion();
              window.scrollTo(0, 0);
            }
          }
        }, [isLast ? tx("common.finish") : tx("common.next")]));

        feedbackArea.append(feedback);
        feedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }

    /** True when the section has exercises and every one is marked as understood. */
    function allUnderstood(sectionKey) {
      const stats = AppMarks.count(context.getData(), sectionKey);
      return stats.total > 0 && stats.done === stats.total;
    }

    /** Shows the score, gives the points and offers to repeat. */
    function showResult() {
      const points = correctCount * POINTS_PER_ANSWER;
      context.recordStudy(points, settings.resultKey, correctCount, questions.length);

      body.replaceChildren(
        el("div", { className: "card quiz__result" }, [
          el("p", { className: "quiz__score" }, [tx("common.score", { correct: correctCount, total: questions.length })]),
          el("p", { className: "quiz__points" }, [tx("common.pointsEarned", { points: points })]),
          // How many exercises of the section are understood, and whether it is now complete.
          settings.sectionKey ? AppMarks.countLine(context.getData(), settings.sectionKey, tx) : null,
          settings.sectionKey && allUnderstood(settings.sectionKey)
            ? el("p", { className: "notice notice--info marks-complete" }, [tx("marks.sectionComplete")]) : null,
          el("div", { className: "button-row" }, [
            el("button", { className: "btn btn--secondary", type: "button", onClick: function () { context.navigate(settings.backRoute); } }, [tx("common.back")]),
            el("button", { className: "btn", type: "button", onClick: function () { context.rerender(); } }, [tx("common.retry")])
          ])
        ])
      );
    }

    showQuestion();
  }

  window.AppQuiz = {
    start: start,
    makeSwipeable: makeSwipeable,
    speakButton: speakButton,
    shuffled: shuffled
  };
})();
