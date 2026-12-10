document.addEventListener("DOMContentLoaded", () => {
    const abecedario = "abcdefghijklmnopqrstuvwxyz".split("");

    const categorias = [
        {
            nombre: "Cities",
            palabras: [
                { palabra: "manchester", pista: "Northern English city famous for football" },
                { palabra: "milan", pista: "Italian capital of fashion and design" },
                { palabra: "madrid", pista: "Capital city of Spain" },
                { palabra: "amsterdam", pista: "Dutch city famous for its canals" },
                { palabra: "prague", pista: "Capital of the Czech Republic" }
            ]
        },
        {
            nombre: "Premier League Football Teams",
            palabras: [
                { palabra: "everton", pista: "Based in Liverpool, plays at Goodison Park" },
                { palabra: "liverpool", pista: "Anfield is their home stadium" },
                { palabra: "chelsea", pista: "London club playing at Stamford Bridge" },
                { palabra: "arsenal", pista: "The Gunners from North London" }
            ]
        }
    ];

    let palabraSecreta = "";
    let pistaActual = "";
    let letrasAdivinadas = [];
    let vidas = 10;
    let juegoTerminado = false;

    const contenedorAbecedario = document.getElementById("botonesAbecedario");
    const categoriaDisplay = document.getElementById("categoriaDisplay");
    const palabraOcultaDiv = document.getElementById("palabraOculta");
    const vidasDisplay = document.getElementById("vidasDisplay");
    const pistaDisplay = document.getElementById("pistaDisplay");
    const btnHint = document.getElementById("btnHint");
    const btnReset = document.getElementById("btnReset");

    function iniciarJuego() {
        vidas = 10;
        letrasAdivinadas = [];
        juegoTerminado = false;
        pistaDisplay.textContent = "";


        const catAleatoria = categorias[Math.floor(Math.random() * categorias.length)];
        const itemAleatorio = catAleatoria.palabras[Math.floor(Math.random() * catAleatoria.palabras.length)];

        palabraSecreta = itemAleatorio.palabra.toLowerCase();
        pistaActual = itemAleatorio.pista;

        categoriaDisplay.textContent = `The Chosen Category Is ${catAleatoria.nombre}`;
        vidasDisplay.textContent = `You have ${vidas} lives`;

        crearBotonesAbecedario();
        renderizarPalabra();
    }

    function crearBotonesAbecedario() {
        contenedorAbecedario.innerHTML = "";

        abecedario.forEach(letra => {
            const boton = document.createElement("button");
            boton.textContent = letra;
            boton.className = "letra-btn";

            boton.addEventListener("click", () => manejarIntento(letra, boton));
            contenedorAbecedario.appendChild(boton);
        });
    }

    function renderizarPalabra() {
        palabraOcultaDiv.innerHTML = "";

        for (let char of palabraSecreta) {
            const span = document.createElement("span");
            span.className = "hueco-letra";

            if (char === " ") {
                span.textContent = " ";
            } else if (letrasAdivinadas.includes(char)) {
                span.textContent = char;
            } else {
                span.textContent = "_";
            }

            palabraOcultaDiv.appendChild(span);
        }
    }

    function manejarIntento(letra, boton) {
        if (juegoTerminado) return;

        boton.disabled = true;

        if (palabraSecreta.includes(letra)) {
            letrasAdivinadas.push(letra);
            renderizarPalabra();
            comprobarVictoria();
        } else {
            vidas--;
            actualizarVidas();
        }
    }

    function actualizarVidas() {
        if (vidas <= 0) {
            vidasDisplay.textContent = `Game Over! The word was "${palabraSecreta}"`;
            juegoTerminado = true;
            desactivarTodosBotones();
        } else {
            vidasDisplay.textContent = `You have ${vidas} ${vidas === 1 ? "life" : "lives"}`;
        }
    }

    function comprobarVictoria() {
        const todasAdivinadas = palabraSecreta
            .split("")
            .every(char => char === " " || letrasAdivinadas.includes(char));

        if (todasAdivinadas) {
            vidasDisplay.textContent = "You Win!";
            juegoTerminado = true;
            desactivarTodosBotones();
        }
    }

    function desactivarTodosBotones() {
        const botones = contenedorAbecedario.querySelectorAll("button");
        botones.forEach(btn => btn.disabled = true);
    }

    btnHint.addEventListener("click", () => {
        pistaDisplay.textContent = `Clue: - ${pistaActual}`;
    });

    btnReset.addEventListener("click", iniciarJuego);

    // Arrancar partida inicial
    iniciarJuego();
});
