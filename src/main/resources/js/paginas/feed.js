/**
 *
 */
import {exigirSesion, cerrarSesion} from "../sesion.js";
import {obtenerLugares} from "../servicios/lugares.js";
import {NoResultado, tarjetaLugar, renderizarHeader, tarjetaUsuarioBuscador} from "../templates.js";
import {obtenerUsuarios} from "../servicios/usuarios.js";
import {logout} from "../config.js";

// variable que funcionará para obtener los lugares
let listaLugares;
let busquedaActual = "";
let categoriaIdActual = "";
let perfiles;

// extrer la misma referencia en variables
let contenedorLugares = document.getElementById("contenedor-tarjetas-lugares");

// Estos elementos los dibuja renderizarHeader(), como no existen en este punto
// se eja solo la variable
let obtenerCalificacion = [];
let buscadorDesktop = null;
let btnBuscarDesktop = null;
let buscadorMovil = null;
let categoriasDesktop = [];
let categoriasMovil = [];


// PARA FILTRAR LA BSUQUEDA POR USUARIO
let modoBusquedaUsuarios = false;

// variable para obtener la calificacion que seleccionaron
let calificacionSeleccionada = 0;

// en este caso como se va a cargar al meterme a esta pagina, al documento le agrego al even lsitener

document.addEventListener("DOMContentLoaded", async () => {

    // Reemplazar el contenido del header por los templates de header
    const header = document.getElementById("main-header");

    if (header) {
        header.innerHTML = renderizarHeader({
            paginaActiva: "inicio",
            mostrarFiltros: true
        });
    }

    // Ahora que el header ya existe en el DOM, se buscan esos elementos
    buscadorDesktop = document.getElementById("input-buscador");
    btnBuscarDesktop = document.getElementById("btn-buscar");
    buscadorMovil = document.getElementById("barra-busqueda");
    categoriasDesktop = document.querySelectorAll('.categorias-desktop input[type="checkbox"]');
    categoriasMovil = document.querySelectorAll('.opciones input[name="opcion"]');
    obtenerCalificacion = document.querySelectorAll(".calificacion, .fuegos-desktop");
    const logout = document.getElementById("logout");

    exigirSesion();

    // FILTRO POR USUARIOS

    document.querySelectorAll("#boton-filtro-usuario, #pestana-usuarios") //
        .forEach((boton) => {
            boton.addEventListener("click", (evento) => {
                evento.preventDefault();   // en desktop son <a href="#">, evita que salte arriba
                cambiarModo(true);
            });
        });

    // FILTRO POR LUGAR

    document.querySelectorAll("#boton-filtro-lugar, #pestana-lugares")
        .forEach((boton) => {
            boton.addEventListener("click", (evento) => {
                evento.preventDefault();
                cambiarModo(false);
            });
        });

    // poner en espera hasta que obtenga los datos
    await cargarResultados();

    // 1. Aquí va el listener, y le pasamos tarjeta.dataset.id
    contenedorLugares.addEventListener("click", (evento) => {

        // en modo usuarios las tarjetas no llevan a lugar.html
        if (modoBusquedaUsuarios) return;

        const tarjeta = evento.target.closest('.tarjeta');
        if (tarjeta) {
            verDetallesLugar(tarjeta.dataset.id);
        }

    });

    //Aqui van los listeners de los buscadores de movil y desktop y guardamos el texto para filtrar
    if (btnBuscarDesktop && buscadorDesktop) {

        //Aqui es cuando se le da click a buscar
        btnBuscarDesktop.addEventListener("click", () => {
            busquedaActual = buscadorDesktop.value.trim();

            cargarResultados();

        });

        //Aqui es cuando das enter o borras lo que estabas escribiendo en desktop
        // El keyup nos ayuda a actualizar el texto y la busqueda en tiempo real
        buscadorDesktop.addEventListener("keyup", (evento) => {

            if (evento.key === "Enter" || buscadorDesktop.value.trim() === "") {
                busquedaActual = buscadorDesktop.value.trim();
                cargarResultados();
            }
        });
    }

    //Aqui es cuando das enter o borras lo que estabas escribiendo en movil
    // El keyup nos ayuda a actualizar el texto y la busqueda en tiempo real
    if (buscadorMovil) {
        buscadorMovil.addEventListener("keyup", (evento) => {
            if (evento.key === "Enter" || buscadorMovil.value.trim() === "") {
                busquedaActual = buscadorMovil.value.trim();
                cargarResultados();
            }
        });
    }

    // Aqui van los listener de las categorias
    categoriasDesktop.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            // Desmarca los otros checkboxes para que solo quede uno seleccionado
            categoriasDesktop.forEach((otro) => {
                if (otro !== checkbox) otro.checked = false;
            });

            categoriaIdActual = checkbox.checked ? checkbox.value : "";
            cargarResultados();
        });
    });

    // Aqui van los listener de las categorias en móvil
    categoriasMovil.forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
            categoriasMovil.forEach((otro) => {
                if (otro !== checkbox) otro.checked = false;
            });

            categoriaIdActual = checkbox.checked ? checkbox.value : "";
            cargarResultados();
        });
    });
    // para el cierre de sesión
    if (logout) {
        logout.addEventListener("click", () => {
            cerrarSesion();
        });
    }

    obtenerCalificacion.forEach(contenedor => {
        contenedor.addEventListener("click", (evento) => {
            seleccionarCalificacion(evento);
        })
    })
});


