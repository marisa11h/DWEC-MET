document.addEventListener("DOMContentLoaded", () => {
    let segundos = 0;
    let decimas = 0;
    let intervalo = null;

    const spanSegundos = document.getElementById("segundos");
    const spanDecimas = document.getElementById("decimas");
    const btnStart = document.getElementById("btnStart");
    const btnStop = document.getElementById("btnStop");
    const btnReset = document.getElementById("btnReset");

    function iniciarCronometro() {
        decimas++;

        if (decimas <= 9) {
            spanDecimas.textContent = "0" + decimas;
        } else {
            spanDecimas.textContent = decimas;
        }

        if (decimas > 99) {
            segundos++;
            decimas = 0;
            spanDecimas.textContent = "00";
            spanSegundos.textContent = segundos <= 9 ? "0" + segundos : segundos;
        }
    }

    btnStart.addEventListener("click", () => {
        clearInterval(intervalo);
        intervalo = setInterval(iniciarCronometro, 10);
    });

    btnStop.addEventListener("click", () => {
        clearInterval(intervalo);
    });

    btnReset.addEventListener("click", () => {
        clearInterval(intervalo);
        segundos = 0;
        decimas = 0;
        spanSegundos.textContent = "00";
        spanDecimas.textContent = "00";
    });
});
