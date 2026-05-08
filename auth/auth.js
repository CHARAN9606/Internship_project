// =============================================
// auth/auth.js
// =============================================

const API_BASE = "http://localhost:3000";

async function signupUser(userData) {
  try {
    const response = await fetch(`${API_BASE}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(userData)
    });

    return await response.json();
  } catch (error) {
    console.error("Signup error:", error);
    return { success: false, message: "Network error. Is backend running?" };
  }
}

async function loginUser(credentials) {
  try {
    const response = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(credentials)
    });

    return await response.json();
  } catch (error) {
    console.error("Login error:", error);
    return { success: false, message: "Network error. Is backend running on port 3000?" };
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  localStorage.removeItem("isLoggedIn");
  window.location.href = "../auth/login.html";
}

function isLoggedIn() {
  return localStorage.getItem("currentUser") !== null;
}

function getCurrentUser() {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
}

// Make functions available globally
window.signupUser = signupUser;
window.loginUser = loginUser;
window.logout = logout;
window.isLoggedIn = isLoggedIn;
window.getCurrentUser = getCurrentUser;