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

// Close the menu after selecting a link or pressing Escape.
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

// Validate the contact form and show clear feedback.
const form = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");

  if (!name.value.trim() || !email.validity.valid || !message.value.trim()) {
    feedback.className = "form-feedback error";
    feedback.textContent = "Please enter your name, a valid email, and a message.";

    if (!name.value.trim()) name.focus();
    else if (!email.validity.valid) email.focus();
    else message.focus();
    return;
  }

  feedback.className = "form-feedback success";
  feedback.textContent = "Your message looks good! This demo does not send messages.";
  form.reset();
});

// Keep the footer year current.
document.querySelector("#year").textContent = new Date().getFullYear();