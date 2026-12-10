/**
 * Controlador de la página del lugar. Obtiene el id del lugar desde la URL,
 * consulta la información del lugar y sus reseñas, y las pinta en la página.
 */

import {exigirSesion, cerrarSesion} from "../sesion.js";
import {obtenerLugar} from "../servicios/lugares.js";
import {consultarResenasLugar} from "../servicios/resenas.js";
import {fuegosLugar, NoResultado, tarjetaResena, renderizarHeader} from "../templates.js";
import {IMG_URL} from "../config.js";

// id del lugar que se está viendo (viene en la URL)
let idLugar;

// variable que guardará las reseñas del lugar
let listaResenas;

// elementos donde se pinta la información del lugar
const nombreLugar = document.getElementById("nombre-lugar");
const imagenLugar = document.getElementById("imagen-lugar");
const descripcionLugar = document.getElementById("descripcion-lugar");
const direccionLugar = document.getElementById("direccion-lugar");
const categoriaLugar = document.getElementById("categoria-lugar");
const btnResenar = document.getElementById("boton-reseñar");

// elementos donde se pinta la calificación y las reseñas
const calificacionLugar = document.getElementById("calificacion-lugar");
const totalResenas = document.getElementById("total-resenas");
const contenedorResenas = document.getElementById("contenedor-resenas");

// al cargar la página se inicia todo el flujo
document.addEventListener("DOMContentLoaded", iniciarPagina);

/** Punto de entrada de la página: exige sesión, pinta el header, obtiene el id del lugar y carga sus datos. */
async function iniciarPagina() {
    exigirSesion();

    // Inyecta el header
    const header = document.getElementById("main-header");
    if (header) {
        header.innerHTML = renderizarHeader({mostrarFiltros: false});
    }

    const btnLogout = document.getElementById("logout");
    if (btnLogout) {
        btnLogout.addEventListener("click", (e) => {
            e.preventDefault();
            cerrarSesion();
        });
    }

    idLugar = obtenerIdLugar();
    if (!idLugar) {
        window.alert("No se indicó qué lugar se quiere consultar.");
        return;
    }

    if (btnResenar) {
        btnResenar.addEventListener("click", () => {
            window.location.href = `escribir-reseña.html?id=${encodeURIComponent(idLugar)}`;
        });
    }

    await cargarLugar();
}

/**
 * Obtiene el id del lugar desde el parámetro "id" de la URL
 * (ejemplo: lugar.html?id=12)
 *
 * @return id del lugar, o null si no viene en la URL
 */
function obtenerIdLugar() {
    const parametros = new URLSearchParams(window.location.search);

    return parametros.get("id");
}

/** Consulta la información del lugar y sus reseñas, y las manda a pintar. */
async function cargarLugar() {
    try {
        const [lugar, resenas] = await Promise.all([
            obtenerLugar(idLugar),
            consultarResenasLugar(idLugar)
        ]);
        listaResenas = resenas;

        pintarLugar(lugar);
        pintarCalificacion(listaResenas);
        pintarResenas(listaResenas);

    } catch (error) {
        window.alert(error.message);
    }
}

/**
 * Pinta en la página el nombre, la imagen, la descripción, la dirección
 * y la categoría del lugar
 *
 * @param lugar con nombre, imagen, descripcion, direccion y categoria
 */
function pintarLugar(lugar) {
    nombreLugar.textContent = lugar.nombre;

    // Le pone placeholder si no tiene
    imagenLugar.src = lugar.imagenUrl
        ? `${IMG_URL}/${lugar.imagenUrl}`
        : "https://via.placeholder.com/427x160";
    imagenLugar.alt = `Foto de ${lugar.nombre}`;

    descripcionLugar.textContent = lugar.descripcion ?? "";
    direccionLugar.textContent = `${lugar.calle} No.${lugar.numero}, Col. ${lugar.colonia}`;
    categoriaLugar.textContent = lugar.categoria?.nombre ?? lugar.categoria;
}

/**
 * Calcula el promedio de calificación de una lista de reseñas
 *
 * @param resenas de las que se quiere el promedio
 *
 * @return promedio de 0 a 5, o 0 si no hay reseñas
 */
function calcularPromedio(resenas) {
    if (resenas.length === 0) {
        return 0;
    }

    const suma = resenas.reduce((acumulado, resena) => acumulado + Number(resena.calificacion), 0);

    return suma / resenas.length;
}

/**
 * Pinta la calificación del lugar (fueguitos según el promedio de sus
 * reseñas) y el total de reseñas
 *
 * @param resenas del lugar
 */
function pintarCalificacion(resenas) {
    const palabra = resenas.length === 1 ? "Reseña" : "Reseñas";
    const promedio = calcularPromedio(resenas);

    totalResenas.textContent = `${resenas.length} ${palabra}`;
    calificacionLugar.insertAdjacentHTML("afterbegin", fuegosLugar(promedio));
}

/**
 * Pinta una tarjeta por cada reseña dentro del contenedor. Si el lugar
 * todavía no tiene reseñas, muestra el mensaje de sin resultados
 *
 * @param resenas lista de reseñas a pintar
 */
function pintarResenas(resenas) {
    if (resenas.length === 0) {
        contenedorResenas.innerHTML = NoResultado();
        return;
    }

    contenedorResenas.innerHTML = resenas.map(tarjetaResena).join('');
}