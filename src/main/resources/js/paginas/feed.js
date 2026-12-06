/**
 *
 */



import {exigirSesion} from "../sesion.js";
import {obtenerLugares} from "../servicios/lugares.js";
import {NoResultado, tarjetaLugar} from "../templates.js";
// variable que funcionará para obtener los lugares
let listaLugares;

const contenedorLugares = document.getElementById("contenedor-tarjetas-lugares");

// en este caso como se va a cargar al meterme a esta pagina, al documento le agrego al even lsitener

document.addEventListener("DOMContentLoaded", async () => {

    // se exige que esté logueado
    exigirSesion();

    // poner en espera hasta quye obtenga lsod atos
    await cargarLugares();

    // cuando se interacté conel contenedor de lugares
    contenedorLugares.addEventListener("click",  (evento) => {
        const tarjeta = evento.target.closest('.tarjeta');
        if(tarjeta){
            verDetallesLugar(tarjeta)
        }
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
    console.log('Lugar seleccionado:', id);   //Ya no le moveré, ganaron...
}