/**
 *
 */



import {exigirSesion, cerrarSesion} from "../sesion.js";
import {obtenerLugares} from "../servicios/lugares.js";
import {NoResultado, tarjetaLugar, renderizarHeader} from "../templates.js";
import {logout} from "../config.js";
// variable que funcionará para obtener los lugares
let listaLugares;

// variable para obtener la calificacion que seleccionaron
let calificacionSeleccionada = 0;

const contenedorLugares = document.getElementById("contenedor-tarjetas-lugares");

const obtenerCalificacion = document.querySelectorAll(".calificacion , .fuegos-desktop");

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

    // poner en espera hasta que obtenga los datos
    await cargarLugares();

    // 1. Aquí va el listener, y le pasamos tarjeta.dataset.id
    contenedorLugares.addEventListener("click", (evento) => {
        const tarjeta = evento.target.closest('.tarjeta');
        if (tarjeta) {
            verDetallesLugar(tarjeta.dataset.id);
        }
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

        // pausa en lo que consigue los lugares
        listaLugares = await obtenerLugares();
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
    // Aqui tomamos solo los eventos en los que se selecciono una imagen
    if(evento.target.tagName !== "IMG") return;

    // toma el numero que tiene la imagen por ejemplo fuego_1 toma el 1
    const valorSeleccionado = Number(evento.target.alt.split("_")[1]);

    //Aqui compara si selecciono el mismo para quitar la calificacion
    if(calificacionSeleccionada === valorSeleccionado){
        calificacionSeleccionada = 0;
    } else{
        calificacionSeleccionada = valorSeleccionado;
    }

    actualizarCalificacionVista();
    filtarLugares();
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

// filtra los lugares según los fueguitos seleccionados (actualizar)
function filtarLugares(){

    // si no hay ninguno seleccionado muestra todos
    if(calificacionSeleccionada === 0){
        pintarLugares(listaLugares);
        return;
    }

    const filtrados = listaLugares.filter((lugar) => {
        return Math.round(lugar.calificacionPromedio) === calificacionSeleccionada;
    });

    pintarLugares(filtrados);
}