// Mobile navigation
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

navMenu.addEventListener("click", () => {
  navMenu.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
});

// Menu filter (DOM manipulation)
const filters = document.querySelectorAll(".filter");
const dishes = document.querySelectorAll(".dishes li");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    const type = button.dataset.type;
    dishes.forEach((dish) => {
      dish.classList.toggle("hidden", type !== "all" && dish.dataset.type !== type);
    });
  });
});

// Contact form validation
const form = document.getElementById("contactForm");

function showError(id, message) {
  document.getElementById(id).textContent = message;
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameOk = showError("nameError", name.length < 3 ? "Enter at least 3 characters." : "");
  const emailOk = showError("emailError", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "Enter a valid email address.");
  const messageOk = showError("messageError", message.length < 10 ? "Write at least 10 characters." : "");

  const status = document.getElementById("formStatus");
  status.textContent = "";
  if (nameOk && emailOk && messageOk) {
    status.textContent = "Thank you, " + name + ". Your message passed all checks (demo form, nothing is sent).";
    form.reset();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();