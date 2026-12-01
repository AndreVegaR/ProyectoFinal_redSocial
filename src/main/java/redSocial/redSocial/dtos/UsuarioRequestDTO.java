package redSocial.redSocial.dtos;

import lombok.Data;

import java.time.LocalDate;

@Data
public class UsuarioRequestDTO {
    private String nickname;
    private String nombres;
    private String apellidos;
    private String correo;
    private String contrasenia;
    private String confirmarContrasenia;
    private LocalDate fechaNacimiento;
}
