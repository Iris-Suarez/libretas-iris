const catalogo = document.querySelector(".catalogo");
const botonAnterior = document.querySelector("#catalogo-anterior");
const botonSiguiente = document.querySelector("#catalogo-siguiente");
const contenedorPaginas = document.querySelector("#catalogo-paginas");
const cantidadPorPagina = 12;
let paginaActual = 0;

function crearTarjeta(libreta) {
    const articulo = document.createElement("article");
    articulo.className = "producto";
    articulo.dataset.numero = libreta.id;

    const galeria = document.createElement("div");
    galeria.className = "producto-catalogo";

    const imagen = document.createElement("img");
    imagen.src = `img/libretas/portadas/${libreta.tapa || libreta.id + ".png"}`;
    imagen.alt = `Libreta ${libreta.nombre}`;
    imagen.loading = "lazy";

    const anterior = document.createElement("button");
    anterior.type = "button";
    anterior.className = "galeria-anterior";
    anterior.setAttribute("aria-label", `Imagen anterior de ${libreta.nombre}`);
    anterior.textContent = "‹";

    const siguiente = document.createElement("button");
    siguiente.type = "button";
    siguiente.className = "galeria-siguiente";
    siguiente.setAttribute("aria-label", `Imagen siguiente de ${libreta.nombre}`);
    siguiente.textContent = "›";

    const titulo = document.createElement("h3");
    titulo.textContent = libreta.nombre;

    galeria.append(imagen, anterior, siguiente);
    articulo.append(galeria, titulo);
    inicializarGaleria(libreta, imagen, anterior, siguiente);
    return articulo;
}

function inicializarGaleria(libreta, imagen, anterior, siguiente) {
    const imagenes = [
        `img/libretas/portadas/${libreta.tapa || libreta.id + ".png"}`,
        `img/libretas/hoja-1/${libreta.id}.png`,
        `img/libretas/hoja-2/${libreta.id}.png`,
        `img/libretas/contraportada/${libreta.id}.png`
    ];
    let indice = 0;

    function actualizarGaleria() {
        imagen.src = imagenes[indice];
        anterior.hidden = indice === 0;
        siguiente.hidden = indice === imagenes.length - 1;
    }

    anterior.addEventListener("click", function() {
        if (indice > 0) {
            indice--;
            actualizarGaleria();
        }
    });

    siguiente.addEventListener("click", function() {
        if (indice < imagenes.length - 1) {
            indice++;
            actualizarGaleria();
        }
    });

    actualizarGaleria();
}

function mostrarTarjetas(lista) {
    if (!catalogo) return;
    catalogo.replaceChildren();
    lista.forEach(function(libreta) {
        catalogo.appendChild(crearTarjeta(libreta));
    });
}

function mostrarNumerosPaginas() {
    const totalPaginas = Math.ceil(libretas.length / cantidadPorPagina);
    const paginasVisibles = 3;
    let primera = Math.max(0, paginaActual - 2);
    let ultima = Math.min(totalPaginas - 1, primera + paginasVisibles - 1);
    primera = Math.max(0, ultima - paginasVisibles + 1);

    contenedorPaginas.replaceChildren();

    function agregarBoton(numeroPagina) {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.textContent = numeroPagina + 1;
        boton.setAttribute("aria-label", `Ir a la página ${numeroPagina + 1}`);

        if (numeroPagina === paginaActual) {
            boton.className = "pagina-activa";
            boton.setAttribute("aria-current", "page");
        }

        boton.addEventListener("click", function() {
            paginaActual = numeroPagina;
            mostrarPagina();
            contenedorPaginas.querySelector(".pagina-activa").focus();
        });

        contenedorPaginas.appendChild(boton);
    }

    function agregarPuntos() {
        const puntos = document.createElement("span");
        puntos.textContent = "…";
        puntos.setAttribute("aria-hidden", "true");
        contenedorPaginas.appendChild(puntos);
    }

    if (primera > 0) {
        agregarBoton(0);
        if (primera > 1) agregarPuntos();
    }

    for (let numero = primera; numero <= ultima; numero++) {
        agregarBoton(numero);
    }

    if (ultima < totalPaginas - 1) {
        if (ultima < totalPaginas - 2) agregarPuntos();
        agregarBoton(totalPaginas - 1);
    }
}

function mostrarPagina() {
    const inicio = paginaActual * cantidadPorPagina;
    mostrarTarjetas(libretas.slice(inicio, inicio + cantidadPorPagina));
    const totalPaginas = Math.ceil(libretas.length / cantidadPorPagina);
    mostrarNumerosPaginas();
    botonAnterior.disabled = paginaActual === 0;
    botonSiguiente.disabled = paginaActual >= totalPaginas - 1;
}

if (catalogo) {
    if (botonAnterior && botonSiguiente && contenedorPaginas) {
        botonAnterior.addEventListener("click", function() {
            if (paginaActual > 0) {
                paginaActual--;
                mostrarPagina();
            }
        });
        botonSiguiente.addEventListener("click", function() {
            if ((paginaActual + 1) * cantidadPorPagina < libretas.length) {
                paginaActual++;
                mostrarPagina();
            }
        });
        mostrarPagina();
    } else {
        mostrarTarjetas(libretas.slice(0, 4));
    }
}
