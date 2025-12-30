gsap.registerPlugin(ScrollTrigger);

/*=============== SHOW MENU ===============*/
let navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("toggel-menu"),
  navClose = document.getElementById("close-menu");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLinks = document.querySelectorAll(".nav__link, .menu a");

function linkAction() {
  navMenu.classList.remove("show-menu");
}

navLinks.forEach((link) => {
  link.addEventListener("click", linkAction);
  link.addEventListener("click", (l) => {
    navLinks.forEach((n) => n.classList.remove("active-link"));
    l.currentTarget.classList.add("active-link");
  });
});
/*=============== ADD SHADOW HEADER ===============*/
window.addEventListener("scroll", function () {
  const header = document.getElementById("header");
  if (this.scrollY >= 50) header.classList.add("shadow-header");
  else header.classList.remove("shadow-header");
});

// ================= gsap ========================
gsap.defaults({
  duration: 1.5,
  ease: "power3.out"
});

/* ================= HOME SECTION (TIMELINE) ================= */
const homeTL = gsap.timeline();

homeTL
  .from(".home-section h1", {
    y: -200,
    opacity: 0
  })
  .from(
    ".home-section .content",
    {
      x: -80,
      opacity: 0
    },
    "-=0.5"
  )
  .from(
    ".parent-image img",
    {
      scale: 0,
      opacity: 0,
      stagger: 0.12,
      rotate: 90,
      ease: "back.out(1.7)"
    },
    "-=0.3"
  )
  .from(
    "parent-striker img",
    {
      scale: 0,
      opacity: 0,
      stagger: 0.12,
      rotate: 90,
      ease: "back.out(1.7)",
      x: 200
    },
    "-=0.3"
  );
gsap.to(".parent-striker img", {
  scale: 1,
  opacity: 1,
  stagger: 0.12,
  rotate: 0,
  ease: "back.out(1.7)",
  x: -100
});

gsap.to(
  ".parent-image img.coffee",
  { rotation: 30 },
  {
    rotation: -30, // أول قيمة
    duration: 1.5, // مدة الحركة
    yoyo: true, // يرجع بالعكس
    repeat: -1, // infinite
    ease: "power1.inOut" // حركة سلسة}
  }
);

/* ================= COFFEE ANIMATION TO CARD ================= */

const coffee = document.querySelector(".coffee");
const targetCard = document.querySelector(".popular .card:nth-child(2)");

if (window.innerWidth > 900) {
  ScrollTrigger.create({
    trigger: ".popular",
    start: "top 80%",
    end: "top 30%",
    scrub: true,
    onUpdate: (self) => {
      // حساب المسافة ديناميكيًا مع كل Scroll
      const coffeeRect = coffee.getBoundingClientRect();
      const cardRect = targetCard.getBoundingClientRect();

      const xMove =
        cardRect.left +
        cardRect.width / 2 -
        (coffeeRect.left + coffeeRect.width / 2);

      const yMove = cardRect.top - coffeeRect.top + 550;
      gsap.set(coffee, {
        x: xMove * self.progress,
        y: yMove * self.progress,
        scale: 0.8,
        rotation: 0
      });
    },
    onLeaveBack: () => {
      gsap.to(coffee, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.5 });
    }
  });
} else {
  ScrollTrigger.create({
    trigger: ".popular",
    start: "top 80%",
    end: "top 30%",
    scrub: true,
    onUpdate: (self) => {
      // حساب المسافة ديناميكيًا مع كل Scroll
      const coffeeRect = coffee.getBoundingClientRect();
      const cardRect = targetCard.getBoundingClientRect();

      const xMove =
        cardRect.left +
        cardRect.width / 2 -
        (coffeeRect.left + coffeeRect.width / 2);

      const yMove = cardRect.top - coffeeRect.top + 1050;
      gsap.set(coffee, {
        x: xMove * self.progress,
        y: yMove * self.progress,
        scale: 0.8,
        rotation: 0
      });
    },
    onLeaveBack: () => {
      gsap.to(coffee, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.5 });
    }
  });
}

/* ================= POPULAR SECTION ================= */
gsap.from(".popular .card", {
  scrollTrigger: {
    trigger: ".popular",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  y: 120,
  opacity: 0,
  stagger: 0.15,
  ease: "elastic.out(1, 0.5)"
});

/* ================= ABOUT SECTION ================= */

gsap.from(".about-data", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  x: -120,
  opacity: 0,
  duration: 1.5
});

gsap.from(".about-image img", {
  scrollTrigger: {
    trigger: ".about",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  x: 120,
  opacity: 0,
  scale: 0.9
});

/* ================= PRODUCTS SECTION ================= */
gsap.from(".product-card", {
  scrollTrigger: {
    trigger: ".products",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  y: 150,
  opacity: 0,
  scale: 0.95,
  stagger: 0.12,
  ease: "power4.out"
});

/* ================= CONTACT SECTION ================= */
gsap.from(".contact h2", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 85%"
  },
  y: 100,
  opacity: 0,
  scale: 0.8
});

gsap.from(".contact-container > div", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 75%",
    scrub: true,
    toggleActions: "play reverse play reverse"
  },
  y: 80,
  opacity: 0,
  stagger: 0.25,
  ease: "power2.out"
});

gsap.from(".contact-container .contact-left", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  x: -280
});

gsap.from(".contact-container .contact-image", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 70%",
    opacity: 0.8,
    toggleActions: "play reverse play reverse"
  },
  y: 280
  // opacity: 1
});

gsap.from(".contact-container .contact-right", {
  scrollTrigger: {
    trigger: ".contact",
    start: "top 75%",
    toggleActions: "play reverse play reverse"
  },
  x: 280
});

/* ================= HOVER EFFECT (PRODUCTS) ================= */
gsap.utils.toArray(".product-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      y: -10,
      scale: 1.03,
      duration: 0.3
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.3
    });
  });
});

/* ================= PERFORMANCE ================= */
ScrollTrigger.config({
  ignoreMobileResize: true
});

ScrollTrigger.refresh();
