/**
 *
 */


import {registrarUsuario} from "../servicios/autenticacion.js";

//  VARIABLES PARA COMPARTIR REFERENCIA CON UN MODELOD EL HTML
const formulario = document.getElementById('form-registro');
const campoPseudonimo = document.getElementById('txt-pseudonimo');
const campoNombres = document.getElementById('txt-nombres');
const campoApellidos = document.getElementById('txt-apellidos');
const campoCorreo = document.getElementById('txt-correo');
const campoContrasenia = document.getElementById('txt-contrasenia');
const campoConfContrasenia = document.getElementById('txt-confirmar-contrasenia');
const campoFecha = document.getElementById('txt-fecha');
const btnRegistrarse = document.getElementById('btn-registrarse');


document.addEventListener('DOMContentLoaded', () => {

    formulario.addEventListener('submit', manejarRegistro);
})


async function manejarRegistro(evento){
    evento.preventDefault();
    // json de los datos
    const datosUsuario = {
        nickname: campoPseudonimo.value.trim(),
        nombres: campoNombres.value.trim(),
        apellidos: campoApellidos.value.trim(),
        correo: campoCorreo.value.trim(),
        contrasenia: campoContrasenia.value.trim(),
        confirmarContrasenia: campoConfContrasenia.value.trim(),
        fechaNacimiento: campoFecha.value,
    }
    // comprobar si no son iguales
    if(datosUsuario.contrasenia !== datosUsuario.confirmarContrasenia){
        window.alert('no coindicen las contraseñas');
        return;
    }

    // cambiar el estado para que no spamee el click
    btnRegistrarse.disabled = true;
    btnRegistrarse.textContent = 'Registrando...'; // que se vea freson jeje

    try{
        const respuesta = await registrarUsuario(datosUsuario);
        if(respuesta){
            window.location.href = 'inicio-sesion.html';
        }
    }catch (error) {
        window.alert(error.message);
    } finally {
        btnRegistrarse.disabled = false;
        btnRegistrarse.textContent = 'Registrarse';
    }
}

