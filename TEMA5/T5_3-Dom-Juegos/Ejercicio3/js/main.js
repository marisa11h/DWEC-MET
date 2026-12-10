document.addEventListener("DOMContentLoaded", () => {
    const simbolosBase = ["🚀", "⚡", "🎯", "💎", "🔥"];
    let cartas = [];
    let cartasVolteadas = [];
    let parejasEncontradas = 0;
    let bloqueoTablero = false;


    let juegoIniciado = false;
    let segundos = 0;
    let decimas = 0;
    let intervalo = null;

    const tablero = document.getElementById("tablero");
    const mensajeDisplay = document.getElementById("mensaje");
    const spanSegundos = document.getElementById("segundos");
    const spanDecimas = document.getElementById("decimas");
    const btnReset = document.getElementById("btnReset");

    function iniciarJuego() {
        clearInterval(intervalo);
        juegoIniciado = false;
        segundos = 0;
        decimas = 0;
        parejasEncontradas = 0;
        cartasVolteadas = [];
        bloqueoTablero = false;

        spanSegundos.textContent = "00";
        spanDecimas.textContent = "00";
        mensajeDisplay.textContent = "CLICK ANY CARD TO BEGIN";
        btnReset.classList.add("oculto");

        // Duplicar y barajar (algoritmo Fisher-Yates)
        cartas = [...simbolosBase, ...simbolosBase];
        for (let i = cartas.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [cartas[i], cartas[j]] = [cartas[j], cartas[i]];
        }

        renderizarTablero();
    }

    function renderizarTablero() {
        tablero.innerHTML = "";

        cartas.forEach((simbolo) => {
            const cartaDiv = document.createElement("div");
            cartaDiv.className = "carta";
            cartaDiv.dataset.valor = simbolo;

            cartaDiv.addEventListener("click", () => voltearCarta(cartaDiv));
            tablero.appendChild(cartaDiv);
        });
    }

    function arrancarCronometro() {
        juegoIniciado = true;
        mensajeDisplay.textContent = "FIND ALL PAIRS!";

        intervalo = setInterval(() => {
            decimas++;
            if (decimas > 99) {
                segundos++;
                decimas = 0;
                spanSegundos.textContent = segundos <= 9 ? "0" + segundos : segundos;
            }
            spanDecimas.textContent = decimas <= 9 ? "0" + decimas : decimas;
        }, 10);
    }

    function voltearCarta(carta) {
        if (bloqueoTablero) return;
        if (carta.classList.contains("volteada") || carta.classList.contains("emparejada")) return;

        if (!juegoIniciado) {
            arrancarCronometro();
        }

        carta.classList.add("volteada");
        carta.textContent = carta.dataset.valor;
        cartasVolteadas.push(carta);

        if (cartasVolteadas.length === 2) {
            comprobarPareja();
        }
    }

    function comprobarPareja() {
        bloqueoTablero = true;
        const [carta1, carta2] = cartasVolteadas;

        if (carta1.dataset.valor === carta2.dataset.valor) {
            carta1.classList.add("emparejada");
            carta2.classList.add("emparejada");
            cartasVolteadas = [];
            bloqueoTablero = false;
            parejasEncontradas++;

            if (parejasEncontradas === simbolosBase.length) {
                finalizarJuego();
            }
        } else {
            setTimeout(() => {
                carta1.classList.remove("volteada");
                carta2.classList.remove("volteada");
                carta1.textContent = "";
                carta2.textContent = "";
                cartasVolteadas = [];
                bloqueoTablero = false;
            }, 700);
        }
    }

    function finalizarJuego() {
        clearInterval(intervalo);
        mensajeDisplay.textContent = `YOU WIN! TIME: ${spanSegundos.textContent}:${spanDecimas.textContent}`;
        btnReset.classList.remove("oculto");
    }

    btnReset.addEventListener("click", iniciarJuego);


    iniciarJuego();
});
