/*
  ================================
  ПЕРЕКЛЮЧЕНИЕ ТЕМЫ (общий модуль)
  ================================
  Тема хранится в localStorage под ключом familyBudgetTheme.
  Значения: "light" или "dark".
*/

(function applySavedThemeEarly() {
  var savedTheme = localStorage.getItem("familyBudgetTheme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }
})();

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function updateThemeIcon() {
  var icon = document.getElementById("themeIcon");
  if (!icon) return;
  /* Луна — предложить тёмную тему; солнце — вернуться к светлой */
  icon.textContent = getCurrentTheme() === "dark" ? "☀️" : "🌙";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("familyBudgetTheme", theme);
  updateThemeIcon();
}

function toggleTheme() {
  var nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
}

document.addEventListener("DOMContentLoaded", updateThemeIcon);
