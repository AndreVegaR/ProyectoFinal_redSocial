package redSocial.redSocial.dtos;

import lombok.Data;
import redSocial.redSocial.Enumeradores.Estado;

@Data
public class LugarResponseDTO {

    private Long id;
    private String nombre;
    private String descripcion;
    private double calificacionPromedio;
    private String imagenUrl;
    private Estado estado;
    private CategoriaDTO categoria;
    private String calle;
    private String numero;
    private String colonia;
    private String latitud;
    private String longitud;
}