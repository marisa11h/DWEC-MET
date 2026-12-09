const mostrarTexto = () => {


    const resto = document.getElementById("resto");
    const enlace = document.getElementById("enlace");


    enlace.addEventListener("click", (evento) => {

     
        evento.preventDefault();


        resto.style.display = "inline";


        enlace.style.display = "none";

    });

};


const main = () => {
    mostrarTexto();
};

document.addEventListener("DOMContentLoaded", main);
