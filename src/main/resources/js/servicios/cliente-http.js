/**
 - Este módulo tiene la intención de ser el que usa fetch
 - o sea, es el que hará la petición, si es protegida, mete el token
 - valida estados del token, pa no estar repitiendo los servicios
 */

import {API_URL} from '../config.js';
import {obtenerToken, cerrarSesion} from '../sesion.js';


/**
 - Como el backend arroja ya sea errorDTo o del jwtFilter,
 - la intención de este método es que le mande el mensaje de error
 - al cliente
 - @param datosError es el errorDTO
 - @param mensaje es el error del jwt
 */
function mensajeError(datosError, mensaje){

    // si no tiene nada, entonces arroja el mensaje de error
    if(!datosError){
        return mensaje;
    }

    // pregunta si el json tiene alguna propiedad de error
    if(datosError.error){
        return datosError.error;
    }

    if(datosError.detalles && datosError.detalles.length > 0){
        return datosError.detalles.join('.');
    }

    return datosError.mensaje || mensaje;
}


/**
 - método para hacer peticiones o bn request al bacckend
 - @param ruta
 - @param param1
 - @param param1.metodo
 - @param param1.cuerpo
 - @param param1.protegida
 - @returns {Promise<void>}
 */
export async function peticion(
    ruta,
    {// valores por defeccto
        metodo = 'GET',
        cuerpo = null,
        protegida = true
    } = {}){


    // Esto es pa las imágenes
    const esFormData = cuerpo instanceof FormData;
    const headers = {};

    // Si no es imagen, le pone el content type normal
    if (!esFormData) {
        headers['content-type'] = 'application/json';
    }

    // si es protegida, le pone el token a la cabecera y el backend luego
    // va a validar de quién es
    if(protegida){
        headers['authorization'] = `Bearer ${obtenerToken()}`;
    }

    // para usarse fuera del try
    let respuesta;

    try{
        respuesta = await fetch(`${API_URL}${ruta}`, {
            method: metodo,
            headers,
            body: cuerpo ? (esFormData ? cuerpo : JSON.stringify(cuerpo)) : null,
        });
    }catch(error){
        throw new Error("No se pudo conectar al server.")
    }

    // valida si la ruta está protegida
    // y el estado del token, si ya no es válido, pues la cierra
    if(respuesta.status === 401 && protegida){
        cerrarSesion();
        throw new Error("Sesión expirada");
    }

    // si no es válido el json
    // el status 204 es un ok pero sin cuerpo, esto por ejemplo cuando se hace el delete
    // si sí hay ccuerpo, pausa y convierte a json la respuesta el catch es por si truena
    const datos = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);

    // si la respuesta no es okei, arrojar error
    if (!respuesta.ok) {
        throw new Error(mensajeError(datos, 'Ocurrió un error'));
    }
    // regresar el json
    return datos;
}