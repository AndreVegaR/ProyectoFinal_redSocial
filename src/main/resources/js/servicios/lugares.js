/**
 * lo mismo, los servicios tienen la función de ser los que armen
 * la petición para luagares
 */

import {peticion} from "./cliente-http.js";

export async function obtenerLugares(busqueda = '', categoriaId = ''){

    const parametros = new URLSearchParams();

    // aplicacción de filtros
    if(busqueda){
        parametros.append("busqueda", busqueda);
    }

    if(categoriaId){
        parametros.append("categoriaId", categoriaId);
    }

    const consulta = parametros.toString();
    return peticion(`/lugares${consulta ? '?' + consulta: ''}`);
}
