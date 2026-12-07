
document.addEventListener("DOMContentLoaded", function () {

    const botao = document.getElementById("botao-palavrachave");
    const campoTexto = document.getElementById("entrada-de-texto");
    const resultado = document.getElementById("resultado-palavrachave");

    const PALAVRAS_RUINS = new Set([
        "para", "uma", "nos", "que", "como", "porque",
        "meu", "minha", "com", "das", "dos", "ser",
        "mas", "mim", "muito", "gosto", "e", "de",
        "do", "da", "a", "o", "os", "as", "um",
        "em", "no", "na", "por", "quem", "precisa",
        "mais", "ela", "eu", "me", "utilizo", "uso",
        "dia", "diversas", "formas", "existe", "maneira",
        "correta", "ajuda", "fazer", "alem", "disso",
        "muitas", "coisas"
    ]);

    botao.addEventListener("click", function () {

        const texto = campoTexto.value.trim();

        resultado.replaceChildren();

        if (texto === "") {
            resultado.textContent = "Digite ou cole um texto primeiro.";
            return;
        }

        const palavras = texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .split(/[^a-z]+/)
            .filter(function (palavra) {
                return palavra.length > 2 &&
                    !PALAVRAS_RUINS.has(palavra);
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
            linha.textContent = palavra + " (" + quantidade + ")";
            resultado.appendChild(linha);

        });

    });

});
