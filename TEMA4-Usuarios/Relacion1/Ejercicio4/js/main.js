window.onload = function() {

    let tabla = document.createElement("table");

    for (let i = 0; i < 100; i++) {
        let fila = document.createElement("tr");

        for (let j = 0; j < 100; j++) {
            let celda = document.createElement("td");

            celda.onmousemove = function(evento) {

                if (evento.ctrlKey) {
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

};
