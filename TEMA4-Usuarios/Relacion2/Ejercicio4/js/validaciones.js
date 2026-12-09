function validaExpresionRegular(scadena, sexpresion) {
    const expR = new RegExp(sexpresion);
    return expR.test(scadena);
}


let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let phone = document.getElementById("phone");
let email = document.getElementById("email");
let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");
let termsCheck = document.getElementById("termsCheck");
let btnSubmit = document.getElementById("submit");


let firstNameOk = false;
let lastNameOk = false;
let phoneOk = false;
let emailOk = false;
let passwordOk = false;
let confirmOk = false;

function comprobarBoton() {
    if (firstNameOk && lastNameOk && phoneOk && emailOk && passwordOk && confirmOk && termsCheck.checked) {
        btnSubmit.disabled = false;
    } else {
        btnSubmit.disabled = true;
    }
}

firstName.addEventListener("input", function () {
    firstNameOk = validaExpresionRegular(firstName.value, "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s]{2,}$");
    if (firstNameOk) {
        firstName.className = "ok";
        document.getElementById("errFirstName").className = "mensaje-error";
    } else {
        firstName.className = "error";
        document.getElementById("errFirstName").className = "mensaje-error visible";
    }
    comprobarBoton();
});


lastName.addEventListener("input", function () {
    lastNameOk = validaExpresionRegular(lastName.value, "^[a-zA-ZñÑáéíóúÁÉÍÓÚ\\s]{2,}$");
    if (lastNameOk) {
        lastName.className = "ok";
        document.getElementById("errLastName").className = "mensaje-error";
    } else {
        lastName.className = "error";
        document.getElementById("errLastName").className = "mensaje-error visible";
    }
    comprobarBoton();
});

phone.addEventListener("input", function () {
    phoneOk = validaExpresionRegular(phone.value, "^([0-9]{9}|[0-9]{3}-[0-9]{3}-[0-9]{4})$");
    if (phoneOk) {
        phone.className = "ok";
        document.getElementById("errPhone").className = "mensaje-error";
    } else {
        phone.className = "error";
        document.getElementById("errPhone").className = "mensaje-error visible";
    }
    comprobarBoton();
});


email.addEventListener("input", function () {
    emailOk = validaExpresionRegular(email.value, "^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$");
    if (emailOk) {
        email.className = "ok";
        document.getElementById("errEmail").className = "mensaje-error";
    } else {
        email.className = "error";
        document.getElementById("errEmail").className = "mensaje-error visible";
    }
    comprobarBoton();
});


password.addEventListener("input", function () {
    let mayuscula = validaExpresionRegular(password.value, "[A-Z]");
    let numero = validaExpresionRegular(password.value, "[0-9]");
    let longitud = validaExpresionRegular(password.value, "^.{8,}$");

    passwordOk = mayuscula && numero && longitud;

    if (passwordOk) {
        password.className = "ok";
        document.getElementById("errPassword").className = "mensaje-error";
    } else {
        password.className = "error";
        document.getElementById("errPassword").className = "mensaje-error visible";
    }
    validarConfirmacion(); 
});


function validarConfirmacion() {
    confirmOk = (confirmPassword.value === password.value) && (confirmPassword.value !== "");
    if (confirmOk) {
        confirmPassword.className = "ok";
        document.getElementById("errConfirm").className = "mensaje-error";
    } else {
        confirmPassword.className = "error";
        document.getElementById("errConfirm").className = "mensaje-error visible";
    }
    comprobarBoton();
}

confirmPassword.addEventListener("input", validarConfirmacion);


termsCheck.addEventListener("change", comprobarBoton);
