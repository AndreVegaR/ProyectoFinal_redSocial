package redSocial.redSocial.Controllers;


import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.dtos.LoginRequestDTO;
import redSocial.redSocial.dtos.LoginResponseDTO;
import redSocial.redSocial.modelos.Usuario;
import redSocial.redSocial.servicios.AuthService;
import redSocial.redSocial.servicios.JwtService;
import redSocial.redSocial.servicios.UsuarioService;

import java.util.Map;

/**
 * Maneja los endpoint de auntenticación
 * <p>
 * manneja el inicio y registro
 * <p>
 * la ruta base de este proceso es /api/autenticacion
 *
 * @RestController -> responde con un json, ya no con el html
 * @RequestMapping -> es el prefijo de la ruta para todos los métodos.
 */
@RestController
@RequestMapping("/api")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/sesiones")
    public ResponseEntity<LoginResponseDTO> iniciarSesion(@Valid @RequestBody LoginRequestDTO requestDTO) {
        LoginResponseDTO response = authService.iniciarSesion(requestDTO);
        return ResponseEntity.ok(response);

    }

}
