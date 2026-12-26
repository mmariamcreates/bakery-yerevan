
/* ==========================================
   BAKERY — WEBSITE JAVASCRIPT
   Multi-page compatible
   ========================================== */


/* ==========================================
   01. PRODUCT CATALOG
   Only runs on pages with a product grid
   ========================================== */

const grid = document.getElementById("product-grid");

const products = window.BAKERY_PRODUCTS || [];


function renderProducts(filter = "all") {

  if (!grid) return;

  grid.innerHTML = "";

  const filteredProducts = products.filter(product => {

    return filter === "all" || product.category === filter;

  });


  filteredProducts.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";


    // PRODUCT IMAGE

    const imageBox = document.createElement("div");

    imageBox.className = "product-image";


    const img = document.createElement("img");

    img.src = `images/${product.image}`;

    img.alt = product.name || "Bakery product";

    img.loading = "lazy";


    img.onerror = () => {

      card.remove();

      console.warn("Image not found:", product.image);

    };


    imageBox.appendChild(img);


    // PRODUCT INFORMATION

    const meta = document.createElement("div");

    meta.className = "product-meta";


    const title = document.createElement("h3");

    const language = window.currentBakeryLanguage || "en";

title.textContent =
  language === "ru"
    ? (translations.ru.productNames?.[product.name] || product.name)
    : product.name;


    const category = document.createElement("span");

    const categoryKeys = {
  "big-croissants": "categoryBigCroissants",
  "classic-croissants": "categoryClassicCroissants",
  "croissant-rolls": "categoryCroissantRolls",
  "coffee": "categoryCoffee",
  "drinks": "categoryDrinks",
  "desserts": "categoryDesserts"
};

const categoryKey = categoryKeys[product.category];

category.textContent = categoryKey
  ? (translations[language][categoryKey] || product.category)
  : (product.category || "other").replaceAll("-", " ");

    meta.append(title, category);

    card.append(imageBox, meta);

    grid.appendChild(card);

  });


  if (window.ScrollTrigger) {

    ScrollTrigger.refresh();

  }

}


// Initial product display is handled after the translation
// dictionary and language system have been initialized.




/* ==========================================
   02. PRODUCT CATEGORY FILTERS
   Supports category links from other pages
   ========================================== */

/* ==========================================
   02. PRODUCT CATEGORY FILTERS
   Supports category links from other pages
   ========================================== */

const categoryButtons = document.querySelectorAll(".category-tab");


function activateCategory(filter) {
  const matchingButton = Array.from(categoryButtons).find(
    button => button.dataset.filter === filter
  );

  // If the URL contains an unknown category, show all products.
  const selectedFilter = matchingButton ? filter : "all";

  // Control the menu hero experiences.
  const menuHero = document.querySelector(".menu-page-hero");

  if (menuHero) {
    menuHero.classList.toggle(
      "menu-drinks-view",
      selectedFilter === "drinks"
    );

    menuHero.classList.toggle(
      "menu-orbit-view",
      selectedFilter === "all"
    );
  }

  categoryButtons.forEach(button => {
    const isActive = button.dataset.filter === selectedFilter;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
// Show the falling signature croissant only in Big Croissants.
if (selectedFilter === "big-croissants") {
  document.querySelector(".falling-big-croissant")?.remove();

  const fallingCroissant = document.createElement("img");

  fallingCroissant.src = "images/Raffaello and Bueno Mix.png";
  fallingCroissant.alt = "Raffaello and Bueno Mixed Big Croissant";
  fallingCroissant.className = "falling-big-croissant";

  document.body.appendChild(fallingCroissant);

  fallingCroissant.addEventListener("animationend", () => {
    fallingCroissant.remove();
  }, { once: true });
}
  renderProducts(selectedFilter);
}


// Read a category from the URL hash when the menu page opens.
if (grid) {
  const requestedCategory = window.location.hash.slice(1);

  const validCategories = [
    "all",
    "big-croissants",
    "classic-croissants",
    "croissant-rolls",
    "coffee",
    "drinks",
    "desserts"
  ];

  if (validCategories.includes(requestedCategory)) {
    activateCategory(requestedCategory);

    if (
      requestedCategory !== "all" &&
      requestedCategory !== "drinks"
    ) {
      window.addEventListener("load", () => {
        document.getElementById("menu-catalog")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, { once: true });
    }
  } else if (!window.location.hash) {
    // Show the circular orbit when Menu opens without a category.
    activateCategory("all");
  }
}

// Handle clicks on the circular orbit items.
document.querySelectorAll(".orbit-item").forEach(item => {
  item.addEventListener("click", event => {
    event.preventDefault();

    const filter = item.getAttribute("href").slice(1);

    activateCategory(filter);

    history.replaceState(null, "", `#${filter}`);

    document.getElementById("menu-catalog")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});
// Handle clicks on the category buttons.
if (categoryButtons.length) {
  categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
      activateCategory(button.dataset.filter || "all");
    });
  });
}


/* ==========================================
   03. MOBILE NAVIGATION
   Works across all website pages
   ========================================== */

const toggle = document.querySelector(".menu-toggle");

const nav = document.querySelector(".main-nav");


if (toggle && nav) {

  function closeNavigation() {

    nav.classList.remove("open");

    toggle.setAttribute("aria-expanded", "false");

    const language = window.currentBakeryLanguage || "en";

toggle.setAttribute(
  "aria-label",
  translations[language][
    isOpen ? "closeNavigation" : "openNavigation"
  ]
);

}


  // OPEN / CLOSE MENU

  toggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    toggle.setAttribute("aria-expanded", String(isOpen));

    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });


  // CLOSE AFTER CLICKING A LINK

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeNavigation);

  });


  // CLOSE WITH ESCAPE

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      closeNavigation();

    }

  });


  // CLOSE WHEN CLICKING OUTSIDE

  document.addEventListener("click", event => {

    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {

      closeNavigation();

    }

  });

}



