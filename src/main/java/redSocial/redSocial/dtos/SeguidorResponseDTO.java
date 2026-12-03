package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SeguidorResponseDTO {
    private Long id;
    private String nickname;
    private String fotoPerfil;
    private boolean siguiendo;
}
