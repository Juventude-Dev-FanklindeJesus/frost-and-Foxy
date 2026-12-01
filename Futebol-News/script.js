
// ===================================
// FUTEBOL NEWS - SCRIPT PRINCIPAL
// ===================================

// PESQUISA DE NOTÍCIAS

const campoPesquisa = document.getElementById("pesquisa");

const noticias = document.querySelectorAll(".noticia");

if (campoPesquisa) {
    campoPesquisa.addEventListener("input", function () {

        const pesquisa = this.value.toLowerCase().trim();

        noticias.forEach(function (noticia) {

            const texto = noticia.textContent.toLowerCase();

            if (texto.includes(pesquisa)) {
                noticia.style.display = "block";
            } else {
                noticia.style.display = "none";
            }

        });

    });
}

// ATUALIZAÇÃO AUTOMÁTICA DO ANO

const rodape = document.querySelector("footer");

if (rodape) {
    const textoAno = rodape.querySelector("p:last-child");

    if (textoAno) {
        textoAno.textContent =
            "© " + new Date().getFullYear() + " - Futebol News";
    }
}

// ANIMAÇÃO DOS CARDS

const cards = document.querySelectorAll(".noticia");

cards.forEach(function (card) {

    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "translateY(0)";
    });

});

// MENSAGEM NO CONSOLE

console.log("FUTEBOL NEWS carregado com sucesso!");
console.log("Portal de notícias pronto para uso.");
