package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UsuarioResponseDTO {
    private Long id;
    private String nickname;
    private String nombres;
    private String apellidos;
    private String correo;
    private LocalDate fechaNacimiento;
}
