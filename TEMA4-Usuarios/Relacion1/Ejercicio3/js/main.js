
window.onload = function() {
    let segundos = 0;

    setInterval(function() {
        segundos++;

        document.getElementById("tiempo").innerHTML =
            segundos + " segundos";
    }, 1000);
};
