import {cerrarSesion, exigirSesion, obtenerUsuario} from "../sesion.js";
import {PerfilVacio, tarjetaUsuario, tarjetaResenaPerfil, renderizarHeader} from "../templates.js";
import {obtenerPerfil, obtenerSeguidores, obtenerSeguidos, seguir, dejarDeSeguir, obtenerResenasUsuario} from "../servicios/usuarios.js";
import {logout} from "../config.js";
//Variables para guardar el perfil que se esta viendo
let idPerfil;
let esPerfilPropios;
let loSigoActual;

//Estos son los elementos que estan en el perfil
const perfilFoto = document.getElementById("perfil-foto");
const perfilNombre = document.getElementById("perfil-nombre");
const perfilBio = document.getElementById("perfil-bio");
const perfilNumResenas = document.getElementById("perfil-num-resenas");
const perfilNumSeguidores = document.getElementById("perfil-num-seguidores");
const perfilNumSeguidos = document.getElementById("perfil-num-seguidos");
const botonesSeguir = document.querySelectorAll(".apareceEscritorio, .apareceMovil");

// Pestañas y el contenedor de abajo
const tabResenas = document.getElementById("tab-resenas");
const tabSeguidores = document.getElementById("tab-seguidores");
const tabSeguidos = document.getElementById("tab-seguidos");
const tituloInferior = document.getElementById("titulo-inferior");
const contenedorInferior = document.getElementById("contenedor-inferior");

//Aqui cuando carga la pagina se revisa la sesion, y se toma el id del perfil y conecta los eventos
document.addEventListener("DOMContentLoaded", async () => {
    exigirSesion();
    const usuarioEnSesion = obtenerUsuario();
    idPerfil = new URLSearchParams(window.location.search).get("id");
    if (!idPerfil) {
        idPerfil = usuarioEnSesion?.id;
    }
    if (!idPerfil) {
        return;
    }

    // Inyecta el header
    const header = document.getElementById("main-header");
    if (header) {
        header.innerHTML = renderizarHeader({});
    }

    const logout = document.getElementById("logout");
    // para el cierre de sesión
    if (logout) {
        logout.addEventListener("click", () => {
            cerrarSesion();
        });
    }

    await cargarPerfil();
    await cargarResenas();

    tabResenas.addEventListener("click", (evento) => {
        evento.preventDefault();
        cargarResenas();
    });

    tabSeguidores.addEventListener("click", (evento) => {
        evento.preventDefault();
        cargarSeguidores();
    });

    tabSeguidos.addEventListener("click", (evento) => {
        evento.preventDefault();
        cargarSeguidos();
    });

    botonesSeguir.forEach((boton) => {
        boton.addEventListener("click", manejarSeguirPerfil);
    });

    contenedorInferior.addEventListener("click", manejarSeguirLista);



});

/**
 * Esta funcion nos ayuda a traer los datos del perfil desde el servidor
 * y mostrarlos
 * @returns {Promise<void>}
 */
async function cargarPerfil() {
    try {
        const perfil = await obtenerPerfil(idPerfil);

        perfilFoto.src = perfil.fotoPerfil || "../recursos/imgs/pfp_default.jpg";
        perfilNombre.textContent = `@${perfil.nickname}`;
        perfilBio.textContent = perfil.descripcion || "Sin descripción";
        perfilNumResenas.textContent = perfil.totalResenas;
        perfilNumSeguidores.textContent = perfil.totalSeguidores;
        perfilNumSeguidos.textContent = perfil.totalSeguidos;

        esPerfilPropios = perfil.esPropio;
        loSigoActual = perfil.siguiendo;

        botonesSeguir.forEach((boton) => {
            if (esPerfilPropios) {
                boton.textContent = "Editar perfil";
                boton.classList.remove("btn-siguiendo");
            } else if (loSigoActual) {
                boton.textContent = "Dejar de seguir";
                boton.classList.add("btn-siguiendo");
            } else {
                boton.textContent = "Seguir";
                boton.classList.remove("btn-siguiendo");
            }
        });
    } catch (error) {
        console.error("Error al cargar el perfil:", error);
    }
}

/**
 * Esta funcion nos ayuda a consultar las reseñas que tiene el usuario
 * y mostrarlas abajo del perfil
 * @returns {Promise<void>}
 */
async function cargarResenas() {
    tituloInferior.textContent = "Reseñas";
    try {
        const resenas = await obtenerResenasUsuario(idPerfil);
        contenedorInferior.innerHTML = resenas.length
            ? resenas.map(tarjetaResenaPerfil).join("")
            : PerfilVacio();
    } catch (error) {
        console.error("Error al cargar reseñas:", error);
    }
}


/**
 * Esta funcion nos ayuda a traer la lista de seguidores del usuario y
 * mostrarlas en tarjetas cada uno
 * @returns {Promise<void>}
 */
async function cargarSeguidores() {
    tituloInferior.textContent = "Seguidores";
    try {
        const seguidores = await obtenerSeguidores(idPerfil);
        contenedorInferior.innerHTML = seguidores.length
            ? seguidores.map(tarjetaUsuario).join("")
            : PerfilVacio();
    } catch (error) {
        console.error("Error al cargar seguidores:", error);
    }
}

/**
 * Esta funcion nos ayuda a obtener las personas que sigue el usuario
 * y las muestra
 * @returns {Promise<void>}
 */
async function cargarSeguidos() {
    tituloInferior.textContent = "Seguidos";
    try {
        const seguidos = await obtenerSeguidos(idPerfil);
        contenedorInferior.innerHTML = seguidos.length
            ? seguidos.map(tarjetaUsuario).join("")
            : PerfilVacio();
    } catch (error) {
        console.error("Error al cargar seguidos:", error);
    }
}

/**
 * Esta funcion es la que maneja el boton que tiene el perfil
 * y aqui se maneja, si es su propio perfil es para editar si es de otra persona
 * la puede seguir o quitar de seguir
 * @returns {Promise<void>}
 */
async function manejarSeguirPerfil() {
    if (esPerfilPropios) {
        window.location.href = "./editar-perfil.html";
        return;
    }

    try {
        let seguidoresActuales = Number(perfilNumSeguidores.textContent);

        if (loSigoActual) {
            await dejarDeSeguir(idPerfil);
            loSigoActual = false;
            seguidoresActuales--;
        } else {
            await seguir(idPerfil);
            loSigoActual = true;
            seguidoresActuales++;
        }

        perfilNumSeguidores.textContent = seguidoresActuales;

        botonesSeguir.forEach((boton) => {
            boton.textContent = loSigoActual ? "Dejar de seguir" : "Seguir";
            boton.classList.toggle("btn-siguiendo", loSigoActual);
        });
    } catch (error) {
        console.error("Error al actualizar seguimiento:", error);
    }
}

/**
 * Esta funcion sirve para seguir o dejar de seguir a los usuarios que aparecen
 * en la lista de seguidores o seguidos
 * @param evento
 * @returns {Promise<void>}
 */
async function manejarSeguirLista(evento) {
    const boton = evento.target.closest(".btn-seguir-usuario");
    if (!boton) return;

    const idUsuario = boton.dataset.id;
    const yaLoSigo = boton.classList.contains("btn-siguiendo");

    try {
        if (yaLoSigo) {
            await dejarDeSeguir(idUsuario);
            boton.textContent = "Seguir";
            boton.classList.remove("btn-siguiendo");
        } else {
            await seguir(idUsuario);
            boton.textContent = "Dejar de seguir";
            boton.classList.add("btn-siguiendo");
        }
    } catch (error) {
        console.error("Error al seguir/dejar de seguir en la lista:", error);
    }
}