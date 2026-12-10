package redSocial.redSocial.servicios;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.Repositorios.UsuarioRepository;
import redSocial.redSocial.dtos.*;
import redSocial.redSocial.exceptions.CamposFaltantesException;
import redSocial.redSocial.exceptions.CredencialesInvalidasException;
import redSocial.redSocial.exceptions.OperacionInvalidaException;
import redSocial.redSocial.exceptions.RecursoNoEncontradoException;
import redSocial.redSocial.modelos.Usuario;
import redSocial.redSocial.repositorios.ResenaRepository;
import redSocial.redSocial.seguridad.Encriptar;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class UsuarioService {

    @Autowired
    UsuarioRepository usuarioRepository;

    @Autowired
    private ResenaRepository resenaRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public Usuario findByCorreo(String correo) {
        return usuarioRepository.findByCorreo(correo);
    }

    public UsuarioResponseDTO registrarUsuario(UsuarioRequestDTO dto) {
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
        nuevoUsuario.setContrasenia(passwordEncoder.encode(dto.getContrasenia()));
        nuevoUsuario.setFecha_nacimiento(dto.getFechaNacimiento());
        nuevoUsuario.setFotoPerfil("../recursos/img/pfp_default.png");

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

    public PerfilResponseDTO actualizarPerfil(
            Long id,
            ActualizarPerfilRequestDTO perfilRequestDTO,
            MultipartFile archivoImagen,
            String correoValido) {

        Usuario actualizado = usuarioRepository.findById(id)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));

        if (!actualizado.getCorreo().equals(correoValido)) {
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

        // Si el usuario subió una nueva imagen, la guardamos y generamos su URL relativa
        if (archivoImagen != null && !archivoImagen.isEmpty()) {
            String rutaRelativa = guardarImagenPerfil(archivoImagen);
            actualizado.setFotoPerfil(rutaRelativa);
        } else if (perfilRequestDTO.getFotoPerfil() != null) {
            actualizado.setFotoPerfil(perfilRequestDTO.getFotoPerfil());
        }

        Usuario guardadoActualizado = usuarioRepository.save(actualizado);

        return obtenerPerfil(guardadoActualizado.getId(), correoValido);
    }

    @Transactional
    public List<SeguidorResponseDTO> buscarUsuarios(String busqueda, String correo) {
        Usuario actual = usuarioRepository.findByCorreo(correo);

        List<SeguidorResponseDTO> lista = new ArrayList<>();
        for (Usuario u : usuarioRepository.findByNicknameContainingIgnoreCaseAndEstado(busqueda, Estado.ACTIVO)) {
            if (!u.getId().equals(actual.getId())) {
                lista.add(entidadDTO(u, actual));
            }
        }
        return lista;
    }

    private String guardarImagenPerfil(MultipartFile archivo) {
        try {
            // Verifica que esta ruta coincida con la carpeta donde guardas las fotos de tus lugares
            Path directorioDestino = Paths.get("src/main/resources/recursos/imgs");
            if (!Files.exists(directorioDestino)) {
                Files.createDirectories(directorioDestino);
            }

            String nombreOriginal = archivo.getOriginalFilename();
            String extension = (nombreOriginal != null && nombreOriginal.contains("."))
                    ? nombreOriginal.substring(nombreOriginal.lastIndexOf("."))
                    : ".png";

            String nombreUnico = UUID.randomUUID().toString() + extension;
            Path rutaArchivo = directorioDestino.resolve(nombreUnico);

            Files.copy(archivo.getInputStream(), rutaArchivo, StandardCopyOption.REPLACE_EXISTING);

            return "../recursos/imgs/" + nombreUnico;
        } catch (IOException e) {
            throw new RuntimeException("Error al guardar la imagen de perfil", e);
        }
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

    private Usuario buscarActivo(Long id) {
        return usuarioRepository.findById(id)
                .filter(u -> u.getEstado() == Estado.ACTIVO)
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));
    }

    @Transactional
    public List<SeguidorResponseDTO> consultarSeguidores(Long id, String correo) {
        buscarActivo(id);
        Usuario actual = usuarioRepository.findByCorreo(correo);

        List<SeguidorResponseDTO> lista = new ArrayList<>();
        for (Usuario u : usuarioRepository.findBySeguidosId(id)) {
            lista.add(entidadDTO(u, actual));
        }
        return lista;
    }

    private SeguidorResponseDTO entidadDTO(Usuario u, Usuario actual) {
        boolean siguiendo = actual.getSeguidos().contains(u);
        return new SeguidorResponseDTO(u.getId(), u.getNickname(), u.getFotoPerfil(), siguiendo);
    }

    @Transactional
    public List<SeguidorResponseDTO> consultarSeguidos(Long id, String correo) {
        Usuario usuario = buscarActivo(id);
        Usuario actual = usuarioRepository.findByCorreo(correo);

        List<SeguidorResponseDTO> lista = new ArrayList<>();

        for (Usuario u : usuario.getSeguidos()) {
            boolean siguiendo = actual.getSeguidos().contains(u);
            lista.add(new SeguidorResponseDTO(u.getId(), u.getNickname(), u.getFotoPerfil(), siguiendo));
        }

        return lista;
    }

    @Transactional
    public PerfilResponseDTO seguir(Long id, String correo) {
        Usuario actual = usuarioRepository.findByCorreo(correo);
        Usuario seguido = buscarActivo(id);

        if (actual.getId().equals(id)) {
            throw new OperacionInvalidaException("No puedes seguirte a ti mismo");
        }
        // add regresa false si ya estaba en el set
        if (!actual.getSeguidos().add(seguido)) {
            throw new OperacionInvalidaException("Ya sigues a este usuario");
        }
        usuarioRepository.save(actual);

        return obtenerPerfil(id, correo);
    }

    @Transactional
    public void dejarDeSeguir(Long id, String correo) {
        Usuario actual = usuarioRepository.findByCorreo(correo);
        Usuario seguido = buscarActivo(id);

        if (!actual.getSeguidos().remove(seguido)) {
            throw new RecursoNoEncontradoException("No sigues a este usuario");
        }
        usuarioRepository.save(actual);
    }

}