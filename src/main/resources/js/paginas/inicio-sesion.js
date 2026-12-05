/**
 * aqui se encargará de las interacciones, la parte del dom
 * de la pagina inicio-ssesion
 */


import {iniciarSesion} from '../servicios/autenticacion.js';
import {guardarSesion, hayToken} from '../sesion.js';


const formulario = document.getElementById('form-login');
const campoCorreo = document.getElementById('txt-correo');
const campoContrasenia = document.getElementById('txt-contrasenia');
const botonIngresar = document.getElementById('btn-ingresar');


document.addEventListener('DOMContentLoaded', () => {
    if(hayToken()){
        window.location.href = "Feed-principal-usuario.html";
        return;
    }

    formulario.addEventListener('submit', manejarLogin);
})

async function manejarLogin(evento){
    evento.preventDefault();

    const credenciales = {
        correo: campoCorreo.value.trim(),
        contrasenia: campoContrasenia.value,
    };

    botonIngresar.disabled = true;
    botonIngresar.textContent = "Procesando";

    try {
        const respuesta = await iniciarSesion(credenciales);
        guardarSesion(respuesta.token, respuesta.usuario);
        window.location.href = 'Feed-principal-usuario.html';
    } catch (error) {
        window.alert(error.message);
    } finally {
        botonIngresar.disabled = false;
        botonIngresar.textContent = 'Ingresar';
    }
}