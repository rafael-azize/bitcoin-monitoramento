function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  // Login simples de demonstração
  if (user === "admin" && pass === "1234") {
    localStorage.setItem("auth", "true");
    window.location.href = "index.html";
  } else {
    document.getElementById("loginError").innerText = "Usuário ou senha incorretos";
  }
}

// Se já estiver logado, não mostra login
if (localStorage.getItem("auth") === "true") {
  window.location.href = "index.html";
}
