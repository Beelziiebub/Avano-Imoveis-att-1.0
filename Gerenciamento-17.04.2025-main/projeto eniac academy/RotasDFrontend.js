document.addEventListener("DOMContentLoaded", () => {
    handleRoute();
    window.addEventListener("hashchange", handleRoute);
});

// Rotas
const routes = {
    "": `
        <section class="hero">
            <h1>🏠 Bem-vindo à Avano Imóveis!</h1>
            <p>Encontre o imóvel ideal para o seu futuro.</p>
            <button onclick="navigateTo('#login')">Acessar Painel</button>
        </section>
    `,
    "#login": `
        <h1>🔑 Login</h1>
        <form onsubmit="return login(event)">
            <input type="email" id="email" placeholder="Email" required><br>
            <input type="password" id="password" placeholder="Senha" required><br>
            <button type="submit">Entrar</button>
        </form>
        <p id="loginMessage" style="color: red; font-weight: bold;"></p>
        <button onclick="navigateTo('')">Voltar</button>
    `,
    "#dashboard": `
        <h1>📊 Dashboard</h1>
        <p>Área restrita para usuários logados.</p>
        <button onclick="logout()">Sair</button>
    `,
};

// Navegador de rotas
function handleRoute() {
    const path = window.location.hash || "";
    const app = document.getElementById("app");

    if (!app) {
        console.error("Erro: Elemento #app não encontrado!");
        return;
    }

    // Proteção da rota dashboard
    if (path === "#dashboard" && !sessionStorage.getItem("user")) {
        navigateTo("#login");
        return;
    }

    app.innerHTML = routes[path] || routes[""];
}

// Navegação
function navigateTo(route) {
    window.location.hash = route;
}

// Login com backend
async function login(event) {
    event.preventDefault();

    const email = document.getElementById("email")?.value.trim();
    const password = document.getElementById("password")?.value.trim();
    const message = document.getElementById("loginMessage");

    try {
        const response = await fetch("login.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `action=login&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`
        });

        const data = await response.json();

        if (data.status === "success") {
            sessionStorage.setItem("user", email);
            navigateTo("#dashboard");
        } else {
            message.textContent = data.message || "Erro no login.";
        }

    } catch (error) {
        console.error(error);
        message.textContent = "Erro de conexão com o servidor.";
    }
}

// Logout
function logout() {
    sessionStorage.removeItem("user");
    navigateTo("");
}


// Suporte

function abrirSuporte() {
    const suporte = document.getElementById("suporteJanela");
    if (suporte) {
        suporte.style.display = "block";
    }
}

function fecharSuporte() {
    const suporte = document.getElementById("suporteJanela");
    if (suporte) {
        suporte.style.display = "none";
    }
}