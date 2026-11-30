/*
 * theme.js — Light or dark look of the app (version 0.8.1).
 *
 * The learner chooses in Settings: "auto" (follow the phone's own setting,
 * the default), "light" or "dark". This file puts the result on the page as
 * <html data-theme="light|dark">; css/styles.css has the dark colours under
 * html[data-theme="dark"]. It also paints the phone's status bar to match.
 *
 * It is loaded in <head>, before the page is drawn, so the app never flashes
 * in the wrong colours. That is why it reads the saved choice straight from
 * localStorage instead of waiting for storage.js.
 *
 * How to use:
 *   AppTheme.apply("dark")   -> uses that choice now ("auto" | "light" | "dark")
 *   AppTheme.CHOICES         -> ["auto", "light", "dark"]
 *
 * Depends on: nothing (the storage key must match STORAGE_KEY in storage.js).
 */

(function () {
  "use strict";

  // ===== Configuration =====

  const STORAGE_KEY = "po-slovensky-data"; // same as in storage.js
  const CHOICES = ["auto", "light", "dark"];
  // Status bar colour = page background of each theme (see --bg in styles.css).
  const STATUS_BAR = { light: "#f4f5f7", dark: "#0e1014" };

  // The phone's own setting, and whether it changes while the app is open.
  const systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  let currentChoice = "auto";

  // ===== Logic =====

  /** The saved choice, or "auto" if there is none (or the data cannot be read). */
  function savedChoice() {
    try {
      const data = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
      const choice = data.settings && data.settings.theme;
      return CHOICES.indexOf(choice) >= 0 ? choice : "auto";
    } catch (error) {
      return "auto";
    }
  }

  /** "light" or "dark" for a choice ("auto" asks the phone). */
  function resolve(choice) {
    if (choice === "light" || choice === "dark") return choice;
    return systemDark && systemDark.matches ? "dark" : "light";
  }

  /** Puts the theme on the page and paints the status bar. */
  function apply(choice) {
    currentChoice = CHOICES.indexOf(choice) >= 0 ? choice : "auto";
    const theme = resolve(currentChoice);
    document.documentElement.setAttribute("data-theme", theme);
    const statusBar = document.querySelector('meta[name="theme-color"]');
    if (statusBar) statusBar.setAttribute("content", STATUS_BAR[theme]);
  }

  // In "auto", follow the phone when it switches (for example at night).
  if (systemDark) {
    const onSystemChange = function () { if (currentChoice === "auto") apply("auto"); };
    if (systemDark.addEventListener) systemDark.addEventListener("change", onSystemChange);
    else if (systemDark.addListener) systemDark.addListener(onSystemChange); // older browsers
  }

  apply(savedChoice());

  window.AppTheme = { CHOICES: CHOICES, apply: apply };
})();
