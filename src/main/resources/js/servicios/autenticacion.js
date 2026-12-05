/**
 * La finalidad de este módulo es almacenar las funciones
 * que manden o recviban información con la api, nomas arma
 * la llamada a la funcion de peticion de cliente-http
 * otra cosa, aqui solo va lo que tiene que evr con autentificarse
 * en nuestro caso solo iniciar y registrarse
 */

import {peticion} from './cliente-http.js';

/**
 *
 * @param credenciales es el logindto en json
 */
export function iniciarSesion(credenciales){
    return peticion(
        '/sesiones',
        {
            metodo: "POST",
            cuerpo: credenciales,
            protegida: false
        }
    )
}

/**
 *
 * @param datosUsuario son lsod atos de registro ejn jsion
 * @returns {Promise<void>}
 */
export function registrarUsuario(datosUsuario){
    return peticion(
        '/usuarios',
        {
            metodo: "POST",
            cuerpo: datosUsuario,
            protegida: false
        }
    )
}