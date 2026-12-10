document.addEventListener("DOMContentLoaded", () => {
    let numCuadros = 6;
    let colores = [];
    let colorGanador;

    const cuadros = document.querySelectorAll(".cuadro");
    const colorDisplay = document.getElementById("colorDisplay");
    const mensajeDisplay = document.getElementById("mensaje");
    const cabecera = document.getElementById("cabecera");
    const btnReset = document.getElementById("reset");
    const botonesModo = document.querySelectorAll(".modo");

    iniciar();

    function iniciar() {
        configurarBotonesModo();
        configurarCuadros();
        reiniciarJuego();
    }

    function configurarBotonesModo() {
        botonesModo.forEach(boton => {
            boton.addEventListener("click", function () {
                botonesModo.forEach(b => b.classList.remove("seleccionado"));
                this.classList.add("seleccionado");
                numCuadros = (this.textContent === "EASY") ? 3 : 6;
                reiniciarJuego();
            });
        });
    }

    function configurarCuadros() {
        cuadros.forEach(cuadro => {
            cuadro.addEventListener("click", function () {
                const colorElegido = this.style.backgroundColor;

                if (colorElegido === colorGanador) {
                    mensajeDisplay.textContent = "¡Correcto!";
                    btnReset.textContent = "PLAY AGAIN?";
                    cambiarTodosColores(colorGanador);
                    cabecera.style.backgroundColor = colorGanador;
                } else {
                    // Desvanece el cuadro incorrecto fundiéndolo con el fondo
                    this.style.backgroundColor = "#232323";
                    mensajeDisplay.textContent = "Inténtalo de nuevo";
                }
            });
        });
    }

    function reiniciarJuego() {
        colores = generarColoresAleatorios(numCuadros);
        colorGanador = elegirColorGanador();
        colorDisplay.textContent = colorGanador.toUpperCase();
        btnReset.textContent = "NEW COLORS";
        mensajeDisplay.textContent = "";
        cabecera.style.backgroundColor = "#2c8e99";

        cuadros.forEach((cuadro, i) => {
            if (colores[i]) {
                cuadro.style.display = "block";
                cuadro.style.backgroundColor = colores[i];
            } else {
                cuadro.style.display = "none";
            }
        });
    }

    btnReset.addEventListener("click", reiniciarJuego);

    function cambiarTodosColores(color) {
        cuadros.forEach(cuadro => {
            cuadro.style.backgroundColor = color;
        });
    }

    function elegirColorGanador() {
        const indiceAleatorio = Math.floor(Math.random() * colores.length);
        return colores[indiceAleatorio];
    }

    function generarColoresAleatorios(cantidad) {
        const arr = [];
        for (let i = 0; i < cantidad; i++) {
            arr.push(colorAleatorio());
        }
        return arr;
    }

    function colorAleatorio() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`; // Los espacios tras las comas son clave para comparar con .style.backgroundColor
    }
});
