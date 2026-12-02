package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.modelos.Resena;

public interface ResenaRepository extends JpaRepository<Resena, Long> {

    @Query("SELECT COALESCE(AVG(r.calificacion), 0.0) FROM Resena r WHERE r.lugar.id = :lugarId AND r.estado = :estado")
    double promedioPorLugar(@Param("lugarId") Long lugarId, @Param("estado") Estado estado);
}