function validaExpresionRegular(scadena, sexpresion) {
    const expR = new RegExp(sexpresion);
    return expR.test(scadena);
}



const usuario = document.getElementById("usuario");

usuario.addEventListener("input", () => {

    const texto = usuario.value;


    let minuscula = validaExpresionRegular(texto, "[a-z]");
    let mayuscula = validaExpresionRegular(texto, "[A-Z]");
    let longitud = validaExpresionRegular(texto, "^.{6,}$");

    if (minuscula) {
        document.getElementById("minuscula").className = "ok";
    } else {
        document.getElementById("minuscula").className = "";
    }

    if (mayuscula) {
        document.getElementById("mayuscula").className = "ok";
    } else {
        document.getElementById("mayuscula").className = "";
    }

    if (longitud) {
        document.getElementById("longitud").className = "ok";
    } else {
        document.getElementById("longitud").className = "";
    }

    if (minuscula && mayuscula && longitud) {
        document.getElementById("submit").disabled = false;
    } else {
        document.getElementById("submit").disabled = true;
    }
});