/**
 * Cambia entre buscar lugares o buscar usuarios.
 * Lo usan tanto los botones de móvil como las pestañas de desktop.
 * @param tipoBusqueda true = modo usuarios, false = modo lugares
 */
function cambiarModo(tipoBusqueda) {
    modoBusquedaUsuarios = tipoBusqueda;
    marcarPestanaActiva();
    cargarResultados();
}

/**
 * Es para cambiar la clase que está activa dependiendo el filtro, para que quede rojito
 */
function marcarPestanaActiva() {
    const pestanaLugares = document.getElementById("pestana-lugares");
    const pestanaUsuarios = document.getElementById("pestana-usuarios");

    if (!pestanaLugares || !pestanaUsuarios) return;

    pestanaLugares.classList.toggle("activa", !modoBusquedaUsuarios);
    pestanaLugares.classList.toggle("interactuable", modoBusquedaUsuarios);
    pestanaUsuarios.classList.toggle("activa", modoBusquedaUsuarios);
    pestanaUsuarios.classList.toggle("interactuable", !modoBusquedaUsuarios);
}

/**
 * Decide qué cargar según el modo de búsqueda actual (lugares o usuarios).
 * Se revisa cada vez que se llama
 */
async function cargarResultados() {
    if (modoBusquedaUsuarios) {
        await cargarPerfiles();
    } else {
        await cargarLugares();
    }
}

/**
 * es el que cargará todas las tarjetas de los lugares existentes
 * @returns {HTMLElement}
 */
async function cargarLugares() {
    try {
        listaLugares = await obtenerLugares(busquedaActual,categoriaIdActual,calificacionSeleccionada);
        pintarLugares(listaLugares);
    } catch (error) {
        window.alert(error.message);
    }
}

/**
 *
 * @param lugares
 */
function pintarLugares(lugares) {

    if (lugares.length === 0) {
        contenedorLugares.innerHTML = NoResultado();
        return;
    }

    contenedorLugares.innerHTML = lugares.map(tarjetaLugar).join('');
}

function verDetallesLugar(id) {
    if (!id) return;
    window.location.href = `lugar.html?id=${encodeURIComponent(id)}`;
}

// guarda la calificacion seleccionada
function seleccionarCalificacion(evento) {
    if (evento.target.tagName !== "IMG") return;

    const valorSeleccionado = Number(evento.target.alt.split("_")[1]);
    calificacionSeleccionada = calificacionSeleccionada === valorSeleccionado ? 0 : valorSeleccionado;

    actualizarCalificacionVista();
    cargarResultados();
}

//Lo que hace es actualizar los fueguitos cuando selecciona
function actualizarCalificacionVista() {
    obtenerCalificacion.forEach(contenedor => {
        const imagenes = contenedor.querySelectorAll("img");

        imagenes.forEach((img, indice) => {
            const numeroFuego = indice + 1;

            if (calificacionSeleccionada > 0 && numeroFuego <= calificacionSeleccionada) {
                img.src = "../recursos/icons/fueguito.png";
            } else {
                img.src = "../recursos/icons/fuego-apagado.png";
            }
        });
    });
}

/**
 * Carga los perfiles que coinciden con la búsqueda actual
 */
async function cargarPerfiles() {
    try{
        perfiles = await obtenerUsuarios(busquedaActual);
        pintarPerfiles(perfiles);
    }catch(error){
        window.alert(error.message);
    }
}

function pintarPerfiles(perfiles){
    if(perfiles.length === 0){
        contenedorLugares.innerHTML = NoResultado();
        return;
    }

    contenedorLugares.innerHTML = perfiles.map(tarjetaUsuarioBuscador).join('');
}