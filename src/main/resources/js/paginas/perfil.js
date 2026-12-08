import {exigirSesion} from "../sesion.js";
import {NoResultado, tarjetaUsuario,tarjetaResenaPerfil} from "../templates.js";
import {obtenerPerfil, obtenerSeguidores,obtenerSeguidos,seguir,dejarDeSeguir,obtenerResenasUsuario} from "../servicios/usuarios.js";

let idPerfil;
let esPerfilPropios;
let loSigoActual;

const perfilFoto = document.getElementById("perfil-foto");
const perfilNombre = document.getElementById("perfil-nombre");
const perfilBio = document.getElementById("perfil-bio");
const perfilNumResenas = document.getElementById("perfil-num-resenas");
const perfilNumSeguidores = document.getElementById("perfil-num-seguidores");
const perfilNumSeguidos = document.getElementById("perfil-num-seguidos");
const botonesSeguir = document.querySelectorAll(".apareceEscritorio, .apareceMovil");
const tabResenas = document.getElementById("tab-resenas");
const tabSeguidores = document.getElementById("tab-seguidores");
const tabSeguidos = document.getElementById("tab-seguidos");
const tituloInferior = document.getElementById("titulo-inferior");
const contenedorInferior = document.getElementById("contenedor-inferior");

document.addEventListener("DOMContentLoaded", async () => {
    exigirSesion();

    idPerfil = new URLSearchParams(window.location.search).get("id");
    if (!idPerfil) {
        return;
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

async function cargarPerfil(){
    try{
        const perfil = await obtenerPerfil(idPerfil);

        perfilFoto.src = perfil.fotoPerfil || "../recursos/imgs/pfp_brian.png";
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

async function cargarResenas() {
    tituloInferior.textContent = "Reseñas";
    try {
        const resenas = await obtenerResenasUsuario(idPerfil);
        contenedorInferior.innerHTML = resenas.length
            ? resenas.map(tarjetaResenaPerfil).join("")
            : NoResultado();
    } catch (error) {
        console.error("Error al cargar reseñas:", error);
    }
}

async function cargarSeguidores() {
    tituloInferior.textContent = "Seguidores";
    try {
        const seguidores = await obtenerSeguidores(idPerfil);
        contenedorInferior.innerHTML = seguidores.length
            ? seguidores.map(tarjetaUsuario).join("")
            : NoResultado();
    } catch (error) {
        console.error("Error al cargar seguidores:", error);
    }
}

async function cargarSeguidos() {
    tituloInferior.textContent = "Seguidos";
    try {
        const seguidos = await obtenerSeguidos(idPerfil);
        contenedorInferior.innerHTML = seguidos.length
            ? seguidos.map(tarjetaUsuario).join("")
            : NoResultado();
    } catch (error) {
        console.error("Error al cargar seguidos:", error);
    }
}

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

async function manejarSeguirLista(e) {
    const boton = e.target.closest(".btn-seguir-usuario");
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