
(function () {

    function iniciarExtrator() {

        const botao = document.getElementById("botao-palavrachave");
        const campoTexto = document.getElementById("entrada-de-texto");
        const resultado = document.getElementById("resultado-palavrachave");

        if (!botao || !campoTexto || !resultado) {
            console.error("Erro: elementos do extrator não encontrados.");
            return;
        }

        botao.addEventListener("click", function () {

            const texto = campoTexto.value.trim();

            if (texto === "") {
                resultado.textContent = "Digite ou cole um texto primeiro.";
                return;
            }

            if (!(window.PALAVRAS_RUINS instanceof Set)) {
                resultado.textContent = "Erro ao carregar a lista de palavras.";
                return;
            }

            const palavras = texto
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .split(/[^a-z]+/)
                .filter(function (palavra) {
                    return palavra.length > 2 &&
                        !window.PALAVRAS_RUINS.has(palavra);
                });

            const frequencias = {};

            palavras.forEach(function (palavra) {
                frequencias[palavra] =
                    (frequencias[palavra] || 0) + 1;
            });

            const palavrasOrdenadas = Object.entries(frequencias)
                .sort(function (a, b) {
                    return b[1] - a[1] ||
                        a[0].localeCompare(b[0]);
                })
                .slice(0, 10);

            resultado.replaceChildren();

            const titulo = document.createElement("h3");
            titulo.textContent = "Palavras encontradas:";
            resultado.appendChild(titulo);

            if (palavrasOrdenadas.length === 0) {
                const mensagem = document.createElement("p");
                mensagem.textContent = "Nenhuma palavra encontrada.";
                resultado.appendChild(mensagem);
                return;
            }

            palavrasOrdenadas.forEach(function ([palavra, quantidade]) {

                const linha = document.createElement("p");

                linha.textContent =
                    palavra + " (" + quantidade + ")";

                resultado.appendChild(linha);

            });

        });

    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciarExtrator);
    } else {
        iniciarExtrator();
    }

})();
