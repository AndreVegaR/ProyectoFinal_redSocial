/**
 - Este javascript es para cuando se necesiten inyectar elementos el html
 */

import {IMG_URL} from "./config.js";
import {exigirSesion, cerrarSesion, obtenerUsuario} from "./sesion.js";

/**
 - Estas tarjetas se van a cargar en el feed principal en el articulo llamado
 - contenedor-tarjetas-lugares
 - @param lugar
 - @returns {string}
 */
export const tarjetaLugar = (lugar) => `
        <article class="tarjeta" data-id="${lugar.id}">
            <h3>${lugar.nombre}</h3>
            <div class="calificacion-tarjeta">
                ${fuegosLugar(lugar.calificacionPromedio)}
                <h3 class="numero-resenas">${Math.round(lugar.calificacionPromedio)}</h3>
            </div>

            <img src="${IMG_URL}/${lugar.imagenUrl}" alt="${lugar.nombre}">
        </article>
`;


/** Mensaje cuando el buscador no encuentra nada. */
export const NoResultado = () => `
    <div class="loader">Vaya... No se han encontrado elementos que coincidan con su busqueda.</div>
`;

// Meses
const MESES_FEED = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

// La cantidad de fuegos que salen para calificar
const MAXIMO_FUEGOS = 5;

/**
 - Escapa el HTML
 *
 - @param texto
 - @returns {string}
 */
