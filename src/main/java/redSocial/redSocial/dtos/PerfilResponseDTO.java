package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PerfilResponseDTO {

    private Long id;
    private String nickname;
    private String fotoPerfil;
    private String descripcion;
    private long totalResenas;
    private long totalSeguidores;
    private long totalSeguidos;

    // si lo ven necesario quitenlo, no se me ocurrió otra forma xd
    private boolean siguiendo;  // para saber si yo como usuario ya sigo ese perfil
    private boolean esPropio;   // para diferenciar un perfil ajeno al mío
    // el de propio lo contemplo como una decisión de si me sale opción de editar
    // mi perfil o no
}
