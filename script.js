/* ========== SCROLL REVEAL ========== */
document.addEventListener("DOMContentLoaded", () => {
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el) => observer.observe(el));
});

/* ========== FORM VALIDATION (Contact Page) ========== */
function validateForm(e) {
  e.preventDefault();

  const form = document.forms["contactForm"];
  const name = form["name"];
  const email = form["email"];
  const message = form["message"];
  let valid = true;

  // Reset
  clearError(name);
  clearError(email);
  clearError(message);

  // Name check
  if (name.value.trim() === "") {
    showError(name, "Name is required.");
    valid = false;
  } else {
    showSuccess(name);
  }

  // Email check
  if (email.value.trim() === "") {
    showError(email, "Email is required.");
    valid = false;
  } else if (!isValidEmail(email.value.trim())) {
    showError(email, "Please enter a valid email.");
    valid = false;
  } else {
    showSuccess(email);
  }

  // Message check
  if (message.value.trim() === "") {
    showError(message, "Please enter a message.");
    valid = false;
  } else {
    showSuccess(message);
  }

  if (valid) {
    // Show success toast
    const toast = document.getElementById("toast");
    toast.classList.add("show");
    form.reset();
    clearError(name); clearError(email); clearError(message);
    setTimeout(() => toast.classList.remove("show"), 3500);
  }

  return false;
}

function showError(input, msg) {
  input.classList.add("error");
  input.classList.remove("success");
  const errEl = input.parentElement.querySelector(".error-msg");
  if (errEl) { errEl.textContent = msg; errEl.classList.add("show"); }
}

function showSuccess(input) {
  input.classList.remove("error");
  input.classList.add("success");
  const errEl = input.parentElement.querySelector(".error-msg");
  if (errEl) { errEl.classList.remove("show"); }
}

function clearError(input) {
  input.classList.remove("error", "success");
  const errEl = input.parentElement.querySelector(".error-msg");
  if (errEl) { errEl.classList.remove("show"); }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}