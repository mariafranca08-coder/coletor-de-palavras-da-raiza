
const botao = document.querySelector("#botao-palavrachave");
const campoTexto = document.querySelector("#entrada-de-texto");
const resultado = document.querySelector("#resultado-palavrachave");

botao.addEventListener("click", function () {

    const texto = campoTexto.value.trim();

    if (texto === "") {
        resultado.textContent = "Digite ou cole um texto primeiro.";
        return;
    }

    const PALAVRAS_RUINS = window.PALAVRAS_RUINS;

    if (!PALAVRAS_RUINS) {
        resultado.textContent = "Erro ao carregar a lista de palavras.";
        return;
    }

    const palavras = texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .split(/[^a-z]+/)
        .filter(palavra =>
            palavra.length > 2 &&
            !PALAVRAS_RUINS.has(palavra)
        );

    const frequencias = {};

    for (const palavra of palavras) {
        frequencias[palavra] =
            (frequencias[palavra] || 0) + 1;
    }

    const palavrasOrdenadas = Object.entries(frequencias)
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 10);

    resultado.textContent = palavrasOrdenadas.length
        ? palavrasOrdenadas.map(([palavra]) => palavra).join(", ")
        : "Nenhuma palavra encontrada.";

});
