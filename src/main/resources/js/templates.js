/**
 * Este javascript es para cuando se necesiten inyectar elementos el html
 */


/**
 * Estas tarjetas se van a cargar en el el feed principal en el articulo llamado
 * contenedor-tarjetas-lugares
 * @param lugar
 * @returns {string}
 */
export const tarjetaLugar = (lugar) => `
        <article class="tarjeta" data-id="${lugar.id}">
            <h3>${lugar.nombre}</h3>
            <div class="calificacion-tarjeta">
                <img src="../recursos/icons/fueguito.png" alt="fuego_1">
                <img src="../recursos/icons/fueguito.png" alt="fuego_2">
                <img src="../recursos/icons/fueguito.png" alt="fuego_3">
                <img src="../recursos/icons/fuego-apagado.png" alt="fuego_4">
                <img src="../recursos/icons/fuego-apagado.png" alt="fuego_5">
                <h3 class="numero-resenas">${lugar.calificacionPromedio}</h3>
            </div>

            <img src="../recursos/imgs/${lugar.imagenUrl}" alt="${lugar.nombre}">
        </article>
`;


/** Mensaje cuando el buscador no encuentra nada. */
export const NoResultado = () => `
    <div class="loader">Al parecer los lugares son el one piece... no hemos encontrado nada</div>
`;

console.log("mi-feed.js cargado");

// Meses
const MESES_FEED = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];

// La cantidad de fuegos que salen para calificar
const MAXIMO_FUEGOS = 5;

/**
 * Escapa el HTML
 *
 * @param texto
 * @returns {string}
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
 * Da formato a la fecha de la reseña
 *
 * @param fecha de la reseña, en formato ISO o timestamp
 *
 * @return fecha con el formato para mostrar
 */
function formatearFechaFeed(fecha) {
    const esSoloFecha = typeof fecha === "string" && fecha.length === 10;
    const objetoFecha = new Date(esSoloFecha ? `${fecha}T00:00:00` : fecha);
    const mes = MESES_FEED[objetoFecha.getMonth()];

    return `${objetoFecha.getDate()}, ${mes} ${objetoFecha.getFullYear()}`;
}

/**
 * Dibuja los íconos de fuego según si están apagados o prendidos
 *
 * @param calificacion valor de 0 a 5
 *
 * @return cadena HTML con los iconos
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
 * Genera el HTML de la tarjeta de una reseña en el feed: usuario, calificación,
 * nombre del lugar, fecha, foto del lugar y comentario. Toda la tarjeta
 * es un enlace a la página del lugar
 *
 * @param resena de la tarjeta
 *
 * @return HTML de la tarjeta
 */
export function tarjetaResenaFeed(resena) {
    const usuario = escaparHtml(resena.usuario);
    const foto = escaparHtml(resena.fotoPerfil);
    const nombreLugar = escaparHtml(resena.nombreLugar);
    const fotoLugar = escaparHtml(resena.fotoLugar);
    const comentario = escaparHtml(resena.comentario);

    // Hace los fuewgos
    const fuegos = fuegosCalificacion(resena.calificacion);
    const fecha = formatearFechaFeed(resena.fecha);
    const enlaceLugar = `lugar.html?id=${encodeURIComponent(resena.idLugar)}`;

    // Regresa el valor
    return `
        <a href="${enlaceLugar}">
            <article class="tarjeta-feed">
                <div class="header-tarjeta-feed">
                    <img src="${foto}" class="foto-perfil-tarjeta" alt="foto de perfil de ${usuario}">
                    <h2>@${usuario}</h2>
                    <div class="calificacion-tarjeta">
                        ${fuegos}
                    </div>
                </div>

                <div class="nombre-fecha-tarjeta">
                    <h3>${nombreLugar}</h3>
                    <h3>${fecha}</h3>
                </div>

                <img src="${fotoLugar}" class="foto-lugar-tarjeta" alt="foto de ${nombreLugar}">
                <p>${comentario}</p>
            </article>
        </a>
    `;
}