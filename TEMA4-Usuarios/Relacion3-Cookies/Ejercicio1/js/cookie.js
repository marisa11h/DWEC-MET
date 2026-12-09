function setCookie(cname, cvalue, exminutos) {
    const d = new Date();
    d.setTime(d.getTime() + (exminutos * 60 * 1000));
    document.cookie = `${cname}=${encodeURIComponent(cvalue)};expires=${d.toUTCString()};path=/`;
}

function getCookie(cname) {
    let name = cname + "=";
    let ca = decodeURIComponent(document.cookie).split(';');
    for (let c of ca) {
        while (c.charAt(0) == ' ') c = c.substring(1);
        if (c.indexOf(name) == 0) return c.substring(name.length, c.length);
    }
    return "";
}

function deleteCookie(cname) {
    document.cookie = `${cname}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

const contenedor = document.getElementById("contenedor");

function limpiarContenedor() {
    while (contenedor.firstChild) contenedor.removeChild(contenedor.firstChild);
}

function mostrarFormulario() {
    limpiarContenedor();

    let titulo = document.createElement("h2");
    titulo.appendChild(document.createTextNode("Identifícate"));

    let texto = document.createElement("p");
    texto.appendChild(document.createTextNode("Introduce tu nombre para recordarte durante 5 minutos:"));

    let input = document.createElement("input");
    input.type = "text";
    input.id = "nombreUsuario";
    input.placeholder = "Tu nombre...";

    let boton = document.createElement("button");
    boton.appendChild(document.createTextNode("Guardar Nombre"));

    boton.addEventListener("click", () => {
        let nombre = input.value.trim();
        if (nombre) {
            setCookie("usuario", nombre, 5);
            mostrarSaludo(nombre);
        } else {
            input.style.borderColor = "#e74c3c";
        }
    });

    [titulo, texto, input, boton].forEach(el => contenedor.appendChild(el));
}

function mostrarSaludo(nombre) {
    limpiarContenedor();

    let titulo = document.createElement("h2");
    titulo.appendChild(document.createTextNode(`¡Hola de nuevo, ${nombre}!`));

    let info = document.createElement("p");
    info.appendChild(document.createTextNode("Tu sesión está activa (caduca en 5 minutos)."));

    let enlaceCerrar = document.createElement("a");
    enlaceCerrar.href = "#";
    enlaceCerrar.className = "cerrar-sesion";
    enlaceCerrar.appendChild(document.createTextNode("Cerrar Sesión"));

    enlaceCerrar.addEventListener("click", (e) => {
        e.preventDefault();
        deleteCookie("usuario");
        mostrarFormulario();
    });

    [titulo, info, enlaceCerrar].forEach(el => contenedor.appendChild(el));
}


function comprobarSesion() {
    let usuarioGuardado = getCookie("usuario");
    usuarioGuardado ? mostrarSaludo(usuarioGuardado) : mostrarFormulario();
}

comprobarSesion();
