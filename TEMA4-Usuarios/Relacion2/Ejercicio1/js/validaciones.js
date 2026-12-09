function validarMayuscula(cadena) {
    const expR = /[A-ZÑÁÉÍÓÚÜ]/;
    return expR.test(cadena);
}

function validarCaracteresEspeciales(cadena) {
    const expR = /[!@#$%^&]/;
    return expR.test(cadena);
}

function validarCorreo(cadena) {
    const expR = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return expR.test(cadena);
}

function validarTarjetaCredito(cadena) {
    const expR = /^(?:\d{4}[ -]?){3}\d{4}$/;
    return expR.test(cadena);
}

function validarLongitud(cadena) {
    const expR = /^.{8,}$/;
    return expR.test(cadena);
}

function validarNumero(cadena) {
    const expR = /\d/;
    return expR.test(cadena);
}

let inMayuscula = document.getElementById("inMayuscula");
let inEspecial = document.getElementById("inEspecial");
let inCorreo = document.getElementById("inCorreo");
let inTarjeta = document.getElementById("inTarjeta");
let inLongitud = document.getElementById("inLongitud");
let inNumero = document.getElementById("inNumero");

inMayuscula.addEventListener("input", function () {
    let valido = validarMayuscula(inMayuscula.value);
    let res = document.getElementById("resMayuscula");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});

inEspecial.addEventListener("input", function () {
    let valido = validarCaracteresEspeciales(inEspecial.value);
    let res = document.getElementById("resEspecial");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});

inCorreo.addEventListener("input", function () {
    let valido = validarCorreo(inCorreo.value);
    let res = document.getElementById("resCorreo");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});

inTarjeta.addEventListener("input", function () {
    let valido = validarTarjetaCredito(inTarjeta.value);
    let res = document.getElementById("resTarjeta");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});

inLongitud.addEventListener("input", function () {
    let valido = validarLongitud(inLongitud.value);
    let res = document.getElementById("resLongitud");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});

inNumero.addEventListener("input", function () {
    let valido = validarNumero(inNumero.value);
    let res = document.getElementById("resNumero");
    res.textContent = valido;
    if (valido) {
        res.className = "resultado ok";
    } else {
        res.className = "resultado";
    }
});
