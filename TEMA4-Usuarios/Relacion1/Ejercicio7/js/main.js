window.onload = () => {

    let nombre = document.getElementById("nombre");
    let correo = document.getElementById("correo");
    let comentario = document.getElementById("comentario");
    let enviar = document.getElementById("enviar");
    let resetear = document.getElementById("resetear");

    let ayuda = document.getElementById("ayuda");


    const mostrarAyuda = (mensaje) => {
        ayuda.textContent = mensaje;
    };

    const borrarAyuda = () => {
        ayuda.textContent = "";
    };


    nombre.onfocus = () => {
        mostrarAyuda("Introduce tu nombre completo.");
    };

    nombre.onblur = () => {
        borrarAyuda();
    };


    correo.onfocus = () => {
        mostrarAyuda("Introduce una dirección de correo válida.");
    };

    correo.onblur = () => {
        borrarAyuda();
    };


    comentario.onfocus = () => {
        mostrarAyuda("Escribe aquí tu comentario.");
    };

    comentario.onblur = () => {
        borrarAyuda();
    };


    enviar.onfocus = () => {
        mostrarAyuda("Pulsa para enviar el formulario.");
    };

    enviar.onblur = () => {
        borrarAyuda();
    };


    resetear.onfocus = () => {
        mostrarAyuda("Pulsa para borrar todos los campos.");
    };

    resetear.onblur = () => {
        borrarAyuda();
    };

};
