package redSocial.redSocial.Controllers;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import redSocial.redSocial.dtos.*;
import redSocial.redSocial.servicios.ResenaService;
import redSocial.redSocial.servicios.UsuarioService;

import java.util.List;

@RestController
@RequestMapping("/api/usuarios")
public class    UsuarioController {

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

    @PutMapping(value = "/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PerfilResponseDTO> actualizarPerfil(
            @PathVariable Long id,
            @Valid @ModelAttribute ActualizarPerfilRequestDTO requestDTO,
            @RequestParam(value = "archivoImagen", required = false) MultipartFile archivoImagen,
            @RequestAttribute("username") String correoValido) {
        return ResponseEntity.ok(usuarioService.actualizarPerfil(id, requestDTO, archivoImagen, correoValido));
    }

    @GetMapping("/{id}/seguidores")
    public List<SeguidorResponseDTO> consultarSeguidores(@PathVariable Long id,
                                                         @RequestAttribute("username") String correo) {
        return usuarioService.consultarSeguidores(id, correo);
    }

    @GetMapping("/{id}/seguidos")
    public List<SeguidorResponseDTO> consultarSeguidos(@PathVariable Long id,
                                                       @RequestAttribute("username") String correo) {
        return usuarioService.consultarSeguidos(id, correo);
    }

    @PostMapping("/{id}/seguidores")
    @ResponseStatus(HttpStatus.CREATED)
    public PerfilResponseDTO seguir(@PathVariable Long id,
                                    @RequestAttribute("username") String correo) {
        return usuarioService.seguir(id, correo);
    }

    @DeleteMapping("/{id}/seguidores")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void dejarDeSeguir(@PathVariable Long id,
                              @RequestAttribute("username") String correo) {
        usuarioService.dejarDeSeguir(id, correo);
    }

    @GetMapping
    public List<SeguidorResponseDTO> buscarUsuarios(@RequestParam String busqueda,
                                                    @RequestAttribute("username") String correo) {
        return usuarioService.buscarUsuarios(busqueda, correo);
    }
}