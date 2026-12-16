// 1. Dynamic Year in Footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Mobile Navigation Toggle
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// 3. Theme Accent Switcher (Orange / Violet / Emerald)
const themeDots = document.querySelectorAll(".theme-dot");

themeDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    themeDots.forEach((d) => d.classList.remove("active"));
    dot.classList.add("active");

    const theme = dot.dataset.theme;
    if (theme === "orange") {
      document.documentElement.removeAttribute("data-accent");
    } else {
      document.documentElement.setAttribute("data-accent", theme);
    }
  });
});

// 4. Portfolio Category Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hide", !match);
    });
  });
});

// 5. Project Detail Modal and Welcome Greeting
const modalBackdrop = document.getElementById("modal-backdrop");
const helloButton = document.getElementById("hello-button");

helloButton.addEventListener("click", () => {
  modalTitle.textContent = "Hello and welcome! 👋";
  modalDesc.textContent = "Thanks for visiting xy Studio. We are glad you are here! Explore the work, try the interactive lab, or get in touch."; 
  modalBackdrop.hidden = false;
});
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".card-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.title;
    modalDesc.textContent = btn.dataset.desc;
    modalBackdrop.hidden = false;
  });
});

modalClose.addEventListener("click", () => {
  modalBackdrop.hidden = true;
});

modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.hidden = true;
});

// 6. Interactive UI Lab Sliders
const radiusSlider = document.getElementById("radius-slider");
const glowSlider = document.getElementById("glow-slider");
const radiusVal = document.getElementById("radius-val");
const glowVal = document.getElementById("glow-val");
const labPreview = document.getElementById("lab-preview");

radiusSlider.addEventListener("input", (e) => {
  const val = `${e.target.value}px`;
  radiusVal.textContent = val;
  labPreview.style.borderRadius = val;
});

glowSlider.addEventListener("input", (e) => {
  const spread = e.target.value;
  glowVal.textContent = `${spread}%`;
  labPreview.style.boxShadow = `0 0 ${spread}px var(--accent-soft)`;
});

// 7. Contact Form Submission Feedback
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  formFeedback.textContent = `Thanks, ${name}! Your message has been received.`;
  contactForm.reset();
});