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
