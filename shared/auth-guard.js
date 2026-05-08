// shared/auth_guard.js
function checkAuth() {
  const currentUser = localStorage.getItem("currentUser");
  
  if (!currentUser) {
    // Redirect to login from anywhere
    const path = window.location.pathname;
    
    if (!path.includes("/auth/")) {
      window.location.href = "../auth/login.html";
    }
  }
}

// Run immediately
checkAuth();