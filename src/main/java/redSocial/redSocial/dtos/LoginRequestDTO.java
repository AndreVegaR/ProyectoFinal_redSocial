package redSocial.redSocial.dtos;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * Molde para que el ciliente envíe su información de inicio de sesión.
 */
@Data
@AllArgsConstructor
public class LoginRequestDTO {

    @NotNull()
    @Min(1)
    private String correo;

    @NotNull()
    @Min(8)
    @Max(255)
    private String contrasenia;
}
