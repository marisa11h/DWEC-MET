
const mostrarImagenes = () => {
    const imagen = document.getElementById("imagen");
    const botonSiguiente = document.getElementById("siguiente");
    const botonAnterior = document.getElementById("anterior");

    const imagenes = [
        "./img/imagen1.jpg",
        "./img/imagen2.jpg",
        "./img/imagen3.jpg"
    ];

    let posicion = 0;

    botonSiguiente.addEventListener("click", () => {
        posicion++;

        if (posicion >= imagenes.length) {
            posicion = 0;
        }

        imagen.src = imagenes[posicion];
    });

    botonAnterior.addEventListener("click", () => {
        posicion--;

        if (posicion < 0) {
            posicion = imagenes.length - 1;
        }

        imagen.src = imagenes[posicion];
    });
};

const main = () => {
    mostrarImagenes();
};

document.addEventListener("DOMContentLoaded", main);
