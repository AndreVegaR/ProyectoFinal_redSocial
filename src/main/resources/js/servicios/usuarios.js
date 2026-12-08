import {peticion} from "./cliente-http.js";

export async function obtenerPerfil(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }

    return peticion(`/usuarios/${id}`);
}

export async function obtenerSeguidores(id){
    if(!id){
        throw new Error("Seguidores no disponible")
    }

    return peticion(`/usuarios/${id}/seguidores`);

}

export async function obtenerSeguidos(id){

    if(!id){
        throw new Error("Seguidos no disponible")
    }

    return peticion(`/usuarios/${id}/seguidos`);
}


export async function seguir(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }
    return peticion(`/usuarios/${id}/seguidores`,
        {metodo: "POST",

        });
}

export async function dejarDeSeguir(id){

    if(!id){
        throw new Error("Perfil no disponible")
    }
    return peticion(`/usuarios/${id}/seguidores`,
        {metodo: "DELETE",

        });
}

export async function obtenerResenasUsuario(id){
    if(!id){
        throw new Error("Perfil no disponible")
    }

    return peticion(`/usuarios/${id}/resenas`);
}

