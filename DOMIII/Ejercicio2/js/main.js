const crearTablero = () => {
    const tablero = document.getElementById("tablero");
    const mensaje = document.getElementById("mensaje");

    let numeros = [];


    for (let i = 1; i <= 15; i++) {
        numeros.push(i);
    }

    numeros.push(0);


    const mezclar = () => {
        for (let i = numeros.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            const aux = numeros[i];
            numeros[i] = numeros[j];
            numeros[j] = aux;
        }
    };


    const esSolucionable = () => {
        let inversiones = 0;

        for (let i = 0; i < numeros.length; i++) {
            for (let j = i + 1; j < numeros.length; j++) {
                if (numeros[i] !== 0 && numeros[j] !== 0 &&
                    numeros[i] > numeros[j]) {
                    inversiones++;
                }
            }
        }

        const posicionVacia = numeros.indexOf(0);
        const filaDesdeAbajo = 4 - Math.floor(posicionVacia / 4);

        return (inversiones + filaDesdeAbajo) % 2 === 1;
    };

    do {
        mezclar();
    } while (!esSolucionable() ||
        numeros.every((numero, indice) => numero === indice + 1));

    // Dibujamos el tablero
    const dibujarTablero = () => {
        tablero.innerHTML = "";

        numeros.forEach((numero, indice) => {
            const casilla = document.createElement("button");

            casilla.classList.add("casilla");

            if (numero === 0) {
                casilla.classList.add("vacia");
                casilla.disabled = true;
            } else {
                casilla.textContent = numero;

                casilla.addEventListener("click", () => {
                    moverFicha(indice);
                });
            }

            tablero.appendChild(casilla);
        });
    };


    const moverFicha = (indice) => {
        const posicionVacia = numeros.indexOf(0);

        const filaFicha = Math.floor(indice / 4);
        const columnaFicha = indice % 4;

        const filaVacia = Math.floor(posicionVacia / 4);
        const columnaVacia = posicionVacia % 4;

        const distancia =
            Math.abs(filaFicha - filaVacia) +
            Math.abs(columnaFicha - columnaVacia);

        if (distancia === 1) {
            numeros[posicionVacia] = numeros[indice];
            numeros[indice] = 0;

            dibujarTablero();

            comprobarVictoria();
        }
    };


    const comprobarVictoria = () => {
        let ganado = true;

        for (let i = 0; i < 15; i++) {
            if (numeros[i] !== i + 1) {
                ganado = false;
            }
        }

        if (ganado && numeros[15] === 0) {
            mensaje.textContent = "¡Enhorabuena! ¡Has resuelto el puzzle!";
        }
    };

    dibujarTablero();
};

const main = () => {
    crearTablero();
};

document.addEventListener("DOMContentLoaded", main);