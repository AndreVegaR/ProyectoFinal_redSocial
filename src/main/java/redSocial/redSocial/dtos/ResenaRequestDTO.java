package redSocial.redSocial.dtos;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class ResenaRequestDTO {

    @NotNull
    private Long usuarioId;

    @NotNull
    private Long lugarId;

    @Min(1)
    @Max(5)
    private int calificacion;

    @NotBlank
    @Size(max = 1000)
    private String texto;
}