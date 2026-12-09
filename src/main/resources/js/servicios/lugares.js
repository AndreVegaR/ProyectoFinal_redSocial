/**
 * lo mismo, los servicios tienen la función de ser los que armen
 * la petición para lugares
 */

import {peticion} from "./cliente-http.js";

export async function obtenerLugares(busqueda = '', categoriaId = '', calificacion = '') {

    const parametros = new URLSearchParams();

    // aplicacción de filtros
    if(busqueda){
        parametros.append("busqueda", busqueda);
    }

    if(categoriaId){
        parametros.append("categoriaId", categoriaId);
    }

    if(calificacion){
        parametros.append("calificacion", calificacion);
    }

    const consulta = parametros.toString();
    return peticion(`/lugares${consulta ? '?' + consulta: ''}`);
}


/**
 * Consulta la información de un lugar en específico
 *
 * @param id del lugar a consultar
 *
 * @return lugar con su información
 */
export async function obtenerLugar(id){
    if(!id){
        throw new Error("El ID del lugar es obligatorio para consultarlo.");
    }
    return peticion(`/lugares/${encodeURIComponent(id)}`);
}
