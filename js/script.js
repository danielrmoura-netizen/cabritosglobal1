// ===== NEXUS ARCADE - GAME LOGIC =====

// ===== HANGMAN GAME VARIABLES =====
let palavras = ["JAVASCRIPT", "PYTHON", "DATABASE", "ALGORITMO", "CIBERNÉTICA", "HACKER", "FIREWALL", "SERVIDOR", "INTERFACE", "PROTOCOLO"];
let palavraSecreta;
let letrasErradas = [];
let letrasCertas = [];
let erros = 0;
const maxErros = 6;

// ===== HANGMAN GAME FUNCTIONS =====

function sortearPalavra() {
    let indice = Math.floor(Math.random() * palavras.length);
    palavraSecreta = palavras[indice];
}

function desenharPalavra() {
    const container = document.getElementById("palavra-secreta");
    if (!container) return;
    
    container.innerHTML = "";
    
    for (let i = 0; i < palavraSecreta.length; i++) {
        let letra = palavraSecreta[i];
        let div = document.createElement("div");
        div.className = "letter-box";
        
        if (letrasCertas.includes(letra)) {
            div.innerHTML = letra;
            div.classList.add("revealed");
        } else {
            div.innerHTML = "_";
        }
        
        container.appendChild(div);
    }
}

function criarTeclado() {
    const teclado = document.getElementById("teclado");
    if (!teclado) return;
    
    teclado.innerHTML = "";
    const letras = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    
    for (let i = 0; i < letras.length; i++) {
        let btn = document.createElement("button");
        btn.innerHTML = letras[i];
        btn.className = "key-button";
        btn.onclick = function() {
            verificarLetra(letras[i]);
            this.disabled = true;
        };
        teclado.appendChild(btn);
    }
}

function verificarLetra(letra) {
    if (palavraSecreta.includes(letra)) {
        letrasCertas.push(letra);
        desenharPalavra();
        verificarVitoria();
    } else {
        erros++;
        desenharBoneco();
        verificarDerrota();
    }
}

function desenharBoneco() {
    const imagem = document.getElementById("imagem");
    if (!imagem) return;
    
    const stage = Math.min(erros, 6);
    imagem.src = `assets/img/hangman_${stage}.png`;
}

function verificarVitoria() {
    let ganhou = true;
    for (let i = 0; i < palavraSecreta.length; i++) {
        if (!letrasCertas.includes(palavraSecreta[i])) {
            ganhou = false;
        }
    }
    
    if (ganhou) {
        const msgElement = document.getElementById("mensagem-texto");
        if (msgElement) {
            msgElement.innerHTML = "🎉 PARABÉNS! VOCÊ DESCOBRIU!";
            msgElement.classList.add("success");
            msgElement.classList.remove("failure");
        }
        finalizarJogo();
    }
}

function verificarDerrota() {
    if (erros === maxErros) {
        const msgElement = document.getElementById("mensagem-texto");
        if (msgElement) {
            msgElement.innerHTML = `💔 PROTOCOLO BLOQUEADO! A PALAVRA ERA: ${palavraSecreta}`;
            msgElement.classList.add("failure");
            msgElement.classList.remove("success");
        }
        finalizarJogo();
    }
}

function finalizarJogo() {
    const botoes = document.querySelectorAll(".key-button");
    botoes.forEach(btn => btn.disabled = true);
    
    const btnReiniciar = document.getElementById("btn-reiniciar");
    if (btnReiniciar) {
        btnReiniciar.classList.remove("hidden-button");
    }
}

function reiniciarJogo() {
    erros = 0;
    letrasErradas = [];
    letrasCertas = [];
    
    const msgElement = document.getElementById("mensagem-texto");
    if (msgElement) {
        msgElement.innerHTML = "";
        msgElement.classList.remove("success", "failure");
    }
    
    const btnReiniciar = document.getElementById("btn-reiniciar");
    if (btnReiniciar) {
        btnReiniciar.classList.add("hidden-button");
    }
    
    const imagem = document.getElementById("imagem");
    if (imagem) {
        imagem.src = "assets/img/hangman_0.png";
    }
    
    sortearPalavra();
    desenharPalavra();
    criarTeclado();
}

// Iniciar o jogo se os elementos existirem
if (document.getElementById("palavra-secreta")) {
    sortearPalavra();
    desenharPalavra();
    criarTeclado();
}

// ===== CHARACTER SELECTION =====

function escolher(personagem) {
    localStorage.setItem("personagem", personagem);
    window.location.href = "ecoler jogo.html";
}

// ===== CHARACTER EMOJI MAPPING =====

let personagem = localStorage.getItem("personagem");
let emoji = "";

// Mapear novos nomes
if (personagem === "Sentinel Prime") {
    emoji = "🤖";
} 
else if (personagem === "Phantom Striker") {
    emoji = "🕷️";
} 
else if (personagem === "Titan Force") {
    emoji = "💚";
} 
else if (personagem === "Storm Wielder") {
    emoji = "⚡";
} 
else if (personagem === "Shield Guardian") {
    emoji = "🛡️";
}
// Compatibilidade com nomes antigos
else if (personagem === "Homem de Ferro") {
    emoji = "🤖";
    personagem = "Sentinel Prime";
    localStorage.setItem("personagem", personagem);
} 
else if (personagem === "Homem-Aranha") {
    emoji = "🕷️";
    personagem = "Phantom Striker";
    localStorage.setItem("personagem", personagem);
} 
else if (personagem === "Hulk") {
    emoji = "💚";
    personagem = "Titan Force";
    localStorage.setItem("personagem", personagem);
}
else if (personagem === "Thor") {
    emoji = "⚡";
    personagem = "Storm Wielder";
    localStorage.setItem("personagem", personagem);
}
else if (personagem === "Capitão America") {
    emoji = "🛡️";
    personagem = "Shield Guardian";
    localStorage.setItem("personagem", personagem);
}

// Atualizar display do herói quando a página carregar
document.addEventListener("DOMContentLoaded", function () {
    const heroElement = document.getElementById("heroi");
    if (heroElement && personagem) {
        heroElement.innerText = "Operador: " + emoji + " " + personagem;
    }
});
