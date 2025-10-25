// Helper functions
function getUsers() {
  return JSON.parse(localStorage.getItem("users") || "{}");
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Register
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const code = document.getElementById("regCode").value.trim();
    if (code.length !== 6) { alert("Recovery code must be 6 digits."); return; }

    const users = getUsers();
    if (users[username]) { alert("Username already exists."); return; }

    users[username] = { password, code };
    saveUsers(users);
    alert("Registered successfully!");
    window.location = "index.html";
  });
}

// Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const users = getUsers();
    if (!users[username]) { alert("User not found."); return; }
    if (users[username].password !== password) { alert("Incorrect password."); return; }
    alert("Login successful!");
    window.location = "calculator.html";
  });
}

// Forgot password
const forgotForm = document.getElementById("forgotForm");
if (forgotForm) {
  forgotForm.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("forgotUsername").value.trim();
    const code = document.getElementById("forgotCode").value.trim();
    const users = getUsers();
    if (!users[username]) { alert("User not found."); return; }
    if (users[username].code !== code) { alert("Incorrect recovery code."); return; }
    alert(`Your password is: ${users[username].password}`);
    window.location = "index.html";
  });
}