/*
 * screens-verbs.js — Verbs: grammar topics, conjugator and practice (module "verbs").
 *
 * Addresses (after #/module/verbs):
 *   (nothing)              -> the 6 topics, mixed practice and the conjugator list
 *   topic/<id>             -> one topic: explanation, table, examples with audio
 *   topic/<id>/practice    -> exercises of that topic (written ones + generated ones)
 *   verb/<infinitive>      -> one verb: present, past, future and imperative tables,
 *                             each form with its meaning below (0.10.0)
 *   mix                    -> 12 questions mixed from every topic
 *   level/<A1|A2>          -> one level (0.13.0, from the home screen's entry
 *                             "Verbs A1"…): its grammar topics, a mixed
 *                             practice of them and the conjugator with that
 *                             level's verbs only
 *   mix/<A1|A2>            -> 12 questions mixed from that level's topics
 *
 * Generated exercises ("drills") are built from the conjugation tables in
 * data/verbs.js, so every practice round is a little different.
 *
 * Depends on: data/verbs.js (AppData.verbs), data/verbs-translations.js
 * (AppData.verbs.TRANSLATIONS, the meanings), ui.js, i18n.js, speech.js,
 * screens.js (AppScreens.parts), quiz.js (AppQuiz) and exercise-marks.js (AppMarks).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppText.t;

  // ===== Configuration =====

  const DRILLS_PER_TOPIC = 5; // generated questions added to a topic's practice
  const MIX_SIZE = 12; // questions in the mixed practice

  // Future auxiliary (budem + infinitive), in PERSONS order.
  const FUTURE_AUXILIARY = ["budem", "budeš", "bude", "budeme", "budete", "budú"];
  // Past-tense auxiliary, in PERSONS order (nothing in the 3rd person).
  const PAST_AUXILIARY = ["som", "si", "", "sme", "ste", ""];

  // ===== Data helpers =====

  function lang() { return AppText.getLanguage(); }
  function data() { return AppData.verbs; }

  function findTopic(topicId) {
    return data().TOPICS.find(function (topic) { return topic.id === topicId; });
  }

  function findVerb(infinitive) {
    return data().VERBS.find(function (verb) { return verb.inf === infinitive; });
  }

  /** "učiť sa" for reflexive verbs, "robiť" for the rest. */
  function fullInfinitive(verb) {
    return verb.refl ? verb.inf + " " + verb.refl : verb.inf;
  }

  /** Adds "sa"/"si" after a form when the verb is reflexive. */
  function withReflexive(form, verb) {
    return verb.refl ? form + " " + verb.refl : form;
  }

  /** Six present forms, e.g. "učím sa". */
  function presentForms(verb) {
    return verb.pres.map(function (form) { return withReflexive(form, verb); });
  }

  /**
   * Six past forms for one gender ("m" or "f"): "robil som", "robil si",
   * "robil", "robili sme", "robili ste", "robili". The auxiliary goes before
   * "sa": "učil som sa".
   */
  function pastForms(verb, gender) {
    const singular = gender === "f" ? verb.past[1] : verb.past[0];
    return PAST_AUXILIARY.map(function (auxiliary, index) {
      const participle = index < 3 ? singular : verb.past[2];
      const words = [participle, auxiliary, verb.refl].filter(Boolean);
      return words.join(" ");
    });
  }

  /**
   * Six future forms: the special list (pôjdem…), the perfective present
   * (urobím…), or budem + infinitive (budem robiť, budem sa učiť).
   */
  function futureForms(verb) {
    if (verb.fut) return verb.fut.map(function (form) { return withReflexive(form, verb); });
    if (verb.aspect === "perf") return presentForms(verb);
    return FUTURE_AUXILIARY.map(function (auxiliary) {
      return [auxiliary, verb.refl, verb.inf].filter(Boolean).join(" ");
    });
  }

  /** Verbs that generated exercises may use (not the ones marked noDrill). */
  function drillVerbs() {
    return data().VERBS.filter(function (verb) { return !verb.noDrill; });
  }

  /** Picks one random item of a list. */
  function pickRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  /**
   * Builds the 4 options of a drill: the right form plus up to 3 different
   * wrong forms of the same verb (so the learner must look at the ending).
   */
  function optionsFrom(rightForm, otherForms) {
    const wrong = AppQuiz.shuffled(otherForms.filter(function (form, index, list) {
      return form !== rightForm && list.indexOf(form) === index;
    })).slice(0, 3);
    return [rightForm].concat(wrong);
  }

  // ===== Generated exercises (drills) =====

  /** "Present of «písať» for «on / ona»" -> píše. Only imperfective verbs. */
  function presentDrill() {
    const verb = pickRandom(drillVerbs().filter(function (v) { return v.aspect === "imp"; }));
    const personIndex = Math.floor(Math.random() * 6);
    const forms = presentForms(verb);
    const person = data().PERSONS[personIndex];
    return {
      prompt: t("verbs.drillPresent", { verb: fullInfinitive(verb), person: person }),
      options: optionsFrom(forms[personIndex], forms),
      answerIndex: 0,
      slovakOptions: true,
      afterAnswer: { sk: person.split(" / ")[0] + " " + forms[personIndex], text: verb[lang()] }
    };
  }

  /** "Past of «písať» for «ona»" -> písala. */
  function pastDrill() {
    const verb = pickRandom(drillVerbs());
    const subjects = [
      { label: "on", form: verb.past[0] },
      { label: "ona", form: verb.past[1] },
      { label: "oni", form: verb.past[2] }
    ];
    const subject = pickRandom(subjects);
    const others = subjects.map(function (s) { return s.form; }).concat([verb.pres[2]]);
    return {
      prompt: t("verbs.drillPast", { verb: fullInfinitive(verb), person: subject.label }),
      options: optionsFrom(withReflexive(subject.form, verb), others.map(function (f) { return withReflexive(f, verb); })),
      answerIndex: 0,
      slovakOptions: true,
      afterAnswer: { sk: subject.label + " " + withReflexive(subject.form, verb), text: verb[lang()] }
    };
  }

  const DRILLS = { present: presentDrill, past: pastDrill };

  /** Turns a written exercise of data/verbs.js into a quiz question. */
  /**
   * A written exercise as a quiz question. `topicId` and `index` give it the
   * key of its "understood" mark ("verbs:<topic>#<n>", see exercise-marks.js).
   */
  function questionFromExercise(exercise, topicId, index) {
    const hint = exercise.hint ? " " + exercise.hint[lang()] : "";
    return {
      markKey: AppMarks.exerciseKey("verbs:" + topicId, index),
      prompt: t("verbs.complete") + hint,
      skText: exercise.sk,
      options: exercise.options,
      answerIndex: exercise.answer,
      slovakOptions: true,
      afterAnswer: { sk: exercise.sk.replace("___", exercise.options[exercise.answer]), text: exercise.tr[lang()] }
    };
  }

  /** All questions of a topic: its written exercises plus generated ones. */
  function topicQuestions(topic) {
    const questions = topic.exercises.map(function (exercise, index) { return questionFromExercise(exercise, topic.id, index); });
    const drill = DRILLS[topic.drill];
    for (let i = 0; drill && i < DRILLS_PER_TOPIC; i++) questions.push(drill());
    return questions;
  }

  /**
   * A random mix from every topic (or from one level's topics), plus a few
   * drills. A1 has no past tense yet, so its drills are all present tense.
   */
  function mixedQuestions(onlyLevel) {
    const written = [];
    // Remember each exercise's topic and number, for its "understood" mark.
    topicsOf(onlyLevel).forEach(function (topic) {
      topic.exercises.forEach(function (exercise, index) { written.push({ exercise: exercise, topicId: topic.id, index: index }); });
    });
    const questions = AppQuiz.shuffled(written).slice(0, MIX_SIZE - 4).map(function (item) {
      return questionFromExercise(item.exercise, item.topicId, item.index);
    });
    const drills = onlyLevel === "A1" ? [presentDrill(), presentDrill(), presentDrill(), presentDrill()]
      : [presentDrill(), presentDrill(), pastDrill(), pastDrill()];
    return questions.concat(drills);
  }

  /** The grammar topics of one level, or all of them. */
  function topicsOf(onlyLevel) {
    return data().TOPICS.filter(function (topic) { return !onlyLevel || topic.level === onlyLevel; });
  }

  /** Where a topic's or a verb's back arrow goes: the page of its level (0.13.0). */
  function levelRoute(level) {
    return level ? "module/verbs/level/" + level : "module/verbs";
  }

  // ===== Small builders =====

  /** A row with a Slovak text and its meaning; tapping it reads the Slovak aloud. */
  function phraseRow(skText, meaning) {
    return el("li", {}, [
      el("button", { className: "phrase-row phrase-row--button", type: "button", onClick: function () { AppSpeech.speak(skText); } }, [
        el("span", { className: "phrase-row__text" }, [
          el("span", { className: "phrase-row__sk" }, [skText]),
          meaning ? el("span", { className: "muted small" }, [meaning]) : null
        ]),
        el("span", { className: "speak-btn", "aria-hidden": "true" }, [icon("speaker")])
      ])
    ]);
  }

  /** Grey pills under a verb: aspect, group, motion. */
  function verbPills(verb) {
    const pills = [
      el("span", { className: "pill" }, [t(verb.aspect === "perf" ? "verbs.perfective" : "verbs.imperfective")]),
      el("span", { className: "pill" }, [t("verbs.group." + verb.group)])
    ];
    if (verb.motion) pills.push(el("span", { className: "pill" }, [t("verbs.motionPill")]));
    return el("div", { className: "pill-row" }, pills);
  }

  // ===== Conjugator: level filter and search =====

  // Choices of the level filter.
  const VERB_LEVELS = ["all", "A1", "A2"];
  // Levels that have their own verbs page (0.13.0): B1 adds no verbs.
  const PAGE_LEVELS = ["A1", "A2"];

  // Text in the conjugator's search box. Kept outside the page so it is still
  // there when the learner opens a verb and comes back.
  let verbSearchText = "";

  /** The level chosen for the conjugator list ("all" if none was chosen yet). */
  function chosenVerbLevel(appData) {
    const level = appData.settings.verbLevel;
    return VERB_LEVELS.indexOf(level) >= 0 ? level : "all";
  }

  /**
   * Lower case without diacritics, so "citat" finds "čítať" and "comer"
   * finds "comer (todo)". (NFD splits "č" into "c" + a combining mark,
   * and the marks are then removed.)
   */
  function withoutAccents(text) {
    return String(text || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  }

  /**
   * Joined buttons All / A1 / A2. Choosing one saves it and calls `onChange`
   * (which redraws only the list, so the page does not jump to the top).
   */
  function buildVerbLevelChooser(context, onChange) {
    const buttons = VERB_LEVELS.map(function (level) {
      return el("button", {
        type: "button",
        className: "segmented__option",
        "data-verb-level": level,
        onClick: function () {
          context.getData().settings.verbLevel = level;
          context.saveData();
          markActive();
          onChange();
        }
      }, [level === "all" ? t("verbs.levelAll") : level]);
    });

    /** Highlights the button of the chosen level. */
    function markActive() {
      const current = chosenVerbLevel(context.getData());
      buttons.forEach(function (button) {
        const isActive = button.getAttribute("data-verb-level") === current;
        button.classList.toggle("segmented__option--active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });
    }
    markActive();
    return el("div", { className: "segmented segmented--three verb-levels", role: "group", "aria-label": t("verbs.levelChooser") }, buttons);
  }

  // ===== Start page =====

  /**
   * The start page. With a level (0.13.0) it shows only that level's topics,
   * a mixed practice of them and the conjugator with that level's verbs, with
   * no level chooser; without one, everything (the older address).
   */
  function startPage(container, context, onlyLevel) {
    const parts = AppScreens.parts;

    const topicRows = topicsOf(onlyLevel).map(function (topic, index) {
      const best = context.getBestResult("verbs-" + topic.id);
      const subtitle = topic.title.sk + (best ? " · " + t("common.bestScore", { correct: best.correct, total: best.total }) : "");
      return el("li", {}, [
        el("button", { className: "list-row" + AppProgress.doneClass(context.getData(), "verbs:" + topic.id), "data-topic": topic.id, onClick: function () { context.navigate("module/verbs/topic/" + topic.id); } }, [
          el("span", { className: "chip" + (best ? " chip--done" : "") }, [String(index + 1)]),
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [topic.title[lang()]]),
            el("span", { className: "list-row__subtitle" }, [subtitle])
          ]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    });

    // Conjugator: every verb in alphabetical order, with a search box and
    // a level filter (All / A1 / A2).
    const sortedVerbs = data().VERBS.slice().sort(function (a, b) { return a.inf.localeCompare(b.inf, "sk"); });
    const verbList = el("ul", { className: "card list" });
    const countLine = el("p", { className: "muted small verb-count" });
    const searchInput = el("input", {
      type: "text", id: "verb-search", autocomplete: "off", spellcheck: "false",
      placeholder: t("verbs.searchPlaceholder"),
      value: verbSearchText,
      onInput: function () {
        verbSearchText = searchInput.value;
        drawVerbList();
      }
    });
    const levelChooser = onlyLevel ? null : buildVerbLevelChooser(context, function () { drawVerbList(); });

    /** Shows the verbs of the chosen level whose infinitive or meaning contains the search text. */
    function drawVerbList() {
      const level = onlyLevel || chosenVerbLevel(context.getData());
      const query = withoutAccents(verbSearchText.trim());
      // "objednať si" also finds "objednať": the list keeps one entry per verb.
      const queryWithoutReflexive = query.replace(/ s[ai]$/, "");
      const matching = sortedVerbs.filter(function (verb) {
        if (level !== "all" && verb.level !== level) return false;
        if (!query) return true;
        return withoutAccents(fullInfinitive(verb)).includes(query) ||
          withoutAccents(verb.inf).includes(queryWithoutReflexive) ||
          withoutAccents(verb[lang()]).includes(query);
      });
      countLine.textContent = t("verbs.shownCount", { count: matching.length });
      verbList.replaceChildren.apply(verbList, matching.length ? matching.map(function (verb) {
        return el("li", {}, [
          el("button", { className: "list-row list-row--compact", "data-verb": verb.inf, onClick: function () { context.navigate("module/verbs/verb/" + verb.inf); } }, [
            el("span", { className: "list-row__text" }, [
              el("span", { className: "list-row__title" }, [fullInfinitive(verb)]),
              el("span", { className: "list-row__subtitle" }, [verb[lang()]])
            ]),
            el("span", { className: "pill pill--level" }, [verb.level]),
            el("span", { className: "pill" }, [t(verb.aspect === "perf" ? "verbs.perfShort" : "verbs.impShort")]),
            el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
          ])
        ]);
      }) : [el("li", { className: "field muted" }, [t("verbs.noMatch")])]);
    }
    drawVerbList();

    const levelVerbCount = data().VERBS.filter(function (verb) { return verb.level === onlyLevel; }).length;
    container.append(
      parts.buildHeader(onlyLevel ? t("verbs.levelTitle", { level: onlyLevel }) : t("verbs.title"), "home", context),
      el("section", { className: "content" }, [
        parts.sectionLabel(onlyLevel ? t("verbs.levelTopics") : t("verbs.topics")),
        el("ul", { className: "card list", "data-verb-topics": onlyLevel || "all" }, topicRows),
        el("button", { className: "btn btn--block", onClick: function () { context.navigate(onlyLevel ? "module/verbs/mix/" + onlyLevel : "module/verbs/mix"); } }, [icon("play"), t("verbs.mixPractice")]),
        parts.sectionLabel(onlyLevel ? t("verbs.levelConjugator", { count: levelVerbCount, level: onlyLevel }) : t("verbs.conjugator", { count: data().VERBS.length })),
        levelChooser,
        el("div", { className: "card field" }, [searchInput]),
        countLine,
        el("div", { className: "card--spaced" }, [verbList])
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== One topic =====

  function topicPage(container, context, topic) {
    const parts = AppScreens.parts;

    container.append(
      parts.buildHeader(topic.title[lang()], levelRoute(topic.level), context),
      el("section", { className: "content" }, [
        el("p", { className: "muted" }, [topic.intro[lang()]]),
        parts.sectionLabel(topic.title.sk),
        el("div", { className: "card table-card" }, [el("table", { className: "table" }, [
          el("tbody", {}, topic.table.map(function (row) {
            return el("tr", {}, [
              el("td", { className: "sk-cell" }, [row.sk]),
              el("td", { className: "muted" }, [row[lang()]])
            ]);
          }))
        ])]),
        parts.sectionLabel(t("verbs.examples")),
        el("ul", { className: "card list" }, topic.examples.map(function (example) {
          return phraseRow(example.sk, example[lang()]);
        })),
        parts.sectionLabel(t("lessons.tip")),
        el("div", { className: "card field" }, [el("p", {}, [topic.note[lang()]])]),
        el("button", {
          className: "btn btn--block",
          onClick: function () { context.navigate("module/verbs/topic/" + topic.id + "/practice"); }
        }, [icon("play"), t("lessons.practice")]),
        AppMarks.countLine(context.getData(), "verbs:" + topic.id),
        AppProgress.completeButton(context, "verbs:" + topic.id)
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== One verb (conjugator) =====

  /**
   * Meaning of each form of one table in the base language, or null if the
   * verb has no translations. `table` is "pres", "pastM", "pastF", "fut" or
   * "imper". Spanish has one past for both genders (data/verbs-translations.js).
   */
  function meaningsOf(verb, table) {
    const all = data().TRANSLATIONS && data().TRANSLATIONS[verb.inf];
    if (!all || !all[lang()]) return null;
    const inLanguage = all[lang()];
    if (lang() === "es" && (table === "pastM" || table === "pastF")) return inLanguage.past;
    return inLanguage[table] || null;
  }

  /**
   * A titled card with rows "person | form (meaning below) | listen".
   * Tapping a row reads the Slovak form aloud.
   */
  function conjugationCard(title, forms, labels, meanings) {
    return [
      AppScreens.parts.sectionLabel(title),
      el("div", { className: "card table-card" }, [el("table", { className: "table conjugation" }, [
        el("tbody", {}, forms.map(function (form, index) {
          const label = labels ? labels[index] : data().PERSONS[index];
          const meaning = meanings ? meanings[index] : null;
          return el("tr", { onClick: function () { AppSpeech.speak(form); } }, [
            el("td", { className: "muted conjugation__person" }, [label]),
            el("td", { className: "sk-cell" }, [
              form,
              meaning ? el("span", { className: "conjugation__meaning", "data-meaning": "" }, [meaning]) : null
            ]),
            el("td", { className: "conjugation__speak" }, [AppQuiz.speakButton(form)])
          ]);
        }))
      ])])
    ];
  }

  function verbPage(container, context, verb) {
    const parts = AppScreens.parts;
    const partner = verb.partner ? findVerb(verb.partner) : null;
    const isPerfective = verb.aspect === "perf";

    const content = [
      el("div", { className: "card field verb-head" }, [
        el("div", { className: "verb-head__top" }, [
          el("p", { className: "sk-text" }, [fullInfinitive(verb)]),
          AppQuiz.speakButton(fullInfinitive(verb))
        ]),
        el("p", { className: "muted" }, [verb[lang()]]),
        verbPills(verb),
        partner ? el("button", {
          className: "btn btn--secondary partner-btn", type: "button",
          onClick: function () { context.navigate("module/verbs/verb/" + partner.inf); }
        }, [t(isPerfective ? "verbs.partnerImp" : "verbs.partnerPerf", { verb: fullInfinitive(partner) }), icon("chevronRight")]) : null
      ])
    ];

    // Perfective verbs have no real present: their "present" forms are the future.
    if (isPerfective) {
      content.push(el("p", { className: "notice notice--info" }, [t("verbs.perfNoPresent")]));
    } else {
      content.push.apply(content, conjugationCard(t("verbs.present"), presentForms(verb), null, meaningsOf(verb, "pres")));
    }
    // The past changes with the gender of the subject, so it gets two tables.
    content.push.apply(content, conjugationCard(t("verbs.pastMasc"), pastForms(verb, "m"), ["ja", "ty", "on", "my", "vy", "oni"], meaningsOf(verb, "pastM")));
    content.push.apply(content, conjugationCard(t("verbs.pastFem"), pastForms(verb, "f"), ["ja", "ty", "ona", "my", "vy", "ony"], meaningsOf(verb, "pastF")));
    content.push.apply(content, conjugationCard(t("verbs.future"), futureForms(verb), null, meaningsOf(verb, "fut")));
    if (verb.imper) {
      content.push.apply(content, conjugationCard(t("verbs.imperative"),
        verb.imper.map(function (form) { return withReflexive(form, verb); }), ["ty", "vy"], meaningsOf(verb, "imper")));
    }
    // How the meanings are chosen (0.10.0).
    if (meaningsOf(verb, "fut")) content.push(el("p", { className: "muted small note" }, [t("verbs.meaningNote")]));

    container.append(
      parts.buildHeader(fullInfinitive(verb), levelRoute(verb.level), context),
      el("section", { className: "content" }, content),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Router for this module =====

  function route(container, context, subParts) {
    const page = subParts[0];

    if (page === "topic") {
      const topic = findTopic(subParts[1]);
      if (topic && subParts[2] === "practice") {
        AppQuiz.start(container, context, {
          title: topic.title[lang()],
          backRoute: "module/verbs/topic/" + topic.id,
          resultKey: "verbs-" + topic.id,
          sectionKey: "verbs:" + topic.id,
          questions: topicQuestions(topic)
        });
        return;
      }
      if (topic) { topicPage(container, context, topic); return; }
    } else if (page === "verb") {
      const verb = findVerb(subParts[1]);
      if (verb) { verbPage(container, context, verb); return; }
    } else if (page === "mix") {
      const mixLevel = PAGE_LEVELS.indexOf(subParts[1]) >= 0 ? subParts[1] : null;
      AppQuiz.start(container, context, {
        title: t("verbs.mixPractice"),
        backRoute: levelRoute(mixLevel),
        resultKey: mixLevel ? "verbs-mix-" + mixLevel : "verbs-mix",
        questions: mixedQuestions(mixLevel)
      });
      return;
    } else if (page === "level" && PAGE_LEVELS.indexOf(subParts[1]) >= 0) {
      startPage(container, context, subParts[1]);
      return;
    }
    startPage(container, context);
  }

  window.AppModuleScreens = window.AppModuleScreens || {};
  window.AppModuleScreens.verbs = route;
})();
