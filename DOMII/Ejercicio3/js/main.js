const mostrarTexto = () => {
    const resto = document.getElementById("resto");
    const enlace = document.getElementById("enlace");

    enlace.addEventListener("click", (evento) => {
        evento.preventDefault();

        if (resto.style.display === "none") {
            resto.style.display = "inline";
            enlace.textContent = "Ocultar Artículo";
        } else {
            resto.style.display = "none";
            enlace.textContent = "Ver Artículo Completo";
        }
    });
};

const main = () => {
    mostrarTexto();
};

document.addEventListener("DOMContentLoaded", main);
