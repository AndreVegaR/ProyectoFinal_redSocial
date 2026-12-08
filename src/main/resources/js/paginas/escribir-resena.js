import {exigirSesion, obtenerUsuario} from "../sesion.js";
import {obtenerLugar} from "../servicios/lugares.js";
import {consultarResenasLugar, crearResena} from "../servicios/resenas.js";
import {fuegosLugar} from "../templates.js";
import {calificacionSeleccionada, obtenerCalificacion, seleccionarCalificacion} from "../calificacion.js";


let idLugar;

//elementos donde se pinta la informacion del lugar
const tituloLugar = document.getElementById("titulo-lugar");
const fuegosDetalle = document.getElementById("fuegos-detalle");
const totalResenas = document.getElementById("total-resenas");
const fotoLugar = document.getElementById("foto-lugar");
const descripcionLugar = document.getElementById("descripcion-lugar");
const direccionLugar = document.getElementById("direccion-lugar");
const categoriaLugar = document.getElementById("categoria-lugar");

// los dos contenedores de fueguitos interactivos (móvil y escritorio)
const contenedoresFuegos = document.querySelectorAll(".fuegos-resena, .fuegos-interactivos");

// los dos textareas (móvil y escritorio)
const textoMovil = document.getElementById("texto-resena-movil");
const textoDesktop = document.getElementById("texto-resena-desktop");

// los dos botones de publicar
const botonesPublicar = document.querySelectorAll(".btn-publicar");


document.addEventListener("DOMContentLoaded", iniciarPagina);

async function iniciarPagina() {
    exigirSesion();

    idLugar = obtenerIdLugar();

    if (!idLugar) {
        window.alert("No se indicó el lugar que se quiere reseñar");
        window.location.href = "lugar.html";
        return;
    }

    registrarEventos();

    await cargarLugar();
}

export function obtenerIdLugar() {
    const parametros = new URLSearchParams(window.location.search);

    return parametros.get("id");
}

async function cargarLugar() {
    try {
        /*
        * Esto se llama desestructuración de arreglos
        * Basicamente extrae los dos primeros elementos de un arreglo y los guarda directamente en las constantes
        * Aqui se utiliza para ejecutar 2 awaits de manera paralela y asi hacer mas rapida la recuperacion de datos.
        * */
        const [lugar, resenas] = await Promise.all([obtenerLugar(idLugar), consultarResenasLugar(idLugar)]);

        pintarLugar(lugar);
        pintarTotalResenas(resenas);
    } catch (error) {
        console.log(error.message);
    }
}

function pintarLugar(lugar) {
    tituloLugar.textContent = lugar.nombre;

    fuegosDetalle.innerHTML = fuegosLugar(lugar.calificacionPromedio);

    fotoLugar.src = lugar.imagenUrl ? `../recursos/imgs/${lugar.imagenUrl}` : "https://via.placeholder.com/427x160";
    fotoLugar.alt = `Imagen de ${lugar.nombre}`;

    descripcionLugar.textContent = lugar.descripcion ?? ""; // El ?? es un operador de coalescencia nula: devuelve el valor de la derecha solo si el de la izquierda es null o undefined.
    direccionLugar.textContent = `${lugar.calle} No.${lugar.numero}, Col. ${lugar.colonia}`;
    categoriaLugar.textContent = lugar.categoria.nombre;
}

function pintarTotalResenas(resenas) {
    const palabra = resenas.length === 1 ? "reseña" : "reseñas";
    totalResenas.textContent = `${resenas.length} ${palabra}`;
}

/** Conecta los clics de los fueguitos y de los botones de publicar */
function registrarEventos() {
    obtenerCalificacion.forEach(contenedor => {
        contenedor.addEventListener("click", (evento) => {
            seleccionarCalificacion(evento);
        })
    })

    botonesPublicar.forEach(boton => {
        boton.addEventListener("click", publicarResena);
    })
}

async function publicarResena() {
    // toma el texto del textarea que se haya usado (móvil o escritorio)
    const texto = textoMovil.value.trim() || textoDesktop.value.trim();

    if (calificacionSeleccionada === 0) {
        window.alert("Selecciona cuántos fueguitos le das al lugar.");
        return;
    }

    if (!texto) {
        window.alert("Escribe un comentario para tu reseña.");
        return;
    }

    const usuario = obtenerUsuario();

    const nuevaResena = {
        usuarioId: usuario.id,
        lugarId: Number(idLugar),
        calificacion: calificacionSeleccionada,
        texto: texto
    };

    cambiarEstadoBotones(true);

    try {
        await crearResena(nuevaResena);
        window.location.href = `lugar.html?id=${idLugar}`;
    } catch (error) {
        window.alert(error.message);
    } finally {
        cambiarEstadoBotones(false);
    }
}

function cambiarEstadoBotones(publicando) {
    botonesPublicar.forEach(boton => {
        boton.disabled = publicando;
        boton.textContent = publicando ? "Publicando..." : "Publicar";
    });
}