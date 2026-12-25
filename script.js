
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

    title.textContent = product.name || "Bakery favourite";


    const category = document.createElement("span");

    category.textContent = (product.category || "other")
      .replaceAll("-", " ");


    meta.append(title, category);

    card.append(imageBox, meta);

    grid.appendChild(card);

  });


  if (window.ScrollTrigger) {

    ScrollTrigger.refresh();

  }

}


// INITIAL PRODUCT DISPLAY

if (grid) {

  renderProducts();

}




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

    toggle.setAttribute("aria-label", "Open navigation");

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
    contactFooterNote: "MADE WITH LOVE & BUTTER."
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
    contactFooterNote: "С ЛЮБОВЬЮ И СЛОЁНЫМ ТЕСТОМ."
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

  // Translate regular text.
  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (dictionary[key] !== undefined) {
      element.textContent = dictionary[key];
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

  // Remember the selected language across pages.
  localStorage.setItem("bakery-language", selectedLanguage);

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
