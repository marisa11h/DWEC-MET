document.addEventListener("DOMContentLoaded", () => {
    const body = document.getElementById("cuerpo");
    const menu = document.getElementById("menu");
    const enlaces = menu.getElementsByTagName("a");
    const soloNormal = document.getElementById("soloNormal");
    const marco = document.getElementById("marco");

    function aplicarTemaNormal() {
        body.style.backgroundColor = "#ffffcc";
        body.style.fontFamily = "Arial, sans-serif";
        body.style.margin = "0";
        body.style.padding = "15px 20px 15px 30px";
        body.style.borderLeft = "60px solid #0099cc";
        body.style.minHeight = "100vh";
        body.style.boxSizing = "border-box";

        menu.style.backgroundColor = "#ccccff";
        menu.style.border = "1px solid #666699";
        menu.style.padding = "5px 10px";
        menu.style.marginBottom = "20px";

        for (let enlace of enlaces) {
            enlace.style.textDecoration = "none";
            enlace.style.color = "#000066";
            enlace.style.fontWeight = "bold";
            enlace.style.marginRight = "10px";
        }


        soloNormal.style.display = "block";

        marco.style.backgroundColor = "#ffff66";
        marco.style.border = "1px solid #000000";
        marco.style.padding = "5px 10px";
        marco.style.marginTop = "15px";
    }

    function aplicarTemaMinimalista() {
        // Resetear estilos del body
        body.style.backgroundColor = "#ffffff";
        body.style.fontFamily = "'Times New Roman', serif";
        body.style.margin = "8px";
        body.style.padding = "0";
        body.style.borderLeft = "none";

        menu.style.backgroundColor = "transparent";
        menu.style.border = "none";
        menu.style.padding = "0";
        menu.style.marginBottom = "15px";

        for (let enlace of enlaces) {
            enlace.style.textDecoration = "underline";
            enlace.style.color = "blue";
            enlace.style.fontWeight = "normal";
            enlace.style.marginRight = "5px";
        }

        soloNormal.style.display = "none";
        marco.style.backgroundColor = "transparent";
        marco.style.border = "none";
        marco.style.padding = "0";
        marco.style.marginTop = "15px";
    }
    document.getElementById("btnNormal").addEventListener("click", (e) => {
        e.preventDefault();
        aplicarTemaNormal();
    });

    document.getElementById("btnMinimalista").addEventListener("click", (e) => {
        e.preventDefault();
        aplicarTemaMinimalista();
    });

    aplicarTemaNormal();
});

