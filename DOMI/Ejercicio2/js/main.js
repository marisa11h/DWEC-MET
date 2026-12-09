
const mostrarPersonas = () => {

  
    const personas = [
        { codigo: 1, dni: "4455544X", Nombre: "Juan López López", edad: 18 },
        { codigo: 2, dni: "7778888X", Nombre: "Luis Mateo López", edad: 25 },
        { codigo: 3, dni: "6654545M", Nombre: "Pedro Guitierrez López", edad: 41 },
        { codigo: 4, dni: "9998897X", Nombre: "María Guitierrez López", edad: 32 }
    ];

  
    const tabla = document.getElementById("tabla");


    personas.forEach((persona) => {


        const fila = document.createElement("tr");


        const celdaCodigo = document.createElement("td");
        const celdaDni = document.createElement("td");
        const celdaNombre = document.createElement("td");
        const celdaEdad = document.createElement("td");


        celdaCodigo.textContent = persona.codigo;
        celdaDni.textContent = persona.dni;
        celdaNombre.textContent = persona.Nombre;
        celdaEdad.textContent = persona.edad;


        fila.appendChild(celdaCodigo);
        fila.appendChild(celdaDni);
        fila.appendChild(celdaNombre);
        fila.appendChild(celdaEdad);

        tabla.appendChild(fila);
    });
};

const main = () => {
    mostrarPersonas();
};

document.addEventListener("DOMContentLoaded", main);
