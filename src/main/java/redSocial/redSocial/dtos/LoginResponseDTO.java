package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * DTO que guarda la respuesta exitosa, o sea el token.
 */
@Data
@AllArgsConstructor
public class LoginResponseDTO {

    /**
     * Es el jwt que se genera al ser autenticado
     *
     * dentro tiene
     *
     * header
     * payload
     * firma
     *
     * sub o username
     * iat fecha en la que se creó
     * exp fecha de expiración
     */
    private String mensaje;
    private String token;
    private UsuarioResponseDTO usuario;
}
