/*
 * exercise-marks.js — Exercises the learner marks as "understood" by
 * swiping them to the right in a practice (swipe left to un-mark). Since
 * 0.12.2 a right answer in the practice marks the exercise too (quiz.js).
 *
 * Which exercises can be marked (each has a fixed place in the data, so its
 * mark can be found again the next time):
 *   lesson:<unitId>#<n>      -> exercise n of a lesson unit (A1, A2, B1)
 *   real:<situationId>#<n>   -> exercise n of a real-life situation
 *   case:<caseId>#<n>        -> sentence n of AppData.cases.EXERCISES (its
 *                               section is the case of the right answer)
 *   verbs:<topicId>#<n>      -> written exercise n of a verb topic
 *   casetopic:<topicId>#<n>  -> exercise n of a case topic (adjectives,
 *                               pronouns… in AppData.cases.TOPICS, 0.9.0)
 *   es-lesson:<unitId>#<n>   -> exercise n of a Spanish-course lesson
 *                               (AppData.spanish.UNITS, 0.10.0)
 * The verb drills made at random from the tables change every time, so they
 * cannot be marked.
 *
 * The part before "#" is the section (the same key progress.js uses). When
 * every exercise of a section is marked, the section is marked as completed
 * (thin outline in the lists); un-marking one of them un-completes it.
 *
 * How to use:
 *   AppMarks.exerciseKey("lesson:a1-1", 3)    -> "lesson:a1-1#3"
 *   AppMarks.isMarked(data, "lesson:a1-1#3")  -> true / false
 *   AppMarks.setMarked(context, key, true)    -> saves; returns true if the section's completion changed
 *   AppMarks.count(data, "lesson:a1-1")       -> { done: 5, total: 8 } (total 0: nothing to mark)
 *   AppMarks.countLine(data, sectionKey)      -> "Ejercicios entendidos: 5 de 8" paragraph, or null
 *   AppMarks.shortCount(data, sectionKey)     -> "5/8 entendidos", or "" if none are marked
 *
 * Saved data: progress.understood = { "lesson:a1-1#3": "2026-11-30", … } (date of the mark).
 *
 * Depends on: ui.js, i18n.js, srs.js (AppSRS.today), friends.js (AppFriends.syncSoon)
 * and the data files (lessons, real life, cases, verbs).
 */

(function () {
  "use strict";

  const el = AppUI.el;
  const t = AppText.t;

  // ===== Keys =====

  function exerciseKey(sectionKey, index) {
    return sectionKey + "#" + index;
  }

  /** The section part of an exercise key: "lesson:a1-1#3" -> "lesson:a1-1". */
  function sectionOf(exerciseKey) {
    return exerciseKey.split("#")[0];
  }

  /**
   * Every exercise key of a section, or [] if the section has no markable
   * exercises (pronunciation, decks…). Looks the section up in the data.
   */
  function sectionExerciseKeys(sectionKey) {
    const kind = sectionKey.split(":")[0];
    const id = sectionKey.slice(kind.length + 1);
    let count = 0;

    if (kind === "lesson") {
      const unit = AppData.lessons.UNITS.find(function (item) { return item.id === id; });
      count = unit ? unit.exercises.length : 0;
    } else if (kind === "real" && AppData.realLife) {
      const situation = AppData.realLife.SITUATIONS.find(function (item) { return item.id === id; });
      count = situation ? situation.exercises.length : 0;
    } else if (kind === "verbs" && AppData.verbs) {
      const topic = AppData.verbs.TOPICS.find(function (item) { return item.id === id; });
      count = topic ? topic.exercises.length : 0;
    } else if (kind === "casetopic" && AppData.cases.TOPICS) {
      const caseTopic = AppData.cases.TOPICS.find(function (item) { return item.id === id; });
      count = caseTopic ? caseTopic.exercises.length : 0;
    } else if (kind === "es-lesson" && AppData.spanish) {
      const spanishUnit = AppData.spanish.UNITS.find(function (item) { return item.id === id; });
      count = spanishUnit ? spanishUnit.exercises.length : 0;
    } else if (kind === "case") {
      // Case sentences are numbered in the shared list, not per case.
      const keys = [];
      AppData.cases.EXERCISES.forEach(function (exercise, index) {
        if (exercise.answerCase === id) keys.push(exerciseKey(sectionKey, index));
      });
      return keys;
    }

    const keys = [];
    for (let index = 0; index < count; index++) keys.push(exerciseKey(sectionKey, index));
    return keys;
  }

  // ===== Saved marks =====

  function marksMap(data) {
    if (!data.progress.understood) data.progress.understood = {};
    return data.progress.understood;
  }

  function isMarked(data, key) {
    return Boolean(marksMap(data)[key]);
  }

  /** How many exercises of a section are marked. */
  function count(data, sectionKey) {
    const keys = sectionExerciseKeys(sectionKey);
    const done = keys.filter(function (key) { return isMarked(data, key); }).length;
    return { done: done, total: keys.length };
  }

  /**
   * Completes the section when all its exercises are marked, and un-completes
   * it when one is un-marked. Returns true if the completion changed.
   */
  function updateSectionCompletion(data, sectionKey) {
    const stats = count(data, sectionKey);
    if (!stats.total) return false;
    if (!data.progress.completed) data.progress.completed = {};
    const completed = data.progress.completed;
    const allMarked = stats.done === stats.total;

    if (allMarked && !completed[sectionKey]) { completed[sectionKey] = AppSRS.today(); return true; }
    if (!allMarked && completed[sectionKey]) { delete completed[sectionKey]; return true; }
    return false;
  }

  /**
   * Marks or un-marks one exercise and saves. If the section's completion
   * changed, the friends' table is told too. Returns true in that case.
   */
  function setMarked(context, key, marked) {
    const data = context.getData();
    const marks = marksMap(data);
    if (marked) marks[key] = AppSRS.today();
    else delete marks[key];

    const sectionChanged = updateSectionCompletion(data, sectionOf(key));
    if (sectionChanged && data.progress.friendsSync) data.progress.friendsSync.pending = true;
    context.saveData();
    if (sectionChanged) AppFriends.syncSoon(data, context.saveData, true);
    return sectionChanged;
  }

  // ===== Building blocks for the screens =====

  /**
   * "Ejercicios entendidos: 5 de 8" for a section page; null if the section has nothing to mark.
   * `textFn` (optional) is where the text comes from, e.g. AppTextSk.t in the Spanish course.
   */
  function countLine(data, sectionKey, textFn) {
    const stats = count(data, sectionKey);
    if (!stats.total) return null;
    return el("p", { className: "muted small marks-count", "data-marks": sectionKey }, [
      (textFn || t)("marks.count", { done: stats.done, total: stats.total })
    ]);
  }

  /** Short text for a list row subtitle ("5/8 entendidos"); "" while nothing is marked. `textFn` as above. */
  function shortCount(data, sectionKey, textFn) {
    const stats = count(data, sectionKey);
    if (!stats.total || !stats.done) return "";
    return (textFn || t)("marks.short", { done: stats.done, total: stats.total });
  }

  window.AppMarks = {
    exerciseKey: exerciseKey,
    sectionOf: sectionOf,
    sectionExerciseKeys: sectionExerciseKeys,
    isMarked: isMarked,
    setMarked: setMarked,
    count: count,
    countLine: countLine,
    shortCount: shortCount
  };
})();
