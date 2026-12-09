window.onload = function() {


    let titulo = document.getElementById("titulo");

    let imagenOriginal = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="80">' +
        '<rect width="400" height="80" fill="#222222"/>' +
        '<text x="200" y="52" font-size="32" fill="white" text-anchor="middle">ADIVINA EL COLOR</text>' +
        '</svg>'
    );

    let imagenNueva = "data:image/svg+xml," + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="80">' +
        '<rect width="400" height="80" fill="#FF6600"/>' +
        '<text x="200" y="52" font-size="32" fill="white" text-anchor="middle">¡LOS COLORES!</text>' +
        '</svg>'
    );

    titulo.src = imagenOriginal;

    titulo.onmouseover = function() {
        titulo.src = imagenNueva;
    };

    titulo.onmouseout = function() {
        titulo.src = imagenOriginal;
    };



    let colores = [
        { nombre: "Negro", codigo: "#000000" },
        { nombre: "Blanco", codigo: "#FFFFFF" },
        { nombre: "Rojo", codigo: "#FF0000" },
        { nombre: "Verde", codigo: "#008000" },
        { nombre: "Azul", codigo: "#0000FF" },
        { nombre: "Amarillo", codigo: "#FFFF00" },
        { nombre: "Naranja", codigo: "#FFA500" },
        { nombre: "Morado", codigo: "#800080" },
        { nombre: "Rosa", codigo: "#FFC0CB" },
        { nombre: "Cian", codigo: "#00FFFF" },
        { nombre: "Gris", codigo: "#808080" },
        { nombre: "Marrón", codigo: "#A52A2A" }
    ];



    let tabla = document.getElementById("colores");

    for (let i = 0; i < colores.length; i++) {

        let fila = document.createElement("tr");
        let celda = document.createElement("td");

        celda.textContent = colores[i].codigo;

        celda.onmouseover = function() {
            celda.style.backgroundColor = colores[i].codigo;
        };

        celda.onmouseout = function() {
            celda.style.backgroundColor = "white";
            celda.textContent = colores[i].nombre;
        };

        fila.appendChild(celda);
        tabla.appendChild(fila);
    }

};
