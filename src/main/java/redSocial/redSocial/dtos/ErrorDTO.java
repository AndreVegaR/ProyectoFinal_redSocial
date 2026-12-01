package redSocial.redSocial.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;


/**
 * Formato estándar de las respuestas de error de la API.
 * Lo construye GlobalExceptionHandler para que el cliente
 * siempre reciba el mismo JSON cuando algo falla.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ErrorDTO {
    private String mensaje;
    private List<String> detalles;
    private LocalDateTime fecha;
}
