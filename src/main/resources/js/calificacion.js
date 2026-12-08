// variable para obtener la calificacion que seleccionaron
export let calificacionSeleccionada = 0;

export const obtenerCalificacion = document.querySelectorAll(".fuegos-resena , .fuegos-interactivos");

// guarda la calificacion seleccionada
export function seleccionarCalificacion(evento) {
    // Aqui tomamos solo los eventos en los que se selecciono una imagen
    if(evento.target.tagName !== "IMG") return;

    // toma el numero que tiene la imagen por ejemplo fuego_1 toma el 1
    const valorSeleccionado = Number(evento.target.alt.split("_")[1]);

    //Aqui compara si selecciono el mismo para quitar la calificacion
    if(calificacionSeleccionada === valorSeleccionado){
        calificacionSeleccionada = 0;
    } else{
        calificacionSeleccionada = valorSeleccionado;
    }

    actualizarCalificacionVista();
}

//Lo que hace es actualizar los fueguitos cuando selecciona
export function actualizarCalificacionVista() {
    obtenerCalificacion.forEach(contenedor => {
        const imagenes = contenedor.querySelectorAll("img");

        imagenes.forEach((img,indice) => {
            const numeroFuego = indice + 1;

            if(calificacionSeleccionada > 0 && numeroFuego <= calificacionSeleccionada){
                img.src = "../recursos/icons/fueguito.png";
            }else{
                img.src = "../recursos/icons/fuego-apagado.png";
            }
        });
    });
}