import { peticion } from "./cliente-http.js";

const RUTA_BASE = "/api/resenas";

export async function consultarResenas() {
    return peticion(RUTA_BASE);
}

export async function crearResena(resenaData) {
    return peticion(RUTA_BASE, {
        method: "POST",
        body: JSON.stringify(resenaData)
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
        method: "DELETE"
    });
}