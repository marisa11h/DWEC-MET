let contador = 3;

const añadirElemento = () => {
    const lista = document.getElementById("lista");
    const boton = document.getElementById("boton");

    boton.addEventListener("click", () => {
        contador++;

        const nuevoElemento = document.createElement("li");
        nuevoElemento.textContent = `Elemento ${contador}`;

        lista.appendChild(nuevoElemento);
    });
};

const main = () => {
    añadirElemento();
};

document.addEventListener("DOMContentLoaded", main);