/* ==========================================
   04. ACTIVE NAVIGATION LINK
   Automatically identifies current page
   ========================================== */

const currentPage =
  window.location.pathname.split("/").pop() || "index.html";


document.querySelectorAll(".main-nav a").forEach(link => {

  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {

    link.classList.add("active");

  } else {

    link.classList.remove("active");

  }

});



/* ==========================================
   05. CROISSANT PAGE TRANSITION
   Nutella Big Croissant
   ========================================== */

const croissantLaunch =
  document.querySelector(".croissant-launch");

const croissantTransition =
  document.getElementById("croissant-transition");


if (croissantLaunch && croissantTransition) {

  croissantLaunch.addEventListener("click", event => {

    // Respect reduced-motion preferences.

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

      return;

    }


    event.preventDefault();

    const destination = croissantLaunch.href;


    croissantTransition.classList.add("active");


    // Navigate after the transition animation.

    window.setTimeout(() => {

      window.location.href = destination;

    }, 1350);

  });

}



/* ==========================================
   06. SCROLL ANIMATIONS
   GSAP + ScrollTrigger
   ========================================== */

window.addEventListener("load", () => {


  // Respect accessibility preferences.

  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {

    return;

  }


  // Website must work even if GSAP fails to load.

  if (!window.gsap || !window.ScrollTrigger) {

    return;

  }


  gsap.registerPlugin(ScrollTrigger);



  /* ----------------------------------------
     HERO TEXT APPEARANCE
     ---------------------------------------- */

  const heroContent = document.querySelectorAll(".hero-copy > *");


  if (heroContent.length) {

    gsap.from(heroContent, {

      y: 24,

      opacity: 0,

      duration: 0.8,

      stagger: 0.12,

      ease: "power2.out"

    });

  }



  /* ----------------------------------------
     CROISSANT SCROLL MOVEMENT
     EXISTING ANIMATION PRESERVED
     ---------------------------------------- */

  const fallingCroissant =
    document.querySelector(".falling-croissant");

  const croissantStory =
    document.querySelector(".croissant-story");


  if (fallingCroissant && croissantStory) {

    gsap.fromTo(

      fallingCroissant,

      {

        y: -100,

        x: 35,

        rotation: -18,

        scale: 0.88

      },

      {

        y: 35,

        x: 0,

        rotation: 5,

        scale: 1,

        ease: "none",

        scrollTrigger: {

          trigger: croissantStory,

          start: "top 75%",

          end: "bottom 45%",

          scrub: 1

        }

      }

    );

  }



  /* ----------------------------------------
     CROISSANT LANDING SHADOW
     EXISTING ANIMATION PRESERVED
     ---------------------------------------- */

  const landingShadow =
    document.querySelector(".landing-shadow");


  if (landingShadow && croissantStory) {

    gsap.fromTo(

      landingShadow,

      {

        scaleX: 0.35,

        opacity: 0.15

      },

      {

        scaleX: 1,

        opacity: 0.8,

        ease: "none",

        scrollTrigger: {

          trigger: croissantStory,

          start: "top 60%",

          end: "bottom 45%",

          scrub: 1

        }

      }

    );

  }



  /* ----------------------------------------
     SIGNATURE COLLECTION APPEARANCE
     ---------------------------------------- */

  const signatureCards =
    document.querySelectorAll(".signature-card");


  if (signatureCards.length) {

    gsap.from(signatureCards, {

      y: 35,

      opacity: 0,

      duration: 0.7,

      stagger: 0.12,

      ease: "power2.out",

      scrollTrigger: {

        trigger: ".signature-grid",

        start: "top 85%"

      }

    });

  }



  /* ----------------------------------------
     GALLERY APPEARANCE
     ---------------------------------------- */

  const galleryImages =
    document.querySelectorAll(".gallery-grid img");


  if (galleryImages.length) {

    gsap.from(galleryImages, {

      y: 30,

      opacity: 0,

      duration: 0.7,

      stagger: 0.15,

      ease: "power2.out",

      scrollTrigger: {

        trigger: ".gallery-grid",

        start: "top 85%"

      }

    });

  }



  /* ----------------------------------------
     GENERAL SECTION APPEARANCE
     ---------------------------------------- */

  const animatedSections = document.querySelectorAll(
    ".home-intro, .brand-film-section, .story-section, .visit-section"
  );


  animatedSections.forEach(section => {

    gsap.from(section.children, {

      y: 25,

      opacity: 0,

      duration: 0.8,

      stagger: 0.12,

      ease: "power2.out",

      scrollTrigger: {

        trigger: section,

        start: "top 85%"

      }

    });

  });



  // Refresh after the page has loaded.

  ScrollTrigger.refresh();


  // Refresh again when images finish loading.

  document.querySelectorAll("img").forEach(img => {

    if (!img.complete) {

      img.addEventListener("load", () => {

        ScrollTrigger.refresh();

      }, { once: true });

      img.addEventListener("error", () => {

        ScrollTrigger.refresh();

      }, { once: true });

    }

  });

});

/* ==========================================
   07. WEBSITE LANGUAGE SYSTEM
   English / Russian
   ========================================== */
