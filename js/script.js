const btnLang = document.getElementById("btn-lang");
const i18nTexts = document.querySelectorAll("[data-i18n]");
let currentLang = "es";

function updateLanguage(lang) {
  i18nTexts.forEach(el => {
    el.hidden = !el.dataset.i18n.endsWith(lang);
  });

  btnLang.textContent = lang.toUpperCase();
  currentLang = lang;
}

btnLang.addEventListener("click", () => {
  const nextLang = currentLang === "es" ? "en" : "es";
  updateLanguage(nextLang);
});
updateLanguage("es");


const fallingContainers = document.querySelectorAll(".falling-container");
function playFallingAnimation(duration = 10000) {
  fallingContainers.forEach((c) => c.classList.add("active"));

  setTimeout(() => {
    fallingContainers.forEach((c) => c.classList.remove("active"));
  }, duration);
}

const btnTheme = document.getElementById("btn-theme");
btnTheme.addEventListener("click", () => {
  const currentTheme = document.body.getAttribute("data-theme");
  if (currentTheme === "dark") {
    document.body.removeAttribute("data-theme");
    btnTheme.textContent = "🌙";
  } else {
    document.body.setAttribute("data-theme", "dark");
    btnTheme.textContent = "☀️";
  }
  playFallingAnimation(10000);
});
playFallingAnimation(10000);

window.addEventListener("load", () => {
  if (window.location.hash) {
    window.scrollTo(0, 0);
    history.replaceState(null, "", window.location.pathname);
  }
});
