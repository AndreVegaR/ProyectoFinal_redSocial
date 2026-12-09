/**
 *
 */



import {exigirSesion, cerrarSesion} from "../sesion.js";
import {obtenerLugares} from "../servicios/lugares.js";
import {NoResultado, tarjetaLugar, renderizarHeader} from "../templates.js";
import {logout} from "../config.js";
// variable que funcionará para obtener los lugares
let listaLugares;
let busquedaActual = "";
let categoriaIdActual = "";

// variables que se usaran para buscar
let contenedorLugares;
let obtenerCalificacion;
let buscadorDesktop;
let btnBuscarDesktop;
let buscadorMovil;
let categoriasDesktop;
let categoriasMovil;

// variable para obtener la calificacion que seleccionaron
let calificacionSeleccionada = 0;

// en este caso como se va a cargar al meterme a esta pagina, al documento le agrego al even lsitener

document.addEventListener("DOMContentLoaded", async () => {

    // Inyecta el header
    const header = document.getElementById("main-header");
    if (header) {
        header.innerHTML = renderizarHeader({
            paginaActiva: "inicio",
            mostrarFiltros: true
        });
    }


    // se exige que esté logueado
    exigirSesion();

    //Como cargamos los elementos html desde un js , obtenemos las variables despues que carguen esos elementos
    // si no todos los elementos que traesmo estaran nulos.
    contenedorLugares = document.getElementById("contenedor-tarjetas-lugares");
    obtenerCalificacion = document.querySelectorAll(".calificacion, .fuegos-desktop");
    buscadorDesktop = document.getElementById("input-buscador");
    btnBuscarDesktop = document.getElementById("btn-buscar");
    buscadorMovil = document.getElementById("barra-busqueda");
    categoriasDesktop = document.querySelectorAll(".categorias-desktop .dropdown");
    categoriasMovil = document.querySelectorAll('.opciones input[name="opcion"]');

    // poner en espera hasta que obtenga los datos
    await cargarLugares();

    // 1. Aquí va el listener, y le pasamos tarjeta.dataset.id
    contenedorLugares.addEventListener("click", (evento) => {
        const tarjeta = evento.target.closest('.tarjeta');
        if (tarjeta) {
            verDetallesLugar(tarjeta.dataset.id);
        }
    });

    //Aqui van los listeners de los buscadores de movil y desktop y guardamos el texto para filtrar
    if (btnBuscarDesktop && buscadorDesktop) {
        //Aqui es cuando se le da click a buscar
        btnBuscarDesktop.addEventListener("click", () => {
            busquedaActual = buscadorDesktop.value.trim();
            cargarLugares();
        });
        //Aqui es cuando das enter o borras lo que estabas escribiendo en desktop
        // El keyup nos ayuda a actualizar el texto y la busqueda en tiempo real
        buscadorDesktop.addEventListener("keyup", (evento) => {
            if (evento.key === "Enter" || buscadorDesktop.value.trim() === "") {
                busquedaActual = buscadorDesktop.value.trim();
                cargarLugares();
            }
        });
    }
    //Aqui es cuando das enter o borras lo que estabas escribiendo en movil
    // El keyup nos ayuda a actualizar el texto y la busqueda en tiempo real
    if (buscadorMovil) {
        buscadorMovil.addEventListener("keyup", (evento) => {
            if (evento.key === "Enter" || buscadorMovil.value.trim() === "") {
                busquedaActual = buscadorMovil.value.trim();
                cargarLugares();
            }
        });
    }

    // Aqui van los listener de las categorias
    categoriasDesktop.forEach((categoria) => {
        categoria.addEventListener("click", () => {
            //Aqui tomamos el id de la que estaba seleccionada para desmarcarla
            const id = categoria.dataset.id || "";
            categoriaIdActual = categoriaIdActual === id ? "" : id;
            cargarLugares();
        });
    });
    // Aqui van los listener de las categorias
    categoriasMovil.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            //Aqui toma el valor de la categoria selecciona en el checkbox
            categoriaIdActual = checkbox.checked ? checkbox.value : "";
            cargarLugares();
        });
    });
    // para el cierre de sesión
    if (logout) {
        logout.addEventListener("click", () => {
            cerrarSesion();
        });
    }
});

//el documento mete un event listener cuando caraga la pagina
document.addEventListener("DOMContentLoaded", async () => {

    obtenerCalificacion.forEach(contenedor => {
        contenedor.addEventListener("click", (evento) => {
            seleccionarCalificacion(evento);
        })
    })


})

/**
 * es el que cargará todas las tarjetas de los lugares existentes
 * @returns {HTMLElement}
 */
async function cargarLugares() {
    try {
        listaLugares = await obtenerLugares(busquedaActual,categoriaIdActual,calificacionSeleccionada);
        pintarLugares(listaLugares);
    } catch (error) {
        window.alert(error.message);
    }
}

/**
 *
 * @param lugares
 */
function pintarLugares(lugares) {

    if (lugares.length === 0) {
        contenedorLugares.innerHTML = NoResultado();
        return;
    }

    contenedorLugares.innerHTML = lugares.map(tarjetaLugar).join('');
}

function verDetallesLugar(id) {
    if (!id) return;
    window.location.href = `lugar.html?id=${encodeURIComponent(id)}`;
}

// guarda la calificacion seleccionada
function seleccionarCalificacion(evento) {
    if (evento.target.tagName !== "IMG") return;

    const valorSeleccionado = Number(evento.target.alt.split("_")[1]);
    calificacionSeleccionada = calificacionSeleccionada === valorSeleccionado ? 0 : valorSeleccionado;

    actualizarCalificacionVista();
    cargarLugares();
}

//Lo que hace es actualizar los fueguitos cuando selecciona
function actualizarCalificacionVista() {
    obtenerCalificacion.forEach(contenedor => {
        const imagenes = contenedor.querySelectorAll("img");

        imagenes.forEach((img,indice) => {
            const numeroFuego = indice + 1;

            if(calificacionSeleccionada > 0 && numeroFuego <= calificacionSeleccionada){
                img.src = "../recursos/icons/fueguito.png";
            }else{
                img.src = "../recursos/icons/fuego-apagado.png";
            }
        });
    });
}

