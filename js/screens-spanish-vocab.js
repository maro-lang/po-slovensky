/*
 * screens-spanish-vocab.js — Vocabulary of the Spanish course for Slovak
 * speakers (A1 since version 0.10.1, A2 since 0.12.1, B1 since 0.14.1):
 * flashcards with spaced repetition.
 *
 * Levels: the same screens serve every level. screens-spanish.js hands over
 * #/module/spanish/vocab/… with level A1, #/module/spanish/vocab-a2/… with
 * level A2 and #/module/spanish/vocab-b1/… with level B1; each level shows
 * only its own decks.
 *
 * Addresses (after #/module/spanish/vocab, vocab-a2 or vocab-b1):
 *   (nothing)              -> "review today" button and the list of decks
 *   deck/<deckId>          -> one deck: its words, tap to hear the Spanish
 *   session                -> today's review: due cards of every deck + a few new ones
 *   session/<deckId>       -> study one deck (all its new and due cards)
 *   session/<deckId>/all   -> go through the whole deck again (free practice)
 *
 * How a card works: the front shows the picture and the Slovak word; the
 * learner recalls the Spanish one, shows it (it is read aloud with a Spanish
 * voice, with the three examples) and says how well they knew it. The
 * schedule is the same Leitner method as the Slovak decks (srs.js).
 *
 * Saved data (inside data.progress, see storage.js):
 *   cards["es-<deck>:<Slovak word>"] -> review state, like the Slovak cards
 *                                        (the "es-" deck ids keep them apart)
 *   esNewToday = { date, count }      -> new Spanish cards introduced today in
 *                                        the general review (own limit, so the
 *                                        Slovak daily limit is not used up)
 *   completed["es-deck:<deckId>"]     -> a deck whose cards have all been reviewed
 *
 * Every text is Slovak (AppTextSk). Depends on: data/spanish-vocabulary-a1.js
 * and data/spanish-vocabulary-a2.js (AppData.spanish.DECKS), i18n-sk.js, ui.js, speech.js, srs.js (AppSRS),
 * screens-spanish.js (AppSpanishCourse.voiceNotice),
 * screens.js (AppScreens.parts), screens-review.js (AppReview.picture),
 * quiz.js (AppQuiz.shuffled) and progress.js (AppProgress).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppTextSk.t;

  // ===== Configuration =====

  // New cards per day in the general review (a single deck offers all of them).
  const NEW_CARDS_PER_DAY = 10;
  // Points per answer, the same as the Slovak review.
  const POINTS = { known: 5, hard: 2, again: 0 };
  // Address of the vocabulary of each level.
  const LEVEL_ROUTES = { A1: "module/spanish/vocab", A2: "module/spanish/vocab-a2", B1: "module/spanish/vocab-b1" };
  // Title of the deck list of each level (texts in i18n-sk.js).
  const LEVEL_TITLES = { A1: "vocab.title", A2: "vocab.titleA2", B1: "vocab.titleB1" };

  // The level being shown; set by route() each time a vocabulary page opens.
  let currentLevel = "A1";

  /** Address of the deck list of the level being shown. */
  function baseRoute() {
    return LEVEL_ROUTES[currentLevel];
  }

  // ===== Helpers =====

  /** The decks of the level being shown. */
  function decks() {
    return (AppData.spanish.DECKS || []).filter(function (deck) { return deck.level === currentLevel; });
  }

  function findDeck(deckId) {
    return decks().find(function (deck) { return deck.id === deckId; });
  }

  function deckSection(deck) {
    return "es-deck:" + deck.id;
  }

  /**
   * The Spanish text to read aloud: without the Spain variant in brackets
   * ("el auto (Šp. el coche)" -> "el auto") and with ";" read as a pause.
   */
  function spokenSpanish(text) {
    return text.replace(/\s*\(Šp\.[^)]*\)/g, "").replace(/;/g, ",");
  }

  function sayCard(card) {
    AppSpeech.speakSpanish(spokenSpanish(card.es));
  }

  /** New Spanish cards still allowed today in the general review. */
  function newCardsLeftToday(data) {
    const record = data.progress.esNewToday;
    const usedToday = record && record.date === AppSRS.today() ? record.count : 0;
    return Math.max(0, NEW_CARDS_PER_DAY - usedToday);
  }

  /** Counts one new Spanish card introduced today. */
  function countNewCard(data) {
    const record = data.progress.esNewToday && data.progress.esNewToday.date === AppSRS.today()
      ? data.progress.esNewToday : { date: AppSRS.today(), count: 0 };
    record.count++;
    data.progress.esNewToday = record;
  }

  /** Marks as completed every deck whose cards all have a review state. Returns true if something changed. */
  function markLearnedDecks(data) {
    if (!data.progress.completed) data.progress.completed = {};
    let changed = false;
    decks().forEach(function (deck) {
      const key = deckSection(deck);
      if (data.progress.completed[key]) return;
      const allReviewed = deck.cards.every(function (card) { return Boolean(data.progress.cards[AppSRS.cardId(deck, card)]); });
      if (allReviewed) { data.progress.completed[key] = AppSRS.today(); changed = true; }
    });
    return changed;
  }

  /** Every card of the given decks in random order (free practice). */
  function allCardsShuffled(deckList) {
    const entries = [];
    deckList.forEach(function (deck) {
      deck.cards.forEach(function (card) { entries.push({ id: AppSRS.cardId(deck, card), deck: deck, card: card }); });
    });
    return AppQuiz.shuffled(entries);
  }

  /** Today's general review: due cards of every deck, then new ones up to the daily limit. */
  function generalSession(data) {
    // buildSession with oneDeck = true lists due cards first, then every new card;
    // a new card has no saved state yet, so the new ones are cut to today's limit here.
    const all = AppSRS.buildSession(decks(), data, true);
    const due = all.filter(function (entry) { return Boolean(data.progress.cards[entry.id]); });
    const fresh = all.filter(function (entry) { return !data.progress.cards[entry.id]; });
    return due.concat(fresh.slice(0, newCardsLeftToday(data)));
  }

  // ===== Deck list =====

  function listPage(container, context) {
    const parts = AppScreens.parts;
    const data = context.getData();
    const todayQueue = generalSession(data);

    const deckRows = decks().map(function (deck) {
      const stats = AppSRS.deckStats(deck, data);
      return el("li", {}, [
        el("button", {
          className: "list-row" + AppProgress.doneClass(data, deckSection(deck)),
          "data-es-deck": deck.id,
          onClick: function () { context.navigate(baseRoute() + "/deck/" + deck.id); }
        }, [
          AppReview.picture(deck.icon, deck.title.sk, "pic--small"),
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [deck.title.sk]),
            el("span", { className: "list-row__subtitle" }, [t("vocab.stats", stats)])
          ]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    });

    container.append(
      parts.buildHeader(t(LEVEL_TITLES[currentLevel]), "module/spanish", context),
      el("section", { className: "content", lang: "sk" }, [
        AppSpanishCourse.voiceNotice(),
        el("p", { className: "muted" }, [t("vocab.intro")]),
        el("button", {
          className: "btn btn--block",
          "data-es-review": String(todayQueue.length),
          disabled: todayQueue.length ? null : "disabled",
          onClick: function () { context.navigate(baseRoute() + "/session"); }
        }, [icon("play"), t("vocab.reviewToday", { count: todayQueue.length })]),
        el("p", { className: "muted small note" }, [t("vocab.newLimit", { count: newCardsLeftToday(data), limit: NEW_CARDS_PER_DAY })]),
        parts.sectionLabel(t("vocab.decks")),
        el("ul", { className: "card list" }, deckRows)
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== One deck =====

  function deckPage(container, context, deck) {
    const parts = AppScreens.parts;
    const data = context.getData();
    const stats = AppSRS.deckStats(deck, data);
    const somethingPending = stats.due + stats.fresh > 0;

    const cardRows = deck.cards.map(function (card) {
      const difficulty = AppSRS.difficultyOf(AppSRS.cardId(deck, card), data);
      return el("li", {}, [
        el("button", {
          className: "phrase-row phrase-row--button" + (difficulty ? " is-" + difficulty : ""),
          type: "button",
          onClick: function () { sayCard(card); }
        }, [
          AppReview.picture(card.icon, card.sk, "pic--small", card.icon2),
          el("span", { className: "phrase-row__text" }, [
            el("span", { className: "phrase-row__sk", lang: "es" }, [card.es]),
            el("span", { className: "muted small" }, [card.sk])
          ]),
          el("span", { className: "speak-btn", "aria-hidden": "true" }, [icon("speaker")])
        ])
      ]);
    });

    container.append(
      parts.buildHeader(deck.title.sk, baseRoute(), context),
      el("section", { className: "content", lang: "sk" }, [
        el("p", { className: "muted", "data-es-deck-stats": "" }, [t("vocab.stats", stats)]),
        el("button", {
          className: "btn btn--block",
          onClick: function () { context.navigate(baseRoute() + "/session/" + deck.id + (somethingPending ? "" : "/all")); }
        }, [icon("play"), t(somethingPending ? "vocab.study" : "vocab.studyAll")]),
        parts.sectionLabel(t("vocab.cards")),
        el("ul", { className: "card list" }, cardRows)
      ]),
      parts.buildBottomNav("home", context)
    );
  }

  // ===== Review session =====

  function sessionPage(container, context, deckId, practiceAll) {
    const parts = AppScreens.parts;
    const data = context.getData();
    const deck = deckId ? findDeck(deckId) : null;
    const queue = deck
      ? (practiceAll ? allCardsShuffled([deck]) : AppSRS.buildSession([deck], data, true))
      : generalSession(data);
    const backRoute = deck ? baseRoute() + "/deck/" + deck.id : baseRoute();

    const body = el("section", { className: "content", lang: "sk" });
    container.append(parts.buildHeader(t("vocab.sessionTitle"), backRoute, context), body, parts.buildBottomNav("home", context));

    if (!queue.length) {
      body.append(el("div", { className: "card quiz__result" }, [el("p", {}, [t("vocab.nothingToday")])]));
      return;
    }

    const repeated = new Set(); // cards already sent back once in this session
    const totalAtStart = queue.length;
    let done = 0;
    let points = 0;

    /** Shows the front of the next card: picture and Slovak word. */
    function showCard() {
      const entry = queue[0];
      const card = entry.card;
      body.replaceChildren();

      body.append(
        el("div", { className: "quiz__progress" }, [
          el("div", { className: "quiz__progress-fill", style: "width:" + Math.round(done / (done + queue.length) * 100) + "%" })
        ]),
        el("p", { className: "muted small" }, [t("vocab.left", { count: queue.length })])
      );

      // The back: the Spanish word (read aloud) and its three examples.
      const back = el("div", { className: "flash__back", hidden: true }, [
        el("div", { className: "flash__word-row" }, [
          el("p", { className: "flash__meaning", lang: "es", "data-es-answer": "" }, [card.es]),
          AppQuiz.speakButton(spokenSpanish(card.es), null, AppSpeech.speakSpanish, t("common.listen"))
        ])
      ].concat(card.ex.map(function (example) {
        return el("div", { className: "phrase-row flash__example" }, [
          el("div", { className: "phrase-row__text" }, [
            el("span", { className: "phrase-row__sk", lang: "es" }, [example.es]),
            el("span", { className: "muted small" }, [example.sk])
          ]),
          AppQuiz.speakButton(example.es, null, AppSpeech.speakSpanish, t("common.listen"))
        ]);
      })));

      const gradeButtons = el("div", { className: "grade-row", hidden: true }, [
        el("button", { className: "btn grade grade--again", type: "button", onClick: function () { answer("again"); } }, [t("vocab.again")]),
        el("button", { className: "btn grade grade--hard", type: "button", onClick: function () { answer("hard"); } }, [t("vocab.hard")]),
        el("button", { className: "btn grade grade--known", type: "button", onClick: function () { answer("known"); } }, [t("vocab.known")])
      ]);

      const showButton = el("button", {
        className: "btn btn--block",
        type: "button",
        onClick: function () {
          back.hidden = false;
          gradeButtons.hidden = false;
          showButton.hidden = true;
          sayCard(card);
        }
      }, [t("vocab.show")]);

      body.append(
        el("div", { className: "card flash" }, [
          AppReview.picture(card.icon, card.sk, "pic--large", card.icon2),
          el("div", { className: "flash__word-row" }, [el("p", { className: "flash__word" }, [card.sk])]),
          back
        ]),
        showButton,
        gradeButtons
      );

      /** Saves the answer and moves on. "Again" sends the card to the end once. */
      function answer(grade) {
        const appData = context.getData();
        // In "go through the whole deck" the schedule is only touched when the
        // learner did not know the card; otherwise it is free practice.
        if (!practiceAll || grade === "again") {
          const isNew = !appData.progress.cards[entry.id];
          AppSRS.grade(entry, grade, appData, { countNew: false });
          if (isNew && !deck) countNewCard(appData); // only the general review has a daily limit
        }
        AppSRS.noteDifficulty(entry.id, grade, appData);
        context.saveData();
        points += POINTS[grade];
        queue.shift();
        if (grade === "again" && !repeated.has(entry.id)) {
          repeated.add(entry.id);
          queue.push(entry);
        } else {
          done++;
        }
        if (queue.length) showCard(); else showEnd();
        window.scrollTo(0, 0);
      }
    }

    /** End of the session: summary, points, and decks that are now completed. */
    function showEnd() {
      const appData = context.getData();
      const deckCompleted = markLearnedDecks(appData);
      context.saveData();
      context.recordStudy(points, null, done, totalAtStart);
      body.replaceChildren(el("div", { className: "card quiz__result" }, [
        el("p", { className: "quiz__score" }, [t("vocab.finished", { count: totalAtStart })]),
        el("p", { className: "quiz__points" }, [t("common.pointsEarned", { points: points })]),
        deckCompleted ? el("p", { className: "notice notice--info" }, [t("vocab.deckDone")]) : null,
        el("button", { className: "btn btn--block", type: "button", onClick: function () { context.navigate(backRoute); } }, [t("common.back")])
      ]));
    }

    showCard();
  }

  // ===== Router (called by screens-spanish.js) =====

  function route(container, context, subParts, level) {
    // Any unknown level falls back to A1, the first level of the course.
    currentLevel = LEVEL_ROUTES[level] ? level : "A1";
    const page = subParts[0];
    if (page === "deck") {
      const deck = findDeck(subParts[1]);
      if (deck) { deckPage(container, context, deck); return; }
    } else if (page === "session") {
      const deckId = subParts[1] && findDeck(subParts[1]) ? subParts[1] : null;
      sessionPage(container, context, deckId, Boolean(deckId) && subParts[2] === "all");
      return;
    }
    listPage(container, context);
  }

  window.AppSpanishVocab = { route: route, spokenSpanish: spokenSpanish, NEW_CARDS_PER_DAY: NEW_CARDS_PER_DAY };
})();
