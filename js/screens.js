/*
 * screens.js — Draws each screen of the app inside <main id="app">.
 *
 * Screens:
 *   courseChoice -> the three courses (Español → Slovenčina, English →
 *                 Slovenčina, Slovenčina → Español). First screen of a new
 *                 learner, and since 0.11.0 also reached from Settings
 *                 (address #/language).
 *   home       -> greeting, points, streak, the 3 phrases of the day and
 *                 the list of modules. With the Spanish course ("sk"), the
 *                 home screen is that course's main page instead.
 *   module     -> one module: built modules are drawn by their own file
 *                 (screens-cases.js, screens-lessons.js…, registered in
 *                 AppModuleScreens); the rest show "coming in stage N"
 *   settings   -> course, look, nickname, progress backup, version
 *
 * How to use: main.js calls AppScreens.<name>(container, context), where
 * `context` gives access to the saved data and to navigation.
 *
 * Depends on: storage.js (AppStorage), i18n.js (AppText), progress.js
 * (AppProgress, level bars), study-time.js (AppStudyTime, minutes today),
 * modules-list.js (AppModules), ui.js (AppUI), srs.js (AppSRS, phrases of
 * the day) and quiz.js (AppQuiz.speakButton, used when drawing). Classes come from
 * css/styles.css.
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const icon = AppUI.icon;
  const t = AppText.t;

  // ===== Shared pieces =====

  /** Top bar: logo and title, or a back arrow and title on inner pages. */
  function buildHeader(titleText, backTarget, context) {
    const leftPart = backTarget
      ? el("button", {
          className: "header__back",
          "aria-label": t("common.back"),
          onClick: function () { context.navigate(backTarget); }
        }, [icon("back")])
      : el("img", { className: "brand-mark", src: "icons/icon-192.png", alt: "" });

    return el("header", { className: "header" }, [
      leftPart,
      el("h1", { className: "header__title" }, [titleText])
    ]);
  }

  /** True while the learner follows the Spanish course (Slovak interface). */
  function isSpanishCourse() {
    return AppText.getLanguage() === "sk";
  }

  /**
   * Bottom navigation bar shared by the main screens:
   * Back | Home | Chat | Friends | Settings. activeRoute is the item to highlight.
   * The same in both courses: Friends and Chat are shared by everyone.
   *
   * Back (0.12.2) does exactly what the arrow at the top of the screen does,
   * but within reach of the thumb. It is greyed out when the screen has no
   * top arrow (the home page). The bar is built before or after the header
   * depending on the screen, so the button looks the arrow up when tapped,
   * and syncBottomBack() (called whenever the page changes) keeps it
   * enabled or disabled.
   */
  function buildBottomNav(activeRoute, context) {
    const backButton = el("button", {
      className: "bottom-nav__item bottom-nav__back",
      type: "button",
      disabled: true,
      onClick: function () {
        const topArrow = document.querySelector(".header__back");
        if (topArrow) topArrow.click();
      }
    }, [icon("arrowLeft"), el("span", {}, [t("nav.back")])]);

    const items = [
      { route: "home", label: t("nav.home"), iconName: "home" },
      { route: "module/friends/chat", label: t("nav.chat"), iconName: "chat" },
      { route: "module/friends", label: t("nav.friends"), iconName: "friends" },
      { route: "settings", label: t("nav.settings"), iconName: "settings" }
    ];

    const routeButtons = items.map(function (item) {
      const isActive = item.route === activeRoute;
      return el("button", {
        className: "bottom-nav__item" + (isActive ? " bottom-nav__item--active" : ""),
        "aria-current": isActive ? "page" : null,
        onClick: function () { context.navigate(item.route); }
      }, [icon(item.iconName), el("span", {}, [item.label])]);
    });

    return el("nav", { className: "bottom-nav", "aria-label": "Main" }, [backButton].concat(routeButtons));
  }

  /**
   * Enables the bottom-bar Back button when the screen has a back arrow at
   * the top, and disables it otherwise. main.js calls it every time the page
   * content changes.
   */
  function syncBottomBack() {
    const hasTopArrow = Boolean(document.querySelector(".header__back"));
    document.querySelectorAll(".bottom-nav__back").forEach(function (button) {
      button.disabled = !hasTopArrow;
    });
  }

  /** Grey uppercase label above a group of cards. */
  function sectionLabel(text) {
    return el("h3", { className: "section-label" }, [text]);
  }

  // ===== Course screen (first launch and Settings) =====

  // The languages of the course screen's texts, in the order of COURSES.
  const COURSE_LANGUAGES = AppText.COURSES.map(function (course) { return course.code; });

  /**
   * The three courses. Each row is written in the language of the person who
   * would choose it, so everyone recognises theirs; the question and the hint
   * are shown in the three languages for the same reason.
   * On first launch (no course yet) it is a full page; from Settings it has
   * a back arrow and marks the current course.
   */
  function courseChoice(container, context) {
    const current = context.getData().settings.baseLanguage;

    const courseRows = AppText.COURSES.map(function (course) {
      const isCurrent = course.code === current;
      return el("li", {}, [
        el("button", {
          className: "list-row",
          "data-language": course.code,
          "aria-current": isCurrent ? "true" : null,
          onClick: function () { context.chooseBaseLanguage(course.code); }
        }, [
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [course.title]),
            el("span", { className: "list-row__subtitle", lang: course.code }, [course.hint])
          ]),
          isCurrent ? el("span", { className: "pill" }, [t("course.current")]) : null,
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ]);
    });

    /** One text in the three languages, one line each. */
    function inAllLanguages(key, className) {
      return COURSE_LANGUAGES.map(function (code) {
        return el("p", { className: className, lang: code }, [AppText.tIn(code, key)]);
      });
    }

    const body = [
      el("img", { className: "brand-mark", src: "icons/icon-192.png", alt: "" }),
      el("h1", { className: "onboarding__title" }, [t("app.name")])
    ].concat(
      inAllLanguages("onboarding.question", "onboarding__question"),
      [el("ul", { className: "card list onboarding__choices" }, courseRows)],
      current ? [] : [el("p", { className: "onboarding__hint muted small" },
        [COURSE_LANGUAGES.map(function (code) { return AppText.tIn(code, "onboarding.hint"); }).join(" · ")])]
    );

    if (!current) {
      container.append(el("section", { className: "onboarding" }, body));
      return;
    }
    // From Settings: same choices under a normal header, without the logo.
    container.append(
      buildHeader(t("course.title"), "settings", context),
      el("section", { className: "content course-choice" }, body.slice(2)),
      buildBottomNav("settings", context)
    );
  }

  // ===== Home screen =====

  /** One row of the module list: symbol, name, description and its stage. */
  function buildModuleRow(module, context) {
    const language = AppText.getLanguage();
    const stagePill = module.ready
      ? null
      : el("span", { className: "pill", title: t("module.comingInStage", { stage: module.stage }) },
          [t("module.stageLabel", { stage: module.stage })]);

    return el("li", {}, [
      el("button", {
        className: "list-row",
        "data-module": module.id,
        onClick: function () { context.navigate("module/" + module.id); }
      }, [
        el("span", { className: "chip", "aria-hidden": "true" }, [module.symbol]),
        el("span", { className: "list-row__text" }, [
          el("span", { className: "list-row__title" }, [module.title[language]]),
          el("span", { className: "list-row__subtitle" }, [module.description[language]])
        ]),
        stagePill,
        el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
      ])
    ]);
  }

  // ===== Home screen entries by level (0.13.0) =====

  /** Numbers shown in the subtitle of one home entry of a level. */
  function levelEntryCounts(kind, level) {
    const ofLevel = function (list) { return list.filter(function (item) { return item.level === level; }); };
    if (kind === "lessons") return { count: ofLevel(AppData.lessons.UNITS).length };
    if (kind === "vocab") {
      const decks = ofLevel(AppData.vocabulary.DECKS);
      return { decks: decks.length, cards: decks.reduce(function (sum, deck) { return sum + deck.cards.length; }, 0).toLocaleString(AppText.getLanguage()) };
    }
    if (kind === "verbs") return { count: AppData.verbs ? ofLevel(AppData.verbs.VERBS).length : 0 };
    if (kind === "exam") return { count: ofLevel(AppData.exams.TESTS).length };
    return null;
  }

  /** Title and subtitle of one home entry; some read differently per level or count. */
  function levelEntryTexts(kind, level) {
    const counts = levelEntryCounts(kind, level) || {};
    const fill = Object.assign({ level: level }, counts);
    if (kind === "exam") {
      const many = counts.count > 1;
      return { title: t(many ? "home.entry.exams" : "home.entry.exam", fill), subtitle: t(many ? "home.entry.examsSub" : "home.entry.examSub", fill) };
    }
    if (kind === "verbs") return { title: t("home.entry.verbs", fill), subtitle: t("home.entry.verbsSub." + level, fill) };
    return { title: t("home.entry." + kind, fill), subtitle: t("home.entry." + kind + "Sub", fill) };
  }

  /** Opens what one home entry stands for, filtered to its level where the module has levels. */
  function openLevelEntry(kind, level, context) {
    if (kind === "vocab") {
      // The review page keeps its own level chooser: open it on this level.
      context.getData().settings.reviewLevel = level;
      context.saveData();
      context.navigate("module/review");
      return;
    }
    const routes = {
      pronunciation: "module/pronunciation",
      lessons: "module/lessons/level/" + level,
      verbs: "module/verbs/level/" + level,
      cases: "module/cases",
      real: "module/real",
      exam: "module/exam/level/" + level
    };
    context.navigate(routes[kind]);
  }

  /** One row of a level's list on the home screen. */
  function buildLevelEntryRow(entry, level, context) {
    const texts = levelEntryTexts(entry.kind, level);
    return el("li", {}, [
      el("button", {
        className: "list-row",
        "data-home-entry": level + "-" + entry.kind,
        onClick: function () { openLevelEntry(entry.kind, level, context); }
      }, [
        el("span", { className: "chip", "aria-hidden": "true" }, [entry.symbol]),
        el("span", { className: "list-row__text" }, [
          el("span", { className: "list-row__title" }, [texts.title]),
          el("span", { className: "list-row__subtitle" }, [texts.subtitle])
        ]),
        el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
      ])
    ]);
  }

  /**
   * Main screen: greeting, a card with two counters (minutes today and
   * streak), progress bars, phrases of the day, then (since 0.13.0) one list
   * per level A1 / A2 / B1 in the order to learn it, the "Search words"
   * button (0.14.5, opens the global search of js/screens-review.js) and Friends.
   * The header already says "Ahoj!", so the greeting uses the nickname
   * ("Ahoj, Mariano!") or, without one, "Vitaj!" (welcome).
   */
  function home(container, context) {
    // The Spanish course has its own main page, which is its home screen.
    if (isSpanishCourse() && window.AppModuleScreens && AppModuleScreens.spanish) {
      AppModuleScreens.spanish(container, context, []);
      return;
    }

    const data = context.getData();
    const nickname = data.settings.nickname.trim();
    const greeting = nickname
      ? t("home.greetingWithName", { name: nickname })
      : t("home.greeting");

    // data-live-minutes: main.js updates these numbers every new minute
    // while the home screen is open (see refreshVisibleMinutes there).
    const statsCard = el("div", { className: "card stats" }, [
      el("div", { className: "stat" }, [
        el("span", { className: "stat__value", "data-live-minutes": "today" }, [String(AppStudyTime.minutesToday(data))]),
        el("span", { className: "stat__label" }, [t("home.minutesToday")])
      ]),
      el("div", { className: "stat" }, [
        el("span", { className: "stat__value" }, [String(context.getStreak())]),
        el("span", { className: "stat__label" }, [t("home.streak") + " (" + t("home.days") + ")"])
      ])
    ]);

    // The 3 phrases of the day: the same all day, new ones tomorrow (see srs.js).
    const language = AppText.getLanguage();
    const phrasesCard = el("ul", { className: "card list" }, AppSRS.dailyPhrases(AppSRS.today(), 3).map(function (phrase) {
      return el("li", { className: "phrase-row" }, [
        el("div", { className: "phrase-row__text" }, [
          el("span", { className: "phrase-row__sk" }, [phrase.sk]),
          el("span", { className: "muted small" }, [phrase[language]])
        ]),
        AppQuiz.speakButton(phrase.sk)
      ]);
    }));

    // Since 0.13.0 everything is listed by level (as in the Spanish course):
    // one label and one list per level, each entry in the order to learn it
    // (AppModules.LEVEL_PLAN), then Friends.
    const levelLists = [];
    AppProgress.LEVELS.forEach(function (level) {
      levelLists.push(
        sectionLabel(t("lessons.level", { level: level })),
        el("ul", { className: "card list", "data-home-level": level }, AppModules.LEVEL_PLAN[level].map(function (entry) {
          return buildLevelEntryRow(entry, level, context);
        }))
      );
    });
    const friendsModule = AppModules.findById("friends");

    container.append(
      buildHeader(t("app.name"), null, context),
      el("section", { className: "content" }, [
        el("h2", { className: "greeting" }, [greeting]),
        el("p", { className: "greeting-sub muted" }, [t("home.subtitle")]),
        statsCard,
        sectionLabel(t("home.progressTitle")),
        el("div", { className: "card field" }, [
          AppProgress.levelBars(data),
          el("p", { className: "muted small home-time", "data-live-minutes": "week" }, [t("home.timeLine", {
            week: AppStudyTime.minutesThisWeek(data)
          })])
        ]),
        sectionLabel(t("home.phrasesTitle")),
        phrasesCard
      ].concat(levelLists, [
        // Global word search (every level and own decks), right above Friends.
        el("button", {
          className: "btn btn--secondary btn--block home-search",
          type: "button",
          "data-home-search": "",
          onClick: function () { context.navigate("module/review/search"); }
        }, [icon("search"), t("home.search")]),
        sectionLabel(t("home.friendsTitle")),
        el("ul", { className: "card list" }, [buildModuleRow(friendsModule, context)])
      ])),
      buildBottomNav("home", context)
    );
  }

  // ===== Module screen =====

  /**
   * Page for one module. A module that is ready hands over to its own
   * screen file; the others show which stage brings them.
   * `subParts` is the rest of the address, e.g. ["case", "gen"].
   */
  function module(container, context, moduleId, subParts) {
    const moduleInfo = AppModules.findById(moduleId);
    // Unknown address, or a Slovak-course module while following the Spanish
    // course (its screens need Spanish or English): go back home.
    if (!moduleInfo || (isSpanishCourse() && !AppModules.isAvailableIn(moduleInfo, "sk"))) {
      context.navigate("home");
      return;
    }

    const moduleScreen = window.AppModuleScreens && window.AppModuleScreens[moduleId];
    if (moduleInfo.ready && moduleScreen) {
      moduleScreen(container, context, subParts || []);
      return;
    }

    const language = AppText.getLanguage();
    container.append(
      buildHeader(moduleInfo.title[language], "home", context),
      el("section", { className: "content module-page" }, [
        el("div", { className: "chip chip--large", "aria-hidden": "true" }, [moduleInfo.symbol]),
        el("h2", {}, [t("module.notReadyTitle")]),
        el("p", {}, [t("module.notReadyBody", { stage: moduleInfo.stage })]),
        el("div", { className: "card" }, [
          el("span", { className: "muted" }, [icon("clock")]),
          el("span", {}, [t("module.comingInStage", { stage: moduleInfo.stage })])
        ])
      ]),
      buildBottomNav("home", context)
    );
  }

  // ===== Settings screen =====

  /** Card with the current course; tapping it opens the course screen. */
  function buildCourseCard(context) {
    const currentCode = context.getData().settings.baseLanguage;
    const course = AppText.COURSES.find(function (item) { return item.code === currentCode; }) || AppText.COURSES[0];
    return el("ul", { className: "card list" }, [
      el("li", {}, [
        el("button", {
          className: "list-row",
          "data-open-courses": "",
          onClick: function () { context.navigate("language"); }
        }, [
          el("span", { className: "list-row__text" }, [
            el("span", { className: "list-row__title" }, [course.title]),
            el("span", { className: "list-row__subtitle" }, [course.hint])
          ]),
          el("span", { className: "list-row__chevron" }, [icon("chevronRight")])
        ])
      ])
    ]);
  }

  /** Nickname field with its save button. */
  function buildNicknameForm(context) {
    const input = el("input", {
      id: "nickname",
      type: "text",
      maxlength: "20", // keeps the leaderboard tidy
      autocomplete: "nickname",
      placeholder: t("settings.nicknamePlaceholder"),
      value: context.getData().settings.nickname
    });

    return el("form", {
      className: "field",
      onSubmit: function (event) {
        event.preventDefault(); // stay on the page instead of reloading it
        context.updateSettings({ nickname: input.value.trim() });
        AppUI.showToast(t("settings.saved"));
      }
    }, [
      el("label", { for: "nickname", className: "muted" }, [t("settings.nicknameHint")]),
      el("div", { className: "field__row" }, [input, el("button", { className: "btn", type: "submit" }, [t("settings.save")])])
    ]);
  }

  /** Export and import buttons for the progress backup file. */
  function buildBackupCard(context) {
    // Hidden file picker, opened by the "Load" button.
    const fileInput = el("input", {
      type: "file",
      accept: "application/json,.json",
      className: "visually-hidden",
      onChange: function () {
        const file = fileInput.files[0];
        if (!file) return;
        file.text().then(function (fileText) {
          const worked = AppStorage.importFromText(fileText);
          AppUI.showToast(t(worked ? "settings.importOk" : "settings.importFail"));
          if (worked) context.reloadData();
        });
      }
    });

    return el("div", { className: "card field" }, [
      el("p", { className: "muted small" }, [t("settings.backupHint")]),
      el("div", { className: "button-row", style: "margin-top: 12px" }, [
        el("button", { className: "btn", onClick: AppStorage.exportToFile }, [icon("download"), t("settings.export")]),
        el("button", { className: "btn btn--secondary", onClick: function () { fileInput.click(); } }, [icon("upload"), t("settings.import")])
      ]),
      fileInput
    ]);
  }

  /**
   * Joined buttons Automatic / Light / Dark. The choice is saved and applied
   * at once (theme.js); "Automatic" follows the phone's own setting.
   */
  function buildThemeSelector(context) {
    const current = context.getData().settings.theme || "auto";
    const buttons = AppTheme.CHOICES.map(function (choice) {
      return el("button", {
        type: "button",
        className: "segmented__option" + (choice === current ? " segmented__option--active" : ""),
        "aria-pressed": String(choice === current),
        "data-theme-choice": choice,
        onClick: function () {
          context.getData().settings.theme = choice;
          context.saveData();
          AppTheme.apply(choice);
          buttons.forEach(function (button) {
            const active = button.getAttribute("data-theme-choice") === choice;
            button.classList.toggle("segmented__option--active", active);
            button.setAttribute("aria-pressed", String(active));
          });
        }
      }, [t("settings.theme_" + choice)]);
    });
    return el("div", { className: "segmented segmented--three", role: "group", "aria-label": t("settings.theme") }, buttons);
  }

  /** Settings screen: course, look, nickname, backup and app information. */
  function settings(container, context) {
    const offlineText = context.isOfflineReady() ? t("settings.offlineReady") : t("settings.offlineNotReady");

    container.append(
      buildHeader(t("settings.title"), null, context),
      el("section", { className: "content" }, [
        sectionLabel(t("settings.course")),
        buildCourseCard(context),
        el("p", { className: "muted small note" }, [t("settings.courseHint")]),
        sectionLabel(t("settings.theme")),
        buildThemeSelector(context),
        el("p", { className: "muted small note" }, [t("settings.themeHint")]),
        sectionLabel(t("settings.nickname")),
        el("div", { className: "card" }, [buildNicknameForm(context)]),
        sectionLabel(t("settings.backupTitle")),
        buildBackupCard(context),
        sectionLabel(t("settings.aboutTitle")),
        el("div", { className: "card field" }, [
          el("p", { className: "small" }, [t("settings.version", { version: context.appVersion })]),
          el("p", { className: "muted small", id: "offline-status" }, [offlineText]),
          el("p", { className: "muted small" }, [t("settings.credits")])
        ])
      ]),
      buildBottomNav("settings", context)
    );
  }

  // ===== Public interface =====

  window.AppScreens = {
    courseChoice: courseChoice,
    home: home,
    module: module,
    settings: settings,
    syncBottomBack: syncBottomBack,
    // Shared pieces, used by the module screen files.
    parts: {
      buildHeader: buildHeader,
      buildBottomNav: buildBottomNav,
      sectionLabel: sectionLabel
    }
  };
})();
