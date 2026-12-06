/**
 * Controlador de la página Mi feed. Consulta el feed de reseñas y pinta
 * una tarjeta por cada reseña dentro del contenedor del feed.
 *
 */

import {exigirSesion} from "../sesion.js";
import {consultarFeed} from "../servicios/resenas.js";
import {NoResultado, tarjetaResenaFeed} from "../templates.js";

// variable que guardará las reseñas del feed
let listaResenas;

const contenedorFeed = document.getElementById("contenedor-feed-resenas");

// al cargar la página se inicia todo el flujo
document.addEventListener("DOMContentLoaded", iniciarPagina);

/** Punto de entrada de la página: exige sesión y carga el feed de reseñas. */
async function iniciarPagina() {
    exigirSesion();

    await cargarFeed();
}

/** Consulta el feed de reseñas y lo manda a pintar. */
async function cargarFeed() {
    try {

        // pausa en lo que consigue las reseñas del feed
        listaResenas = await consultarFeed();
        pintarFeed(listaResenas);

    } catch (error) {
        window.alert(error.message);
    }
}

/**
 * Pinta una tarjeta por cada reseña dentro del contenedor del feed.
 * Si no hay reseñas, muestra el mensaje de sin resultados
 *
 * @param resenas lista de reseñas a pintar
 */
function pintarFeed(resenas) {
    if (resenas.length === 0) {
        contenedorFeed.innerHTML = NoResultado();
        return;
    }

    contenedorFeed.innerHTML = resenas.map(tarjetaResenaFeed).join('');
}