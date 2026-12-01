const colores = ["green", "blue", "red"];

function cambiarColor(elemento) {
    const numeroAleatorio = Math.floor(Math.random() * colores.length);
    elemento.style.color = colores[numeroAleatorio];
}

document.querySelectorAll("h5").forEach(function(etiqueta) {
    etiqueta.addEventListener("click", function() {
        cambiarColor(etiqueta);
    });
});