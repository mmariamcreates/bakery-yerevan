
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

const categoryButtons = document.querySelectorAll(".category-tab");

function activateCategory(filter) {
  const matchingButton = Array.from(categoryButtons).find(
    button => button.dataset.filter === filter
  );

  // If the URL contains an unknown category, show all products.
  const selectedFilter = matchingButton ? filter : "all";

  categoryButtons.forEach(button => {
    const isActive = button.dataset.filter === selectedFilter;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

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

    if (requestedCategory !== "all") {
      window.addEventListener("load", () => {
        document.getElementById("menu-catalog")?.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }, { once: true });
    }
  }
}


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
   07. BIG CROISSANT CIRCULAR SHOWCASE
   ========================================== */

(() => {

  const featuredImage = document.getElementById("orbit-featured-image");
  const featuredName = document.getElementById("orbit-featured-name");
  const orbitItems = document.querySelectorAll(".orbit-item");
  const featured = document.getElementById("orbit-featured");

  // Only run on the page containing this showcase.
  if (!featuredImage || !featuredName || !featured || !orbitItems.length) {
    return;
  }

  const croissants = [
    {
      name: "Big Pistachio",
      image: "Big Pistachio.png"
    },
    {
      name: "Choco Royale",
      image: "Choco Royale Croissant.png"
    },
    {
      name: "Chocolate & Vanilla",
      image: "Chocolate & Vanilla.png"
    },
    {
      name: "Christmas Croissant",
      image: "Christmas Croissant.png"
    },
    {
      name: "Big Nutella",
      image: "Big Nutella.png"
    },
    {
      name: "Raffaello & Bueno Mix",
      image: "Raffaello and Bueno Mix.png"
    },
    {
      name: "Strawberry & Chocolate",
      image: "Strawberry & Chocolate.png"
    }
  ];

  let featuredIndex = 0;
  let changing = false;

  orbitItems.forEach(button => {

    button.addEventListener("click", () => {

      if (changing) return;

      const selectedIndex = Number(button.dataset.croissant);

      if (
        !Number.isInteger(selectedIndex) ||
        !croissants[selectedIndex] ||
        selectedIndex === featuredIndex
      ) {
        return;
      }

      changing = true;

      const oldIndex = featuredIndex;
      const oldProduct = croissants[oldIndex];
      const newProduct = croissants[selectedIndex];

      const orbitImage = button.querySelector("img");
      const orbitLabel = button.querySelector("span");

      featuredImage.style.opacity = "0";
      featuredImage.style.transform = "scale(.85)";

      setTimeout(() => {

        // Move the selected croissant to the centre.
        featuredImage.src = "images/" + newProduct.image;
        featuredImage.alt = newProduct.name + " Croissant";
        featuredName.textContent = newProduct.name;

        // Move the previous centre croissant to the selected position.
        orbitImage.src = "images/" + oldProduct.image;
        orbitImage.alt = oldProduct.name + " Croissant";
        orbitLabel.textContent = oldProduct.name;

        button.dataset.croissant = oldIndex;
        featuredIndex = selectedIndex;

        featuredImage.onload = () => {
          featuredImage.style.opacity = "1";
          featuredImage.style.transform = "scale(1)";
          changing = false;
        };

        featuredImage.onerror = () => {
          featuredImage.style.opacity = "1";
          changing = false;
          console.warn("Could not load croissant:", newProduct.image);
        };

      }, 250);

    });

  });


  // Gentle 3D movement on desktop.
  featured.addEventListener("pointermove", event => {

    if (event.pointerType !== "mouse") return;

    const rect = featured.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;

    featuredImage.style.transform =
      `scale(1.04) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;

  });

  featured.addEventListener("pointerleave", () => {

    featuredImage.style.transform = "scale(1) rotateX(0deg) rotateY(0deg)";

  });

})();


