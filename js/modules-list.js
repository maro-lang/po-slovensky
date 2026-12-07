/*
 * modules-list.js — The list of learning modules shown on the home screen.
 *
 * How to use: read AppModules.ALL. Each entry has
 *   id       -> short name used in the address (#/module/<id>)
 *   symbol   -> short text drawn on the module's card
 *   colorKey -> which colour from css/styles.css the card uses
 *   stage    -> stage of the plan in which the module is built
 *   title / description -> texts in Spanish (es) and English (en)
 *   course   -> which course the module belongs to (0.11.0):
 *               (missing) the Slovak course, explained in Spanish or English;
 *               "es"   the Spanish course for Slovak speakers: not listed on
 *                      the Slovak home screen, it is the home screen of
 *                      whoever picks "Slovenčina → Español";
 *               "both" Friends (table and chat), shared by everyone, so one
 *                      group can mix people who learn different languages.
 *
 * The order of ALL is the order of the modules' own pages; since 0.13.0 the
 * home screen of the Slovak course shows LEVEL_PLAN instead (below).
 *
 * Depends on: nothing. When a module is built, its `stage` stays as a
 * record and `ready` becomes true (stage 2: lessons, cases, pronunciation; stage 3: review; stage 4: friends;
 * stage 5: verbs, A2 lessons and the exam; stage 6: B1 lessons, real-life Slovak;
 * stage 7: the Spanish course for Slovak speakers, 0.10.0).
 *
 * The stages follow the plan in caracteristicas-v1.md (one folder up).
 */

(function () {
  "use strict";

  const ALL = [
    {
      id: "lessons",
      symbol: "B1",
      colorKey: "blue",
      stage: 2,
      ready: true,
      title: { es: "Lecciones guiadas", en: "Guided lessons" },
      description: { es: "Unidades por nivel, de A1 a B1", en: "Units by level, from A1 to B1" }
    },
    {
      id: "cases",
      symbol: "Pád",
      colorKey: "purple",
      stage: 2,
      ready: true,
      title: { es: "Taller de casos", en: "Case workshop" },
      description: { es: "Los 6 casos, uno por vez", en: "The 6 cases, one at a time" }
    },
    {
      id: "pronunciation",
      symbol: "ä",
      colorKey: "teal",
      stage: 2,
      ready: true,
      title: { es: "Pronunciación", en: "Pronunciation" },
      description: { es: "Audio y diacríticos", en: "Audio and diacritics" }
    },
    {
      id: "review",
      symbol: "↻",
      colorKey: "green",
      stage: 3,
      ready: true,
      title: { es: "Repaso espaciado", en: "Spaced review" },
      description: { es: "Tarjetas con imágenes", en: "Cards with pictures" }
    },
    {
      id: "verbs",
      symbol: "ísť",
      colorKey: "coral",
      stage: 5,
      ready: true,
      title: { es: "Verbos", en: "Verbs" },
      description: { es: "Conjugador, aspecto y movimiento", en: "Conjugator, aspect and motion" }
    },
    {
      id: "exam",
      symbol: "B1",
      colorKey: "red",
      stage: 5,
      ready: true,
      title: { es: "Modo examen", en: "Exam mode" },
      description: { es: "Simulacros A1, A2 y B1 con tiempo", en: "Timed A1, A2 and B1 mock tests" }
    },
    {
      id: "real",
      symbol: "BA",
      colorKey: "pink",
      stage: 6,
      ready: true,
      title: { es: "Eslovaco real", en: "Real-life Slovak" },
      description: { es: "Escenas de Bratislava con diálogos", en: "Bratislava scenes with dialogues" }
    },
    {
      // Spanish course for Slovak speakers (0.10.0): its screens are in Slovak,
      // so its card is written in Slovak in both base languages.
      id: "spanish",
      symbol: "ES",
      colorKey: "amber",
      stage: 7,
      ready: true,
      course: "es",
      title: { es: "Španielčina", en: "Španielčina" },
      description: { es: "Kurz španielčiny pre Slovákov · A1 – B1", en: "Kurz španielčiny pre Slovákov · A1 – B1" }
    },
    // "Friends" stays last on purpose: the learning modules come first.
    // It belongs to both courses: the same group and chat for everyone.
    {
      id: "friends",
      course: "both",
      symbol: "★",
      colorKey: "amber",
      stage: 4,
      ready: true,
      title: { es: "Amigos", en: "Friends" },
      description: { es: "Progreso del grupo y chat", en: "Group progress and chat" }
    }
  ];

  // ===== Home screen by level (0.13.0) =====
  // What the home screen of the Slovak course lists under each level, in the
  // order to learn it: every entry is its own row. Entries of a module that
  // has levels open that module filtered to the level; modules without levels
  // (pronunciation, case workshop, real-life Slovak) sit at the level and in
  // the place where they are best learned. Friends comes after the levels.
  //   kind   -> what the row opens and which counts its subtitle shows
  //   symbol -> short text on the row's chip
  const LEVEL_PLAN = {
    A1: [
      { kind: "pronunciation", symbol: "ä" },
      { kind: "lessons", symbol: "A1" },
      { kind: "vocab", symbol: "abc" },
      { kind: "verbs", symbol: "ísť" },
      { kind: "exam", symbol: "✓" }
    ],
    A2: [
      { kind: "lessons", symbol: "A2" },
      { kind: "vocab", symbol: "abc" },
      { kind: "cases", symbol: "Pád" },
      { kind: "verbs", symbol: "ísť" },
      { kind: "exam", symbol: "✓" }
    ],
    B1: [
      { kind: "lessons", symbol: "B1" },
      { kind: "vocab", symbol: "abc" },
      { kind: "real", symbol: "BA" },
      { kind: "exam", symbol: "✓" }
    ]
  };

  /** True when the module belongs to the Spanish course for Slovak speakers. */
  function isSpanishCourse(module) {
    return module.course === "es";
  }

  /**
   * True when the module can be used with the chosen base language:
   * "sk" (Spanish course) or "es" / "en" (Slovak course).
   */
  function isAvailableIn(module, baseLanguage) {
    if (module.course === "both") return true;
    return baseLanguage === "sk" ? isSpanishCourse(module) : !isSpanishCourse(module);
  }

  /** Returns the module with the given id, or undefined if it does not exist. */
  function findById(moduleId) {
    return ALL.find(function (module) { return module.id === moduleId; });
  }

  window.AppModules = {
    ALL: ALL,
    LEVEL_PLAN: LEVEL_PLAN,
    findById: findById,
    isSpanishCourse: isSpanishCourse,
    isAvailableIn: isAvailableIn
  };
})();
