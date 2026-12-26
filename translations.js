/* ==========================================
   BAKERY — WEBSITE TRANSLATIONS
   English / Russian
   ========================================== */

const bakeryTranslations = {

  en: {
    announcement: "A little more to enjoy · Yerevan · Since 2020",
    navHome: "Home",
    navMenu: "Menu",
    navStory: "Our story",
    navLocations: "Locations",
    navContact: "Contact",
    visitUs: "Visit us",
     heroEyebrow: "BAKERY · CAFE & MORE · YEREVAN",
heroBig: "BIG",
heroCroissants: "CROISSANTS.",
heroBigger: "BIGGER",
heroMoments: "MOMENTS.",
heroIntro: "A little more to enjoy, a little more to love.",
heroButton: "EXPLORE OUR MENU",
  },

  ru: {
    announcement: "Ещё немного удовольствия · Ереван · С 2020 года",
    navHome: "Главная",
    navMenu: "Меню",
    navStory: "Наша история",
    navLocations: "Адреса",
    navContact: "Контакты",
    visitUs: "К нам",
   heroEyebrow: "BAKERY · КАФЕ И НЕ ТОЛЬКО · ЕРЕВАН",
heroBig: "БОЛЬШИЕ",
heroCroissants: "КРУАССАНЫ.",
heroBigger: "БОЛЬШЕ",
heroMoments: "МОМЕНТЫ.",
heroIntro: "Больше удовольствия, больше поводов для радости.",
heroButton: "СМОТРЕТЬ МЕНЮ",
  }

};

console.log("Bakery translations are ready.");
/* ==========================================
   LANGUAGE SWITCHING
   ========================================== */

function applyBakeryLanguage(language) {

  const dictionary = bakeryTranslations[language];

  if (!dictionary) return;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
    }

  });

  document.querySelectorAll(".language-option").forEach(button => {

    const isActive = button.dataset.lang === language;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));

  });

  localStorage.setItem("bakery-language", language);

}


/* Connect language buttons */

document.querySelectorAll(".language-option").forEach(button => {

  button.addEventListener("click", () => {
    applyBakeryLanguage(button.dataset.lang);
  });

});


/* Restore saved language */

const savedBakeryLanguage =
  localStorage.getItem("bakery-language") || "en";

applyBakeryLanguage(savedBakeryLanguage);
