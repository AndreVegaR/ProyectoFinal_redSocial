package redSocial.redSocial.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import redSocial.redSocial.dtos.PerfilResponseDTO;
import redSocial.redSocial.dtos.ResenaResponseDTO;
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

    @GetMapping("/{id}")
    public PerfilResponseDTO consultarPerfil(@PathVariable Long id,
                                             @RequestAttribute("username") String correo) {
        return usuarioService.obtenerPerfil(id, correo);
    }

    @GetMapping("/{id}/resenas")
    public List<ResenaResponseDTO> consultarResenas(@PathVariable Long id) {
        return resenaService.consultarPorUsuario(id);
    }
}