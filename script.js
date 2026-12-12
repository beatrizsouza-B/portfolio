
// ========================================
// FORMULÁRIO DE CONTATO - WHATSAPP
// PORTFÓLIO BEATRIZ SOUZA
// ========================================

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = formulario.querySelector(
        'input[placeholder="nome"]'
    ).value.trim();

    const mensagem = formulario.querySelector(
        "textarea"
    ).value.trim();

    if (nome === "" || mensagem === "") {
        alert("Por favor, preencha seu nome e sua mensagem!");
        return;
    }

    // WhatsApp profissional da Beatriz
    const telefone = "5561995259019";

    const texto = `Olá, Beatriz! Meu nome é ${nome}.

${mensagem}`;

    const linkWhatsApp =
        `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(linkWhatsApp, "_blank");

    formulario.reset();

});


// ========================================
// ANIMAÇÃO DOS PROJETOS
// ========================================

const elementos = document.querySelectorAll(
    ".sobre-caixa, .projeto-card, .formulario-contato"
);

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach((entrada) => {

        if (entrada.isIntersecting) {

            entrada.target.classList.add("mostrar");

            observador.unobserve(entrada.target);

        }

    });

}, {
    threshold: 0.15
});

elementos.forEach((elemento) => {

    elemento.classList.add("revelar");

    observador.observe(elemento);

});


// ========================================
// NAVBAR DINÂMICA
// ========================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("navbar-ativa");

    } else {

        navbar.classList.remove("navbar-ativa");

    }

});


// ========================================
// EFEITO DE DIGITAÇÃO
// ========================================

const subtitulo = document.querySelector(
    ".cabecalho-sub-titulo"
);

const textoOriginal = "Desenvolvedora Front-end";

let indice = 0;

function escreverTexto() {

    if (indice < textoOriginal.length) {

        subtitulo.textContent += textoOriginal.charAt(indice);

        indice++;

        setTimeout(escreverTexto, 80);

    }

}

if (subtitulo) {

    subtitulo.textContent = "";

    escreverTexto();

}

console.log("Portfólio Beatriz Souza carregado!");
