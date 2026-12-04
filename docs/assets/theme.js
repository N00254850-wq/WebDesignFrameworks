const button = document.querySelector("[data-theme-toggle]");
const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  button.setAttribute("aria-pressed", theme === "dark");
  button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

setTheme(root.dataset.theme);

button.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  setTheme(next);
});