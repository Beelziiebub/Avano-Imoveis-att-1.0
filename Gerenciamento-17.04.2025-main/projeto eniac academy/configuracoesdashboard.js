document.addEventListener("DOMContentLoaded", () => {
    carregarConfiguracoes();
});

function salvarConfiguracoes() {
    const temaSelecionado = document.getElementById("tema").value;

    // Atualiza localStorage e aplica o tema como antes
    localStorage.setItem("tema", temaSelecionado);
    aplicarTema(temaSelecionado);

    // Agora também salva no backend via AJAX
    fetch("configuracoes.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ tema: temaSelecionado })
    })
    .then(response => response.json())
    .then(data => {
        if (!data.success) {
            console.warn("Tema salvo localmente, mas houve erro no servidor:", data.message);
        }
    })
    .catch(error => {
        console.error("Erro ao tentar salvar no backend:", error);
    });
}

function carregarConfiguracoes() {
    const temaSalvo = localStorage.getItem("tema");

    if (temaSalvo) {
        document.getElementById("tema").value = temaSalvo;
        aplicarTema(temaSalvo);
    }

    // Carrega também do backend (pode substituir localStorage)
    fetch("configuracoes.php")
        .then(response => response.json())
        .then(data => {
            if (data.success && data.configuracoes.tema) {
                const tema = data.configuracoes.tema;
                document.getElementById("tema").value = tema;
                aplicarTema(tema);
                localStorage.setItem("tema", tema);
            }
        })
        .catch(error => {
            console.warn("Erro ao carregar configurações do backend:", error);
        });
}

function aplicarTema(tema) {
    document.body.classList.toggle("dark-mode", tema === "escuro");

    // Salvar também para o dashboard
    localStorage.setItem("dashboardTema", tema);
}
