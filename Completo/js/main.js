import { getAPICallback } from "../utils/apiAjax.js";

let productos = [];

function carritoAdd(producto) {
    console.log("Añadido:", producto.title);
}

function mostrarProductos(datos) {
    const contenedor = document.getElementById("productos");

    productos = datos;

    datos.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("producto");

        const imagen = document.createElement("img");
        imagen.src = producto.image;
        imagen.alt = producto.title;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.title;

        const categoria = document.createElement("p");
        categoria.textContent = producto.category;

        const precio = document.createElement("p");
        precio.textContent = producto.price + "$";
        precio.classList.add("precio");

        const botoncomprar = document.createElement("button");
        botoncomprar.textContent = "Añadir al carrito";
        botoncomprar.classList.add("boton-compra");
        botoncomprar.addEventListener("click", () => {
            carritoAdd(producto);
        });

        tarjeta.appendChild(imagen);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(categoria);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(botoncomprar);
        contenedor.appendChild(tarjeta);
    }); 
}

const conseguirProducto = () => {
    getAPICallback("https://fakestoreapi.com/products", mostrarProductos);
};

const main = () => {
    conseguirProducto();
};

document.addEventListener("DOMContentLoaded", main);