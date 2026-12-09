const incrementarContador = () => {
    const contador = document.getElementById("contador");
    const boton = document.getElementById("boton");

    let numero = 0;

    boton.addEventListener("click", () => {
        numero++;
        contador.textContent = numero;
    });
};

const main = () => {
    incrementarContador();
};

document.addEventListener("DOMContentLoaded", main);