package redSocial.redSocial.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import redSocial.redSocial.model.Lugar;

import java.util.List;

public interface LugarRepository extends JpaRepository<Lugar, Long> {

    List<Lugar> findByNombreContainingIgnoreCase(String nombre);

    List<Lugar> findByCategoriaId(Long categoriaId);

    @Query("SELECT l FROM Lugar l LEFT JOIN l.resenas r GROUP BY l ORDER BY COUNT(r) DESC")
    List<Lugar> findAllOrderByCantidadResenasDesc();

    @Query("SELECT l FROM Lugar l LEFT JOIN l.resenas r GROUP BY l ORDER BY COUNT(r) ASC")
    List<Lugar> findAllOrderByCantidadResenasAsc();

    @Query("SELECT l FROM Lugar l LEFT JOIN l.resenas r ON r.estado = 'ACTIVO' GROUP BY l ORDER BY COUNT(r) DESC")
    List<Lugar> findAllOrderByResenasActivasDesc();
}