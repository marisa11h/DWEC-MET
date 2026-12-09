window.onload = () => {

    let imagen = document.getElementById("imagen");

    let arrastrando = false;
    let desplazamientoX = 0;
    let desplazamientoY = 0;


    imagen.onmousedown = (evento) => {

        arrastrando = true;

        desplazamientoX = evento.offsetX;
        desplazamientoY = evento.offsetY;

    };


    document.onmousemove = (evento) => {

        if (arrastrando) {

            imagen.style.left = (evento.clientX - desplazamientoX) + "px";
            imagen.style.top = (evento.clientY - desplazamientoY) + "px";

        }

    };


    document.onmouseup = () => {

        arrastrando = false;

    };


    imagen.ondragstart = (evento) => {
        evento.preventDefault();
    };

};
