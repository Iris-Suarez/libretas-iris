const productos = document.querySelectorAll(".producto");
productos.forEach(function(producto) {
    const numero = producto.dataset.numero;
    const imagen = producto.querySelector("img");
    const siguiente = producto.querySelector(".galeria-siguiente");
    const anterior = producto.querySelector(".galeria-anterior");
    let indice = 0;
    const imagenes = [
        `img/libretas/portadas/${numero}.png`,
        `img/libretas/hoja-1/${numero}.png`,
        `img/libretas/hoja-2/${numero}.png`,
        `img/libretas/contraportada/${numero}.png`
    ];
siguiente.addEventListener("click", function() {
    if (indice < imagenes.length - 1) {
        indice++;
        imagen.src = imagenes[indice];
        actualizarFlechas();
    }
});
anterior.addEventListener("click", function() {
    if (indice > 0) {
        indice--;
        imagen.src = imagenes[indice];
        actualizarFlechas();
    }
});
actualizarFlechas();
function actualizarFlechas() {
    anterior.hidden = indice === 0;
    siguiente.hidden = indice === imagenes.length - 1;
}
});