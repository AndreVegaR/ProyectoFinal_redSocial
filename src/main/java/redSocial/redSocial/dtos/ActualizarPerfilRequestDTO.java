package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActualizarPerfilRequestDTO {

    private String nickname;
    private String nombres;
    private String apellidos;
    private String fotoPerfil;
    private String descripcion;
}
