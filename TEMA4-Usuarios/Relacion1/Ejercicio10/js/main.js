window.onload = () => {

    let imagenSeleccionada = null;

    let desplazamientoX = 0;
    let desplazamientoY = 0;


    let imagenes = document.getElementsByTagName("img");

    for (let i = 0; i < imagenes.length; i++) {

        imagenes[i].onmousedown = (evento) => {

            imagenSeleccionada = imagenes[i];

            desplazamientoX = evento.offsetX;
            desplazamientoY = evento.offsetY;

        };

    }

    document.onmousemove = (evento) => {

        if (imagenSeleccionada !== null) {

            imagenSeleccionada.style.left =
                (evento.clientX - desplazamientoX) + "px";

            imagenSeleccionada.style.top =
                (evento.clientY - desplazamientoY) + "px";

        }

    };


    document.onmouseup = () => {

        imagenSeleccionada = null;

    };

    for (let i = 0; i < imagenes.length; i++) {

        imagenes[i].ondragstart = (evento) => {
            evento.preventDefault();
        };

    }

};
