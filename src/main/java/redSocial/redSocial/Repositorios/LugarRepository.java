package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import redSocial.redSocial.modelos.Lugar;

import java.util.List;

public interface LugarRepository extends JpaRepository<Lugar, Long> {
    List<Lugar> findByNombreContainingIgnoreCase(String nombre);
    List<Lugar> findByCategoriaId(Long categoriaId);
}