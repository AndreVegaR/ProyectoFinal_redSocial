package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.modelos.Lugar;

import java.util.List;
import java.util.Optional;

public interface LugarRepository extends JpaRepository<Lugar, Long> {
    List<Lugar> findByEstado(Estado estado);
    List<Lugar> findByNombreContainingIgnoreCaseAndEstado(String nombre, Estado estado);
    List<Lugar> findByCategoriaIdAndEstado(Long categoriaId, Estado estado);
    Optional<Lugar> findByIdAndEstado(Long id, Estado estado);
}