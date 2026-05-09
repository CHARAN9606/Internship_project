const form = document.getElementById("adminLoginForm");
const error = document.getElementById("error");

const ADMIN_EMAIL = "admin@soniccart.com";
const ADMIN_PASSWORD = "admin123";

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    localStorage.setItem("isAdminLoggedIn", "true");
    window.location.href = "admin.html";
  } else {
    error.textContent = "Invalid admin credentials.";
  }
});