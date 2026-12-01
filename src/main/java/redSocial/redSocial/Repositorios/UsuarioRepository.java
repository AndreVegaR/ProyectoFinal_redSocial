package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import redSocial.redSocial.modelos.Usuario;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Usuario findByCorreo(String correo);
}
