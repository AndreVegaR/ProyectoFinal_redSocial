package redSocial.redSocial.dtos;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ActualizarPerfilRequestDTO {

    @NotBlank
    @Size(min = 2, max = 100)
    private String nickname;

    @NotBlank
    @Size(min = 2, max = 100)
    private String nombres;

    @NotBlank
    @Size(min = 2, max = 100)
    private String apellidos;

    @Size(max = 255)
    private String fotoPerfil;

    @Size(max = 255)
    private String descripcion;
}
