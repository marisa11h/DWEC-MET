function CrearCookie(identificador, valor, fechaExpiracion) {
    let cookieStr = `${identificador}=${encodeURIComponent(valor)}`;

    if (fechaExpiracion) {
        let fechaUTC = (fechaExpiracion instanceof Date) 
            ? fechaExpiracion.toUTCString() 
            : fechaExpiracion;
        cookieStr += `; expires=${fechaUTC}`;
    }

    document.cookie = `${cookieStr}; path=/`;
}


function LeerCookie(identificador) {
    let nombre = identificador + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');

    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(nombre) === 0) {
            return c.substring(nombre.length, c.length);
        }
    }
    return null; 
}


function BorrarCookie(identificador) {
    if (identificador) {
        document.cookie = `${identificador}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    } else {
        let cookies = document.cookie.split(";");
        for (let i = 0; i < cookies.length; i++) {
            let cookie = cookies[i];
            let posIgual = cookie.indexOf("=");
            let nombre = posIgual > -1 ? cookie.substring(0, posIgual).trim() : cookie.trim();
            if (nombre !== "") {
                document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
            }
        }
    }
}


const contenedor = document.getElementById("contenedor");

function construirInterfaz() {
    let titulo = document.createElement("h2");
    titulo.appendChild(document.createTextNode("Prueba Funciones Genéricas"));

    let lblId = document.createElement("label");
    lblId.appendChild(document.createTextNode("Identificador (nombre de la cookie):"));
    let inId = document.createElement("input");
    inId.type = "text";
    inId.placeholder = "Ej: usuario";


    let lblVal = document.createElement("label");
    lblVal.appendChild(document.createTextNode("Valor:"));
    let inVal = document.createElement("input");
    inVal.type = "text";
    inVal.placeholder = "Ej: Ana";

    let lblExp = document.createElement("label");
    lblExp.appendChild(document.createTextNode("Caducidad en minutos (vacío = sesión):"));
    let inExp = document.createElement("input");
    inExp.type = "number";
    inExp.placeholder = "Ej: 5";


    let grupoBtn = document.createElement("div");
    grupoBtn.className = "grupo-botones";

    let btnCrear = document.createElement("button");
    btnCrear.className = "btn-crear";
    btnCrear.appendChild(document.createTextNode("CrearCookie"));

    let btnLeer = document.createElement("button");
    btnLeer.className = "btn-leer";
    btnLeer.appendChild(document.createTextNode("LeerCookie"));

    let btnBorrar = document.createElement("button");
    btnBorrar.className = "btn-borrar";
    btnBorrar.appendChild(document.createTextNode("BorrarCookie"));

    grupoBtn.appendChild(btnCrear);
    grupoBtn.appendChild(btnLeer);
    grupoBtn.appendChild(btnBorrar);

    let cajaResultado = document.createElement("div");
    cajaResultado.className = "resultado";
    cajaResultado.appendChild(document.createTextNode("Esperando acción..."));

    function mostrarMensaje(texto) {
        while (cajaResultado.firstChild) {
            cajaResultado.removeChild(cajaResultado.firstChild);
        }
        cajaResultado.appendChild(document.createTextNode(texto));
    }

    btnCrear.addEventListener("click", () => {
        let id = inId.value.trim();
        let val = inVal.value.trim();
        let mins = parseInt(inExp.value);

        if (id === "" || val === "") {
            mostrarMensaje("Error: Introduce identificador y valor.");
            return;
        }

        let fecha = null;
        if (!isNaN(mins) && mins > 0) {
            fecha = new Date();
            fecha.setTime(fecha.getTime() + (mins * 60 * 1000));
        }

        CrearCookie(id, val, fecha);
        mostrarMensaje(`Cookie '${id}' creada correctamente.`);
    });

    btnLeer.addEventListener("click", () => {
        let id = inId.value.trim();
        if (id === "") {
            mostrarMensaje("Error: Escribe el identificador a leer.");
            return;
        }
        let resultado = LeerCookie(id);
        if (resultado !== null) {
            mostrarMensaje(`LeerCookie("${id}") -> "${resultado}"`);
        } else {
            mostrarMensaje(`LeerCookie("${id}") -> null (no existe)`);
        }
    });

    btnBorrar.addEventListener("click", () => {
        let id = inId.value.trim();
        if (id !== "") {
            BorrarCookie(id);
            mostrarMensaje(`Cookie '${id}' borrada.`);
        } else {
            BorrarCookie();
            mostrarMensaje("BorrarCookie() sin parámetros -> Todas las cookies borradas.");
        }
    });

    contenedor.appendChild(titulo);
    contenedor.appendChild(lblId);
    contenedor.appendChild(inId);
    contenedor.appendChild(lblVal);
    contenedor.appendChild(inVal);
    contenedor.appendChild(lblExp);
    contenedor.appendChild(inExp);
    contenedor.appendChild(grupoBtn);
    contenedor.appendChild(cajaResultado);
}

construirInterfaz();
