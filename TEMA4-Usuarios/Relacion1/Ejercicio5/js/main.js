window.onload = function() {

    let tabla = document.createElement("table");

    for (let i = 0; i < 100; i++) {

        let fila = document.createElement("tr");

        for (let j = 0; j < 100; j++) {

            let celda = document.createElement("td");

            celda.onmousemove = function(evento) {

                if (evento.buttons === 2) {
                    celda.style.backgroundColor = "white";
                }
                else if (evento.ctrlKey) {
                    celda.style.backgroundColor = "red";
                }
                else if (evento.shiftKey) {
                    celda.style.backgroundColor = "blue";
                }

            };

            fila.appendChild(celda);
        }

        tabla.appendChild(fila);
    }

    document.getElementById("canvas").appendChild(tabla);

    // Evitar que aparezca el menú del botón derecho
    tabla.oncontextmenu = function(evento) {
        evento.preventDefault();
    };

    // Borrar todo el canvas
    document.getElementById("borrarTodo").onclick = function() {

        let celdas = tabla.getElementsByTagName("td");

        for (let i = 0; i < celdas.length; i++) {
            celdas[i].style.backgroundColor = "white";
        }

    };

};
