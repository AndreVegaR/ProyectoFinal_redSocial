package redSocial.redSocial.servicios;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.Repositorios.CategoriaRepository;
import redSocial.redSocial.Repositorios.LugarRepository;
import redSocial.redSocial.dtos.CategoriaDTO;
import redSocial.redSocial.dtos.LugarRequestDTO;
import redSocial.redSocial.dtos.LugarResponseDTO;
import redSocial.redSocial.exceptions.RecursoNoEncontradoException;
import redSocial.redSocial.modelos.Categoria;
import redSocial.redSocial.modelos.Direccion;
import redSocial.redSocial.modelos.Lugar;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;

@Service
public class LugarService {

    @Autowired
    private LugarRepository lugarRepository;

    @Autowired
    private CategoriaRepository categoriaRepository;

    @Transactional(readOnly = true)
    public List<LugarResponseDTO> listarLugares(String busqueda, Long categoriaId, String calificacion) {
        List<Lugar> lugares;

        if (categoriaId != null) {
            lugares = lugarRepository.findByCategoriaIdAndEstado(categoriaId, Estado.ACTIVO);
        } else if (busqueda != null && !busqueda.isBlank()) {
            lugares = lugarRepository.findByNombreContainingIgnoreCaseAndEstado(busqueda, Estado.ACTIVO);
        } else {
            lugares = lugarRepository.findByEstado(Estado.ACTIVO);
        }

        // ... el resto de tus filtros de búsqueda y calificación quedan exactamente igual
        List<LugarResponseDTO> dtos = listaEntidadDTO(lugares);

        //Aqui si se eligio una categoria y hay algo en la barra de busqueda filtramos por ambas
        if (categoriaId != null && busqueda != null && !busqueda.isBlank()) {
            String texto = busqueda.trim().toLowerCase();
            dtos = dtos.stream()
                    .filter(dto -> dto.getNombre() != null && dto.getNombre().toLowerCase().contains(texto))
                    .toList();
        }

        //Si se puso una calificacion entonces tambien filtramos los lugares que tengan un promedio de
        // calificaciones al que se selecciono
        if (calificacion != null && !calificacion.isBlank()) {
            int calificacionBuscada = Integer.parseInt(calificacion.trim());
            dtos = dtos.stream()
                    .filter(dto -> {
                        Double promedioObj = dto.getCalificacionPromedio();
                        double promedio = promedioObj != null ? promedioObj : 0.0;
                        return Math.round(promedio) == calificacionBuscada;
                    })
                    .toList();
        }

        return dtos;
    }

    @Transactional(readOnly = true)
    public LugarResponseDTO buscarPorId(Long id) {
        return entidadDto(obtenerEntidadPorId(id));
    }

    private Lugar obtenerEntidadPorId(Long id) {
        return lugarRepository.findByIdAndEstado(id, Estado.ACTIVO)
                .orElseThrow(() -> new RecursoNoEncontradoException("Lugar no encontrado"));
    }

    private void eliminarArchivo(String nombreArchivo) throws IOException {
        if (nombreArchivo != null && !nombreArchivo.isBlank()) {
            Files.deleteIfExists(Paths.get("src/main/resources/recursos/imgs/").resolve(nombreArchivo));
        }
    }

    private String guardarArchivoEnCarpeta(MultipartFile imagen) throws IOException {
        String carpetaDestino = "src/main/resources/recursos/imgs/";
        Path rutaCarpeta = Paths.get(carpetaDestino);

        if (!Files.exists(rutaCarpeta)) {
            Files.createDirectories(rutaCarpeta);
        }

        String nombreArchivo = UUID.randomUUID().toString() + "_" + imagen.getOriginalFilename();
        Path rutaArchivo = rutaCarpeta.resolve(nombreArchivo);
        Files.copy(imagen.getInputStream(), rutaArchivo, StandardCopyOption.REPLACE_EXISTING);

        return nombreArchivo;
    }

    private LugarResponseDTO entidadDto(Lugar lugar) {
        if (lugar == null) return null;

        LugarResponseDTO dto = new LugarResponseDTO();
        dto.setId(lugar.getId());
        dto.setNombre(lugar.getNombre());
        dto.setDescripcion(lugar.getDescripcion());
        dto.setCalificacionPromedio(lugar.getCalificacionPromedio());
        dto.setImagenUrl(lugar.getImagenUrl());
        dto.setEstado(lugar.getEstado());
        dto.setCategoria(entidadDto(lugar.getCategoria()));

        if (lugar.getDireccion() != null) {
            dto.setCalle(lugar.getDireccion().getCalle());
            dto.setNumero(lugar.getDireccion().getNumero());
            dto.setColonia(lugar.getDireccion().getColonia());
            dto.setLatitud(String.valueOf(lugar.getDireccion().getLatitud()));
            dto.setLongitud(String.valueOf(lugar.getDireccion().getLongitud()));
        }

        return dto;
    }

    private CategoriaDTO entidadDto(Categoria categoria) {
        if (categoria == null) return null;

        CategoriaDTO dto = new CategoriaDTO();
        dto.setId(categoria.getId());
        dto.setNombre(categoria.getNombre());
        return dto;
    }

    private List<LugarResponseDTO> listaEntidadDTO(List<Lugar> lugares) {
        return lugares.stream().map(this::entidadDto).toList();
    }
}