const translations = {

  en: {
    announcement: "BAKERY – CAFE & MORE · YEREVAN",

    navHome: "Home",
    navMenu: "Menu",
    navStory: "Our story",
    navLocations: "Locations",
    navContact: "Contact",
    visitUs: "VISIT US",
    getInTouch: "GET IN TOUCH",

    openNavigation: "Open navigation",
    closeNavigation: "Close navigation",
    mainNavigation: "Main navigation",
    chooseLanguage: "Choose language",

    footerTagline: "CAFE & MORE · YEREVAN",
    footerCopyright: "© 2026 BAKERY YEREVAN",
    backToTop: "BACK TO TOP",

    contactAnnouncement: "BAKERY – CAFE & MORE · YEREVAN",
    contactHeaderButton: "FOLLOW US",

    contactHeroEyebrow: "WE'D LOVE TO HEAR FROM YOU",
    contactHeroTitle1: "LET'S",
    contactHeroTitle2: "CONNECT.",
    contactHeroDescription: "Questions, collaborations, or simply want to say hello? We'd love to hear from you.",
    contactHeroButton: "SAY HELLO ON INSTAGRAM",

    contactHeadingEyebrow: "FIND YOUR WAY TO US",
    contactHeadingTitle1: "GOOD THINGS",
    contactHeadingTitle2: "HAPPEN HERE.",

    contactInstagramEyebrow: "FOLLOW OUR EVERYDAY",
    contactLocationsEyebrow: "COME VISIT",
    contactLocationsTitle: "Our Locations",
    contactMenuEyebrow: "SOMETHING DELICIOUS",
    contactMenuTitle: "Explore Our Menu",
    contactMenuDescription: "Croissants, coffee, desserts & more",

    contactClosingEyebrow: "BAKERY · CAFE & MORE · SINCE 2020",
    contactClosingTitle1: "SEE YOU",
    contactClosingTitle2: "SOON?",
    contactClosingButton: "FIND YOUR BAKERY",
    contactFooterNote: "MADE WITH LOVE & BUTTER.",

    // HOMEPAGE
    heroEyebrow: "FRESHLY BAKED IN YEREVAN",
    heroBig: "BIG",
    heroCroissants: "CROISSANTS.",
    heroBigger: "BIGGER",
    heroMoments: "MOMENTS.",
    heroIntro: "A little more butter. A little more joy. A lot more flavour.",
    heroButton: "DISCOVER OUR MENU",

    croissantEyebrow: "A LITTLE MORE BUTTER",
    croissantTitleLine1: "MADE TO",
    croissantTitleLine2: "MAKE YOU SMILE.",
    croissantDescription: "Golden, flaky, generous croissants made fresh with care and the finest ingredients.",
    croissantButton: "EXPLORE OUR CROISSANTS",

    signatureEyebrow: "OUR SIGNATURE COLLECTION",
    signatureTitleLine1: "GOOD THINGS",
    signatureTitleLine2: "COME IN",
    signatureDescription: "From oversized croissants to carefully made coffee, discover the flavours that make us Bakery.",
    signatureButton: "EXPLORE THE MENU",

    storyBigEyebrow: "OUR SIGNATURE",
    storyBigTitle1: "BIG",
    storyBigTitle2: "CROISSANTS.",
    storyBigDescription: "Generously filled, beautifully golden, and made for moments worth sharing.",
    storyBigLink: "DISCOVER BIG CROISSANTS",

    storyClassicEyebrow: "THE CLASSICS",
    storyClassicTitle1: "A LITTLE",
    storyClassicTitle2: "PERFECTION.",
    storyClassicDescription: "Timeless croissants with delicate layers, crisp edges, and a soft, buttery heart.",
    storyClassicLink: "EXPLORE CLASSIC CROISSANTS",

    storyCoffeeEyebrow: "YOUR DAILY RITUAL",
    storyCoffeeTitle1: "BIG",
    storyCoffeeTitle2: "COFFEE.",
    storyCoffeeDescription: "Thoughtfully prepared coffee, made to accompany your favourite Bakery moments.",
    storyCoffeeLink: "DISCOVER OUR COFFEE",

    storyDessertEyebrow: "SOMETHING SWEET",
    storyDessertTitle1: "SWEET",
    storyDessertTitle2: "MOMENTS.",
    storyDessertDescription: "A little indulgence, a little joy, and something delicious for every day.",
    storyDessertLink: "EXPLORE DESSERTS",

    storyDrinksEyebrow: "SIP SOMETHING GOOD",
    storyDrinksTitle1: "FRESH",
    storyDrinksTitle2: "FEELINGS.",
    storyDrinksDescription: "Refreshing drinks and bright flavours to make every moment a little better.",
    storyDrinksLink: "DISCOVER OUR DRINKS",

    manifestoEyebrow: "OUR WAY OF THINKING",
    manifestoTitle1: "GOOD FOOD.",
    manifestoTitle2: "GOOD MOOD.",
    manifestoDescription: "We believe the little things make life special. Freshly baked treats, good coffee, and moments shared.",

    filmEyebrow: "A TASTE OF BAKERY",
    filmTitle1: "MORE THAN",
    filmTitle2: "A BAKERY.",
    filmDescription: "A place for good food, warm moments, and everyday rituals.",
    filmFooterDescription: "Made with care in Yerevan.",
    filmButton: "GET TO KNOW US",

    aboutEyebrow: "OUR STORY",
    aboutTitle1: "MADE WITH",
    aboutTitle2: "LOVE.",
    aboutDescription1: "Bakery is a place where good ingredients, thoughtful craft, and a love for little moments come together.",
    aboutDescription2: "From our first croissant to your everyday coffee, we're happy to be part of your day.",
    aboutButton: "READ OUR STORY",

    galleryEyebrow: "LITTLE MOMENTS",
    galleryTitle1: "A LOOK",
    galleryTitle2: "INSIDE.",
    galleryDescription: "A glimpse of the flavours, details, and moments that make Bakery special.",
    galleryButton: "FOLLOW OUR JOURNEY",

    visitEyebrow: "COME FIND US",
    visitTitle1: "YOUR NEXT",
    visitTitle2: "FAVOURITE SPOT.",
    visitDescription: "Two locations in Yerevan, ready to welcome you.",
    locationTumanyanType: "OUR CITY CENTRE BAKERY",
    locationTumanyanHours: "DAILY · 09:00–23:00",
    locationSebastiaType: "OUR SEBASTIA BAKERY",
    locationSebastiaHours: "DAILY · 09:00–23:00",
    
visitButton: "VIEW ALL LOCATIONS",

    // ABOUT PAGE
    aboutHeroEyebrow: "MORE THAN A BAKERY",
    aboutHeroTitle1: "A STORY",
    aboutHeroTitle2: "MADE WITH LOVE.",
    aboutHeroDescription: "A place built around good food, thoughtful craft, and the joy of everyday moments.",
    aboutHeroNote: "BAKED FRESH · SHARED WITH LOVE",
    aboutImageCaption: "A LITTLE TASTE OF BAKERY",
    aboutHeroBottom1: "OUR STORY",
    aboutHeroBottom2: "YEREVAN · EST. 2020",

    beginningEyebrow: "WHERE IT ALL BEGAN",
    beginningLabel: "01 / THE BEGINNING",
    beginningTitle1: "IT STARTED",
    beginningTitle2: "WITH A SIMPLE IDEA.",
    beginningText1: "We wanted to create more than a bakery.",
    beginningText2: "A place where the smell of fresh croissants, a good cup of coffee, and warm hospitality come together.",
    beginningText3: "That idea became Bakery — a place to pause, enjoy, and share something good.",
    beginningMenuLink: "DISCOVER OUR MENU",

    signatureEyebrow: "MADE WITH CARE",
    signatureTitle1: "OUR LOVE",
    signatureTitle2: "FOR THE",
    signatureTitle3: "LITTLE DETAILS.",
    signatureDescription: "From the first layer of pastry to the final cup of coffee, every detail matters.",
    signatureButton: "EXPLORE OUR MENU",

    collectionEyebrow: "A LITTLE SOMETHING FOR EVERYONE",
    collectionTitle1: "MADE TO",
    collectionTitle2: "BE ENJOYED.",
    collectionDescription: "Discover the favourites that bring people together at Bakery.",
    collectionBigCroissants: "BIG CROISSANTS",
    collectionCoffee: "COFFEE",
    collectionDesserts: "DESSERTS",
    collectionDrinks: "DRINKS",
    collectionFooterLink: "VIEW THE FULL MENU",

    aboutFilmEyebrow: "A GLIMPSE INTO OUR WORLD",
    aboutFilmTitle1: "THE BAKERY",
    aboutFilmTitle2: "FEELING.",
    aboutFilmDescription: "Freshly made, thoughtfully served, and always better when shared.",
    aboutFilmCaption1: "MADE FRESH EVERY DAY",
    aboutFilmCaption2: "A PLACE TO ENJOY THE LITTLE THINGS",

    aboutManifestoEyebrow: "WHAT WE BELIEVE",
    aboutManifestoTitle1: "GOOD FOOD",
    aboutManifestoTitle2: "BRINGS US TOGETHER.",
    aboutManifestoDescription: "We believe in the beauty of simple pleasures: fresh pastry, good coffee, and time well spent.",

    aboutVisitEyebrow: "COME BE PART OF OUR STORY",
    aboutVisitTitle1: "WE'LL SAVE",
    aboutVisitTitle2: "YOU A SEAT.",
    aboutVisitDescription: "Find your nearest Bakery and make yourself at home.",
    aboutVisitButton: "FIND OUR LOCATIONS",
    aboutVisitCaption: "TWO LOCATIONS · YEREVAN",
     
    
    // LOCATIONS PAGE
    locationsHeroEyebrow: "FIND YOUR BAKERY",
    locationsHeroTitle1: "TWO PLACES.",
    locationsHeroTitle2: "ONE FEELING.",
    locationsHeroDescription: "Find us in Yerevan for freshly baked croissants, good coffee, and moments worth slowing down for.",
    locationsHeroButton: "EXPLORE OUR LOCATIONS",
    locationsHeroBottom1: "COME AS YOU ARE",
    locationsHeroBottom2: "YEREVAN · TWO LOCATIONS",

    locationsHeadingEyebrow: "WHERE TO FIND US",
    locationsHeadingTitle1: "YOUR TABLE",
    locationsHeadingTitle2: "IS WAITING.",
    locationsHeadingDescription: "Two welcoming spaces, each ready to make your day a little better.",

    openingHours: "OPENING HOURS",
    daily: "DAILY",

    getDirections: "GET DIRECTIONS",

    locationsMessageEyebrow: "A LITTLE BREAK, A LITTLE JOY",
    locationsMessageTitle1: "SEE YOU",
    locationsMessageTitle2: "AT BAKERY.",
    locationsMessageButton: "GET IN TOUCH",

    locationsSocialEyebrow: "FOLLOW ALONG",
    locationsSocialTitle1: "LITTLE",
    locationsSocialTitle2: "MOMENTS DAILY.",
    locationsSocialDescription: "Follow us for fresh bakes, coffee moments, and a little everyday inspiration.",
    locationsSocialButton: "FOLLOW US ON INSTAGRAM",

    
    // MENU PAGE
    menuEyebrow: "FRESHLY BAKED, EVERY DAY",
    menuTitle1: "A MENU",
    menuTitle2: "MADE TO LOVE.",
    menuDescription: "Discover our signature croissants, carefully made coffee, refreshing drinks, and something sweet for every moment.",
    menuHeroNote: "MADE FRESH · SERVED WITH LOVE",

    orbitBigCroissants: "Big Croissants",
    orbitClassicCroissants: "Classic Croissants",
    orbitCroissantRolls: "Croissant Rolls",
    orbitCoffee: "Big Coffee",
    orbitDesserts: "Desserts",
    orbitLemonades: "Lemonades",
    orbitBubbleTea: "Bubble Tea",
    orbitFavourites: "Our Favourites",
    orbitBrand: "BAKERY · YEREVAN",
    orbitTitle1: "A LITTLE",
    orbitTitle2: "SOMETHING",
    orbitDescription: "Find your next favourite.",

    lemonadeMadeTo: "MADE TO",
    lemonadeShare: "REFRESH.",
    lemonadeTitle: "A LITTLE SIP OF JOY",

    menuHeroBottom1: "FRESHLY MADE EVERY DAY",
    menuHeroBottom2: "GOOD THINGS ARE WAITING",

    catalogEyebrow: "THE BAKERY COLLECTION",
    catalogTitle1: "FIND YOUR",
    catalogTitle2: "FAVOURITE.",
    catalogDescription: "Explore our selection of freshly made favourites.",

    categoryAll: "All",
    categoryBigCroissants: "Big Croissants",
    categoryClassicCroissants: "Classic Croissants",
    categoryCroissantRolls: "Croissant Rolls",
    categoryCoffee: "Coffee",
    categoryDrinks: "Drinks",
    categoryDesserts: "Desserts",

    catalogNote: "MADE FRESH · ENJOY EVERY MOMENT",

    closingEyebrow: "A LITTLE MORE JOY",
    closingTitle1: "GOOD TASTE",
    closingTitle2: "STARTS HERE.",
    closingButton: "FIND YOUR BAKERY"


  },

  ru: {
    announcement: "BAKERY – КАФЕ И НЕ ТОЛЬКО · ЕРЕВАН",

    navHome: "Главная",
    navMenu: "Меню",
    navStory: "О нас",
    navLocations: "Адреса",
    navContact: "Контакты",
    visitUs: "ЖДЁМ ВАС",
    getInTouch: "СВЯЗАТЬСЯ",

    openNavigation: "Открыть меню",
    closeNavigation: "Закрыть меню",
    mainNavigation: "Главная навигация",
    chooseLanguage: "Выбрать язык",

    footerTagline: "КАФЕ И НЕ ТОЛЬКО · ЕРЕВАН",
    footerCopyright: "© 2026 BAKERY YEREVAN",
    backToTop: "НАВЕРХ",

    contactAnnouncement: "BAKERY – КАФЕ И НЕ ТОЛЬКО · ЕРЕВАН",
    contactHeaderButton: "МЫ В INSTAGRAM",

    contactHeroEyebrow: "БУДЕМ РАДЫ ОБЩЕНИЮ",
    contactHeroTitle1: "ДАВАЙТЕ",
    contactHeroTitle2: "ОБЩАТЬСЯ.",
    contactHeroDescription: "Есть вопросы, идеи для сотрудничества или просто хотите поздороваться? Мы будем рады вашему сообщению.",
    contactHeroButton: "НАПИСАТЬ НАМ В INSTAGRAM",

    contactHeadingEyebrow: "КАК НАС НАЙТИ",
    contactHeadingTitle1: "ХОРОШИЕ МОМЕНТЫ",
    contactHeadingTitle2: "НАЧИНАЮТСЯ ЗДЕСЬ.",

    contactInstagramEyebrow: "НАША ЖИЗНЬ КАЖДЫЙ ДЕНЬ",
    contactLocationsEyebrow: "ЗАХОДИТЕ В ГОСТИ",
    contactLocationsTitle: "Наши адреса",
    contactMenuEyebrow: "ЧТО-ТО ВКУСНОЕ",
    contactMenuTitle: "Посмотрите наше меню",
    contactMenuDescription: "Круассаны, кофе, десерты и многое другое",

    contactClosingEyebrow: "BAKERY · КАФЕ И НЕ ТОЛЬКО · С 2020 ГОДА",
    contactClosingTitle1: "ДО",
    contactClosingTitle2: "СКОРОЙ ВСТРЕЧИ!",
    contactClosingButton: "НАЙТИ НАШУ ПЕКАРНЮ",
    contactFooterNote: "С ЛЮБОВЬЮ И СЛОЁНЫМ ТЕСТОМ.",

    // HOMEPAGE
    heroEyebrow: "СВЕЖАЯ ВЫПЕЧКА В ЕРЕВАНЕ",
    heroBig: "БОЛЬШИЕ",
    heroCroissants: "КРУАССАНЫ.",
    heroBigger: "БОЛЬШЕ",
    heroMoments: "ЯРКИХ МОМЕНТОВ.",
    heroIntro: "Чуть больше масла. Чуть больше радости. Намного больше вкуса.",
    heroButton: "ОТКРЫТЬ МЕНЮ",

    croissantEyebrow: "НЕМНОГО БОЛЬШЕ СЛИВОЧНОГО МАСЛА",
    croissantTitleLine1: "СОЗДАНЫ,",
    croissantTitleLine2: "ЧТОБЫ РАДОВАТЬ.",
    croissantDescription: "Румяные, хрустящие и щедрые круассаны, которые мы готовим с заботой и из лучших ингредиентов.",
    croissantButton: "НАШИ КРУАССАНЫ",

    signatureEyebrow: "НАША ФИРМЕННАЯ КОЛЛЕКЦИЯ",
    signatureTitleLine1: "ВО ВСЁМ",
    signatureTitleLine2: "ЕСТЬ ВКУС",
    signatureDescription: "От больших круассанов до ароматного кофе — откройте для себя вкусы Bakery.",
    signatureButton: "ОТКРЫТЬ МЕНЮ",

    storyBigEyebrow: "НАША ГОРДОСТЬ",
    storyBigTitle1: "БОЛЬШИЕ",
    storyBigTitle2: "КРУАССАНЫ.",
    storyBigDescription: "Щедрая начинка, золотистая корочка и удовольствие, которым хочется делиться.",
    storyBigLink: "БОЛЬШИЕ КРУАССАНЫ",

    storyClassicEyebrow: "НЕПРЕХОДЯЩАЯ КЛАССИКА",
    storyClassicTitle1: "МАЛЕНЬКОЕ",
    storyClassicTitle2: "СОВЕРШЕНСТВО.",
    storyClassicDescription: "Классические круассаны с тонкими хрустящими слоями и нежной сливочной серединкой.",
    storyClassicLink: "КЛАССИЧЕСКИЕ КРУАССАНЫ",

    storyCoffeeEyebrow: "ВАШ ЕЖЕДНЕВНЫЙ РИТУАЛ",
    storyCoffeeTitle1: "БОЛЬШОЙ",
    storyCoffeeTitle2: "КОФЕ.",
    storyCoffeeDescription: "Внимательно приготовленный кофе для ваших любимых моментов в Bakery.",
    storyCoffeeLink: "НАШ КОФЕ",

    storyDessertEyebrow: "ЧТО-ТО СЛАДКОЕ",
    storyDessertTitle1: "СЛАДКИЕ",
    storyDessertTitle2: "МОМЕНТЫ.",
    storyDessertDescription: "Немного удовольствия, немного радости и что-нибудь вкусное на каждый день.",
    storyDessertLink: "НАШИ ДЕСЕРТЫ",

    storyDrinksEyebrow: "ВРЕМЯ ОСВЕЖИТЬСЯ",
    storyDrinksTitle1: "СВЕЖИЕ",
    storyDrinksTitle2: "ВПЕЧАТЛЕНИЯ.",
    storyDrinksDescription: "Освежающие напитки и яркие вкусы, которые делают каждый момент приятнее.",
    storyDrinksLink: "НАШИ НАПИТКИ",

    manifestoEyebrow: "НАША ФИЛОСОФИЯ",
    manifestoTitle1: "ВКУСНАЯ ЕДА.",
    manifestoTitle2: "ХОРОШЕЕ НАСТРОЕНИЕ.",
    manifestoDescription: "Мы верим, что жизнь состоит из маленьких радостей: свежей выпечки, хорошего кофе и моментов, проведённых вместе.",

    filmEyebrow: "ВКУС BAKERY",
    filmTitle1: "БОЛЬШЕ,",
    filmTitle2: "ЧЕМ ПЕКАРНЯ.",
    filmDescription: "Место для вкусной еды, тёплых встреч и любимых ежедневных ритуалов.",
    filmFooterDescription: "С заботой приготовлено в Ереване.",
    filmButton: "ПОЗНАКОМИТЬСЯ С НАМИ",

    aboutEyebrow: "НАША ИСТОРИЯ",
    aboutTitle1: "СОЗДАНО",
    aboutTitle2: "С ЛЮБОВЬЮ.",
    aboutDescription1: "Bakery — место, где встречаются качественные ингредиенты, мастерство и любовь к маленьким радостям.",
    aboutDescription2: "От первого круассана до вашего ежедневного кофе — мы рады быть частью вашего дня.",
    aboutButton: "НАША ИСТОРИЯ",

    galleryEyebrow: "МАЛЕНЬКИЕ МОМЕНТЫ",
    galleryTitle1: "ЗАГЛЯНИТЕ",
    galleryTitle2: "ВНУТРЬ.",
    galleryDescription: "Вкусы, детали и моменты, которые делают Bakery особенным местом.",
    galleryButton: "СЛЕДИТЬ ЗА НАМИ",

    visitEyebrow: "ЗАХОДИТЕ В ГОСТИ",
    visitTitle1: "ВАШЕ НОВОЕ",
    visitTitle2: "ЛЮБИМОЕ МЕСТО.",
    visitDescription: "Два адреса в Ереване, где вас всегда рады видеть.",
    locationTumanyanType: "НАША ПЕКАРНЯ В ЦЕНТРЕ ГОРОДА",
    locationTumanyanHours: "ЕЖЕДНЕВНО · 09:00–23:00",
    locationSebastiaType: "НАША ПЕКАРНЯ НА СЕБАСТИИ",
    locationSebastiaHours: "ЕЖЕДНЕВНО · 09:00–23:00",
    
visitButton: "ВСЕ НАШИ АДРЕСА",

    // ABOUT PAGE
    aboutHeroEyebrow: "БОЛЬШЕ, ЧЕМ ПРОСТО ПЕКАРНЯ",
    aboutHeroTitle1: "ИСТОРИЯ,",
    aboutHeroTitle2: "СОЗДАННАЯ С ЛЮБОВЬЮ.",
    aboutHeroDescription: "Место, созданное с любовью к хорошей еде, мастерству и маленьким радостям каждого дня.",
    aboutHeroNote: "СВЕЖАЯ ВЫПЕЧКА · С ЛЮБОВЬЮ",
    aboutImageCaption: "НЕМНОГО АТМОСФЕРЫ BAKERY",
    aboutHeroBottom1: "НАША ИСТОРИЯ",
    aboutHeroBottom2: "ЕРЕВАН · С 2020 ГОДА",

    beginningEyebrow: "С ЧЕГО ВСЁ НАЧАЛОСЬ",
    beginningLabel: "01 / НАЧАЛО",
    beginningTitle1: "ВСЁ НАЧАЛОСЬ",
    beginningTitle2: "С ПРОСТОЙ ИДЕИ.",
    beginningText1: "Мы хотели создать нечто большее, чем просто пекарню.",
    beginningText2: "Место, где аромат свежих круассанов, хорошего кофе и тёплое гостеприимство становятся одним целым.",
    beginningText3: "Так появилась Bakery — место, где можно остановиться, насладиться моментом и разделить что-то вкусное.",
    beginningMenuLink: "ОТКРЫТЬ НАШЕ МЕНЮ",

    signatureEyebrow: "СОЗДАНО С ЗАБОТОЙ",
    signatureTitle1: "НАША ЛЮБОВЬ",
    signatureTitle2: "К",
    signatureTitle3: "МЕЛОЧАМ.",
    signatureDescription: "От первого слоя теста до последней чашки кофе — каждая деталь имеет значение.",
    signatureButton: "ОТКРЫТЬ МЕНЮ",

    collectionEyebrow: "ЧТО-ТО ВКУСНОЕ ДЛЯ КАЖДОГО",
    collectionTitle1: "СОЗДАНО",
    collectionTitle2: "ДЛЯ УДОВОЛЬСТВИЯ.",
    collectionDescription: "Откройте для себя любимые вкусы, которые объединяют гостей Bakery.",
    collectionBigCroissants: "БОЛЬШИЕ КРУАССАНЫ",
    collectionCoffee: "КОФЕ",
    collectionDesserts: "ДЕСЕРТЫ",
    collectionDrinks: "НАПИТКИ",
    collectionFooterLink: "ВСЁ МЕНЮ",

    aboutFilmEyebrow: "НЕМНОГО О НАШЕМ МИРЕ",
    aboutFilmTitle1: "АТМОСФЕРА",
    aboutFilmTitle2: "BAKERY.",
    aboutFilmDescription: "Свежеприготовлено, с заботой подано и ещё вкуснее в хорошей компании.",
    aboutFilmCaption1: "СВЕЖАЯ ВЫПЕЧКА КАЖДЫЙ ДЕНЬ",
    aboutFilmCaption2: "МЕСТО ДЛЯ МАЛЕНЬКИХ РАДОСТЕЙ",

    aboutManifestoEyebrow: "ВО ЧТО МЫ ВЕРИМ",
    aboutManifestoTitle1: "ВКУСНАЯ ЕДА",
    aboutManifestoTitle2: "ОБЪЕДИНЯЕТ.",
    aboutManifestoDescription: "Мы верим в простые радости: свежую выпечку, хороший кофе и время, проведённое вместе.",

    aboutVisitEyebrow: "СТАНЬТЕ ЧАСТЬЮ НАШЕЙ ИСТОРИИ",
    aboutVisitTitle1: "МЫ",
    aboutVisitTitle2: "ВАС ЖДЁМ.",
    aboutVisitDescription: "Найдите ближайшую Bakery и почувствуйте себя как дома.",
    aboutVisitButton: "НАШИ АДРЕСА",
    aboutVisitCaption: "ДВА АДРЕСА · ЕРЕВАН",

    
    // LOCATIONS PAGE
    locationsHeroEyebrow: "НАЙДИТЕ СВОЮ BAKERY",
    locationsHeroTitle1: "ДВА МЕСТА.",
    locationsHeroTitle2: "ОДНА АТМОСФЕРА.",
    locationsHeroDescription: "Заходите к нам в Ереване за свежими круассанами, хорошим кофе и моментами, ради которых хочется замедлиться.",
    locationsHeroButton: "НАШИ АДРЕСА",
    locationsHeroBottom1: "БУДЬТЕ СОБОЙ",
    locationsHeroBottom2: "ЕРЕВАН · ДВА АДРЕСА",

    locationsHeadingEyebrow: "ГДЕ НАС НАЙТИ",
    locationsHeadingTitle1: "ВАШ СТОЛИК",
    locationsHeadingTitle2: "УЖЕ ЖДЁТ.",
    locationsHeadingDescription: "Два уютных пространства, где ваш день станет немного приятнее.",

    openingHours: "ЧАСЫ РАБОТЫ",
    daily: "ЕЖЕДНЕВНО",

    getDirections: "ПОСТРОИТЬ МАРШРУТ",

    locationsMessageEyebrow: "НЕМНОГО ОТДЫХА, НЕМНОГО РАДОСТИ",
    locationsMessageTitle1: "ДО ВСТРЕЧИ",
    locationsMessageTitle2: "В BAKERY.",
    locationsMessageButton: "СВЯЗАТЬСЯ С НАМИ",

    locationsSocialEyebrow: "БУДЬТЕ НА СВЯЗИ",
    locationsSocialTitle1: "МАЛЕНЬКИЕ",
    locationsSocialTitle2: "РАДОСТИ КАЖДЫЙ ДЕНЬ.",
    locationsSocialDescription: "Следите за нами: свежая выпечка, моменты с кофе и немного вдохновения на каждый день.",
    locationsSocialButton: "МЫ В INSTAGRAM",

    
    // MENU PAGE
    menuEyebrow: "СВЕЖАЯ ВЫПЕЧКА КАЖДЫЙ ДЕНЬ",
    menuTitle1: "МЕНЮ,",
    menuTitle2: "В КОТОРОЕ ВЛЮБЛЯЮТСЯ.",
    menuDescription: "Откройте для себя наши фирменные круассаны, ароматный кофе, освежающие напитки и сладости для любого момента.",
    menuHeroNote: "СВЕЖЕЕ КАЖДЫЙ ДЕНЬ · С ЛЮБОВЬЮ",

    orbitBigCroissants: "Большие круассаны",
    orbitClassicCroissants: "Классические круассаны",
    orbitCroissantRolls: "Круассан-роллы",
    orbitCoffee: "Большой кофе",
    orbitDesserts: "Десерты",
    orbitLemonades: "Лимонады",
    orbitBubbleTea: "Бабл-ти",
    orbitFavourites: "Наши фавориты",
    orbitBrand: "BAKERY · ЕРЕВАН",
    orbitTitle1: "ЧТО-ТО",
    orbitTitle2: "ОСОБЕННОЕ",
    orbitDescription: "Найдите свой новый любимый вкус.",

    lemonadeMadeTo: "СОЗДАНЫ,",
    lemonadeShare: "ЧТОБЫ ОСВЕЖАТЬ.",
    lemonadeTitle: "ГЛОТОК РАДОСТИ",

    menuHeroBottom1: "СВЕЖЕЕ КАЖДЫЙ ДЕНЬ",
    menuHeroBottom2: "ВАС ЖДЁТ ЧТО-ТО ВКУСНОЕ",

    catalogEyebrow: "КОЛЛЕКЦИЯ BAKERY",
    catalogTitle1: "НАЙДИТЕ",
    catalogTitle2: "СВОЙ ЛЮБИМЫЙ ВКУС.",
    catalogDescription: "Откройте для себя нашу коллекцию любимых угощений.",

    categoryAll: "Всё",
    categoryBigCroissants: "Большие круассаны",
    categoryClassicCroissants: "Классические круассаны",
    categoryCroissantRolls: "Круассан-роллы",
    categoryCoffee: "Кофе",
    categoryDrinks: "Напитки",
    categoryDesserts: "Десерты",

    catalogNote: "СВЕЖАЯ ВЫПЕЧКА · НАСЛАЖДАЙТЕСЬ МОМЕНТОМ",

    closingEyebrow: "НЕМНОГО БОЛЬШЕ РАДОСТИ",
    closingTitle1: "ХОРОШИЙ ВКУС",
    closingTitle2: "НАЧИНАЕТСЯ ЗДЕСЬ.",
    
closingButton: "НАЙТИ НАШУ ПЕКАРНЮ",

    // MENU PRODUCT NAMES
    productNames: {
      "Big Pistachio Croissant": "Большой фисташковый круассан",
      "Choco Royale": "Шоко Рояль",
      "Chocolate & Vanilla Dream": "Шоколадно-ванильная мечта",
      "Christmas Big Croissant": "Большой рождественский круассан",
      "Nutella Big Croissant": "Большой круассан с Нутеллой",
      "Raffaello and Bueno Mixed Big Croissant": "Большой круассан Рафаэлло и Буэно",
      "Strawberry & Chocolate Big Croissant": "Большой круассан с клубникой и шоколадом",

      "Regular-Size Nutella Croissant": "Классический круассан с Нутеллой",
      "Regular-Size Pistachio Croissant": "Классический фисташковый круассан",
      "Croissant with Raisins": "Круассан с изюмом",
      "Valentine Croissant": "Валентинов круассан",

      "Croissant Rolls": "Круассан-роллы",

      "Big Coffee": "Большой кофе",
      "Big Creamy Coffee": "Большой сливочный кофе",
      "Big Cappuccino": "Большой капучино",
      "Cappuccino with Milk Foam": "Капучино с молочной пенкой",
      "Classic Black Coffee": "Классический чёрный кофе",
      "Classic Cappuccino with Latte": "Классический капучино с латте",
      "Iced Big Cappuccino": "Большой холодный капучино",

      "Berry Lemonade": "Ягодный лимонад",
      "Big Lemonade": "Большой лимонад",
      "Big Aperol Spritz": "Большой Апероль Шприц",
      "Extra Large Bubble Tea": "Очень большой бабл-ти",
      "Giant Citrus Lemonade": "Огромный цитрусовый лимонад",
      "Hot Chocolate with Marshmallows": "Горячий шоколад с маршмеллоу",

      "Almond Corpus Cake": "Миндальный пирог Corpus",
      "Apricot Corpus Cake": "Абрикосовый пирог Corpus",
      "Banana Corpus Cake": "Банановый пирог Corpus",
      "Cheese Corpus Cake": "Сырный пирог Corpus",
      "Coffee Corpus Cake": "Кофейный пирог Corpus",
      "Mango Corpus Cake": "Манговый пирог Corpus",
      "Marakuya Corpus Cake": "Пирог Corpus с маракуйей",
      "Pear Corpus Cake": "Грушевый пирог Corpus",
      "Pistachio Corpus Cake": "Фисташковый пирог Corpus",
      "Pumpkin Corpus Cake": "Тыквенный пирог Corpus",
      "Raspberry Corpus Cake": "Малиновый пирог Corpus",
      "Christmas Bauble Cake – Green Edition": "Рождественский десерт-шар · Зелёный",
      "Christmas Bauble Cake – Red Edition": "Рождественский десерт-шар · Красный",
      "Red Velvet Love Mousse": "Мусс Красный бархат",
      "Valentine's Pink Raspberry Mousse": "Розовый малиновый мусс ко Дню влюблённых",
      "San Sebastian Cheesecake": "Чизкейк Сан-Себастьян",
      "Strawberry Crepe": "Креп с клубникой",
      "Honey Cake": "Медовик"
    }


  }

};

