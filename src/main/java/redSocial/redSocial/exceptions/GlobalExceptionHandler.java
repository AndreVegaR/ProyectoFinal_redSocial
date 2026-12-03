package redSocial.redSocial.exceptions;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import redSocial.redSocial.dtos.ErrorDTO;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Manejador global de excepciones.
 * Atrapa los errores que lanzan los controllers y servicios,
 * y los convierte en una respuesta JSON uniforme (ErrorDTO).
 */
@ControllerAdvice
public class GlobalExceptionHandler {

    /**
     * Maneja los errores de validación (@NotBlank, @Size, @Email, etc.)
     * que se disparan cuando un DTO con @Valid trae datos incorrectos.
     * Responde con 400 (Bad Request)
     */
    @ExceptionHandler
    public ResponseEntity<ErrorDTO> manejarValidaciones(MethodArgumentNotValidException ex) {
        List<String> detalles = new ArrayList<>();

        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            detalles.add(error.getField() + ":" + error.getDefaultMessage());
        }

        ErrorDTO errorDTO = new ErrorDTO("Error en la validación de los datos enviados", detalles, LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(CredencialesInvalidasException.class)
    public ResponseEntity<ErrorDTO> manejarCredencialesInvalidas(CredencialesInvalidasException ex) {
        List<String> detalles = new ArrayList<>();

        detalles.add(ex.getMessage());

        ErrorDTO errorDTO = new ErrorDTO("Credenciales inválidas",
                detalles,
                LocalDateTime.now());

        return new ResponseEntity<>(errorDTO, HttpStatus.UNAUTHORIZED);
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ErrorDTO> manejarJsonInvalido(HttpMessageNotReadableException ex) {
        List<String> detalles = new ArrayList<>();

        detalles.add(ex.getMessage());

        ErrorDTO errorDTO = new ErrorDTO("El cuerpo del JSON es un formato inválido",
                detalles,
                LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorDTO> manejarExcepcionGeneral(Exception ex) {
        List<String> detalles = new ArrayList<>();

        detalles.add(ex.getMessage());

        ErrorDTO errorDTO = new ErrorDTO("Error en el servidor",
                detalles,
                LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    @ExceptionHandler(RecursoNoEncontradoException.class)
    public ResponseEntity<ErrorDTO> manejarRecursoNoEncontrado(RecursoNoEncontradoException ex) {
        List<String> detalles = new ArrayList<>();
        detalles.add(ex.getMessage());

        ErrorDTO errorDTO = new ErrorDTO("Recurso no encontrado", detalles, LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(OperacionInvalidaException.class)
    public ResponseEntity<ErrorDTO> manejarOperacionInvalida(OperacionInvalidaException ex) {
        List<String> detalles = new ArrayList<>();
        detalles.add(ex.getMessage());
        ErrorDTO errorDTO = new ErrorDTO("Operación inválida", detalles, LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.BAD_REQUEST);
    }

    @ExceptionHandler(CamposFaltantesException.class)
    public ResponseEntity<ErrorDTO> manejarCamposFaltantes(CamposFaltantesException ex) {
        List<String> detalles = new ArrayList<>();
        detalles.add(ex.getMessage());
        ErrorDTO errorDTO = new ErrorDTO("Faltan campos obligatorios", detalles, LocalDateTime.now());
        return new ResponseEntity<>(errorDTO, HttpStatus.BAD_REQUEST);
    }
}