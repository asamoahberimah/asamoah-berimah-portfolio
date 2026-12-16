// Feature 1: mobile navigation menu toggle
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// Feature 2: dark/light theme toggle, with preference saved in this browser
const themeButton = document.querySelector("#theme-toggle");
if (themeButton) {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark") document.body.classList.add("dark");
  themeButton.textContent = document.body.classList.contains("dark") ? "Light mode" : "Dark mode";

  themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  });
}

// Feature 3: contact form validation (demo only; no message is transmitted)
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name");
    const email = document.querySelector("#email");
    const message = document.querySelector("#message");
    const status = document.querySelector("#form-status");

    document.querySelector("#name-error").textContent = "";
    document.querySelector("#email-error").textContent = "";
    document.querySelector("#message-error").textContent = "";
    status.textContent = "";

    let valid = true;
    if (name.value.trim().length < 2) {
      document.querySelector("#name-error").textContent = "Please enter at least 2 characters.";
      valid = false;
    }
    if (!email.validity.valid || email.value.trim() === "") {
      document.querySelector("#email-error").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (message.value.trim().length < 10) {
      document.querySelector("#message-error").textContent = "Please enter at least 10 characters.";
      valid = false;
    }

    if (valid) {
      status.textContent = "Thank you! Your entries passed the form validation.";
      contactForm.reset();
    } else {
      status.textContent = "Please correct the highlighted fields.";
    }
  });
}

// Add the current year to each footer
document.querySelectorAll(".current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
