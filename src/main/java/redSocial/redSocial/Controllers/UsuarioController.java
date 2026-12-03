package redSocial.redSocial.Controllers;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.dtos.*;
import redSocial.redSocial.servicios.ResenaService;
import redSocial.redSocial.servicios.UsuarioService;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class UsuarioController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private ResenaService resenaService;

    @PostMapping
    public ResponseEntity<UsuarioResponseDTO> registrarUsuario(@Valid @RequestBody UsuarioRequestDTO requestDTO) {
        UsuarioResponseDTO creado = usuarioService.registrarUsuario(requestDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(creado);
    }

    @GetMapping("/{id}")
    public PerfilResponseDTO consultarPerfil(@PathVariable Long id,
                                             @RequestAttribute("username") String correo) {
        return usuarioService.obtenerPerfil(id, correo);
    }

    @GetMapping("/{id}/resenas")
    public List<ResenaResponseDTO> consultarResenas(@PathVariable Long id) {
        return resenaService.consultarPorUsuario(id);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PerfilResponseDTO> actualizarPerfil(
            @PathVariable Long id,
            @RequestBody ActualizarPerfilRequestDTO requestDTO,
            @RequestAttribute("username") String correoValido) {
        return ResponseEntity.ok(usuarioService.actualizarPerfil(id, requestDTO, correoValido));
    }
}