package redSocial.redSocial.Repositorios;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import redSocial.redSocial.Enumeradores.Estado;
import redSocial.redSocial.modelos.Usuario;

import java.util.List;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Usuario findByCorreo(String correo);

    List<Usuario> findByNicknameContainingIgnoreCaseAndEstado(String nickname, Estado estado);

    // Para contar a los que sigo
    @Query("SELECT COUNT(s) FROM Usuario u JOIN u.seguidos s WHERE u.id = :id")
    long contarSeguidos(@Param("id") Long id);

    // para contar los fans
    @Query("SELECT COUNT(u) FROM Usuario u JOIN u.seguidos s WHERE s.id = :id")
    long contarSeguidores(@Param("id") Long id);

    // para saber si la sigo o no la sigo, la contemplo para que por ejemplo en la pantalla
    // cuando usemos js srva para decidir el estado del boton de seguir y asi
    @Query("SELECT COUNT(s) FROM Usuario u JOIN u.seguidos s WHERE u.id = :seguidorId AND s.id = :seguidoId")
    long contarRelacion(@Param("seguidorId") Long seguidorId, @Param("seguidoId") Long seguidoId);

    List<Usuario> findBySeguidosId(Long id);

}
