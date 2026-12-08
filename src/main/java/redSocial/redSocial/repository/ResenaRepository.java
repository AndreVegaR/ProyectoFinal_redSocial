package redSocial.redSocial.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import redSocial.redSocial.model.Estado;
import redSocial.redSocial.model.Resena;

public interface ResenaRepository extends JpaRepository<Resena, Long> {
    long countByEstado(Estado estado);

    @Query("SELECT COALESCE(AVG(r.calificacion), 0.0) FROM Resena r WHERE r.estado = 'ACTIVO'")
    double calcularPromedioCalificacionActivas();
}