/* ==========================================
   LANGUAGE SWITCHING
   ========================================== */

function applyLanguage(language) {

  const selectedLanguage = translations[language]
    ? language
    : "en";

  const dictionary = translations[selectedLanguage];

  // Update page language.
  document.documentElement.lang = selectedLanguage;

  // Translate regular text while preserving nested HTML.
  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.innerHTML = dictionary[key];
    }

  });

  // Translate accessibility labels.
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {

    const key = element.dataset.i18nAria;

    if (dictionary[key] !== undefined) {
      element.setAttribute("aria-label", dictionary[key]);
    }

  });

  
  // Update active language button.
  document.querySelectorAll(".language-option").forEach(button => {

    const isActive = button.dataset.lang === selectedLanguage;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));

  });

  // Update mobile navigation label in the selected language.
  const menuToggle = document.querySelector(".menu-toggle");

  if (menuToggle) {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    const labelKey = isOpen ? "closeNavigation" : "openNavigation";

    if (dictionary[labelKey]) {
      menuToggle.setAttribute("aria-label", dictionary[labelKey]);
    }
  }

  // Remember selected language across pages.
  localStorage.setItem("bakery-language", selectedLanguage);

  // Make selected language available to other functions.
  window.currentBakeryLanguage = selectedLanguage;

  // Refresh menu products in the selected language.
  if (grid) {
    renderProducts();
  }

}


// Connect language buttons.
document.querySelectorAll(".language-option").forEach(button => {

  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
  });

});


// Restore previously selected language.
const savedLanguage = localStorage.getItem("bakery-language") || "en";

applyLanguage(savedLanguage);

// Display products after the translation dictionary is ready.
if (grid) {
  renderProducts();
}

