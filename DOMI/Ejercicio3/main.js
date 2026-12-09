import { arrArticulos } from "./modulos/articulos.mjs";

// Funcion para mostrar los artículos
const mostrarArticulos = () => {

    console.log("Mostrando artículos");


    const contenedor = document.getElementById("articulos");


    arrArticulos.forEach((articulo) => {

        const caja = document.createElement("div");
        const titulo = document.createElement("h2");
        const imagen = document.createElement("img");
        const precio = document.createElement("p");
        const descripcion = document.createElement("p");
        const categoria = document.createElement("p");
        const valoracion = document.createElement("p");

        // Introducimos los datos
        titulo.textContent = articulo.title;

        imagen.src = articulo.image;
        imagen.alt = articulo.title;
        imagen.style.width = "150px";
        imagen.style.height = "150px";
        imagen.style.objectFit = "contain";

        precio.textContent = "Precio: " + articulo.price + " €";

        descripcion.textContent = articulo.description;

        categoria.textContent = "Categoría: " + articulo.category;

        valoracion.textContent = "Valoración: " +
            articulo.rating.rate + " (" +
            articulo.rating.count + " opiniones)";

        // Damos formato
        caja.style.border = "1px solid black";
        caja.style.padding = "15px";
        caja.style.margin = "15px";
        caja.style.width = "400px";

        titulo.style.color = "blue";
        precio.style.fontWeight = "bold";

        caja.appendChild(titulo);
        caja.appendChild(imagen);
        caja.appendChild(precio);
        caja.appendChild(descripcion);
        caja.appendChild(categoria);
        caja.appendChild(valoracion);

        contenedor.appendChild(caja);

    });
};


const main = () => {
    mostrarArticulos();
};

document.addEventListener("DOMContentLoaded", main);


