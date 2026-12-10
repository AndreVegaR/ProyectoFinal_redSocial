/**
 * Este js es mas que nada para que tenga elemento que configuren "globalmente" por así decirlo
 * y reutilizar lógica
 * @type {string}
 */
import {cerrarSesion} from "./sesion.js";
// VARIABLE QUE SE PUEDE EXPORTAR A OTROS MÓDULOS Y EVITAR REESCRIBIR
export const API_URL = "http://localhost:8080/api";

export const IMG_URL = "http://localhost:8080/imagenes";

export const logout = document.getElementById('logout');

