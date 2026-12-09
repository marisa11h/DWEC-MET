const analizarEnlaces = () => {
    //Pondre de que es cada ejercicio para que se puedan diferenciar
    
    // 1. Número de enlaces de la página
    const todosLosEnlaces = document.getElementsByTagName("a");
    const numEnlaces = todosLosEnlaces.length;

    // 2. Dirección a la que enlaza el penúltimo enlace
    const penultimoEnlace = todosLosEnlaces[numEnlaces - 2].href;

    // 3. Número de enlaces que enlazan a google
    let enlacesGoogle = 0;
    for (let i = 0; i < numEnlaces; i++) {
        if (todosLosEnlaces[i].href.toLowerCase().includes("google")) {
            enlacesGoogle++;
        }
    }

    // 4. Número de enlaces del tercer párrafo
    const parrafos = document.getElementsByTagName("p");
    const enlacesTercerParrafo = parrafos[2].getElementsByTagName("a").length;

    // Seleccionamos el <p id="parrafo"> del HTML para meter los resultados
    const contenedor = document.getElementById("parrafo");

    // Creamos un array con los textos a mostrar
    const resultados = [
        `Número de enlaces de la página: ${numEnlaces}`,
        `Dirección a la que enlaza el penúltimo enlace: ${penultimoEnlace}`,
        `Número de enlaces que enlazan a Google: ${enlacesGoogle}`,
        `Número de enlaces del tercer párrafo: ${enlacesTercerParrafo}`
    ];

    // Recorremos los resultados y creamos un nodo por cada línea dentro de #parrafo
    resultados.forEach((texto) => {
        const linea = document.createElement("p");
        linea.textContent = texto;
        linea.style.fontWeight = "bold"; // Ejemplo usando .style como en tu plantilla
        contenedor.appendChild(linea);
    });
};

const main = () => {
    analizarEnlaces();
};

document.addEventListener("DOMContentLoaded", main);
