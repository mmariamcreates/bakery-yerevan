
// PRODUCT CATALOG

const grid = document.getElementById("product-grid");

const products = window.BAKERY_PRODUCTS || [];


// DISPLAY PRODUCTS

function renderProducts(filter = "all") {

  grid.innerHTML = "";

  const filteredProducts = products.filter(product => {
    return filter === "all" || product.category === filter;
  });

  filteredProducts.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    const imageBox = document.createElement("div");
    imageBox.className = "product-image";

    const img = document.createElement("img");

    img.src = `images/${product.image}`;
    img.alt = product.name;
    img.loading = "lazy";

    // Hide a card if its image filename is incorrect.
    img.onerror = () => {
      card.remove();
      console.warn("Image not found:", product.image);
    };

    imageBox.appendChild(img);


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

}


// SHOW ALL PRODUCTS ON FIRST LOAD

renderProducts();


// CATEGORY FILTER BUTTONS

document.querySelectorAll(".category-tab").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".category-tab").forEach(btn => {

      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");

    });

    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    renderProducts(button.dataset.filter);

  });

});


// MOBILE NAVIGATION

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

toggle.addEventListener("click", () => {

  const isOpen = nav.classList.toggle("open");

  toggle.setAttribute("aria-expanded", String(isOpen));

});


nav.querySelectorAll("a").forEach(link => {

  link.addEventListener("click", () => {

    nav.classList.remove("open");

    toggle.setAttribute("aria-expanded", "false");

  });

});


// SCROLL ANIMATIONS

// The website remains usable if GSAP does not load.

window.addEventListener("load", () => {

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (!window.gsap || !window.ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);


  // HERO TEXT APPEARANCE

  gsap.from(".hero-copy > *", {

    y: 24,
    opacity: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power2.out"

  });


  // NUTELLA CROISSANT SCROLL MOVEMENT

  gsap.fromTo(

    ".falling-croissant",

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

        trigger: ".croissant-story",

        start: "top 75%",

        end: "bottom 45%",

        scrub: 1

      }

    }

  );


  // CROISSANT LANDING SHADOW

  gsap.fromTo(

    ".landing-shadow",

    {
      scaleX: 0.35,
      opacity: 0.15
    },

    {
      scaleX: 1,
      opacity: 0.8,
      ease: "none",

      scrollTrigger: {

        trigger: ".croissant-story",

        start: "top 60%",

        end: "bottom 45%",

        scrub: 1

      }

    }

  );


  // PRODUCT CARDS APPEAR

  gsap.from(".product-card", {

    y: 24,
    opacity: 0,
    duration: 0.55,
    stagger: 0.045,
    ease: "power2.out",

    scrollTrigger: {

      trigger: ".product-grid",

      start: "top 85%"

    }

  });

});
