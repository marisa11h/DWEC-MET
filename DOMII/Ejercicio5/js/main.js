const añadirFichero = () => {
    const contenedor = document.getElementById("contenedor");
    const boton = document.getElementById("adjuntar");

    boton.addEventListener("click", () => {
        const nuevoInput = document.createElement("input");

        nuevoInput.type = "file";
        nuevoInput.name = "ficheros";

        contenedor.appendChild(nuevoInput);

        const salto = document.createElement("br");
        contenedor.appendChild(salto);
    });
};

const main = () => {
    añadirFichero();
};

document.addEventListener("DOMContentLoaded", main);