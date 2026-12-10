package redSocial.redSocial.dtos;

import lombok.Data;
import redSocial.redSocial.Enumeradores.Estado;

@Data
public class ResenaResponseDTO {

    private Long id;
    private int calificacion;
    private String texto;
    private String fecha;
    private Estado estado;
    private Long usuarioId;
    private String nombreUsuario;
    private String fotoUsuario;
    private Long lugarId;
    private String nombreLugar;

}