document.addEventListener("DOMContentLoaded", function () {
    const usuariosAtivosElement = document.getElementById("usuariosAtivos");

    // AJAX para buscar estatísticas
    fetch("dashboard.php?stats=true", { credentials: "include" })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Atualiza número de usuários ativos
                if (usuariosAtivosElement) {
                    usuariosAtivosElement.textContent = data.usuariosAtivos;
                }

                // Cria gráfico com os dados mensais
                const ctx = document.getElementById("grafico");
                if (ctx && data.usuariosMensais) {
                    new Chart(ctx.getContext("2d"), {
                        type: "line",
                        data: {
                            labels: [
                                "Jan", "Fev", "Mar", "Abr", "Mai", "Jun",
                                "Jul", "Ago", "Set", "Out", "Nov", "Dez"
                            ],
                            datasets: [{
                                label: "Usuários Mensais",
                                data: data.usuariosMensais,
                                borderColor: "#6a0dad",
                                backgroundColor: "rgba(106, 13, 173, 0.2)",
                                borderWidth: 2,
                                fill: true,
                                tension: 0.3
                            }]
                        },
                        options: {
                            responsive: true,
                            plugins: {
                                legend: {
                                    display: false
                                }
                            },
                            scales: {
                                y: {
                                    beginAtZero: true
                                }
                            }
                        }
                    });
                }
            } else {
                console.error("Erro ao buscar estatísticas:", data.message);
            }
        })
        .catch(error => {
            console.error("Erro de conexão:", error);
        });
});
