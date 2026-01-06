function showMessage() {
    alert("Welcome to Student Management System!");
}

function registerUser() {
    alert("Signup successful!");
    return false;
}

function loginUser() {
    alert("Login successful!");
    window.location.href = "dashboard.html";
    return false;
}
function submitContact() {
    alert("Message sent successfully!");
    return false;
}
function registerUser() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  alert("Signup successful!");
  window.location.href = "login.html";
  return false;
}

function loginUser() {
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  if (
    email === localStorage.getItem("email") &&
    password === localStorage.getItem("password")
  ) {
    alert("Login successful");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
  return false;
}
function addStudent() {
  let name = document.getElementById("studentName").value;
  let email = document.getElementById("studentEmail").value;

  let table = document.getElementById("studentTable");
  let row = table.insertRow();

  row.innerHTML = `
    <td>${name}</td>
    <td>${email}</td>
    <td><button onclick="this.parentElement.parentElement.remove()">Delete</button></td>
  `;
}
function toggleTheme() {
  document.body.classList.toggle("dark");
}
