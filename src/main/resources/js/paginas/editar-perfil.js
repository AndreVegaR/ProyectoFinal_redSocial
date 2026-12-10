import {obtenerPerfil, actualizarPerfil} from "../servicios/usuarios.js";
import {exigirSesion, obtenerUsuario, guardarSesion, obtenerToken} from "../sesion.js";

// campos del formulario
const campoNickname = document.getElementById("txt-pseudonimo");
const campoNombres = document.getElementById("txt-nombres");
const campoApellidos = document.getElementById("txt-apellidos");
const campoDescripcion = document.getElementById("comentarios");
const campoFoto = document.getElementById("imagen-actualizar");
const botonActualizar = document.getElementById("boton-actualizar");
const campoImagen = document.getElementById("imagen-actualizar");

// perfil que regresa el backend
let perfil;

// usuario guardado en localStorage al iniciar sesión
let usuario;

document.addEventListener("DOMContentLoaded", iniciarPagina);

async function iniciarPagina() {
    exigirSesion();

    usuario = obtenerUsuario();

    if (!usuario) {
        window.alert("Inicia sesión para editar tu perfil");
        window.location.href = "inicio-sesion.html";
        return;
    }

    // conecta el botón con la función que guarda
    botonActualizar.addEventListener("click", editarPerfil);

    await cargarPerfil();
}

/** Pide el perfil y llena el formulario */
async function cargarPerfil() {
    try {
        perfil = await obtenerPerfil(usuario.id);
        pintarFormulario();
    } catch (error) {
        window.alert(error.message);
    }
}

/**
 * Llena los campos con los datos actuales.
 * nickname y descripcion vienen del perfil,
 * nombres y apellidos vienen del usuario de la sesión porque
 * PerfilResponseDTO no los trae.
 */
function pintarFormulario() {
    campoNickname.value = perfil.nickname;
    campoNombres.value = usuario.nombres ?? "";
    campoApellidos.value = usuario.apellidos ?? "";
    campoDescripcion.value = perfil.descripcion ?? "";
}

/** Toma lo que escribió el usuario, lo valida y lo manda al backend */
async function editarPerfil() {
    const nickname = campoNickname.value.trim();
    const nombres = campoNombres.value.trim();
    const apellidos = campoApellidos.value.trim();
    const descripcion = campoDescripcion.value.trim();
    const archivoImagen = campoImagen.files[0];

    if (nickname.length < 2 || nombres.length < 2 || apellidos.length < 2) {
        window.alert("Nombre de usuario, nombres y apellidos deben tener al menos 2 caracteres.");
        return;
    }

    // Usa formdata para la iamgen
    const formData = new FormData();
    formData.append("nickname", nickname);
    formData.append("nombres", nombres);
    formData.append("apellidos", apellidos);
    formData.append("descripcion", descripcion);

    if (archivoImagen) {
        formData.append("archivoImagen", archivoImagen);
    }

    cambiarEstadoBoton(true);

    try {
        const usuarioActualizado = await actualizarPerfil(usuario.id, formData);

        // Actualiza localStorage incluyendo la nueva fotoPerfil que devuelva el backend
        guardarSesion(obtenerToken(), {
            ...usuario,
            nickname: nickname,
            nombres: nombres,
            apellidos: apellidos,
            descripcion: descripcion,
            fotoPerfil: usuarioActualizado?.fotoPerfil ?? usuario.fotoPerfil
        });

        window.location.href = "perfil.html";
    } catch (error) {
        window.alert(error.message);
    } finally {
        cambiarEstadoBoton(false);
    }
}

/**
 * Desactiva el botón mientras se guarda para que no se mande dos veces
 */
function cambiarEstadoBoton(actualizando) {
    botonActualizar.disabled = actualizando;
    botonActualizar.textContent = actualizando ? "Actualizando..." : "Actualizar";
}