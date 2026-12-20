// Open and close the mobile navigation.
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700 && navigation.classList.contains("open")) {
    closeMenu();
  }
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

// Validate the contact form and show feedback.
const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

function clearFormFeedback() {
  feedback.textContent = "";
  feedback.className = "form-feedback";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const phone = document.querySelector("#phone");
  const message = document.querySelector("#message");

  if (!name.value.trim() || !email.validity.valid) {
    feedback.className = "form-feedback error";
    feedback.textContent = "Please enter your name and a valid email.";

    if (!name.value.trim()) name.focus();
    else email.focus();
    return;
  }

  const phoneValue = phone.value.trim();
  const phoneDigits = phoneValue.replace(/\D/g, "");
  const phoneFormatValid = /^\+?[\d\s()-]+$/.test(phoneValue);

  if (
    phoneValue &&
    (!phoneFormatValid || phoneDigits.length < 7 || phoneDigits.length > 15)
  ) {
    feedback.className = "form-feedback error";
    feedback.textContent =
      "Please enter a valid phone number with 7 to 15 digits, or leave it blank.";
    phone.focus();
    return;
  }

  if (!message.value.trim()) {
    feedback.className = "form-feedback error";
    feedback.textContent = "Please enter a message.";
    message.focus();
    return;
  }

  feedback.className = "form-feedback success";
  feedback.textContent =
    "Your message looks good! This demo does not send messages.";
});

form.addEventListener("input", clearFormFeedback);
form.addEventListener("reset", clearFormFeedback);

// Highlight the section currently near the top of the screen.
const navLinks = document.querySelectorAll(".navigation a");
const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {
  let currentSection = "home";

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 120) {
      currentSection = section.id;
    }
  });

  const atBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 2;

  if (atBottom && window.scrollY > 0) currentSection = "contact";

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", updateBackToTop);
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("resize", updateActiveLink);
updateBackToTop();
updateActiveLink();

// Keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();
