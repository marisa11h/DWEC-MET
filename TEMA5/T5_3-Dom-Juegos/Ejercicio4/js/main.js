document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("groceryForm");
    const alerta = document.getElementById("alerta");
    const input = document.getElementById("groceryInput");
    const btnSubmit = document.getElementById("btnSubmit");
    const contenedorLista = document.getElementById("contenedorLista");
    const lista = document.getElementById("groceryList");
    const btnClear = document.getElementById("btnClear");


    let editando = false;
    let elementoEditado = null;
    let editID = "";


    cargarItemsIniciales();


    form.addEventListener("submit", manejarFormulario);
    btnClear.addEventListener("click", vaciarLista);

    function manejarFormulario(e) {
        e.preventDefault();
        const valor = input.value.trim();
        const id = new Date().getTime().toString();

        if (valor && !editando) {
            crearElementoDOM(id, valor);
            mostrarAlerta("Item added to the list", "success");
            contenedorLista.classList.remove("oculto");
            agregarALocalStorage(id, valor);
            restaurarPorDefecto();
        } else if (valor && editando) {
            elementoEditado.textContent = valor;
            mostrarAlerta("Value changed", "success");
            editarEnLocalStorage(editID, valor);
            restaurarPorDefecto();
        } else {
            mostrarAlerta("Please enter value", "danger");
        }
    }

    function crearElementoDOM(id, valor) {
        const article = document.createElement("article");
        article.className = "grocery-item";
        article.dataset.id = id;

        article.innerHTML = `
            <p class="titulo-item">${valor}</p>
            <div class="btn-contenedor">
                <button type="button" class="btn-edit" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button type="button" class="btn-delete" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        const btnDelete = article.querySelector(".btn-delete");
        const btnEdit = article.querySelector(".btn-edit");

        btnDelete.addEventListener("click", () => borrarItem(article));
        btnEdit.addEventListener("click", () => prepararEdicion(article));

        lista.appendChild(article);
    }

    function borrarItem(article) {
        const id = article.dataset.id;
        lista.removeChild(article);

        if (lista.children.length === 0) {
            contenedorLista.classList.add("oculto");
        }

        mostrarAlerta("Item removed", "danger");
        restaurarPorDefecto();
        eliminarDeLocalStorage(id);
    }

    function prepararEdicion(article) {
        elementoEditado = article.querySelector(".titulo-item");
        input.value = elementoEditado.textContent;
        editando = true;
        editID = article.dataset.id;
        btnSubmit.textContent = "Edit";
        input.focus();
    }

    function vaciarLista() {
        const items = document.querySelectorAll(".grocery-item");
        items.forEach(item => lista.removeChild(item));

        contenedorLista.classList.add("oculto");
        mostrarAlerta("Empty list", "danger");
        restaurarPorDefecto();
        localStorage.removeItem("groceryList");
    }

    function mostrarAlerta(texto, tipo) {
        alerta.textContent = texto;
        alerta.className = `alerta alerta-${tipo}`;

        setTimeout(() => {
            alerta.textContent = "";
            alerta.className = "alerta";
        }, 1500);
    }

    function restaurarPorDefecto() {
        input.value = "";
        editando = false;
        editID = "";
        btnSubmit.textContent = "Submit";
    }


    function obtenerLocalStorage() {
        return localStorage.getItem("groceryList")
            ? JSON.parse(localStorage.getItem("groceryList"))
            : [];
    }

    function agregarALocalStorage(id, valor) {
        const items = obtenerLocalStorage();
        items.push({ id, valor });
        localStorage.setItem("groceryList", JSON.stringify(items));
    }

    function eliminarDeLocalStorage(id) {
        let items = obtenerLocalStorage();
        items = items.filter(item => item.id !== id);
        localStorage.setItem("groceryList", JSON.stringify(items));
    }

    function editarEnLocalStorage(id, nuevoValor) {
        let items = obtenerLocalStorage();
        items = items.map(item => {
            if (item.id === id) {
                item.valor = nuevoValor;
            }
            return item;
        });
        localStorage.setItem("groceryList", JSON.stringify(items));
    }

    function cargarItemsIniciales() {
        const items = obtenerLocalStorage();
        if (items.length > 0) {
            items.forEach(item => crearElementoDOM(item.id, item.valor));
            contenedorLista.classList.remove("oculto");
        }
    }
});
