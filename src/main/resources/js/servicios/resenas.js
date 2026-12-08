import {peticion} from "./cliente-http.js";

const RUTA_BASE = "/resenas";

export async function consultarResenas() {
    return peticion(RUTA_BASE);
}

/**
 * Consulta las reseñas activas de un lugar
 * (el endpoint esta en el controller de lugares: /lugares/{id}/resenas)
 */
export async function consultarResenasLugar(idLugar) {
    if (!idLugar) {
        throw new Error("El ID del lugar es obligatorio para consultar sus reseñas.");
    }

    return peticion(`/lugares/${idLugar}/resenas`);
}


export async function crearResena(resenaData) {
    return peticion(RUTA_BASE, {
        metodo: "POST",
        cuerpo: resenaData
    });
}

export async function consultarFeed() {
    return peticion(`${RUTA_BASE}/feed`);
}

export async function eliminarResena(id) {
    if (!id) {
        throw new Error("El ID de la reseña es obligatorio para eliminarla.");
    }

    return peticion(`${RUTA_BASE}/${id}`, {
        metodo: "DELETE"
    });
}