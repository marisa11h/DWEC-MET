document.addEventListener("DOMContentLoaded", () => {
    const hojaEstilo = document.getElementById("hojaEstilo");

    document.getElementById("btnNormal").addEventListener("click", (e) => {
        e.preventDefault();
        hojaEstilo.setAttribute("href", "./css/normal.css");
    });

    document.getElementById("btnMinimalista").addEventListener("click", (e) => {
        e.preventDefault();
        hojaEstilo.setAttribute("href", "./css/minimalista.css");
    });
});
