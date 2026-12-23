// Nome no link: index.html?para=Ana
const nome = new URLSearchParams(location.search).get("para");
if (nome) document.querySelector("#para").textContent = `Para ${nome},`;

// Neve
for (let i = 0; i < 40; i++) {
    const floco = document.createElement("span");
    floco.className = "floco";
    floco.textContent = "❄";
    floco.style.left = Math.random() * 100 + "%";
    floco.style.fontSize = 10 + Math.random() * 18 + "px";
    floco.style.animationDuration = 6 + Math.random() * 8 + "s";
    floco.style.animationDelay = -Math.random() * 14 + "s";
    document.querySelector("#neve").appendChild(floco);
}

// Música: Jingle Bells (domínio público) gerada pelo navegador
const notas = { C: 261.63, D: 293.66, E: 329.63, F: 349.23, G: 392 };
// [nota, duração em tempos]
const melodia = [
    ["E",1],["E",1],["E",2], ["E",1],["E",1],["E",2],
    ["E",1],["G",1],["C",1.5],["D",.5],["E",4],
    ["F",1],["F",1],["F",1.5],["F",.5], ["F",1],["E",1],["E",1],["E",.5],["E",.5],
    ["E",1],["D",1],["D",1],["E",1],["D",2],["G",2]
];
const tempo = 0.25; // segundos por tempo (menor = mais rápido)
const botao = document.querySelector("#musica");
let audio = null, repetir;

function tocarMelodia() {
    let t = audio.currentTime + 0.05;
    for (const [nota, dur] of melodia) {
        const som = audio.createOscillator();
        const volume = audio.createGain();
        som.type = "triangle";
        som.frequency.value = notas[nota] * 2;
        volume.gain.setValueAtTime(0.2, t);
        volume.gain.exponentialRampToValueAtTime(0.001, t + dur * tempo);
        som.connect(volume).connect(audio.destination);
        som.start(t);
        som.stop(t + dur * tempo);
        t += dur * tempo;
    }
    repetir = setTimeout(tocarMelodia, (t - audio.currentTime + 0.5) * 1000);
}

function ligarOuDesligar() {
    if (audio) {
        clearTimeout(repetir);
        audio.close();
        audio = null;
        botao.textContent = "🔔 Dingo Bell";
    } else {
        audio = new AudioContext();
        tocarMelodia();
        botao.textContent = "🔇 Parar música";
    }
}

botao.addEventListener("click", ligarOuDesligar);

// Presente: toca, a tampa voa e o cartão aparece
const presente = document.querySelector("#presente");
presente.addEventListener("click", () => {
    presente.disabled = true;
    presente.classList.add("abrindo");
    ligarOuDesligar();
    setTimeout(() => document.querySelector("#capa").classList.add("escondida"), 900);
});

// Botão surpresa: sorteia um recado (troque pelos seus)
const recados = [
    "Vale um abraço bem apertado 🤗",
    "Você ganhou o direito de repetir a sobremesa 🍰",
    "Em 2027 a sorte está do seu lado ✨",
    "Um gato te deseja um ótimo Natal 🐾"
];
let ultimo = -1;
document.querySelector("#surpresa").addEventListener("click", () => {
    let i;
    do { i = Math.floor(Math.random() * recados.length); } while (i === ultimo);
    ultimo = i;
    document.querySelector("#recado").textContent = recados[i];
});

// Botão chuva de gatos
document.querySelector("#chuva").addEventListener("click", () => {
    const gatos = document.querySelectorAll(".gatos img");
    for (let i = 0; i < 15; i++) {
        const gato = document.createElement("img");
        gato.src = gatos[i % gatos.length].src;
        gato.alt = "";
        gato.className = "gato-caindo";
        gato.style.left = Math.random() * 90 + "%";
        gato.style.animationDelay = Math.random() * 2 + "s";
        gato.addEventListener("animationend", () => gato.remove());
        document.body.appendChild(gato);
    }
});