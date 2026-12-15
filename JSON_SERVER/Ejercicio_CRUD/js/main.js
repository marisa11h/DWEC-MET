import getApillamar from "../api/api.js";

const mostrarRecetas = recetas => {
    const contenedorprincipal = document.getElementById("listadorecetas");
    contenedorprincipal.innerHTML = "";

    recetas.forEach(item => {
        const contenedor = document.createElement("div");
        const id = document.createElement("p");
        id.textContent = item.id;
        const nombre = document.createElement("p");
        nombre.textContent = item.nombre;
        const descripcion = document.createElement("P");
        descripcion.textContent = item.descripcion;
        const seleccionar = document.createElement("button");
        seleccionar.textContent = "selecionar receta";
        seleccionar.addEventListener("click", () => cargarReceta(item));
        contenedor.appendChild(id);
        contenedor.appendChild(nombre);
        contenedor.appendChild(descripcion);
        contenedor.appendChild(seleccionar);  
        contenedorprincipal.appendChild(contenedor);
    });
}

const cargarReceta = recetas => {
    
        const inputid = document.getElementById("id");
        inputid.value = recetas.id;

        const inputnombre = document.getElementById("nombre");
        inputnombre.value = recetas.nombre;

        const inputdescripcion = document.getElementById("descripcion");
        inputdescripcion.value = recetas.descripcion;
                
}


const obtenerReceta = () => {
    getApillamar("http://localhost:3000/recetas",{method: "GET"}, mostrarRecetas, mostrarError);
}

const CRUD = () => {
    const Get = document.getElementById("obtener");
    const Post = document.getElementById("crear");
    const Put = document.getElementById("actualizarentero");
    const Patch = document.getElementById("actualizarparte");
    const Delete = document.getElementById("eliminar");

    Get.addEventListener("click", () => {
        getApillamar("http://localhost:3000/recetas", {method: "GET"},mostrarRecetas, mostrarError);
    });

    Post.addEventListener("click", () => {
        const inputid = document.getElementById("id");
        const id = inputid.value;

        const inputnombre = document.getElementById("nombre");
        const nombre = inputnombre.value;

        const inputdescripcion = document.getElementById("descripcion");
        const descripcion = inputdescripcion.value;

        const nuevaReceta = {
        nombre: nombre,
        descripcion: descripcion
        };

        getApillamar("http://localhost:3000/recetas", {method: "POST", headers: {"content-type": "application/json"}, body: JSON.stringify(nuevaReceta)}, obtenerReceta, mostrarError);
    });

    Put.addEventListener("click", () => {
        const inputid = document.getElementById("id");
        const id = inputid.value;

        const inputnombre = document.getElementById("nombre");
        const nombre = inputnombre.value;

        const inputdescripcion = document.getElementById("descripcion");
        const descripcion = inputdescripcion.value;

        const nuevaReceta = {
        nombre: nombre,
        descripcion: descripcion
        };

        getApillamar(`http://localhost:3000/recetas/${id}`, {method: "PUT", headers: {"content-type": "application/json"}, body: JSON.stringify(nuevaReceta)}, obtenerReceta, mostrarError);
    });

    Patch.addEventListener("click", () => {
        const inputid = document.getElementById("id");
        const id = inputid.value;

        const inputnombre = document.getElementById("nombre");
        const nombre = inputnombre.value;

        const inputdescripcion = document.getElementById("descripcion");
        const descripcion = inputdescripcion.value;

        const nuevaReceta = {
        nombre: nombre,
        };

        getApillamar(`http://localhost:3000/recetas/${id}`, {method: "PATCH", headers: {"content-type": "application/json"}, body: JSON.stringify(nuevaReceta)}, obtenerReceta, mostrarError);
    });

    Delete.addEventListener("click", () => {
        const inputid = document.getElementById("id");
        const id = inputid.value;

        getApillamar(`http://localhost:3000/recetas/${id}`, {method: "DELETE"}, obtenerReceta, mostrarError);
    });
}

const mostrarError = error => {
    alert(error.message);
    console.error(error);
}

const main = () => {
    
    CRUD();
}

document.addEventListener("DOMContentLoaded", main);