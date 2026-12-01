package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import redSocial.redSocial.modelos.Categoria;

import java.util.List;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    Categoria findByNombreIgnoreCase(String nombre);
}