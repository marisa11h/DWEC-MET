
document.getElementById('formulario').addEventListener('submit', validaFormulario(document.getElementById('campo1').value));

function validaFormulario(event) {
    let esMayuscula = true
    for (let index = 0; index < event.length; index++) {
        const caracter = event[index];
        if (caracter !== caracter.toUpperCase() ) {
         esMayuscula = false;
         break;
    }

    if (!esMayuscula) {
        event.preventDefault();
        alert("No se puede enviar porque este campo tiene que estar escrito por completo en mayúsculas");
    }
    }

    
}





