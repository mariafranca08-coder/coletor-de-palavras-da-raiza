
(function () {

    function iniciarExtrator() {

        const botao = document.getElementById("botao-palavrachave");
        const campoTexto = document.getElementById("entrada-de-texto");
        const resultado = document.getElementById("resultado-palavrachave");

        if (!botao || !campoTexto || !resultado) {
            console.error("Não foi possível encontrar os elementos do extrator.");
            return;
        }

        botao.onclick = function () {

            const texto = campoTexto.value.trim();

            if (!texto) {
                resultado.textContent = "Digite ou cole um texto primeiro.";
                return;
            }

            const palavrasRuins = window.PALAVRAS_RUINS;

            if (!palavrasRuins || typeof palavrasRuins.has !== "function") {
                resultado.textContent = "Erro: lista de palavras não carregada.";
                return;
            }

            const palavras = texto
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .split(/[^a-z]+/)
                .filter(function (palavra) {
                    return palavra.length > 2 && !palavrasRuins.has(palavra);
                });

            const frequencias = {};

            palavras.forEach(function (palavra) {
                frequencias[palavra] = (frequencias[palavra] || 0) + 1;
            });

            const ordenadas = Object.entries(frequencias)
                .sort(function (a, b) {
                    return b[1] - a[1] || a[0].localeCompare(b[0]);
                })
                .slice(0, 10);

            resultado.replaceChildren();

            const titulo = document.createElement("h3");
            titulo.textContent = "Palavras encontradas:";
            resultado.appendChild(titulo);

            if (ordenadas.length === 0) {
                resultado.appendChild(
                    document.createTextNode("Nenhuma palavra encontrada.")
                );
                return;
            }

            ordenadas.forEach(function (item) {
                const linha = document.createElement("p");
                linha.textContent = item[0] + " (" + item[1] + " vezes)";
                resultado.appendChild(linha);
            });

        };
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarExtrator);
    } else {
        iniciarExtrator();
    }

})();