function escaparHtml(texto) {
    return String(texto ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

/**
 - Da formato a la fecha de la reseña
 *
 - @param fecha de la reseña, en formato ISO o timestamp
 *
 - @return fecha con el formato para mostrar
 */
function formatearFechaFeed(fecha) {
    const esSoloFecha = typeof fecha === "string" && fecha.length === 10;
    const objetoFecha = new Date(esSoloFecha ? `${fecha}T00:00:00` : fecha);
    const mes = MESES_FEED[objetoFecha.getMonth()];

    return `${objetoFecha.getDate()}, ${mes} ${objetoFecha.getFullYear()}`;
}

/**
 - Dibuja los íconos de fuego según si están apagados o prendidos
 *
 - @param calificacion valor de 0 a 5
 *
 - @return cadena HTML con los iconos
 */
function fuegosCalificacion(calificacion) {
    let fuegos = "";
    for (let i = 1; i <= MAXIMO_FUEGOS; i++) {
        const icono = i <= calificacion ? "fueguito.png" : "fuego-apagado.png";
        fuegos += `<img src="../recursos/icons/${icono}" alt="fuego_${i}">`;
    }
    return fuegos;
}

/**
 - Genera el HTML de la tarjeta de una reseña en el feed: usuario, calificación,
 - nombre del lugar, fecha, foto del lugar y comentario. Toda la tarjeta
 - es un enlace a la página del lugar
 *
 - @param resena de la tarjeta
 *
 - @return HTML de la tarjeta
 */
export function tarjetaResenaFeed(resena) {
    const usuario = escaparHtml(resena.usuario);
    const foto = escaparHtml(resena.fotoUsuario ?? resena.fotoPerfil) || "../recursos/imgs/pfp_default.jpg";
    const nombreLugar = escaparHtml(resena.nombreLugar);
    const fotoLugar = escaparHtml(resena.fotoLugar);
    const comentario = escaparHtml(resena.comentario);

    // Hace los fuewgos
    const fuegos = fuegosCalificacion(resena.calificacion);
    const fecha = formatearFechaFeed(resena.fecha);
    const enlaceLugar = `lugar.html?id=${encodeURIComponent(resena.idLugar)}`;
    const enlacePerfil = `perfil.html?id=${encodeURIComponent(resena.idUsuario ?? resena.usuarioId)}`;

    // Regresa el valor
    return `
        <article class="tarjeta-feed">
            <div class="header-tarjeta-feed">
                <a href="${enlacePerfil}" style="display: contents;">
                    <img src="${foto}" class="foto-perfil-tarjeta" alt="foto de perfil de ${usuario}">
                    <h2>@${usuario}</h2>
                </a>
                <div class="calificacion-tarjeta">
                    ${fuegos}
                </div>
            </div>

            <a href="${enlaceLugar}" style="display: contents;">
                <div class="nombre-fecha-tarjeta">
                    <h3>${nombreLugar}</h3>
                    <h3>${fecha}</h3>
                </div>

                <img src="${fotoLugar}" class="foto-lugar-tarjeta" alt="foto de ${nombreLugar}">
                <p>${comentario}</p>
            </a>
        </article>
    `;
}

/**
 - Da formato a fecha
 *
 - @param fecha de la reseña
 *
 - @return fecha con el formato para mostrar
 */
function formatearFecha(fecha) {
    const esSoloFecha = typeof fecha === "string" && fecha.length === 10;
    const objetoFecha = new Date(esSoloFecha ? `${fecha}T00:00:00` : fecha);
    const mes = MESES_FEED[objetoFecha.getMonth()].toLowerCase();

    return `${objetoFecha.getDate()} ${mes}, ${objetoFecha.getFullYear()}`;
}

/**
 - Genera los fueguitos de la calificación promedio de un lugar. Redondea
 - el promedio al entero más cercano, porque cada fueguito es completo
 *
 - @param promedio de calificación, de 0 a 5
 *
 - @return cadena HTML con los iconos
 */
export function fuegosLugar(promedio) {
    return fuegosCalificacion(Math.round(promedio));
}

/**
 - Genera el HTML de la tarjeta de una reseña en la página del lugar:
 - usuario, calificación, fecha y comentario
 *
 - @param resena
 *
 - @return cadena HTML de la reseña
 */
export function tarjetaResena(resena) {
    const autor = typeof resena.usuario === "object" && resena.usuario !== null ? resena.usuario : null;
    const idAutor = autor?.id ?? resena.usuarioId ?? resena.idUsuario;
    const usuario = escaparHtml(resena.nombreUsuario ?? autor?.nickname ?? resena.nickname ?? resena.usuario);
    const foto = escaparHtml(resena.fotoUsuario ?? resena.fotoPerfil) || "../recursos/imgs/pfp_default.jpg";
    const comentario = escaparHtml(resena.texto ?? resena.comentario);

    const fuegos = fuegosCalificacion(resena.calificacion);
    const fecha = formatearFecha(resena.fecha);
    const enlacePerfil = `perfil.html?id=${encodeURIComponent(idAutor)}`;

    return `
        <article class="reseña">
            <div class="encabezado-usuario">
                <a href="${enlacePerfil}" style="display: contents;">
                    <img src="${foto}" alt="foto de perfil de ${usuario}" class="foto-perfil">
                    <h3>@${usuario}</h3>
                </a>
                <div class="calificacion-usuario-lugar">
                    ${fuegos}
                    <h3>${fecha}</h3>
                </div>
            </div>

            <p>${comentario}</p>
        </article>
    `;
}

/**
 - Esta funcion nos genera la tarjeta de los usuarios
 - Nos sirve para listar los seguidores y seguidos
 - @param usuario objeto del usuario con sus datos
 - @returns {string} cadena html de la tarjeta
 */
export function tarjetaUsuario(usuario) {
    const textoBoton = usuario.siguiendo ? "Dejar de seguir" : "Seguir";
    const claseExtra = usuario.siguiendo ? "btn-siguiendo" : "";

    return `
        <article class="tarjeta tarjetaUsuario">
            <a href="./perfil.html?id=${usuario.id}" style="display: contents;">
                <img class="pfp" src="${usuario.fotoPerfil || "../recursos/imgs/pfp_default.jpg"}" alt="Foto de ${usuario.nickname}">
                <p>@${usuario.nickname}</p>
            </a>
            <button type="button" class="btn-seguir-usuario ${claseExtra}" data-id="${usuario.id}">
                ${textoBoton}
            </button>
        </article>
    `;
}

export function tarjetaUsuarioBuscador(usuario){
    return `            
            <div class="tarjeta-usuario">
                <a href="./perfil.html?id=${usuario.id}" style="display: contents;">
                <img class="pfp" src="${usuario.fotoPerfil || "../recursos/imgs/pfp_default.jpg"}" alt="Foto de ${usuario.nickname}">
                <p>${usuario.nickname}</p>
            </a>
            </div>
`
}
/**
 - Esta funcion nos ayuda a generar las tarjetas de las reseñas que hizo un usuario
 - y esas reseñas se muestran en su perfil
 - @param resena recibe la reseña
 - @returns {string} cadena html de la tarjeta
 */
export function tarjetaResenaPerfil(resena) {
    return `
        <a href="lugar.html?id=${resena.lugarId}" style="display: block; margin-bottom: 16px;">
            <article class="tarjetaAndre reseniaPerfil" style="padding: 20px;">
                <div class="articuloCabeza">
                    <h2>${resena.nombreLugar}</h2>
                    <p>${resena.fecha}</p>
                </div>
                <p>${resena.texto}</p>
            </article>
        </a>
    `;
}


/**
 - Esta funcion nos ayuda a generar un espacio en el cual se muestra que
 - el perfil esta vacio
 - @returns {string}
 - @constructor
 */
export const PerfilVacio = () => `
    <div class="contenidoVacio">
        <img src="../recursos/icons/vacio.png" alt="Sin contenido">
        <p>Aún no hay nada por aquí.</p>
    </div>
`;

export function renderizarHeader({paginaActiva = "", mostrarFiltros = true} = {}) {
    const data = obtenerUsuario();
    const usuario = data?.usuario ?? data;
    const idUsuario = usuario?.id ?? usuario?._id ?? usuario?.idUsuario;

    const urlPerfil = idUsuario
        ? `perfil.html?id=${encodeURIComponent(idUsuario)}`
        : "perfil.html";

    return `
        <div class="version-desktop">
            <img src="../recursos/imgs/imgFeedDesktop.png" class="fondo-img-desktop" alt="Fondo">
            <div class="contenido-header-desktop">
                <div class="header-top-desktop">
                    <a class="logo-desktop" href="./Feed-principal-usuario.html">
                        <img src="../recursos/icons/titulo.png" alt="logo obregon dice">
                    </a>

                    <div class="buscador-desktop">
                        <input type="text" id="input-buscador" placeholder="Busca cosas de tu interés">
                        <button class="btn-lupa-desktop" id="btn-buscar">
                            <img src="../recursos/icons/lupa.png" alt="buscar">
                        </button>
                    </div>

                    <nav class="links-desktop">
                        <a href="./Feed-principal-usuario.html" class="interactuable ${paginaActiva === 'inicio' ? 'activa' : ''}">Inicio</a>
                        <a href="./Mi-feed.html" class="interactuable ${paginaActiva === 'mi-feed' ? 'activa' : ''}">Mi feed</a>
                        <a class="interactuable" id="logout">Cerrar sesión</a>
                        <a href="${urlPerfil}" class="btn-cuenta" id="btn-cuenta">Cuenta</a>
                    </nav>
                </div>

                ${mostrarFiltros ? `
                <div class="pestanas-desktop">
                    <a href="#" class="activa" id="pestana-lugares">Lugares</a>
                    <a href="#" class="interactuable" id="pestana-usuarios">Usuarios</a>
                </div>

                <div class="filtros-desktop">
                    <div class="categorias-desktop">
                        <label><input type="checkbox" name="opcion-desktop" value="1"> Gastronomia</label>
                        <label><input type="checkbox" name="opcion-desktop" value="2"> Naturaleza</label>
                        <label><input type="checkbox" name="opcion-desktop" value="3"> Cafe</label>
                    </div>

                    <div class="calificacion-desktop">
                        <span>Calificación</span>
                        <div class="fuegos-desktop">
                            <img src="../recursos/icons/fueguito.png" alt="fuego_1">
                            <img src="../recursos/icons/fueguito.png" alt="fuego_2">
                            <img src="../recursos/icons/fueguito.png" alt="fuego_3">
                            <img src="../recursos/icons/fueguito.png" alt="fuego_4">
                            <img src="../recursos/icons/fueguito.png" alt="fuego_5">
                        </div>
                    </div>
                </div>
                ` : ""}
            </div>
        </div>

        <div class="version-movil">
            <a class="logo-movil" href="./Feed-principal-usuario.html">
                <img src="../recursos/icons/isotipo.png" alt="logo obregon dice">
            </a>

            <nav class="nav-movil">
                <div class="buscador">
                    <a class="lupa">
                        <img src="../recursos/icons/lupa.png" alt="lupa buscadora">
                    </a>
                    <input type="text" id="barra-busqueda" placeholder="Busca tu lugar de preferencia">
                </div>

                ${mostrarFiltros ? `
                <div class="filtros">
                    <div class="categorias">
                        <input type="checkbox" id="menu-desplegable" class="desplegar">
                        <label for="menu-desplegable" class="boton-desplegado">Categorias ▼</label>

                        <div class="opciones">
                            <label><input type="checkbox" name="opcion" value="1"> Gastronomia</label>
                            <label><input type="checkbox" name="opcion" value="2"> Naturaleza</label>
                            <label><input type="checkbox" name="opcion" value="3"> Cafe</label>
                        </div>
                    </div>

                    <div class="calificacion">
                        <img src="../recursos/icons/fueguito.png" alt="fuego_1">
                        <img src="../recursos/icons/fueguito.png" alt="fuego_2">
                        <img src="../recursos/icons/fueguito.png" alt="fuego_3">
                        <img src="../recursos/icons/fueguito.png" alt="fuego_4">
                        <img src="../recursos/icons/fueguito.png" alt="fuego_5">
                    </div>
                </div>

                <div class="botones">
                    <button id="boton-filtro-lugar">Lugares</button>
                    <button id="boton-filtro-usuario">Usuarios</button>
                </div>
                ` : ""}
            </nav>
        </div>
    `;
}