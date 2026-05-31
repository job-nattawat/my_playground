const themeToggle = document.getElementById("theme-toggle");
const yearEl = document.getElementById("year");

yearEl.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", "light");
  themeToggle.setAttribute("aria-pressed", "true");
}

themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const nextTheme = isLight ? "dark" : "light";

  if (nextTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }

  localStorage.setItem("theme", nextTheme);
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "light"));
});
