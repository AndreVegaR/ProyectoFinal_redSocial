package redSocial.redSocial.servicios;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.Repositorios.LugarRepository;
import redSocial.redSocial.exceptions.OperacionInvalidaException;
import redSocial.redSocial.repositorios.ResenaRepository;
import redSocial.redSocial.Repositorios.UsuarioRepository;
import redSocial.redSocial.dtos.PerfilResponseDTO;
import redSocial.redSocial.dtos.ResenaRequestDTO;
import redSocial.redSocial.dtos.ResenaResponseDTO;
import redSocial.redSocial.exceptions.RecursoNoEncontradoException;
import redSocial.redSocial.modelos.Lugar;
import redSocial.redSocial.modelos.Resena;
import redSocial.redSocial.modelos.Usuario;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class ResenaService {

    @Autowired
    private ResenaRepository resenaRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private LugarRepository lugarRepository;


    public List<ResenaResponseDTO> consultarResenas() {
        List<Resena> resenas = resenaRepository.findAll();
        return resenas.stream().map(this::entidadDTO).toList();
    }


    public ResenaResponseDTO entidadDTO(Resena resena) {
        ResenaResponseDTO dto = new ResenaResponseDTO();
        dto.setId(resena.getId());
        dto.setCalificacion(resena.getCalificacion());
        dto.setTexto(resena.getTexto());
        dto.setFecha(resena.getFecha());
        dto.setEstado(resena.getEstado());
        Usuario usuario = resena.getUsuario();
        dto.setUsuarioId(usuario.getId());
        dto.setNombreUsuario(usuario.getNickname());

        Lugar lugar = resena.getLugar();
        dto.setLugarId(lugar.getId());
        dto.setNombreLugar(lugar.getNombre());


        return dto;
    }


    public Resena dtoEntidad(ResenaResponseDTO dto) {
        Resena resena = new Resena();
        resena.setId(dto.getId());
        resena.setCalificacion(dto.getCalificacion());
        resena.setTexto(dto.getTexto());
        resena.setFecha(dto.getFecha());

        if (dto.getEstado() != null) {
            resena.setEstado(dto.getEstado());
        }

        Usuario usuario = new Usuario();
        usuario.setId(dto.getUsuarioId());
        resena.setUsuario(usuario);

        Lugar lugar = new Lugar();
        lugar.setId(dto.getLugarId());
        resena.setLugar(lugar);

        return resena;
    }


    @Transactional
    public ResenaResponseDTO crearResena(ResenaRequestDTO request) {
        Long lugarId = request.getLugarId();
        Lugar lugar = lugarRepository.findById(lugarId)
                .orElseThrow(() -> new RecursoNoEncontradoException("Lugar no encontrado"));
        if (lugar.getEstado() == Estado.INACTIVO) {
            throw new RecursoNoEncontradoException("Lugar no encontrado");
        }
        Usuario usuario = usuarioRepository.findById(request.getUsuarioId())
                .orElseThrow(() -> new RecursoNoEncontradoException("Usuario no encontrado"));
        Resena resena = new Resena();
        resena.setCalificacion(request.getCalificacion());
        resena.setTexto(request.getTexto());
        resena.setFecha(LocalDate.now().toString());
        resena.setLugar(lugar);
        resena.setUsuario(usuario);
        Resena guardada = resenaRepository.save(resena);
        double promedio = resenaRepository.promedioPorLugar(lugarId, Estado.ACTIVO);
        lugar.setCalificacionPromedio(promedio);
        lugarRepository.save(lugar);
        return entidadDTO(guardada);
    }

    public List<ResenaResponseDTO> consultarPorUsuario(Long usuarioId) {
        if (!usuarioRepository.existsById(usuarioId)) {
            throw new RecursoNoEncontradoException("Usuario no encontrado");
        }

        return resenaRepository
                .findByUsuarioIdAndEstadoOrderByIdDesc(usuarioId, Estado.ACTIVO)
                .stream().map(this::entidadDTO).toList();
        // stream para no usar for
        // map aplica una transformación, entonces, como itero resenia (this)
        // pasa por el métodod e entidad dto para hacerlo dto y  recolectar esos datos
        // en una lista gg
    }

    @Transactional
    public List<ResenaResponseDTO> consultarFeed(String correo) {
        Usuario yo = usuarioRepository.findByCorreo(correo);

        List<Resena> resenas = resenaRepository.findByUsuarioInAndEstadoOrderByIdDesc(yo.getSeguidos(), Estado.ACTIVO);

        List<ResenaResponseDTO> feed = new ArrayList<>();
        for (Resena r : resenas) {
            feed.add(entidadDTO(r));
        }
        return feed;
    }


    @Transactional
    public void eliminarResena(Long id, String correo) {
        Resena resena = resenaRepository.findById(id)
                .filter(r -> r.getEstado() == Estado.ACTIVO)
                .orElseThrow(() -> new RecursoNoEncontradoException("Reseña no encontrada"));

        if (!resena.getUsuario().getCorreo().equals(correo)) {
            throw new OperacionInvalidaException("Solo puedes borrar tus propias reseñas");
        }

        resena.setEstado(Estado.INACTIVO);
        resenaRepository.save(resena);

        Lugar lugar = resena.getLugar();
        lugar.setCalificacionPromedio(resenaRepository.promedioPorLugar(lugar.getId(), Estado.ACTIVO));
        lugarRepository.save(lugar);
    }

    public List<ResenaResponseDTO> consultarPorLugar(Long lugarId) {
        if (!lugarRepository.existsById(lugarId)) {
            throw new RecursoNoEncontradoException("Lugar no encontrado");
        }

        List<ResenaResponseDTO> lista = new ArrayList<>();
        for (Resena r : resenaRepository.findByLugarIdAndEstadoOrderByIdDesc(lugarId, Estado.ACTIVO)) {
            lista.add(entidadDTO(r));
        }
        return lista;
    }


}