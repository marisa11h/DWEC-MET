document.onmousemove = function(evento) {
    let x = evento.clientX;
    let y = evento.clientY;

    document.getElementById("posicion").innerHTML =
        "Posición X: " + x + " - Posición Y: " + y;
};
