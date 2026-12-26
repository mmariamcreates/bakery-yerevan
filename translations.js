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
croissantEyebrow: "THE BEST AND BIGGEST CROISSANTS IN YEREVAN",
croissantTitleLine1: "Size matters.",
croissantTitleLine2: "Especially when it's a croissant.",
croissantDescription: "Not your everyday croissant. Discover our oversized favourites, made for a great start to the day, moments with loved ones and unforgettable first bites.",
croissantButton: "EXPLORE OUR BIG CROISSANTS",
signatureEyebrow: "A TASTE OF YEREVAN BAKERY",
signatureTitleLine1: "Made for your",
signatureTitleLine2: "little moments.",
signatureDescription: "From golden, buttery layers to your favourite coffee and something sweet. Discover the little things that make every visit special.",
signatureButton: "Discover the full menu",
storyBigEyebrow: "A LITTLE BIGGER. A LOT MORE INDULGENT.",
storyBigTitle1: "Big Croissants.",
storyBigTitle2: "Big feelings.",
storyBigDescription: "Not your everyday croissant. Discover our oversized favourites, made for slow mornings, shared moments and unforgettable first bites.",
storyBigLink: "Explore big croissants",
storyClassicEyebrow: "GOLDEN LAYERS. ENDLESS FAVOURITES.",
storyClassicTitle1: "The classics",
storyClassicTitle2: "never get old.",
storyClassicDescription: "Delicate, flaky and baked to golden perfection. From filled croissants to irresistible pastry rolls, there's always another favourite to discover.",
storyClassicLink: "Explore our pastries",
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
croissantEyebrow: "САМЫЕ БОЛЬШИЕ И ЛУЧШИЕ КРУАССАНЫ ЕРЕВАНА",
croissantTitleLine1: "Размер имеет значение.",
croissantTitleLine2: "Особенно когда это круассан.",
croissantDescription: "Это не обычные круассаны. Откройте для себя наши фирменные круассаны увеличенного размера — для приятного начала дня, встреч с близкими и незабываемого первого кусочка.",
croissantButton: "ПОПРОБОВАТЬ НАШИ БОЛЬШИЕ КРУАССАНЫ",
signatureEyebrow: "ВКУС YEREVAN BAKERY",
signatureTitleLine1: "Создано для ваших",
signatureTitleLine2: "маленьких радостей.",
signatureDescription: "От золотистых, нежных и хрустящих слоёв до любимого кофе и чего-нибудь сладкого. Откройте для себя маленькие удовольствия, которые делают каждый визит особенным.",
signatureButton: "ОТКРОЙТЕ ВСЁ МЕНЮ",
storyBigEyebrow: "НЕМНОГО БОЛЬШЕ. НАМНОГО БОЛЬШЕ УДОВОЛЬСТВИЯ.",
storyBigTitle1: "Размер имеет значение.",
storyBigTitle2: "Особенно когда это круассан.",
storyBigDescription: "Это не обычные круассаны. Откройте для себя наши фирменные круассаны увеличенного размера — для приятного начала дня, встреч с близкими и незабываемого первого кусочка.",
storyBigLink: "ОТКРЫТЬ МИР БОЛЬШИХ КРУАССАНОВ",
storyClassicEyebrow: "ЗОЛОТИСТЫЕ СЛОИ. ЛЮБИМЫЕ ВКУСЫ БЕЗ КОНЦА.",
storyClassicTitle1: "Классика,",
storyClassicTitle2: "которая всегда в моде.",
storyClassicDescription: "Нежные, хрустящие, с золотистой корочкой — выпеченные до совершенства. От круассанов с начинкой до аппетитных слоёных рулетиков — здесь всегда найдётся что-то новое, что станет вашим любимым.",
storyClassicLink: "ОТКРЫТЬ МИР НАШЕЙ ВЫПЕЧКИ",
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
