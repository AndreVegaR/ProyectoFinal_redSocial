import {consultarFeed} from "../servicios/resenas.js";
import {obtenerSeguidos} from "../servicios/usuarios.js";
import {exigirSesion, obtenerUsuario, cerrarSesion} from "../sesion.js";
import {renderizarHeader} from "../templates.js";
import {logout} from "../config.js";

const SELECTOR_CONTENEDOR = ".contenedor-feed-lugares";
const RUTA_LUGAR = "lugar.html";
const ICONO_FUEGO_ENCENDIDO = "../recursos/icons/fueguito.png";
const ICONO_FUEGO_APAGADO = "../recursos/icons/fuego-apagado.png";
const IMG_PERFIL_DEFAULT = "../recursos/img/pfp_default.png";
const TOTAL_FUEGOS = 5;

async function iniciar() {
    exigirSesion();

    const header = document.getElementById("main-header");
    if (header) {
        header.innerHTML = renderizarHeader({
            paginaActiva: "mi-feed",
            mostrarFiltros: true
        });

        const btnLogout = document.getElementById("logout");
        if (btnLogout) {
            btnLogout.addEventListener("click", (e) => {
                e.preventDefault();
                cerrarSesion();
            });
        }
    }

    const contenedor = document.querySelector(SELECTOR_CONTENEDOR);
    if (!contenedor) {
        return;
    }

    const usuario = obtenerUsuario();
    if (!usuario) {
        mostrarMensaje(contenedor, "Inicia sesión para ver las reseñas de quienes sigues.");
        return;
    }

    const idActual = usuario.id;

    try {
        mostrarMensaje(contenedor, "Cargando tu feed...");
        const resenas = await consultarResenasSeguidos(idActual);
        pintarFeed(contenedor, resenas);
    } catch (error) {
        console.error("Error al cargar Mi feed:", error);
        mostrarMensaje(contenedor, "No se pudo cargar tu feed. Intenta de nuevo más tarde.");
    }
}

/**
 * Obtiene las reseñas de los seguidos (o sea, de una serie de IDs en particular), es
 * el feed personalizado del usuario
 *
 * @param idActual
 * @returns {Promise<{idUsuario: *, usuario: *, fotoPerfil: *, idLugar: *, nombreLugar: *, fotoLugar: *, fecha: *, calificacion: *, texto: *}[]|*[]>}
 */
async function consultarResenasSeguidos(idActual) {
    const seguidos = await obtenerSeguidos(idActual);
    const listaSeguidos = seguidos ?? [];

    if (listaSeguidos.length === 0) {
        return [];
    }

    // Esto es pa la foto de perfil
    const mapaFotosSeguidos = new Map(
        listaSeguidos.map(seguido => [
            String(seguido.id),
            seguido.fotoPerfil ?? seguido.foto ?? seguido.avatar ?? null
        ])
    );

    const feed = await consultarFeed();
    const resenas = (feed ?? []).map(normalizarResena);

    const resenasSeguidos = resenas
        .filter(resena => mapaFotosSeguidos.has(String(resena.idUsuario)))
        .map(resena => ({
            ...resena,
            // Si la reseña no traía fotoPerfil, usa la que sacamos de seguidos
            fotoPerfil: resena.fotoPerfil || mapaFotosSeguidos.get(String(resena.idUsuario))
        }));

    resenasSeguidos.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    return resenasSeguidos;
}

// Pasa a otro JSON para que los campos coincidan
function normalizarResena(resena) {
    return {
        idUsuario: resena.usuarioId,
        usuario: resena.nombreUsuario,
        fotoPerfil: resena.fotoPerfil ?? null,
        idLugar: resena.lugarId,
        nombreLugar: resena.nombreLugar,
        fotoLugar: resena.fotoLugar ?? null,
        fecha: resena.fecha,
        calificacion: resena.calificacion,
        texto: resena.texto
    };
}


function pintarFeed(contenedor, resenas) {
    if (resenas.length === 0) {
        mostrarMensaje(contenedor, "¡Vaya! Aún no hay reseñas. ¿Qué tal si sigues a alguien?");
        return;
    }

    const tarjetas = resenas.map(crearTarjeta);
    contenedor.replaceChildren(...tarjetas);
}


function crearTarjeta(resena) {
    const enlace = document.createElement("a");
    enlace.href = resena.idLugar ? `${RUTA_LUGAR}?id=${encodeURIComponent(resena.idLugar)}` : RUTA_LUGAR;
    const tarjeta = crearElemento("article", "tarjeta-feed");
    enlace.appendChild(tarjeta);

    const fotoPerfil = resena.fotoPerfil || IMG_PERFIL_DEFAULT;
    const altPerfil = `Foto de perfil de ${resena.usuario}`;
    const encabezado = crearElemento("div", "header-tarjeta-feed");
    encabezado.appendChild(crearImagen(fotoPerfil, "foto-perfil-tarjeta", altPerfil));
    encabezado.appendChild(crearElemento("h2", null, `@${resena.usuario}`));
    encabezado.appendChild(crearCalificacion(resena.calificacion));
    tarjeta.appendChild(encabezado);


    const fechaTexto = formatearFecha(resena.fecha);
    const nombreFecha = crearElemento("div", "nombre-fecha-tarjeta");
    nombreFecha.appendChild(crearElemento("h3", null, resena.nombreLugar));
    nombreFecha.appendChild(crearElemento("h3", null, fechaTexto));
    tarjeta.appendChild(nombreFecha);

    if (resena.fotoLugar) {
        const altLugar = `Foto de ${resena.nombreLugar}`;
        tarjeta.appendChild(crearImagen(resena.fotoLugar, "foto-lugar-tarjeta", altLugar));
    }
    tarjeta.appendChild(crearElemento("p", null, resena.texto));

    return enlace;
}



function crearCalificacion(calificacion) {
    const contenedor = crearElemento("div", "calificacion-tarjeta");
    const valor = Math.round(Number(calificacion) || 0);
    const encendidos = Math.max(0, Math.min(TOTAL_FUEGOS, valor));

    for (let i = 1; i <= TOTAL_FUEGOS; i++) {
        const icono = i <= encendidos ? ICONO_FUEGO_ENCENDIDO : ICONO_FUEGO_APAGADO;
        contenedor.appendChild(crearImagen(icono, null, `fuego_${i}`));
    }

    return contenedor;
}


function formatearFecha(fecha) {
    // Convierte el valor a fecha local
    const texto = String(fecha);
    const soloFecha = /^\d{4}-\d{2}-\d{2}$/.test(texto);
    const fechaLocal = soloFecha ? new Date(`${texto}T00:00:00`) : new Date(texto);
    if (Number.isNaN(fechaLocal.getTime())) {
        return "";
    }

    const dia = fechaLocal.getDate();
    const mes = fechaLocal.toLocaleDateString("es-MX", {month: "short"}).replace(".", "");
    const mesCapitalizado = mes.charAt(0).toUpperCase() + mes.slice(1);

    return `${dia}, ${mesCapitalizado} ${fechaLocal.getFullYear()}`;
}


function mostrarMensaje(contenedor, mensaje) {
    const parrafo = crearElemento("p", "mensaje-feed", mensaje);
    contenedor.replaceChildren(parrafo);
}


function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) {
        elemento.className = clase;
    }

    elemento.textContent = texto ?? "";
    return elemento;
}


function crearImagen(ruta, clase, alt) {
    const imagen = document.createElement("img");
    imagen.src = ruta;
    imagen.alt = alt;
    if (clase) {
        imagen.className = clase;
    }

    return imagen;
}

iniciar();