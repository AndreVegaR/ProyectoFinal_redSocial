/**
 * Este módulo centraliza aquellas funciones referentes a el local storage
 * está todo lo referente a la autenticaciopn.
 *
 * Puede parecer que los metodos del token son redundantes pero es
 * por nuestro bien, para que en la lectura sea sempántico y con
 * el puro nombre saber lo que hacen, no los borren porfa xd
 */

// CLAVES ESTÁTICAS GUARDAN LAS CLAVES PARA METERLOS AL LOCAL STORAGE
const CLAVE_TOKEN = 'token';
const CLAVE_USUARIO = 'usuario';

/**
 * Guarda el token y el usuario al local storage para tener activa la
 * sesión
 * @param token el token del wey
 * @param usuario el usuario que está relacionado a ese token, nosotros pues
 */
export function guardarSesion(token, usuario){
    localStorage.setItem(CLAVE_TOKEN, token);
    localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
}

/**
 * recupera el token para que se autentifique en los endpoints que sea
 * necesario
 * @returns {string}
 */
export function obtenerToken(){
    return localStorage.getItem(CLAVE_TOKEN);
}

/**
 * Obtener usuario, pero se tiene que deserializar, por eso el parsee
 * @returns {any|null}
 */
export function obtenerUsuario(){
    const datosUsuario = localStorage.getItem(CLAVE_USUARIO);
    return datosUsuario ? JSON.parse(datosUsuario) : null;
}

/**
 * Funciona solo para confirmar si hay sesión activa, así ya no
 * muestro el token en todos lados
 * @returns {boolean}
 */
export function hayToken(){
    return obtenerToken() !== null;
}

/**
 * Elimina la credenciald e autenticacion
 */
export function cerrarSesion(){
    localStorage.removeItem(CLAVE_TOKEN);
    localStorage.removeItem(CLAVE_USUARIO);
    // No me complique y lo mandé a inicio de sesión, si quieren
    // nomas cambienlo para que haga reload
    window.location.href = "inicio-sesion.html";
}

/**
 * Para que cada que se ingrese an endpoint restringido
 */
export function exigirSesion(){
    if(!hayToken()){
        window.location.href = "inicio-sesion.html";
    }
}

