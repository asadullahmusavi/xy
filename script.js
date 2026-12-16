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

const greetingForm = document.getElementById("greeting-form");
const visitorName = document.getElementById("visitor-name");
const greetSubmit = document.getElementById("greet-submit");
const greetingResult = document.getElementById("greeting-result");

helloButton.addEventListener("click", () => {
  modalTitle.textContent = "A personal hello to you 👋";
  modalDesc.textContent = "Welcome to xy Studio! Enter your name and we will greet you personally.";
  greetingForm.hidden = false;
  greetingResult.textContent = "";
  visitorName.value = "";
  modalBackdrop.hidden = false;
  visitorName.focus();
});

greetSubmit.addEventListener("click", () => {
  const name = visitorName.value.trim();
  if (!name) {
    greetingResult.textContent = "Please enter your name first.";
    visitorName.focus();
    return;
  }
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  greetingResult.textContent = `${timeGreeting}, ${name}! 👋 Welcome to xy Studio. We are happy you are here!`;
});
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");

document.querySelectorAll(".card-link").forEach((btn) => {
  btn.addEventListener("click", () => {
    modalTitle.textContent = btn.dataset.title;
    modalDesc.textContent = btn.dataset.desc;
    greetingForm.hidden = true;
    greetingResult.textContent = "";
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