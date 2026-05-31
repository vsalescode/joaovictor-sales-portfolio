// portfolio - joao victor
// js puro, sem libs

document.addEventListener("DOMContentLoaded", function () {

    // --- menu do celular (abre/fecha) ---
    const menuBtn = document.getElementById("menuBtn");
    const menu = document.getElementById("menu");

    if (menuBtn && menu) {
        menuBtn.addEventListener("click", function () {
            menu.classList.toggle("aberto");
            menuBtn.classList.toggle("ativo"); // vira um X
        });

        // se clicar num link, fecha o menu
        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("aberto");
                menuBtn.classList.remove("ativo");
            });
        });
    }

    // --- tema claro/escuro ---
    // padrao é escuro. guardo a escolha no localStorage pra nao perder ao trocar de pagina
    const temaBtn = document.getElementById("temaBtn");
    const body = document.body;

    function atualizarBotaoTema() {
        if (!temaBtn) return;
        temaBtn.textContent = body.classList.contains("tema-claro") ? "[ light ]" : "[ dark ]";
    }

    if (localStorage.getItem("tema") === "claro") {
        body.classList.add("tema-claro");
    }
    atualizarBotaoTema();

    if (temaBtn) {
        temaBtn.addEventListener("click", function () {
            body.classList.toggle("tema-claro");
            localStorage.setItem("tema", body.classList.contains("tema-claro") ? "claro" : "escuro");
            atualizarBotaoTema();
        });
    }

    // ano do rodape
    const anoSpan = document.getElementById("ano");
    if (anoSpan) {
        anoSpan.textContent = new Date().getFullYear();
    }

    // --- botao voltar ao topo ---
    const voltarTopo = document.getElementById("voltarTopo");

    if (voltarTopo) {
        // só mostra depois de descer um pouco
        window.addEventListener("scroll", function () {
            voltarTopo.style.display = window.scrollY > 320 ? "block" : "none";
        });
        voltarTopo.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // --- aparecer os blocos conforme rola a pagina ---
    const elementos = document.querySelectorAll(".aparecer");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (entrada) {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visivel");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.12 });

        elementos.forEach(function (el) { observador.observe(el); });
    } else {
        // fallback pra navegador velho: mostra tudo
        elementos.forEach(function (el) { el.classList.add("visivel"); });
    }

    // --- validacao do form de contato ---
    const form = document.getElementById("formContato");

    if (form) {
        form.addEventListener("submit", function (evento) {
            evento.preventDefault(); // nao envia de verdade, é simulacao

            const nome = document.getElementById("nome");
            const email = document.getElementById("email");
            const mensagem = document.getElementById("mensagem");

            const erroNome = document.getElementById("erroNome");
            const erroEmail = document.getElementById("erroEmail");
            const erroMensagem = document.getElementById("erroMensagem");

            let valido = true;

            // nome
            if (nome.value.trim() === "") {
                mostrarErro(nome, erroNome, "Informe seu nome.");
                valido = false;
            } else if (nome.value.trim().length < 3) {
                mostrarErro(nome, erroNome, "O nome deve ter ao menos 3 letras.");
                valido = false;
            } else {
                limparErro(nome, erroNome);
            }

            // email - regex pra conferir o formato nome@dominio.com
            const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email.value.trim() === "") {
                mostrarErro(email, erroEmail, "Informe seu e-mail.");
                valido = false;
            } else if (!padraoEmail.test(email.value.trim())) {
                mostrarErro(email, erroEmail, "Informe um e-mail válido.");
                valido = false;
            } else {
                limparErro(email, erroEmail);
            }

            // mensagem
            if (mensagem.value.trim() === "") {
                mostrarErro(mensagem, erroMensagem, "Escreva uma mensagem.");
                valido = false;
            } else if (mensagem.value.trim().length < 10) {
                mostrarErro(mensagem, erroMensagem, "A mensagem deve ter ao menos 10 caracteres.");
                valido = false;
            } else {
                limparErro(mensagem, erroMensagem);
            }

            // passou em tudo -> limpa e mostra o popup
            if (valido) {
                form.reset();
                abrirModal();
            }
        });
    }

    function mostrarErro(campo, local, texto) {
        local.textContent = texto;
        campo.classList.add("invalido");
    }

    function limparErro(campo, local) {
        local.textContent = "";
        campo.classList.remove("invalido");
    }

    // --- popup de confirmacao ---
    const modal = document.getElementById("modal");
    const fecharModal = document.getElementById("fecharModal");

    function abrirModal() {
        if (modal) modal.classList.add("aberto");
    }

    if (fecharModal) {
        fecharModal.addEventListener("click", function () {
            modal.classList.remove("aberto");
        });
    }

    // clicou fora da caixa? fecha
    if (modal) {
        modal.addEventListener("click", function (evento) {
            if (evento.target === modal) modal.classList.remove("aberto");
        });
    }

});
