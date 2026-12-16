// FRONT-END DEMO ONLY: credentials in a static site are not secure authentication.
const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "admin123";
const loginScreen = document.getElementById("login-screen");
const dashboard = document.getElementById("dashboard");
const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const logoutButton = document.getElementById("logout-button");

function showDashboard() {
  loginScreen.hidden = true;
  dashboard.hidden = false;
}
function showLogin() {
  dashboard.hidden = true;
  loginScreen.hidden = false;
}
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;
  if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
    loginError.textContent = "";
    showDashboard();
  } else {
    loginError.textContent = "The username or password is incorrect.";
  }
});
logoutButton.addEventListener("click", showLogin);