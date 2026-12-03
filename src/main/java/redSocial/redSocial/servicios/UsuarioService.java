package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.Repositorios.UsuarioRepository;
import redSocial.redSocial.dtos.ActualizarPerfilRequestDTO;
import redSocial.redSocial.dtos.PerfilResponseDTO;
import redSocial.redSocial.dtos.UsuarioRequestDTO;
import redSocial.redSocial.dtos.UsuarioResponseDTO;
import redSocial.redSocial.exceptions.CamposFaltantesException;
import redSocial.redSocial.exceptions.CredencialesInvalidasException;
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

    public UsuarioResponseDTO registrarUsuario(UsuarioRequestDTO dto){
        if (dto.getCorreo() == null || dto.getCorreo().isBlank() ||
                dto.getContrasenia() == null || dto.getContrasenia().isBlank() ||
                dto.getNickname() == null || dto.getNickname().isBlank()) {
            throw new CamposFaltantesException("Faltan campos obligatorios");
        }

        Usuario nuevoUsuario = new Usuario();
        nuevoUsuario.setNickname(dto.getNickname());
        nuevoUsuario.setNombres(dto.getNombres());
        nuevoUsuario.setApellidos(dto.getApellidos());
        nuevoUsuario.setCorreo(dto.getCorreo());
        nuevoUsuario.setContrasenia(dto.getContrasenia());
        nuevoUsuario.setFecha_nacimiento(dto.getFechaNacimiento());

        Usuario guardado = usuarioRepository.save(nuevoUsuario);

        UsuarioResponseDTO response = new UsuarioResponseDTO();
        response.setId(guardado.getId());
        response.setNickname(guardado.getNickname());
        response.setNombres(guardado.getNombres());
        response.setApellidos(guardado.getApellidos());
        response.setCorreo(guardado.getCorreo());
        response.setFechaNacimiento(guardado.getFecha_nacimiento());

        return response;
    }

    public PerfilResponseDTO actualizarPerfil(Long id, ActualizarPerfilRequestDTO perfilRequestDTO,String correoValido){
        Usuario actualizado = usuarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));

        if(!actualizado.getCorreo().equals(correoValido)){
            throw new CredencialesInvalidasException("No tiene acceso a modificar este perfil");
        }

        if (perfilRequestDTO.getNickname() == null || perfilRequestDTO.getNickname().isBlank() ||
                perfilRequestDTO.getNombres() == null || perfilRequestDTO.getNombres().isBlank() ||
                perfilRequestDTO.getApellidos() == null || perfilRequestDTO.getApellidos().isBlank()) {
            throw new CamposFaltantesException("Faltan campos obligatorios");
        }

        actualizado.setNickname(perfilRequestDTO.getNickname());
        actualizado.setNombres(perfilRequestDTO.getNombres());
        actualizado.setApellidos(perfilRequestDTO.getApellidos());
        actualizado.setDescripcion(perfilRequestDTO.getDescripcion());

        if (perfilRequestDTO.getFotoPerfil() != null) {
            actualizado.setFotoPerfil(perfilRequestDTO.getFotoPerfil());
        }

        Usuario guardadoActualizado = usuarioRepository.save(actualizado);

        return obtenerPerfil(guardadoActualizado.getId(), correoValido);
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
