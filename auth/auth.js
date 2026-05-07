
function signup() {
  const username = document.getElementById("signupUser").value.trim();
  const password = document.getElementById("signupPass").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.find(u => u.username === username)) {
    alert("⚠️ User already exists. Please login.");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Signup successful!");

  // ✔ signup.html → login.html (same folder)
  window.location.href = "login.html";
}


function login() {
  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value.trim();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.username === username);

  if (!user) {
    alert("❌ User not found. Please signup.");
    return;
  }

  if (user.password !== password) {
    alert("❌ Incorrect password");
    return;
  }

  localStorage.setItem("currentUser", username);
  localStorage.setItem("isLoggedIn", "true");

  alert("✅ Login successful!");

  // ✔ auth/login.html → HomePage/index.html
  window.location.href = "../HomePage/index.html";
}


function logout() {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("currentUser");

  alert("Logged out");

  // ✔ HomePage/index.html → auth/login.html
  window.location.href = "../auth/login.html";
}