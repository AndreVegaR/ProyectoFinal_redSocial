package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.Repositorios.UsuarioRepository;
import redSocial.redSocial.dtos.PerfilResponseDTO;
import redSocial.redSocial.exceptions.RecursoNoEncontradoException;
import redSocial.redSocial.modelos.Usuario;
import redSocial.redSocial.repositorios.ResenaRepository;

@Service
public class UsuarioService {

    @Autowired
    UsuarioRepository usuarioRepository;

    @Autowired
    private ResenaRepository resenaRepository;

    public Usuario findByCorreo(String correo){
        return usuarioRepository.findByCorreo(correo);
    }


    public PerfilResponseDTO obtenerPerfil(Long id, String correo) {
        Usuario usuario = usuarioRepository.findById(id)
                .filter(u -> u.getEstado() == Estado.ACTIVO)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));

        Usuario actual = usuarioRepository.findByCorreo(correo);

        // responde a es mi perfil?
        boolean esPropio = actual != null && actual.getId().equals(id);
        // saber si soy fan o no
        boolean siguiendo = actual != null && !esPropio
                && usuarioRepository.contarRelacion(actual.getId(), id) > 0;

        return new PerfilResponseDTO(
                usuario.getId(),
                usuario.getNickname(),
                usuario.getFotoPerfil(),
                usuario.getDescripcion(),
                resenaRepository.countByUsuarioIdAndEstado(id, Estado.ACTIVO),
                usuarioRepository.contarSeguidores(id),
                usuarioRepository.contarSeguidos(id),
                siguiendo,
                esPropio);
    }
}
