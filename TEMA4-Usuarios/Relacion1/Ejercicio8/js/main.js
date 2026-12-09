window.onload = () => {

    let texto = document.getElementById("texto");

    texto.onblur = () => {
        texto.value = texto.value.replace(/&/g, "and");
    };

};
