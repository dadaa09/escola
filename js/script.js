
/* =================================
   PORTFÓLIO DAS 17 REDAÇÕES
================================= */

// Substitua os títulos, temas e textos
// pelos dados das suas redações originais.

const redacoes = [
    {
        titulo: "Redação 01",
        tema: "Primeira produção textual",
        texto: "Insira aqui o texto completo da sua primeira redação."
    },
    {
        titulo: "Redação 02",
        tema: "Segunda produção textual",
        texto: "Insira aqui o texto completo da sua segunda redação."
    },
    {
        titulo: "Redação 03",
        tema: "Terceira produção textual",
        texto: "Insira aqui o texto completo da sua terceira redação."
    },
    {
        titulo: "Redação 04",
        tema: "Quarta produção textual",
        texto: "Insira aqui o texto completo da sua quarta redação."
    },
    {
        titulo: "Redação 05",
        tema: "Quinta produção textual",
        texto: "Insira aqui o texto completo da sua quinta redação."
    },
    {
        titulo: "Redação 06",
        tema: "Sexta produção textual",
        texto: "Insira aqui o texto completo da sua sexta redação."
    },
    {
        titulo: "Redação 07",
        tema: "Sétima produção textual",
        texto: "Insira aqui o texto completo da sua sétima redação."
    },
    {
        titulo: "Redação 08",
        tema: "Oitava produção textual",
        texto: "Insira aqui o texto completo da sua oitava redação."
    },
    {
        titulo: "Redação 09",
        tema: "Nona produção textual",
        texto: "Insira aqui o texto completo da sua nona redação."
    },
    {
        titulo: "Redação 10",
        tema: "Décima produção textual",
        texto: "Insira aqui o texto completo da sua décima redação."
    },
    {
        titulo: "Redação 11",
        tema: "Décima primeira produção textual",
        texto: "Insira aqui o texto completo da sua décima primeira redação."
    },
    {
        titulo: "Redação 12",
        tema: "Décima segunda produção textual",
        texto: "Insira aqui o texto completo da sua décima segunda redação."
    },
    {
        titulo: "Redação 13",
        tema: "Décima terceira produção textual",
        texto: "Insira aqui o texto completo da sua décima terceira redação."
    },
    {
        titulo: "Redação 14",
        tema: "Décima quarta produção textual",
        texto: "Insira aqui o texto completo da sua décima quarta redação."
    },
    {
        titulo: "Redação 15",
        tema: "Décima quinta produção textual",
        texto: "Insira aqui o texto completo da sua décima quinta redação."
    },
    {
        titulo: "Redação 16",
        tema: "Décima sexta produção textual",
        texto: "Insira aqui o texto completo da sua décima sexta redação."
    },
    {
        titulo: "Redação 17",
        tema: "Décima sétima produção textual",
        texto: "Insira aqui o texto completo da sua décima sétima redação."
    }
];


/* =================================
   CRIAR OS CARDS AUTOMATICAMENTE
================================= */

const essayGrid = document.getElementById("essay-grid");

redacoes.forEach((redacao, index) => {

    const card = document.createElement("article");
    card.className = "essay-card";

    const icon = document.createElement("div");
    icon.className = "essay-icon";
    icon.textContent = "✎";

    const numero = document.createElement("span");
    numero.textContent = `PRODUÇÃO ${String(index + 1).padStart(2, "0")}`;

    const titulo = document.createElement("h3");
    titulo.textContent = redacao.titulo;

    const tema = document.createElement("p");
    tema.textContent = redacao.tema;

    const botao = document.createElement("button");
    botao.className = "essay-button";
    botao.textContent = "Ler redação →";

    botao.addEventListener("click", () => {
        abrirModal(redacao);
    });

    card.append(icon, numero, titulo, tema, botao);

    essayGrid.appendChild(card);

});


/* =================================
   MODAL DE LEITURA
================================= */

const modal = document.getElementById("essay-modal");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

const closeButton = document.getElementById("modal-close");
const closeBottom = document.getElementById("modal-close-bottom");

let botaoAnterior = null;

function abrirModal(redacao) {

    botaoAnterior = document.activeElement;

    modalTitle.textContent = redacao.titulo;
    modalBody.textContent = redacao.texto;

    modal.hidden = false;

    document.body.style.overflow = "hidden";

    closeButton.focus();
}

function fecharModal() {

    modal.hidden = true;

    document.body.style.overflow = "";

    if (botaoAnterior) {
        botaoAnterior.focus();
    }
}

closeButton.addEventListener("click", fecharModal);
closeBottom.addEventListener("click", fecharModal);

// Fechar clicando fora da janela
modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        fecharModal();
    }

});

// Fechar apertando ESC
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && !modal.hidden) {
        fecharModal();
    }

});


/* =================================
   MENU RESPONSIVO
================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const aberto = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", aberto);

    menuToggle.textContent = aberto ? "✕" : "☰";

});

// Fechar menu após clicar em uma seção
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* =================================
   BOTÃO VOLTAR AO TOPO
================================= */

const backTop = document.getElementById("back-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        backTop.classList.add("visible");
    } else {
        backTop.classList.remove("visible");
    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =================================
   MENSAGEM NO CONSOLE
================================= */

console.log("♡ Meu site escolar foi carregado!");
console.log("Total de redações cadastradas:", redacoes.length);
