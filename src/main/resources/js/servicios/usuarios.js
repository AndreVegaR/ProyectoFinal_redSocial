import {peticion} from "./cliente-http.js";

/**
 * Esta funcion sirve para pedirle al servidor los datos
 * del perfil de un usuario
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function obtenerPerfil(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }

    return peticion(`/usuarios/${id}`);
}

/**
 * Esta funcion nos ayuda a traer la lista de los que siguen a un usuario
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function obtenerSeguidores(id){
    if(!id){
        throw new Error("Seguidores no disponible")
    }

    return peticion(`/usuarios/${id}/seguidores`);

}

/**
 * Esta funcion sirve para ver a quienes sigue un usuario
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function obtenerSeguidos(id){

    if(!id){
        throw new Error("Seguidos no disponible")
    }

    return peticion(`/usuarios/${id}/seguidos`);
}

/**
 * Esta funcion sirve para empezar a seguir a otro usuario
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function seguir(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }
    return peticion(`/usuarios/${id}/seguidores`,
        {metodo: "POST",

        });
}

/**
 * Esta funcion nos ayuda a quitarle el seguimiento a un usuario
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function dejarDeSeguir(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }
    return peticion(`/usuarios/${id}/seguidores`,
        {metodo: "DELETE",

        });
}

/**
 * Esta funcion nos ayuda a pedir todas las reseñas que ha hecho un usuario
 * y mostrarlas
 * @param id identificador del usuario
 * @returns {Promise<void>}
 */
export async function obtenerResenasUsuario(id){
    if(!id){
        throw new Error("Perfil no disponible")
    }

    return peticion(`/usuarios/${id}/resenas`);
}

/**
 * Esta funcion sirve para actualizar los datos del perfil propio
 * @param id identificador del usuario
 * @param datos objeto con nickname, nombres, apellidos, fotoPerfil y descripcion
 * @returns {Promise<void>}
 */
export async function actualizarPerfil(id, datos){

    if(!id){
        throw new Error("Perfil no disponible")
    }

    return peticion(`/usuarios/${id}`,
        {metodo: "PUT",
            cuerpo: datos
        });
}

export async function obtenerUsuarios(username = ''){

    const busqueda = username.trim();

    return peticion(`/usuarios?busqueda=${encodeURIComponent(busqueda)}`);
}

