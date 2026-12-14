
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

  // Do nothing if this page has no product catalog.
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

    img.alt = product.name;

    img.loading = "lazy";


    // Remove products with incorrect image paths.

    img.onerror = () => {

      card.remove();

      console.warn("Image not found:", product.image);

    };


    imageBox.appendChild(img);


    // PRODUCT INFORMATION

    const meta = document.createElement("div");

    meta.className = "product-meta";


    const title = document.createElement("h3");

    title.textContent = product.name;


    const category = document.createElement("span");

    category.textContent = product.category.replaceAll("-", " ");


    meta.append(title, category);

    card.append(imageBox, meta);

    grid.appendChild(card);

  });


  // Refresh ScrollTrigger after products are rendered.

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
   ========================================== */

const categoryButtons = document.querySelectorAll(".category-tab");


if (categoryButtons.length) {

  categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

      categoryButtons.forEach(btn => {

        btn.classList.remove("active");

        btn.setAttribute("aria-selected", "false");

      });


      button.classList.add("active");

      button.setAttribute("aria-selected", "true");


      renderProducts(button.dataset.filter);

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

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      toggle.setAttribute("aria-expanded", "false");

      toggle.setAttribute("aria-label", "Open navigation");

    });

  });



  // CLOSE WITH ESCAPE KEY

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      nav.classList.remove("open");

      toggle.setAttribute("aria-expanded", "false");

      toggle.setAttribute("aria-label", "Open navigation");

    }

  });



  // CLOSE WHEN CLICKING OUTSIDE NAVIGATION

  document.addEventListener("click", event => {

    if (
      nav.classList.contains("open") &&
      !nav.contains(event.target) &&
      !toggle.contains(event.target)
    ) {

      nav.classList.remove("open");

      toggle.setAttribute("aria-expanded", "false");

      toggle.setAttribute("aria-label", "Open navigation");

    }

  });

}



/* ==========================================
   04. ACTIVE NAVIGATION LINK
   Automatically identifies current page
   ========================================== */

const currentPage = window.location.pathname.split("/").pop() || "index.html";


document.querySelectorAll(".main-nav a").forEach(link => {

  const linkPage = link.getAttribute("href");

  if (linkPage === currentPage) {

    link.classList.add("active");

  } else {

    link.classList.remove("active");

  }

});



/* ==========================================
   05. SCROLL ANIMATIONS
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

  const fallingCroissant = document.querySelector(".falling-croissant");

  const croissantStory = document.querySelector(".croissant-story");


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

  const landingShadow = document.querySelector(".landing-shadow");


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

  const signatureCards = document.querySelectorAll(".signature-card");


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

  const galleryImages = document.querySelectorAll(".gallery-grid img");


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



  // Recalculate scroll positions after page assets load.

  ScrollTrigger.refresh();


});
