function setCookie(cname, cvalue, exminutos) {
    let cookieTexto = `${cname}=${encodeURIComponent(cvalue)}`;

    if (exminutos) {
        const d = new Date();
        d.setTime(d.getTime() + (exminutos * 60 * 1000));
        cookieTexto += `;expires=${d.toUTCString()}`;
    }

    document.cookie = `${cookieTexto};path=/`;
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

function aplicarEstilosGuardados() {
    let colorFondo = getCookie("colorFondo");
    let colorParrafo = getCookie("colorParrafo");
    let tamanoLetra = getCookie("tamanoLetra");

    document.body.style.backgroundColor = colorFondo !== "" ? colorFondo : "#f0f2f5";

    let parrafos = document.querySelectorAll("p");
    for (let p of parrafos) {
        p.style.color = colorParrafo !== "" ? colorParrafo : "#555555";
        p.style.fontSize = tamanoLetra !== "" ? tamanoLetra : "16px";
    }
}


const contenedor = document.getElementById("contenedor");

function limpiarContenedor() {
    while (contenedor.firstChild) {
        contenedor.removeChild(contenedor.firstChild);
    }
}

function mostrarFormulario() {
    limpiarContenedor();

    let titulo = document.createElement("h2");
    titulo.appendChild(document.createTextNode("Identifícate"));

    let texto = document.createElement("p");
    texto.appendChild(document.createTextNode("Introduce tu nombre para iniciar sesión:"));

    let input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Tu nombre...";

    let boton = document.createElement("button");
    boton.appendChild(document.createTextNode("Entrar"));

    boton.addEventListener("click", () => {
        let nombre = input.value.trim();
        if (nombre !== "") {
            setCookie("usuario", nombre, 5);
            mostrarSaludo(nombre);
        } else {
            input.style.borderColor = "#e74c3c";
        }
    });

    contenedor.appendChild(titulo);
    contenedor.appendChild(texto);
    contenedor.appendChild(input);
    contenedor.appendChild(boton);

    aplicarEstilosGuardados();
}

function mostrarSaludo(nombre) {
    limpiarContenedor();

    let titulo = document.createElement("h2");
    titulo.appendChild(document.createTextNode(`¡Hola de nuevo, ${nombre}!`));

    let parrafoEjemplo = document.createElement("p");
    parrafoEjemplo.appendChild(document.createTextNode("El nombre dura 5 min, pero el color de fondo (2ª cookie) es de sesión y se borrará al cerrar el navegador."));

    let panel = document.createElement("div");
    panel.className = "panel-config";

    let filaFondo = document.createElement("div");
    filaFondo.className = "fila-config";
    let lblFondo = document.createElement("label");
    lblFondo.appendChild(document.createTextNode("Color de fondo (Sesión):"));
    let inFondo = document.createElement("input");
    inFondo.type = "color";
    inFondo.value = getCookie("colorFondo") || "#f0f2f5";
    filaFondo.appendChild(lblFondo);
    filaFondo.appendChild(inFondo);


    let filaParrafo = document.createElement("div");
    filaParrafo.className = "fila-config";
    let lblParrafo = document.createElement("label");
    lblParrafo.appendChild(document.createTextNode("Color de párrafo (5 min):"));
    let inParrafo = document.createElement("input");
    inParrafo.type = "color";
    inParrafo.value = getCookie("colorParrafo") || "#555555";
    filaParrafo.appendChild(lblParrafo);
    filaParrafo.appendChild(inParrafo);


    let filaTamano = document.createElement("div");
    filaTamano.className = "fila-config";
    let lblTamano = document.createElement("label");
    lblTamano.appendChild(document.createTextNode("Tamaño de letra (5 min):"));
    let selTamano = document.createElement("select");

    let opciones = [
        { texto: "Pequeña (14px)", valor: "14px" },
        { texto: "Normal (16px)", valor: "16px" },
        { texto: "Grande (20px)", valor: "20px" },
        { texto: "Muy grande (24px)", valor: "24px" }
    ];

    let tamanoActual = getCookie("tamanoLetra") || "16px";
    for (let op of opciones) {
        let optionNode = document.createElement("option");
        optionNode.value = op.valor;
        optionNode.appendChild(document.createTextNode(op.texto));
        if (op.valor === tamanoActual) optionNode.selected = true;
        selTamano.appendChild(optionNode);
    }
    filaTamano.appendChild(lblTamano);
    filaTamano.appendChild(selTamano);

    panel.appendChild(filaFondo);
    panel.appendChild(filaParrafo);
    panel.appendChild(filaTamano);


    let btnGuardar = document.createElement("button");
    btnGuardar.appendChild(document.createTextNode("Guardar Preferencias"));

    btnGuardar.addEventListener("click", () => {
        setCookie("colorFondo", inFondo.value);

        setCookie("colorParrafo", inParrafo.value, 5);
        setCookie("tamanoLetra", selTamano.value, 5);
        aplicarEstilosGuardados();
    });


    let enlaceCerrar = document.createElement("a");
    enlaceCerrar.href = "#";
    enlaceCerrar.className = "cerrar-sesion";
    enlaceCerrar.appendChild(document.createTextNode("Cerrar Sesión"));

    enlaceCerrar.addEventListener("click", (e) => {
        e.preventDefault();
        deleteCookie("usuario");
        deleteCookie("colorFondo");
        deleteCookie("colorParrafo");
        deleteCookie("tamanoLetra");
        aplicarEstilosGuardados();
        mostrarFormulario();
    });

    contenedor.appendChild(titulo);
    contenedor.appendChild(parrafoEjemplo);
    contenedor.appendChild(panel);
    contenedor.appendChild(btnGuardar);
    contenedor.appendChild(enlaceCerrar);

    aplicarEstilosGuardados();
}

function comprobarSesion() {
    let usuarioGuardado = getCookie("usuario");
    if (usuarioGuardado !== "") {
        mostrarSaludo(usuarioGuardado);
    } else {
        mostrarFormulario();
    }
}

comprobarSesion();
