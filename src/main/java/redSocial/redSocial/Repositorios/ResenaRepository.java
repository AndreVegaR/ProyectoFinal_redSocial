package redSocial.redSocial.repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.modelos.Resena;
import redSocial.redSocial.modelos.Usuario;

import java.util.List;
import java.util.Set;

public interface ResenaRepository extends JpaRepository<Resena, Long> {

    @Query("SELECT COALESCE(AVG(r.calificacion), 0.0) FROM Resena r WHERE r.lugar.id = :lugarId AND r.estado = :estado")
    double promedioPorLugar(@Param("lugarId") Long lugarId, @Param("estado") Estado estado);


    // Este es para contar la cantidad de reseñas que ha hecho
    long countByUsuarioIdAndEstado(Long usuarioId, Estado estado);

    List<Resena> findByUsuarioIdAndEstadoOrderByIdDesc(Long usuarioId, Estado estado);

    List<Resena> findByUsuarioInAndEstadoOrderByIdDesc(Set<Usuario> usuarios, Estado estado);

    List<Resena> findByLugarIdAndEstadoOrderByIdDesc(Long lugarId, Estado estado);
}