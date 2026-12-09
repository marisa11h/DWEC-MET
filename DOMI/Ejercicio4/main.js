import { arrArticulos } from "./modulos/articulos.mjs";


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


        titulo.textContent = articulo.title;

        imagen.src = articulo.image;
        imagen.alt = articulo.title;

        precio.textContent = "Precio: " + articulo.price + " €";

        descripcion.textContent = articulo.description;

        categoria.textContent = "Categoría: " + articulo.category;

        valoracion.textContent = "Valoración: " +
            articulo.rating.rate + " (" +
            articulo.rating.count + " opiniones)";

        caja.classList.add("articulo");

        titulo.classList.add("titulo");
        imagen.classList.add("imagen");
        precio.classList.add("precio");
        descripcion.classList.add("descripcion");
        categoria.classList.add("categoria");
        valoracion.classList.add("valoracion");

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
